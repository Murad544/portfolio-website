import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "murad-os-portfolio",
    runtime: "nextjs-16.5",
    timestamp: new Date().toISOString(),
  });
}
