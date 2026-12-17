# Supabase (project `vcgnccelyzxwvljbxhbh`)

Copied from the live project on Dec 17, 2026. Nothing here holds secrets: those live in Supabase
(Vault secret `cron_secret`, and Edge Function secrets such as `RESEND_API_KEY`).

## `functions/`: the 10 Edge Functions, exactly as deployed

| Function | Version | What it does | How it runs |
|---|---|---|---|
| `day-recap` | v5 | The 19th Hole: pushes and emails each trip day's recap, then Sandbagger of the Day | pg_cron, needs `x-cron-secret` |
| `trip-recap` | v4 | Emails the Trip Recap the day after a trip ends; Trophy Case push | pg_cron, needs `x-cron-secret` |
| `round-morning` | v4 | Morning-of-round push: handicaps in, game picked, bet set? | pg_cron, needs `x-cron-secret` |
| `pre-trip` | v4 | "7 days out" and "Tomorrow" heads-ups | pg_cron, needs `x-cron-secret` |
| `swag-reminder` | v3 | Emails the organizer 30 days out if swag isn't ordered | pg_cron, needs `x-cron-secret` |
| `chat-push` | v1 | Push alert for new chat messages | Database trigger `notify_chat_push` |
| `trip-push` | v2 | Push alerts when plans change during a trip; push sign-up | App, with the user's sign-in token |
| `send-invite` | v15 | Emails a trip invite (Resend) | App |
| `trip-cover` | v2 | Publishes a trip's cover photo as an email banner | App, needs the trip's invite code |
| `course-lookup` | v3 | Course search and scorecards (OpenGolfAPI, cached in `course_cache`) | App |

All 10 are deployed with **Verify JWT off**; each function checks its own caller (cron secret, sign-in
token or invite code). To deploy a change: `supabase functions deploy <name> --no-verify-jwt --project-ref vcgnccelyzxwvljbxhbh`.

## `migrations/`
The 20 migrations recorded in the project, in order. Several changes were made directly in SQL and are
not in this list (for example the row-level security rules from Security 1), so for the current state use `schema.sql`.

## `schema.sql`
A snapshot of the live database: tables, constraints, indexes, row-level security and its policies, views,
functions, triggers, storage buckets and the 5 cron jobs. Reference only: do not run it against the live
project. From now on, make every database change as a new file in `migrations/`, then refresh this snapshot.
