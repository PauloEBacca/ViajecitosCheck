-- Rituales del home: countdown, mensajes, momentos, retos, felicidad

create table public.home_countdowns (
  user_id uuid primary key references auth.users (id) on delete cascade,
  trip_date date
);

create table public.future_self_messages (
  user_id uuid primary key references auth.users (id) on delete cascade,
  message text,
  reveal_at timestamptz
);

create table public.travel_moments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  text text not null check (char_length(text) <= 120),
  created_at timestamptz not null default now()
);

create table public.travel_retos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  text text not null,
  done boolean not null default false,
  sort_order int not null default 0
);

create table public.happiness_stats (
  user_id uuid primary key references auth.users (id) on delete cascade,
  count int not null default 0 check (count >= 0),
  streak_days date[] not null default '{}'
);

create index travel_moments_user_id_idx on public.travel_moments (user_id);
create index travel_retos_user_id_idx on public.travel_retos (user_id);

alter table public.home_countdowns enable row level security;
alter table public.future_self_messages enable row level security;
alter table public.travel_moments enable row level security;
alter table public.travel_retos enable row level security;
alter table public.happiness_stats enable row level security;

create policy "home_countdowns_all_own"
  on public.home_countdowns for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "future_self_messages_all_own"
  on public.future_self_messages for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "travel_moments_select_own"
  on public.travel_moments for select
  using (auth.uid() = user_id);

create policy "travel_moments_insert_own"
  on public.travel_moments for insert
  with check (auth.uid() = user_id);

create policy "travel_moments_update_own"
  on public.travel_moments for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "travel_moments_delete_own"
  on public.travel_moments for delete
  using (auth.uid() = user_id);

create policy "travel_retos_select_own"
  on public.travel_retos for select
  using (auth.uid() = user_id);

create policy "travel_retos_insert_own"
  on public.travel_retos for insert
  with check (auth.uid() = user_id);

create policy "travel_retos_update_own"
  on public.travel_retos for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "travel_retos_delete_own"
  on public.travel_retos for delete
  using (auth.uid() = user_id);

create policy "happiness_stats_all_own"
  on public.happiness_stats for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
