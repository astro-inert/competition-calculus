export const DISPLAY_NAME_MAX = 40;

/** Tidies a typed display name; returns null when it is empty or longer than 40 characters. */
export function cleanDisplayName(value: string): string | null {
  const name = value.replace(/\s+/g, " ").trim();
  return name.length >= 1 && name.length <= DISPLAY_NAME_MAX ? name : null;
}
