// components/utils/Reveal.jsx
// Simple fade + rise when a section scrolls into view.
// Starts visible (so it works without JS / with reduced motion) and only hides
// sections that begin below the fold, then reveals them once on scroll.
"use client";

import { useEffect, useRef, useState } from "react";

export default function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    const el = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduced || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;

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

  const animation =
    phase === "hidden"
      ? "translate-y-8 opacity-0"
      : phase === "shown"
        ? "translate-y-0 opacity-100 transition duration-700 ease-out"
        : "";

  return (
    <div
      ref={ref}
      className={`${animation} motion-reduce:transition-none ${className}`}
      style={phase === "shown" && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
