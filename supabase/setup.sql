-- «Мой 2027»: база для входа и синхронизации.
-- Запускается один раз: Supabase → SQL Editor → New query → вставить всё → Run.
-- Повторный запуск ничего не ломает.

-- 1. Разделы данных: одна строка на раздел (goals, habits, days…) у каждого человека.
create table if not exists public.sections (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null,
  ts bigint not null default 0,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, name)
);

alter table public.sections enable row level security;

-- Новые проекты Supabase не открывают таблицы API сами: даём доступ только вошедшим (анонимам — ничего).
grant select, insert, update, delete on public.sections to authenticated;
revoke all on public.sections from anon;

drop policy if exists "own rows: read" on public.sections;
drop policy if exists "own rows: insert" on public.sections;
drop policy if exists "own rows: update" on public.sections;
drop policy if exists "own rows: delete" on public.sections;
create policy "own rows: read" on public.sections for select to authenticated using (user_id = auth.uid());
create policy "own rows: insert" on public.sections for insert to authenticated with check (user_id = auth.uid());
create policy "own rows: update" on public.sections for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own rows: delete" on public.sections for delete to authenticated using (user_id = auth.uid());

-- 2. Запись раздела: сохраняется, только если она новее той, что уже в базе
--    (last-write-wins по ts, так старое устройство не затрёт свежие данные).
create or replace function public.put_section(p_name text, p_ts bigint, p_data jsonb)
returns bigint
language plpgsql
security invoker
set search_path = public
as $$
declare cur bigint;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into public.sections (user_id, name, ts, data)
  values (auth.uid(), p_name, p_ts, p_data)
  on conflict (user_id, name) do update
    set ts = excluded.ts, data = excluded.data, updated_at = now()
    where public.sections.ts < excluded.ts;
  select ts into cur from public.sections where user_id = auth.uid() and name = p_name;
  return cur;
end $$;

revoke all on function public.put_section(text, bigint, jsonb) from public, anon;
grant execute on function public.put_section(text, bigint, jsonb) to authenticated;

-- 3. Фото и видео: закрытое хранилище, у каждого своя папка <id пользователя>/…
insert into storage.buckets (id, name, public, file_size_limit)
values ('photos', 'photos', false, 26214400)
on conflict (id) do nothing;

drop policy if exists "own photos: read" on storage.objects;
drop policy if exists "own photos: insert" on storage.objects;
drop policy if exists "own photos: update" on storage.objects;
drop policy if exists "own photos: delete" on storage.objects;
create policy "own photos: read" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own photos: insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own photos: update" on storage.objects for update to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own photos: delete" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
