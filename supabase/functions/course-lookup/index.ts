// course-lookup: course search + scorecards for GolfTripOS single rounds.
// Source: OpenGolfAPI (free, ODbL). Every course card we load is kept in
// public.course_cache so a course that worked once keeps working if the
// upstream service is slow or down.
//   GET ?q=<name>[&state=NC]  -> {courses:[{id,name,city,state,par,yards}], source}
//   GET ?id=<courseId>        -> {course:{id,name,city,state,par,holes:[{n,par,si}],tees:[{name,rating,slope,total,yards[]}]}, source}
const ROOT = "https://api.opengolfapi.org/api/v1";
const ATTR = "© OpenStreetMap contributors (ODbL 1.0) via OpenGolfAPI";
const CORS = {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "GET, OPTIONS"};
const SB_URL = Deno.env.get("SUPABASE_URL") || "";
const SB_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {status, headers: {...CORS, "Content-Type": "application/json", ...extra}});

async function upstream(path: string, ms = 12000) {
  const r = await fetch(ROOT + path, {headers: {Accept: "application/json", "User-Agent": "golftripos/1.0"}, signal: AbortSignal.timeout(ms)});
  if (!r.ok) throw new Error("upstream " + r.status);
  return await r.json();
}
async function db(path: string, init: RequestInit = {}) {
  if (!SB_URL || !SB_KEY) return null;
  const r = await fetch(SB_URL + "/rest/v1/" + path, {...init, headers: {apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, "Content-Type": "application/json", ...(init.headers || {})}});
  if (!r.ok) return null;
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
const num = (...v: unknown[]) => { for (const x of v) { const n = typeof x === "string" ? parseFloat(x) : x; if (typeof n === "number" && isFinite(n)) return n; } return null; };
const str = (...v: unknown[]) => { for (const x of v) if (typeof x === "string" && x.trim()) return x.trim(); return ""; };

// deno-lint-ignore no-explicit-any
function normCourse(d: any, teesExtra: any) {
  const c = d && (d.course || d);
  // deno-lint-ignore no-explicit-any
  const holesIn: any[] = Array.isArray(c.holes) ? c.holes : (Array.isArray(c.scorecard) ? c.scorecard : (c.scorecard && Array.isArray(c.scorecard.holes) ? c.scorecard.holes : []));
  const holes = holesIn.map((h, i) => ({
    n: num(h.hole, h.number, h.hole_number, h.n) ?? i + 1,
    par: num(h.par),
    si: num(h.handicap, h.stroke_index, h.hcp, h.si, h.handicap_index),
  })).filter((h) => h.n >= 1 && h.n <= 18).sort((a, b) => a.n - b.n);
  // deno-lint-ignore no-explicit-any
  let teesIn: any[] = Array.isArray(c.tees) ? c.tees : [];
  if (!teesIn.length && teesExtra) teesIn = Array.isArray(teesExtra) ? teesExtra : (teesExtra.tees || []);
  const tees = teesIn.map((t) => {
    // deno-lint-ignore no-explicit-any
    let yards: (number | null)[] = [];
    if (Array.isArray(t.holes)) yards = t.holes.map((h: any) => num(h.yards, h.yardage, h.length, h));
    else if (Array.isArray(t.yardages)) yards = t.yardages.map((y: any) => num(y && typeof y === "object" ? (y.yards ?? y.yardage) : y));
    const name = str(t.name, t.tee_name, t.color, t.tee);
    // Per-hole yardages can also live on the holes keyed by tee name.
    if (!yards.length && name) yards = holesIn.map((h) => num(h.yardages && h.yardages[name], h.yards && typeof h.yards === "object" ? h.yards[name] : null));
    return {
      name: name || "Tee",
      rating: num(t.course_rating, t.rating, t.courseRating),
      slope: num(t.slope, t.slope_rating, t.slopeRating),
      total: num(t.total_yardage, t.total_yards, t.yardage, t.yards),
      yards: yards.some((y) => y) ? yards.slice(0, 18) : [],
    };
  }).filter((t) => t.name);
  const par = num(c.par_total, c.par) ?? (holes.length && holes.every((h) => h.par) ? holes.reduce((s, h) => s + (h.par || 0), 0) : null);
  return {id: String(c.id), name: str(c.course_name, c.name), city: str(c.city), state: str(c.state), par, holes, tees};
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", {headers: CORS});
  if (req.method !== "GET") return json({error: "GET only"}, 405);
  const u = new URL(req.url);
  const id = (u.searchParams.get("id") || "").trim();
  const q = (u.searchParams.get("q") || "").trim().slice(0, 60);
  const state = (u.searchParams.get("state") || "").trim().toUpperCase();

  if (id) {
    if (!/^[A-Za-z0-9_\-:.]{1,80}$/.test(id)) return json({error: "bad id"}, 400);
    try {
      const [d, t] = await Promise.all([upstream("/courses/" + encodeURIComponent(id)), upstream("/courses/" + encodeURIComponent(id) + "/tees").catch(() => null)]);
      const course = normCourse(d, t);
      if (u.searchParams.get("debug") === "1") return json({course, raw: d, rawTees: t});
      if (course.holes.length >= 9 && course.holes.some((h) => h.par)) {
        await db("course_cache", {method: "POST", headers: {Prefer: "resolution=merge-duplicates"}, body: JSON.stringify({id: course.id, name: course.name, city: course.city, state: course.state, data: course, fetched_at: new Date().toISOString()})});
      }
      return json({course, source: "live", attribution: ATTR}, 200, {"Cache-Control": "public, max-age=86400"});
    } catch (_e) {
      const rows = await db("course_cache?select=data&id=eq." + encodeURIComponent(id));
      if (rows && rows[0]) return json({course: rows[0].data, source: "cache", attribution: ATTR});
      return json({error: "Course data is unavailable right now."}, 503);
    }
  }

  if (q.length < 3) return json({error: "Type at least 3 letters."}, 400);
  if (state && !/^[A-Z]{2}$/.test(state)) return json({error: "bad state"}, 400);
  const qs = new URLSearchParams({q, limit: "12"}); if (state) qs.set("state", state);
  let live: unknown[] | null = null;
  try {
    const d = await upstream("/courses/search?" + qs, 10000);
    // deno-lint-ignore no-explicit-any
    live = (d.courses || []).map((c: any) => ({id: String(c.id), name: str(c.course_name, c.name), city: str(c.city), state: str(c.state), par: num(c.par_total, c.par), yards: num(c.total_yardage)}));
  } catch (_e) { live = null; }
  const like = "*" + q.replace(/[*,()%]/g, " ") + "*";
  const cached = await db("course_cache?select=id,name,city,state,data->par&limit=12&name=ilike." + encodeURIComponent(like) + (state ? "&state=eq." + state : "")) || [];
  // deno-lint-ignore no-explicit-any
  const seen = new Set<string>(); const out: any[] = [];
  // deno-lint-ignore no-explicit-any
  for (const c of [...(cached as any[]).map((c) => ({...c, cached: true})), ...(live || [])] as any[]) { if (!seen.has(c.id)) { seen.add(c.id); out.push(c); } }
  if (live === null && !out.length) return json({error: "Course search is unavailable right now.", courses: []}, 503);
  return json({courses: out.slice(0, 15), source: live === null ? "cache" : "live", attribution: ATTR});
});
