import { getPublicSeoInventory } from "@/lib/seo-inventory";
import { absoluteUrl, plainText, defaultDescription } from "@/lib/seo";

// An optional readable reference; search visibility still depends on public HTML.
export async function GET() {
  const entries = await getPublicSeoInventory();
  const markdown = (value: string) => plainText(value).replace(/[\[\]<>]/g, "");
  const body = [
    "# Casilica",
    "",
    `> ${defaultDescription}`,
    "",
    "Casilica is an industrial air-treatment equipment manufacturer with facilities in Delhi NCR, India.",
    "Equipment is specified for individual applications; consult the published product specifications and contact the engineering team for a quotation.",
    "",
    "## Public reference pages",
    "",
    ...entries.map(
      (entry) =>
        `- [${markdown(entry.title)}](${absoluteUrl(entry.path)}): ${markdown(entry.description)}`,
    ),
    "",
    "## Contact",
    "",
    `- [Engineering enquiries](${absoluteUrl("/contact")})`,
    "",
  ].join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
