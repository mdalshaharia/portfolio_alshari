// components/Navbar.jsx
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
// import { navLinks, siteConfig, socialLinks } from "../data/siteData";
import styles from "./Navbar.module.css";
import { navLinks, siteConfig, socialLinks } from "@/data/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  // Close with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Lock page scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={styles.shell} data-open={open}>
      {/* Top bar: logo + toggle */}
      <div className={styles.bar}>
        <Link href="/" className={styles.logo} onClick={close}>
          <span className={styles.dot} />
          {siteConfig.name}
        </Link>

        <button
          type="button"
          className={styles.toggle}
          onClick={toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className={styles.line} />
          <span className={styles.line} />
        </button>
      </div>

      {/* Full-screen panel: links + your info */}
      <div id="site-menu" className={styles.panel}>
        <div className="mx-auto grid min-h-full max-w-6xl gap-10 px-6 pb-10 pt-4 md:grid-cols-[1.2fr_1fr] md:gap-16 md:px-10 md:pt-10">
          {/* Left: navigation */}
          <nav aria-label="Main" className="flex flex-col justify-center">
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.label} className={styles.reveal} style={{ "--i": i }}>
                  <Link href={link.href} className={styles.link} onClick={close}>
                    <span className={styles.linkIndex}>0{i + 1}</span>
                    <span className={styles.linkLabel}>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: info & details */}
          <div className="flex flex-col gap-10 md:justify-center">
            <section className={styles.reveal} style={{ "--i": navLinks.length }}>
              <p className={styles.eyebrow}>{siteConfig.role}</p>
              <p className={styles.bio}>{siteConfig.bio}</p>
            </section>

            <section className={styles.reveal} style={{ "--i": navLinks.length + 1 }}>
              <p className={styles.eyebrow}>Get in touch</p>
              <a href={`mailto:${siteConfig.email}`} className={styles.email}>
                {siteConfig.email}
              </a>
              <p className={styles.meta}>{siteConfig.location}</p>
            </section>

            <section className={styles.reveal} style={{ "--i": navLinks.length + 2 }}>
              <p className={styles.eyebrow}>Elsewhere</p>
              <ul className={styles.socials}>
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.social}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <p className={`${styles.reveal} ${styles.status}`} style={{ "--i": navLinks.length + 3 }}>
              <span className={styles.pulse} />
              {siteConfig.availability}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}