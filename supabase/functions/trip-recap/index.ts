// trip-recap: once a day (pg_cron), emails every member of a trip (with an
// email, not "can't go") the Trip Recap the day after the trip ends. If an
// email fails it is retried on later runs for up to 7 days after the end.
// One successful email per trip + address, tracked in public.recap_email_log.
// Trophy Case (Dec 2026, Trip Pass trips only): the same run pushes one
// "the trophies are in" alert to every phone on the trip (public.trophy_announce,
// once per trip, trips ending on/after ANNOUNCE_FROM), and the recap email gets
// a trophies box when the app has saved trip.trophies.
// POST {}                    -> send what's due
// POST {"dryRun": true}      -> list what would be sent, send nothing
// Uses the same Resend secret (and optional INVITE_FROM sender) as send-invite.
import { createClient } from "jsr:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const APP = "https://golftripos.com";
const ANNOUNCE_FROM = "2026-12-12"; // don't announce trips that ended before the Trophy Case shipped
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const first = (n: string) => String(n || "").trim().split(/\s+/)[0] || "";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COURSE_RE = /\b(golf|course|club|links|national|country club|cc|tpc|dunes|plantation)\b/i;
const NOT_COURSE_RE = /\b(dinner|lunch|breakfast|bar|grill|airbnb|hotel|resort stay|rentals?)\b/i;
const TROPHIES = [
  { k: "champ", title: "The Champion’s Cup", emoji: "🏆" },
  { k: "gross", title: "Low Gross Trophy", emoji: "🥈" },
  { k: "money", title: "The Money Clip", emoji: "💰" },
  { k: "sand", title: "The Sandbagger Award", emoji: "🎩" },
  { k: "donor", title: "The Donor Award", emoji: "💸" },
];

function todayEastern(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
function daysBetween(a: string, b: string): number {
  const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
  return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
}
function fmt(d: string) { const p = d.split("-").map(Number); return `${MONTHS[p[1] - 1]} ${p[2]}`; }

// deno-lint-ignore no-explicit-any
type Any = any;
function courseFor(day: Any, trip: Any): string {
  const sc = (trip.scorecardCourse || {})[day.id];
  if (sc) return typeof sc === "string" ? sc : (sc.name || "");
  const items: Any[] = day.items || [];
  const c = items.find((i) => i.category === "course") || items.find((i) => COURSE_RE.test(i.title || "") && !NOT_COURSE_RE.test(i.title || ""));
  return c ? String(c.title || "") : "";
}
// Gross strokes per golfer per day: hole-by-hole if entered, else the day total.
function recapData(trip: Any) {
  const golfers: Any[] = (trip.members || []).filter((m: Any) => !m.nonGolfer && m.rsvp !== "out");
  const acc: Record<string, { name: string; rounds: number; strokes: number }> = {};
  golfers.forEach((m) => { acc[m.uid] = { name: m.name, rounds: 0, strokes: 0 }; });
  const days: { label: string; course: string; winner: string; score: number }[] = [];
  for (const d of (trip.itinerary || []) as Any[]) {
    let best: { name: string; s: number } | null = null;
    for (const m of golfers) {
      const holes: Any[] = (((trip.holeScores || {})[d.id] || {})[m.uid] || []).slice(0, 18);
      const nums = holes.filter((x) => typeof x === "number");
      let s: number | null = null;
      if (nums.length === 18) s = nums.reduce((a: number, b: number) => a + b, 0);
      else if (!nums.length && typeof ((trip.scores || {})[d.id] || {})[m.uid] === "number") s = trip.scores[d.id][m.uid];
      if (s === null) continue;
      acc[m.uid].rounds++; acc[m.uid].strokes += s;
      if (!best || s < best.s) best = { name: m.name, s };
    }
    if (best) days.push({ label: d.label || "Round", course: courseFor(d, trip), winner: best.name, score: best.s });
  }
  const maxRounds = Math.max(0, ...Object.values(acc).map((a) => a.rounds));
  const rows = Object.values(acc).filter((a) => a.rounds).sort((a, b) => (b.rounds - a.rounds) || (a.strokes - b.strokes));
  return { rows, days, maxRounds };
}
const isPremium = (trip: Any) => !!(trip.premium && trip.premium.active);
function savedTrophies(trip: Any): { k: string; title: string; emoji: string; names: string[]; detail: string }[] {
  const aw = (trip.trophies && trip.trophies.awards) || {};
  return TROPHIES.filter((T) => aw[T.k] && Array.isArray(aw[T.k].names) && aw[T.k].names.length)
    .map((T) => ({ ...T, names: aw[T.k].names.map(String), detail: String(aw[T.k].detail || "") }));
}

function buildEmail(trip: Any, link: string, to: Any) {
  const name = trip.name || "Your trip";
  const { rows, days, maxRounds } = recapData(trip);
  const champ = rows.find((r) => r.rounds === maxRounds);
  const dates = trip.startDate ? `${fmt(trip.startDate)}${trip.endDate && trip.endDate !== trip.startDate ? "–" + fmt(trip.endDate) : ""}` : "";
  const subject = `${name}: your Trip Recap${champ ? " 🏆 " + champ.name + " takes it" : ""}`;
  const standLines = rows.map((r, i) => `${i + 1}. ${r.name} — ${r.strokes} (${r.rounds} round${r.rounds === 1 ? "" : "s"})`);
  const dayLines = days.map((d) => `${d.label}${d.course ? " — " + d.course : ""}: ${d.winner} ${d.score}`);
  const tro = isPremium(trip) ? savedTrophies(trip) : [];
  const year = String(trip.startDate || "").slice(0, 4);
  const text = [
    `Hi ${first(to.name) || "there"},`, "",
    `${name}${trip.destination ? " in " + trip.destination : ""}${dates ? " (" + dates + ")" : ""} is in the books. Here's how it ended.`, "",
    champ ? `Champion: ${champ.name}` : "", "",
    tro.length ? `${year} trophies` : "", ...tro.map((t) => `${t.emoji} ${t.title}: ${t.names.join(" & ")} (${t.detail})`), "",
    rows.length ? "Final standings (total gross strokes)" : "", ...standLines, "",
    days.length ? "Low round each day" : "", ...dayLines, "",
    `See the full recap and share it: ${link}`, "", "Planned with GolfTripOS — " + APP,
  ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
  const tr = (cells: string[], bold = false) => `<tr>${cells.map((c, i) => `<td style="padding:7px 4px;border-top:1px solid #E4E7EB;font-size:14px;${i === cells.length - 1 ? "text-align:right;" : ""}${bold ? "font-weight:700;" : ""}">${c}</td>`).join("")}</tr>`;
  const troBox = tro.length ? `<div style="font-size:11px;letter-spacing:.08em;font-weight:700;color:#7B8794;margin:4px 0;">${esc(year)} TROPHIES</div><table style="width:100%;border-collapse:collapse;margin-bottom:16px;">${tro.map((t) => tr([`${t.emoji} ${esc(t.title)}<div style="font-size:12px;color:#7B8794;">${esc(t.detail)}</div>`, `<b>${esc(t.names.join(" & "))}</b>`])).join("")}</table>` : "";
  const html = `<!doctype html><html><body style="margin:0;background:#F1F3F6;font-family:Inter,Arial,sans-serif;color:#1A1A1A;">
<div style="max-width:520px;margin:0 auto;padding:24px 16px;">
 <div style="background:#1F2933;border-radius:16px 16px 0 0;padding:22px 22px 18px;color:#fff;">
  <div style="font-size:11px;letter-spacing:.12em;font-weight:700;color:#F5C451;">TRIP RECAP</div>
  <div style="font-size:22px;font-weight:800;margin-top:4px;">${esc(name)}</div>
  <div style="font-size:13px;color:#C9D2DC;margin-top:4px;">${esc([trip.destination, dates].filter(Boolean).join(" · "))}</div>
 </div>
 <div style="background:#fff;border-radius:0 0 16px 16px;padding:22px;">
  <p style="margin:0 0 14px;font-size:15px;">Hi ${esc(first(to.name) || "there")}, the trip is in the books. Here's how it ended.</p>
  ${champ ? `<div style="text-align:center;padding:16px;border:1px solid #F5C451;background:#FFF9E8;border-radius:12px;margin-bottom:16px;"><div style="font-size:11px;letter-spacing:.1em;font-weight:700;color:#7B8794;">🏆 TRIP CHAMPION</div><div style="font-size:21px;font-weight:800;margin-top:4px;">${esc(champ.name)}</div><div style="font-size:13px;color:#52606D;">${champ.strokes} gross over ${champ.rounds} round${champ.rounds === 1 ? "" : "s"}</div></div>` : ""}
  ${troBox}
  ${rows.length ? `<div style="font-size:11px;letter-spacing:.08em;font-weight:700;color:#7B8794;margin:4px 0;">FINAL STANDINGS</div><table style="width:100%;border-collapse:collapse;margin-bottom:16px;">${rows.map((r, i) => tr([`${i + 1}.`, esc(r.name), `${r.strokes} <span style="color:#7B8794;font-size:12px;">(${r.rounds})</span>`], i === 0)).join("")}</table>` : ""}
  ${days.length ? `<div style="font-size:11px;letter-spacing:.08em;font-weight:700;color:#7B8794;margin:4px 0;">LOW ROUND EACH DAY</div><table style="width:100%;border-collapse:collapse;margin-bottom:18px;">${days.map((d) => tr([`${esc(d.label)}<div style="font-size:12px;color:#7B8794;">${esc(d.course)}</div>`, esc(d.winner), String(d.score)])).join("")}</table>` : ""}
  <a href="${esc(link)}" style="display:inline-block;background:#2D6CDF;color:#fff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:10px;">See the full recap &amp; share it</a>
  <p style="margin:18px 0 0;font-size:12.5px;color:#7B8794;line-height:1.5;">Standings here are total gross strokes. Net scores and the rest of the trip are in the app. Planned with <a href="${APP}" style="color:#2D6CDF;">GolfTripOS</a>.</p>
 </div>
</div></body></html>`;
  return { subject, html, text, hasScores: rows.length > 0 };
}

// One push per Trip Pass trip, the first run after it ends.
async function announceTrophies(sb: Any, trip: Any, tripId: string, joinToken: string | null, dryRun: boolean, keys: { v: Any }) {
  const year = String(trip.startDate || "").slice(0, 4);
  const tro = savedTrophies(trip);
  const pick = (k: string) => tro.find((t) => t.k === k);
  const bits = ["champ", "sand", "money"].map(pick).filter(Boolean).map((t: Any) => `${t.emoji} ${t.title.replace(/^The /, "")}: ${t.names.map(first).join(" & ")}`);
  const title = `${String(trip.name || "Your trip").slice(0, 50)}: the ${year} trophies are in`;
  const body = bits.length ? bits.join(" · ") + ". Tap to open the Trophy Case." : "See who takes home the Champion’s Cup, the Money Clip and the Sandbagger Award.";
  const url = `${APP}/?trip=${encodeURIComponent(tripId)}${joinToken ? "&k=" + joinToken : ""}&tab=trophies`;
  const { data: tm } = await sb.from("trip_members").select("user_id").eq("trip_id", tripId);
  const outAuth = new Set((trip.members || []).filter((m: Any) => m.rsvp === "out" && m.authUid).map((m: Any) => m.authUid));
  const userIds = (tm || []).map((r: Any) => r.user_id as string).filter((u: string) => !outAuth.has(u));
  const { data: subs } = userIds.length ? await sb.from("push_subscriptions").select("endpoint,p256dh,auth,user_id").in("user_id", userIds) : { data: [] };
  if (dryRun) return { trip: trip.name, trophyPush: "due", phones: (subs || []).length, title, body };
  const { data: claimed } = await sb.from("trophy_announce").insert({ trip_id: tripId, phones: (subs || []).length }).select("trip_id");
  if (!claimed || !claimed.length) return null; // already announced (primary key)
  let delivered = 0, lastErr = "";
  if ((subs || []).length) {
    if (!keys.v) { const { data } = await sb.from("push_config").select("public_key,private_key").eq("id", 1).maybeSingle(); keys.v = data; }
    if (keys.v) {
      webpush.setVapidDetails("mailto:offpistejmo@gmail.com", keys.v.public_key, keys.v.private_key);
      const payload = JSON.stringify({ title, body, url, tag: `trophies-${tripId}` });
      await Promise.all((subs || []).map(async (s: Any) => {
        try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 24 * 3600, urgency: "normal" }); delivered++; }
        catch (e: Any) {
          lastErr = String(e?.statusCode || e?.message || e).slice(0, 200);
          if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
        }
      }));
    } else lastErr = "no push keys";
  }
  await sb.from("trophy_announce").update({ delivered, error: lastErr || null }).eq("trip_id", tripId);
  return { trip: trip.name, trophyPush: "sent", phones: (subs || []).length, delivered, error: lastErr || undefined };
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
  const body = await req.json().catch(() => ({}));
  const dryRun = !!body?.dryRun;
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const env = Deno.env.toObject();
  const keyName = Object.keys(env).find((k) => k.toUpperCase().replace(/[^A-Z]/g, "") === "RESENDAPIKEY");
  const key = keyName ? env[keyName].trim() : "";
  if (!key && !dryRun) return json({ error: "RESEND_API_KEY secret missing" }, 503);

  const today = todayEastern();
  const { data: rows, error } = await sb.from("docs").select("path,data").filter("path", "match", "^trips/[A-Za-z0-9_-]+$");
  if (error) return json({ error: error.message }, 500);
  const { data: sentRows } = await sb.from("recap_email_log").select("trip_path,to_email").eq("ok", true);
  const sent = new Set((sentRows || []).map((r: { trip_path: string; to_email: string }) => r.trip_path + "|" + r.to_email));
  const { data: annRows } = await sb.from("trophy_announce").select("trip_id");
  const announced = new Set((annRows || []).map((r: { trip_id: string }) => r.trip_id));
  const pushKeys = { v: null as Any };

  const results: unknown[] = [];
  let sends = 0;
  for (const row of rows || []) {
    if (sends >= 80) break;
    if (!/^trips\/[A-Za-z0-9_-]+$/.test(row.path)) continue;
    const trip: Any = row.data || {};
    if (trip.kind === "round" || trip.recapEmailOff) continue;
    const end = trip.endDate || trip.startDate;
    if (!end) continue;
    const after = daysBetween(end, today);
    if (after < 1 || after > 7) continue; // the day after the trip ends, retrying failures for a week
    const tripId = row.path.split("/")[1];
    const { data: sec } = await sb.from("trip_secrets").select("join_token").eq("trip_id", tripId).maybeSingle();
    const link = `${APP}/?trip=${encodeURIComponent(tripId)}${sec?.join_token ? "&k=" + sec.join_token : ""}&tab=recap`;
    if (isPremium(trip) && end >= ANNOUNCE_FROM && !announced.has(tripId) && recapData(trip).rows.length) {
      try { const r = await announceTrophies(sb, trip, tripId, sec?.join_token || null, dryRun, pushKeys); if (r) results.push(r); }
      catch (e) { results.push({ trip: trip.name, trophyPush: "error", error: String(e).slice(0, 200) }); }
    }
    const seen = new Set<string>();
    for (const m of (trip.members || []) as Any[]) {
      if (m.rsvp === "out") continue;
      const to = String(m.email || "").trim().toLowerCase();
      if (!EMAIL_RE.test(to) || seen.has(to)) continue;
      seen.add(to);
      if (sent.has(row.path + "|" + to)) continue;
      const mail = buildEmail(trip, link, m);
      if (!mail.hasScores) { results.push({ trip: trip.name, skipped: "no scores posted" }); break; }
      if (dryRun) { results.push({ trip: trip.name, to, subject: mail.subject }); continue; }
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: env.INVITE_FROM || "GolfTripOS <invites@golftripos.com>", to: [to], subject: mail.subject, html: mail.html, text: mail.text }),
      });
      const out = await res.json().catch(() => ({}));
      sends++;
      await sb.from("recap_email_log").insert({ trip_path: row.path, to_email: to, ok: res.ok, resend_id: out?.id ?? null, error: res.ok ? null : String(out?.message || res.status).slice(0, 300) });
      results.push({ trip: trip.name, to, ok: res.ok, error: res.ok ? undefined : out?.message });
      await new Promise((r) => setTimeout(r, 600)); // stay under Resend's rate limit
    }
  }
  return json({ today, dryRun, results });
});

