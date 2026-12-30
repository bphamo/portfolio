export type Consent = "accepted" | "declined" | "unset";

const STORAGE_KEY = "vercel-analytics-consent";
const CHANGE_EVENT = "analytics-consent-change";

/** Holds the choice until the page closes when storage refuses it. */
let unsaved: Consent | undefined;

export function readConsent(): Consent {
  if (unsaved) return unsaved;
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "declined" ? value : "unset";
  } catch {
    // Without storage the choice can't be remembered, so don't track or ask.
    return "declined";
  }
}

export function setConsent(value: Consent) {
  unsaved = undefined;
  try {
    if (value === "unset") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, value);
  } catch {
    unsaved = value;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** `storage` only fires in other tabs, so this tab needs its own event. */
export function subscribeToConsent(onChange: () => void) {
  const onStorage = ({ key }: StorageEvent) => {
    if (key !== null && key !== STORAGE_KEY) return;
    unsaved = undefined;
    onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}
