"use server";

import { cookies } from "next/headers";
import { updateTag } from "next/cache";
import { SESSION_COOKIE, verifySessionToken } from "./admin-session";

export async function revalidateProjects() {
  // Server Functions are reachable directly, so authorize here rather than
  // relying on the proxy matcher alone.
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!verifySessionToken(token)) throw new Error("Unauthorized");

  updateTag("projects");
}
