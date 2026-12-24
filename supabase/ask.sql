-- «Спроси матрицу»: счётчик вопросов в день, чтобы бесплатный дневной запас ИИ не потратил кто-то один.
-- Запускается один раз в Supabase → SQL Editor. Повторный запуск ничего не ломает.
-- Лимиты в день: 30 вопросов на человека, 300 на всех. Менять здесь и запускать снова.
create table if not exists public.ask_log (
  day date not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  n int not null default 0,
  primary key (day, user_id)
);
alter table public.ask_log enable row level security;
revoke all on public.ask_log from public, anon, authenticated; -- правил нет: напрямую таблица закрыта для всех

-- Засчитать один вопрос. Возвращает, сколько осталось; -1 личный лимит, -2 общий лимит.
create or replace function public.ask_use()
returns int
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  d date := (now() at time zone 'Asia/Tashkent')::date;
  mine int;
  total int;
begin
  if me is null then raise exception 'not signed in'; end if;
  perform pg_advisory_xact_lock(hashtext('ask_use'));
  select coalesce(sum(n), 0) into total from public.ask_log where day = d;
  select coalesce(max(n), 0) into mine from public.ask_log where day = d and user_id = me;
  if mine >= 30 then return -1; end if;
  if total >= 300 then return -2; end if;
  insert into public.ask_log (day, user_id, n) values (d, me, 1)
  on conflict (day, user_id) do update set n = public.ask_log.n + 1;
  return 29 - mine;
end $$;
revoke all on function public.ask_use() from public, anon;
grant execute on function public.ask_use() to authenticated;
