"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/lib/content";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.socialLinks.rawEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — fall back to opening the mail client
      window.location.href = profile.socialLinks.email;
    }
  };

  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-muted-foreground transition-[scale,border-color,color] duration-(--duration-hover) ease-out hover:border-accent hover:text-foreground active:scale-[0.97]"
      aria-label={copied ? "Email copied to clipboard" : `Copy email address ${profile.socialLinks.rawEmail}`}
    >
      {profile.socialLinks.rawEmail}
      <span key={copied ? "copied" : "idle"} className="swap-enter inline-flex">
        {copied ? (
          <Check className="size-3.5 text-accent-strong" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
      </span>
      <span className="sr-only" role="status">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
