// components/Hero.jsx
"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { heroContent } from "@/data/siteData";
import { fontPremium } from "@/lib/fonts";

const btnPrimary =
  "rounded-[3px] bg-[#D6307F] px-6 py-3 text-[14px] font-semibold text-[#FFF7EE] shadow-[0_8px_24px_-12px_rgba(214,48,127,0.65)] transition-colors hover:bg-[#B02669]";

const btnGhost =
  "rounded-[3px] border border-[#1E3A2B] px-6 py-3 text-[14px] font-medium text-[#1E3A2B] transition-colors hover:bg-[#1E3A2B] hover:text-[#F6EEDC]";

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 text-[#3F5448]"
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
  const [isPending, startTransition] = useTransition();
  const { eyebrow, headline, searchPlaceholder, searchLabel, primaryCta, secondaryCta } = heroContent;

  const canSearch = query.trim().length > 0;

  const headlineWords = headline.trim().split(" ");
  const headlineLast = headlineWords.pop();
  const headlineLead = headlineWords.join(" ");

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    startTransition(() => {
      router.push(`/projects?q=${encodeURIComponent(q)}`);
    });
  };

  // Scroll smoothly to an in-page section (e.g. the footer) instead of
  // relying on the browser's default jump.
  const handleAnchorClick = (e) => {
    const hashIndex = primaryCta.href.indexOf("#");
    if (hashIndex === -1) return;

    const id = primaryCta.href.slice(hashIndex + 1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.history.pushState(null, "", `#${id}`);
  };

  return (
    <section
      id="top"
      className={`${fontPremium.className} relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-28 text-center`}
      style={{
        backgroundColor: "#F6EEDC",
        backgroundImage:
          "radial-gradient(55% 55% at 50% 0%, rgba(30,58,43,0.07), transparent 70%), radial-gradient(38% 38% at 84% 68%, rgba(214,48,127,0.05), transparent 70%)",
      }}
    >
      <div className="relative z-10 flex w-full flex-col items-center">
        <p
          className="fade-up text-[12px] font-medium uppercase tracking-[0.22em] text-[#3F5448]"
          style={{ "--d": "0ms" }}
        >
          {eyebrow}
        </p>

        <h1
          className="fade-up font-display mt-6 text-balance text-[clamp(3.5rem,12vw,10rem)] leading-[0.92] tracking-[-0.03em] text-[#1E3A2B]"
          style={{ "--d": "120ms" }}
        >
          {headlineLead && <>{headlineLead} </>}
          <span className="text-[#D6307F]">{headlineLast}</span>
        </h1>

        <form
          role="search"
          onSubmit={handleSearch}
          aria-busy={isPending}
          className="fade-up mt-10 flex w-full max-w-[620px] items-center gap-2 rounded-[4px] border border-[#1E3A2B]/25 bg-[#FBF7EC] p-2 pl-4 shadow-[0_1px_2px_rgba(30,58,43,0.06)] transition-colors focus-within:border-[#1E3A2B]"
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
            autoComplete="off"
            enterKeyHint="search"
            className="min-w-0 flex-1 bg-transparent px-1 text-[15px] text-[#1E3A2B] outline-none placeholder:text-[#6B7A70]"
          />
          <button
            type="submit"
            disabled={!canSearch || isPending}
            className="rounded-[3px] bg-[#D6307F] px-5 py-2.5 text-[13px] font-semibold text-[#FFF7EE] transition-colors hover:bg-[#B02669] disabled:cursor-not-allowed disabled:bg-[#1E3A2B]/15 disabled:text-[#1E3A2B]/60 disabled:shadow-none disabled:hover:bg-[#1E3A2B]/15"
          >
            {isPending ? "Searching…" : searchLabel}
          </button>
        </form>

        <div
          className="fade-up mt-6 flex flex-wrap items-center justify-center gap-3"
          style={{ "--d": "380ms" }}
        >
          <Link href={primaryCta.href} onClick={handleAnchorClick} className={btnPrimary}>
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
