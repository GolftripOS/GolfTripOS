select vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'cron_secret', 'Shared secret the scheduled jobs send to edge functions (Security 7)');

create or replace function public.check_cron_secret(s text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(length(s), 0) >= 32 and exists (
    select 1 from vault.decrypted_secrets where name = 'cron_secret' and decrypted_secret = s
  );
$$;

revoke all on function public.check_cron_secret(text) from public, anon, authenticated;
grant execute on function public.check_cron_secret(text) to service_role;;
