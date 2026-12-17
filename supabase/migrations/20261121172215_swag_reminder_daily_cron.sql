create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule(
  'swag-reminder-daily',
  '10 14 * * *',
  $$ select net.http_post(
       url := 'https://vcgnccelyzxwvljbxhbh.supabase.co/functions/v1/swag-reminder',
       headers := '{"Content-Type": "application/json"}'::jsonb,
       body := '{}'::jsonb
     ); $$
);;
