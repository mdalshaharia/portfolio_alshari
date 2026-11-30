// components/Navbar.jsx
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { about } from "@/data/aboutData";
import AboutIntro from "../profile/AboutIntro";
import FactsBar from "../profile/FactsBar";
import Skills from "../profile/Skills";
import Timeline from "../profile/Timeline";
import ContactInfo from "../profile/ContactInfo";
import AdminAccess from "../admin/AdminAccess";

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
          About Me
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

      {/* Full-screen panel: profile */}
      <div id="site-menu" className={styles.panel}>
        <div className="min-h-full bg-[var(--cream)] text-[var(--brown)]">
          <AboutIntro about={about} />
          <FactsBar facts={about.facts} />
          <Skills skills={about.skills} />
          <Timeline experience={about.experience} education={about.education} />
          <ContactInfo />
          <AdminAccess onNavigate={close} />
        </div>
      </div>
    </header>
  );
}
