import { NextResponse } from "next/server";

// Forwards inquiries to a HubSpot form (set HUBSPOT_PORTAL_ID and HUBSPOT_FORM_ID in Vercel env).
// Without those, returns 503 so the client falls back to email.
export async function POST(req: Request) {
  const portal = process.env.HUBSPOT_PORTAL_ID;
  const form = process.env.HUBSPOT_FORM_ID;
  let body: Record<string, string>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  const required = ["name", "email", "problem"];
  for (const k of required) if (!body[k] || String(body[k]).length > 3000) return NextResponse.json({ ok: false, error: `missing_${k}` }, { status: 400 });
  if (!portal || !form) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const [firstname, ...rest] = String(body.name).trim().split(/\s+/);
  const message = [`Problem: ${body.problem}`, `What happens today: ${body.today ?? ""}`, `Successful outcome: ${body.outcome ?? ""}`].join("\n\n");
  const fields = [
    { name: "firstname", value: firstname }, { name: "lastname", value: rest.join(" ") },
    { name: "email", value: body.email }, { name: "company", value: body.company ?? "" }, { name: "message", value: message },
  ];
  const r = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${portal}/${form}`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields, context: { pageUri: "https://www.automationcookhouse.com/build-with-us/", pageName: "Build With Us" } }),
  });
  if (!r.ok) return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
