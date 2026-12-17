create table if not exists public.day_recap_state (
  trip_id text not null,
  day_id text not null,
  sig text not null,
  stable_since timestamptz not null default now(),
  sent_at timestamptz,
  phones int default 0,
  delivered int default 0,
  emails int default 0,
  error text,
  primary key (trip_id, day_id)
);
alter table public.day_recap_state enable row level security;
revoke all on public.day_recap_state from anon, authenticated;;
