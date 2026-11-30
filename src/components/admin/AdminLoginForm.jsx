// components/admin/AdminLoginForm.jsx
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { safeNextPath } from "@/lib/admin-paths";

const input =
  "w-full rounded-[4px] border border-[var(--line)] bg-white/70 px-3 py-2.5 text-[14px] outline-none transition-colors placeholder:text-[#a39a88] focus:border-[var(--brown)]";
const button =
  "inline-flex items-center justify-center gap-2 rounded-[3px] bg-[var(--brown)] px-5 py-2.5 text-[13px] font-semibold text-[var(--cream-light)] transition-colors hover:bg-[#3a3123] disabled:cursor-not-allowed disabled:opacity-60";

export default function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNextPath(searchParams.get("next"));
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!key || pending) return;

    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error || "Invalid admin key.");
        return;
      }

      router.replace(next);
      router.refresh();
    } catch {
      setError("Can't reach the server. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
      <div>
        <label htmlFor="admin-key" className="mb-1.5 block text-[12px] font-medium">
          Admin key
        </label>
        <input
          id="admin-key"
          type="password"
          autoComplete="off"
          value={key}
          onChange={(event) => setKey(event.target.value)}
          placeholder="Your admin key"
          className={input}
          autoFocus
        />
      </div>

      {error && (
        <p role="alert" className="text-[13px] text-[#b4533a]">
          {error}
        </p>
      )}

      <button type="submit" disabled={pending || !key} className={button}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
