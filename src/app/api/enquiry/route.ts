import { toMessage, validate, type Enquiry } from "@/lib/enquiry";

const text = (v: unknown) => (typeof v === "string" ? v : "");

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object") throw new Error();
    b = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ status: "invalid" }, { status: 400 });
  }
  const e: Enquiry = {
    name: text(b.name), email: text(b.email), phone: text(b.phone), goal: text(b.goal),
    coaching: text(b.coaching), experience: text(b.experience), extra: text(b.extra), consent: b.consent === true,
  };
  const errors = validate(e);
  if (Object.keys(errors).length) return Response.json({ status: "invalid", errors }, { status: 422 });

  const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_FROM || !ENQUIRY_TO)
    return Response.json({ status: "not_configured" }, { status: 503 });

  // Hidden field that only bots fill in.
  if (text(b.website)) return Response.json({ status: "sent" });

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_FROM, to: [ENQUIRY_TO], reply_to: e.email.trim(),
        subject: `Website enquiry from ${e.name.trim().replace(/\s+/g, " ")}`, text: toMessage(e),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) throw new Error(`Email provider answered ${r.status}`);
    return Response.json({ status: "sent" });
  } catch (err) {
    console.error("Enquiry not delivered:", err instanceof Error ? err.message : err);
    return Response.json({ status: "failed" }, { status: 502 });
  }
}
