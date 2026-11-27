"use client";

import { useEffect, useRef, useState } from "react";
import { Cormorant_Garamond, Playfair_Display, Inter } from "next/font/google";

/* ---------- Fonts ---------- */
const numeral = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300"],
  display: "swap",
});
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

/* ---------- Content (edit here only) ---------- */
const CONTENT = {
  chapter: "Chapter II",
  label: "What I do",
  intro: "Designing and building websites with clarity, rhythm and care.",
  services: [
    {
      title: "Web Design",
      text: "Considered websites with clear structure and refined type.",
    },
    {
      title: "Full-Stack Development",
      text: "Fast, dependable builds from interface to database.",
    },
    {
      title: "Web Apps & Dashboards",
      text: "Portals and tools that simplify daily work.",
    },
    {
      title: "Organisation Sites",
      text: "Community and event sites that are easy to run.",
    },
  ],
};

/* ---------- Theme (change colors here) ---------- */
const THEME = {
  bg: "bg-[#4a3f2d]",
  line: "border-[#625540]",
  hover: "hover:bg-[#524735]",
  title: "text-[#f6ecd9]",
  numeral: "text-[#cfb59a]",
  muted: "text-[#e2a974]",
  chapter: "text-[#f0b98a]",
};

/* ---------- Reveal-on-scroll hook (runs once) ---------- */
function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Skip animation entirely if the user prefers reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

/* ---------- Component ---------- */
export default function ServicesChapter() {
  const { ref, visible } = useInView();

  // One shared entrance: fade + small rise, staggered per column
  const reveal = () =>
    `transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
    }`;
  const delay = (i) => ({ transitionDelay: `${i * 90}ms` });

  return (
    <section
      ref={ref}
      aria-labelledby="services-heading"
      className={`${THEME.bg} ${body.className} w-full`}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        {/* Intro column */}
        <div
          className={`${THEME.line} flex min-h-[18rem] flex-col justify-between border-b p-5 sm:col-span-2 lg:col-span-1 lg:min-h-[32rem] lg:border-b-0 lg:p-6 ${reveal()}`}
          style={delay(0)}
        >
          <p
            className={`${heading.className} ${THEME.chapter} text-[11px] uppercase tracking-wide`}
          >
            {CONTENT.chapter}
          </p>

          <div>
            <p
              className={`${THEME.muted} mb-3 text-[10px] uppercase tracking-[0.2em]`}
            >
              {CONTENT.label}
            </p>
            <h2
              id="services-heading"
              className={`${THEME.title} max-w-[16rem] text-xl font-medium leading-snug sm:text-2xl lg:text-[1.35rem]`}
            >
              {CONTENT.intro}
            </h2>
          </div>
        </div>

        {/* Service columns */}
        <ul className="contents">
          {CONTENT.services.map((item, i) => (
            <li
              key={item.title}
              className={`${THEME.line} ${THEME.hover} group flex min-h-[18rem] flex-col justify-between border-b p-5 transition-colors duration-300 even:sm:border-l odd:sm:border-l-0 lg:min-h-[32rem] lg:border-b-0 lg:border-l lg:p-6 ${reveal()}`}
              style={delay(i + 1)}
            >
              <span
                aria-hidden="true"
                className={`${numeral.className} ${THEME.numeral} text-5xl leading-none transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div>
                <h3
                  className={`${heading.className} ${THEME.title} text-xl uppercase leading-tight`}
                >
                  {item.title}
                </h3>
                <p
                  className={`${THEME.muted} mt-3 max-w-[14rem] text-[11px] leading-relaxed`}
                >
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}