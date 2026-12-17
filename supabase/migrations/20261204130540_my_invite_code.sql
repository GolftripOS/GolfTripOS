-- Lets a signed-in player get THEIR OWN personal link code for a trip, so the
-- app can put it in the address bar before they add it to the home screen.
create or replace function public.my_invite_code(p_trip text)
returns jsonb language plpgsql security definer set search_path to '' as $$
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
end $$;
revoke all on function public.my_invite_code(text) from public, anon;
grant execute on function public.my_invite_code(text) to authenticated;;
