import { Tag } from "../types/tagTypes";

export const TAG_NAME_MAX_LENGTH = 30;

export function validateTagName(name: string): string | null {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return "Etiket adı zorunludur.";
  }

  if (trimmedName.length > TAG_NAME_MAX_LENGTH) {
    return `Etiket adı en fazla ${TAG_NAME_MAX_LENGTH} karakter olabilir.`;
  }

  return null;
}

function normalizeTagName(value: string): string {
  return value.trim().toLocaleLowerCase("tr-TR");
}

export function isTagNameDuplicate(
  name: string,
  tags: Tag[],
  excludeTagId?: string,
): boolean {
  const normalizedName = normalizeTagName(name);

  return tags.some((tag) => {
    if (excludeTagId && tag.id === excludeTagId) {
      return false;
    }

    return normalizeTagName(tag.name) === normalizedName;
  });
}
