// app/api/admin/upload/route.js
import { forwardAdminRequest, isSameOrigin, jsonError } from "@/lib/admin-api";

const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request) {
  if (!isSameOrigin(request)) return jsonError("Invalid origin.", 403);

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return jsonError("Expected multipart/form-data.", 415);
  }

  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BYTES + 1024 * 1024) return jsonError("Image must be 5 MB or smaller.", 413);

  const form = await request.formData().catch(() => null);
  if (!form) return jsonError("Invalid upload.", 400);

  return forwardAdminRequest(request, "/api/admin/upload", {
    method: "POST",
    body: form,
  });
}
