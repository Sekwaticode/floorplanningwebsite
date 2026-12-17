-- Show or hide whole sections of the website from the admin (Page sections).
-- A hidden section disappears from every page it appears on. The rows are
-- fixed: the site only knows the keys below, so the admin can toggle them but
-- not add or remove them. This migration also inserts the rows, so there is
-- nothing to add to seed.sql.

create table public.site_sections (
  id bigint generated always as identity primary key,
  key text not null unique,
  label text not null,
  -- Where the section appears, shown in the admin to explain the switch.
  location text not null default '',
  visible boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.site_sections enable row level security;

create policy "Anyone can read" on public.site_sections
  for select to anon, authenticated using (true);
create policy "Admins can insert" on public.site_sections
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can update" on public.site_sections
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete" on public.site_sections
  for delete to authenticated using ((select public.is_admin()));

insert into public.site_sections (key, label, location, visible, sort_order) values
  ('hero',         'Hero banner',                 'Home',                     true,  10),
  ('about',        'About introduction',          'About',                    true,  20),
  ('values',       'Values',                      'About',                    true,  30),
  ('services',     'Services showcase',           'Home, Services',           true,  40),
  ('projects',     'Projects (before & after)',   'Home, Services',           true,  50),
  ('industries',   'Industries',                  'Home, Industries',         true,  60),
  ('process',      'Process timeline',            'Home, About',              true,  70),
  ('testimonials', 'Testimonials',                'Home, Industries',         false, 80),
  ('faqs',         'FAQs',                        'About, Contact',           true,  90),
  ('cta',          'Call to action (quote banner)', 'Home, About, Services, Industries', true, 100),
  ('contact',      'Contact details banner',      'Contact',                  true,  110)
on conflict (key) do nothing;
