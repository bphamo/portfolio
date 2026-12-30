"use client";

import { useEffect, useState } from "react";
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
    <button type="button" className="btn mt-8 noscript:hidden" onClick={copy}>
      <span aria-live="polite">{MESSAGES[status]}</span>
    </button>
  );
}
