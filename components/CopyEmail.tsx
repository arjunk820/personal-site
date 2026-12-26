"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked by permissions or a non-secure origin —
      // fall back to the mail client so the button is never a dead end.
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-3 rounded-lg bg-signal px-6 py-3.5 font-mono text-sm text-ink transition-colors hover:bg-signal-soft"
      >
        <span className="sr-only">Copy email address</span>
        {/* Both labels share one grid cell so the button keeps its width when they swap. */}
        <span className="grid text-left">
          <span className={`[grid-area:1/1] ${copied ? "invisible" : ""}`}>{site.email}</span>
          <span className={`[grid-area:1/1] ${copied ? "" : "invisible"}`}>copied to clipboard</span>
        </span>
        <span aria-hidden className="w-4 text-center opacity-60">
          {copied ? "✓" : "⧉"}
        </span>
      </button>
      <span className="sr-only" role="status">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </div>
  );
}
