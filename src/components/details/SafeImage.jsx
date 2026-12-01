// components/project/SafeImage.jsx
"use client";

import { useCallback, useState } from "react";

const FIT = { cover: "object-cover", contain: "object-contain" };

// An <img> that never shows a broken-image icon: falls back to a tan block with a label.
export default function SafeImage({ src, alt, label, fit = "cover", priority = false, className = "" }) {
  const [failed, setFailed] = useState(false);

  // Catches images that failed before React hydrated
  const ref = useCallback((img) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`grid h-full w-full place-items-center bg-[#E4DCC8] px-4 text-center text-[#3F5448] ${className}`}
      >
        <span className="font-display text-[clamp(1.25rem,3vw,2rem)] opacity-70">{label}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full ${FIT[fit]} ${className}`}
    />
  );
}