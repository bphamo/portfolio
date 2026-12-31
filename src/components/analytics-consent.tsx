"use client";

import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { readConsent, setConsent, subscribeToConsent } from "@/lib/consent";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** A page short enough to show its end has room for the question below it. */
function introInView() {
  const intro = document.getElementById("top");
  const end = document.querySelector("footer");
  if (!intro || !end) return false;
  return intro.getBoundingClientRect().bottom > 0 && end.getBoundingClientRect().bottom > window.innerHeight;
}

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribeToConsent, readConsent, () => "declined");

  if (consent === "accepted") return <Analytics />;
  if (consent === "declined") return null;
  // The key makes each page look for its own intro.
  return <Question key={pathname} />;
}

function Question() {
  // It would cover the intro's contact buttons, so it waits.
  const waiting = useSyncExternalStore(subscribeToScroll, introInView, () => true);
  if (waiting) return null;

  return (
    <section
      aria-label="Analytics choice"
      className="banner-in bottom-3 z-30 mx-3 mb-3 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[0.6rem] border-[2.5px] border-fg bg-bg p-4 sm:max-w-xl print:hidden [@media(height>=44rem)]:sticky"
    >
      <p className="flex-1 basis-60 text-base leading-snug">
        Can I count this visit? Vercel Analytics records pages, device type and country, without
        cookies.
      </p>
      <div className="flex gap-2">
        <button type="button" className="btn btn-quiet" onClick={() => setConsent("declined")}>
          No thanks
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => setConsent("accepted")}>
          Allow
        </button>
      </div>
    </section>
  );
}
