import type { ContentValues, PageRecord, WebsitePage } from "./cms-shared";

export type PageContentConflict = {
  key: string;
  yours: string;
  latest: string;
};

/** Preserve saved unpublished edits as well as edits made since the last save. */
export function reconcilePageChanges(
  page: WebsitePage,
  previous: PageRecord,
  yours: ContentValues,
  latest: PageRecord,
) {
  const values: ContentValues = {};
  const conflicts: PageContentConflict[] = [];
  for (const field of page.fields) {
    const before = previous.draft[field.key] ?? field.defaultValue;
    const published = previous.published[field.key] ?? field.defaultValue;
    const local = yours[field.key] ?? field.defaultValue;
    const remote = latest.draft[field.key] ?? field.defaultValue;
    const localChanged = local !== before || local !== published;
    let value = remote;
    if (localChanged) {
      if (remote !== before && remote !== local) {
        conflicts.push({ key: field.key, yours: local, latest: remote });
      } else value = local;
    }
    if (value !== field.defaultValue) values[field.key] = value;
  }
  return { values, conflicts };
}
