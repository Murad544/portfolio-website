import { NextRequest, NextResponse } from "next/server";
import {
  attachSessionCookie,
  signSessionToken,
  verifyAdminPassword,
} from "@/shared/server/auth";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { password?: unknown };
    const valid = await verifyAdminPassword(body.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid administrator password." },
        { status: 401 },
      );
    }

    const token = await signSessionToken();
    const res = NextResponse.json({ ok: true, authenticated: true });
    attachSessionCookie(req, res, token);
    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Authentication error." },
      { status: 500 },
    );
  }
}
