create table if not exists public.invite_log (
  id bigserial primary key,
  trip_id text not null,
  to_email text not null,
  sent_at timestamptz not null default now(),
  ok boolean not null default false,
  resend_id text,
  error text
);
create index if not exists invite_log_trip_sent on public.invite_log (trip_id, sent_at desc);
alter table public.invite_log enable row level security;
-- no policies: only the send-invite Edge Function (service role) reads/writes this table;
