"use client";

import { useSyncExternalStore } from "react";
import { peelToTheme, readTheme, subscribeToTheme, THEMES, type Theme } from "@/lib/theme";

const SWATCHES: Record<Theme, string> = {
  canary: "bg-canary",
  pink: "bg-pink",
  carbon: "bg-ink",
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
          onClick={() => peelToTheme(theme)}
          className="group grid h-11 w-8 place-items-center"
        >
          <span
            className={`size-5 rounded-full border-2 border-line outline-offset-2 outline-fg transition-transform duration-150 ease-out group-active:scale-90 group-aria-pressed:outline-2 ${SWATCHES[theme]}`}
          />
        </button>
      ))}
    </div>
  );
}
