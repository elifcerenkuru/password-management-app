import { Tag } from "../../tags/types/tagTypes";

export function buildTagNameMap(tags: Tag[]): Record<string, string> {
  return Object.fromEntries(tags.map((tag) => [tag.id, tag.name]));
}

export function getTagText(
  tagIds: string[],
  tagNameById: Record<string, string>,
): string {
  const names = tagIds.map((tagId) => tagNameById[tagId]).filter(Boolean);

  return names.length > 0 ? names.join(", ") : "Etiket yok";
}

export function maskPassword(password: string): string {
  return "•".repeat(password.length || 8);
}
