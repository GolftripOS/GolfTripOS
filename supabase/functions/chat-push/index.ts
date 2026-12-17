// chat-push: phone push alert to everyone else on a trip when a new chat
// message is posted. Called by the docs insert trigger (notify_chat_push)
// with {path, senderAuth}. Safe to call from outside: it only acts on a real
// message posted in the last 5 minutes, and only once per message
// (public.chat_push_log has the message path as its key).
import { createClient } from "jsr:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const APP = "https://www.golftripos.com";
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
// deno-lint-ignore no-explicit-any
type Any = any;
const clean = (s: unknown, n: number) => String(s ?? "").replace(/[\u0000-\u001f]+/g, " ").replace(/https?:\/\/\S+/gi, "[link]").trim().slice(0, n);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const body: Any = await req.json().catch(() => ({}));
  const path = String(body.path || "");
  const m = path.match(/^trips\/([A-Za-z0-9_-]{1,64})\/messages\/[A-Za-z0-9_-]{1,64}$/);
  if (!m) return json({ error: "Bad path" }, 400);
  const tripId = m[1];

  const { data: msgRow } = await sb.from("docs").select("data,created_at").eq("path", path).maybeSingle();
  if (!msgRow) return json({ ok: true, skipped: "no such message" });
  if (Date.now() - new Date(msgRow.created_at).getTime() > 5 * 60000) return json({ ok: true, skipped: "too old" });

  // Claim this message so it is only ever pushed once.
  const { error: dup } = await sb.from("chat_push_log").insert({ path, trip_id: tripId });
  if (dup) return json({ ok: true, skipped: "already sent" });

  const msg: Any = msgRow.data || {};
  const { data: tripRow } = await sb.from("docs").select("data").eq("path", "trips/" + tripId).maybeSingle();
  const trip: Any = tripRow?.data || {};
  const members: Any[] = Array.isArray(trip.members) ? trip.members : [];
  const authOf = (mm: Any) => [mm?.authUid, mm?.uid].filter((x) => typeof x === "string" && UUID.test(x));

  // Everyone who is the sender: their member record's sign-ins, the account
  // that posted, and any device linked to those with a code.
  const sender = members.find((mm) => mm.uid === msg.uid);
  const me = new Set<string>([...authOf(sender), ...authOf({ uid: msg.uid })]);
  if (typeof body.senderAuth === "string" && UUID.test(body.senderAuth)) me.add(body.senderAuth);
  if (me.size) {
    const ids = [...me];
    const { data: links } = await sb.from("device_links").select("user_id,used_by").not("used_by", "is", null)
      .or(`user_id.in.(${ids.join(",")}),used_by.in.(${ids.join(",")})`);
    for (const l of links || []) { if (l.user_id) me.add(l.user_id); if (l.used_by) me.add(l.used_by); }
  }
  const out = new Set<string>(members.filter((mm) => mm.rsvp === "out").flatMap(authOf));

  const { data: mem } = await sb.from("trip_members").select("user_id").eq("trip_id", tripId);
  const recipients = (mem || []).map((r: Any) => r.user_id as string).filter((u) => !me.has(u) && !out.has(u));
  const { data: subs } = recipients.length
    ? await sb.from("push_subscriptions").select("endpoint,p256dh,auth").in("user_id", recipients)
    : { data: [] };

  const { data: keys } = await sb.from("push_config").select("public_key,private_key").eq("id", 1).maybeSingle();
  if (!keys) { await sb.from("chat_push_log").update({ error: "no push keys" }).eq("path", path); return json({ error: "Push keys unavailable" }, 500); }
  webpush.setVapidDetails("mailto:offpistejmo@gmail.com", keys.public_key, keys.private_key);

  const first = clean(sender?.name || msg.name, 40).split(/\s+/)[0] || "Someone";
  const text = clean(msg.text, 140) || "sent a message";
  const payload = JSON.stringify({
    title: `\u{1F4AC} ${clean(trip.name, 60) || "Trip chat"}`,
    body: `${first}: ${text}`,
    url: `${APP}/?trip=${encodeURIComponent(tripId)}&tab=chat`,
    tag: "chat-" + tripId,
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
  await sb.from("chat_push_log").update({ sent_by: msg.uid ? String(msg.uid).slice(0, 64) : null, recipients: (subs || []).length, delivered, error: lastErr || null }).eq("path", path);
  return json({ ok: true, phones: (subs || []).length, delivered });
});
