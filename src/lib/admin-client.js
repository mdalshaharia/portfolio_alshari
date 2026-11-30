// lib/admin-client.js
// Client-only helpers. The hint cookie is a non-sensitive "1" flag; it grants no
// access by itself. The server always verifies the encrypted session cookie.
export const ADMIN_HINT_COOKIE = "admin_session_hint";

export function hasAdminSessionHint() {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .some((part) => part.trim() === `${ADMIN_HINT_COOKIE}=1`);
}
