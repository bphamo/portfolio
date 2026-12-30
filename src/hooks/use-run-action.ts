"use client";

import { useRouter } from "next/navigation";
import type { Action } from "@/lib/actions";
import { showOnPage } from "@/lib/scroll";
import { setTheme } from "@/lib/theme";

export function useRunAction() {
  const router = useRouter();

  return (action: Action) => {
    switch (action.type) {
      case "navigate":
        router.push(action.href);
        showOnPage(action.href);
        break;
      case "external":
        if (action.href.startsWith("mailto:")) window.location.assign(action.href);
        else window.open(action.href, "_blank", "noopener,noreferrer");
        break;
      case "theme":
        setTheme(action.theme);
        break;
    }
  };
}
