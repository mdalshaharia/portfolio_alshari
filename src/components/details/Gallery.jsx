// components/project/Gallery.jsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SafeImage from "./SafeImage";
import { Container, SectionTitle } from "./ui";

const navBtn =
  "absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[rgba(240,238,232,0.3)] text-[18px] transition-colors hover:border-[var(--cream)]";

export default function Gallery({ images = [], title = "Project" }) {
  const [index, setIndex] = useState(null);
  const trigger = useRef(null);
  const closeButton = useRef(null);
  const open = index !== null;

  const openAt = (i, event) => {
    trigger.current = event.currentTarget;
    setIndex(i);
  };
  const close = useCallback(() => {
    setIndex(null);
    trigger.current?.focus(); // give focus back to the thumbnail you came from
  }, []);
  const step = useCallback((dir) => setIndex((i) => (i + dir + images.length) % images.length), [images.length]);

  // Keyboard: Esc closes, arrows move. Page scroll is locked while open.
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, close, step]);

  if (!images.length) return null;
  const current = open ? images[index] : null;
  const stop = (e) => e.stopPropagation();

  return (
    <section aria-labelledby="gallery-title" className="mt-16">
      <Container>
        <SectionTitle id="gallery-title" eyebrow="Gallery">
          Screens &amp; details
        </SectionTitle>

        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {images.map((image, i) => (
            <li key={`${image.src}-${i}`}>
              <button
                type="button"
                onClick={(e) => openAt(i, e)}
                aria-label={`Open image: ${image.caption || image.alt}`}
                className="group block w-full text-left"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-[6px] border border-[var(--line)] bg-[#E4DCC8]">
                  <SafeImage
                    src={image.src}
                    alt={image.alt}
                    label={image.caption || title}
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                {image.caption && <p className="mt-2 text-[12px] text-[var(--brown-soft)]">{image.caption}</p>}
              </button>
            </li>
          ))}
        </ul>
      </Container>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={close}
          className="fixed inset-0 z-[60] flex flex-col bg-[rgba(30,25,18,0.94)] text-[var(--cream)]"
        >
          <div className="flex items-center justify-between px-5 py-4 text-[12px]" onClick={stop}>
            <span className="tabular-nums opacity-70">
              {index + 1} / {images.length}
            </span>
            <button
              ref={closeButton}
              type="button"
              onClick={close}
              className="rounded-[3px] border border-[rgba(240,238,232,0.3)] px-3 py-1.5 transition-colors hover:border-[var(--cream)]"
            >
              Close
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <div className="h-full w-full max-w-5xl" onClick={stop}>
              <SafeImage key={current.src} src={current.src} alt={current.alt} label={current.caption || title} fit="contain" />
            </div>
            {images.length > 1 && (
              <>
                <button type="button" aria-label="Previous image" onClick={(e) => { stop(e); step(-1); }} className={`${navBtn} left-3 sm:left-6`}>
                  ←
                </button>
                <button type="button" aria-label="Next image" onClick={(e) => { stop(e); step(1); }} className={`${navBtn} right-3 sm:right-6`}>
                  →
                </button>
              </>
            )}
          </div>

          {current.caption && (
            <p className="px-5 py-4 text-center text-[13px] opacity-80" onClick={stop}>
              {current.caption}
            </p>
          )}
        </div>
      )}
    </section>
  );
}