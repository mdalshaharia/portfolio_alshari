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

  try {
    const res = await fetch(buildUrl("/projects", { limit: PAGE_SIZE, ...params }));

    if (!res.ok) {
      console.error(`Failed to load projects: ${res.status} ${res.statusText}`);
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Failed to load projects:", error);
    return [];
  }
}

export async function getProduct(id) {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");

  if (!id) return null;

  try {
    const res = await fetch(`${BASE_URL}/projects/${encodeURIComponent(id)}`);

    if (res.status === 404) return null;
    if (!res.ok) {
      console.error(`Failed to load project ${id}: ${res.status} ${res.statusText}`);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error(`Failed to load project ${id}:`, error);
    return null;
  }
}
