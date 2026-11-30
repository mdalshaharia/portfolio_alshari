// app/api/admin/login/route.js
// Verifies the admin key on the server and starts an encrypted httpOnly session.
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_HINT_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  isValidAdminKey,
} from "@/lib/admin-session";

export async function POST(request) {
  let body = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  const key = body && typeof body.key === "string" ? body.key : "";
  const valid = await isValidAdminKey(key);

  if (!valid) {
    // Small delay to slow down brute-force attempts.
    await new Promise((resolve) => setTimeout(resolve, 400));
    return NextResponse.json({ error: "Invalid admin key." }, { status: 401 });
  }

  let token;
  try {
    token = createSessionToken({ key });
  } catch {
    return NextResponse.json(
      { error: "Server is missing ADMIN_SESSION_SECRET." },
      { status: 500 },
    );
  }

  const secure = process.env.NODE_ENV === "production";
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  // Non-sensitive flag so the UI can show a "signed in" state.
  response.cookies.set(SESSION_HINT_COOKIE, "1", {
    httpOnly: false,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
