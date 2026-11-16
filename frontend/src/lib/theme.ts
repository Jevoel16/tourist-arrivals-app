export type ThemeName = "system" | "light" | "dark";

export const THEMES: readonly { name: ThemeName; label: string }[] = [
  { name: "system", label: "System" },
  { name: "light", label: "Light" },
  { name: "dark", label: "Dark" },
];

/** Anything other than "light" or "dark" (missing, "system", junk) means follow the device. */
export function parseSavedTheme(value: string | null | undefined): ThemeName {
  return value === "light" || value === "dark" ? value : "system";
}
