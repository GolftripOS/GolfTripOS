insert into storage.buckets (id, name, public, file_size_limit)
values ('app', 'app', true, 5242880)
on conflict (id) do update set public = true;
-- Temporary write access so the build can be uploaded; removed right after upload.
create policy "tmp app upload" on storage.objects for insert to anon with check (bucket_id = 'app');
create policy "tmp app update" on storage.objects for update to anon using (bucket_id = 'app') with check (bucket_id = 'app');
create policy "tmp app select" on storage.objects for select to anon using (bucket_id = 'app');;
