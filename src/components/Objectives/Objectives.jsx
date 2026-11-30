// components/Objectives.jsx
// Home page "objective" section: three headlines, each with a short description.
// Everything you might want to edit is in the OBJECTIVES array and the two strings below it.
"use client";

import { useEffect, useRef, useState } from "react";

const EYEBROW = "My objective";
const HEADING = "Websites that look right, work well and arrive on time.";

const OBJECTIVES = [
  {
    title: "Professional design",
    text: "Clean, considered interfaces with clear structure, strong typography and room to breathe. Your brand, presented with care.",
    points: ["Layout & typography", "Brand-led visuals", "Mobile-first"],
    // Icons: simple 24x24 stroke shapes
    icon: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </>
    ),
  },
  {
    title: "Solid building",
    text: "Fast, accessible, maintainable code on a modern stack. Built to be easy to run today and ready to grow tomorrow.",
    points: ["React & Next.js", "Node & MongoDB", "Clean, documented code"],
    icon: (
      <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </>
    ),
  },
  {
    title: "Fast delivery",
    text: "A clear plan, steady updates and on-time launches, so your website goes live exactly when you need it.",
    points: ["Clear timelines", "Regular updates", "Quick turnaround"],
    icon: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
  },
];

export default function Objectives() {
  const ref = useRef(null);

  // "idle" = fully visible (server render, no JavaScript, reduced motion).
  // Only a section that starts below the fold is hidden, then revealed when it scrolls into view.
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    const el = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduced || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return; // already on screen

    setPhase("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Props for any element that fades up. Hiding is instant; only the reveal is animated.
  const reveal = (i, base = "") => ({
    className: `${base} ${
      phase === "hidden"
        ? "translate-y-6 opacity-0"
        : phase === "shown"
          ? "translate-y-0 opacity-100 transition duration-700 ease-out"
          : ""
    }`,
    style: phase === "shown" ? { transitionDelay: `${i * 120}ms` } : undefined,
  });

  return (
    <section
      id="objective"
      ref={ref}
      aria-labelledby="objective-title"
      className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-10"
    >
      {/* Heading */}
      <div {...reveal(0, "max-w-3xl")}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--brown-soft)]">{EYEBROW}</p>
        <h2
          id="objective-title"
          className="font-display mt-4 text-balance text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.98] tracking-[-0.04em] text-[var(--brown)]"
        >
          {HEADING}
        </h2>
      </div>

      {/* Three objectives */}
      <ol className="mt-14 grid border-b border-[var(--line)] md:mt-20 md:grid-cols-3">
        {OBJECTIVES.map((item, i) => (
          <li
            key={item.title}
            className="group border-t border-[var(--line)] md:border-l md:first:border-l-0"
          >
            <div {...reveal(i + 1, "h-full p-6 sm:p-8 lg:p-10")}>
              <div className="flex items-center justify-between">
                <span className="font-display text-[44px] leading-none tracking-[-0.03em] text-[var(--brown-soft)] opacity-60 transition-opacity group-hover:opacity-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-[4px] border border-[var(--line)] text-[var(--brown)] transition-colors group-hover:border-[var(--brown)] group-hover:bg-[var(--brown)] group-hover:text-[var(--cream-light)]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {item.icon}
                  </svg>
                </span>
              </div>

              <h3 className="font-display mt-14 text-[clamp(2rem,3.2vw,2.75rem)] leading-[1] tracking-[-0.03em] text-[var(--brown)] md:mt-20">
                {item.title}
              </h3>
              <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[var(--brown-soft)]">{item.text}</p>

            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}