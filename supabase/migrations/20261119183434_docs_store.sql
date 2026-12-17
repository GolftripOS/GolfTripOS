-- Beta document store: mirrors the claude.ai artifact db the app was built on
-- (paths like "trips/<id>", "trips/<id>/messages/<id>"), so the app code is unchanged.
create table public.docs (
  path text primary key,
  parent text not null,          -- collection path, e.g. "trips" or "trips/<id>/messages"
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index docs_parent_idx on public.docs (parent);
alter table public.docs replica identity full;

-- Recursive merge: nested objects merge, everything else (arrays, scalars, null) replaces.
create or replace function public.jsonb_deep_merge(a jsonb, b jsonb)
returns jsonb language sql immutable set search_path = '' as $$
  select coalesce(
    (select jsonb_object_agg(k,
       case when jsonb_typeof(a -> k) = 'object' and jsonb_typeof(b -> k) = 'object'
            then public.jsonb_deep_merge(a -> k, b -> k)
            when b ? k then b -> k
            else a -> k end)
     from (select jsonb_object_keys(a) as k union select jsonb_object_keys(b)) keys),
    '{}'::jsonb);
$$;

-- update(): merge into an existing doc; errors if the doc doesn't exist (same as the artifact db).
create or replace function public.doc_update(p_path text, p_patch jsonb)
returns void language plpgsql security invoker set search_path = '' as $$
begin
  update public.docs set data = public.jsonb_deep_merge(data, p_patch), updated_at = now() where path = p_path;
  if not found then raise exception 'not_found: %', p_path using errcode = 'P0002'; end if;
end $$;

-- set(): full replace, creating if absent.
create or replace function public.doc_set(p_path text, p_parent text, p_data jsonb)
returns void language sql security invoker set search_path = '' as $$
  insert into public.docs (path, parent, data) values (p_path, p_parent, p_data)
  on conflict (path) do update set data = excluded.data, parent = excluded.parent, updated_at = now();
$$;

-- Beta access model = same as the Claude version: anyone with the app can read/write.
alter table public.docs enable row level security;
create policy "beta read" on public.docs for select to anon, authenticated using (true);
create policy "beta insert" on public.docs for insert to anon, authenticated with check (true);
create policy "beta update" on public.docs for update to anon, authenticated using (true) with check (true);
create policy "beta delete" on public.docs for delete to anon, authenticated using (true);

-- In-app feedback button.
create table public.feedback (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text, message text not null check (char_length(message) between 1 and 4000), page text, user_agent text
);
alter table public.feedback enable row level security;
create policy "beta feedback insert" on public.feedback for insert to anon, authenticated with check (true);

alter publication supabase_realtime add table public.docs;;
