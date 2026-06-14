-- Corrige policy de avatares: bucket público usa URL directa, sin SELECT amplio

drop policy if exists "avatars_public_read_own_folder" on storage.objects;
