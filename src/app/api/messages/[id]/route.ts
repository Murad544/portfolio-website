import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/shared/server/auth";
import { deleteMessage, markMessageRead } from "@/shared/server/storage";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json(
      { error: "Unauthorized. Admin sign-in required." },
      { status: 401 },
    );
  }

  try {
    const { id } = await context.params;
    const body = (await req.json().catch(() => ({}))) as { read?: boolean };
    const updated = await markMessageRead(id, body.read ?? true);
    return NextResponse.json(updated);
  } catch (err) {
    console.error("Failed to update message:", err);
    return NextResponse.json(
      { error: "Failed to update message." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json(
      { error: "Unauthorized. Admin sign-in required." },
      { status: 401 },
    );
  }

  try {
    const { id } = await context.params;
    const updated = await deleteMessage(id);
    return NextResponse.json(updated);
  } catch (err) {
    console.error("Failed to delete message:", err);
    return NextResponse.json(
      { error: "Failed to delete message." },
      { status: 500 },
    );
  }
}
