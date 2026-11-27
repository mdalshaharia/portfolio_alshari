// lib/api.js
// The ONLY file that talks to your server. When you build the Express API, this is
// the only place you may need to change (URLs, headers, response handling).
//
// ─────────────────────────────────────────────────────────────────────────────
// EXPRESS CONTRACT
// Every request carries the header  x-admin-key: <the key typed on the page>
// (enable CORS for your Next.js origin and allow that header).
//
// GET  /api/admin/projects?slug=my-slug
//      200 { available: true | false }
//      401 { error }
//
// POST /api/admin/projects            JSON body = the final project (your schema)
//      201 { project: { id, slug, title } }
//      409 { error, errors: { slug: "This slug is already in use." } }
//      422 { error, errors: { "<field path>": "message" } }   e.g. "title", "team.0.name"
//      401 { error }
//      The body has NO id / createdAt / updatedAt: the server adds those, and sets
//      `order` when it arrives as null. Validate again on the server; never trust the browser.
//
// POST /api/admin/upload              multipart/form-data: file, folder
//      201 { src }     (an absolute URL is best, e.g. https://cdn.example.com/x.jpg)
//      4xx { error }   (JPG, PNG, WebP or AVIF, max 5 MB)
// ─────────────────────────────────────────────────────────────────────────────

const BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

export const ENDPOINTS = {
  projects: `${BASE}/api/admin/projects`,
  upload: `${BASE}/api/admin/upload`,
};

const authHeaders = (adminKey) => ({ "x-admin-key": adminKey });

// -> "available" | "taken" | "unauthorized" | "error"   (throws if the server is unreachable)
export async function checkSlug(slug, adminKey, signal) {
  const res = await fetch(`${ENDPOINTS.projects}?slug=${encodeURIComponent(slug)}`, {
    headers: authHeaders(adminKey),
    signal,
  });
  if (res.status === 401) return "unauthorized";
  if (!res.ok) return "error";
  const json = await res.json().catch(() => ({}));
  return json.available ? "available" : "taken";
}

// -> { ok, status, json }   (throws if the server is unreachable)
export async function createProject(payload, adminKey) {
  const res = await fetch(ENDPOINTS.projects, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders(adminKey) },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, json };
}

// -> the image URL/path. Throws an Error whose message is safe to show to the user.
export async function uploadImage(file, folder, adminKey) {
  const body = new FormData();
  body.append("file", file);
  body.append("folder", folder);

  let res;
  try {
    res = await fetch(ENDPOINTS.upload, { method: "POST", headers: authHeaders(adminKey), body });
  } catch {
    throw new Error("Can't reach the server.");
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.src) throw new Error(json.error || "Upload failed.");
  return json.src;
}