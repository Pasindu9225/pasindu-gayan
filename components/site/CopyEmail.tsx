"use client";

import { useEffect, useState } from "react";

/** Copies the address. Opens the mail app instead when the browser refuses. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      location.href = `mailto:${email}`;
    }
  };
  return <button type="button" className="key" onClick={copy}><span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span></button>;
}
