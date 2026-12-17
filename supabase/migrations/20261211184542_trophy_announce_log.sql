create table if not exists public.trophy_announce (
  trip_id text primary key,
  sent_at timestamptz not null default now(),
  phones int default 0,
  delivered int default 0,
  error text
);
alter table public.trophy_announce enable row level security;
comment on table public.trophy_announce is 'Trophy Case announcement push, one per trip (trip-recap edge function, service role only).';;
