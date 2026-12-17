-- Security 5: per-type size caps and write rate limits.
-- Rollback: drop the two triggers, drop schema private cascade, restore
--   docs_size_limit CHECK (octet_length(data::text) <= 1000000) and the old feedback_size_limit.

-- 1) Size caps per kind of record (the app itself compresses full photos to ~240 KB, thumbnails to ~40 KB,
--    and assumes 256 KB per record).
alter table public.docs drop constraint docs_size_limit;
alter table public.docs add constraint docs_size_limit check (
  octet_length(data::text) <= case
    when path ~ '^trips/[^/]+/(photoFull|media)/' then 307200   -- 300 KB full photos / media
    when path ~ '^trips/[^/]+/photos/'            then 65536    -- 64 KB photo cards (thumbnail)
    when path ~ '^trips/[^/]+/messages/'          then 16384    -- 16 KB chat messages
    else 262144                                                  -- 256 KB trips and everything else
  end);

alter table public.feedback drop constraint feedback_size_limit;
alter table public.feedback add constraint feedback_size_limit check (
  char_length(coalesce(message, '')) <= 4000 and char_length(coalesce(name, '')) <= 120
  and char_length(coalesce(page, '')) <= 200 and char_length(coalesce(user_agent, '')) <= 400);

-- 2) Rate limits. Counters live in a schema the API cannot reach.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table private.write_quota (
  uid uuid not null,
  hour timestamptz not null,
  inserts int not null default 0,
  new_trips int not null default 0,
  bytes bigint not null default 0,
  primary key (uid, hour)
);
alter table private.write_quota enable row level security;
revoke all on private.write_quota from public, anon, authenticated;

create or replace function private.docs_write_quota() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  u uuid := auth.uid();
  h timestamptz := date_trunc('hour', now());
  hour_inserts int;
  day_trips int;
  day_bytes bigint;
  is_trip boolean := new.path ~ '^trips/[A-Za-z0-9_-]+$';
begin
  -- Server jobs (service role, cron) have no user and are not limited.
  if u is null then return new; end if;
  -- doc_set upserts: saving a record that already exists is not a new item.
  if exists (select 1 from public.docs d where d.path = new.path) then return new; end if;

  insert into private.write_quota as q (uid, hour, inserts, new_trips, bytes)
  values (u, h, 1, case when is_trip then 1 else 0 end, octet_length(new.data::text))
  on conflict (uid, hour) do update
    set inserts = q.inserts + 1, new_trips = q.new_trips + excluded.new_trips, bytes = q.bytes + excluded.bytes
  returning q.inserts into hour_inserts;

  select coalesce(sum(new_trips), 0), coalesce(sum(bytes), 0) into day_trips, day_bytes
  from private.write_quota where uid = u and hour > now() - interval '24 hours';

  if hour_inserts > 400 then
    raise exception 'rate_limited: too many new items in the last hour' using errcode = 'P0001';
  end if;
  if day_trips > 10 then
    raise exception 'rate_limited: too many new trips today' using errcode = 'P0001';
  end if;
  if day_bytes > 157286400 then
    raise exception 'rate_limited: too much new data today' using errcode = 'P0001';
  end if;

  if random() < 0.01 then
    delete from private.write_quota where hour < now() - interval '2 days';
  end if;
  return new;
end $$;
revoke all on function private.docs_write_quota() from public, anon, authenticated;

create trigger docs_write_quota before insert on public.docs
  for each row execute function private.docs_write_quota();

create or replace function private.feedback_rate_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- Feedback can be sent without signing in, so the limit is for everyone together.
  if (select count(*) from public.feedback f where f.created_at > now() - interval '1 hour') >= 20 then
    raise exception 'rate_limited: too much feedback right now, try again later' using errcode = 'P0001';
  end if;
  if (select count(*) from public.feedback f where f.created_at > now() - interval '24 hours') >= 100 then
    raise exception 'rate_limited: too much feedback today' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function private.feedback_rate_limit() from public, anon, authenticated;

create trigger feedback_rate_limit before insert on public.feedback
  for each row execute function private.feedback_rate_limit();;
