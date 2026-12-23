-- Run once in Supabase: SQL Editor → New query → paste all of this → Run.
--
-- Safe to run inside an EXISTING project (for example IlukPracticals):
-- every table, function, bucket and policy here starts with "portfolio",
-- so nothing of the other app is read, changed or replaced.
--
-- Before running, put your admin email on the last line.

-- 1. Who may edit the portfolio. Only emails listed here can change it.
create table if not exists public.portfolio_admins (
  email text primary key
);
alter table public.portfolio_admins enable row level security;
-- No policies: nobody can read or change this table through the API.

create or replace function public.portfolio_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.portfolio_admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
grant execute on function public.portfolio_is_admin() to anon, authenticated;

-- 2. Site content: one row per section (profile, experience, projects, ...).
create table if not exists public.portfolio_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.portfolio_content enable row level security;

drop policy if exists "portfolio content is public" on public.portfolio_content;
create policy "portfolio content is public" on public.portfolio_content
  for select using (true);

drop policy if exists "portfolio admins write content" on public.portfolio_content;
create policy "portfolio admins write content" on public.portfolio_content
  for all to authenticated
  using (public.portfolio_is_admin()) with check (public.portfolio_is_admin());

-- 3. Contact form messages: anyone can send, only the admin can read or delete.
create table if not exists public.portfolio_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  body text not null check (char_length(body) between 1 and 5000),
  created_at timestamptz not null default now()
);
alter table public.portfolio_messages enable row level security;

drop policy if exists "portfolio anyone can send" on public.portfolio_messages;
create policy "portfolio anyone can send" on public.portfolio_messages
  for insert to anon, authenticated with check (true);

drop policy if exists "portfolio admins read messages" on public.portfolio_messages;
create policy "portfolio admins read messages" on public.portfolio_messages
  for select to authenticated using (public.portfolio_is_admin());

drop policy if exists "portfolio admins delete messages" on public.portfolio_messages;
create policy "portfolio admins delete messages" on public.portfolio_messages
  for delete to authenticated using (public.portfolio_is_admin());

-- 4. File storage for photos, project images and your CV (public to read).
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true;

drop policy if exists "portfolio admins upload media" on storage.objects;
create policy "portfolio admins upload media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'portfolio-media' and public.portfolio_is_admin());

drop policy if exists "portfolio admins update media" on storage.objects;
create policy "portfolio admins update media" on storage.objects
  for update to authenticated
  using (bucket_id = 'portfolio-media' and public.portfolio_is_admin());

drop policy if exists "portfolio admins delete media" on storage.objects;
create policy "portfolio admins delete media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'portfolio-media' and public.portfolio_is_admin());

-- 5. Make yourself the admin. Replace the email with the one you sign in with.
insert into public.portfolio_admins (email) values ('YOUR-EMAIL@example.com')
on conflict do nothing;
