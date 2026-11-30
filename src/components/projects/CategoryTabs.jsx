// components/projects/CategoryTabs.jsx
// Folder-style tabs: the active tab joins the panel below it.
// Pass the panel's id so screen readers can link the tab to its content.

"use client";

import { useRef } from "react";

export const tabId = (label) => `tab-${String(label).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

// Faint diagonal stripes behind the tabs
const STRIPES = {
  backgroundImage:
    "repeating-linear-gradient(135deg, transparent 0 7px, rgba(74,63,46,0.05) 7px 8px)",
};

export default function CategoryTabs({ tabs, active, onChange, panelId }) {
  const refs = useRef({});

  // Arrow keys, Home and End move between tabs (standard tab behaviour)
  const onKeyDown = (e, index) => {
    const last = tabs.length - 1;
    const target =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (target === null) return;
    e.preventDefault();
    const next = tabs[target];
    onChange(next.key);
    refs.current[next.key]?.focus();
  };

  return (
    <div className="overflow-x-auto rounded-t-[6px] border border-b-0 border-[var(--line)] pt-4" style={STRIPES}>
      <div role="tablist" aria-label="Project categories" className="flex min-w-max items-end border-b border-[var(--line)] px-3">
        {tabs.map((tab, i) => {
          const selected = tab.key === active;
          return (
            <button
              key={tab.key}
              ref={(el) => (refs.current[tab.key] = el)}
              id={tabId(tab.label)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tab.key)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`relative flex items-center gap-2 whitespace-nowrap rounded-t-[6px] border px-5 py-3 text-[15px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--brown)] focus-visible:ring-inset ${
                selected
                  ? "-mb-px border-[var(--line)] border-b-[var(--cream-light)] bg-[var(--cream-light)] font-medium text-[var(--brown)]"
                  : "border-transparent text-[var(--brown-soft)] hover:text-[var(--brown)]"
              }`}
            >
              {tab.label}
              <span
                className={`text-[11px] tabular-nums ${selected ? "text-[var(--brown-soft)]" : "opacity-60"} ${tab.count === 0 ? "opacity-40" : ""}`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
