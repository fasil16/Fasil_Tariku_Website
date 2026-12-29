-- ─────────────────────────────────────────────────────────────────────────────
--  LAB DISPATCHES — Supabase Schema, RLS & Storage Policies
--  Run this once in your Supabase Dashboard → SQL Editor.
--  Replace 'YOUR_ADMIN_EMAIL@gmail.com' with the exact email you create in
--  Authentication → Users.
-- ─────────────────────────────────────────────────────────────────────────────

-- 1. Admin allowlist (only emails listed here can write or view drafts)
create table if not exists public.admin_emails (
  email text primary key
);

insert into public.admin_emails (email)
values ('fata41389@gmail.com')
on conflict (email) do nothing;

alter table public.admin_emails enable row level security;

-- Helper function: true only when the signed-in JWT email is allowlisted
create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_emails
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 2. Dispatches table
create table if not exists public.dispatches (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 3 and 140),
  category text not null check (
    category in ('SiT Lab', 'MedTech', 'Award', 'Workshop', 'Milestone', 'Announcement')
  ),
  body text not null check (char_length(trim(body)) between 1 and 4000),
  image_url text,
  image_path text,
  link_url text check (
    link_url is null or link_url ~* '^https?://'
  ),
  link_label text,
  project_id text,
  pinned boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_dispatches_feed
  on public.dispatches (published, pinned desc, created_at desc);

create or replace function public.set_dispatches_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_dispatches_updated_at on public.dispatches;
create trigger trg_dispatches_updated_at
  before update on public.dispatches
  for each row execute function public.set_dispatches_updated_at();

alter table public.dispatches enable row level security;

-- Public read access: published rows only
drop policy if exists "Public can read published dispatches" on public.dispatches;
create policy "Public can read published dispatches"
  on public.dispatches
  for select
  using (published = true or public.is_portfolio_admin());

-- Admin-only writes
drop policy if exists "Admin can insert dispatches" on public.dispatches;
create policy "Admin can insert dispatches"
  on public.dispatches
  for insert
  with check (public.is_portfolio_admin());

drop policy if exists "Admin can update dispatches" on public.dispatches;
create policy "Admin can update dispatches"
  on public.dispatches
  for update
  using (public.is_portfolio_admin())
  with check (public.is_portfolio_admin());

drop policy if exists "Admin can delete dispatches" on public.dispatches;
create policy "Admin can delete dispatches"
  on public.dispatches
  for delete
  using (public.is_portfolio_admin());

-- 3. Public Storage bucket for dispatch photos (≤ 5 MB, JPEG/PNG/WebP)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'dispatch-images',
  'dispatch-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists "Public can view dispatch images" on storage.objects;
create policy "Public can view dispatch images"
  on storage.objects
  for select
  using (bucket_id = 'dispatch-images');

drop policy if exists "Admin can upload dispatch images" on storage.objects;
create policy "Admin can upload dispatch images"
  on storage.objects
  for insert
  with check (bucket_id = 'dispatch-images' and public.is_portfolio_admin());

drop policy if exists "Admin can update dispatch images" on storage.objects;
create policy "Admin can update dispatch images"
  on storage.objects
  for update
  using (bucket_id = 'dispatch-images' and public.is_portfolio_admin());

drop policy if exists "Admin can delete dispatch images" on storage.objects;
create policy "Admin can delete dispatch images"
  on storage.objects
  for delete
  using (bucket_id = 'dispatch-images' and public.is_portfolio_admin());
