// lib/admin-paths.js
// Shared, dependency-free helpers for admin redirects (usable on client + server).

export const ADMIN_LOGIN_PATH = "/admin/login";
export const ADMIN_HOME_PATH = "/admin";

// Keep post-login redirects on this site only.
export function safeNextPath(next, fallback = ADMIN_HOME_PATH) {
  if (typeof next !== "string" || !next) return fallback;
  if (!next.startsWith("/") || next.startsWith("//")) return fallback;
  if (next.includes("\\")) return fallback;
  if (next === ADMIN_LOGIN_PATH || next.startsWith(`${ADMIN_LOGIN_PATH}/`) || next.startsWith(`${ADMIN_LOGIN_PATH}?`)) {
    return fallback;
  }
  return next;
}
