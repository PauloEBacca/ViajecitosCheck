-- Mapa de sueños: enums + tabla dreams

create type public.dream_priority as enum ('alta', 'media', 'baja');

create type public.dream_status as enum ('sueno', 'en_proceso', 'logrado');

create type public.dream_mood as enum ('relax', 'aventura', 'social', 'desconexion');

create table public.dreams (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  place text not null check (char_length(place) <= 120),
  priority public.dream_priority not null default 'media',
  status public.dream_status not null default 'sueno',
  mood public.dream_mood not null default 'relax',
  note text check (note is null or char_length(note) <= 1000),
  image_path text not null,
  created_at timestamptz not null default now()
);

create index dreams_user_id_idx on public.dreams (user_id);
create index dreams_user_status_idx on public.dreams (user_id, status);

alter table public.dreams enable row level security;

create policy "dreams_select_own"
  on public.dreams
  for select
  using (auth.uid() = user_id);

create policy "dreams_insert_own"
  on public.dreams
  for insert
  with check (auth.uid() = user_id);

create policy "dreams_update_own"
  on public.dreams
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "dreams_delete_own"
  on public.dreams
  for delete
  using (auth.uid() = user_id);
