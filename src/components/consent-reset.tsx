"use client";

import { setConsent } from "@/lib/consent";

export default function ConsentReset() {
  return (
    <button type="button" className="link py-2 noscript:hidden" onClick={() => setConsent("unset")}>
      Analytics choice
    </button>
  );
}
