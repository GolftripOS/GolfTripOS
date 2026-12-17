create table if not exists public.push_config (
  id int primary key default 1 check (id = 1),
  public_key text not null,
  private_key text not null,
  created_at timestamptz not null default now()
);
alter table public.push_config enable row level security;

create table if not exists public.push_subscriptions (
  endpoint text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  p256dh text not null,
  auth text not null,
  user_agent text,
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_user_idx on public.push_subscriptions (user_id);
alter table public.push_subscriptions enable row level security;

create table if not exists public.push_log (
  id bigserial primary key,
  trip_id text not null,
  sent_by uuid,
  lines int not null default 0,
  recipients int not null default 0,
  delivered int not null default 0,
  error text,
  created_at timestamptz not null default now()
);
create index if not exists push_log_trip_idx on public.push_log (trip_id, created_at);
alter table public.push_log enable row level security;;
