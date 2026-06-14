-- Contenido editorial: frases favoritas e historial del quiz

create table public.quotes (
  id serial primary key,
  text text not null,
  author text
);

create table public.user_favorite_quotes (
  user_id uuid not null references auth.users (id) on delete cascade,
  quote_id int not null references public.quotes (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, quote_id)
);

create table public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  winner text not null check (winner in ('relax', 'aventura', 'social')),
  completed_at timestamptz not null default now()
);

create index quiz_results_user_id_idx on public.quiz_results (user_id);

alter table public.quotes enable row level security;
alter table public.user_favorite_quotes enable row level security;
alter table public.quiz_results enable row level security;

create policy "quotes_select_authenticated"
  on public.quotes for select
  to authenticated
  using (true);

create policy "user_favorite_quotes_select_own"
  on public.user_favorite_quotes for select
  using (auth.uid() = user_id);

create policy "user_favorite_quotes_insert_own"
  on public.user_favorite_quotes for insert
  with check (auth.uid() = user_id);

create policy "user_favorite_quotes_delete_own"
  on public.user_favorite_quotes for delete
  using (auth.uid() = user_id);

create policy "quiz_results_select_own"
  on public.quiz_results for select
  using (auth.uid() = user_id);

create policy "quiz_results_insert_own"
  on public.quiz_results for insert
  with check (auth.uid() = user_id);

insert into public.quotes (text, author) values
  ('El mundo es un libro y quien no viaja solo lee una página.', 'San Agustín'),
  ('Viajar es vivir dos veces.', 'Hans Christian Andersen'),
  ('No hay viaje largo cuando el destino te emociona.', null),
  ('Colecciona momentos, no cosas.', null),
  ('Cada viaje comienza con un solo paso fuera de casa.', null);
