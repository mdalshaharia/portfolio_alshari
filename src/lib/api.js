// lib/api.js
// Browser-side admin API client. Calls this app's server routes (same origin),
// which verify the httpOnly session cookie and attach the admin key server-side.
// The admin key is therefore never exposed to the browser.
//
// The server routes forward to the Express API:
//   GET    /api/admin/projects?slug=&exclude=
//   POST   /api/admin/projects
//   PUT    /api/admin/projects/:id
//   DELETE /api/admin/projects/:id
//   POST   /api/admin/upload            (multipart: file, folder)
//
// Uploads are stored by this app under public/images/<folder>/ and served from
// the same origin. See src/app/api/admin/** and src/lib/admin-api.js.

export const ENDPOINTS = {
  projects: "/api/admin/projects",
  upload: "/api/admin/upload",
};

const jsonOf = (res) => res.json().catch(() => ({}));

// -> "available" | "taken" | "unauthorized" | "error"   (throws if the server is unreachable)
export async function checkSlug(slug, signal, excludeId) {
  const params = new URLSearchParams({ slug });
  if (excludeId) params.set("exclude", excludeId);

  const res = await fetch(`${ENDPOINTS.projects}?${params}`, {
    credentials: "same-origin",
    signal,
  });
  if (res.status === 401) return "unauthorized";
  if (!res.ok) return "error";
  const json = await jsonOf(res);
  return json.available ? "available" : "taken";
}

// -> { ok, status, json }   (throws if the server is unreachable)
export async function createProject(payload) {
  const res = await fetch(ENDPOINTS.projects, {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return { ok: res.ok, status: res.status, json: await jsonOf(res) };
}

// -> { ok, status, json }   (throws if the server is unreachable)
export async function updateProject(idOrSlug, payload) {
  const res = await fetch(`${ENDPOINTS.projects}/${encodeURIComponent(idOrSlug)}`, {
    method: "PUT",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return { ok: res.ok, status: res.status, json: await jsonOf(res) };
}

// -> { ok, status, json }   (throws if the server is unreachable)
export async function deleteProject(idOrSlug) {
  const res = await fetch(`${ENDPOINTS.projects}/${encodeURIComponent(idOrSlug)}`, {
    method: "DELETE",
    credentials: "same-origin",
  });
  return { ok: res.ok, status: res.status, json: await jsonOf(res) };
}

// -> the image URL/path. Throws an Error whose message is safe to show to the user.
export async function uploadImage(file, folder) {
  const body = new FormData();
  body.append("file", file);
  body.append("folder", folder);

  let res;
  try {
    res = await fetch(ENDPOINTS.upload, {
      method: "POST",
      credentials: "same-origin",
      body,
    });
  } catch {
    throw new Error("Can't reach the server.");
  }
  const json = await jsonOf(res);
  if (!res.ok || !json.src) throw new Error(json.error || "Upload failed.");
  return json.src;
}
