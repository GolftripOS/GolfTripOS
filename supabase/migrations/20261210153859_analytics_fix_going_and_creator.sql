-- A member only counts as "going" once they've actually joined (signed-in record) and said they're in.
create or replace function analytics.confirmed(m jsonb) returns boolean
language sql immutable as $$
  select coalesce(m->>'rsvp','going') = 'going'
     and (m->>'authUid' is not null or coalesce(m->>'uid','') !~ '^(guest|u_)')
$$;

create or replace function analytics.plan_complete(d jsonb) returns boolean
language sql immutable as $$
  select coalesce(d->>'startDate','') <> ''
    and exists (select 1 from jsonb_array_elements(analytics.arr(d->'itinerary')) day,
                     jsonb_array_elements(analytics.arr(day->'items')) it where analytics.is_course(it))
    and not exists (select 1 from jsonb_array_elements(analytics.arr(d->'itinerary')) day
                    where day->>'noGolf' = 'false'
                      and not exists (select 1 from jsonb_array_elements(analytics.arr(day->'items')) it where analytics.is_course(it)))
    and (select count(*) from jsonb_array_elements(analytics.arr(d->'members')) m where analytics.confirmed(m)) >= 4
$$;
revoke all on function analytics.confirmed(jsonb) from public, anon, authenticated;

-- The trip creator isn't a "join": drop backfilled joins within a minute of the trip being created.
delete from analytics.events j
using analytics.events c
where j.event = 'member_joined' and coalesce((j.detail->>'backfill')::boolean, false)
  and c.event = 'trip_created' and c.trip_id = j.trip_id
  and j.at <= c.at + interval '1 minute';

-- Redo backfilled "plan complete" with the stricter going count.
delete from analytics.events where event = 'plan_complete' and coalesce((detail->>'backfill')::boolean, false);
insert into analytics.events(trip_id, user_id, event, detail, at)
select split_part(d.path,'/',2), null, 'plan_complete', jsonb_build_object('backfill', true, 'time_unknown', true), now()
from public.docs d where d.path ~ '^trips/[^/]+$' and d.path !~ '^trips/zz' and analytics.plan_complete(d.data);

-- Funnel: show confirmed-going counts.
create or replace view analytics.trip_funnel as
with t as (
  select split_part(d.path,'/',2) trip_id, d.data->>'name' name, d.data->>'destination' destination,
         d.data->>'startDate' start_date,
         (select count(*) from jsonb_array_elements(analytics.arr(d.data->'members')) m where analytics.confirmed(m)) going_now
  from public.docs d where d.path ~ '^trips/[^/]+$' and d.path !~ '^trips/zz'
), e as (
  select trip_id,
    min(at) filter (where event = 'trip_created') created_at,
    min(at) filter (where event in ('invite_sent','member_joined')) planning_start,
    min(at) filter (where event = 'plan_complete') plan_complete_at,
    bool_or(event = 'plan_complete' and coalesce((detail->>'time_unknown')::boolean, false)) plan_time_unknown,
    count(*) filter (where event = 'invite_sent') invites_sent,
    count(*) filter (where event = 'member_joined') members_joined,
    count(*) filter (where event = 'chat_posted') chats,
    count(*) filter (where event = 'photo_posted') photos,
    bool_or(event = 'first_score') has_scores
  from analytics.events group by trip_id
)
select t.trip_id, t.name, t.destination, t.start_date, t.going_now,
  e.created_at, e.planning_start, e.plan_complete_at,
  coalesce(e.plan_time_unknown, false) plan_time_unknown,
  e.invites_sent, e.members_joined, e.chats, e.photos, coalesce(e.has_scores, false) has_scores,
  round(extract(epoch from (e.planning_start - e.created_at)) / 86400.0, 1) days_created_to_start,
  case when not coalesce(e.plan_time_unknown, false) and e.plan_complete_at >= e.planning_start
       then round(extract(epoch from (e.plan_complete_at - e.planning_start)) / 86400.0, 1) end days_to_plan,
  case when e.plan_complete_at is not null then 'planned'
       when e.planning_start is not null then 'planning'
       else 'not started' end stage
from t left join e using (trip_id);

-- Invites: accepted only once the invitee has actually joined and said they're in.
create or replace view analytics.invite_acceptance as
select i.trip_id, i.id event_id, i.at sent_at, i.detail->>'email' email,
  m.m->>'uid' member_uid, m.m->>'rsvp' rsvp_now,
  coalesce(analytics.confirmed(m.m), false) accepted,
  case when coalesce(analytics.confirmed(m.m), false) then coalesce(
    (select min(e.at) from analytics.events e
      where e.trip_id = i.trip_id and e.at >= i.at
        and e.detail->>'member' = m.m->>'uid'
        and ((e.event = 'rsvp_changed' and e.detail->>'rsvp' = 'going') or (e.event = 'member_joined' and coalesce(e.detail->>'rsvp','going') = 'going'))),
    (select min(tm.joined_at) from public.trip_members tm
      where tm.trip_id = i.trip_id and tm.user_id::text = m.m->>'authUid' and tm.joined_at >= i.at)) end accepted_at
from analytics.events i
left join public.docs d on d.path = 'trips/' || i.trip_id
left join lateral (
  select mm as m from jsonb_array_elements(analytics.arr(d.data->'members')) mm
  where lower(coalesce(mm->>'email','')) = i.detail->>'email' limit 1
) m on true
where i.event = 'invite_sent';

revoke all on all tables in schema analytics from public, anon, authenticated;;
