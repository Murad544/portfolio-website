import type { NextRequest, NextResponse } from "next/server";
import { getRuntimeEnv, kvGetText, kvPutText } from "./cloudflareEnv";

export const SESSION_COOKIE = "murad_os_session";
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const AUTH_KV_KEY = "murad_os:auth";

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function fromBase64Url(input: string): Uint8Array {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4 === 0 ? "" : "=".repeat(4 - (base64.length % 4));
  const binary = atob(base64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = textEncoder.encode(a);
  const bufB = textEncoder.encode(b);
  if (bufA.length !== bufB.length) return false;
  let diff = 0;
  for (let i = 0; i < bufA.length; i++) {
    diff |= bufA[i] ^ bufB[i];
  }
  return diff === 0;
}

async function derivePasswordHash(
  password: string,
  saltHex: string,
): Promise<string> {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: textEncoder.encode(saltHex),
      iterations: 100_000,
      hash: "SHA-256",
    },
    keyMaterial,
    256,
  );
  return toHex(new Uint8Array(bits));
}

async function getHmacKey(): Promise<CryptoKey> {
  const { authSecret } = await getRuntimeEnv();
  const secret =
    authSecret || "dev-only-murad-os-win98-secret-change-in-production";
  return crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
}

export async function isUsingDefaultPassword(): Promise<boolean> {
  const { adminPassword } = await getRuntimeEnv();
  if (adminPassword) return false;
  const override = await kvGetText(AUTH_KV_KEY);
  return !override;
}

export async function verifyAdminPassword(
  candidate: unknown,
): Promise<boolean> {
  if (typeof candidate !== "string" || candidate.length === 0) return false;

  const rawOverride = await kvGetText(AUTH_KV_KEY);
  if (rawOverride) {
    try {
      const parsed = JSON.parse(rawOverride) as { salt?: string; hash?: string };
      if (parsed?.salt && parsed?.hash) {
        const derived = await derivePasswordHash(candidate, parsed.salt);
        return safeEqualString(derived, parsed.hash);
      }
    } catch {
      // Fall back to configured password
    }
  }

  const { adminPassword } = await getRuntimeEnv();
  const expected = adminPassword || "murad98";
  return safeEqualString(candidate, expected);
}

export async function updateAdminPassword(newPassword: string): Promise<void> {
  const saltBytes = crypto.getRandomValues(new Uint8Array(16));
  const salt = toHex(saltBytes);
  const hash = await derivePasswordHash(newPassword, salt);
  await kvPutText(
    AUTH_KV_KEY,
    JSON.stringify({ salt, hash, updatedAt: new Date().toISOString() }),
  );
}

export async function signSessionToken(): Promise<string> {
  const nonceBytes = crypto.getRandomValues(new Uint8Array(8));
  const payload = {
    role: "admin",
    exp: Date.now() + TOKEN_TTL_MS,
    nonce: toHex(nonceBytes),
  };
  const encoded = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const key = await getHmacKey();
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    textEncoder.encode(encoded),
  );
  const sig = toBase64Url(new Uint8Array(sigBuffer));
  return `${encoded}.${sig}`;
}

export async function verifySessionToken(
  token: string | undefined,
): Promise<boolean> {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;

  const key = await getHmacKey();
  const expectedBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    textEncoder.encode(encoded),
  );
  const expectedSig = toBase64Url(new Uint8Array(expectedBuffer));
  if (!safeEqualString(sig, expectedSig)) return false;

  try {
    const payload = JSON.parse(
      textDecoder.decode(fromBase64Url(encoded)),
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

export async function isAdminRequest(req: NextRequest): Promise<boolean> {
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
