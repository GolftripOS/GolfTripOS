-- The Lanche: database schema snapshot (Supabase project vcgnccelyzxwvljbxhbh)
-- Taken Dec 17, 2026 from the live database: schemas public, private and analytics,
-- plus storage buckets/policies and pg_cron jobs. This is a reference of how the database
-- looks today (several changes were made outside migrations). It holds no data and no secrets:
-- the cron secret lives in Vault and edge function keys in Supabase Edge Function secrets.
-- Do not run this file against the live database.

create table analytics.events (
  id bigint not null,
  trip_id text,
  user_id text,
  event text not null,
  detail jsonb default '{}'::jsonb not null,
  at timestamp with time zone default now() not null,
  constraint events_pkey PRIMARY KEY (id)
);
alter table analytics.events enable row level security;

create table private.write_quota (
  uid uuid not null,
  hour timestamp with time zone not null,
  inserts integer default 0 not null,
  new_trips integer default 0 not null,
  bytes bigint default 0 not null,
  constraint write_quota_pkey PRIMARY KEY (uid, hour)
);
alter table private.write_quota enable row level security;

create table public.chat_push_log (
  path text not null,
  trip_id text not null,
  sent_by text,
  recipients integer,
  delivered integer,
  error text,
  created_at timestamp with time zone default now() not null,
  constraint chat_push_log_pkey PRIMARY KEY (path)
);
alter table public.chat_push_log enable row level security;

create table public.course_cache (
  id text not null,
  name text not null,
  city text,
  state text,
  data jsonb not null,
  fetched_at timestamp with time zone default now() not null,
  constraint course_cache_pkey PRIMARY KEY (id)
);
alter table public.course_cache enable row level security;

create table public.day_recap_state (
  trip_id text not null,
  day_id text not null,
  sig text not null,
  stable_since timestamp with time zone default now() not null,
  sent_at timestamp with time zone,
  phones integer default 0,
  delivered integer default 0,
  emails integer default 0,
  error text,
  sand_sent_at timestamp with time zone,
  sand_delivered integer,
  sand_emails integer,
  constraint day_recap_state_pkey PRIMARY KEY (trip_id, day_id)
);
alter table public.day_recap_state enable row level security;

create table public.device_link_fails (
  id bigint default nextval('device_link_fails_id_seq'::regclass) not null,
  user_id uuid not null,
  at timestamp with time zone default now() not null,
  constraint device_link_fails_pkey PRIMARY KEY (id)
);
alter table public.device_link_fails enable row level security;

create table public.device_links (
  code text not null,
  user_id uuid not null,
  profile jsonb not null,
  created_at timestamp with time zone default now() not null,
  expires_at timestamp with time zone default (now() + '00:10:00'::interval) not null,
  used_at timestamp with time zone,
  used_by uuid,
  constraint device_links_pkey PRIMARY KEY (code)
);
alter table public.device_links enable row level security;

create table public.docs (
  path text not null,
  parent text not null,
  data jsonb default '{}'::jsonb not null,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null,
  constraint docs_pkey PRIMARY KEY (path),
  constraint docs_size_limit CHECK ((octet_length((data)::text) <=
CASE
    WHEN (path ~ '^trips/[^/]+/(photoFull|media)/'::text) THEN 307200
    WHEN (path ~ '^trips/[^/]+/photos/'::text) THEN 65536
    WHEN (path ~ '^trips/[^/]+/messages/'::text) THEN 16384
    ELSE 262144
END))
);
alter table public.docs enable row level security;

create table public.feedback (
  id bigint not null,
  created_at timestamp with time zone default now() not null,
  name text,
  message text not null,
  page text,
  user_agent text,
  constraint feedback_message_check CHECK (((char_length(message) >= 1) AND (char_length(message) <= 4000))),
  constraint feedback_pkey PRIMARY KEY (id),
  constraint feedback_size_limit CHECK (((char_length(COALESCE(message, ''::text)) <= 4000) AND (char_length(COALESCE(name, ''::text)) <= 120) AND (char_length(COALESCE(page, ''::text)) <= 200) AND (char_length(COALESCE(user_agent, ''::text)) <= 400)))
);
alter table public.feedback enable row level security;

create table public.invite_log (
  id bigint default nextval('invite_log_id_seq'::regclass) not null,
  trip_id text not null,
  to_email text not null,
  sent_at timestamp with time zone default now() not null,
  ok boolean default false not null,
  resend_id text,
  error text,
  sent_by uuid,
  constraint invite_log_pkey PRIMARY KEY (id)
);
alter table public.invite_log enable row level security;

create table public.legacy_claims (
  old_uid text not null,
  user_id uuid not null,
  claimed_at timestamp with time zone default now() not null,
  constraint legacy_claims_pkey PRIMARY KEY (old_uid),
  constraint legacy_claims_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);
alter table public.legacy_claims enable row level security;

create table public.member_invites (
  code text not null,
  trip_id text not null,
  member_uid text not null,
  created_by uuid not null,
  created_at timestamp with time zone default now() not null,
  last_used_at timestamp with time zone,
  uses integer default 0 not null,
  constraint member_invites_pkey PRIMARY KEY (code),
  constraint member_invites_trip_id_member_uid_key UNIQUE (trip_id, member_uid)
);
alter table public.member_invites enable row level security;

create table public.push_config (
  id integer default 1 not null,
  public_key text not null,
  private_key text not null,
  created_at timestamp with time zone default now() not null,
  constraint push_config_id_check CHECK ((id = 1)),
  constraint push_config_pkey PRIMARY KEY (id)
);
alter table public.push_config enable row level security;

create table public.push_log (
  id bigint default nextval('push_log_id_seq'::regclass) not null,
  trip_id text not null,
  sent_by uuid,
  lines integer default 0 not null,
  recipients integer default 0 not null,
  delivered integer default 0 not null,
  error text,
  created_at timestamp with time zone default now() not null,
  constraint push_log_pkey PRIMARY KEY (id)
);
alter table public.push_log enable row level security;

create table public.push_subscriptions (
  endpoint text not null,
  user_id uuid not null,
  p256dh text not null,
  auth text not null,
  user_agent text,
  created_at timestamp with time zone default now() not null,
  constraint push_subscriptions_pkey PRIMARY KEY (endpoint),
  constraint push_subscriptions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);
alter table public.push_subscriptions enable row level security;

create table public.recap_email_log (
  id bigint default nextval('recap_email_log_id_seq'::regclass) not null,
  trip_path text not null,
  to_email text not null,
  ok boolean default false not null,
  resend_id text,
  error text,
  sent_at timestamp with time zone default now() not null,
  constraint recap_email_log_pkey PRIMARY KEY (id)
);
alter table public.recap_email_log enable row level security;

create table public.swag_reminder_log (
  id bigint not null,
  trip_path text not null,
  to_email text,
  days_out integer,
  ok boolean default false not null,
  resend_id text,
  error text,
  sent_at timestamp with time zone default now() not null,
  constraint swag_reminder_log_pkey PRIMARY KEY (id)
);
alter table public.swag_reminder_log enable row level security;

create table public.trip_members (
  trip_id text not null,
  user_id uuid not null,
  role text default 'member'::text not null,
  joined_at timestamp with time zone default now() not null,
  constraint trip_members_pkey PRIMARY KEY (trip_id, user_id),
  constraint trip_members_role_check CHECK ((role = ANY (ARRAY['organizer'::text, 'member'::text]))),
  constraint trip_members_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);
alter table public.trip_members enable row level security;

create table public.trip_secrets (
  trip_id text not null,
  join_token text default encode(gen_random_bytes(12), 'hex'::text) not null,
  created_at timestamp with time zone default now() not null,
  constraint trip_secrets_pkey PRIMARY KEY (trip_id)
);
alter table public.trip_secrets enable row level security;

create table public.trophy_announce (
  trip_id text not null,
  sent_at timestamp with time zone default now() not null,
  phones integer default 0,
  delivered integer default 0,
  error text,
  constraint trophy_announce_pkey PRIMARY KEY (trip_id)
);
alter table public.trophy_announce enable row level security;

CREATE INDEX events_event_at_idx ON analytics.events USING btree (event, at);

CREATE INDEX events_trip_at_idx ON analytics.events USING btree (trip_id, at);

CREATE INDEX course_cache_name_idx ON public.course_cache USING btree (lower(name));

CREATE INDEX docs_parent_idx ON public.docs USING btree (parent);

CREATE INDEX invite_log_trip_sent ON public.invite_log USING btree (trip_id, sent_at DESC);

CREATE INDEX push_log_trip_idx ON public.push_log USING btree (trip_id, created_at);

CREATE INDEX push_subscriptions_user_idx ON public.push_subscriptions USING btree (user_id);

CREATE INDEX recap_email_log_trip_idx ON public.recap_email_log USING btree (trip_path, to_email);

CREATE INDEX swag_reminder_log_trip_idx ON public.swag_reminder_log USING btree (trip_path);

CREATE INDEX trip_members_user_idx ON public.trip_members USING btree (user_id);

create or replace view analytics.invite_acceptance as
 SELECT i.trip_id,
    i.id AS event_id,
    i.at AS sent_at,
    i.detail ->> 'email'::text AS email,
    m.m ->> 'uid'::text AS member_uid,
    m.m ->> 'rsvp'::text AS rsvp_now,
    COALESCE(analytics.confirmed(m.m), false) AS accepted,
        CASE
            WHEN COALESCE(analytics.confirmed(m.m), false) THEN COALESCE(( SELECT min(e.at) AS min
               FROM analytics.events e
              WHERE e.trip_id = i.trip_id AND e.at >= i.at AND (e.detail ->> 'member'::text) = (m.m ->> 'uid'::text) AND (e.event = 'rsvp_changed'::text AND (e.detail ->> 'rsvp'::text) = 'going'::text OR e.event = 'member_joined'::text AND COALESCE(e.detail ->> 'rsvp'::text, 'going'::text) = 'going'::text)), ( SELECT min(tm.joined_at) AS min
               FROM trip_members tm
              WHERE tm.trip_id = i.trip_id AND tm.user_id::text = (m.m ->> 'authUid'::text) AND tm.joined_at >= i.at))
            ELSE NULL::timestamp with time zone
        END AS accepted_at
   FROM analytics.events i
     LEFT JOIN docs d ON d.path = ('trips/'::text || i.trip_id)
     LEFT JOIN LATERAL ( SELECT mm.value AS m
           FROM jsonb_array_elements(analytics.arr(d.data -> 'members'::text)) mm(value)
          WHERE lower(COALESCE(mm.value ->> 'email'::text, ''::text)) = (i.detail ->> 'email'::text)
         LIMIT 1) m ON true
  WHERE i.event = 'invite_sent'::text;

create or replace view analytics.summary as
 SELECT ( SELECT count(*) AS count
           FROM analytics.trip_funnel) AS trips_total,
    ( SELECT count(*) AS count
           FROM analytics.trip_funnel
          WHERE trip_funnel.stage <> 'not started'::text) AS trips_started_planning,
    ( SELECT count(*) AS count
           FROM analytics.trip_funnel
          WHERE trip_funnel.stage = 'planned'::text) AS trips_planned,
    ( SELECT round(avg(trip_funnel.days_created_to_start), 1) AS round
           FROM analytics.trip_funnel
          WHERE trip_funnel.days_created_to_start IS NOT NULL) AS avg_days_created_to_start,
    ( SELECT round(avg(trip_funnel.days_to_plan), 1) AS round
           FROM analytics.trip_funnel
          WHERE trip_funnel.days_to_plan IS NOT NULL) AS avg_days_to_plan,
    ( SELECT count(*) AS count
           FROM analytics.invite_acceptance) AS invites_sent,
    ( SELECT count(*) AS count
           FROM analytics.invite_acceptance
          WHERE invite_acceptance.accepted) AS invites_accepted,
    ( SELECT round(avg(EXTRACT(epoch FROM invite_acceptance.accepted_at - invite_acceptance.sent_at) / 3600.0), 1) AS round
           FROM analytics.invite_acceptance
          WHERE invite_acceptance.accepted_at IS NOT NULL) AS avg_hours_to_accept;

create or replace view analytics.trip_funnel as
 WITH t AS (
         SELECT split_part(d.path, '/'::text, 2) AS trip_id,
            d.data ->> 'name'::text AS name,
            d.data ->> 'destination'::text AS destination,
            d.data ->> 'startDate'::text AS start_date,
            ( SELECT count(*) AS count
                   FROM jsonb_array_elements(analytics.arr(d.data -> 'members'::text)) m(value)
                  WHERE analytics.confirmed(m.value)) AS going_now
           FROM docs d
          WHERE d.path ~ '^trips/[^/]+$'::text AND d.path !~ '^trips/zz'::text
        ), e AS (
         SELECT events.trip_id,
            min(events.at) FILTER (WHERE events.event = 'trip_created'::text) AS created_at,
            min(events.at) FILTER (WHERE events.event = ANY (ARRAY['invite_sent'::text, 'member_joined'::text])) AS planning_start,
            min(events.at) FILTER (WHERE events.event = 'plan_complete'::text) AS plan_complete_at,
            bool_or(events.event = 'plan_complete'::text AND COALESCE((events.detail ->> 'time_unknown'::text)::boolean, false)) AS plan_time_unknown,
            count(*) FILTER (WHERE events.event = 'invite_sent'::text) AS invites_sent,
            count(*) FILTER (WHERE events.event = 'member_joined'::text) AS members_joined,
            count(*) FILTER (WHERE events.event = 'chat_posted'::text) AS chats,
            count(*) FILTER (WHERE events.event = 'photo_posted'::text) AS photos,
            bool_or(events.event = 'first_score'::text) AS has_scores
           FROM analytics.events
          GROUP BY events.trip_id
        )
 SELECT t.trip_id,
    t.name,
    t.destination,
    t.start_date,
    t.going_now,
    e.created_at,
    e.planning_start,
    e.plan_complete_at,
    COALESCE(e.plan_time_unknown, false) AS plan_time_unknown,
    e.invites_sent,
    e.members_joined,
    e.chats,
    e.photos,
    COALESCE(e.has_scores, false) AS has_scores,
    round(EXTRACT(epoch FROM e.planning_start - e.created_at) / 86400.0, 1) AS days_created_to_start,
        CASE
            WHEN NOT COALESCE(e.plan_time_unknown, false) AND e.plan_complete_at >= e.planning_start THEN round(EXTRACT(epoch FROM e.plan_complete_at - e.planning_start) / 86400.0, 1)
            ELSE NULL::numeric
        END AS days_to_plan,
        CASE
            WHEN e.plan_complete_at IS NOT NULL THEN 'planned'::text
            WHEN e.planning_start IS NOT NULL THEN 'planning'::text
            ELSE 'not started'::text
        END AS stage
   FROM t
     LEFT JOIN e USING (trip_id);

create or replace view analytics.weekly as
 SELECT week,
    ( SELECT count(*) AS count
           FROM analytics.events e
          WHERE e.event = 'trip_created'::text AND date_trunc('week'::text, e.at) = w.week) AS trips_created,
    ( SELECT count(*) AS count
           FROM analytics.trip_funnel f
          WHERE date_trunc('week'::text, f.planning_start) = w.week) AS trips_started_planning,
    ( SELECT count(*) AS count
           FROM analytics.trip_funnel f
          WHERE NOT f.plan_time_unknown AND date_trunc('week'::text, f.plan_complete_at) = w.week) AS trips_planned,
    ( SELECT count(*) AS count
           FROM analytics.events e
          WHERE e.event = 'invite_sent'::text AND date_trunc('week'::text, e.at) = w.week) AS invites_sent,
    ( SELECT count(*) AS count
           FROM analytics.events e
          WHERE e.event = 'member_joined'::text AND date_trunc('week'::text, e.at) = w.week) AS members_joined
   FROM ( SELECT DISTINCT date_trunc('week'::text, events.at) AS week
           FROM analytics.events
          WHERE events.trip_id !~ '^zz'::text) w
  ORDER BY week;

CREATE OR REPLACE FUNCTION analytics.arr(j jsonb)
 RETURNS jsonb
 LANGUAGE sql
 IMMUTABLE
AS $function$ select case when jsonb_typeof(j) = 'array' then j else '[]'::jsonb end $function$
;

CREATE OR REPLACE FUNCTION analytics.confirmed(m jsonb)
 RETURNS boolean
 LANGUAGE sql
 IMMUTABLE
AS $function$
  select coalesce(m->>'rsvp','going') = 'going'
     and (m->>'authUid' is not null or coalesce(m->>'uid','') !~ '^(guest|u_)')
$function$
;

CREATE OR REPLACE FUNCTION analytics.is_course(it jsonb)
 RETURNS boolean
 LANGUAGE sql
 IMMUTABLE
AS $function$
  select coalesce(it->>'category','') = 'course'
      or (coalesce(it->>'category','') = '' and coalesce(it->>'title','') ~* '\m(golf|links|country club|course)\M'
          and coalesce(it->>'title','') !~* '\m(dinner|lunch|breakfast|bar|grill|airbnb|hotel|rentals?)\M')
$function$
;

CREATE OR REPLACE FUNCTION analytics.on_docs_change()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'analytics'
AS $function$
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
$function$
;

CREATE OR REPLACE FUNCTION analytics.on_invite_sent()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'analytics'
AS $function$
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
$function$
;

CREATE OR REPLACE FUNCTION analytics.on_trip_member_insert()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'analytics'
AS $function$
begin
  begin
    insert into analytics.events(trip_id, user_id, event, detail, at)
    values (new.trip_id, new.user_id::text, 'account_linked', jsonb_build_object('role', new.role), coalesce(new.joined_at, now()));
  exception when others then null;
  end;
  return null;
end;
$function$
;

CREATE OR REPLACE FUNCTION analytics.plan_complete(d jsonb)
 RETURNS boolean
 LANGUAGE sql
 IMMUTABLE
AS $function$
  select coalesce(d->>'startDate','') <> ''
    and exists (select 1 from jsonb_array_elements(analytics.arr(d->'itinerary')) day,
                     jsonb_array_elements(analytics.arr(day->'items')) it where analytics.is_course(it))
    and not exists (select 1 from jsonb_array_elements(analytics.arr(d->'itinerary')) day
                    where day->>'noGolf' = 'false'
                      and not exists (select 1 from jsonb_array_elements(analytics.arr(day->'items')) it where analytics.is_course(it)))
    and (select count(*) from jsonb_array_elements(analytics.arr(d->'members')) m where analytics.confirmed(m)) >= 4
$function$
;

CREATE OR REPLACE FUNCTION private.docs_write_quota()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
end $function$
;

CREATE OR REPLACE FUNCTION private.feedback_rate_limit()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  -- Feedback can be sent without signing in, so the limit is for everyone together.
  if (select count(*) from public.feedback f where f.created_at > now() - interval '1 hour') >= 20 then
    raise exception 'rate_limited: too much feedback right now, try again later' using errcode = 'P0001';
  end if;
  if (select count(*) from public.feedback f where f.created_at > now() - interval '24 hours') >= 100 then
    raise exception 'rate_limited: too much feedback today' using errcode = 'P0001';
  end if;
  return new;
end $function$
;

CREATE OR REPLACE FUNCTION public.check_cron_secret(s text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select coalesce(length(s), 0) >= 32 and exists (
    select 1 from vault.decrypted_secrets where name = 'cron_secret' and decrypted_secret = s
  );
$function$
;

CREATE OR REPLACE FUNCTION public.claim_legacy(p_old_uid text)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare n integer := 0; r record;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if now() > '2026-12-31 23:59:59+00' or p_old_uid is null or p_old_uid !~ '^u_[A-Za-z0-9]+$' then return 0; end if;
  if exists (select 1 from public.legacy_claims c where c.old_uid = p_old_uid and c.user_id <> auth.uid()) then return 0; end if;
  insert into public.legacy_claims (old_uid, user_id) values (p_old_uid, auth.uid()) on conflict do nothing;
  for r in
    select public.trip_id_of(d.path) as tid,
           coalesce((select m->>'role' from jsonb_array_elements(coalesce(d.data->'members','[]'::jsonb)) m where m->>'uid' = p_old_uid limit 1), 'member') as role
    from public.docs d
    where d.path ~ '^trips/[A-Za-z0-9_-]+$'
      and (d.data->>'createdBy' = p_old_uid
           or exists (select 1 from jsonb_array_elements(coalesce(d.data->'members','[]'::jsonb)) m where m->>'uid' = p_old_uid))
  loop
    insert into public.trip_members (trip_id, user_id, role)
    values (r.tid, auth.uid(), case when r.role = 'organizer' then 'organizer' else 'member' end)
    on conflict (trip_id, user_id) do update set role = case when excluded.role = 'organizer' then 'organizer' else public.trip_members.role end;
    n := n + 1;
  end loop;
  return n;
end $function$
;

CREATE OR REPLACE FUNCTION public.create_device_link(p_profile jsonb)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  alphabet text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  c text; i int; b bytea; tries int := 0;
  prof jsonb;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if (select count(*) from public.device_links where user_id = auth.uid() and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'Too many codes in the last hour. Try again later.';
  end if;
  if p_profile is null or coalesce(p_profile->>'uid', '') = '' or coalesce(p_profile->>'name', '') = '' then
    raise exception 'Add your name in the app first.';
  end if;
  prof := jsonb_build_object('uid', left(p_profile->>'uid', 80), 'name', left(p_profile->>'name', 80));
  delete from public.device_links where user_id = auth.uid() and used_at is null;
  loop
    b := extensions.gen_random_bytes(8); c := '';
    for i in 0..7 loop c := c || substr(alphabet, (get_byte(b, i) % length(alphabet)) + 1, 1); end loop;
    exit when not exists (select 1 from public.device_links where code = c);
    tries := tries + 1; if tries > 5 then raise exception 'Could not make a code. Try again.'; end if;
  end loop;
  insert into public.device_links (code, user_id, profile) values (c, auth.uid(), prof);
  return c;
end $function$
;

CREATE OR REPLACE FUNCTION public.doc_set(p_path text, p_parent text, p_data jsonb)
 RETURNS void
 LANGUAGE sql
 SET search_path TO ''
AS $function$
  insert into public.docs (path, parent, data) values (p_path, p_parent, p_data)
  on conflict (path) do update set data = excluded.data, parent = excluded.parent, updated_at = now();
$function$
;

CREATE OR REPLACE FUNCTION public.doc_update(p_path text, p_patch jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
begin
  update public.docs set data = public.jsonb_deep_merge(data, p_patch), updated_at = now() where path = p_path;
  if not found then raise exception 'not_found: %', p_path using errcode = 'P0002'; end if;
end $function$
;

CREATE OR REPLACE FUNCTION public.is_trip_member(tid text)
 RETURNS boolean
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select tid is not null and auth.uid() is not null and exists(
    select 1 from public.trip_members m where m.trip_id = tid and m.user_id = auth.uid())
$function$
;

CREATE OR REPLACE FUNCTION public.is_trip_organizer(tid text)
 RETURNS boolean
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select tid is not null and auth.uid() is not null and exists(
    select 1 from public.trip_members m where m.trip_id = tid and m.user_id = auth.uid() and m.role = 'organizer')
$function$
;

CREATE OR REPLACE FUNCTION public.join_trip(p_trip text, p_token text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if not exists (select 1 from public.trip_secrets s where s.trip_id = p_trip and s.join_token = p_token) then
    return false;
  end if;
  insert into public.trip_members (trip_id, user_id, role) values (p_trip, auth.uid(), 'member') on conflict do nothing;
  return true;
end $function$
;

CREATE OR REPLACE FUNCTION public.jsonb_deep_merge(a jsonb, b jsonb)
 RETURNS jsonb
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$
  select coalesce(
    (select jsonb_object_agg(k,
       case when jsonb_typeof(a -> k) = 'object' and jsonb_typeof(b -> k) = 'object'
            then public.jsonb_deep_merge(a -> k, b -> k)
            when b ? k then b -> k
            else a -> k end)
     from (select jsonb_object_keys(a) as k union select jsonb_object_keys(b)) keys),
    '{}'::jsonb);
$function$
;

CREATE OR REPLACE FUNCTION public.member_invite_code(p_trip text, p_member text, p_reset boolean DEFAULT false)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  alphabet text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  c text; i int; b bytea; tries int := 0;
  my_role text; m jsonb; joined boolean;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select tm.role into my_role from public.trip_members tm where tm.trip_id = p_trip and tm.user_id = auth.uid();
  if my_role is null then raise exception 'Only people on this trip can share its links.'; end if;
  select x into m from public.docs d, jsonb_array_elements(coalesce(d.data->'members', '[]'::jsonb)) x
   where d.path = 'trips/' || p_trip and x->>'uid' = p_member limit 1;
  if m is null then raise exception 'That player isn''t on this trip.'; end if;
  joined := coalesce(m->>'authUid', '') <> '' or p_member ~ '^[0-9a-f]{8}-[0-9a-f]{4}-' or p_member ~ '^u_';
  if (joined or p_reset) and my_role <> 'organizer' then
    raise exception 'Only the organizer can share or reset the link for someone who already joined.';
  end if;
  if not p_reset then
    select mi.code into c from public.member_invites mi where mi.trip_id = p_trip and mi.member_uid = p_member;
    if c is not null then return c; end if;
  end if;
  loop
    b := extensions.gen_random_bytes(12); c := '';
    for i in 0..11 loop c := c || substr(alphabet, (get_byte(b, i) % length(alphabet)) + 1, 1); end loop;
    exit when not exists (select 1 from public.member_invites where code = c);
    tries := tries + 1; if tries > 5 then raise exception 'Could not make a link. Try again.'; end if;
  end loop;
  insert into public.member_invites (code, trip_id, member_uid, created_by) values (c, p_trip, p_member, auth.uid())
  on conflict (trip_id, member_uid) do update set code = excluded.code, created_by = excluded.created_by, created_at = now(), uses = 0, last_used_at = null;
  return c;
end $function$
;

CREATE OR REPLACE FUNCTION public.my_invite_code(p_trip text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  alphabet text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  me text; c text; i int; b bytea; tries int := 0;
begin
  if auth.uid() is null then return null; end if;
  if not exists (select 1 from public.trip_members tm where tm.trip_id = p_trip and tm.user_id = auth.uid()) then return null; end if;
  select x->>'uid' into me from public.docs d, jsonb_array_elements(coalesce(d.data->'members', '[]'::jsonb)) x
   where d.path = 'trips/' || p_trip and (x->>'authUid' = auth.uid()::text or x->>'uid' = auth.uid()::text) limit 1;
  if me is null then return null; end if;
  select mi.code into c from public.member_invites mi where mi.trip_id = p_trip and mi.member_uid = me;
  if c is null then
    loop
      b := extensions.gen_random_bytes(12); c := '';
      for i in 0..11 loop c := c || substr(alphabet, (get_byte(b, i) % length(alphabet)) + 1, 1); end loop;
      exit when not exists (select 1 from public.member_invites where code = c);
      tries := tries + 1; if tries > 5 then return null; end if;
    end loop;
    insert into public.member_invites (code, trip_id, member_uid, created_by) values (c, p_trip, me, auth.uid())
    on conflict (trip_id, member_uid) do nothing;
    select mi.code into c from public.member_invites mi where mi.trip_id = p_trip and mi.member_uid = me;
  end if;
  return jsonb_build_object('uid', me, 'code', c);
end $function$
;

CREATE OR REPLACE FUNCTION public.notify_chat_push()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
begin
  begin
    perform net.http_post(
      url := 'https://vcgnccelyzxwvljbxhbh.supabase.co/functions/v1/chat-push',
      headers := '{"Content-Type": "application/json"}'::jsonb,
      body := jsonb_build_object('path', new.path, 'senderAuth', auth.uid()),
      timeout_milliseconds := 20000
    );
  exception when others then
    -- never block a chat message because an alert couldn't be queued
    null;
  end;
  return null;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.on_trip_before_insert()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  -- A brand-new trip: make its creator the organizer before the row is checked.
  -- Never for a trip id that already exists (blocks taking over someone's trip).
  if new.path ~ '^trips/[A-Za-z0-9_-]+$' and auth.uid() is not null
     and not exists (select 1 from public.docs d where d.path = new.path)
     and not exists (select 1 from public.trip_members m where m.trip_id = public.trip_id_of(new.path)) then
    insert into public.trip_members (trip_id, user_id, role)
    values (public.trip_id_of(new.path), auth.uid(), 'organizer') on conflict do nothing;
    insert into public.trip_secrets (trip_id) values (public.trip_id_of(new.path)) on conflict do nothing;
  end if;
  return new;
end $function$
;

CREATE OR REPLACE FUNCTION public.on_trip_delete()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if old.path ~ '^trips/[A-Za-z0-9_-]+$' then
    delete from public.trip_members where trip_id = public.trip_id_of(old.path);
    delete from public.trip_secrets where trip_id = public.trip_id_of(old.path);
  end if;
  return old;
end $function$
;

CREATE OR REPLACE FUNCTION public.on_trip_insert()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if new.path ~ '^trips/[A-Za-z0-9_-]+$' then
    insert into public.trip_secrets (trip_id) values (public.trip_id_of(new.path)) on conflict do nothing;
    if auth.uid() is not null then
      insert into public.trip_members (trip_id, user_id, role)
      values (public.trip_id_of(new.path), auth.uid(), 'organizer') on conflict do nothing;
    end if;
  end if;
  return new;
end $function$
;

CREATE OR REPLACE FUNCTION public.redeem_device_link(p_code text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare l record; n int := 0; clean text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if (select count(*) from public.device_link_fails where user_id = auth.uid() and at > now() - interval '1 hour') >= 10 then
    raise exception 'Too many wrong codes. Wait an hour and try again.';
  end if;
  clean := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  select * into l from public.device_links
   where code = clean and used_at is null and expires_at > now()
   for update;
  if not found then
    insert into public.device_link_fails (user_id) values (auth.uid());
    return null;
  end if;
  update public.device_links set used_at = now(), used_by = auth.uid() where code = clean;
  if l.user_id <> auth.uid() then
    insert into public.trip_members (trip_id, user_id, role)
    select m.trip_id, auth.uid(), m.role from public.trip_members m where m.user_id = l.user_id
    on conflict (trip_id, user_id) do update set role = case when excluded.role = 'organizer' then 'organizer' else public.trip_members.role end;
    get diagnostics n = row_count;
  end if;
  return l.profile || jsonb_build_object('trips', n);
end $function$
;

CREATE OR REPLACE FUNCTION public.redeem_member_invite(p_code text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare l record; clean text; m jsonb;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if (select count(*) from public.device_link_fails where user_id = auth.uid() and at > now() - interval '1 hour') >= 10 then
    raise exception 'Too many wrong links. Wait an hour and try again.';
  end if;
  clean := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  select * into l from public.member_invites where code = clean;
  if not found then
    insert into public.device_link_fails (user_id) values (auth.uid());
    return null;
  end if;
  select x into m from public.docs d, jsonb_array_elements(coalesce(d.data->'members', '[]'::jsonb)) x
   where d.path = 'trips/' || l.trip_id and x->>'uid' = l.member_uid limit 1;
  if m is null then return jsonb_build_object('trip', l.trip_id, 'gone', true); end if;
  insert into public.trip_members (trip_id, user_id, role) values (l.trip_id, auth.uid(), 'member') on conflict do nothing;
  update public.member_invites set uses = uses + 1, last_used_at = now() where code = clean;
  return jsonb_build_object('trip', l.trip_id, 'uid', l.member_uid, 'name', coalesce(m->>'name', ''));
end $function$
;

CREATE OR REPLACE FUNCTION public.transfer_organizer(p_trip text, p_new_uid text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare target uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if not public.is_trip_organizer(p_trip) then raise exception 'Only the organizer can hand off the trip.'; end if;
  if p_new_uid ~ '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$' then
    target := p_new_uid::uuid;
  else
    select c.user_id into target from public.legacy_claims c where c.old_uid = p_new_uid;
  end if;
  if target is null or not exists (select 1 from public.trip_members m where m.trip_id = p_trip and m.user_id = target) then
    return false;
  end if;
  if target = auth.uid() then return true; end if;
  update public.trip_members set role = 'organizer' where trip_id = p_trip and user_id = target;
  update public.trip_members set role = 'member' where trip_id = p_trip and user_id = auth.uid();
  return true;
end $function$
;

CREATE OR REPLACE FUNCTION public.trip_has_members(tid text)
 RETURNS boolean
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select exists(select 1 from public.trip_members m where m.trip_id = tid)
$function$
;

CREATE OR REPLACE FUNCTION public.trip_id_of(p text)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$
  select case when p ~ '^trips/[A-Za-z0-9_-]+(/.*)?$' then split_part(p, '/', 2) end
$function$
;

CREATE TRIGGER analytics_docs_events AFTER INSERT OR UPDATE ON public.docs FOR EACH ROW WHEN ((new.path ~~ 'trips/%'::text)) EXECUTE FUNCTION analytics.on_docs_change();

CREATE TRIGGER chat_message_push AFTER INSERT ON public.docs FOR EACH ROW WHEN ((new.path ~~ 'trips/%/messages/%'::text)) EXECUTE FUNCTION notify_chat_push();

CREATE TRIGGER docs_write_quota BEFORE INSERT ON public.docs FOR EACH ROW EXECUTE FUNCTION private.docs_write_quota();

CREATE TRIGGER trip_before_insert_membership BEFORE INSERT ON public.docs FOR EACH ROW EXECUTE FUNCTION on_trip_before_insert();

CREATE TRIGGER trip_delete_membership AFTER DELETE ON public.docs FOR EACH ROW EXECUTE FUNCTION on_trip_delete();

CREATE TRIGGER trip_insert_membership AFTER INSERT ON public.docs FOR EACH ROW EXECUTE FUNCTION on_trip_insert();

CREATE TRIGGER feedback_rate_limit BEFORE INSERT ON public.feedback FOR EACH ROW EXECUTE FUNCTION private.feedback_rate_limit();

CREATE TRIGGER analytics_invite_events AFTER INSERT ON public.invite_log FOR EACH ROW EXECUTE FUNCTION analytics.on_invite_sent();

CREATE TRIGGER analytics_trip_member_events AFTER INSERT ON public.trip_members FOR EACH ROW EXECUTE FUNCTION analytics.on_trip_member_insert();

create policy "members add to trips" on public.docs as PERMISSIVE for INSERT to authenticated
  with check (((trip_id_of(path) IS NOT NULL) AND (is_trip_member(trip_id_of(path)) OR ((path ~ '^trips/[A-Za-z0-9_-]+$'::text) AND (NOT trip_has_members(trip_id_of(path)))))));

create policy "members read trips" on public.docs as PERMISSIVE for SELECT to authenticated
  using (is_trip_member(trip_id_of(path)));

create policy "members update trips" on public.docs as PERMISSIVE for UPDATE to authenticated
  using (is_trip_member(trip_id_of(path)))
  with check (is_trip_member(trip_id_of(path)));

create policy "organizer deletes trip, members delete items" on public.docs as PERMISSIVE for DELETE to authenticated
  using (
CASE
    WHEN (path ~ '^trips/[A-Za-z0-9_-]+$'::text) THEN is_trip_organizer(trip_id_of(path))
    ELSE is_trip_member(trip_id_of(path))
END);

create policy "beta feedback insert" on public.feedback as PERMISSIVE for INSERT to anon, authenticated
  with check (true);

create policy "members leave trips" on public.trip_members as PERMISSIVE for DELETE to authenticated
  using (((user_id = auth.uid()) AND (role <> 'organizer'::text)));

create policy "members read own memberships" on public.trip_members as PERMISSIVE for SELECT to authenticated
  using ((user_id = auth.uid()));

create policy "members read trip tokens" on public.trip_secrets as PERMISSIVE for SELECT to authenticated
  using (is_trip_member(trip_id));

create policy "beta upload window" on storage.objects as PERMISSIVE for INSERT to anon
  with check (((bucket_id = 'app'::text) AND (now() < '2026-11-20 15:45:00+00'::timestamp with time zone)));

create policy "beta upload window 2" on storage.objects as PERMISSIVE for INSERT to anon
  with check (((bucket_id = 'app'::text) AND (now() < '2026-11-21 18:00:00+00'::timestamp with time zone)));

create policy "beta upload window 3" on storage.objects as PERMISSIVE for INSERT to anon
  with check (((bucket_id = 'app'::text) AND (now() < '2026-12-05 18:00:00+00'::timestamp with time zone)));

-- storage bucket app: public=t, file_size_limit=5242880, allowed_mime_types=

-- storage bucket brand: public=t, file_size_limit=2097152, allowed_mime_types={image/jpeg,image/png,image/webp}

-- cron job day-recap-5min (active)
select cron.schedule('day-recap-5min', '* * * * *', ' select net.http_post(
       url := ''https://vcgnccelyzxwvljbxhbh.supabase.co/functions/v1/day-recap'',
       headers := jsonb_build_object(''Content-Type'', ''application/json'', ''x-cron-secret'', (select decrypted_secret from vault.decrypted_secrets where name = ''cron_secret'')),
       body := ''{}''::jsonb,
       timeout_milliseconds := 60000
     ); ');

-- cron job pre-trip-15min (active)
select cron.schedule('pre-trip-15min', '*/15 * * * *', ' select net.http_post(
       url := ''https://vcgnccelyzxwvljbxhbh.supabase.co/functions/v1/pre-trip'',
       headers := jsonb_build_object(''Content-Type'', ''application/json'', ''x-cron-secret'', (select decrypted_secret from vault.decrypted_secrets where name = ''cron_secret'')),
       body := ''{}''::jsonb,
       timeout_milliseconds := 60000
     ); ');

-- cron job round-morning-10min (active)
select cron.schedule('round-morning-10min', '*/10 * * * *', ' select net.http_post(
       url := ''https://vcgnccelyzxwvljbxhbh.supabase.co/functions/v1/round-morning'',
       headers := jsonb_build_object(''Content-Type'', ''application/json'', ''x-cron-secret'', (select decrypted_secret from vault.decrypted_secrets where name = ''cron_secret'')),
       body := ''{}''::jsonb,
       timeout_milliseconds := 60000
     ); ');

-- cron job swag-reminder-daily (active)
select cron.schedule('swag-reminder-daily', '10 14 * * *', ' select net.http_post(
       url := ''https://vcgnccelyzxwvljbxhbh.supabase.co/functions/v1/swag-reminder'',
       headers := jsonb_build_object(''Content-Type'', ''application/json'', ''x-cron-secret'', (select decrypted_secret from vault.decrypted_secrets where name = ''cron_secret'')),
       body := ''{}''::jsonb
     ); ');

-- cron job trip-recap-daily (active)
select cron.schedule('trip-recap-daily', '12 15 * * *', ' select net.http_post(
       url := ''https://vcgnccelyzxwvljbxhbh.supabase.co/functions/v1/trip-recap'',
       headers := jsonb_build_object(''Content-Type'', ''application/json'', ''x-cron-secret'', (select decrypted_secret from vault.decrypted_secrets where name = ''cron_secret'')),
       body := ''{}''::jsonb
     ); ');
