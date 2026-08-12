create table public.sabores_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.sabores_highlights (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 2 and 80),
  description text not null check (char_length(description) between 2 and 220),
  category_slug text not null check (
    category_slug in (
      'bacalhau',
      'fruta-legumes',
      'azeites-vinhos',
      'granel',
      'queijos-charcutaria',
      'mercearia'
    )
  ),
  availability_label text not null default 'Disponibilidade variável — confirme em loja.'
    check (char_length(availability_label) between 2 and 120),
  is_published boolean not null default false,
  sort_order smallint not null default 0 check (sort_order between 0 and 100),
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index sabores_highlights_public_order_idx
  on public.sabores_highlights (is_published, sort_order, updated_at desc);

alter table public.sabores_admins enable row level security;
alter table public.sabores_highlights enable row level security;

revoke all on table public.sabores_admins from anon, authenticated;
revoke all on table public.sabores_highlights from anon, authenticated;

grant select on table public.sabores_admins to authenticated;
grant select on table public.sabores_highlights to anon, authenticated;
grant insert, update, delete on table public.sabores_highlights to authenticated;
grant usage, select on sequence public.sabores_highlights_id_seq to authenticated;

create policy "Admins can read their own membership"
  on public.sabores_admins
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Published highlights are public"
  on public.sabores_highlights
  for select
  to anon
  using (is_published = true);

create policy "Admins can read every highlight"
  on public.sabores_highlights
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.sabores_admins
      where sabores_admins.user_id = (select auth.uid())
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
      where sabores_admins.user_id = (select auth.uid())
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
      where sabores_admins.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.sabores_admins
      where sabores_admins.user_id = (select auth.uid())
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
      where sabores_admins.user_id = (select auth.uid())
    )
  );

insert into public.sabores_highlights
  (title, description, category_slug, availability_label, is_published, sort_order, created_by)
values
  (
    'Bacalhau para os pratos de sempre',
    'Diferentes cortes para preparar receitas tradicionais e refeições em família.',
    'bacalhau',
    'Seleção representativa — confirme a disponibilidade em loja.',
    true,
    10,
    null
  ),
  (
    'Fruta e legumes da época',
    'Cores e sabores sazonais para completar as compras da semana.',
    'fruta-legumes',
    'A variedade muda ao longo da época.',
    true,
    20,
    null
  ),
  (
    'Essenciais para a despensa',
    'Produtos práticos para as refeições e necessidades do dia a dia.',
    'mercearia',
    'Disponibilidade variável — confirme em loja.',
    true,
    30,
    null
  );
