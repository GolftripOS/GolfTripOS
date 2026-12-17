// trip-push: phone push alerts when a trip's plans change, sent only while
// the trip is happening. Keys for Web Push (VAPID) are created on first use
// and kept in public.push_config (no client access).
// All calls need the caller's sign-in token (Authorization: Bearer ...).
// POST {action:"vapid"}                              -> {publicKey}
// POST {action:"subscribe", sub:{endpoint,keys}}     -> saves this phone
// POST {action:"unsubscribe", endpoint}              -> removes it
// POST {action:"notify", tripId, lines:[...]}        -> pushes to the trip's other members
import { createClient } from "jsr:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const APP = "https://golftripos.com";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
// deno-lint-ignore no-explicit-any
type Any = any;

function isoDay(offsetDays = 0) { return new Date(Date.now() + offsetDays * 86400000).toISOString().slice(0, 10); }
// "During the trip" with a day of slack either side for time zones; the app
// itself only sends when the phone's own date is inside the trip dates.
function tripLive(trip: Any): boolean {
  const start = trip.startDate, end = trip.endDate || trip.startDate;
  if (!start) return false;
  return isoDay(1) >= start && isoDay(-1) <= end;
}
const clean = (s: unknown, n: number) => String(s ?? "").replace(/[\u0000-\u001f]+/g, " ").replace(/https?:\/\/\S+/gi, "").trim().slice(0, n);

async function vapid(sb: Any) {
  const { data } = await sb.from("push_config").select("public_key,private_key").eq("id", 1).maybeSingle();
  if (data) return data;
  const k = webpush.generateVAPIDKeys();
  await sb.from("push_config").insert({ id: 1, public_key: k.publicKey, private_key: k.privateKey });
  const { data: again } = await sb.from("push_config").select("public_key,private_key").eq("id", 1).single();
  return again;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: u } = await sb.auth.getUser(token);
  const uid = u?.user?.id;
  if (!uid) return json({ error: "Sign-in required" }, 401);
  const body: Any = await req.json().catch(() => ({}));
  const keys = await vapid(sb);
  if (!keys) return json({ error: "Push keys unavailable" }, 500);

  if (body.action === "vapid") return json({ publicKey: keys.public_key });

  if (body.action === "subscribe") {
    const s = body.sub || {};
    if (typeof s.endpoint !== "string" || !/^https:\/\//.test(s.endpoint) || s.endpoint.length > 1000 || !s.keys?.p256dh || !s.keys?.auth)
      return json({ error: "Bad subscription" }, 400);
    const { count } = await sb.from("push_subscriptions").select("endpoint", { count: "exact", head: true }).eq("user_id", uid);
    if ((count || 0) >= 10) await sb.from("push_subscriptions").delete().eq("user_id", uid);
    const { error } = await sb.from("push_subscriptions").upsert({
      endpoint: s.endpoint, user_id: uid, p256dh: String(s.keys.p256dh).slice(0, 200), auth: String(s.keys.auth).slice(0, 100),
      user_agent: clean(req.headers.get("user-agent"), 200),
    });
    return error ? json({ error: error.message }, 500) : json({ ok: true });
  }

  if (body.action === "unsubscribe") {
    await sb.from("push_subscriptions").delete().eq("endpoint", String(body.endpoint || "")).eq("user_id", uid);
    return json({ ok: true });
  }

  if (body.action === "notify") {
    const tripId = String(body.tripId || "");
    if (!/^[A-Za-z0-9_-]{1,64}$/.test(tripId)) return json({ error: "Bad trip" }, 400);
    const { data: mem } = await sb.from("trip_members").select("user_id").eq("trip_id", tripId);
    const members = (mem || []).map((m: Any) => m.user_id as string);
    if (!members.includes(uid)) return json({ error: "Not on this trip" }, 403);
    const { data: doc } = await sb.from("docs").select("data").eq("path", "trips/" + tripId).maybeSingle();
    const trip: Any = doc?.data || {};
    if (!tripLive(trip)) return json({ ok: true, skipped: "trip not under way" });
    const lines = (Array.isArray(body.lines) ? body.lines : []).map((l: unknown) => clean(l, 140)).filter(Boolean).slice(0, 5);
    if (!lines.length) return json({ ok: true, skipped: "nothing to send" });
    const hourAgo = new Date(Date.now() - 3600000).toISOString();
    const { count: recent } = await sb.from("push_log").select("id", { count: "exact", head: true }).eq("trip_id", tripId).gte("created_at", hourAgo);
    if ((recent || 0) >= 40) return json({ error: "Too many alerts for this trip right now" }, 429);
    const out = new Set(((trip.members || []) as Any[]).filter((m) => m.rsvp === "out").map((m) => m.uid));
    const who = ((trip.members || []) as Any[]).find((m) => m.uid === uid);
    const recipients = members.filter((m) => m !== uid && !out.has(m));
    const { data: subs } = recipients.length
      ? await sb.from("push_subscriptions").select("endpoint,p256dh,auth").in("user_id", recipients)
      : { data: [] };
    webpush.setVapidDetails("mailto:offpistejmo@gmail.com", keys.public_key, keys.private_key);
    const payload = JSON.stringify({
      title: `${clean(trip.name, 60) || "Your trip"}: plans changed`,
      body: (who?.name ? clean(who.name, 40).split(/\s+/)[0] + ": " : "") + lines.join("\n"),
      url: `${APP}/?trip=${encodeURIComponent(tripId)}&tab=itinerary`,
      tag: "trip-" + tripId,
    });
    let delivered = 0; let lastErr = "";
    await Promise.all((subs || []).map(async (s: Any) => {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 6 * 3600, urgency: "high" });
        delivered++;
      } catch (e: Any) {
        lastErr = String(e?.statusCode || e?.message || e).slice(0, 200);
        if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
      }
    }));
    await sb.from("push_log").insert({ trip_id: tripId, sent_by: uid, lines: lines.length, recipients: (subs || []).length, delivered, error: lastErr || null });
    return json({ ok: true, phones: (subs || []).length, delivered });
  }
  return json({ error: "Unknown action" }, 400);
});
