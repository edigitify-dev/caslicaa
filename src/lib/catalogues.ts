import "server-only";
import { createHash, randomBytes } from "node:crypto";
import {
  and,
  desc,
  eq,
  gt,
  isNull,
  isNotNull,
  lt,
  lte,
  sql,
} from "drizzle-orm";
import { db } from "@/db";
import {
  catalogueFiles,
  catalogueRequests,
  catalogueRateLimits,
} from "@/db/schema";
import { getProductsRecord } from "./products";
import {
  CatalogueError,
  assertCatalogueGrant,
  parseCatalogueContact,
  parseCatalogueToken,
} from "./catalogue-validation";
import { readCatalogue } from "./catalogue-storage";
import { getBrevoConfig, sendCatalogueCode } from "./brevo";
import { deliverCatalogueNotifications } from "./catalogue-delivery";
import {
  EMAIL_CODE_TTL_MS,
  EMAIL_RESEND_SECONDS,
  EMAIL_MAX_SENDS,
  EMAIL_MAX_ATTEMPTS,
  generateCatalogueCode,
  hashCatalogueCode,
  matchesCatalogueCode,
} from "./catalogue-otp";

function database() {
  if (!db)
    throw new CatalogueError(
      "Catalogue storage is temporarily unavailable.",
      503,
    );
  return db;
}

export function hashCatalogueToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function otpSecret() {
  const secret = process.env.CATALOGUE_OTP_SECRET || process.env.ADMIN_SECRET;
  if (!secret)
    throw new CatalogueError(
      "Email verification is temporarily unavailable.",
      503,
    );
  return secret;
}

async function takeQuota(key: string, limit: number, resetsAt: Date) {
  const [quota] = await database()
    .insert(catalogueRateLimits)
    .values({ key, count: 1, resetsAt })
    .onConflictDoUpdate({
      target: catalogueRateLimits.key,
      set: {
        count: sql`CASE WHEN ${catalogueRateLimits.resetsAt} <= now() THEN 1 ELSE ${catalogueRateLimits.count} + 1 END`,
        resetsAt: sql`CASE WHEN ${catalogueRateLimits.resetsAt} <= now() THEN ${resetsAt} ELSE ${catalogueRateLimits.resetsAt} END`,
      },
      setWhere: sql`${catalogueRateLimits.resetsAt} <= now() OR ${catalogueRateLimits.count} < ${limit}`,
    })
    .returning({ count: catalogueRateLimits.count });
  if (!quota)
    throw new CatalogueError(
      "Too many verification email requests. Please try again later.",
      429,
    );
}

async function takeEmailQuota(email: string) {
  const dailyLimit = Number(process.env.CATALOGUE_EMAIL_DAILY_LIMIT || 250);
  if (!Number.isSafeInteger(dailyLimit) || dailyLimit < 1)
    throw new CatalogueError(
      "Email verification is temporarily unavailable.",
      503,
    );
  const now = new Date();
  await takeQuota(
    `email:${hashCatalogueToken(email)}`,
    3,
    new Date(now.getTime() + 15 * 60000),
  );
  const tomorrow = new Date(now);
  tomorrow.setUTCHours(24, 0, 0, 0);
  await takeQuota(
    `all-email:${now.toISOString().slice(0, 10)}`,
    dailyLimit,
    tomorrow,
  );
}

async function deliverCode(
  record: {
    tokenHash: string;
    email: string;
    name: string;
    productTitle: string;
    catalogueLabel: string;
    emailCodeHash: string | null;
    emailSendCount: number;
  },
  code: string,
) {
  try {
    await sendCatalogueCode({
      email: record.email,
      name: record.name,
      productTitle: `${record.productTitle} — ${record.catalogueLabel}`,
      code,
      deliveryId: `catalogue-${record.tokenHash}-${record.emailSendCount}`,
    });
    const [activated] = await database()
      .update(catalogueRequests)
      .set({ emailSendPending: false })
      .where(
        and(
          eq(catalogueRequests.tokenHash, record.tokenHash),
          eq(catalogueRequests.emailCodeHash, record.emailCodeHash!),
          eq(catalogueRequests.emailSendPending, true),
        ),
      )
      .returning({ id: catalogueRequests.tokenHash });
    if (!activated)
      throw new CatalogueError(
        "This request is no longer available. Please start again.",
        401,
      );
  } catch (error) {
    // A failed/ambiguous send cannot leave a usable code, even if email arrives later.
    await database()
      .update(catalogueRequests)
      .set({ emailCodeHash: null, emailSendPending: false })
      .where(
        and(
          eq(catalogueRequests.tokenHash, record.tokenHash),
          eq(catalogueRequests.emailCodeHash, record.emailCodeHash!),
        ),
      )
      .catch(() => {});
    throw error;
  }
}

async function findProduct(slug: string) {
  const product = (await getProductsRecord()).items.find(
    (item) => item.slug === slug,
  );
  if (!product) throw new CatalogueError("Product not found.", 404);
  return product;
}

export async function findCatalogue(slug: string, catalogueId?: string) {
  const product = await findProduct(slug);
  const catalogues = await database()
    .select()
    .from(catalogueFiles)
    .where(eq(catalogueFiles.productId, product.id))
    .orderBy(desc(catalogueFiles.updatedAt));
  const file = catalogueId
    ? catalogues.find((catalogue) => catalogue.id === catalogueId)
    : catalogues[0];
  return { product, file, catalogues };
}

export async function requestCatalogue(
  slug: string,
  body: Record<string, unknown>,
) {
  const contact = parseCatalogueContact(body);
  const catalogueId = body.catalogueId;
  if (
    typeof catalogueId !== "string" ||
    !/^[a-zA-Z0-9_-]{1,100}$/.test(catalogueId)
  )
    throw new CatalogueError("Choose a product catalogue.");
  const { product, file, catalogues } = await findCatalogue(slug, catalogueId);
  if (!file)
    throw new CatalogueError(
      "This product's catalogue is not available yet.",
      404,
    );
  if (!catalogues.some((catalogue) => catalogue.id === catalogueId))
    throw new CatalogueError("Choose a product catalogue.");
  getBrevoConfig();
  const secret = otpSecret();
  await takeEmailQuota(contact.email);
  const token = randomBytes(32).toString("hex");
  const tokenHash = hashCatalogueToken(token);
  const code = generateCatalogueCode();
  const [pending] = await database()
    .insert(catalogueRequests)
    .values({
      tokenHash,
      catalogueId: file.id,
      catalogueLabel: file.label,
      catalogueSpecifications: file.specifications,
      productId: product.id,
      productTitle: product.title,
      ...contact,
      expiresAt: new Date(Date.now() + EMAIL_CODE_TTL_MS),
      emailCodeHash: hashCatalogueCode(tokenHash, contact.email, code, secret),
      emailSentAt: new Date(),
      emailSendCount: 1,
      emailSendPending: true,
    })
    .returning();
  await deliverCode(pending, code);
  return {
    token,
    email: contact.email,
    expiresIn: 600,
    resendAfter: EMAIL_RESEND_SECONDS,
  };
}

function validRequest(tokenHash: string, productId: string) {
  return and(
    eq(catalogueRequests.tokenHash, tokenHash),
    eq(catalogueRequests.productId, productId),
    gt(catalogueRequests.expiresAt, new Date()),
    isNull(catalogueRequests.downloadedAt),
  );
}

export async function resendCatalogueCode(
  slug: string,
  body: Record<string, unknown>,
) {
  const tokenHash = hashCatalogueToken(parseCatalogueToken(body.token));
  const product = await findProduct(slug);
  getBrevoConfig();
  const secret = otpSecret();
  const [current] = await database()
    .select()
    .from(catalogueRequests)
    .where(
      and(
        validRequest(tokenHash, product.id),
        isNull(catalogueRequests.emailVerifiedAt),
      ),
    )
    .limit(1);
  if (!current)
    throw new CatalogueError("This request expired. Please start again.", 401);
  const { file } = await findCatalogue(slug, current.catalogueId ?? undefined);
  if (!file) throw new CatalogueError("Catalogue is unavailable.", 404);
  if (
    current.emailSendPending ||
    current.emailSendCount >= EMAIL_MAX_SENDS ||
    (current.emailSentAt &&
      Date.now() - current.emailSentAt.getTime() < EMAIL_RESEND_SECONDS * 1000)
  )
    throw new CatalogueError(
      "Please wait 60 seconds between emails. Up to three codes can be sent per request.",
      429,
    );
  await takeEmailQuota(current.email);
  const code = generateCatalogueCode();
  const [pending] = await database()
    .update(catalogueRequests)
    .set({
      emailCodeHash: hashCatalogueCode(tokenHash, current.email, code, secret),
      emailAttempts: 0,
      emailSentAt: new Date(),
      emailSendCount: sql`${catalogueRequests.emailSendCount} + 1`,
      emailSendPending: true,
      expiresAt: new Date(Date.now() + EMAIL_CODE_TTL_MS),
    })
    .where(
      and(
        validRequest(tokenHash, product.id),
        isNull(catalogueRequests.emailVerifiedAt),
        eq(catalogueRequests.emailSendPending, false),
        lt(catalogueRequests.emailSendCount, EMAIL_MAX_SENDS),
        lte(
          catalogueRequests.emailSentAt,
          new Date(Date.now() - EMAIL_RESEND_SECONDS * 1000),
        ),
      ),
    )
    .returning();
  if (!pending)
    throw new CatalogueError(
      "A code was already requested. Please wait before trying again.",
      429,
    );
  await deliverCode(pending, code);
  return { sent: true, expiresIn: 600, resendAfter: EMAIL_RESEND_SECONDS };
}

export async function verifyCatalogueEmail(
  slug: string,
  body: Record<string, unknown>,
) {
  const tokenHash = hashCatalogueToken(parseCatalogueToken(body.token));
  if (typeof body.code !== "string" || !/^\d{6}$/.test(body.code))
    throw new CatalogueError("Enter the 6-digit code from your email.");
  const product = await findProduct(slug);
  const [current] = await database()
    .select()
    .from(catalogueRequests)
    .where(
      and(
        validRequest(tokenHash, product.id),
        isNull(catalogueRequests.emailVerifiedAt),
      ),
    )
    .limit(1);
  if (!current)
    throw new CatalogueError("This request expired. Please start again.", 401);
  const { file } = await findCatalogue(slug, current.catalogueId ?? undefined);
  if (!file) throw new CatalogueError("Catalogue is unavailable.", 404);
  const [pending] = await database()
    .update(catalogueRequests)
    .set({ emailAttempts: sql`${catalogueRequests.emailAttempts} + 1` })
    .where(
      and(
        validRequest(tokenHash, product.id),
        isNull(catalogueRequests.emailVerifiedAt),
        isNotNull(catalogueRequests.emailCodeHash),
        eq(catalogueRequests.emailSendPending, false),
        lt(catalogueRequests.emailAttempts, EMAIL_MAX_ATTEMPTS),
      ),
    )
    .returning();
  if (!pending?.emailCodeHash)
    throw new CatalogueError(
      "This code expired or reached its attempt limit. Please request a new code or start again.",
      401,
    );
  if (
    !matchesCatalogueCode(
      pending.emailCodeHash,
      tokenHash,
      pending.email,
      body.code,
      otpSecret(),
    )
  )
    throw new CatalogueError(
      "The verification code is incorrect. Please try again.",
    );
  const [verified] = await database()
    .update(catalogueRequests)
    .set({
      emailVerifiedAt: new Date(),
      emailCodeHash: null,
      expiresAt: new Date(Date.now() + 5 * 60000),
    })
    .where(
      and(
        validRequest(tokenHash, product.id),
        isNull(catalogueRequests.emailVerifiedAt),
        eq(catalogueRequests.emailCodeHash, pending.emailCodeHash),
        eq(catalogueRequests.emailSendPending, false),
      ),
    )
    .returning({ id: catalogueRequests.tokenHash });
  if (!verified)
    throw new CatalogueError(
      "This code is no longer valid. Please start again.",
      401,
    );
  return { verified: true };
}

export async function downloadCatalogue(
  slug: string,
  body: Record<string, unknown>,
) {
  const tokenHash = hashCatalogueToken(parseCatalogueToken(body.token));
  const product = await findProduct(slug);
  const [grant] = await database()
    .select()
    .from(catalogueRequests)
    .where(eq(catalogueRequests.tokenHash, tokenHash))
    .limit(1);
  assertCatalogueGrant(grant, product.id);
  const { file } = await findCatalogue(slug, grant.catalogueId ?? undefined);
  if (!file) throw new CatalogueError("Catalogue is unavailable.", 404);
  const bytes = await readCatalogue(file.objectKey);
  const downloadedAt = new Date();
  // Atomically consume the submission token, including concurrent requests.
  const [used] = await database()
    .update(catalogueRequests)
    .set({ downloadedAt })
    .where(
      and(
        validRequest(tokenHash, product.id),
        isNotNull(catalogueRequests.emailVerifiedAt),
      ),
    )
    .returning({ tokenHash: catalogueRequests.tokenHash });
  if (!used)
    throw new CatalogueError(
      "This download request has expired or was already used. Please submit your details again.",
      401,
    );
  await deliverCatalogueNotifications(
    { ...grant, downloadedAt },
    file,
    bytes,
    downloadedAt,
  );
  return { bytes, filename: file.filename };
}

export async function retryCatalogueDelivery(tokenHash: string) {
  const [record] = await database()
    .select()
    .from(catalogueRequests)
    .where(eq(catalogueRequests.tokenHash, tokenHash))
    .limit(1);
  if (!record) throw new CatalogueError("Downloader record not found.", 404);
  if (!record.downloadedAt)
    throw new CatalogueError("This catalogue has not been downloaded yet.");
  const catalogueQuery = database()
    .select()
    .from(catalogueFiles)
    .where(
      record.catalogueId
        ? eq(catalogueFiles.id, record.catalogueId)
        : eq(catalogueFiles.productId, record.productId),
    )
    .orderBy(desc(catalogueFiles.updatedAt))
    .limit(1);
  const [file] = await catalogueQuery;
  if (!file) throw new CatalogueError("Catalogue is no longer available.", 404);
  const bytes = await readCatalogue(file.objectKey);
  return deliverCatalogueNotifications(
    record,
    file,
    bytes,
    record.downloadedAt,
  );
}
