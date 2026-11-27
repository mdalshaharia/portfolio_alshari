// lib/projectSchema.js
// Single source of truth for the project shape.
// Used by the form (client) AND the API (server), so both always agree.

import { siteConfig } from "../data/siteData";

export const CATEGORIES = ["Web design", "Web development", "Web app", "Dashboard", "Other"];
export const STATUSES = ["Planned", "In progress", "Live", "Archived"];

export const STACK_GROUPS = [
  {
    key: "frontend",
    label: "Frontend",
    suggestions: ["React", "Next.js", "Tailwind CSS", "JavaScript", "TypeScript", "HTML", "CSS", "Framer Motion"],
  },
  {
    key: "backend",
    label: "Backend",
    suggestions: ["Node.js", "Express", "Firebase", "NestJS", "REST API"],
  },
  {
    key: "database",
    label: "Database",
    suggestions: ["MongoDB", "PostgreSQL", "MySQL", "Firebase", "Supabase"],
  },
  {
    key: "tools",
    label: "Tools",
    suggestions: ["Git", "GitHub", "Figma", "Vercel", "Postman", "Docker"],
  },
];

export const LIMITS = {
  title: 80,
  tagline: 120,
  summary: 300,
  seoTitle: 70,
  seoDescription: 160,
};

/* ---------- Blank form ---------- */

export function emptyProject() {
  return {
    title: "",
    slug: "",
    tagline: "",
    summary: "",

    category: "Web development",
    client: "",
    year: String(new Date().getFullYear()),
    status: "In progress",
    duration: "",
    featured: false,
    order: "",

    role: "",
    team: [{ name: "", role: "" }],

    stack: { frontend: [], backend: [], database: [], tools: [] },

    overview: "",
    problem: "",
    solution: "",
    features: [""],
    results: [{ label: "", value: "" }],

    cover: { src: "", alt: "" },
    gallery: [],

    links: { live: "", repo: "", caseStudy: "" },
    tags: [],
    seo: { title: "", description: "" },
  };
}

/* ---------- Helpers ---------- */

export function slugify(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

const str = (v) => (typeof v === "string" ? v.trim() : "");
const list = (v) => (Array.isArray(v) ? v : []);
// Case-insensitive de-duplication that keeps the first spelling
const uniq = (arr) => {
  const seen = new Set();
  return arr.filter((s) => {
    const key = s.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};
const strings = (v, limit = 30) => uniq(list(v).map(str).filter(Boolean)).slice(0, limit);

// "" -> null, "12" -> 12, "abc" -> NaN
function toInt(v) {
  const s = String(v ?? "").trim();
  if (!s) return null;
  const n = Number(s);
  return Number.isInteger(n) ? n : NaN;
}

function isHttpUrl(v) {
  try {
    const u = new URL(v);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}
const isInternalPath = (v) => v.startsWith("/") && !v.startsWith("//");
const isImageRef = (v) => isInternalPath(v) || isHttpUrl(v);

/* ---------- Clean: raw form values -> the object we store ---------- */

export function cleanProject(raw = {}) {
  const stack = {};
  for (const { key } of STACK_GROUPS) stack[key] = strings(raw.stack?.[key]);

  return {
    title: str(raw.title),
    slug: slugify(raw.slug),
    tagline: str(raw.tagline),
    summary: str(raw.summary),

    category: str(raw.category),
    client: str(raw.client),
    year: toInt(raw.year),
    status: str(raw.status),
    duration: str(raw.duration),
    featured: Boolean(raw.featured),
    order: toInt(raw.order),

    role: str(raw.role),
    team: list(raw.team)
      .map((m) => ({ name: str(m?.name), role: str(m?.role) }))
      .filter((m) => m.name),

    stack,

    overview: str(raw.overview),
    problem: str(raw.problem),
    solution: str(raw.solution),
    features: list(raw.features).map(str).filter(Boolean),
    results: list(raw.results)
      .map((r) => ({ label: str(r?.label), value: str(r?.value) }))
      .filter((r) => r.label && r.value),

    cover: { src: str(raw.cover?.src), alt: str(raw.cover?.alt) },
    gallery: list(raw.gallery)
      .map((g) => ({ src: str(g?.src), alt: str(g?.alt), caption: str(g?.caption) }))
      .filter((g) => g.src),

    links: {
      live: str(raw.links?.live),
      repo: str(raw.links?.repo),
      caseStudy: str(raw.links?.caseStudy),
    },
    tags: uniq(list(raw.tags).map((t) => slugify(str(t))).filter(Boolean)).slice(0, 12),
    seo: { title: str(raw.seo?.title), description: str(raw.seo?.description) },
  };
}

// Fill blanks that can be derived (case study link, SEO text)
export function withDefaults(data) {
  return {
    ...data,
    links: { ...data.links, caseStudy: data.links.caseStudy || `/projects/${data.slug}` },
    seo: {
      title: data.seo.title || `${data.title} | ${siteConfig.name}`,
      description: data.seo.description || data.summary.slice(0, LIMITS.seoDescription),
    },
  };
}

/* ---------- Validate ---------- */
// Returns { data, errors, valid }. Error keys are dotted paths, e.g. "team.0.name".

export function validateProject(raw = {}) {
  const d = cleanProject(raw);
  const errors = {};
  const add = (path, message) => {
    if (!errors[path]) errors[path] = message;
  };

  // Basics
  if (!d.title) add("title", "Title is required.");
  else if (d.title.length > LIMITS.title) add("title", `Keep the title under ${LIMITS.title} characters.`);

  if (d.slug.length < 2) add("slug", "Slug is required (letters, numbers and hyphens).");

  if (d.tagline.length > LIMITS.tagline) add("tagline", `Keep the tagline under ${LIMITS.tagline} characters.`);

  if (!d.summary) add("summary", "Add a short summary.");
  else if (d.summary.length < 10) add("summary", "Summary is a bit short.");
  else if (d.summary.length > LIMITS.summary) add("summary", `Keep the summary under ${LIMITS.summary} characters.`);

  // Details
  if (!CATEGORIES.includes(d.category)) add("category", "Choose a category.");
  if (!STATUSES.includes(d.status)) add("status", "Choose a status.");

  if (d.year === null) add("year", "Year is required.");
  else if (Number.isNaN(d.year) || d.year < 2000 || d.year > 2100) add("year", "Enter a valid year.");

  if (d.order !== null && (Number.isNaN(d.order) || d.order < 0)) add("order", "Use a whole number, 0 or more.");

  // Team
  list(raw.team).forEach((m, i) => {
    if (str(m?.role) && !str(m?.name)) add(`team.${i}.name`, "Add a name or remove this row.");
  });

  // Results
  list(raw.results).forEach((r, i) => {
    const label = str(r?.label);
    const value = str(r?.value);
    if (label && !value) add(`results.${i}.value`, "Add a value.");
    if (value && !label) add(`results.${i}.label`, "Add a label.");
  });

  // Cover
  if (d.cover.src && !isImageRef(d.cover.src)) add("cover.src", "Use a path like /images/x.jpg or a full https:// URL.");
  if (d.cover.src && !d.cover.alt) add("cover.alt", "Describe the image for accessibility.");

  // Gallery
  list(raw.gallery).forEach((g, i) => {
    const src = str(g?.src);
    if (!src && (str(g?.alt) || str(g?.caption))) add(`gallery.${i}.src`, "Add an image or remove this row.");
    if (src && !isImageRef(src)) add(`gallery.${i}.src`, "Use a path like /images/x.jpg or a full https:// URL.");
    if (src && !str(g?.alt)) add(`gallery.${i}.alt`, "Alt text is required.");
  });

  // Links
  if (d.links.live && !isHttpUrl(d.links.live)) add("links.live", "Enter a full URL starting with https://");
  if (d.links.repo && !isHttpUrl(d.links.repo)) add("links.repo", "Enter a full URL starting with https://");
  if (d.links.caseStudy && !isInternalPath(d.links.caseStudy) && !isHttpUrl(d.links.caseStudy))
    add("links.caseStudy", "Use a path like /projects/my-project or a full URL.");

  // SEO
  if (d.seo.title.length > LIMITS.seoTitle) add("seo.title", `Keep it under ${LIMITS.seoTitle} characters.`);
  if (d.seo.description.length > LIMITS.seoDescription)
    add("seo.description", `Keep it under ${LIMITS.seoDescription} characters.`);

  return { data: d, errors, valid: Object.keys(errors).length === 0 };
}