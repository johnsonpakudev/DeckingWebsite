import { NextResponse } from "next/server";
import { parseLeadPayload } from "@/lib/leads";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid payload" },
      { status: 400 },
    );
  }

  const parsed = parseLeadPayload(body);

  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: parsed.error },
      { status: 400 },
    );
  }

  console.log("lead", {
    source: parsed.data.source,
    email: parsed.data.email,
  });

  return NextResponse.json({ ok: true });
}
