export const THEMES = ["canary", "pink", "carbon"] as const;
export type Theme = (typeof THEMES)[number];

const DEFAULT_THEME: Theme = "canary";
const STORAGE_KEY = "theme";

export function isTheme(value: unknown): value is Theme {
  return THEMES.some((theme) => theme === value);
}

/** Runs in <head> before first paint, so a saved theme never flashes. */
export const themeScript = `try{const t=localStorage.getItem("${STORAGE_KEY}");if(${JSON.stringify(THEMES)}.includes(t))document.documentElement.dataset.theme=t}catch{}`;

export function readTheme(): Theme {
  const current = document.documentElement.dataset.theme;
  return isTheme(current) ? current : DEFAULT_THEME;
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies to this page.
  }
}

let peel: ViewTransition | undefined;

/** Pulls the old theme off like the top sheet of a pad. For pointer use only. */
export function peelToTheme(theme: Theme) {
  if (theme === readTheme()) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) {
    setTheme(theme);
    return;
  }
  const root = document.documentElement;
  root.classList.add("peeling");
  const current = document.startViewTransition(() => setTheme(theme));
  peel = current;
  // A second choice cuts the first one short; only the last one cleans up.
  current.finished.finally(() => {
    if (peel === current) root.classList.remove("peeling");
  });
}

export function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
