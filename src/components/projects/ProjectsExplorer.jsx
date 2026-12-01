// components/projects/ProjectsExplorer.jsx
// Search bar + category tabs + results grid + pagination.
// All logic comes from useProjectFilters; this file only arranges the pieces.

"use client";

import { useEffect, useRef } from "react";
import useProjectFilters, { ALL } from "../../hooks/useProjectFilters";
import SearchBar from "./SearchBar";
import CategoryTabs, { tabId } from "./CategoryTabs";
import ProjectCard from "./ProjectCard";
import Pagination from "./Pagination";

const PANEL_ID = "projects-panel";

export default function ProjectsExplorer({ projects }) {
  const f = useProjectFilters(projects);
  const searchRef = useRef(null);
  const topRef = useRef(null);

  // Press "/" anywhere to jump to the search box
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? "");
      if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // New page: bring the top of the results back into view
  const goToPage = (n) => {
    f.setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const tabs = [
    { key: ALL, label: "All", count: f.counts[ALL] },
    ...f.categories.map((c) => ({ key: c, label: c, count: f.counts[c] })),
  ];
  const activeLabel = f.category === ALL ? "All" : f.category;

  return (
    <div>
      <SearchBar ref={searchRef} value={f.text} onChange={f.setText} onClear={f.clear} />

      <div ref={topRef} className="mt-8 scroll-mt-24">
        <CategoryTabs tabs={tabs} active={f.category} onChange={f.setCategory} panelId={PANEL_ID} />

        <div
          id={PANEL_ID}
          role="tabpanel"
          aria-labelledby={tabId(activeLabel)}
          className="rounded-b-[6px] border border-t-0 border-[var(--line)] bg-[var(--cream-light)] p-4 sm:p-6"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-[13px] text-[var(--brown-soft)]">
              {f.total === 0
                ? "No projects found"
                : `Showing ${f.showingFrom}–${f.showingTo} of ${f.total} project${f.total === 1 ? "" : "s"}`}
            </p>
            {f.filtered && (
              <button
                type="button"
                onClick={f.clear}
                className="text-[12px] text-[var(--brown)] underline underline-offset-4 hover:no-underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {f.items.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {f.items.map((project, i) => (
                <li key={project.slug} className="flex">
                  <div className="flex w-full">
                    <ProjectCard project={project} priority={i < 3} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid place-items-center px-4 py-16 text-center">
              <p className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-none tracking-[-0.02em]">
                Nothing matches that
              </p>
              <p className="mt-3 max-w-sm text-[15px] text-[var(--brown-soft)]">
                Try a different word, or look at another category.
              </p>
              <button
                type="button"
                onClick={f.clear}
                className="mt-6 rounded-[3px] bg-[#D6307F] px-5 py-2.5 text-[13px] font-semibold text-[#FFF7EE] shadow-[0_8px_24px_-12px_rgba(214,48,127,0.65)] transition-colors hover:bg-[#B02669]"
              >
                Show all projects
              </button>
            </div>
          )}

          <Pagination page={f.page} totalPages={f.totalPages} onChange={goToPage} />
        </div>
      </div>
    </div>
  );
}
