// trip-cover: publishes a trip's uploaded cover photo to public storage as a
// 1200x600 banner so emails can show it. Requires the trip's invite code (k),
// which only people on the trip or invited to it have. Same naming as
// send-invite, so a photo is only stored once.
// POST {tripId, k} -> {url} (or {url:null} when the trip has no uploaded cover)
import { createClient } from "jsr:@supabase/supabase-js@2";
import { Image } from "https://deno.land/x/imagescript@1.3.0/mod.ts";
const ASSETS = "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/app";
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });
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
Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const body: any = await req.json().catch(() => ({}));
  const tripId = String(body.tripId || ""), k = String(body.k || "");
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(tripId) || !/^[a-f0-9]{8,64}$/.test(k)) return json({ error: "Bad request" }, 400);
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: sec } = await sb.from("trip_secrets").select("join_token").eq("trip_id", tripId).maybeSingle();
  if (!sec || sec.join_token !== k) return json({ error: "Not allowed" }, 403);
  const { data: trip } = await sb.from("docs").select("data").eq("path", `trips/${tripId}`).maybeSingle();
  return json({ url: await coverUrl(sb, tripId, trip?.data || {}) });
});
