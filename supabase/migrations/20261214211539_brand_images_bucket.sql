-- Public, read-only bucket for brand images (cover photos). No insert/update
-- policies: only the service role can write, so nobody can upload from the app.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('brand', 'brand', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;;
