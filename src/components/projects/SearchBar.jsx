// components/projects/SearchBar.jsx
"use client";

import { forwardRef } from "react";

const SearchBar = forwardRef(function SearchBar({ value, onChange, onClear }, ref) {
  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      className="flex w-full max-w-[620px] items-center gap-2 rounded-[4px] border border-[var(--line)] bg-[var(--cream-light)] px-3 py-1.5 shadow-[0_1px_2px_rgba(30,58,43,0.06)] transition-colors focus-within:border-[var(--brown)]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 text-[var(--brown-soft)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>

      <label htmlFor="project-search" className="sr-only">
        Search projects
      </label>
      <input
        ref={ref}
        id="project-search"
        type="text"
        inputMode="search"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && onClear()}
        placeholder="Search by name, technology or topic"
        className="min-w-0 flex-1 bg-transparent px-1 py-2 text-[15px] text-[var(--brown)] outline-none placeholder:text-[#6B7A70]"
      />

      {value ? (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-[3px] text-[18px] leading-none text-[var(--brown-soft)] transition-colors hover:text-[var(--brown)]"
        >
          ×
        </button>
      ) : (
        <kbd
          aria-hidden="true"
          className="hidden h-6 w-6 shrink-0 place-items-center rounded-[3px] border border-[var(--line)] text-[11px] text-[var(--brown-soft)] sm:grid"
        >
          /
        </kbd>
      )}
    </form>
  );
});

export default SearchBar;
