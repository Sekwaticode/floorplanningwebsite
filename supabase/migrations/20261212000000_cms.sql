-- CMS schema for the flooring website.
--
-- Everyone (the public site) can read. Only users listed in public.admins can
-- write. Add an admin after creating their user in Supabase Auth:
--
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'you@example.com';

-- ---------------------------------------------------------------------------
-- Admins
-- ---------------------------------------------------------------------------

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- Signed-in users can check whether they themselves are an admin.
create policy "Users can see their own admin row"
  on public.admins for select
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

-- ---------------------------------------------------------------------------
-- Content tables
-- ---------------------------------------------------------------------------

create table public.site_settings (
  id smallint primary key default 1 check (id = 1),
  name text not null,
  tagline text not null default '',
  email text not null default '',
  phone text not null default '',
  -- International format, digits only (no +, spaces or leading 0).
  whatsapp text not null default '',
  updated_at timestamptz not null default now()
);

create table public.social_links (
  id bigint generated always as identity primary key,
  label text not null,
  href text not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.page_headers (
  id bigint generated always as identity primary key,
  slug text not null unique,
  eyebrow text not null,
  title text not null,
  intro text not null default '',
  surface text not null default 'epoxy',
  image text,
  image_alt text not null default '',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.services (
  id bigint generated always as identity primary key,
  title text not null,
  description text not null default '',
  tags text[] not null default '{}',
  surface text not null default 'epoxy',
  image text,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.company_values (
  id bigint generated always as identity primary key,
  title text not null,
  detail text not null default '',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.industries (
  id bigint generated always as identity primary key,
  name text not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.process_steps (
  id bigint generated always as identity primary key,
  step text not null,
  title text not null,
  text text not null default '',
  surface text not null default 'epoxy',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.faqs (
  id bigint generated always as identity primary key,
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id bigint generated always as identity primary key,
  name text not null,
  role text not null default '',
  company text not null default '',
  content text not null,
  rating smallint not null default 5 check (rating between 1 and 5),
  avatar text,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.projects (
  id bigint generated always as identity primary key,
  title text not null,
  description text not null default '',
  service text not null default '',
  location text not null default '',
  before_image text not null,
  after_image text not null,
  -- Describes the space; "before"/"after" is appended per image.
  alt text not null default '',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row level security: public read, admin write
-- ---------------------------------------------------------------------------

do $$
declare
  t text;
begin
  foreach t in array array[
    'site_settings', 'social_links', 'page_headers', 'services',
    'company_values', 'industries', 'process_steps', 'faqs',
    'testimonials', 'projects'
  ]
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy "Anyone can read" on public.%I for select to anon, authenticated using (true)', t);
    execute format(
      'create policy "Admins can insert" on public.%I for insert to authenticated with check ((select public.is_admin()))', t);
    execute format(
      'create policy "Admins can update" on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format(
      'create policy "Admins can delete" on public.%I for delete to authenticated using ((select public.is_admin()))', t);
  end loop;
end
$$;

-- ---------------------------------------------------------------------------
-- Media storage: public bucket, admin uploads
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media', 'media', true, 10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
)
on conflict (id) do nothing;

create policy "Admins can upload media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));

create policy "Admins can update media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));

create policy "Admins can delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
