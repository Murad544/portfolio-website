import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/shared/server/auth";
import {
  readPortfolio,
  validatePortfolioPayload,
  writePortfolio,
} from "@/shared/server/storage";
import type { IPortfolioData } from "@/shared/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const portfolio = await readPortfolio();
    return NextResponse.json(portfolio);
  } catch (err) {
    console.error("Failed to read portfolio:", err);
    return NextResponse.json(
      { error: "Failed to load portfolio data." },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json(
      { error: "Unauthorized. Admin sign-in required." },
      { status: 401 },
    );
  }

  try {
    const body = (await req.json()) as unknown;
    const validationError = validatePortfolioPayload(body);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }
    const saved = await writePortfolio(body as IPortfolioData);
    return NextResponse.json(saved);
  } catch (err) {
    console.error("Failed to save portfolio:", err);
    return NextResponse.json(
      { error: "Failed to persist portfolio." },
      { status: 500 },
    );
  }
}
