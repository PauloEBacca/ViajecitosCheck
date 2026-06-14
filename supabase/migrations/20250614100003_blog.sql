-- Blog de viajes: posts, imágenes y reflexión antes/después

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  destination text,
  trip_date date,
  body text,
  created_at timestamptz not null default now()
);

create table public.blog_post_images (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.blog_posts (id) on delete cascade,
  storage_path text not null,
  sort_order int not null default 0
);

create table public.blog_reflections (
  user_id uuid primary key references auth.users (id) on delete cascade,
  before_text text,
  after_text text,
  updated_at timestamptz not null default now()
);

create index blog_posts_user_id_idx on public.blog_posts (user_id);
create index blog_post_images_post_id_idx on public.blog_post_images (post_id);

alter table public.blog_posts enable row level security;
alter table public.blog_post_images enable row level security;
alter table public.blog_reflections enable row level security;

create policy "blog_posts_select_own"
  on public.blog_posts for select
  using (auth.uid() = user_id);

create policy "blog_posts_insert_own"
  on public.blog_posts for insert
  with check (auth.uid() = user_id);

create policy "blog_posts_update_own"
  on public.blog_posts for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "blog_posts_delete_own"
  on public.blog_posts for delete
  using (auth.uid() = user_id);

create policy "blog_post_images_select_own"
  on public.blog_post_images for select
  using (
    exists (
      select 1 from public.blog_posts p
      where p.id = blog_post_images.post_id and p.user_id = auth.uid()
    )
  );

create policy "blog_post_images_insert_own"
  on public.blog_post_images for insert
  with check (
    exists (
      select 1 from public.blog_posts p
      where p.id = blog_post_images.post_id and p.user_id = auth.uid()
    )
  );

create policy "blog_post_images_update_own"
  on public.blog_post_images for update
  using (
    exists (
      select 1 from public.blog_posts p
      where p.id = blog_post_images.post_id and p.user_id = auth.uid()
    )
  );

create policy "blog_post_images_delete_own"
  on public.blog_post_images for delete
  using (
    exists (
      select 1 from public.blog_posts p
      where p.id = blog_post_images.post_id and p.user_id = auth.uid()
    )
  );

create policy "blog_reflections_select_own"
  on public.blog_reflections for select
  using (auth.uid() = user_id);

create policy "blog_reflections_insert_own"
  on public.blog_reflections for insert
  with check (auth.uid() = user_id);

create policy "blog_reflections_update_own"
  on public.blog_reflections for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create trigger blog_reflections_updated_at
  before update on public.blog_reflections
  for each row
  execute function public.set_updated_at();
