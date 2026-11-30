// components/admin/AdminEditLink.jsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { hasAdminSessionHint } from "@/lib/admin-client";

// Only shows an Edit link when this browser has an admin session hint,
// so public visitors never see it.
export default function AdminEditLink({ slug, className = "" }) {
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    if (hasAdminSessionHint()) queueMicrotask(() => setHasKey(true));
  }, []);

  if (!hasKey || !slug) return null;

  return (
    <Link
      href={`/projects/${slug}/edit`}
      className={`inline-flex items-center gap-2 rounded-[3px] border border-[var(--line)] px-3 py-1.5 text-[12px] text-[var(--brown)] transition-colors hover:border-[var(--brown)] ${className}`}
    >
      Edit project
    </Link>
  );
}
