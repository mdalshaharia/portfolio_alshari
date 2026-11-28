import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";

const PAGE_SIZE = 8;

const BASE_URL = (
  process.env.NEXT_PUBLIC_SERVER_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

const QUERY_KEYS = ["search", "category", "sort", "page"];

function buildUrl(path, params) {
  const qs = new URLSearchParams();

  for (const key of QUERY_KEYS) {
    const value = params[key];
    if (typeof value === "string" && value) qs.set(key, value);
  }

  if (params.limit) qs.set("limit", String(params.limit));
  if (params.featured) qs.set("featured", "true");

  const query = qs.toString();
  return `${BASE_URL}${path}${query ? `?${query}` : ""}`;
}

export async function getproducts(params = {}) {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");

  const res = await fetch(buildUrl("/projects", { limit: PAGE_SIZE, ...params }), {
    next: { revalidate: 60, tags: ["projects"] },
  });

  if (!res.ok) throw new Error("Failed to load projects");

  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export const getProduct = cache(async (id) => {
  if (!id) return null;

  const res = await fetch(`${BASE_URL}/projects/${encodeURIComponent(id)}`, {
    next: { revalidate: 60, tags: ["projects"] },
  });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load project");
  return res.json();
});
