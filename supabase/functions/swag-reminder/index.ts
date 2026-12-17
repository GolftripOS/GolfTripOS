// swag-reminder: once a day (pg_cron), emails each trip organizer when their
// trip is 30 days out (or less, if the 30-day email couldn't be sent) and
// nobody has marked the swag order placed. One successful email per trip,
// tracked in public.swag_reminder_log.
// POST {}                    -> send what's due
// POST {"dryRun": true}      -> list what would be sent, send nothing
// Security 7 (Dec 16, 2026): only answers calls that carry the x-cron-secret
// header. The secret lives in Supabase Vault (name cron_secret); the daily job
// reads it from there, and public.check_cron_secret() (service role only)
// checks it, so the secret never appears in code.
// Uses the same Resend secret (and optional INVITE_FROM sender) as send-invite.
import { createClient } from "jsr:@supabase/supabase-js@2";

const APP = "https://golftripos.com";
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const first = (n: string) => String(n || "").trim().split(/\s+/)[0] || "";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Today's date in US Eastern time, so "30 days" matches what organizers see.
function todayEastern(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
function daysBetween(a: string, b: string): number {
  const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
  return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
}
function fmt(d: string) { const p = d.split("-").map(Number); return `${MONTHS[p[1] - 1]} ${p[2]}`; }

// deno-lint-ignore no-explicit-any
function buildEmail(trip: any, tripId: string, org: any, days: number) {
  const members = ((trip.members || []) as any[]).filter((m) => m.rsvp !== "out");
  const sizes = (trip.swag && trip.swag.sizes) || {};
  const withSizes = members.filter((m) => { const z = sizes[m.uid] || {}; return z.hat || z.shirt || z.jacket; }).length;
  const link = `${APP}/?trip=${encodeURIComponent(tripId)}&tab=swag`;
  const name = trip.name || "Your trip";
  const when = days === 30 ? "30 days away" : `${days} days away`;
  const subject = `${name} is ${when}: still time for trip swag`;
  const sizeLine = members.length ? `${withSizes} of ${members.length} golfers have entered their sizes so far.` : "";
  const text = [
    `Hi ${first(org.name) || "there"},`, "",
    `${name}${trip.destination ? " in " + trip.destination : ""} starts ${fmt(trip.startDate)}, ${when}.`,
    "If you haven't ordered trip swag yet, there's still time. Custom hats and shirts take time to make and ship, so order soon to have them for the trip.",
    sizeLine, "", `Open the Swag page: ${link}`, "",
    "Already ordered? Tap \"We've placed our swag order\" on the Swag page and we won't remind you again.", "", "GolfTripOS",
  ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#F1F3F6;font-family:Inter,Arial,sans-serif;color:#1A1A1A;">
<div style="max-width:520px;margin:0 auto;padding:24px 16px;">
 <div style="background:#1F2933;border-radius:16px 16px 0 0;padding:22px 22px 18px;color:#fff;">
  <div style="font-size:11px;letter-spacing:.12em;font-weight:700;color:#F5C451;">${esc(when.toUpperCase())}</div>
  <div style="font-size:22px;font-weight:800;margin-top:4px;">Still time for trip swag</div>
  <div style="font-size:13px;color:#C9D2DC;margin-top:4px;">${esc(name)}${trip.destination ? " · " + esc(trip.destination) : ""} · starts ${esc(fmt(trip.startDate))}</div>
 </div>
 <div style="background:#fff;border-radius:0 0 16px 16px;padding:22px;">
  <p style="margin:0 0 12px;font-size:15px;">Hi ${esc(first(org.name) || "there")},</p>
  <p style="margin:0 0 12px;font-size:15px;line-height:1.5;">If you haven't ordered trip swag yet, there's still time. Custom hats and shirts take time to make and ship, so order soon to have them for the trip.</p>
  ${sizeLine ? `<p style="margin:0 0 16px;font-size:14px;color:#52606D;">${esc(sizeLine)}</p>` : ""}
  <a href="${esc(link)}" style="display:inline-block;background:#2D6CDF;color:#fff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:10px;">Open the Swag page</a>
  <p style="margin:18px 0 0;font-size:12.5px;color:#7B8794;line-height:1.5;">Already ordered? Tap "We've placed our swag order" on the Swag page and we won't remind you again.</p>
 </div>
</div></body></html>`;
  return { subject, html, text };
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  // Security 7: only the scheduled job (which sends the vault secret) may run this.
  const secret = req.headers.get("x-cron-secret") || "";
  const { data: allowed, error: checkError } = secret
    ? await sb.rpc("check_cron_secret", { s: secret })
    : { data: false, error: null };
  if (checkError) return json({ error: "Could not check the request" }, 500);
  if (allowed !== true) return json({ error: "Not allowed" }, 401);

  const body = await req.json().catch(() => ({}));
  const dryRun = !!body?.dryRun;
  const env = Deno.env.toObject();
  const keyName = Object.keys(env).find((k) => k.toUpperCase().replace(/[^A-Z]/g, "") === "RESENDAPIKEY");
  const key = keyName ? env[keyName].trim() : "";
  if (!key && !dryRun) return json({ error: "RESEND_API_KEY secret missing" }, 503);

  const today = todayEastern();
  const { data: rows, error } = await sb.from("docs").select("path,data").filter("path", "match", "^trips/[A-Za-z0-9_-]+$");
  if (error) return json({ error: error.message }, 500);
  const { data: sentRows } = await sb.from("swag_reminder_log").select("trip_path").eq("ok", true);
  const sent = new Set((sentRows || []).map((r: { trip_path: string }) => r.trip_path));

  const results: unknown[] = [];
  for (const row of rows || []) {
    if (results.length >= 50) break;
    if (!/^trips\/[A-Za-z0-9_-]+$/.test(row.path)) continue;
    // deno-lint-ignore no-explicit-any
    const trip: any = row.data || {};
    if (trip.kind === "round" || !trip.startDate || sent.has(row.path)) continue;
    const swag = trip.swag || {};
    if (swag.orderedAt || swag.remindOff) continue;
    const days = daysBetween(today, trip.startDate);
    if (days < 1 || days > 30) continue;
    // deno-lint-ignore no-explicit-any
    const org = ((trip.members || []) as any[]).find((m) => m.role === "organizer");
    const to = String(org?.email || "").trim().toLowerCase();
    if (!org || !EMAIL_RE.test(to)) { results.push({ trip: trip.name, skipped: "organizer has no email" }); continue; }
    const tripId = row.path.split("/")[1];
    const { subject, html, text } = buildEmail(trip, tripId, org, days);
    if (dryRun) { results.push({ trip: trip.name, to, days, subject }); continue; }
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.INVITE_FROM || "GolfTripOS <invites@golftripos.com>", to: [to], subject, html, text }),
    });
    const out = await res.json().catch(() => ({}));
    await sb.from("swag_reminder_log").insert({ trip_path: row.path, to_email: to, days_out: days, ok: res.ok, resend_id: out?.id ?? null, error: res.ok ? null : String(out?.message || res.status).slice(0, 300) });
    results.push({ trip: trip.name, to, days, ok: res.ok, error: res.ok ? undefined : out?.message });
  }
  return json({ today, dryRun, results });
});
