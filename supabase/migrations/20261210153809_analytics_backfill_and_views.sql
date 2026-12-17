-- Backfill from existing data (marked backfill = true). Test trips (trips/zz...) are skipped.
insert into analytics.events(trip_id, user_id, event, detail, at)
select split_part(d.path,'/',2), null, 'trip_created',
       jsonb_build_object('name', d.data->>'name', 'destination', d.data->>'destination', 'backfill', true), d.created_at
from public.docs d where d.path ~ '^trips/[^/]+$' and d.path !~ '^trips/zz';

insert into analytics.events(trip_id, user_id, event, detail, at)
select x.tid, x.auth_uid, 'member_joined',
       jsonb_build_object('member', x.muid, 'name', x.name, 'rsvp', x.rsvp, 'backfill', true), x.joined
from (
  select split_part(d.path,'/',2) tid, m->>'uid' muid, m->>'name' name, m->>'rsvp' rsvp,
         coalesce(m->>'authUid', m->>'uid') auth_uid,
         (select min(tm.joined_at) from public.trip_members tm
           where tm.trip_id = split_part(d.path,'/',2) and tm.user_id::text = coalesce(m->>'authUid', m->>'uid')) joined
  from public.docs d, jsonb_array_elements(analytics.arr(d.data->'members')) m
  where d.path ~ '^trips/[^/]+$' and d.path !~ '^trips/zz'
    and coalesce(m->>'role','member') <> 'organizer'
    and (m->>'authUid' is not null or coalesce(m->>'uid','') !~ '^guest')
) x where x.joined is not null;

insert into analytics.events(trip_id, user_id, event, detail, at)
select tm.trip_id, tm.user_id::text, 'account_linked', jsonb_build_object('role', tm.role, 'backfill', true), tm.joined_at
from public.trip_members tm where tm.trip_id !~ '^zz' and tm.joined_at is not null;

insert into analytics.events(trip_id, user_id, event, detail, at)
select i.trip_id, i.sent_by::text, 'invite_sent', jsonb_build_object('email', lower(i.to_email), 'invite_id', i.id, 'backfill', true), i.sent_at
from public.invite_log i where i.ok and i.trip_id !~ '^zz';

insert into analytics.events(trip_id, user_id, event, detail, at)
select split_part(d.path,'/',2), null,
       case when d.path ~ '/messages/' then 'chat_posted' else 'photo_posted' end,
       jsonb_build_object('member', d.data->>'uid', 'backfill', true), d.created_at
from public.docs d where d.path ~ '^trips/[^/]+/(messages|photos)/' and d.path !~ '^trips/zz';

insert into analytics.events(trip_id, user_id, event, detail, at)
select split_part(d.path,'/',2), null, 'first_score', jsonb_build_object('backfill', true, 'time_unknown', true), now()
from public.docs d where d.path ~ '^trips/[^/]+$' and d.path !~ '^trips/zz'
  and jsonb_path_exists(d.data, '$.scores.*.* ? (@.type() == "number")');

insert into analytics.events(trip_id, user_id, event, detail, at)
select split_part(d.path,'/',2), null, 'plan_complete', jsonb_build_object('backfill', true, 'time_unknown', true), now()
from public.docs d where d.path ~ '^trips/[^/]+$' and d.path !~ '^trips/zz' and analytics.plan_complete(d.data);

-- Views (private schema, not exposed to the API)
create or replace view analytics.trip_funnel as
with t as (
  select split_part(d.path,'/',2) trip_id, d.data->>'name' name, d.data->>'destination' destination,
         d.data->>'startDate' start_date,
         (select count(*) from jsonb_array_elements(analytics.arr(d.data->'members')) m where coalesce(m->>'rsvp','going') = 'going') going_now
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

create or replace view analytics.invite_acceptance as
select i.trip_id, i.id event_id, i.at sent_at, i.detail->>'email' email,
  m.m->>'uid' member_uid, m.m->>'rsvp' rsvp_now,
  coalesce(m.m->>'rsvp','') = 'going' accepted,
  case when coalesce(m.m->>'rsvp','') = 'going' then coalesce(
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

create or replace view analytics.weekly as
select w.week,
  (select count(*) from analytics.events e where e.event = 'trip_created' and date_trunc('week', e.at) = w.week) trips_created,
  (select count(*) from analytics.trip_funnel f where date_trunc('week', f.planning_start) = w.week) trips_started_planning,
  (select count(*) from analytics.trip_funnel f where not f.plan_time_unknown and date_trunc('week', f.plan_complete_at) = w.week) trips_planned,
  (select count(*) from analytics.events e where e.event = 'invite_sent' and date_trunc('week', e.at) = w.week) invites_sent,
  (select count(*) from analytics.events e where e.event = 'member_joined' and date_trunc('week', e.at) = w.week) members_joined
from (select distinct date_trunc('week', at) week from analytics.events where trip_id !~ '^zz') w
order by w.week;

create or replace view analytics.summary as
select
  (select count(*) from analytics.trip_funnel) trips_total,
  (select count(*) from analytics.trip_funnel where stage <> 'not started') trips_started_planning,
  (select count(*) from analytics.trip_funnel where stage = 'planned') trips_planned,
  (select round(avg(days_created_to_start), 1) from analytics.trip_funnel where days_created_to_start is not null) avg_days_created_to_start,
  (select round(avg(days_to_plan), 1) from analytics.trip_funnel where days_to_plan is not null) avg_days_to_plan,
  (select count(*) from analytics.invite_acceptance) invites_sent,
  (select count(*) from analytics.invite_acceptance where accepted) invites_accepted,
  (select round(avg(extract(epoch from (accepted_at - sent_at)) / 3600.0)::numeric, 1) from analytics.invite_acceptance where accepted_at is not null) avg_hours_to_accept;

revoke all on all tables in schema analytics from public, anon, authenticated;;
