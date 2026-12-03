"use client";

import { useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * Progressive enhancement: the mailto link always works; this button only appears
 * once JavaScript and the Clipboard API are available.
 */
export function CopyEmail({ email, tone = "band" }: { email: string; tone?: "band" | "paper" }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  // Server snapshot is false, so the button renders only after hydration (no mismatch).
  const supported = useSyncExternalStore(noopSubscribe, () => !!navigator.clipboard, () => false);

  if (!supported) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  }

  const styles =
    tone === "band"
      ? "border-band-text/50 text-band-text hover:border-band-accent hover:text-band-accent"
      : "border-line-strong text-ink hover:border-accent-strong hover:text-accent-strong";
  const done = state === "copied";

  return (
    <span className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={copy}
        className={`btn t-label inline-flex min-h-11 items-center gap-2 rounded-[2px] border px-4 py-2 ${styles} ${
          done ? "border-band-accent text-band-accent" : ""
        }`}
      >
        {done ? <span aria-hidden="true">✓</span> : null}
        {done ? "Copied" : "Copy email"}
      </button>
      <span role="status" aria-live="polite" className={state === "failed" ? "t-small" : "sr-only"}>
        {state === "copied" ? "Email address copied to the clipboard" : state === "failed" ? "Couldn't copy. Please use the link." : ""}
      </span>
    </span>
  );
}
