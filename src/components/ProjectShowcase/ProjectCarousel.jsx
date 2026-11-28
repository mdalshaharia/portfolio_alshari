"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Playfair_Display, Inter } from "next/font/google";

/* ---------- Fonts ---------- */
const heading = Playfair_Display({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const SECTION_LABEL = "Recent projects";
const FADE_MS = 200;

/* ---------- Theme (change colors here) ---------- */
const THEME = {
  bg: "bg-[#f3f1ea]",
  ink: "text-[#4a3f2d]",
  text: "text-[#3b4252]",
  accent: "text-[#b8651b]",
  line: "border-[#dcd7c9]",
  panel: "bg-[#c9b497]",
  panelLine: "border-[#d9c9b0]",
  button: "bg-[#4a3f2d] text-[#f6ecd9] hover:bg-[#5a4d38]",
};

const pad = (n) => String(n).padStart(2, "0");

function Arrow({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

function Cover({ image, priority }) {
  if (!image?.src) {
    return (
      <>
        <div
          aria-hidden="true"
          className={`${THEME.panelLine} absolute inset-3 border`}
        />
        <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-[10px] text-[#4a3f2d]/80">
          Project screenshot: add an image to show it here
        </p>
      </>
    );
  }

  // Remote uploads aren't known at build time; skip the optimizer for those.
  if (/^https?:\/\//i.test(image.src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image.src}
        alt={image.alt || ""}
        className="h-full w-full object-cover"
        loading={priority ? "eager" : "lazy"}
      />
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt || ""}
      fill
      sizes="(min-width: 1024px) 58vw, 100vw"
      className="object-cover"
      priority={priority}
    />
  );
}

/* ---------- Component ---------- */
export default function ProjectCarousel({ projects }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const timer = useRef(null);
  const total = projects.length;
  const project = projects[index];

  useEffect(() => () => clearTimeout(timer.current), []);

  if (!project) return null;

  const go = (dir) => {
    if (total < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = (index + dir + total) % total;

    if (reduce) {
      setIndex(next);
      return;
    }
    // Fade out, swap content, fade in
    setVisible(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setIndex(next);
      setVisible(true);
    }, FADE_MS);
  };

  const fade = `transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
  }`;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={SECTION_LABEL}
      className={`${THEME.bg} ${body.className} w-full`}
    >
      <div className="mx-auto grid max-w-[1440px] gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:p-10">
        {/* Left: text */}
        <div className="flex min-h-[22rem] flex-col justify-between lg:min-h-[34rem]">
          {/* Top bar: label + counter + controls */}
          <div className="flex items-center justify-between">
            <p className={`${THEME.accent} text-[10px] uppercase tracking-[0.2em]`}>
              {SECTION_LABEL}
            </p>

            <div className={`${THEME.ink} flex items-center gap-3 text-[11px]`}>
              <span aria-hidden="true" className="tabular-nums tracking-widest">
                {pad(index + 1)} / {pad(total)}
              </span>
              {total > 1 && (
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous project"
                    className={`${THEME.line} flex h-8 w-8 items-center justify-center border transition-colors hover:bg-[#e8e4d8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a3f2d]`}
                  >
                    <Arrow className="rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next project"
                    className={`${THEME.line} flex h-8 w-8 items-center justify-center border transition-colors hover:bg-[#e8e4d8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a3f2d]`}
                  >
                    <Arrow />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Project details */}
          <div aria-live="polite" className={fade}>
            <h2
              className={`${heading.className} ${THEME.ink} text-5xl leading-[0.95] tracking-tight sm:text-6xl`}
            >
              {project.title}
            </h2>

            <p className={`${THEME.text} mt-6 max-w-sm text-[13px] leading-relaxed`}>
              {project.description}
            </p>

            <dl className={`${THEME.line} mt-6 grid max-w-sm grid-cols-2 gap-4 border-t pt-4`}>
              <div>
                <dt className={`${THEME.accent} text-[9px] uppercase tracking-[0.18em]`}>
                  Role
                </dt>
                <dd className={`${THEME.ink} mt-1 text-[11px]`}>{project.role}</dd>
              </div>
              <div>
                <dt className={`${THEME.accent} text-[9px] uppercase tracking-[0.18em]`}>
                  Stack
                </dt>
                <dd className={`${THEME.ink} mt-1 text-[11px]`}>{project.stack}</dd>
              </div>
            </dl>

            <Link
              href={project.href}
              className={`${THEME.button} group mt-8 inline-flex items-center gap-2 px-5 py-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a3f2d]`}
            >
              View project
              <Arrow className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
              <span className="sr-only">: {project.title}</span>
            </Link>
          </div>
        </div>

        {/* Right: image */}
        <div
          className={`${THEME.panel} relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:min-h-[34rem] ${fade}`}
        >
          <Cover image={project.image} priority={index === 0} />
        </div>
      </div>
    </section>
  );
}
