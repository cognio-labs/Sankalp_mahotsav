import "server-only";

import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

/**
 * Single-admin login for /admin.
 *
 *  - Credentials live in ADMIN_USERNAME / ADMIN_PASSWORD. If either is missing
 *    the admin area is disabled (fail closed).
 *  - A successful login sets an httpOnly cookie holding `expiry.signature`,
 *    signed with a key derived from the credentials, so changing the password
 *    signs everybody out.
 */

export const ADMIN_COOKIE = "mahotsav_admin";
export const SESSION_SECONDS = 8 * 60 * 60;

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/admin",
  maxAge: SESSION_SECONDS,
};

function credentials() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  return username && password ? { username, password } : null;
}

export function isAdminConfigured() {
  return credentials() !== null;
}

const sha256 = (value: string) =>
  crypto.createHash("sha256").update(value).digest();

/** Constant-time string comparison (hashes first so lengths always match). */
function safeEqual(a: string, b: string) {
  return crypto.timingSafeEqual(sha256(a), sha256(b));
}

export function checkCredentials(username: string, password: string) {
  const creds = credentials();
  if (!creds) return false;
  // Evaluate both so timing doesn't reveal which one was wrong.
  const userOk = safeEqual(username, creds.username);
  const passOk = safeEqual(password, creds.password);
  return userOk && passOk;
}

function sign(payload: string, creds: { username: string; password: string }) {
  const key = crypto
    .createHmac("sha256", creds.password)
    .update(`mahotsav-admin-session-v1|${creds.username}`)
    .digest();
  return crypto.createHmac("sha256", key).update(payload).digest("base64url");
}

export function createSessionToken() {
  const creds = credentials();
  if (!creds) return null;
  const expires = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  return `${expires}.${sign(expires, creds)}`;
}

function verifyToken(token: string | undefined) {
  const creds = credentials();
  if (!creds || !token) return false;
  const [expires, signature, ...rest] = token.split(".");
  if (!expires || !signature || rest.length > 0) return false;
  if (!/^\d+$/.test(expires) || Number(expires) < Date.now() / 1000) return false;
  return safeEqual(signature, sign(expires, creds));
}

/** For Server Components (must be called inside a <Suspense> boundary). */
export async function hasAdminSession() {
  const store = await cookies();
  return verifyToken(store.get(ADMIN_COOKIE)?.value);
}

/** For Route Handlers. */
export function requestHasAdminSession(request: NextRequest) {
  return verifyToken(request.cookies.get(ADMIN_COOKIE)?.value);
}

/** Rejects cross-site POSTs. Requests without an Origin header (curl, same-origin GET) pass. */
export function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

// ---- Login throttling (per server instance, best effort) -------------------

const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; resetAt: number }>();

export function clientIp(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

/** Seconds until the caller may try again, or 0 if allowed. */
export function lockedForSeconds(ip: string) {
  const entry = failures.get(ip);
  if (!entry || entry.resetAt < Date.now()) return 0;
  return entry.count >= MAX_FAILURES ? Math.ceil((entry.resetAt - Date.now()) / 1000) : 0;
}

export function recordFailure(ip: string) {
  const now = Date.now();
  for (const [key, value] of failures) if (value.resetAt < now) failures.delete(key);
  const entry = failures.get(ip);
  if (!entry || entry.resetAt < now) failures.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  else entry.count += 1;
}

export function clearFailures(ip: string) {
  failures.delete(ip);
}
