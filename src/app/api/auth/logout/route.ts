import { NextRequest, NextResponse } from "next/server";
import { clearAdminCookie } from "@/shared/server/auth";

export async function POST(req: NextRequest) {
  const res = NextResponse.json({ ok: true, authenticated: false });
  clearAdminCookie(req, res);
  return res;
}
