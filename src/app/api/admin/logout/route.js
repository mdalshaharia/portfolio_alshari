// app/api/admin/logout/route.js
import { NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_HINT_COOKIE } from "@/lib/admin-session";

export async function POST() {
  const secure = process.env.NODE_ENV === "production";
  const response = NextResponse.json({ ok: true });

  for (const name of [SESSION_COOKIE, SESSION_HINT_COOKIE]) {
    response.cookies.set(name, "", {
      httpOnly: name === SESSION_COOKIE,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  }

  return response;
}
