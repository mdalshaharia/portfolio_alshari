// lib/admin-api.js
// Server-side bridge: verifies the admin session cookie, then forwards the
// request to the API with the admin key attached. The key never reaches the browser.
import { SESSION_COOKIE, verifySessionToken } from "./admin-session";

const API_BASE = (
  process.env.ADMIN_API_URL ||
  process.env.NEXT_PUBLIC_ADMIN_API_URL ||
  process.env.NEXT_PUBLIC_SERVER_BASE_URL ||
  "http://localhost:8000"
).replace(/\/$/, "");

export function jsonError(message, status) {
  return Response.json({ error: message }, { status });
}

// Only same-origin browser requests may mutate data (CSRF defense).
export function isSameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

function getAdminKey(request) {
  const session = verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  return typeof session?.key === "string" && session.key ? session.key : null;
}

// Forwards `path` to the API and relays its response. Returns a Response so the
// caller can simply `return forwardAdminRequest(...)`.
export async function forwardAdminRequest(request, path, init = {}) {
  const key = getAdminKey(request);
  if (!key) {
    return jsonError("Your admin session has expired. Please sign in again.", 401);
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: { ...(init.headers || {}), "x-admin-key": key },
      signal: AbortSignal.timeout(30_000),
      cache: "no-store",
    });
  } catch {
    return jsonError("Can't reach the API right now.", 502);
  }

  const body = await response.text();
  return new Response(body || null, {
    status: response.status,
    headers: {
      "Content-Type": response.headers.get("content-type") || "application/json",
    },
  });
}
