"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

export default function LoginForm() {
  const [status, setStatus] = useState<"idle" | "busy" | "wrong">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("busy");
    const result = await signIn("credentials", {
      username: form.get("username"),
      password: form.get("password"),
      redirect: false,
    });
    if (result?.ok) window.location.assign("/admin/dashboard");
    else setStatus("wrong");
  }

  return (
    <main className="login">
      <form onSubmit={submit} className="form">
        <h1>Admin sign in</h1>
        <label>Username<input name="username" autoComplete="username" required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
        <button className="btn" disabled={status === "busy"}>{status === "busy" ? "Signing in" : "Sign in"}</button>
        {status === "wrong" && <p role="alert" className="form-error">Wrong username or password.</p>}
      </form>
    </main>
  );
}
