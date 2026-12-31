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
      className="btn noscript:hidden min-h-11 px-3 text-base"
    >
      Menu
      <kbd className="hidden font-sans font-normal lg:inline">{apple ? "⌘K" : "Ctrl K"}</kbd>
    </button>
  );
}
