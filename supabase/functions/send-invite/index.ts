// send-invite: emails a trip invite through Resend.
// POST {tripId, toEmail, toName?, inviterName?, note?, inviteCode?}
// Secrets (set in Supabase > Edge Functions > Secrets):
//   RESEND_API_KEY  (required)
//   INVITE_FROM     (optional, e.g. "GolfTripOS <invites@yourdomain.com>";
//                    defaults to Resend's test sender, which can only deliver
//                    to the Resend account owner's own address)
// Only signed-in members of the trip can send (Authorization: Bearer <user JWT>).
// Limits: 30 invites per sender per day, 25 per trip per day, 3 per address per trip per day.
import { createClient } from "jsr:@supabase/supabase-js@2";
import { Image } from "https://deno.land/x/imagescript@1.3.0/mod.ts";

const APP = "https://golftripos.com";
const ASSETS = "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const first = (n: string) => String(n || "").trim().split(/\s+/)[0] || "";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function parseDate(s?: string) {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}
const fmt = (d: Date) => `${DAYS[d.getUTCDay()]}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
function timeKey(t?: string) {
  const m = String(t || "").match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!m) return 9999;
  let h = +m[1] % 12;
  if ((m[3] || "").toUpperCase() === "PM") h += 12;
  return h * 60 + +m[2];
}
// "Bahamas" -> "the Bahamas" when used in a sentence.
const placeName = (d: string) => /^the\s/i.test(d) || !/^(bahamas|outer banks|turks and caicos|florida keys|hamptons|berkshires|carolinas|poconos|ozarks|catskills|keys)\b/i.test(d) ? d : "the " + d;
const STAY_RE = /\b(airbnb|vrbo|condo|hotel|resort|villa|rental house|beach house|lake house|cottage|cabin|lodge|check[- ]?in)\b/i;
// Uploaded trip covers live in the database as data URLs, which email apps
// won't show. Publish a 1200x600 banner crop to public storage (named by a
// hash of the photo, so it's only made once) and use that URL. Email apps
// like Gmail ignore object-fit, so the image itself has to be banner-shaped.
async function coverUrl(sb: any, tripId: string, trip: any): Promise<string | null> {
  try {
    if (trip.cover?.type !== "upload") return null;
    const { data } = await sb.from("docs").select("data").eq("path", `trips/${tripId}/media/cover`).maybeSingle();
    const src = String(data?.data?.data || "");
    const m = src.match(/^data:image\/(jpeg|png|webp);base64,(.+)$/);
    if (!m) return null;
    const bytes = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
    if (bytes.length > 2_000_000) return null;
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))).slice(0, 10).map((b) => b.toString(16).padStart(2, "0")).join("");
    const path = `covers/${tripId}-${hash}-banner.jpg`;
    const pub = `${ASSETS}/${path}`;
    const head = await fetch(pub, { method: "HEAD" }).catch(() => null);
    if (head && head.ok) return pub;
    const img: any = await Image.decode(bytes);
    const W = img.width, H = img.height, target = 2;
    let cw = W, ch = Math.round(W / target);
    if (ch > H) { ch = H; cw = Math.round(H * target); }
    img.crop(Math.round((W - cw) / 2), Math.round((H - ch) / 2), cw, ch);
    img.resize(1200, 600);
    const out: Uint8Array = await img.encodeJPEG(82);
    const { error } = await sb.storage.from("app").upload(path, out, { contentType: "image/jpeg", upsert: true, cacheControl: "31536000" });
    if (error) return null;
    return pub;
  } catch { return null; }
}
const COVERS: Record<string, string> = { trip: "trip", home: "home", budget: "budget", bachelor: "bachelor", premium: "premium", relaxed: "relaxed", guide: "guide" };

// linkParam is "i=<personal code>" (one link per player) or, as a fallback,
// "k=<trip join token>".
function buildEmail(trip: any, tripId: string, toName: string, inviter: string, note: string, linkParam: string, coverSrc?: string | null) {
  const F = "-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif";
  const INK = "#1F2933", SUB = "#3E4C59", MUTE = "#7B8794", ACC = "#2463A8", LINE = "#E1E6EC";
  const base = `${APP}/?trip=${encodeURIComponent(tripId)}&step=details&${linkParam}`;
  const link = (extra = "") => esc(base + extra);
  const start = parseDate(trip.startDate), end = parseDate(trip.endDate);
  const dates = start ? `${fmt(start)}${end ? ` – ${fmt(end)}` : ""}, ${start.getUTCFullYear()}` : "Dates TBD";
  const dest = String(trip.destination || "Destination TBD").replace(/, South Carolina$/, ", SC");
  const members = (trip.members || []) as any[];
  const going = members.filter((m) => (m.rsvp || "going") === "going");
  const cover = trip.cover?.type === "preset" && COVERS[trip.cover.key] ? COVERS[trip.cover.key] : "trip";
  const lab = (t: string) => `<div style="font:800 12px/1 ${F};color:#5B6675;letter-spacing:.12em;text-transform:uppercase;padding-bottom:10px;">${t}</div>`;
  const btn = (href: string, text: string, bg: string, fg: string, border = "", pad = "14px 0", size = "15px") =>
    `<a href="${href}" style="display:block;background:${bg};color:${fg};${border ? `border:1px solid ${border};` : ""}text-decoration:none;text-align:center;border-radius:10px;padding:${pad};font:800 ${size} ${F};">${text}</a>`;
  const rsvp = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="40%" style="padding-right:6px;">${btn(link("&rsvp=going"), "I'm in", ACC, "#FFFFFF")}</td>
<td width="30%" style="padding:0 3px;">${btn(link("&rsvp=maybe"), "Maybe", "#FFFFFF", INK, "#C9D2DC", "13px 0")}</td>
<td width="30%" style="padding-left:6px;">${btn(link("&rsvp=no"), "Can't go", "#FFFFFF", MUTE, "#C9D2DC", "13px 0", "14px")}</td></tr></table>`;

  let stay = "", stayGuess = "";
  const days = ((trip.itinerary || []) as any[]).slice(0, 5).map((d, i) => {
    const items = ((d.items || []) as any[]).slice().sort((a, b) => timeKey(a.time) - timeKey(b.time));
    const lodging = items.find((it) => it.category === "lodging");
    if (lodging && !stay) stay = String(lodging.title || "").replace(/^Check in:\s*/i, "");
    if (!stay && !stayGuess) {
      const g = items.find((it) => STAY_RE.test(`${it.what || ""} ${it.title || ""}`) && !/check[- ]?out/i.test(`${it.what || ""} ${it.title || ""}`));
      if (g) stayGuess = String(g.address || "").trim() || String(g.title || "").replace(/^(arrive at|check in( at|:)?)\s*/i, "").trim();
    }
    const rows = items.filter((it) => it.category !== "lodging").slice(0, 4).map((it) => {
      const icon = it.category === "course" ? "⛳ " : it.category === "restaurant" ? "🍽 " : "";
      const place = it.url ? `<a href="${esc(it.url)}" style="color:${ACC};font-weight:700;text-decoration:none;">${esc(it.title)}</a>` : `<b>${esc(it.title)}</b>`;
      const title = it.what && it.what !== it.title ? `<b>${esc(it.what)}</b><br><span style="font-size:13px;">${it.url ? place : esc(it.title)}</span>` : place;
      return `<tr><td width="78" style="padding:5px 0;font:700 13px ${F};color:${ACC};vertical-align:top;">${esc(it.time || "")}</td><td style="padding:5px 0;font:500 14px/1.4 ${F};color:${INK};">${icon}${title}</td></tr>`;
    }).join("");
    const dd = start ? new Date(start.getTime() + i * 86400000) : null;
    const when = d.date && parseDate(d.date) ? fmt(parseDate(d.date)!) : dd ? fmt(dd) : "";
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px ${rows ? "solid " + LINE : "dashed #C9D2DC"};border-radius:12px;margin-bottom:10px;${rows ? "" : "background:#F8FAFC;"}">
<tr><td style="padding:12px 14px ${rows ? "4px" : "12px"};font:800 13px ${F};color:${INK};">${esc(d.label || `Day ${i + 1}`)}${when ? ` <span style="font-weight:600;color:${MUTE};">· ${when}</span>` : ""}${rows ? "" : `<div style="font:500 13.5px/1.45 ${F};color:${SUB};padding-top:4px;">Still being planned. Suggest a course in the app.</div>`}</td></tr>
${rows ? `<tr><td style="padding:2px 14px 8px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table></td></tr>` : ""}</table>`;
  }).join("");
  const stayHtml = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${LINE};border-radius:12px;"><tr><td style="padding:12px 14px;font:500 14px/1.45 ${F};color:${SUB};"><b style="color:${INK};">🏠 Where we're staying</b><br>${stay && !/^airbnb rentals/i.test(stay) ? esc(stay) : stayGuess ? esc(stayGuess) : "A house or condo near the courses. We'll book it once we know headcount, so RSVP soon."}</td></tr></table>`;
  const field = (l: string, ph: string) => `<div style="font:700 11px ${F};color:#5B6675;letter-spacing:.06em;text-transform:uppercase;padding-bottom:4px;">${l}</div><div style="background:#FFFFFF;border:1px solid #D5DCE4;border-radius:9px;padding:11px 12px;font:500 14px ${F};color:#9AA5B1;">${ph}</div>`;
  const chips = ["S", "M", "L", "XL", "2XL", "3XL"].map((s) => `<span style="display:inline-block;padding:0 8px;margin:0 2px 4px 0;border:1px solid #D5DCE4;border-radius:7px;background:#FFFFFF;color:${SUB};">${s}</span>`).join("");
  const hello = toName ? `Hey ${esc(first(toName))},` : "Hey,";
  const noteText = note
    ? esc(note).replace(/\n/g, "<br>")
    : `I'm putting together a golf trip to ${esc(placeName(dest.split(",")[0]))} and want you in the group. Here's the plan so far. Let me know if you're in.`;
  const subject = `${inviter} invited you to ${trip.name || "a golf trip"} ⛳ ${dest.split(",")[0]}`;

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#EEF1F5;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(inviter)} wants you on ${esc(trip.name)}. See the plan, add your handicap and shirt size, and get the app.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#EEF1F5;"><tr><td align="center" style="padding:20px 10px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#FFFFFF;border-radius:16px;overflow:hidden;">
<tr><td style="background:${INK};padding:14px 24px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="vertical-align:middle;"><img src="${ASSETS}/icons/icon-192.png" width="28" height="28" alt="" style="display:block;border-radius:7px;"></td><td style="vertical-align:middle;padding-left:10px;font:800 15px ${F};color:#FFFFFF;">GolfTripOS</td></tr></table></td></tr>
<tr><td style="padding:0;line-height:0;"><img src="${coverSrc || `${ASSETS}/photos/${cover}.jpg`}" width="600" height="300" alt="" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></td></tr>
<tr><td style="padding:24px 28px 4px;">
<div style="font:800 12px/1 ${F};color:${ACC};letter-spacing:.12em;text-transform:uppercase;">${esc(inviter)} invited you</div>
<h1 style="margin:10px 0 6px;font:800 28px/1.15 ${F};color:${INK};">${esc(trip.name)}</h1>
<div style="font:600 15px/1.5 ${F};color:${SUB};">${esc(dates)} &nbsp;·&nbsp; ${esc(dest)}</div>
<p style="margin:16px 0 0;font:500 15px/1.55 ${F};color:${INK};">${hello}</p>
<div style="margin-top:10px;padding:14px 16px;background:#F4F6F9;border-left:4px solid ${ACC};border-radius:8px;font:500 15px/1.55 ${F};color:${INK};">${noteText}<div style="margin-top:8px;font-weight:800;">– ${esc(inviter)}</div></div>
</td></tr>
<tr><td style="padding:18px 28px 4px;">${rsvp}<div style="font:500 12px ${F};color:${MUTE};text-align:center;margin-top:8px;">One tap. No account or password needed.</div></td></tr>
${going.length ? `<tr><td style="padding:14px 28px 0;font:600 14px/1.4 ${F};color:${INK};"><div style="background:#F4F6F9;border-radius:12px;padding:11px 14px;">${esc(going.map((m) => first(m.name)).join(", "))} ${going.length === 1 ? "is" : "are"} in so far</div></td></tr>` : ""}
<tr><td style="padding:24px 28px 0;">${lab("Proposed itinerary")}${days || ""}${stayHtml}<div style="padding-top:8px;font:500 12.5px/1.4 ${F};color:${MUTE};">Plans can change. The app always has the latest tee times.</div></td></tr>
<tr><td style="padding:24px 28px 0;">${lab("Tell the group about you")}
<p style="margin:-2px 0 12px;font:400 14.5px/1.5 ${F};color:${SUB};">Takes a minute. Your handicap sets your strokes on the scorecard, your shirt size goes on the trip swag order, and your flight helps the group plan rides from the airport. Coming for the fun but not golfing? There's a box for that.</p>
<a href="${link()}" style="text-decoration:none;display:block;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F4F6F9;border-radius:12px;">
<tr><td style="padding:14px 14px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td width="50%" style="padding:0 5px 12px 0;vertical-align:top;">${field("Mobile phone", "(555) 555-5555")}</td><td width="50%" style="padding:0 0 12px 5px;vertical-align:top;">${field("Email", "you@email.com")}</td></tr>
<tr><td width="50%" style="padding:0 5px 12px 0;vertical-align:top;">${field("Handicap", "e.g. 12.4")}</td><td width="50%" style="padding:0 0 12px 5px;vertical-align:top;"><div style="font:700 11px ${F};color:#5B6675;letter-spacing:.06em;text-transform:uppercase;padding-bottom:4px;">Shirt size</div><div style="font:700 12.5px ${F};line-height:30px;">${chips}</div></td></tr>
<tr><td colspan="2" style="padding:0 0 12px;vertical-align:top;">${field("Your flight (optional)", "e.g. DL 1234 · lands 2:05 PM")}</td></tr>
</table></td></tr>
<tr><td style="padding:2px 14px 14px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="background:${INK};border-radius:10px;padding:13px 16px;font:800 15px ${F};color:#FFFFFF;">Add my details</td></tr></table></td></tr>
</table></a>
<div style="padding-top:8px;font:500 12.5px/1.4 ${F};color:${MUTE};">Your phone and email are only shared with people on this trip.<br>No flights booked yet? No problem. Add them later in the app under <b>Members → Add my flight</b>.</div></td></tr>
<tr><td style="padding:24px 28px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${INK};border-radius:14px;">
<tr><td style="padding:18px 18px 4px;"><div style="font:800 18px ${F};color:#FFFFFF;">Get the app. Stay in the loop.</div><div style="padding-top:6px;font:500 14px/1.5 ${F};color:#C9D2DC;">Tee times, group chat, photos, the live scorecard, side bets and the leaderboard, all on your phone for the rest of the trip.</div></td></tr>
<tr><td style="padding:14px 18px 4px;">${btn(esc(`${APP}/?trip=${encodeURIComponent(tripId)}&${linkParam}`), "Open GolfTripOS on my phone", "#FFFFFF", INK, "", "13px 0")}</td></tr>
<tr><td style="padding:12px 18px 18px;font:500 13px/1.6 ${F};color:#C9D2DC;"><div style="font-weight:800;color:#FFFFFF;padding-bottom:4px;">Put it on your home screen (1 minute):</div><b style="color:#FFFFFF;">iPhone</b><br>1. Tap the button above. If it opens inside Gmail, tap <b style="color:#FFFFFF;">⋯</b> or the compass and choose <b style="color:#FFFFFF;">Open in Safari</b>.<br>2. Tap <b style="color:#FFFFFF;">Share</b> (the square with an arrow) at the bottom.<br>3. Tap <b style="color:#FFFFFF;">Add to Home Screen</b>, then <b style="color:#FFFFFF;">Add</b>.<div style="height:8px;line-height:8px;">&nbsp;</div><b style="color:#FFFFFF;">Android</b><br>1. Tap the button above and open it in <b style="color:#FFFFFF;">Chrome</b>.<br>2. Tap the <b style="color:#FFFFFF;">⋮</b> menu, then <b style="color:#FFFFFF;">Add to Home screen</b> or <b style="color:#FFFFFF;">Install app</b>.<div style="height:8px;line-height:8px;">&nbsp;</div>The app will also walk you through it when you open the link.</td></tr>
</table></td></tr>
<tr><td style="padding:22px 28px 26px;">${rsvp}</td></tr>
<tr><td style="background:#F4F6F9;border-top:1px solid ${LINE};padding:18px 28px;font:500 12px/1.6 ${F};color:${MUTE};">You got this because ${esc(inviter)} invited you to ${esc(trip.name)} on <b style="color:#5B6675;">GolfTripOS</b>. Reply to this email to reach ${esc(first(inviter))}.<br>Not interested? You can ignore this email; you won't be added unless you join.</td></tr>
</table></td></tr></table></body></html>`;

  const text = `${hello}\n\n${note || `I'm putting together a golf trip to ${placeName(dest.split(",")[0])} and want you in the group.`}\n– ${inviter}\n\n${trip.name}\n${dest} · ${dates}\n\nSay you're in and add your details (handicap, shirt size, and your flight when you have it): ${base}\nCan't go: ${base}&rsvp=no\n\nGet the app: ${APP}/?trip=${tripId}&${linkParam}\nThen add it to your home screen: on iPhone open it in Safari, tap Share, then Add to Home Screen. On Android open it in Chrome, tap the ⋮ menu, then Add to Home screen.`;
  return { subject, html, text };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body: any;
  try { body = await req.json(); } catch { return json({ error: "Bad request" }, 400); }
  const tripId = String(body.tripId || "").slice(0, 64);
  const toEmail = String(body.toEmail || "").trim().toLowerCase().slice(0, 200);
  const toName = String(body.toName || "").trim().slice(0, 80);
  const inviterName = String(body.inviterName || "").trim().slice(0, 80);
  const note = String(body.note || "").trim().slice(0, 600);
  const inviteCode = String(body.inviteCode || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
  if (!/^[A-Za-z0-9_-]+$/.test(tripId)) return json({ error: "Missing trip." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(toEmail)) return json({ error: "That email address doesn't look right." }, 400);

  // Accept the secret name in any capitalization (RESEND_API_KEY, Resend_API_key, ...).
  const env = Deno.env.toObject();
  const keyName = Object.keys(env).find((k) => k.toUpperCase().replace(/[^A-Z]/g, "") === "RESENDAPIKEY");
  const key = keyName ? env[keyName].trim() : "";
  if (!key) return json({ error: "Email sending isn't set up yet (RESEND_API_KEY secret missing)." }, 503);
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // Only a signed-in member of this trip can send its invites.
  const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: who } = jwt ? await sb.auth.getUser(jwt) : { data: null };
  const userId = who?.user?.id;
  if (!userId) return json({ error: "Please reopen the app and try again." }, 401);
  const { data: member } = await sb.from("trip_members").select("user_id").eq("trip_id", tripId).eq("user_id", userId).maybeSingle();
  if (!member) return json({ error: "Only people on this trip can send its invites." }, 403);
  const { count: userCount } = await sb.from("invite_log").select("id", { count: "exact", head: true }).eq("sent_by", userId).gte("sent_at", new Date(Date.now() - 86400000).toISOString());
  if ((userCount ?? 0) >= 30) return json({ error: "You've hit today's invite limit (30). Try again tomorrow." }, 429);

  const { data: doc } = await sb.from("docs").select("data").eq("path", `trips/${tripId}`).maybeSingle();
  if (!doc) return json({ error: "Trip not found." }, 404);
  const trip = doc.data || {};
  const { data: secret } = await sb.from("trip_secrets").select("join_token").eq("trip_id", tripId).maybeSingle();
  if (!secret?.join_token) return json({ error: "This trip's invite code is missing." }, 500);

  const since = new Date(Date.now() - 86400000).toISOString();
  const { count: tripCount } = await sb.from("invite_log").select("id", { count: "exact", head: true }).eq("trip_id", tripId).gte("sent_at", since);
  if ((tripCount ?? 0) >= 25) return json({ error: "This trip has hit today's invite limit (25). Try again tomorrow." }, 429);
  const { count: addrCount } = await sb.from("invite_log").select("id", { count: "exact", head: true }).eq("trip_id", tripId).eq("to_email", toEmail).gte("sent_at", since);
  if ((addrCount ?? 0) >= 3) return json({ error: "That person was already invited a few times today." }, 429);

  const organizer = ((trip.members || []) as any[]).find((m) => m.role === "organizer");
  const inviter = inviterName || organizer?.name || "A friend";
  const cov = await coverUrl(sb, tripId, trip);
  // Use the player's own link when the app sent a code for this trip.
  let linkParam = `k=${encodeURIComponent(secret.join_token)}`;
  if (inviteCode) {
    const { data: inv } = await sb.from("member_invites").select("code").eq("trip_id", tripId).eq("code", inviteCode).maybeSingle();
    if (inv?.code) linkParam = `i=${encodeURIComponent(inv.code)}`;
  }
  const { subject, html, text } = buildEmail(trip, tripId, toName, inviter, note.replace(/https?:\/\/\S+/gi, "").slice(0, 300), linkParam, cov);
  const replyTo = organizer?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(organizer.email) ? organizer.email : undefined;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: Deno.env.get("INVITE_FROM") || "GolfTripOS <invites@golftripos.com>",
      to: [toEmail], subject, html, text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  const out = await res.json().catch(() => ({}));
  await sb.from("invite_log").insert({ trip_id: tripId, sent_by: userId, to_email: toEmail, ok: res.ok, resend_id: out?.id ?? null, error: res.ok ? null : String(out?.message || res.status).slice(0, 300) });
  if (!res.ok) {
    const msg = String(out?.message || "");
    const testMode = /testing emails|own email|verify a domain/i.test(msg);
    return json({ error: testMode ? "Test mode: until a domain is verified in Resend, invites can only go to your own Resend email address." : `Email didn't send: ${msg || res.status}` }, 502);
  }
  return json({ ok: true, id: out.id });
});
