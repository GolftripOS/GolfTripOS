create table if not exists public.recap_email_log (
  id bigserial primary key,
  trip_path text not null,
  to_email text not null,
  ok boolean not null default false,
  resend_id text,
  error text,
  sent_at timestamptz not null default now()
);
create index if not exists recap_email_log_trip_idx on public.recap_email_log (trip_path, to_email);
alter table public.recap_email_log enable row level security;;
