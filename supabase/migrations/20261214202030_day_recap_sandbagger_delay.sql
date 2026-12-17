alter table public.day_recap_state add column if not exists sand_sent_at timestamptz, add column if not exists sand_delivered int, add column if not exists sand_emails int;
-- Days already recapped had Sandbagger inside the recap; don't send it again.
update public.day_recap_state set sand_sent_at = sent_at where sent_at is not null and sand_sent_at is null;;
