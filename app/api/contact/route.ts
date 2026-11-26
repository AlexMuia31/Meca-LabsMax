import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json(
      { error: "Email service not configured" },
      { status: 503 },
    );
  }
  const resend = new Resend(apiKey);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad JSON" }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const budget = String(body.budget ?? "").trim();

  if (!name || name.length > 200)
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  if (!EMAIL_RE.test(email))
    return NextResponse.json(
      { error: "Valid email is required" },
      { status: 400 },
    );
  if (!message || message.length > 10_000)
    return NextResponse.json({ error: "Message is required" }, { status: 400 });

  try {
    const { data, error } = await resend.emails.send({
      from: "Meca Labs Website <hello@meca-labs.com>",
      to: ["business@meca-labs.com"],
      replyTo: email,
      subject: `New project inquiry from ${name}${budget ? ` — ${budget}` : ""}`,
      text: `Name: ${name}\nEmail: ${email}\nBudget: ${budget || "—"}\n\n${message}`,
    });

    if (error) {
      console.error("resend error", error); // check this in your server logs
      return NextResponse.json(
        {
          error: "Failed to send",
          ...(process.env.NODE_ENV !== "production" && { detail: error }),
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (e) {
    console.error("contact route error", e);
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }
}
