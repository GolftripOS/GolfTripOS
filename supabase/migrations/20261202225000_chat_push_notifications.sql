create table if not exists public.chat_push_log (
  path text primary key,
  trip_id text not null,
  sent_by text,
  recipients int,
  delivered int,
  error text,
  created_at timestamptz not null default now()
);
alter table public.chat_push_log enable row level security;
-- no policies: only the server (service role) reads or writes it

create or replace function public.notify_chat_push()
returns trigger
language plpgsql
security definer
set search_path = public, extensions
as $$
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
$$;
revoke all on function public.notify_chat_push() from public, anon, authenticated;

drop trigger if exists chat_message_push on public.docs;
create trigger chat_message_push
  after insert on public.docs
  for each row
  when (new.path like 'trips/%/messages/%')
  execute function public.notify_chat_push();;
