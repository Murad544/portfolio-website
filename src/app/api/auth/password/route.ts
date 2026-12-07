import { NextRequest, NextResponse } from "next/server";
import {
  isAdminRequest,
  updateAdminPassword,
  verifyAdminPassword,
} from "@/shared/server/auth";

export async function POST(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json(
      { error: "Unauthorized. Admin sign-in required." },
      { status: 401 },
    );
  }

  try {
    const { currentPassword, newPassword } = (await req.json().catch(() => ({}))) as {
      currentPassword?: unknown;
      newPassword?: unknown;
    };

    if (typeof newPassword !== "string" || newPassword.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters." },
        { status: 400 },
      );
    }

    const valid = await verifyAdminPassword(currentPassword);
    if (!valid) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 401 },
      );
    }

    await updateAdminPassword(newPassword);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Password update error:", err);
    return NextResponse.json(
      { error: "Failed to update password." },
      { status: 500 },
    );
  }
}
