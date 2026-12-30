"use client";

import { useSyncExternalStore } from "react";
import { openPalette } from "@/components/cmd-k";

const subscribe = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

export default function PaletteTrigger() {
  const apple = useSyncExternalStore(subscribe, isApple, () => true);

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(event) => {
        // Safari doesn't focus a clicked button, so closing couldn't return here.
        event.currentTarget.focus({ preventScroll: true });
        openPalette();
      }}
      className="btn group noscript:hidden min-h-9 px-3 max-md:min-h-11"
    >
      menu
      <kbd className="hidden font-mono text-dim group-hover:text-bg md:inline">{apple ? "⌘K" : "Ctrl K"}</kbd>
    </button>
  );
}
