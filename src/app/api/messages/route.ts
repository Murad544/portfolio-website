import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/shared/server/auth";
import { appendMessage, readMessages } from "@/shared/server/storage";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json(
      { error: "Unauthorized. Admin sign-in required." },
      { status: 401 },
    );
  }

  try {
    const messages = await readMessages();
    return NextResponse.json(messages);
  } catch (err) {
    console.error("Failed to list messages:", err);
    return NextResponse.json(
      { error: "Failed to load inbox." },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, body } = (await req.json().catch(() => ({}))) as {
      name?: string;
      email?: string;
      subject?: string;
      body?: string;
    };

    if (!name || !email || !body) {
      return NextResponse.json(
        { error: "Name, email, and message body are required." },
        { status: 400 },
      );
    }

    const saved = await appendMessage({ name, email, subject, body });
    return NextResponse.json({ ok: true, message: saved }, { status: 201 });
  } catch (err) {
    console.error("Failed to store message:", err);
    return NextResponse.json(
      { error: "Failed to send message." },
      { status: 500 },
    );
  }
}
