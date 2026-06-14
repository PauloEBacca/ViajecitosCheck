-- Endurecimiento de seguridad (advisors Supabase)

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public;
revoke execute on function public.handle_new_user() from anon;
revoke execute on function public.handle_new_user() from authenticated;

-- Bucket público: las URLs directas no requieren policy SELECT amplia (evita listado)
drop policy if exists "avatars_public_read" on storage.objects;
drop policy if exists "avatars_public_read_own_folder" on storage.objects;
