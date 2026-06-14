-- Agenda: checklist, energía del viaje y presupuesto

create table public.checklist_items (
  user_id uuid not null references auth.users (id) on delete cascade,
  item_id text not null,
  checked boolean not null default false,
  primary key (user_id, item_id)
);

create table public.trip_energy (
  user_id uuid primary key references auth.users (id) on delete cascade,
  value smallint not null default 50 check (value between 0 and 100)
);

create table public.trip_budgets (
  user_id uuid primary key references auth.users (id) on delete cascade,
  total numeric not null default 0,
  reserve numeric not null default 0,
  rows jsonb not null default '[]'::jsonb
);

alter table public.checklist_items enable row level security;
alter table public.trip_energy enable row level security;
alter table public.trip_budgets enable row level security;

create policy "checklist_select_own"
  on public.checklist_items for select
  using (auth.uid() = user_id);

create policy "checklist_insert_own"
  on public.checklist_items for insert
  with check (auth.uid() = user_id);

create policy "checklist_update_own"
  on public.checklist_items for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "checklist_delete_own"
  on public.checklist_items for delete
  using (auth.uid() = user_id);

create policy "trip_energy_select_own"
  on public.trip_energy for select
  using (auth.uid() = user_id);

create policy "trip_energy_insert_own"
  on public.trip_energy for insert
  with check (auth.uid() = user_id);

create policy "trip_energy_update_own"
  on public.trip_energy for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "trip_budgets_select_own"
  on public.trip_budgets for select
  using (auth.uid() = user_id);

create policy "trip_budgets_insert_own"
  on public.trip_budgets for insert
  with check (auth.uid() = user_id);

create policy "trip_budgets_update_own"
  on public.trip_budgets for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
