create table if not exists public.profile_settings (
  id int primary key default 1,
  bio_ar text, bio_en text, profile_image_url text, cv_url text,
  linkedin_url text, github_url text, email text, phone text,
  updated_at timestamptz default now()
);
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role_ar text not null, role_en text not null, org_ar text not null, org_en text not null,
  period_ar text not null, period_en text not null, tasks_ar text[] default '{}', tasks_en text[] default '{}',
  sort_order int default 0, created_at timestamptz default now()
);
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null, title_en text not null, desc_ar text not null, desc_en text not null,
  tech text[] default '{}', image_url text, live_url text, repo_url text,
  sort_order int default 0, created_at timestamptz default now()
);
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category_ar text not null, category_en text not null, icon text default 'fa-solid fa-layer-group',
  items text[] default '{}', sort_order int default 0
);
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null, title_en text not null, issuer_ar text not null, issuer_en text not null,
  date_str text, image_url text, verify_url text, sort_order int default 0, created_at timestamptz default now()
);
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title_ar text not null, title_en text not null, excerpt_ar text, excerpt_en text,
  content_ar text not null, content_en text not null, image_url text, date_str text, created_at timestamptz default now()
);
alter table public.profile_settings enable row level security;
alter table public.experiences enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.certificates enable row level security;
alter table public.articles enable row level security;

create policy "Public read profile" on public.profile_settings for select using (true);
create policy "Public read experiences" on public.experiences for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read skills" on public.skills for select using (true);
create policy "Public read certificates" on public.certificates for select using (true);
create policy "Public read articles" on public.articles for select using (true);

create policy "Admin write profile" on public.profile_settings for all to authenticated using (true) with check (true);
create policy "Admin write experiences" on public.experiences for all to authenticated using (true) with check (true);
create policy "Admin write projects" on public.projects for all to authenticated using (true) with check (true);
create policy "Admin write skills" on public.skills for all to authenticated using (true) with check (true);
create policy "Admin write certificates" on public.certificates for all to authenticated using (true) with check (true);
create policy "Admin write articles" on public.articles for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public) values ('portfolio-media', 'portfolio-media', true) on conflict (id) do nothing;
create policy "Public view portfolio media" on storage.objects for select using (bucket_id = 'portfolio-media');
create policy "Admin upload portfolio media" on storage.objects for insert to authenticated with check (bucket_id = 'portfolio-media');
create policy "Admin update portfolio media" on storage.objects for update to authenticated using (bucket_id = 'portfolio-media');
create policy "Admin delete portfolio media" on storage.objects for delete to authenticated using (bucket_id = 'portfolio-media');