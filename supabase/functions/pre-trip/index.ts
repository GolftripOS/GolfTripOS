// pre-trip: two heads-ups before a trip starts, to everyone going.
//  1. "7 days out" (sent once, when the trip is 2 to 7 days away, from 10 AM
//     trip-local): what each person still needs to add (flight, handicap,
//     phone, shirt size), and a link to the trip.
//  2. "Tomorrow" (sent once, the evening before day 1, from 7 PM trip-local,
//     or the trip's own preTripEveAt time):
//     the trip gets off and running tomorrow, the first thing on the plan,
//     signed by the organizer.
// Phone alert to everyone with alerts on; email to anyone without them.
// pg_cron runs this every 15 minutes. Sends are logged in
// public.day_recap_state with day_id "pretrip:7d" / "pretrip:eve".
// POST {}               -> send what's due
// POST {"dryRun": true} -> list what would be sent, send nothing
//   (dry runs may pass fakeNow: {date: "YYYY-MM-DD", mins: minutes after midnight} to preview a time)
import { createClient } from "jsr:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const APP = "https://golftripos.com";
// deno-lint-ignore no-explicit-any
type Any = any;
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });
const first = (n: unknown) => String(n || "").trim().split(/\s+/)[0] || "";
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function tzFor(dest: string): string {
  const d = String(dest || "").toLowerCase();
  if (/arizona|scottsdale|phoenix|mesa|tucson|gilbert|\baz\b/.test(d)) return "America/Phoenix";
  if (/california|\bca\b|san diego|pebble|monterey|palm springs|los angeles|carmel|oregon|bandon|washington|seattle|nevada|las vegas/.test(d)) return "America/Los_Angeles";
  if (/colorado|utah|idaho|montana|denver/.test(d)) return "America/Denver";
  if (/texas|austin|dallas|houston|missouri|branson|wisconsin|kohler|minnesota|illinois|chicago|louisiana|oklahoma|kansas|nebraska|alabama|tennessee|nashville|memphis|iowa/.test(d)) return "America/Chicago";
  if (/bermuda/.test(d)) return "Atlantic/Bermuda";
  if (/hawaii|maui|kauai|oahu/.test(d)) return "Pacific/Honolulu";
  return "America/New_York";
}
function localNow(tz: string) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, mins: (Number(p.hour) % 24) * 60 + Number(p.minute) };
}
function daysBetween(a: string, b: string) {
  const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
  return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
}
function timeKey(t?: string) {
  const m = String(t || "").match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!m) return 9999;
  let h = +m[1] % 12; if ((m[3] || "").toUpperCase() === "PM") h += 12;
  return h * 60 + +m[2];
}
const isGolfer = (m: Any) => !m.nonGolfer;

// What this person still needs to add before the trip.
function missingFor(trip: Any, m: Any): string[] {
  const out: string[] = [];
  if (!(m.travel && m.travel.mode)) out.push("your flight or drive");
  if (isGolfer(m) && typeof (trip.handicaps || {})[m.uid] !== "number") out.push("your handicap");
  if (!String(m.phone || "").trim()) out.push("your cell number");
  if (trip.swag && !trip.swag.orderedAt && !((trip.swag.sizes || {})[m.uid] || {}).shirt) out.push("your shirt size");
  return out;
}
function listText(items: string[]) {
  if (items.length <= 1) return items.join("");
  return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
}

function weekMsg(trip: Any, m: Any | null, days: number) {
  const name = String(trip.name || "The trip");
  const title = `${name.slice(0, 40)} is ${days} day${days === 1 ? "" : "s"} away`;
  const miss = m ? missingFor(trip, m) : [];
  const hi = m ? `${first(m.name)}, ` : "";
  const body = m && !miss.length
    ? `${hi}you're all set. Check the plan in the app before you pack.`
    : m
    ? `${hi}before we go, please add ${listText(miss)} in the app.`
    : "Before we go, make sure your flight, handicap and cell number are in the app.";
  return { title, body, miss };
}
function eveMsg(trip: Any, firstItem: Any | null, organizer: string) {
  const name = String(trip.name || "The trip");
  const title = `${name.slice(0, 40)} starts tomorrow`;
  const firstLine = firstItem ? ` First up: ${String(firstItem.what || firstItem.title || "").slice(0, 60)}${firstItem.time ? " at " + firstItem.time : ""}.` : "";
  const body = `The trip gets off and running tomorrow. Excited to see everybody!${firstLine}${organizer ? " – " + first(organizer) : ""}`;
  return { title, body };
}
function emailHtml(title: string, body: string, link: string, extra: string) {
  return `<!doctype html><html><body style="margin:0;background:#F4F6F9;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
<div style="max-width:560px;margin:0 auto;padding:24px 16px;"><div style="background:#fff;border-radius:14px;padding:24px;">
<div style="font:800 12px/1 sans-serif;letter-spacing:.12em;color:#2463A8;text-transform:uppercase;">GolfTripOS</div>
<h1 style="margin:10px 0 8px;font-size:24px;line-height:1.25;color:#1F2933;">${esc(title)}</h1>
<p style="margin:0 0 14px;font-size:16px;line-height:1.55;color:#1F2933;">${esc(body)}</p>${extra}
<a href="${esc(link)}" style="display:inline-block;background:#2463A8;color:#fff;text-decoration:none;font-weight:800;padding:13px 20px;border-radius:10px;">Open the trip</a>
<p style="margin:18px 0 0;font-size:12.5px;color:#7B8794;line-height:1.5;">You're getting this by email because phone alerts aren't on for you. Turn them on in the app to get trip updates on your phone.</p>
</div></div></body></html>`;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  // Security 7 (Dec 16, 2026): only the scheduled job, which sends the secret kept in
  // Supabase Vault (cron_secret), may run this. public.check_cron_secret() is service-role only.
  {
    const s7 = req.headers.get("x-cron-secret") || "";
    const s7db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const s7r = s7 ? await s7db.rpc("check_cron_secret", { s: s7 }) : { data: false, error: null };
    if (s7r.error) return json({ error: "Could not check the request" }, 500);
    if (s7r.data !== true) return json({ error: "Not allowed" }, 401);
  }
  const reqBody: Any = await req.json().catch(() => ({}));
  const dryRun = !!reqBody?.dryRun;
  const env = Deno.env.toObject();
  const sb = createClient(env.SUPABASE_URL!, env.SUPABASE_SERVICE_ROLE_KEY!);
  const keyName = Object.keys(env).find((k) => k.toUpperCase().replace(/[^A-Z]/g, "") === "RESENDAPIKEY");
  const resendKey = keyName ? env[keyName].trim() : "";
  const { data: docs, error } = await sb.from("docs").select("path,data").filter("path", "match", "^trips/[A-Za-z0-9_-]+$");
  if (error) return json({ error: error.message }, 500);
  const results: Any[] = [];
  let keys: Any = null;
  for (const doc of docs || []) {
    const trip: Any = doc.data || {};
    if (trip.kind === "round" || trip.preTripOff || !trip.startDate) continue;
    const tripId = doc.path.split("/")[1];
    const tz = tzFor(trip.destination);
    const now = dryRun && reqBody.fakeNow ? { date: String(reqBody.fakeNow.date), mins: Number(reqBody.fakeNow.mins) } : localNow(tz);
    const until = daysBetween(now.date, trip.startDate);
    let kind = "";
    if (until >= 2 && until <= 7 && now.mins >= 10 * 60 && now.mins <= 20 * 60) kind = "7d";
    // Night-before send time: 7 PM trip-local unless the trip sets its own
    // (trip.preTripEveAt = minutes after midnight, e.g. 990 = 4:30 PM).
    const eveAt = typeof trip.preTripEveAt === "number" && trip.preTripEveAt >= 0 && trip.preTripEveAt < 24 * 60 ? trip.preTripEveAt : 19 * 60;
    if (kind === "" && until === 1 && now.mins >= eveAt && now.mins <= Math.min(eveAt + 210, 23 * 60 + 59)) kind = "eve";
    if (!kind) continue;
    const logId = "pretrip:" + kind;
    const { data: st } = await sb.from("day_recap_state").select("sent_at").eq("trip_id", tripId).eq("day_id", logId).maybeSingle();
    if (st?.sent_at) continue;

    const members: Any[] = (trip.members || []).filter((m: Any) => m.rsvp !== "out");
    const organizer = ((trip.members || []) as Any[]).find((m) => m.role === "organizer");
    const day1 = (trip.itinerary || [])[0];
    const firstItem = day1 ? ((day1.items || []) as Any[]).slice().sort((a, b) => timeKey(a.time) - timeKey(b.time))[0] || null : null;
    const outAuth = new Set((trip.members || []).filter((m: Any) => m.rsvp === "out" && m.authUid).map((m: Any) => m.authUid));
    const { data: tm } = await sb.from("trip_members").select("user_id").eq("trip_id", tripId);
    const userIds = (tm || []).map((r: Any) => r.user_id as string).filter((u) => !outAuth.has(u));
    const { data: subs } = userIds.length ? await sb.from("push_subscriptions").select("endpoint,p256dh,auth,user_id").in("user_id", userIds) : { data: [] };
    const withPhone = new Set((subs || []).map((s: Any) => s.user_id));
    const memberForUser = (u: string) => members.find((m) => m.authUid === u || m.uid === u) || null;
    const emailTo: Any[] = []; const seen = new Set<string>();
    for (const m of members) {
      const to = String(m.email || "").trim().toLowerCase();
      if (!EMAIL_RE.test(to) || seen.has(to) || (m.authUid && withPhone.has(m.authUid))) continue;
      seen.add(to); emailTo.push({ m, to });
    }
    const days = Math.max(until, 1);
    if (dryRun) {
      results.push({ trip: trip.name, kind, daysUntil: until, phones: (subs || []).length, emails: emailTo.length,
        sample: kind === "7d" ? members.map((m) => ({ name: first(m.name), ...weekMsg(trip, m, days) })) : eveMsg(trip, firstItem, organizer?.name || "") });
      continue;
    }
    const { error: claimErr } = await sb.from("day_recap_state").insert({ trip_id: tripId, day_id: logId, sig: "pretrip", sent_at: new Date().toISOString() });
    if (claimErr) continue; // another run already sent it

    const { data: sec } = await sb.from("trip_secrets").select("join_token").eq("trip_id", tripId).maybeSingle();
    const tripLink = `${APP}/?trip=${encodeURIComponent(tripId)}${sec?.join_token ? "&k=" + sec.join_token : ""}`;
    let delivered = 0, emails = 0, lastErr = "";
    if ((subs || []).length) {
      if (!keys) { const { data } = await sb.from("push_config").select("public_key,private_key").eq("id", 1).maybeSingle(); keys = data; }
      if (keys) {
        webpush.setVapidDetails("mailto:offpistejmo@gmail.com", keys.public_key, keys.private_key);
        await Promise.all((subs || []).map(async (s: Any) => {
          const m = memberForUser(s.user_id);
          const msg = kind === "7d" ? weekMsg(trip, m, days) : eveMsg(trip, firstItem, organizer?.name || "");
          const payload = JSON.stringify({ title: msg.title, body: msg.body, url: tripLink, tag: `pretrip-${kind}-${tripId}` });
          try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 12 * 3600, urgency: "high" }); delivered++; }
          catch (e: Any) {
            lastErr = String(e?.statusCode || e?.message || e).slice(0, 200);
            if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
          }
        }));
      } else lastErr = "no push keys";
    }
    if (resendKey) {
      for (const { m, to } of emailTo.slice(0, 40)) {
        // Their own personal link where one exists, so the email signs them in.
        const { data: inv } = await sb.from("member_invites").select("code").eq("trip_id", tripId).eq("member_uid", m.uid).maybeSingle();
        const link = inv?.code ? `${APP}/?trip=${encodeURIComponent(tripId)}&i=${inv.code}` : tripLink;
        const msg = kind === "7d" ? weekMsg(trip, m, days) : eveMsg(trip, firstItem, organizer?.name || "");
        const extra = kind === "7d" && (msg as Any).miss?.length
          ? `<ul style="margin:0 0 16px;padding-left:20px;font-size:15px;line-height:1.6;color:#3E4C59;">${(msg as Any).miss.map((x: string) => `<li>${esc(x.replace(/^your /, "Your "))}</li>`).join("")}</ul>` : "";
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from: env.INVITE_FROM || "GolfTripOS <invites@golftripos.com>", to: [to], subject: msg.title, html: emailHtml(msg.title, msg.body, link, extra), text: `${msg.body}\n\n${link}` }),
        }).catch(() => null);
        if (res && res.ok) emails++; else lastErr = "email " + (res ? res.status : "failed");
      }
    } else if (emailTo.length) lastErr = "RESEND_API_KEY missing";
    await sb.from("day_recap_state").update({ phones: (subs || []).length, delivered, emails, error: lastErr || null }).eq("trip_id", tripId).eq("day_id", logId);
    results.push({ trip: trip.name, kind, phones: (subs || []).length, delivered, emails, error: lastErr || undefined });
  }
  return json({ dryRun, results });
});

