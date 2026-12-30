"use client";

import { useSyncExternalStore } from "react";
import { readTheme, setTheme, subscribeToTheme, THEMES, type Theme } from "@/lib/theme";

const SWATCHES: Record<Theme, string> = {
  dark: "bg-[#0d0c0a]",
  paper: "bg-[#efece5]",
  terminal: "bg-[#a6ff86]",
};

export default function ThemeSwitch() {
  const current = useSyncExternalStore(subscribeToTheme, readTheme, () => undefined);

  return (
    <div role="group" aria-label="Theme" className="hidden sm:flex noscript:hidden!">
      {THEMES.map((theme) => (
        <button
          key={theme}
          type="button"
          title={theme}
          aria-label={`${theme} theme`}
          aria-pressed={current === theme}
          onClick={() => setTheme(theme)}
          className="group grid size-8 place-items-center"
        >
          <span
            className={`size-3.5 border border-edge outline-offset-3 outline-accent group-aria-pressed:outline-2 ${SWATCHES[theme]}`}
          />
        </button>
      ))}
    </div>
  );
}
