import { modules } from "./curriculum";

// The chosen module lives in the `module` URL search param on Lessons and Practice,
// so a module link can be shared and survives refresh and Back/Forward.
export type ModuleSearch = { module?: string };

export function validateModuleSearch(search: Record<string, unknown>): ModuleSearch {
  const value = search["module"];
  return typeof value === "string" ? { module: value } : {};
}

export const defaultModuleId = modules[0]?.id ?? "";

/** Falls back to the first module when the URL names none or one that does not exist. */
export function resolveModuleId(value: string | undefined): string {
  return value !== undefined && modules.some((m) => m.id === value) ? value : defaultModuleId;
}
