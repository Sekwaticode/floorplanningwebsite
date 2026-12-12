-- Optional photo for each process step. When empty, the site shows the
-- generated surface texture (the `surface` column) instead.
alter table public.process_steps
  add column image text,
  add column image_alt text not null default '';
