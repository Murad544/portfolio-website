import { NextRequest, NextResponse } from "next/server";
import {
  isAdminRequest,
  isUsingDefaultPassword,
} from "@/shared/server/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const [authenticated, usingDefaultPassword] = await Promise.all([
    isAdminRequest(req),
    isUsingDefaultPassword(),
  ]);
  return NextResponse.json({
    authenticated,
    usingDefaultPassword,
  });
}
