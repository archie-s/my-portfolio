"use client";

import { useState } from "react";

/** Fallback for visitors without a mail app: copies the address to the clipboard. */
export default function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers: select-and-copy fallback.
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      data-cursor={copied ? "Copied" : "Copy"}
      className={`group inline-flex min-h-11 items-center gap-3 rounded-full border border-line px-4 font-mono text-xs tracking-widest transition-colors hover:border-accent ${className ?? ""}`}
    >
      <span className="normal-case tracking-normal text-fg/85">{email}</span>
      <span className="uppercase text-accent" aria-live="polite">
        {copied ? "Copied ✓" : "Copy"}
      </span>
    </button>
  );
}
