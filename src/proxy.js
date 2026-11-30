// proxy.js
// Server-side gate for admin screens. Next.js 16 renamed `middleware` to `proxy`.
import { NextResponse } from "next/server";
import { ADMIN_HOME_PATH, ADMIN_LOGIN_PATH, safeNextPath } from "./lib/admin-paths";
import { SESSION_COOKIE, verifySessionToken } from "./lib/admin-session";

export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const session = verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  const isLogin = pathname === ADMIN_LOGIN_PATH || pathname === `${ADMIN_LOGIN_PATH}/`;

  if (isLogin) {
    if (session) {
      const next = safeNextPath(request.nextUrl.searchParams.get("next"), ADMIN_HOME_PATH);
      return NextResponse.redirect(new URL(next, request.url));
    }
    return NextResponse.next();
  }

  if (session) return NextResponse.next();

  const loginUrl = new URL(ADMIN_LOGIN_PATH, request.url);
  loginUrl.searchParams.set("next", safeNextPath(`${pathname}${search}`, ADMIN_HOME_PATH));
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/projects/:path*/edit"],
};
