// day-recap (the 19th Hole): about 30 minutes after the last group posts a final score for
// a trip day, pushes the day's recap to every phone on the trip, and emails
// it to anyone on the trip who hasn't turned on phone alerts. Then, 7 minutes
// after the recap, "Sandbagger of the Day" goes out on its own: the low net
// score, called out with handicap, and that player gets the bar tab.
// pg_cron runs this every minute. Each day is sent once (public.day_recap_state:
// sent_at for the recap, sand_sent_at for the Sandbagger).
// POST {}               -> send what's due
// POST {"dryRun": true} -> report what's pending/due, send nothing
import { createClient } from "jsr:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const APP = "https://golftripos.com";
const WAIT_MIN = 30;
const SAND_DELAY_MIN = 7;
// deno-lint-ignore no-explicit-any
type Any = any;
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const first = (n: unknown) => String(n || "").trim().split(/\s+/)[0] || "";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COURSE_RE = /\b(golf|course|club|links|national|country club|cc|tpc|dunes|plantation)\b/i;
const NOT_COURSE_RE = /\b(dinner|lunch|breakfast|bar|grill|airbnb|hotel|resort stay|rentals?)\b/i;
const toPar = (n: number) => (n === 0 ? "E" : n > 0 ? "+" + n : String(n));
let HOLES: Record<string, { p: number[]; si: number[] | null; par: number }> = {};
async function loadHoles() {
  if (Object.keys(HOLES).length) return;
  try {
    const r = await fetch(Deno.env.get("SUPABASE_URL") + "/storage/v1/object/public/app/course-holes.c1.json");
    if (r.ok) HOLES = await r.json();
  } catch (_) { /* courses without a card just show strokes */ }
}

function isoDay(offset = 0) { return new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10); }
function addDays(d: string, n: number) { const p = d.split("-").map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)).toISOString().slice(0, 10); }

function courseForDay(trip: Any, d: Any) {
  const items: Any[] = d.items || [];
  return items.find((i) => i.category === "course") || items.find((i) => COURSE_RE.test(i.title || "") && !NOT_COURSE_RE.test(i.title || "")) || null;
}
function courseName(trip: Any, d: Any): string {
  const o = (trip.scorecardCourse || {})[d.id];
  const c = courseForDay(trip, d);
  if (o) {
    const name = typeof o === "string" ? o : (o.name || "");
    if (name) {
      if (!c) return name;
      if (typeof o === "string" ? name === c.title : (o.over || "") === c.title) return name;
    }
  }
  return c ? String(c.title || "") : "";
}
function holeInfo(trip: Any, d: Any, name: string) {
  const c = (trip.courseCards || {})[d.id];
  if (c && Array.isArray(c.pars) && c.pars.length === 18 && (!name || c.name === name))
    return { p: c.pars as number[], si: (Array.isArray(c.strokeIndex) && c.strokeIndex.length === 18 ? c.strokeIndex : null) as number[] | null, par: c.par || c.pars.reduce((a: number, b: number) => a + b, 0) };
  return HOLES[name] || null;
}
const isGolfer = (m: Any) => m && !m.nonGolfer;
function dayGroups(trip: Any, dayId: string) {
  const raw = (trip.dayGroups || {})[dayId] || {};
  const uids = (trip.members || []).filter(isGolfer).map((m: Any) => m.uid);
  return Object.keys(raw).filter((k) => raw[k]).map((k) => ({ id: k, name: raw[k].name || "", order: raw[k].order || 0, uids: ((raw[k].uids || []) as string[]).filter((u) => uids.includes(u)) }))
    .sort((a, b) => a.order - b.order);
}
function rawHcp(trip: Any, uid: string): number | null { const v = (trip.handicaps || {})[uid]; return typeof v === "number" ? v : null; }
function strokeHcp(trip: Any, uid: string, pool: string[] | null) {
  const h = rawHcp(trip, uid);
  if (h === null || trip.playOffLow === false) return h;
  const uids = pool || (trip.members || []).filter(isGolfer).map((m: Any) => m.uid);
  const hs = uids.map((u: string) => rawHcp(trip, u)).filter((v: number | null) => v !== null) as number[];
  if (!hs.length) return h;
  return Math.round(h) - Math.min(...hs.map((v) => Math.round(v)));
}
function strokesOnHole(hcp: number | null, si: number) {
  if (hcp === null || !si) return 0;
  const ph = Math.round(hcp);
  if (ph >= 0) return Math.floor(ph / 18) + (si <= ph % 18 ? 1 : 0);
  return si > 18 + ph ? -1 : 0;
}

type Row = { uid: string; name: string; thru: number; strokes: number; net: number; toPar: number | null; netToPar: number | null; holes: (number | null)[]; group: string; hcp: number | null };
function dayRows(trip: Any, d: Any) {
  const name = courseName(trip, d);
  const info = name ? holeInfo(trip, d, name) : null;
  const groups = dayGroups(trip, d.id);
  const labelOf = (g: Any) => g.name || "Team " + (groups.findIndex((x) => x.id === g.id) + 1);
  const totals = (trip.scores || {})[d.id] || {};
  const rows: Row[] = (trip.members || []).filter(isGolfer).map((m: Any) => {
    const holes: (number | null)[] = ((((trip.holeScores || {})[d.id] || {})[m.uid] || []) as Any[]).slice(0, 18).map((x) => (typeof x === "number" ? x : null));
    while (holes.length < 18) holes.push(null);
    const g = groups.find((x) => x.uids.includes(m.uid)) || null;
    const hcp = strokeHcp(trip, m.uid, g ? g.uids : null);
    let thru = 0, strokes = 0, net = 0, par = 0;
    holes.forEach((s, i) => {
      if (typeof s !== "number") return;
      thru++; strokes += s;
      net += s - (info && info.si ? strokesOnHole(hcp, info.si[i]) : 0);
      if (info) par += info.p[i];
    });
    if (thru === 0 && typeof totals[m.uid] === "number") {
      thru = 18; strokes = totals[m.uid];
      net = strokes - (hcp === null || !(info && info.si) ? 0 : Math.round(hcp));
      par = info ? info.par : 0;
    }
    return { uid: m.uid, name: String(m.name || "?"), thru, strokes, net, toPar: info && thru ? strokes - par : null, netToPar: info && thru ? net - par : null, holes, group: g ? labelOf(g) : "", hcp: rawHcp(trip, m.uid) };
  });
  const inGroup = (uid: string) => groups.some((g) => g.uids.includes(uid));
  const expected = rows.filter((r) => r.thru > 0 || (groups.length > 0 && inGroup(r.uid)));
  const done = rows.filter((r) => r.thru >= 18);
  const complete = done.length > 0 && expected.every((r) => r.thru >= 18);
  return { name, info, groups, rows, done, complete, labelOf };
}

const fmtHcp = (h: number) => (h < 0 ? "+" + String(Math.abs(h)) : String(h));

function buildRecap(trip: Any, d: Any, idx: number) {
  const { name: course, info, groups, done, labelOf } = dayRows(trip, d);
  const label = d.label || "Day " + (idx + 1);
  const byGross = [...done].sort((a, b) => a.strokes - b.strokes);
  const byNet = [...done].sort((a, b) => a.net - b.net);
  const lowGross = byGross.filter((r) => r.strokes === byGross[0].strokes);
  const lowNet = byNet.filter((r) => r.net === byNet[0].net);
  const sc = (r: Row) => (info && r.toPar !== null ? `${r.strokes} (${toPar(r.toPar)})` : String(r.strokes));
  const nsc = (r: Row) => (info && r.netToPar !== null ? `${r.net} (${toPar(r.netToPar)})` : String(r.net));
  const names = (l: Row[]) => l.map((r) => r.name).join(" & ");
  // Sandbagger of the Day: low net, only when handicaps are in. Sent on its own, 7 minutes after the recap.
  const sand = lowNet.filter((r) => r.hcp !== null);
  const sandOne = (r: Row) => `${first(r.name)}, ${r.strokes} off a ${fmtHcp(r.hcp as number)}, net ${r.net}${info && r.netToPar !== null ? " (" + toPar(r.netToPar) + ")" : ""}`;
  const sandNames = sand.map((r) => first(r.name)).join(" & ");
  const barTab = sand.length ? `Pass ${sandNames} the bar tab.` : "";
  const sandLine = sand.length ? `🎩 Sandbagger of the Day: ${sand.map(sandOne).join(" & ")}. ${barTab} Adjust your bets accordingly.` : "";
  const grpList = groups.filter((g) => g.uids.length).map((g) => ({ label: labelOf(g), uids: g.uids }));
  const blocks = (grpList.length ? grpList : [{ label: "", uids: done.map((r) => r.uid) }]).map((g) => {
    const rows = done.filter((r) => g.uids.includes(r.uid)).sort((a, b) => a.strokes - b.strokes || a.net - b.net);
    return { label: g.label, rows };
  }).filter((g) => g.rows.length);
  const acc: Record<string, { name: string; rounds: number; strokes: number }> = {};
  (trip.itinerary || []).slice(0, idx + 1).forEach((dd: Any) => {
    dayRows(trip, dd).done.forEach((r) => { acc[r.uid] = acc[r.uid] || { name: r.name, rounds: 0, strokes: 0 }; acc[r.uid].rounds++; acc[r.uid].strokes += r.strokes; });
  });
  const standings = Object.values(acc).sort((a, b) => b.rounds - a.rounds || a.strokes - b.strokes);
  const multiDay = standings.some((s) => s.rounds > 1);
  const facts: string[] = [];
  if (info) {
    const birdies: Record<string, number> = {}; let worst: Any = null;
    done.forEach((r) => r.holes.forEach((s, i) => {
      if (typeof s !== "number") return;
      const dd = s - info.p[i];
      if (dd <= -2) facts.push(`🦅 ${first(r.name)} made ${dd === -2 ? "eagle" : "albatross"} on #${i + 1}`);
      else if (dd === -1) birdies[r.name] = (birdies[r.name] || 0) + 1;
      if (dd >= 3 && (!worst || dd > worst.d)) worst = { name: r.name, hole: i + 1, s, d: dd, par: info.p[i] };
    }));
    const bk = Object.keys(birdies).sort((a, b) => birdies[b] - birdies[a]);
    if (bk.length) {
      const top = birdies[bk[0]];
      facts.push(`🐦 Most birdies: ${bk.filter((n) => birdies[n] === top).map(first).join(" & ")} (${top})`);
      const total = bk.reduce((a, n) => a + birdies[n], 0);
      if (total > top) facts.push(`The group made ${total} birdies`);
    }
    if (worst) facts.push(`💥 Blow-up hole: ${first(worst.name)}'s ${worst.s} on #${worst.hole} (par ${worst.par})`);
  }
  const tie = lowGross.length > 1;
  const pushTitle = `${String(trip.name || "Your trip").slice(0, 50)}: ${label} recap`;
  const pushBody = `🏆 ${tie ? lowGross.map((r) => first(r.name)).join(" & ") + " tie at " + sc(lowGross[0]) : first(lowGross[0].name) + " wins the day with " + sc(lowGross[0])}. ` +
    `Low net: ${lowNet.map((r) => first(r.name)).join(" & ")} ${lowNet[0].net}. ` + (sand.length ? "Sandbagger of the Day coming soon. 🎩 " : "") + `Tap for every group, the games and the money.`;
  const sandTitle = `🎩 ${String(trip.name || "Your trip").slice(0, 40)}: ${label} Sandbagger`;
  const sandBody = sand.length ? `Sandbagger of the Day: ${sand.map(sandOne).join(" & ")}. ${barTab} Adjust your bets accordingly.` : "";
  return { label, course, lowGross, lowNet, blocks, standings, multiDay, facts: facts.slice(0, 4), sc, nsc, names, pushTitle, pushBody, info, sand, sandOne, sandLine, sandNames, barTab, sandTitle, sandBody };
}

function buildEmail(trip: Any, R: Any, link: string, to: Any) {
  const subject = `${trip.name || "Your trip"}: ${R.label} recap 🏆 ${R.names(R.lowGross)} ${R.lowGross.length > 1 ? "tie" : "wins"}`;
  const text: string[] = [`Hi ${first(to.name) || "there"},`, "", `${R.label}${R.course ? " at " + R.course : ""} is in the books.`, "",
    `Low gross: ${R.names(R.lowGross)} ${R.sc(R.lowGross[0])}`, `Low net: ${R.names(R.lowNet)} ${R.nsc(R.lowNet[0])}`];
  if (R.sand.length) text.push("", "🎩 Sandbagger of the Day is coming in a few minutes.");
  R.blocks.forEach((b: Any) => { text.push("", (b.label || "Scores") + ":"); b.rows.forEach((r: Row) => text.push(`  ${r.name} ${r.strokes} / ${r.net} net`)); });
  if (R.multiDay) { text.push("", "Trip leaderboard (gross):"); R.standings.forEach((s: Any, i: number) => text.push(`  ${i + 1}. ${s.name} ${s.strokes} (${s.rounds} round${s.rounds === 1 ? "" : "s"})`)); }
  if (R.facts.length) text.push("", ...R.facts);
  text.push("", `Games, money and the full recap: ${link}`, "", "GolfTripOS — " + APP);
  const row = (cells: string[], bold = false) => `<tr>${cells.map((c, i) => `<td style="padding:7px 4px;border-top:1px solid #E4E7EB;font-size:14px;${i === cells.length - 1 ? "text-align:right;" : ""}${bold ? "font-weight:700;" : ""}">${c}</td>`).join("")}</tr>`;
  const lab = (t: string) => `<div style="font-size:11px;letter-spacing:.08em;font-weight:700;color:#7B8794;margin:14px 0 4px;">${t}</div>`;
  const sandTeaser = R.sand.length ? `<div style="text-align:center;padding:10px;margin-top:12px;border:1px dashed #E4572E;background:#FFF1EC;border-radius:12px;font-size:13px;font-weight:700;color:#8C3B2E;">🎩 Sandbagger of the Day is coming in a few minutes.</div>` : "";
  const html = `<!doctype html><html><body style="margin:0;background:#F1F3F6;font-family:Inter,Arial,sans-serif;color:#1A1A1A;">
<div style="max-width:520px;margin:0 auto;padding:24px 16px;">
 <div style="background:#1F2933;border-radius:16px 16px 0 0;padding:22px 22px 18px;color:#fff;">
  <div style="font-size:11px;letter-spacing:.12em;font-weight:700;color:#F5C451;">${esc(R.label.toUpperCase())} RECAP</div>
  <div style="font-size:22px;font-weight:800;margin-top:4px;">${esc(trip.name || "Your trip")}</div>
  <div style="font-size:13px;color:#C9D2DC;margin-top:4px;">${esc(R.course || "")}</div>
 </div>
 <div style="background:#fff;border-radius:0 0 16px 16px;padding:22px;">
  <div style="text-align:center;padding:16px;border:1px solid #F5C451;background:#FFF9E8;border-radius:12px;">
   <div style="font-size:11px;letter-spacing:.1em;font-weight:700;color:#7B8794;">🏆 ${R.lowGross.length > 1 ? "TIED FOR THE DAY" : "WINS THE DAY"}</div>
   <div style="font-size:21px;font-weight:800;margin-top:4px;">${esc(R.names(R.lowGross))}</div>
   <div style="font-size:13px;color:#52606D;">${esc(R.sc(R.lowGross[0]))} gross · Low net: ${esc(R.names(R.lowNet))} ${esc(R.nsc(R.lowNet[0]))}</div>
  </div>
  ${sandTeaser}
  ${R.blocks.map((b: Any) => lab(esc((b.label || "Scores").toUpperCase())) + `<table style="width:100%;border-collapse:collapse;">${b.rows.map((r: Row, i: number) =>
    row([esc(r.name) + (i === 0 && b.rows.length > 1 ? ' <span style="color:#1a7f37;font-size:12px;font-weight:700;">LOW</span>' : i === b.rows.length - 1 && b.rows.length > 1 ? ' <span style="color:#c0392b;font-size:12px;font-weight:700;">HIGH</span>' : ""), `${r.strokes} <span style="color:#7B8794;font-size:12px;">/ ${r.net} net</span>`])).join("")}</table>`).join("")}
  ${R.multiDay ? lab("TRIP LEADERBOARD (GROSS)") + `<table style="width:100%;border-collapse:collapse;">${R.standings.map((s: Any, i: number) => row([`${i + 1}.`, esc(s.name), `${s.strokes} <span style="color:#7B8794;font-size:12px;">(${s.rounds})</span>`], i === 0)).join("")}</table>` : ""}
  ${R.facts.length ? lab("STORIES FROM THE ROUND") + R.facts.map((f: string) => `<div style="font-size:14px;padding:3px 0;">${esc(f)}</div>`).join("") : ""}
  <div style="margin-top:18px;"><a href="${esc(link)}" style="display:inline-block;background:#2D6CDF;color:#fff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:10px;">Games, money &amp; the full recap</a></div>
  <p style="margin:18px 0 0;font-size:12.5px;color:#7B8794;line-height:1.5;">You're getting this by email because phone alerts aren't on for you. Turn them on in the app to get recaps on your phone. Planned with <a href="${APP}" style="color:#2D6CDF;">GolfTripOS</a>.</p>
 </div>
</div></body></html>`;
  return { subject, html, text: text.join("\n") };
}

function buildSandEmail(trip: Any, R: Any, link: string, to: Any) {
  const subject = `🎩 ${trip.name || "Your trip"}: ${R.label} Sandbagger of the Day is ${R.sandNames}`;
  const text = [`Hi ${first(to.name) || "there"},`, "", R.sandLine, "", `Full recap: ${link}`, "", "GolfTripOS — " + APP].join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#F1F3F6;font-family:Inter,Arial,sans-serif;color:#1A1A1A;">
<div style="max-width:520px;margin:0 auto;padding:24px 16px;">
 <div style="background:#fff;border-radius:16px;padding:22px;">
  <div style="font-size:11px;letter-spacing:.12em;font-weight:700;color:#7B8794;">${esc(String(trip.name || "Your trip").toUpperCase())} · ${esc(R.label.toUpperCase())}</div>
  <div style="text-align:center;padding:16px;margin-top:12px;border:1px solid #E4572E;background:#FFF1EC;border-radius:12px;">
   <div style="font-size:11px;letter-spacing:.1em;font-weight:700;color:#7B8794;">🎩 SANDBAGGER OF THE DAY</div>
   <div style="font-size:21px;font-weight:800;margin-top:4px;">${esc(R.sand.map((r: Row) => r.name).join(" & "))}</div>
   <div style="font-size:13px;color:#52606D;">${esc(R.sand.map((r: Row) => `${r.strokes} off a ${fmtHcp(r.hcp as number)} · net ${R.nsc(r)}`).join(" · "))}</div>
   <div style="font-size:15px;color:#8C3B2E;margin-top:8px;font-weight:800;">🍺 ${esc(R.barTab)}</div>
   <div style="font-size:12.5px;color:#8C3B2E;margin-top:2px;font-weight:700;">Adjust your bets accordingly.</div>
  </div>
  <div style="margin-top:18px;"><a href="${esc(link)}" style="display:inline-block;background:#2D6CDF;color:#fff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:10px;">See the full recap</a></div>
  <p style="margin:18px 0 0;font-size:12.5px;color:#7B8794;line-height:1.5;">You're getting this by email because phone alerts aren't on for you. Planned with <a href="${APP}" style="color:#2D6CDF;">GolfTripOS</a>.</p>
 </div>
</div></body></html>`;
  return { subject, html, text };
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
  const body: Any = await req.json().catch(() => ({}));
  const dryRun = !!body?.dryRun;
  await loadHoles();
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const env = Deno.env.toObject();
  const keyName = Object.keys(env).find((k) => k.toUpperCase().replace(/[^A-Z]/g, "") === "RESENDAPIKEY");
  const resendKey = keyName ? env[keyName].trim() : "";

  const { data: docs, error } = await sb.from("docs").select("path,data").filter("path", "match", "^trips/[A-Za-z0-9_-]+$");
  if (error) return json({ error: error.message }, 500);
  const lo = isoDay(-2), hi = isoDay(1);
  const results: Any[] = [];
  let vapidKeys: Any = null;

  // Who gets it: phones for everyone with alerts on; email for the rest.
  async function audience(trip: Any, tripId: string) {
    const members: Any[] = (trip.members || []).filter((m: Any) => m.rsvp !== "out");
    const { data: tm } = await sb.from("trip_members").select("user_id").eq("trip_id", tripId);
    const outAuth = new Set((trip.members || []).filter((m: Any) => m.rsvp === "out" && m.authUid).map((m: Any) => m.authUid));
    const userIds = (tm || []).map((r: Any) => r.user_id as string).filter((u) => !outAuth.has(u));
    const { data: subs } = userIds.length ? await sb.from("push_subscriptions").select("endpoint,p256dh,auth,user_id").in("user_id", userIds) : { data: [] };
    const withPhone = new Set((subs || []).map((s: Any) => s.user_id));
    const emailTo: Any[] = []; const seen = new Set<string>();
    for (const m of members) {
      const to = String(m.email || "").trim().toLowerCase();
      if (!EMAIL_RE.test(to) || seen.has(to) || (m.authUid && withPhone.has(m.authUid))) continue;
      seen.add(to); emailTo.push({ m, to });
    }
    return { subs: (subs || []) as Any[], emailTo };
  }
  async function deliver(subs: Any[], emailTo: Any[], payload: Any, mailFor: (m: Any) => Any) {
    let delivered = 0, emails = 0; let lastErr = "";
    if (subs.length) {
      if (!vapidKeys) { const { data } = await sb.from("push_config").select("public_key,private_key").eq("id", 1).maybeSingle(); vapidKeys = data; }
      if (vapidKeys) {
        webpush.setVapidDetails("mailto:offpistejmo@gmail.com", vapidKeys.public_key, vapidKeys.private_key);
        const p = JSON.stringify(payload);
        await Promise.all(subs.map(async (s: Any) => {
          try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, p, { TTL: 12 * 3600, urgency: "high" }); delivered++; }
          catch (e: Any) {
            lastErr = String(e?.statusCode || e?.message || e).slice(0, 200);
            if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
          }
        }));
      } else lastErr = "no push keys";
    }
    if (resendKey) {
      for (const { m, to } of emailTo.slice(0, 40)) {
        const mail = mailFor(m);
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from: env.INVITE_FROM || "GolfTripOS <invites@golftripos.com>", to: [to], subject: mail.subject, html: mail.html, text: mail.text }),
        });
        if (res.ok) emails++; else lastErr = "email " + res.status;
        await new Promise((r) => setTimeout(r, 600));
      }
    } else if (emailTo.length) lastErr = "RESEND_API_KEY missing";
    return { delivered, emails, lastErr };
  }

  for (const doc of docs || []) {
    const trip: Any = doc.data || {};
    if (trip.kind === "round" || trip.dayRecapOff || !trip.startDate) continue;
    const end = trip.endDate || trip.startDate;
    if (trip.startDate > hi || end < lo) continue;
    const tripId = doc.path.split("/")[1];
    const itin: Any[] = trip.itinerary || [];
    for (let idx = 0; idx < itin.length; idx++) {
      const d = itin[idx];
      const date = d.date || addDays(trip.startDate, idx);
      if (date < lo || date > hi) continue;
      const day = dayRows(trip, d);
      if (!day.complete) continue;
      const sig = JSON.stringify(day.rows.map((r) => [r.uid, r.thru, r.strokes, r.net]).sort());
      const { data: st } = await sb.from("day_recap_state").select("sig,stable_since,sent_at,sand_sent_at").eq("trip_id", tripId).eq("day_id", d.id).maybeSingle();
      const { data: sec } = await sb.from("trip_secrets").select("join_token").eq("trip_id", tripId).maybeSingle();
      const link = `${APP}/?trip=${encodeURIComponent(tripId)}${sec?.join_token ? "&k=" + sec.join_token : ""}&tab=dayrecap&day=${encodeURIComponent(d.id)}`;

      // Recap already out: Sandbagger of the Day follows 7 minutes later.
      if (st?.sent_at) {
        if (st.sand_sent_at) continue;
        const since = (Date.now() - new Date(st.sent_at).getTime()) / 60000;
        if (since < SAND_DELAY_MIN) { results.push({ status: `sandbagger in ${Math.ceil(SAND_DELAY_MIN - since)} min` }); continue; }
        const R = buildRecap(trip, d, idx);
        if (dryRun) { results.push({ status: "sandbagger due", preview: R.sandBody || "(no handicaps, nothing to send)" }); continue; }
        const { data: claimed } = await sb.from("day_recap_state").update({ sand_sent_at: new Date().toISOString() }).eq("trip_id", tripId).eq("day_id", d.id).is("sand_sent_at", null).select("trip_id");
        if (!claimed || !claimed.length || !R.sand.length) continue;
        const { subs, emailTo } = await audience(trip, tripId);
        const out = await deliver(subs, emailTo, { title: R.sandTitle, body: R.sandBody, url: link, tag: `sand-${tripId}-${d.id}` }, (m) => buildSandEmail(trip, R, link, m));
        await sb.from("day_recap_state").update({ sand_delivered: out.delivered, sand_emails: out.emails, error: out.lastErr || null }).eq("trip_id", tripId).eq("day_id", d.id);
        results.push({ status: "sandbagger sent", phones: subs.length, delivered: out.delivered, emails: out.emails, error: out.lastErr || undefined });
        continue;
      }

      if (!st || st.sig !== sig) {
        if (!dryRun) await sb.from("day_recap_state").upsert({ trip_id: tripId, day_id: d.id, sig, stable_since: new Date().toISOString() });
        results.push({ status: "complete, 30-minute wait started" });
        continue;
      }
      const waited = (Date.now() - new Date(st.stable_since).getTime()) / 60000;
      if (waited < WAIT_MIN) { results.push({ status: `waiting (${Math.round(waited)} of ${WAIT_MIN} min)` }); continue; }

      const R = buildRecap(trip, d, idx);
      const { subs, emailTo } = await audience(trip, tripId);
      if (dryRun) { results.push({ status: "due", phones: subs.length, emails: emailTo.length, preview: R.pushBody }); continue; }

      const { data: claimed } = await sb.from("day_recap_state").update({ sent_at: new Date().toISOString() }).eq("trip_id", tripId).eq("day_id", d.id).is("sent_at", null).select("trip_id");
      if (!claimed || !claimed.length) continue;
      const out = await deliver(subs, emailTo, { title: R.pushTitle, body: R.pushBody, url: link, tag: `recap-${tripId}-${d.id}` }, (m) => buildEmail(trip, R, link, m));
      await sb.from("day_recap_state").update({ phones: subs.length, delivered: out.delivered, emails: out.emails, error: out.lastErr || null }).eq("trip_id", tripId).eq("day_id", d.id);
      results.push({ status: "sent", phones: subs.length, delivered: out.delivered, emails: out.emails, error: out.lastErr || undefined });
    }
  }
  return json({ dryRun, results });
});

