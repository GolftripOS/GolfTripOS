-- Analytics event log for GolfTripOS (W10). Private schema: not exposed to the API.
create schema if not exists analytics;
revoke all on schema analytics from public, anon, authenticated;

create table if not exists analytics.events (
  id bigint generated always as identity primary key,
  trip_id text,
  user_id text,
  event text not null,
  detail jsonb not null default '{}'::jsonb,
  at timestamptz not null default now()
);
create index if not exists events_event_at_idx on analytics.events (event, at);
create index if not exists events_trip_at_idx on analytics.events (trip_id, at);
alter table analytics.events enable row level security;
revoke all on analytics.events from public, anon, authenticated;

create or replace function analytics.arr(j jsonb) returns jsonb
language sql immutable as $$ select case when jsonb_typeof(j) = 'array' then j else '[]'::jsonb end $$;

create or replace function analytics.is_course(it jsonb) returns boolean
language sql immutable as $$
  select coalesce(it->>'category','') = 'course'
      or (coalesce(it->>'category','') = '' and coalesce(it->>'title','') ~* '\m(golf|links|country club|course)\M'
          and coalesce(it->>'title','') !~* '\m(dinner|lunch|breakfast|bar|grill|airbnb|hotel|rentals?)\M')
$$;

-- "Plan complete": dates set, at least one course on the itinerary, every day explicitly
-- marked as a golf day (noGolf = false) has a course, and 4+ people going.
create or replace function analytics.plan_complete(d jsonb) returns boolean
language sql immutable as $$
  select coalesce(d->>'startDate','') <> ''
    and exists (select 1 from jsonb_array_elements(analytics.arr(d->'itinerary')) day,
                     jsonb_array_elements(analytics.arr(day->'items')) it where analytics.is_course(it))
    and not exists (select 1 from jsonb_array_elements(analytics.arr(d->'itinerary')) day
                    where day->>'noGolf' = 'false'
                      and not exists (select 1 from jsonb_array_elements(analytics.arr(day->'items')) it where analytics.is_course(it)))
    and (select count(*) from jsonb_array_elements(analytics.arr(d->'members')) m
         where coalesce(m->>'rsvp','going') = 'going') >= 4
$$;

create or replace function analytics.on_docs_change() returns trigger
language plpgsql security definer set search_path = public, analytics as $$
declare
  tid text;
  who text;
  o jsonb;
  n jsonb;
begin
  begin
    if new.path !~ '^trips/' then return null; end if;
    tid := split_part(new.path, '/', 2);
    who := auth.uid()::text;

    if tg_op = 'INSERT' then
      if new.path ~ '^trips/[^/]+$' then
        insert into analytics.events(trip_id, user_id, event, detail)
        values (tid, who, 'trip_created', jsonb_build_object('name', new.data->>'name', 'destination', new.data->>'destination'));
      elsif new.path ~ '^trips/[^/]+/messages/' then
        insert into analytics.events(trip_id, user_id, event, detail)
        values (tid, who, 'chat_posted', jsonb_build_object('member', new.data->>'uid'));
      elsif new.path ~ '^trips/[^/]+/photos/' then
        insert into analytics.events(trip_id, user_id, event, detail)
        values (tid, who, 'photo_posted', jsonb_build_object('member', new.data->>'uid'));
      end if;
      return null;
    end if;

    if new.path !~ '^trips/[^/]+$' then return null; end if;
    o := coalesce(old.data, '{}'::jsonb);
    n := coalesce(new.data, '{}'::jsonb);

    if o->'members' is distinct from n->'members' then
      insert into analytics.events(trip_id, user_id, event, detail)
      select tid, who, v.ev,
             jsonb_build_object('member', j.muid, 'name', j.nm->>'name', 'rsvp', j.nm->>'rsvp') || coalesce(v.extra, '{}'::jsonb)
      from (
        select nm.m->>'uid' as muid, nm.m as nm,
               (select om.m from jsonb_array_elements(analytics.arr(o->'members')) om(m) where om.m->>'uid' = nm.m->>'uid' limit 1) as om
        from jsonb_array_elements(analytics.arr(n->'members')) nm(m)
      ) j
      cross join lateral (values
        ('member_added',
          j.om is null and coalesce(j.nm->>'role','member') <> 'organizer',
          jsonb_build_object('placeholder', coalesce(j.muid,'') like 'guest%' and j.nm->>'authUid' is null)),
        ('member_joined',
          coalesce(j.nm->>'role','member') <> 'organizer' and (
            (j.om is null and (coalesce(j.muid,'') !~ '^guest' or j.nm->>'authUid' is not null))
            or (j.om is not null and j.nm->>'authUid' is not null and j.om->>'authUid' is null)),
          null::jsonb),
        ('rsvp_changed',
          j.om is not null and coalesce(j.om->>'rsvp','') is distinct from coalesce(j.nm->>'rsvp',''),
          jsonb_build_object('from', j.om->>'rsvp'))
      ) v(ev, ok, extra)
      where v.ok;
    end if;

    if (coalesce(o->>'startDate','') is distinct from coalesce(n->>'startDate','')
        or coalesce(o->>'endDate','') is distinct from coalesce(n->>'endDate',''))
       and coalesce(n->>'startDate','') <> '' then
      insert into analytics.events(trip_id, user_id, event, detail)
      values (tid, who, 'dates_set', jsonb_build_object('start', n->>'startDate', 'end', n->>'endDate', 'first', coalesce(o->>'startDate','') = ''));
    end if;

    if o->'itinerary' is distinct from n->'itinerary' then
      insert into analytics.events(trip_id, user_id, event, detail)
      select tid, who, 'course_added', jsonb_build_object('day', c.day, 'course', c.title)
      from (
        select day->>'id' as day, it->>'title' as title
        from jsonb_array_elements(analytics.arr(n->'itinerary')) day, jsonb_array_elements(analytics.arr(day->'items')) it
        where analytics.is_course(it)
        except
        select day->>'id', it->>'title'
        from jsonb_array_elements(analytics.arr(o->'itinerary')) day, jsonb_array_elements(analytics.arr(day->'items')) it
        where analytics.is_course(it)
      ) c;
    end if;

    if o->'scores' is distinct from n->'scores'
       and not jsonb_path_exists(o, '$.scores.*.* ? (@.type() == "number")')
       and jsonb_path_exists(n, '$.scores.*.* ? (@.type() == "number")') then
      insert into analytics.events(trip_id, user_id, event, detail) values (tid, who, 'first_score', '{}'::jsonb);
    end if;

    if (o->'members' is distinct from n->'members'
        or o->'itinerary' is distinct from n->'itinerary'
        or coalesce(o->>'startDate','') is distinct from coalesce(n->>'startDate',''))
       and analytics.plan_complete(n) and not analytics.plan_complete(o)
       and not exists (select 1 from analytics.events e where e.trip_id = tid and e.event = 'plan_complete') then
      insert into analytics.events(trip_id, user_id, event, detail) values (tid, who, 'plan_complete', '{}'::jsonb);
    end if;
  exception when others then
    null; -- tracking must never block a save
  end;
  return null;
end;
$$;

create or replace function analytics.on_trip_member_insert() returns trigger
language plpgsql security definer set search_path = public, analytics as $$
begin
  begin
    insert into analytics.events(trip_id, user_id, event, detail, at)
    values (new.trip_id, new.user_id::text, 'account_linked', jsonb_build_object('role', new.role), coalesce(new.joined_at, now()));
  exception when others then null;
  end;
  return null;
end;
$$;

create or replace function analytics.on_invite_sent() returns trigger
language plpgsql security definer set search_path = public, analytics as $$
begin
  begin
    if new.ok then
      insert into analytics.events(trip_id, user_id, event, detail, at)
      values (new.trip_id, new.sent_by::text, 'invite_sent', jsonb_build_object('email', lower(new.to_email), 'invite_id', new.id), coalesce(new.sent_at, now()));
    end if;
  exception when others then null;
  end;
  return null;
end;
$$;

revoke all on all functions in schema analytics from public, anon, authenticated;

drop trigger if exists analytics_docs_events on public.docs;
create trigger analytics_docs_events after insert or update on public.docs
  for each row when (new.path like 'trips/%')
  execute function analytics.on_docs_change();

drop trigger if exists analytics_trip_member_events on public.trip_members;
create trigger analytics_trip_member_events after insert on public.trip_members
  for each row execute function analytics.on_trip_member_insert();

drop trigger if exists analytics_invite_events on public.invite_log;
create trigger analytics_invite_events after insert on public.invite_log
  for each row execute function analytics.on_invite_sent();;
