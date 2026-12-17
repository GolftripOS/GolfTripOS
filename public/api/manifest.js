// /api/manifest?trip=<id>&i=<code>
// The home-screen manifest for a player opened from their personal invite
// link. Its start_url carries that link, so the icon a phone saves opens the
// app already signed in as that player (iPhone keeps Home Screen apps signed
// in separately from the browser).
const ICON = "https://vcgnccelyzxwvljbxhbh.supabase.co/storage/v1/object/public/brand/";
module.exports = (req, res) => {
  const q = req.query || {};
  const i = String(q.i || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
  const trip = String(q.trip || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  let start = "/";
  if (i.length >= 6) start = "/?" + (trip ? "trip=" + trip + "&" : "") + "i=" + i;
  res.setHeader("Content-Type", "application/manifest+json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  res.end(JSON.stringify({
    name: "GolfTripOS",
    short_name: "GolfTripOS",
    id: start,
    start_url: start,
    scope: "/",
    display: "standalone",
    background_color: "#F1F3F6",
    theme_color: "#1F2933",
    icons: [
      { src: ICON + "lanche-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: ICON + "lanche-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }
    ]
  }));
};
