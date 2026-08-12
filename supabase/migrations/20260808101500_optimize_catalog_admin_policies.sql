drop policy if exists "Admins can read their own membership" on public.sabores_admins;
drop policy if exists "Admins can read their membership" on public.sabores_admins;
drop policy if exists "Admins can read every highlight" on public.sabores_highlights;
drop policy if exists "Admins can read highlights" on public.sabores_highlights;
drop policy if exists "Admins can create highlights" on public.sabores_highlights;
drop policy if exists "Admins can insert highlights" on public.sabores_highlights;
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
