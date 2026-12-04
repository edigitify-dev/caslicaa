import { CatalogueError } from "./catalogue-validation";

type WhatsAppConfig = {
  accessToken: string;
  phoneNumberId: string;
  templateName: string;
  templateLanguage: string;
  graphVersion: string;
};

type WhatsAppEnv = Record<string, string | undefined>;

export function getWhatsAppConfig(
  env: WhatsAppEnv = process.env,
): WhatsAppConfig | null {
  const accessToken = env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const templateName = env.WHATSAPP_CATALOGUE_TEMPLATE?.trim();
  const templateLanguage =
    env.WHATSAPP_CATALOGUE_TEMPLATE_LANGUAGE?.trim() || "en_US";
  const graphVersion = env.WHATSAPP_GRAPH_API_VERSION?.trim() || "v27.0";
  if (!accessToken || !phoneNumberId || !templateName) return null;
  if (
    !/^\d+$/.test(phoneNumberId) ||
    !/^[a-z0-9_]+$/i.test(templateName) ||
    !/^[a-z]{2}_[A-Z]{2}$/.test(templateLanguage) ||
    !/^v\d+\.\d+$/.test(graphVersion)
  )
    throw new CatalogueError(
      "WhatsApp delivery configuration is invalid.",
      503,
    );
  return {
    accessToken,
    phoneNumberId,
    templateName,
    templateLanguage,
    graphVersion,
  };
}

export function isWhatsAppConfigured() {
  try {
    return getWhatsAppConfig() !== null;
  } catch {
    return false;
  }
}

async function readJson(response: Response) {
  try {
    return await response.json();
  } catch {
    throw new Error("Invalid response from WhatsApp.");
  }
}

export async function sendWhatsAppCataloguePdf(
  input: {
    phone: string;
    filename: string;
    bytes: Buffer;
  },
  options: {
    config?: WhatsAppConfig;
    fetch?: typeof fetch;
  } = {},
) {
  const config = options.config || getWhatsAppConfig();
  if (!config)
    throw new CatalogueError(
      "WhatsApp Business delivery is not configured.",
      503,
    );
  const recipient = input.phone.replace(/\D/g, "");
  if (!/^\d{8,15}$/.test(recipient))
    throw new CatalogueError("The WhatsApp number is invalid.");

  const graphRoot = `https://graph.facebook.com/${config.graphVersion}/${config.phoneNumberId}`;
  const fetcher = options.fetch || fetch;
  const form = new FormData();
  form.set("messaging_product", "whatsapp");
  form.set("type", "application/pdf");
  form.set(
    "file",
    new Blob([new Uint8Array(input.bytes)], { type: "application/pdf" }),
    input.filename,
  );

  try {
    const upload = await fetcher(`${graphRoot}/media`, {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
      headers: { Authorization: `Bearer ${config.accessToken}` },
      body: form,
    });
    const media = await readJson(upload);
    if (!upload.ok || typeof media.id !== "string")
      throw new Error("WhatsApp media upload failed.");

    const sent = await fetcher(`${graphRoot}/messages`, {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
      headers: {
        Authorization: `Bearer ${config.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipient,
        type: "template",
        template: {
          name: config.templateName,
          language: { code: config.templateLanguage },
          components: [
            {
              type: "header",
              parameters: [
                {
                  type: "document",
                  document: { id: media.id, filename: input.filename },
                },
              ],
            },
          ],
        },
      }),
    });
    const result = await readJson(sent);
    if (!sent.ok || !Array.isArray(result.messages) || !result.messages[0]?.id)
      throw new Error("WhatsApp message was not accepted.");
  } catch {
    throw new CatalogueError(
      "WhatsApp catalogue delivery failed. It can be retried from Catalogues & Leads.",
      503,
    );
  }
}
