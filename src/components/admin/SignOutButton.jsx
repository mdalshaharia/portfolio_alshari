// components/admin/SignOutButton.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignOutButton({ className = "" }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function signOut() {
    if (pending) return;
    setPending(true);

    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      /* clear the cookie next time the session expires */
    }

    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <button type="button" onClick={signOut} disabled={pending} className={className}>
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
