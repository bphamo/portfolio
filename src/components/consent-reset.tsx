"use client";

import { setConsent } from "@/lib/consent";

export default function ConsentReset() {
  return (
    <button type="button" className="link hover:text-fg noscript:hidden" onClick={() => setConsent("unset")}>
      Analytics choice
    </button>
  );
}
