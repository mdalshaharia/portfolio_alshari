// lib/admin-session.js
// Server-only session helpers. Never import this from a Client Component:
// it uses node:crypto and reads server environment secrets.
//
// The session token is an AES-256-GCM encrypted payload held in an httpOnly
// cookie. It carries the admin key so server routes can forward it to the API
// without the key ever reaching the browser.
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

export const SESSION_COOKIE = "admin_session";
export const SESSION_HINT_COOKIE = "admin_session_hint"; // readable "1" flag for UI only
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

const API_BASE = (
  process.env.ADMIN_API_URL ||
  process.env.NEXT_PUBLIC_ADMIN_API_URL ||
  process.env.NEXT_PUBLIC_SERVER_BASE_URL ||
  "http://localhost:8000"
).replace(/\/$/, "");

function sessionKey() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return null;
  return createHash("sha256").update(secret).digest();
}

const b64url = (buffer) => buffer.toString("base64url");

// Encrypts { key, exp } into a single opaque token: iv.tag.ciphertext
export function createSessionToken(payload, now = Date.now()) {
  const key = sessionKey();
  if (!key) throw new Error("ADMIN_SESSION_SECRET is not set.");

  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const data = Buffer.from(
    JSON.stringify({ ...payload, exp: Math.floor(now / 1000) + SESSION_MAX_AGE }),
    "utf8",
  );
  const ciphertext = Buffer.concat([cipher.update(data), cipher.final()]);

  return [iv, cipher.getAuthTag(), ciphertext].map(b64url).join(".");
}

// Returns the decrypted payload when authentic and unexpired, otherwise null.
export function verifySessionToken(token) {
  const key = sessionKey();
  if (!key || typeof token !== "string") return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;

  try {
    const [iv, tag, ciphertext] = parts.map((part) => Buffer.from(part, "base64url"));
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");

    const data = JSON.parse(plaintext);
    if (typeof data?.exp !== "number" || data.exp * 1000 <= Date.now()) return null;
    if (typeof data?.key !== "string" || !data.key) return null;
    return data;
  } catch {
    return null;
  }
}

// Validates the submitted key against the API, which is the source of truth.
export async function isValidAdminKey(candidate) {
  if (typeof candidate !== "string" || !candidate) return false;

  try {
    const res = await fetch(`${API_BASE}/api/admin/projects?slug=admin-login-probe`, {
      headers: { "x-admin-key": candidate },
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}
