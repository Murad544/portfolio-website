import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/shared/server/auth";
import { resetPortfolio } from "@/shared/server/storage";

export async function POST(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json(
      { error: "Unauthorized. Admin sign-in required." },
      { status: 401 },
    );
  }

  try {
    const saved = await resetPortfolio();
    return NextResponse.json(saved);
  } catch (err) {
    console.error("Failed to reset portfolio:", err);
    return NextResponse.json(
      { error: "Failed to reset portfolio." },
      { status: 500 },
    );
  }
}
