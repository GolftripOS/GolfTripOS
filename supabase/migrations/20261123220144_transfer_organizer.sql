create or replace function public.transfer_organizer(p_trip text, p_new_uid text) returns boolean
language plpgsql security definer set search_path = '' as $$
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
end $$;
grant execute on function public.transfer_organizer(text, text) to authenticated;;
