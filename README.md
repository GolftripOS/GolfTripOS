# The Lanche (formerly GolfTripOS)

A web app for planning and running buddies' golf trips: itinerary, tee times, where to stay, scores, side games, photos and chat.
Founders: Justin Morrison (product and tech) and Chris Janson (content and business). Launch target: Feb 1, 2027.

**This repo is the master copy of the app's code.** Snapshot taken Dec 17, 2026 from what was live in production
(Vercel deployment `dpl_67pvCTWuUgxxbutZJABoVTpx2SYq`). Every file in `public/` was checked byte-for-byte against that deployment.
The October 2026 prototype that used to live here is still in this repo's history (commit `a449d11`).

## Where everything lives

| What | Where |
|---|---|
| App code (this repo) | GitHub `GolftripOS/GolfTripOS` |
| Hosting | Vercel project `golftripos` (team `golf-trip-os`), golftripos.com |
| Data: trips, scores, chat, photos, members | Supabase project `vcgnccelyzxwvljbxhbh` (Postgres, row-level security on every table) |
| Main app bundle and images | Supabase Storage, public buckets `app` and `brand` (copies in `supabase-storage/`) |
| Scheduled jobs (recaps, reminders) | Supabase Edge Functions, triggered by `pg_cron` |
| Business docs, tasks, decisions | Notion |

## Layout

```
public/              What Vercel serves (copied exactly from production)
  index.html         Entry page. Loads supabase-js, the adapter and app CSS from Supabase Storage, then the loader chain
  app-loader.*.js    Loader chain. Each file patches the next; index.html points at the newest (40b491030e)
  api/manifest.js    Serverless function: personal home-screen manifest (?i= invite link)
  sw.js              Service worker: push notifications
  vercel.json        Headers (no-cache on / and sw.js)
  manifest.webmanifest, robots.txt, sitemap.xml
  guides/            SEO guide pages (not yet copied in; see below)
supabase-storage/    Copies of the live files in Supabase Storage
  app/app.2490afb96d.js      Main app bundle (base code; the loaders patch it at runtime)
  app/app.2490afb96d.css     App styles
  app/adapter.2490afb96d.js  Data layer: Supabase auth, docs read/write (doc_set / doc_update RPCs), realtime
  app/icons, app/photos, app/course-holes.c1.json
  brand/             The Lanche icons and cover image
```

### How a page loads
`index.html` → supabase-js (CDN) → `adapter.2490afb96d.js` → `app-loader.40b491030e.js` (safe-links guard, auto-update,
"no golf" fix) → `app-loader.72db0fbf81.js` → … → `app.2490afb96d.js`. File names carry a content hash, so a new version
means a new file name; the loader checks for a newer `index.html` when the app comes back on screen and reloads itself.

## Rules for changing the app

1. **Never edit production directly.** Make the change here, deploy a preview, test it, then promote.
2. **Check no trip is mid-round** before a production deploy, and keep the rollback ready (redeploy the previous production deployment in Vercel).
3. **Database changes** go through Supabase migrations; destructive SQL needs Justin's OK. RLS stays on for every table.
4. **No real friends' data in tests or demos.** Use throwaway test trips and clean them up.
5. **Freeze:** no app or premium changes until after the Scottsdale Holiday trip (Dec 25–30, 2026).

## Database protections (Security tasks)
- Row-level security on all tables; trips readable only by their members.
- Size caps per record type and per-user write rate limits (Security 5, Dec 16, 2026).
- Cron-triggered functions require a secret header stored in Vault (Security 7).
- Stored links are only clickable if they are http(s), tel, sms or mailto (Security 4, in `app-loader.40b491030e.js`).

## Not in this repo yet
- `public/guides/` (7 Myrtle Beach guide pages) – live on golftripos.com/guides/, to be copied in.
- Supabase Edge Function source (10 functions) and the database schema as migrations.
- Vercel is not yet connected to this repo; deploys still go straight to Vercel. Connect after Dec 30, 2026.
