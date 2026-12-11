import { siteConfig } from "@/config/site";
import { contentKey, type ContentValues } from "./cms-shared";

/** Preserve existing published/draft edits after correcting source defaults. */
export function migrateLegacyContactValues(
  values: ContentValues,
): ContentValues {
  const aliases = [
    [
      contentKey(
        "LLithium-ion battery production requires ultra-low humidity to ensure safety, performance, and shelf life.",
      ),
      contentKey(
        "Lithium-ion battery production requires ultra-low humidity to ensure safety, performance, and shelf life.",
      ),
    ],
    [contentKey("+91 123 456 7890"), contentKey(siteConfig.phone)],
    [
      contentKey("tel:+911234567890", "link"),
      contentKey(`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`, "link"),
    ],
  ];
  const migrated = { ...values };
  for (const [previous, current] of aliases) {
    if (Object.hasOwn(migrated, previous)) {
      if (!Object.hasOwn(migrated, current))
        migrated[current] = migrated[previous];
      delete migrated[previous];
    }
  }
  return migrated;
}
