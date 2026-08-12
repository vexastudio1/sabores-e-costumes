alter table public.sabores_admins
  add column email text;

alter table public.sabores_admins
  drop constraint sabores_admins_pkey;

alter table public.sabores_admins
  alter column user_id drop not null;

alter table public.sabores_admins
  alter column email set not null;

alter table public.sabores_admins
  add constraint sabores_admins_pkey primary key (email);

create unique index sabores_admins_user_id_idx
  on public.sabores_admins (user_id)
  where user_id is not null;

drop policy if exists "Admins can read their own membership" on public.sabores_admins;
drop policy if exists "Admins can read every highlight" on public.sabores_highlights;
drop policy if exists "Admins can create highlights" on public.sabores_highlights;
drop policy if exists "Admins can update highlights" on public.sabores_highlights;
drop policy if exists "Admins can delete highlights" on public.sabores_highlights;

create policy "Admins can read their own membership"
  on public.sabores_admins
  for select
  to authenticated
  using (lower(email) = lower((select auth.jwt()) ->> 'email'));

create policy "Admins can read every highlight"
  on public.sabores_highlights
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.sabores_admins
      where lower(sabores_admins.email) = lower((select auth.jwt()) ->> 'email')
    )
  );

create policy "Admins can create highlights"
  on public.sabores_highlights
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.sabores_admins
      where lower(sabores_admins.email) = lower((select auth.jwt()) ->> 'email')
    )
    and created_by = (select auth.uid())
  );

create policy "Admins can update highlights"
  on public.sabores_highlights
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.sabores_admins
      where lower(sabores_admins.email) = lower((select auth.jwt()) ->> 'email')
    )
  )
  with check (
    exists (
      select 1
      from public.sabores_admins
      where lower(sabores_admins.email) = lower((select auth.jwt()) ->> 'email')
    )
  );

create policy "Admins can delete highlights"
  on public.sabores_highlights
  for delete
  to authenticated
  using (
    exists (
      select 1
      from public.sabores_admins
      where lower(sabores_admins.email) = lower((select auth.jwt()) ->> 'email')
    )
  );

insert into public.sabores_admins (email)
values ('afonsosantoscs@gmail.com')
on conflict (email) do nothing;
