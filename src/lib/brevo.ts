import { CatalogueError } from "./catalogue-validation";
import { enquirySourceLabels, type EnquiryInput } from "./enquiries-shared";

type BrevoConfig = { apiKey: string; senderEmail: string; senderName: string };
export function getBrevoConfig(
  env: Record<string, string | undefined> = process.env,
): BrevoConfig {
  const apiKey = env.BREVO_API_KEY?.trim();
  const senderEmail = env.BREVO_SENDER_EMAIL?.trim();
  const senderName = env.BREVO_SENDER_NAME?.trim() || "Casilica";
  if (
    !apiKey ||
    !senderEmail ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail) ||
    /[\r\n]/.test(senderName)
  )
    throw new CatalogueError(
      "Email verification is temporarily unavailable. Please try again later.",
      503,
    );
  return { apiKey, senderEmail, senderName };
}

export function isBrevoConfigured() {
  try {
    getBrevoConfig();
    return true;
  } catch {
    return false;
  }
}

async function sendTransactionalEmail(
  payload: Record<string, unknown>,
  deliveryId: string,
  options: { config?: BrevoConfig; fetch?: typeof fetch } = {},
) {
  const config = options.config || getBrevoConfig();
  try {
    const response = await (options.fetch || fetch)(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
        headers: {
          "api-key": config.apiKey,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          sender: { email: config.senderEmail, name: config.senderName },
          headers: { IdempotencyKey: deliveryId },
          ...payload,
        }),
      },
    );
    if (!response.ok) throw new Error("Email provider rejected the send.");
    const result = await response.json();
    if (typeof result.messageId !== "string" || !result.messageId)
      throw new Error("Missing delivery confirmation.");
  } catch {
    throw new CatalogueError(
      "Catalogue email delivery failed. It can be retried from Catalogues & Leads.",
      503,
    );
  }
}

function notificationRecipient(setting: string, fallback: string) {
  const email = process.env[setting]?.trim() || fallback;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new Error("Notification recipient is not configured correctly.");
  return email;
}

export async function sendEnquiryEmail(
  input: EnquiryInput,
  options: { config?: BrevoConfig; fetch?: typeof fetch } = {},
) {
  await sendTransactionalEmail(
    {
      to: [
        {
          email: notificationRecipient(
            "ENQUIRY_SALES_EMAIL",
            "sales@casilica.com",
          ),
          name: "Casilica Sales",
        },
      ],
      replyTo: { email: input.email, name: input.name },
      subject: "New website enquiry",
      textContent: [
        "A visitor submitted an enquiry on the Casilica website.",
        "",
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Company: ${input.company || "Not provided"}`,
        `Phone: ${input.phone || "Not provided"}`,
        `Topic: ${input.topic}`,
        `Product: ${input.product || "Not provided"}`,
        `Source: ${enquirySourceLabels[input.source]}`,
        `Page: ${input.pagePath}`,
        `Reference: ${input.id}`,
        "",
        "Message:",
        input.message,
      ].join("\n"),
    },
    `enquiry-${input.id}`,
    options,
  );
}

export async function sendJobApplicationEmail(
  input: {
    email: string;
    name: string;
    phone: string;
    jobSlug: string;
    jobTitle: string;
    message: string;
    filename: string;
    bytes: Buffer;
    deliveryId: string;
  },
  options: { config?: BrevoConfig; fetch?: typeof fetch } = {},
) {
  await sendTransactionalEmail(
    {
      to: [
        {
          email: notificationRecipient("CAREERS_HR_EMAIL", "hr@casilica.com"),
          name: "Casilica HR",
        },
      ],
      replyTo: { email: input.email, name: input.name },
      subject: `Job application: ${input.jobTitle} — ${input.name}`,
      textContent: [
        "A candidate applied through the Casilica careers page.",
        "",
        `Position: ${input.jobTitle}`,
        `Job reference: ${input.jobSlug}`,
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Phone: ${input.phone}`,
        "",
        "Message:",
        input.message || "Not provided",
        "",
        "The candidate's resume/CV is attached.",
      ].join("\n"),
      attachment: [
        { name: input.filename, content: input.bytes.toString("base64") },
      ],
    },
    input.deliveryId,
    options,
  );
}

export async function sendCataloguePdfEmail(
  input: {
    email: string;
    name: string;
    productTitle: string;
    filename: string;
    bytes: Buffer;
    deliveryId: string;
  },
  options: { config?: BrevoConfig; fetch?: typeof fetch } = {},
) {
  await sendTransactionalEmail(
    {
      to: [{ email: input.email, name: input.name }],
      subject: `Your ${input.productTitle} catalogue`,
      textContent: `Hello ${input.name},\n\nAttached is the ${input.productTitle} catalogue you requested.\n\nIf you need help selecting a system, reply to this email and our team will be happy to assist.\n\nCasilica`,
      attachment: [
        { name: input.filename, content: input.bytes.toString("base64") },
      ],
    },
    input.deliveryId,
    options,
  );
}

export async function sendCatalogueLeadEmail(
  input: {
    email: string;
    name: string;
    company: string;
    phone: string;
    productTitle: string;
    catalogueLabel: string;
    catalogueSpecifications: string;
    downloadedAt: Date;
    whatsappConsent: boolean;
    deliveryId: string;
  },
  options: { config?: BrevoConfig; fetch?: typeof fetch } = {},
) {
  const salesEmail =
    process.env.CATALOGUE_SALES_EMAIL?.trim() || "sales@casilica.com";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(salesEmail))
    throw new CatalogueError("Catalogue lead email is not configured.", 503);
  const downloadedAt = input.downloadedAt.toISOString();
  await sendTransactionalEmail(
    {
      to: [{ email: salesEmail, name: "Casilica Sales" }],
      replyTo: { email: input.email, name: input.name },
      subject: `Catalogue downloaded: ${input.productTitle}`,
      textContent: [
        "A visitor downloaded a product catalogue.",
        "",
        `Name: ${input.name}`,
        `Company: ${input.company}`,
        `Email: ${input.email}`,
        `WhatsApp/mobile: ${input.phone}`,
        `WhatsApp delivery consent: ${input.whatsappConsent ? "Yes" : "No"}`,
        `Product: ${input.productTitle}`,
        `Catalogue: ${input.catalogueLabel}`,
        `Specifications: ${input.catalogueSpecifications || "Not provided"}`,
        `Downloaded at (UTC): ${downloadedAt}`,
      ].join("\n"),
    },
    input.deliveryId,
    options,
  );
}

export async function sendCatalogueCode(
  input: {
    email: string;
    name: string;
    productTitle: string;
    code: string;
    deliveryId: string;
  },
  options: { config?: BrevoConfig; fetch?: typeof fetch } = {},
) {
  const config = options.config || getBrevoConfig();
  try {
    const response = await (options.fetch || fetch)(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
        headers: {
          "api-key": config.apiKey,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          sender: { email: config.senderEmail, name: config.senderName },
          to: [{ email: input.email, name: input.name }],
          subject: "Your Casilica catalogue verification code",
          textContent: `Your verification code is: ${input.code}\n\nUse this code to download the ${input.productTitle} catalogue. It expires in 10 minutes.\n\nIf you did not request this code, you can ignore this email.\n\nCasilica`,
          headers: { IdempotencyKey: input.deliveryId },
        }),
      },
    );
    if (!response.ok) throw new Error("Email provider rejected the send.");
    const result = await response.json();
    if (typeof result.messageId !== "string" || !result.messageId)
      throw new Error("Missing delivery confirmation.");
  } catch {
    // Provider bodies and exceptions can contain credentials or contact details.
    throw new CatalogueError(
      "We could not send the verification email. Please try again later.",
      503,
    );
  }
}
