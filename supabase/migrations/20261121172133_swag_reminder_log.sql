create table if not exists public.swag_reminder_log (
  id bigint generated always as identity primary key,
  trip_path text not null,
  to_email text,
  days_out int,
  ok boolean not null default false,
  resend_id text,
  error text,
  sent_at timestamptz not null default now()
);
create index if not exists swag_reminder_log_trip_idx on public.swag_reminder_log (trip_path);
alter table public.swag_reminder_log enable row level security;;
