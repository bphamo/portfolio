"use client";

import { useEffect, useState } from "react";
import Stamp from "@/components/stamp";
import { config } from "@/config";

const MESSAGES = {
  idle: "Copy address",
  copied: "Copied",
  failed: "Couldn't copy, select it above",
};

export default function CopyEmail() {
  const [status, setStatus] = useState<keyof typeof MESSAGES>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(config.contactEmail);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="mt-5 flex items-center gap-6 noscript:hidden">
      <button type="button" className="btn" onClick={copy}>
        <span aria-live="polite">{MESSAGES[status]}</span>
      </button>
      {status === "copied" && (
        <span aria-hidden="true" className="-rotate-6">
          <Stamp className="stamp-in px-3 py-1.5 text-2xl uppercase">Got it</Stamp>
        </span>
      )}
    </div>
  );
}
