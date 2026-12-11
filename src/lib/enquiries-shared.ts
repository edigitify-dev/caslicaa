export const enquirySources = ["contact", "floating", "product"] as const;
export const enquiryStatuses = ["new", "contacted", "closed"] as const;
export type EnquirySource = (typeof enquirySources)[number];
export type EnquiryStatus = (typeof enquiryStatuses)[number];
export const enquirySourceLabels: Record<EnquirySource, string> = {
  contact: "Contact page",
  floating: "Floating enquiry button",
  product: "Product enquiry",
};

export type EnquiryInput = {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  topic: string;
  product: string;
  message: string;
  source: EnquirySource;
  pagePath: string;
};
export type EnquiryRecord = EnquiryInput & {
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
};

export function isEnquiryId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      value,
    )
  );
}

export function parseEnquiry(value: unknown): EnquiryInput {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("Invalid enquiry details.");
  const body = value as Record<string, unknown>;
  function field(key: string, max: number, required = false) {
    const value = body[key] ?? "";
    if (
      typeof value !== "string" ||
      value.trim().length > max ||
      (required && !value.trim())
    )
      throw new Error(`Enter a valid ${key} (up to ${max} characters).`);
    return value.trim();
  }
  if (!isEnquiryId(body.id)) throw new Error("Invalid enquiry reference.");
  const name = field("name", 150, true);
  const email = field("email", 254, true).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw new Error("Enter a valid email address.");
  const phone = field("phone", 40);
  if (
    phone &&
    (!/^[+\d\s().-]+$/.test(phone) ||
      phone.replace(/\D/g, "").length < 7 ||
      phone.replace(/\D/g, "").length > 15)
  )
    throw new Error("Enter a valid phone number.");
  if (!enquirySources.includes(body.source as EnquirySource))
    throw new Error("Invalid enquiry source.");
  const pagePath = field("pagePath", 500, true);
  if (
    !pagePath.startsWith("/") ||
    pagePath.startsWith("//") ||
    /[\\\s?#]/.test(pagePath)
  )
    throw new Error("Invalid enquiry page.");
  return {
    id: body.id,
    name,
    email,
    phone,
    company: field("company", 200),
    topic: field("topic", 150) || "General Enquiry",
    product: field("product", 250),
    message: field("message", 5000, true),
    source: body.source as EnquirySource,
    pagePath,
  };
}
