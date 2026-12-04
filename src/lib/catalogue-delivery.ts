import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { catalogueRequests, type catalogueFiles } from "@/db/schema";
import { CatalogueError } from "./catalogue-validation";
import {
  isBrevoConfigured,
  sendCatalogueLeadEmail,
  sendCataloguePdfEmail,
} from "./brevo";
import { isWhatsAppConfigured, sendWhatsAppCataloguePdf } from "./whatsapp";

type RequestRecord = typeof catalogueRequests.$inferSelect;
type CatalogueRecord = typeof catalogueFiles.$inferSelect;
export type CatalogueDeliveryState =
  "sent" | "failed" | "not_configured" | "not_consented";

async function attempt(
  channel: string,
  action: () => Promise<void>,
): Promise<CatalogueDeliveryState> {
  try {
    await action();
    return "sent";
  } catch (error) {
    console.error(
      `[Catalogue delivery] ${channel} failed`,
      error instanceof Error ? error.name : "Unknown error",
    );
    return "failed";
  }
}

export async function deliverCatalogueNotifications(
  record: RequestRecord,
  catalogue: CatalogueRecord,
  bytes: Buffer,
  downloadedAt: Date,
) {
  const customerEmail =
    record.customerEmailDeliveryStatus === "sent"
      ? Promise.resolve("sent" as const)
      : isBrevoConfigured()
        ? attempt("customer email", () =>
            sendCataloguePdfEmail({
              email: record.email,
              name: record.name,
              productTitle: `${record.productTitle} — ${record.catalogueLabel}`,
              filename: catalogue.filename,
              bytes,
              deliveryId: `catalogue-customer-${record.tokenHash}`,
            }),
          )
        : Promise.resolve("not_configured" as const);

  const whatsapp = !record.whatsappConsent
    ? Promise.resolve("not_consented" as const)
    : record.whatsappDeliveryStatus === "sent"
      ? Promise.resolve("sent" as const)
      : isWhatsAppConfigured()
        ? attempt("WhatsApp", () =>
            sendWhatsAppCataloguePdf({
              phone: record.phone,
              filename: catalogue.filename,
              bytes,
            }),
          )
        : Promise.resolve("not_configured" as const);

  const salesEmail =
    record.salesEmailDeliveryStatus === "sent"
      ? Promise.resolve("sent" as const)
      : isBrevoConfigured()
        ? attempt("sales email", () =>
            sendCatalogueLeadEmail({
              email: record.email,
              name: record.name,
              company: record.company,
              phone: record.phone,
              productTitle: record.productTitle,
              catalogueLabel: record.catalogueLabel,
              catalogueSpecifications: record.catalogueSpecifications,
              downloadedAt,
              whatsappConsent: record.whatsappConsent,
              deliveryId: `catalogue-sales-${record.tokenHash}`,
            }),
          )
        : Promise.resolve("not_configured" as const);

  const [customerEmailStatus, whatsappStatus, salesEmailStatus] =
    await Promise.all([customerEmail, whatsapp, salesEmail]);

  if (!db) throw new CatalogueError("Database is not configured.", 503);
  const now = new Date();
  try {
    await db
      .update(catalogueRequests)
      .set({
        customerEmailDeliveryStatus: customerEmailStatus,
        customerEmailDeliveredAt:
          customerEmailStatus === "sent"
            ? (record.customerEmailDeliveredAt ?? now)
            : null,
        whatsappDeliveryStatus: whatsappStatus,
        whatsappDeliveredAt:
          whatsappStatus === "sent"
            ? (record.whatsappDeliveredAt ?? now)
            : null,
        salesEmailDeliveryStatus: salesEmailStatus,
        salesEmailDeliveredAt:
          salesEmailStatus === "sent"
            ? (record.salesEmailDeliveredAt ?? now)
            : null,
      })
      .where(eq(catalogueRequests.tokenHash, record.tokenHash));
  } catch (error) {
    console.error(
      "[Catalogue delivery] status update failed",
      error instanceof Error ? error.name : "Unknown error",
    );
  }

  return {
    customerEmail: customerEmailStatus,
    whatsapp: whatsappStatus,
    salesEmail: salesEmailStatus,
  };
}
