-- Storage: buckets para avatares, sueños y blog

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'avatars',
    'avatars',
    true,
    1572864,
    array['image/jpeg', 'image/png', 'image/webp']
  ),
  (
    'dream-images',
    'dream-images',
    false,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp']
  ),
  (
    'blog-images',
    'blog-images',
    false,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp']
  )
on conflict (id) do nothing;

create policy "avatars_public_read"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "avatars_insert_own"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars_update_own"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars_delete_own"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "dream_images_select_own"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'dream-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "dream_images_insert_own"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'dream-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "dream_images_update_own"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'dream-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "dream_images_delete_own"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'dream-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "blog_images_select_own"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'blog-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "blog_images_insert_own"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'blog-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "blog_images_update_own"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'blog-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "blog_images_delete_own"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'blog-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
