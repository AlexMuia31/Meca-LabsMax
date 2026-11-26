import { NextResponse } from "next/server";
import {
  DRAFT_PROMPT,
  STUDIO_PROMPT,
  hasKey,
  normalizeTurns,
  sonar,
} from "@/lib/pplx";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!hasKey())
    return NextResponse.json(
      { error: "Assistant not configured" },
      { status: 503 },
    );
  let body: {
    mode?: string;
    lead?: Record<string, string>;
    messages?: unknown;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad JSON" }, { status: 400 });
  }

  try {
    if (body.mode === "draft") {
      const l = body.lead ?? {};
      const facts = ["name", "email", "idea", "budget", "when"]
        .map((k) => `${k}: ${String(l[k] ?? "").slice(0, 500)}`)
        .join("\n");
      const draft = await sonar(
        [
          { role: "system", content: DRAFT_PROMPT },
          { role: "user", content: facts },
        ],
        { maxTokens: 400 },
      );
      return NextResponse.json({ draft });
    }
    const turns = normalizeTurns(body.messages);
    if (!turns.length)
      return NextResponse.json({ error: "No message" }, { status: 400 });
    const reply = await sonar([
      { role: "system", content: STUDIO_PROMPT },
      ...turns,
    ]);
    return NextResponse.json({ reply });
  } catch (e) {
    console.error("assistant error", e);
    return NextResponse.json(
      { error: "Assistant unavailable" },
      { status: 502 },
    );
  }
}
