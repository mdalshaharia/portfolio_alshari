// app/api/admin/projects/[id]/route.js
import { forwardAdminRequest, isSameOrigin, jsonError } from "@/lib/admin-api";

export async function PUT(request, { params }) {
  if (!isSameOrigin(request)) return jsonError("Invalid origin.", 403);

  const { id } = await params;
  if (!id) return jsonError("Missing project id.", 400);

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) return jsonError("Expected a JSON body.", 415);

  const body = await request.text();
  return forwardAdminRequest(request, `/api/admin/projects/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body,
  });
}

export async function DELETE(request, { params }) {
  if (!isSameOrigin(request)) return jsonError("Invalid origin.", 403);

  const { id } = await params;
  if (!id) return jsonError("Missing project id.", 400);

  return forwardAdminRequest(request, `/api/admin/projects/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
