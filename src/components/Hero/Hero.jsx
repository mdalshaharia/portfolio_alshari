// components/Hero.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { heroContent } from "@/data/siteData";

const btnPrimary =
  "rounded-[3px] bg-[var(--brown)] px-5 py-2.5 text-[13px] font-semibold text-[var(--cream-light)] transition-colors hover:bg-[#3a3123]";

const btnGhost =
  "rounded-[3px] border border-[var(--line)] px-5 py-2.5 text-[13px] text-[var(--brown)] transition-colors hover:border-[var(--brown)]";

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 text-[var(--brown-soft)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { eyebrow, headline, searchPlaceholder, searchLabel, primaryCta, secondaryCta } = heroContent;

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    // Change this to wherever your search results live
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-28 text-center"
    >
      <div className="relative z-10 flex w-full flex-col items-center">
        <p
          className="fade-up text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--brown-soft)]"
          style={{ "--d": "0ms" }}
        >
          {eyebrow}
        </p>

        <h1
          className="fade-up font-display mt-6 text-balance text-[clamp(3.5rem,12vw,10rem)] leading-[0.9] tracking-[-0.045em] text-[var(--brown)]"
          style={{ "--d": "120ms" }}
        >
          {headline}
        </h1>

        <form
          role="search"
          onSubmit={handleSearch}
          className="fade-up mt-10 flex w-full max-w-[540px] items-center gap-2 rounded-[4px] border border-[var(--line)] bg-[var(--cream-light)] p-1.5 pl-3 shadow-[0_1px_2px_rgba(74,63,46,0.06)] transition-colors focus-within:border-[var(--brown)]"
          style={{ "--d": "260ms" }}
        >
          <SearchIcon />
          <label htmlFor="hero-search" className="sr-only">
            {searchLabel}
          </label>
          <input
            id="hero-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent px-1 text-[13px] text-[var(--brown)] outline-none placeholder:text-[#8f8574]"
          />
          <button
            type="submit"
            className="rounded-[3px] bg-[var(--brown)] px-4 py-2 text-[12px] font-semibold text-[var(--cream-light)] transition-colors hover:bg-[#3a3123]"
          >
            {searchLabel}
          </button>
        </form>

        <div
          className="fade-up mt-6 flex flex-wrap items-center justify-center gap-3"
          style={{ "--d": "380ms" }}
        >
          <Link href={primaryCta.href} className={btnPrimary}>
            {primaryCta.label}
          </Link>
          <Link href={secondaryCta.href} className={btnGhost}>
            {secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}