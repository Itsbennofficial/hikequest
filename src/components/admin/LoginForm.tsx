"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [error, setError] = useState(
    params.get("error") === "not-admin"
      ? "That account is not an administrator on this site."
      : "",
  );
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");

    const data = new FormData(e.currentTarget);
    const { error: signInError } = await createClient().auth.signInWithPassword({
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
    });

    if (signInError) {
      // Deliberately vague: never reveal whether the address has an account.
      setError("Those details did not work. Check the email address and password.");
      setBusy(false);
      return;
    }

    router.replace(params.get("next") ?? "/admin");
    router.refresh();
  }

  const field =
    "mt-2 w-full rounded-lg border border-line bg-white px-4 py-3.5 text-sm outline-none transition focus:border-green-600";

  return (
    <form onSubmit={onSubmit} className="mt-8 rounded-xl bg-white p-6 shadow-lift">
      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wide text-forest">
        Email
      </label>
      <input id="email" name="email" type="email" required autoComplete="username" className={field} />

      <label htmlFor="password" className="mt-5 block text-xs font-semibold uppercase tracking-wide text-forest">
        Password
      </label>
      <input id="password" name="password" type="password" required
             autoComplete="current-password" className={field} />

      {error && (
        <p role="alert" className="mt-4 rounded-lg border border-gold bg-gold/15 p-3 text-sm text-forest">
          {error}
        </p>
      )}

      <button type="submit" disabled={busy}
              className="mt-6 w-full rounded-lg bg-green-700 px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-green-600 disabled:opacity-60">
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
