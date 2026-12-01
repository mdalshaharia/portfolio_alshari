// components/Footer.jsx
// One footer for the whole site: logo, social links, "Contact me" button.
// Text and links come from data/siteData.js (siteConfig + socialLinks).
"use client";

import { siteConfig,socialLinks } from "@/data/siteData";
import Link from "next/link";
import { usePathname } from "next/navigation";
// import { siteConfig, socialLinks } from "../data/siteData";

const YEAR = 2026;

/* ---------- Social icons (add more by label, lowercase) ---------- */

const ICONS = {
  github:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
};

function SocialIcon({ label }) {
  const path = ICONS[label.toLowerCase()];

  // Unknown network: show a generic "link" icon instead of breaking
  if (!path) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 4.43" />
        <path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07l1.33-1.33" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor">
      <path d={path} />
    </svg>
  );
}

/* ---------- Contact icons ---------- */

function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

const telHref = (phone) => `tel:${String(phone).replace(/[^\d+]/g, "")}`;

/* ---------- Footer ---------- */

export default function Footer() {
  const pathname = usePathname();

  // The admin screens have their own fixed action bar, so no footer there
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer id="contact" className="scroll-mt-24 mt-auto border-t border-[var(--line)]">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
        {/* Closing call to action */}
        <div className="flex flex-col gap-6 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[12px] uppercase tracking-[0.2em] text-[var(--brown-soft)]">Let&apos;s work together</p>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.02em] text-[var(--brown)]">
              Have a project in mind?
            </h2>
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex w-fit items-center gap-2 rounded-[3px] bg-[#D6307F] px-6 py-3 text-[14px] font-semibold text-[#FFF7EE] shadow-[0_8px_24px_-12px_rgba(214,48,127,0.65)] transition-colors hover:bg-[#B02669]"
          >
            Start a project ↗
          </a>
        </div>

        <div className="flex flex-col gap-8 border-t border-[var(--line)] pt-8 md:flex-row md:items-center md:justify-between">

          {/* Social links */}
          <ul className="flex flex-wrap items-center gap-2">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                  title={social.label}
                  className="grid h-10 w-10 place-items-center rounded-[4px] border border-[var(--line)] text-[var(--brown)] transition-colors hover:border-[var(--brown)] hover:bg-[var(--brown)] hover:text-[var(--cream-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brown)]"
                >
                  <SocialIcon label={social.label} />
                </a>
              </li>
            ))}
          </ul>

          {/* Contact details */}
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3">
            {siteConfig.phone && (
              <li>
                <a
                  href={telHref(siteConfig.phone)}
                  className="inline-flex items-center gap-2 text-[14px] text-[var(--brown)] transition-colors hover:text-[var(--brown-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brown)]"
                >
                  <PhoneIcon />
                  {siteConfig.phone}
                </a>
              </li>
            )}
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 text-[14px] text-[var(--brown)] transition-colors hover:text-[var(--brown-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brown)]"
              >
                <MailIcon />
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-8 border-t border-[var(--line)] pt-6 text-[12px] text-[var(--brown-soft)]">
          © {YEAR} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}