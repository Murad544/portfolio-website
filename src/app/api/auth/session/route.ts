import { NextRequest, NextResponse } from "next/server";
import {
  isAdminRequest,
  isUsingDefaultPassword,
} from "@/shared/server/auth";
import { getDataDir } from "@/shared/server/storage";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  return NextResponse.json({
    authenticated: isAdminRequest(req),
    usingDefaultPassword: isUsingDefaultPassword(getDataDir()),
  });
}
