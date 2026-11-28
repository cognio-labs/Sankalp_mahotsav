import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_COOKIE,
  checkCredentials,
  clearFailures,
  clientIp,
  createSessionToken,
  isAdminConfigured,
  isSameOrigin,
  lockedForSeconds,
  recordFailure,
  sessionCookieOptions,
} from "@/lib/admin-auth";

const noStore = { "Cache-Control": "no-store" };

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, message: "Forbidden." }, { status: 403, headers: noStore });
  }
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { ok: false, message: "Admin access is not configured on this server." },
      { status: 503, headers: noStore }
    );
  }

  const ip = clientIp(request);
  const wait = lockedForSeconds(ip);
  if (wait > 0) {
    return NextResponse.json(
      { ok: false, message: `Too many attempts. Try again in ${Math.ceil(wait / 60)} minute(s).` },
      { status: 429, headers: { ...noStore, "Retry-After": String(wait) } }
    );
  }

  let body: { username?: unknown; password?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400, headers: noStore });
  }
  const username = typeof body.username === "string" ? body.username.slice(0, 200) : "";
  const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";

  if (!checkCredentials(username, password)) {
    recordFailure(ip);
    await new Promise((resolve) => setTimeout(resolve, 600)); // slow down guessing
    return NextResponse.json(
      { ok: false, message: "Incorrect username or password." },
      { status: 401, headers: noStore }
    );
  }

  clearFailures(ip);
  const response = NextResponse.json({ ok: true }, { headers: noStore });
  response.cookies.set(ADMIN_COOKIE, createSessionToken()!, sessionCookieOptions);
  return response;
}
