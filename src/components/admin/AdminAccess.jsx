// components/admin/AdminAccess.jsx
// Quiet admin entry shown at the bottom of the navbar profile panel.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "../details/ui";
// import { Lock, LockKeyhole } from "lucide-react";
import { hasAdminSessionHint } from "@/lib/admin-client";
import { LockKeyhole } from "lucide-react";

const link =
  "border-b border-transparent pb-0.5 text-[12px] text-[var(--brown-soft)] transition-colors hover:border-[var(--line)] hover:text-[var(--brown)]";

export default function AdminAccess({ onNavigate }) {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    if (hasAdminSessionHint()) queueMicrotask(() => setSignedIn(true));
  }, []);

  return (
    <section aria-label="Site administration" className="border-t border-[var(--line)]">
      <Container>
        <p className=" flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-[10px] uppercase tracking-[0.2em] text-[var(--brown-soft)]">
          Admin
          {signedIn ?
            <nav aria-label="Admin links" className="flex items-center gap-5">
              <Link href="/admin/projects/new" onClick={onNavigate} className={link}>
                Add project
              </Link>
              <Link href="/admin" onClick={onNavigate} className={link}>
                Dashboard
              </Link>
            </nav>
            :
            <Link href="/admin" onClick={onNavigate} className="" aria-hidden="true">
              <LockKeyhole size={16} strokeWidth={1.75} />
            </Link>
          }
        </p>
      </Container>
    </section>
  );
}

