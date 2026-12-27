"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<{ kind: "idle" | "busy" | "sent" | "error"; text?: string }>({ kind: "idle" });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ kind: "busy" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (res.ok) {
        form.reset();
        return setStatus({ kind: "sent", text: "Message sent. I'll reply by email." });
      }
      const { error } = await res.json();
      setStatus({ kind: "error", text: res.status === 400 ? error : "The message wasn't sent. Please email me instead." });
    } catch {
      setStatus({ kind: "error", text: "The message wasn't sent. Check your connection and try again." });
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
      <label>Message<textarea name="message" rows={5} maxLength={4000} required /></label>
      <input className="sr-only" name="website" tabIndex={-1} autoComplete="off" aria-hidden />
      <button className="btn" disabled={status.kind === "busy"}>{status.kind === "busy" ? "Sending" : "Send message"}</button>
      <p role="status" className={status.kind === "error" ? "form-error" : ""}>{status.text}</p>
    </form>
  );
}
