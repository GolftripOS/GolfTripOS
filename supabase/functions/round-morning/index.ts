// round-morning: on the morning of each round, a phone alert to the golfers
// (and the organizer) on the trip: are everyone's handicaps in, is a game
// picked, and is there a bet on it? Sent once per round day at 7:00 AM
// trip-local time (earlier if the first tee time is before 8:30, never
// before 5:30). pg_cron runs this every 10 minutes. Sends are logged in
// public.day_recap_state with day_id "morning:<dayId>".
// POST {}               -> send what's due
// POST {"dryRun": true} -> statuses and counts only, send nothing
import { createClient } from "jsr:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const APP = "https://golftripos.com";
// deno-lint-ignore no-explicit-any
type Any = any;
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });
const first = (n: unknown) => String(n || "").trim().split(/\s+/)[0] || "";
const COURSE_RE = /\b(golf|links|country club|national|plantation|cc|gc|tpc|dunes club|course)\b/i;
const NOT_COURSE_RE = /\b(dinner|lunch|breakfast|bar|grill|airbnb|hotel|resort stay|rentals?|depart|flight|airport)\b/i;
const GAME_NAMES: Record<string, string> = {
  nassau: "Nassau", skins: "Skins", wolf: "Wolf", bbb: "Bingo Bango Bongo", vegas: "The Brownie Game", stableford: "Stableford",
  matchplay: "Match Play", bestball: "Best Ball", scramble: "Scramble", chapman: "Chapman", rabbit: "Rabbit", snake: "Snake",
  hammer: "Hammer", sixes: "Sixes", quota: "Quota", trash: "Trash", umbrella: "Umbrella", string: "String",
};

// Trip-local time zone from the destination (US Eastern if unknown).
function tzFor(dest: string): string {
  const d = String(dest || "").toLowerCase();
  if (/arizona|scottsdale|phoenix|mesa|tucson|gilbert|\baz\b/.test(d)) return "America/Phoenix";
  if (/california|\bca\b|san diego|pebble|monterey|palm springs|los angeles|carmel/.test(d)) return "America/Los_Angeles";
  if (/oregon|bandon|washington|seattle/.test(d)) return "America/Los_Angeles";
  if (/nevada|las vegas/.test(d)) return "America/Los_Angeles";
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
function addDays(d: string, n: number) { const p = d.split("-").map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)).toISOString().slice(0, 10); }
function parseMins(t: string): number | null {
  const m = String(t || "").trim().match(/^(\d{1,2})(?::?(\d{2}))?\s*([ap])\.?m?\.?$/i);
  if (!m) return null;
  let h = Number(m[1]) % 12; if (/p/i.test(m[3])) h += 12;
  return h * 60 + Number(m[2] || 0);
}
function isCourse(i: Any) {
  if (!i || !i.title) return false;
  if (i.category === "course") return true;
  if (i.category) return false;
  return COURSE_RE.test(i.title) && !NOT_COURSE_RE.test(i.title);
}
const isAuthId = (u: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(u || "");

function buildCheck(trip: Any, d: Any, courseName: string) {
  const golfers: Any[] = (trip.members || []).filter((m: Any) => !m.nonGolfer && m.rsvp !== "out");
  const hc = trip.handicaps || {};
  const missing = golfers.filter((m) => typeof hc[m.uid] !== "number");
  const games = ((trip.selectedGames || []) as string[]).filter((g) => (((trip.gameDayMap || {})[g] || []) as string[]).includes(d.id));
  const stakes = (trip.gameStakes || {})[d.id] || {};
  const bets = games.filter((g) => typeof stakes[g] === "number" && stakes[g] > 0);
  const lines: string[] = [];
  lines.push(missing.length
    ? `⛳ Handicaps missing: ${missing.slice(0, 5).map((m) => first(m.name)).join(", ")}${missing.length > 5 ? " +" + (missing.length - 5) : ""}`
    : "✓ Everyone's handicap is in");
  lines.push(games.length ? `✓ Game: ${games.map((g) => GAME_NAMES[g] || g).join(", ")}` : "🎲 No game picked yet");
  if (games.length) lines.push(bets.length ? `✓ Bet: ${bets.map((g) => (GAME_NAMES[g] || g) + " $" + stakes[g]).join(", ")}` : "💵 No bet set on the game yet");
  else lines.push("💵 No bet yet");
  if (golfers.some((m) => (trip.hcpKind || {})[m.uid] === "official")) lines.push("📋 GHIN players: check your index is current");
  const allSet = !missing.length && games.length && bets.length;
  const title = `${String(trip.name || "Your trip").slice(0, 40)}: ${d.label || "Round"} at ${courseName.replace(/\s*\(.*\)\s*$/, "").slice(0, 40)}`;
  const body = (allSet ? "All set for today. " : "Before you tee off: ") + lines.join(" · ");
  return { title, body, allSet: !!allSet, missing: missing.length, games: games.length, bets: bets.length };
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
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: docs, error } = await sb.from("docs").select("path,data").filter("path", "match", "^trips/[A-Za-z0-9_-]+$");
  if (error) return json({ error: error.message }, 500);
  const results: Any[] = [];
  let keys: Any = null;
  for (const doc of docs || []) {
    const trip: Any = doc.data || {};
    if (trip.kind === "round" || trip.roundMorningOff || !trip.startDate) continue;
    const tz = tzFor(trip.destination);
    const now = localNow(tz);
    const end = trip.endDate || trip.startDate;
    if (now.date < trip.startDate || now.date > end) continue;
    const tripId = doc.path.split("/")[1];
    const itin: Any[] = trip.itinerary || [];
    for (let idx = 0; idx < itin.length; idx++) {
      const d = itin[idx];
      const date = d.date || addDays(trip.startDate, idx);
      if (date !== now.date) continue;
      const sc = (trip.scorecardCourse || {})[d.id];
      const courseItems = ((d.items || []) as Any[]).filter(isCourse);
      const courseName = (sc && (typeof sc === "string" ? sc : sc.name)) || (courseItems[0] && courseItems[0].title) || "";
      if (!courseName) continue; // not a golf day
      const tees = courseItems.map((i) => parseMins(i.time)).filter((x): x is number => x !== null);
      const firstTee = tees.length ? Math.min(...tees) : null;
      const sendAt = Math.max(5 * 60 + 30, Math.min(7 * 60, firstTee !== null ? firstTee - 90 : 7 * 60));
      if (now.mins < sendAt || now.mins > sendAt + 180) { results.push({ status: now.mins < sendAt ? "later today" : "window passed" }); continue; }
      const logId = "morning:" + d.id;
      const { data: st } = await sb.from("day_recap_state").select("sent_at").eq("trip_id", tripId).eq("day_id", logId).maybeSingle();
      if (st?.sent_at) continue;
      const chk = buildCheck(trip, d, courseName);
      // Golfers and the organizer get it; non-golfers and people who can't go don't.
      const skip = new Set<string>();
      for (const m of (trip.members || []) as Any[]) {
        const auth = m.authUid || (isAuthId(m.uid) ? m.uid : "");
        if (auth && (m.rsvp === "out" || (m.nonGolfer && m.role !== "organizer"))) skip.add(auth);
      }
      const { data: tm } = await sb.from("trip_members").select("user_id,role").eq("trip_id", tripId);
      const userIds = (tm || []).filter((r: Any) => r.role === "organizer" || !skip.has(r.user_id)).map((r: Any) => r.user_id);
      const { data: subs } = userIds.length ? await sb.from("push_subscriptions").select("endpoint,p256dh,auth").in("user_id", userIds) : { data: [] };
      if (dryRun) { results.push({ status: "due", phones: (subs || []).length, allSet: chk.allSet, missing: chk.missing, games: chk.games, bets: chk.bets }); continue; }
      const { error: claimErr } = await sb.from("day_recap_state").insert({ trip_id: tripId, day_id: logId, sig: "morning", sent_at: new Date().toISOString() });
      if (claimErr) continue; // another run already sent it
      let delivered = 0, lastErr = "";
      if ((subs || []).length) {
        if (!keys) { const { data } = await sb.from("push_config").select("public_key,private_key").eq("id", 1).maybeSingle(); keys = data; }
        if (keys) {
          webpush.setVapidDetails("mailto:offpistejmo@gmail.com", keys.public_key, keys.private_key);
          const { data: sec } = await sb.from("trip_secrets").select("join_token").eq("trip_id", tripId).maybeSingle();
          const url = `${APP}/?trip=${encodeURIComponent(tripId)}${sec?.join_token ? "&k=" + sec.join_token : ""}&play=${encodeURIComponent(d.id)}`;
          const payload = JSON.stringify({ title: chk.title, body: chk.body, url, tag: `morning-${tripId}-${d.id}` });
          await Promise.all((subs || []).map(async (s: Any) => {
            try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 4 * 3600, urgency: "high" }); delivered++; }
            catch (e: Any) {
              lastErr = String(e?.statusCode || e?.message || e).slice(0, 200);
              if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
            }
          }));
        } else lastErr = "no push keys";
      }
      await sb.from("day_recap_state").update({ phones: (subs || []).length, delivered, error: lastErr || null }).eq("trip_id", tripId).eq("day_id", logId);
      results.push({ status: "sent", phones: (subs || []).length, delivered, error: lastErr || undefined });
    }
  }
  return json({ dryRun, results });
});
