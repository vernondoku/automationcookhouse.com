import { NextResponse } from "next/server";

// Creates a HubSpot contact + deal ("New inquiry" stage of the Client Acquisition pipeline).
// Needs HUBSPOT_TOKEN (private app token with crm.objects.contacts.write + crm.objects.deals.write) in Vercel env.
// Without it, returns 503 so the client falls back to email.
const HS = "https://api.hubapi.com";
const PIPELINE = "default"; // Client Acquisition pipeline
const STAGE_NEW_INQUIRY = "4383983310";

async function hs(token: string, path: string, body: unknown, method = "POST") {
  const r = await fetch(`${HS}${path}`, { method, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, body: j as Record<string, unknown> };
}

export async function POST(req: Request) {
  const token = process.env.HUBSPOT_TOKEN;
  let b: Record<string, string>;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  for (const k of ["name", "email", "problem"]) if (!b[k] || String(b[k]).length > 3000) return NextResponse.json({ ok: false, error: `missing_${k}` }, { status: 400 });
  if (!token) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const [firstname, ...rest] = String(b.name).trim().split(/\s+/);
  const email = String(b.email).trim().toLowerCase();
  const company = (b.company ?? "").trim();
  const summary = [`Problem: ${b.problem}`, `What happens today: ${b.today ?? ""}`, `Successful outcome: ${b.outcome ?? ""}`].join("\n\n");

  // 1. Upsert contact by email
  let contactId: string | undefined;
  const create = await hs(token, "/crm/v3/objects/contacts", { properties: { email, firstname, lastname: rest.join(" "), company, lifecyclestage: "lead", hs_lead_status: "NEW" } });
  if (create.ok) contactId = String(create.body.id);
  else if (create.status === 409) {
    const m = /Existing ID: (\d+)/.exec(String(create.body.message ?? ""));
    if (m) { contactId = m[1]; await hs(token, `/crm/v3/objects/contacts/${contactId}`, { properties: { firstname, lastname: rest.join(" "), company } }, "PATCH"); }
  }
  if (!contactId) return NextResponse.json({ ok: false, error: "contact" }, { status: 502 });

  // 2. Create deal in "New inquiry", associated to the contact (association type 3 = deal→contact)
  const deal = await hs(token, "/crm/v3/objects/deals", {
    properties: { dealname: `${company || b.name} — Cookhouse inquiry`, pipeline: PIPELINE, dealstage: STAGE_NEW_INQUIRY, description: summary.slice(0, 5000) },
    associations: [{ to: { id: contactId }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 }] }],
  });
  if (!deal.ok) return NextResponse.json({ ok: false, error: "deal" }, { status: 502 });

  // 3. Log the full note on the contact so nothing is truncated
  await hs(token, "/crm/v3/objects/notes", {
    properties: { hs_timestamp: new Date().toISOString(), hs_note_body: `Build With Us inquiry from automationcookhouse.com\n\n${summary}` },
    associations: [{ to: { id: contactId }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 202 }] }, { to: { id: String(deal.body.id) }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 214 }] }],
  });

  return NextResponse.json({ ok: true });
}
