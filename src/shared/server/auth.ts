import crypto from "node:crypto";
import fs from "node:fs";
import fsPromises from "node:fs/promises";
import path from "node:path";
import type { NextRequest, NextResponse } from "next/server";

export const SESSION_COOKIE = "murad_os_session";
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    "dev-only-murad-os-win98-secret-change-in-production"
  );
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function isUsingDefaultPassword(dataDir: string): boolean {
  return (
    !process.env.ADMIN_PASSWORD &&
    !fs.existsSync(path.join(dataDir, "auth.json"))
  );
}

export async function verifyAdminPassword(
  dataDir: string,
  candidate: unknown,
): Promise<boolean> {
  if (typeof candidate !== "string" || candidate.length === 0) return false;
  const authFile = path.join(dataDir, "auth.json");
  try {
    const raw = await fsPromises.readFile(authFile, "utf8");
    const parsed = JSON.parse(raw) as { salt?: string; hash?: string };
    if (parsed?.salt && parsed?.hash) {
      const derived = hashPassword(candidate, parsed.salt);
      return safeEqualString(derived, parsed.hash);
    }
  } catch {
    // Fall back to env / dev password when no override file exists
  }

  const expected = process.env.ADMIN_PASSWORD || "murad98";
  return safeEqualString(candidate, expected);
}

export async function updateAdminPassword(
  dataDir: string,
  newPassword: string,
): Promise<void> {
  await fsPromises.mkdir(dataDir, { recursive: true });
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = hashPassword(newPassword, salt);
  const authFile = path.join(dataDir, "auth.json");
  const tmpFile = `${authFile}.${Date.now()}.tmp`;
  await fsPromises.writeFile(
    tmpFile,
    JSON.stringify({ salt, hash, updatedAt: new Date().toISOString() }, null, 2),
    "utf8",
  );
  await fsPromises.rename(tmpFile, authFile);
}

export function signSessionToken(): string {
  const payload = {
    role: "admin",
    exp: Date.now() + TOKEN_TTL_MS,
    nonce: crypto.randomBytes(8).toString("hex"),
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");
  if (!safeEqualString(sig, expectedSig)) return false;

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as { role?: string; exp?: number };
    return payload?.role === "admin" && Number(payload?.exp) > Date.now();
  } catch {
    return false;
  }
}

export function getTokenFromNextRequest(req: NextRequest): string | undefined {
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  return req.cookies.get(SESSION_COOKIE)?.value;
}

export function isAdminRequest(req: NextRequest): boolean {
  return verifySessionToken(getTokenFromNextRequest(req));
}

function isSecureRequest(req: NextRequest): boolean {
  return (
    req.nextUrl.protocol === "https:" ||
    req.headers.get("x-forwarded-proto") === "https"
  );
}

export function attachSessionCookie(
  req: NextRequest,
  res: NextResponse,
  token: string,
): void {
  res.cookies.set(SESSION_COOKIE, token, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(req),
    maxAge: Math.floor(TOKEN_TTL_MS / 1000),
  });
}

export function clearAdminCookie(req: NextRequest, res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE, "", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(req),
    maxAge: 0,
  });
}
