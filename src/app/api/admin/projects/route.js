// app/api/admin/projects/route.js
import { forwardAdminRequest, isSameOrigin, jsonError } from "@/lib/admin-api";

// Slug availability check.
export async function GET(request) {
  const params = new URLSearchParams();
  const slug = request.nextUrl.searchParams.get("slug");
  const exclude = request.nextUrl.searchParams.get("exclude");
  if (slug) params.set("slug", slug);
  if (exclude) params.set("exclude", exclude);

  const query = params.toString();
  return forwardAdminRequest(request, `/api/admin/projects${query ? `?${query}` : ""}`);
}

// Create a project.
export async function POST(request) {
  if (!isSameOrigin(request)) return jsonError("Invalid origin.", 403);

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) return jsonError("Expected a JSON body.", 415);

  const body = await request.text();
  return forwardAdminRequest(request, "/api/admin/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
}
