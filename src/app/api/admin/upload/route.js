// app/api/admin/upload/route.js
// Stores uploaded images on this server under public/images/<folder>/ and
// returns the public path. The Express API has no upload endpoint, so doing it
// here keeps the feature working without an external service.
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { isSameOrigin, jsonError } from "@/lib/admin-api";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/admin-session";

const MAX_BYTES = 5 * 1024 * 1024;

// MIME type -> file extension. Only these formats are accepted.
const ALLOWED = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

// Folder names come from the browser, so keep them to a safe, predictable shape.
function safeFolder(value) {
  return (
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "misc"
  );
}

export async function POST(request) {
  if (!isSameOrigin(request)) return jsonError("Invalid origin.", 403);

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!verifySessionToken(token)) {
    return jsonError("Your admin session has expired. Please sign in again.", 401);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return jsonError("Expected multipart/form-data.", 415);
  }

  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BYTES + 1024 * 1024) return jsonError("Image must be 5 MB or smaller.", 413);

  const form = await request.formData().catch(() => null);
  if (!form) return jsonError("Invalid upload.", 400);

  const file = form.get("file");
  if (!(file instanceof Blob)) return jsonError("Choose an image to upload.", 400);

  const ext = ALLOWED[file.type];
  if (!ext) return jsonError("Use a JPG, PNG, WebP or AVIF image.", 415);
  if (file.size > MAX_BYTES) return jsonError("Image must be 5 MB or smaller.", 413);
  if (file.size === 0) return jsonError("That file is empty.", 400);

  const folder = safeFolder(form.get("folder"));
  const name = `${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;
  const dir = path.join(process.cwd(), "public", "images", folder);

  try {
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  } catch {
    return jsonError("Couldn't save the image. Please try again.", 500);
  }

  return Response.json({ src: `/images/${folder}/${name}` }, { status: 201 });
}
