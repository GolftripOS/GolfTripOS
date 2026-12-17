create table if not exists public.course_cache (
  id text primary key,
  name text not null,
  city text,
  state text,
  data jsonb not null,
  fetched_at timestamptz not null default now()
);
create index if not exists course_cache_name_idx on public.course_cache (lower(name));
alter table public.course_cache enable row level security;;
