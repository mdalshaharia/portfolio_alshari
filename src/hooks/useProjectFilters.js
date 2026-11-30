// hooks/useProjectFilters.js
// All the Projects page logic in one place: search + category tab + pagination.
// The state lives in the URL (?q=…&category=…&page=…) so links can be shared and the
// Back button works. Components just render what this hook returns.

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "../lib/projectSchema";

export const PAGE_SIZE = 6;
export const ALL = "All";

const byOrder = (a, b) => (a.order ?? 9999) - (b.order ?? 9999);

// One lowercase string per project that the search looks through
function searchText(p) {
  return [
    p.title, p.tagline, p.summary, p.client, p.category, p.role, p.status, p.year,
    ...(p.tags ?? []),
    ...Object.values(p.stack ?? {}).flat(),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export default function useProjectFilters(projects) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  /* ---------- static data ---------- */

  const indexed = useMemo(
    () => [...projects].sort(byOrder).map((project) => ({ project, text: searchText(project) })),
    [projects],
  );

  // Tabs: only categories that have projects, in your preferred order
  const categories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category).filter(Boolean));
    const known = CATEGORIES.filter((c) => present.has(c));
    const other = [...present].filter((c) => !CATEGORIES.includes(c));
    return [...known, ...other];
  }, [projects]);

  /* ---------- state from the URL ---------- */

  const urlQuery = (params.get("q") ?? "").trim();
  const rawCategory = params.get("category");
  const category = categories.includes(rawCategory) ? rawCategory : ALL;
  const rawPage = Number.parseInt(params.get("page") ?? "1", 10);

  const push = useCallback(
    (updates, { replace = true } = {}) => {
      const next = new URLSearchParams(params.toString());
      for (const [key, value] of Object.entries(updates)) {
        const empty = value === "" || value == null || value === ALL || (key === "page" && Number(value) <= 1);
        if (empty) next.delete(key);
        else next.set(key, String(value));
      }
      const qs = next.toString();
      const url = qs ? `${pathname}?${qs}` : pathname;
      (replace ? router.replace : router.push)(url, { scroll: false });
    },
    [params, pathname, router],
  );

  /* ---------- search box (debounced into the URL) ---------- */

  const [text, setText] = useState(params.get("q") ?? "");

  // URL changed from outside (Back button, clear): update the box.
  // Deferred so we never call setState synchronously inside the effect.
  useEffect(() => {
    const timer = setTimeout(() => {
      setText((current) => (current.trim() === urlQuery ? current : urlQuery));
    }, 0);
    return () => clearTimeout(timer);
  }, [urlQuery]);

  // Typing: wait 250ms, then update the URL and go back to page 1
  useEffect(() => {
    if (text.trim() === urlQuery) return;
    const timer = setTimeout(() => push({ q: text.trim(), page: 1 }), 250);
    return () => clearTimeout(timer);
  }, [text, urlQuery, push]);

  /* ---------- filtering ---------- */

  const matches = useMemo(() => {
    const terms = urlQuery.toLowerCase().split(/\s+/).filter(Boolean);
    return indexed.filter((item) => terms.every((term) => item.text.includes(term))).map((item) => item.project);
  }, [indexed, urlQuery]);

  // Tab counts follow the search, so they always match what you'd see
  const counts = useMemo(() => {
    const result = { [ALL]: matches.length };
    for (const c of categories) result[c] = matches.filter((p) => p.category === c).length;
    return result;
  }, [matches, categories]);

  const visible = useMemo(
    () => (category === ALL ? matches : matches.filter((p) => p.category === category)),
    [matches, category],
  );

  /* ---------- pagination ---------- */

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const page = Math.min(Math.max(Number.isNaN(rawPage) ? 1 : rawPage, 1), totalPages);
  const start = (page - 1) * PAGE_SIZE;
  const items = visible.slice(start, start + PAGE_SIZE);

  /* ---------- actions ---------- */

  const setCategory = useCallback((value) => push({ category: value, page: 1 }), [push]);
  const setPage = useCallback((value) => push({ page: value }, { replace: false }), [push]);
  const clear = useCallback(() => {
    setText("");
    push({ q: "", category: "", page: 1 });
  }, [push, setText]);

  return {
    // search box
    text,
    setText,
    // tabs
    categories,
    category,
    counts,
    setCategory,
    // results
    items,
    total: visible.length,
    showingFrom: visible.length ? start + 1 : 0,
    showingTo: start + items.length,
    filtered: Boolean(urlQuery) || category !== ALL,
    clear,
    // pagination
    page,
    totalPages,
    setPage,
  };
}
