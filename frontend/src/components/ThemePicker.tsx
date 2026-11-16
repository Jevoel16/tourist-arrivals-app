"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { THEMES, parseSavedTheme, type ThemeName } from "@/lib/theme";
import { cn } from "@/lib/cn";

const ICONS: Record<ThemeName, LucideIcon> = { system: Monitor, light: Sun, dark: Moon };

const noopSubscribe = () => () => {};

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  // The saved theme is only known on the client, so nothing is pressed in the server HTML.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const active = mounted ? parseSavedTheme(theme) : null;

  return (
    <div role="group" aria-label="Theme" className="flex rounded-xl border border-border p-0.5">
      {THEMES.map(({ name, label }) => {
        const Icon = ICONS[name];
        const pressed = active === name;
        return (
          <button
            key={name}
            type="button"
            aria-label={label}
            title={label}
            aria-pressed={pressed}
            onClick={() => setTheme(name)}
            className={cn(
              "grid size-10 place-items-center rounded-[calc(0.75rem-2px)] transition-colors",
              pressed ? "bg-primary/12 text-primary" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-6" strokeWidth={1.75} aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
