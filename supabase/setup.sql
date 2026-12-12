-- =====================================================================
--  MILK & PAWS — облачные сохранения (Supabase)
--  Выполни ВЕСЬ этот файл один раз: Supabase → SQL Editor → New query → Run.
--  Скрипт можно запускать повторно: он ничего не удаляет, только обновляет функции.
--
--  Как устроена защита
--  * Таблицы закрыты RLS и закрыты для ролей anon/authenticated целиком:
--    через публичный REST (/rest/v1/mp_profiles) прочитать или записать НИЧЕГО нельзя.
--  * Единственный путь к данным — функции mp_register / mp_push / mp_pull / mp_delete.
--    Они выполняются с правами владельца (SECURITY DEFINER) и каждый раз проверяют
--    пару «ID игрока + секретный код восстановления».
--  * Секретный код хранится только как bcrypt-хеш. После 8 неверных попыток
--    профиль блокируется на 15 минут.
--  * Версия и время записи ставятся на сервере (часы устройства не используются).
--  * Ключ service_role нигде не нужен и в игру не попадает.
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

create schema if not exists mp_private;
revoke all on schema mp_private from public, anon, authenticated;

-- ---------------------------------------------------------------------
--  Таблицы
-- ---------------------------------------------------------------------
create table if not exists public.mp_profiles (
  player_id       text primary key,
  secret_hash     text        not null,
  save_data       jsonb,                              -- актуальное сохранение
  version         bigint      not null default 0,     -- растёт на 1 при каждой записи
  device_id       text,                               -- кто записал последним
  device_label    text,
  failed_attempts int         not null default 0,
  locked_until    timestamptz,
  created_at      timestamptz not null default now(),
  saved_at        timestamptz,                        -- серверное время последней записи
  constraint mp_profiles_id_format
    check (player_id ~ '^MP-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$')
);

-- Страховка: несколько предыдущих версий сохранения (на случай ошибки/«новой игры»).
-- Игра их не читает; владелец проекта может достать их вручную в Table Editor.
create table if not exists public.mp_save_history (
  id            bigint generated always as identity primary key,
  player_id     text        not null references public.mp_profiles(player_id) on delete cascade,
  version       bigint      not null,
  day           int,
  save_data     jsonb       not null,
  device_label  text,
  saved_at      timestamptz,
  archived_at   timestamptz not null default now()
);
create index if not exists mp_save_history_player_idx on public.mp_save_history (player_id, id desc);

-- ---------------------------------------------------------------------
--  RLS: включена, политик «разрешить» нет, явный запрет для anon/authenticated
-- ---------------------------------------------------------------------
alter table public.mp_profiles     enable row level security;
alter table public.mp_save_history enable row level security;

revoke all on public.mp_profiles     from public, anon, authenticated;
revoke all on public.mp_save_history from public, anon, authenticated;

drop policy if exists mp_profiles_deny_all     on public.mp_profiles;
drop policy if exists mp_save_history_deny_all on public.mp_save_history;
create policy mp_profiles_deny_all     on public.mp_profiles     as restrictive for all to anon, authenticated using (false) with check (false);
create policy mp_save_history_deny_all on public.mp_save_history as restrictive for all to anon, authenticated using (false) with check (false);

-- ---------------------------------------------------------------------
--  Внутренние помощники (недоступны из публичного API)
-- ---------------------------------------------------------------------
create or replace function mp_private.ms(t timestamptz)
returns bigint language sql immutable as $$
  select case when t is null then null else (extract(epoch from t) * 1000)::bigint end
$$;

create or replace function mp_private.summary(d jsonb)
returns jsonb language sql immutable as $$
  select case when d is null then null else jsonb_build_object(
    'day',     d #> '{save,day}',
    'money',   d #> '{save,money}',
    'total',   d #> '{save,total}',
    'shiftNo', d #> '{save,shiftNo}',
    'dead',    coalesce(d #> '{save,cat,dead}', 'false'::jsonb)
  ) end
$$;

-- Проверка доступа. Возвращает 'ok' | 'invalid' | 'locked'. Строку блокирует (FOR UPDATE).
-- ВАЖНО: вызывающие функции возвращают jsonb, а не бросают исключения,
-- иначе счётчик неверных попыток откатился бы вместе с транзакцией.
create or replace function mp_private.auth(p_id text, p_secret text)
returns text
language plpgsql security definer
set search_path = public, extensions, pg_temp
as $$
declare
  r   public.mp_profiles%rowtype;
  v_id  text := upper(trim(coalesce(p_id, '')));
  v_sec text := upper(trim(coalesce(p_secret, '')));
begin
  if length(v_sec) = 0 or length(v_sec) > 64 or length(v_id) > 32 then
    perform extensions.crypt('x', extensions.gen_salt('bf', 10));
    return 'invalid';
  end if;

  select * into r from public.mp_profiles where player_id = v_id for update;
  if not found then
    perform extensions.crypt(v_sec, extensions.gen_salt('bf', 10));   -- одинаковое время ответа
    return 'invalid';
  end if;

  if r.locked_until is not null and r.locked_until > now() then
    return 'locked';
  end if;

  if r.secret_hash = extensions.crypt(v_sec, r.secret_hash) then
    if r.failed_attempts > 0 or r.locked_until is not null then
      update public.mp_profiles set failed_attempts = 0, locked_until = null where player_id = v_id;
    end if;
    return 'ok';
  end if;

  update public.mp_profiles
     set failed_attempts = case when failed_attempts + 1 >= 8 then 0 else failed_attempts + 1 end,
         locked_until    = case when failed_attempts + 1 >= 8 then now() + interval '15 minutes' else null end
   where player_id = v_id;
  return 'invalid';
end
$$;

-- Ручная чистка: удаляет профили, в которые так и не записали ни одного сохранения.
-- Запускать при желании вручную или по расписанию (pg_cron):  select mp_private.cleanup();
create or replace function mp_private.cleanup(p_days int default 7)
returns int language plpgsql security definer set search_path = public, pg_temp as $$
declare n int;
begin
  delete from public.mp_profiles where save_data is null and created_at < now() - make_interval(days => p_days);
  get diagnostics n = row_count;
  return n;
end
$$;

-- ---------------------------------------------------------------------
--  Публичные функции (вызываются из игры через /rest/v1/rpc/...)
-- ---------------------------------------------------------------------

-- Регистрация профиля. ID и секрет придумывает игра (криптослучайно), сервер хранит только хеш.
-- Повторный вызов с теми же ID+секретом безопасен (вернёт created=false).
create or replace function public.mp_register(p_id text, p_secret text, p_device text default null, p_label text default null)
returns jsonb
language plpgsql security definer
set search_path = public, extensions, pg_temp
as $$
declare
  v_id  text := upper(trim(coalesce(p_id, '')));
  v_sec text := upper(trim(coalesce(p_secret, '')));
  st text; v bigint;
begin
  if v_id !~ '^MP-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$'
     or v_sec !~ '^[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){3}$' then
    return jsonb_build_object('ok', false, 'error', 'bad_format');
  end if;

  begin
    insert into public.mp_profiles (player_id, secret_hash, device_id, device_label)
    values (v_id, extensions.crypt(v_sec, extensions.gen_salt('bf', 10)), left(p_device, 64), left(p_label, 64));
    return jsonb_build_object('ok', true, 'created', true, 'version', 0, 'server_time', mp_private.ms(now()));
  exception when unique_violation then
    st := mp_private.auth(v_id, v_sec);
    if st = 'ok' then
      select version into v from public.mp_profiles where player_id = v_id;
      return jsonb_build_object('ok', true, 'created', false, 'version', v, 'server_time', mp_private.ms(now()));
    elsif st = 'locked' then
      return jsonb_build_object('ok', false, 'error', 'locked');
    end if;
    return jsonb_build_object('ok', false, 'error', 'id_taken');
  end;
end
$$;

-- Чтение. p_with_data=false — только «мета» (версия, время, краткая сводка) — дёшево.
create or replace function public.mp_pull(p_id text, p_secret text, p_with_data boolean default false)
returns jsonb
language plpgsql security definer
set search_path = public, extensions, pg_temp
as $$
declare
  v_id text := upper(trim(coalesce(p_id, '')));
  st text; r public.mp_profiles%rowtype; res jsonb;
begin
  st := mp_private.auth(v_id, p_secret);
  if st = 'locked' then return jsonb_build_object('ok', false, 'error', 'locked'); end if;
  if st <> 'ok'    then return jsonb_build_object('ok', false, 'error', 'invalid_credentials'); end if;

  select * into r from public.mp_profiles where player_id = v_id;
  res := jsonb_build_object(
    'ok', true,
    'has_save', r.save_data is not null,
    'version', r.version,
    'saved_at', mp_private.ms(r.saved_at),
    'device_id', r.device_id,
    'device_label', r.device_label,
    'summary', mp_private.summary(r.save_data),
    'server_time', mp_private.ms(now())
  );
  if p_with_data then res := res || jsonb_build_object('data', r.save_data); end if;
  return res;
end
$$;

-- Запись с контролем версии.
--   p_base  — версия облака, на которой основано сохранение этого устройства.
--   Если в облаке версия другая (кто-то записал раньше) и p_force=false → 'conflict', ничего не меняется.
--   p_force=true используется только после явного выбора игрока «оставить это устройство».
create or replace function public.mp_push(
  p_id text, p_secret text, p_device text, p_label text,
  p_base bigint, p_data jsonb, p_force boolean default false)
returns jsonb
language plpgsql security definer
set search_path = public, extensions, pg_temp
as $$
declare
  v_id text := upper(trim(coalesce(p_id, '')));
  st text; r public.mp_profiles%rowtype; nv bigint; d_old text; d_new text; dnum int;
begin
  st := mp_private.auth(v_id, p_secret);
  if st = 'locked' then return jsonb_build_object('ok', false, 'error', 'locked'); end if;
  if st <> 'ok'    then return jsonb_build_object('ok', false, 'error', 'invalid_credentials'); end if;

  if p_data is null or jsonb_typeof(p_data) <> 'object'
     or jsonb_typeof(p_data -> 'save') is distinct from 'object' then
    return jsonb_build_object('ok', false, 'error', 'bad_data');
  end if;
  if length(p_data::text) > 1500000 then
    return jsonb_build_object('ok', false, 'error', 'too_large');
  end if;

  select * into r from public.mp_profiles where player_id = v_id;   -- строка уже заблокирована в auth()

  if not coalesce(p_force, false) and r.version <> coalesce(p_base, 0) then
    return jsonb_build_object(
      'ok', false, 'error', 'conflict',
      'version', r.version, 'saved_at', mp_private.ms(r.saved_at),
      'device_id', r.device_id, 'device_label', r.device_label,
      'summary', mp_private.summary(r.save_data), 'server_time', mp_private.ms(now()));
  end if;

  -- страховка: архивируем прежнее сохранение при смене дня или не чаще раза в 30 минут
  if r.save_data is not null then
    d_old := r.save_data #>> '{save,day}';
    d_new := p_data #>> '{save,day}';
    if d_old is distinct from d_new
       or not exists (select 1 from public.mp_save_history h
                       where h.player_id = v_id and h.archived_at > now() - interval '30 minutes') then
      dnum := case when d_old ~ '^[0-9]{1,6}$' then d_old::int end;
      insert into public.mp_save_history (player_id, version, day, save_data, device_label, saved_at)
      values (v_id, r.version, dnum, r.save_data, r.device_label, r.saved_at);
      -- храним 5 последних + одну «самую продвинутую» (по дню)
      delete from public.mp_save_history h
       where h.player_id = v_id
         and h.id not in (select id from public.mp_save_history where player_id = v_id order by id desc limit 5)
         and h.id <> coalesce((select id from public.mp_save_history where player_id = v_id order by day desc nulls last, id desc limit 1), -1);
    end if;
  end if;

  nv := r.version + 1;
  update public.mp_profiles
     set save_data = p_data, version = nv, saved_at = now(),
         device_id = left(p_device, 64), device_label = left(p_label, 64)
   where player_id = v_id;

  return jsonb_build_object('ok', true, 'version', nv, 'saved_at', mp_private.ms(now()), 'server_time', mp_private.ms(now()));
end
$$;

-- Полное удаление облачной копии (кнопка в настройках игры).
create or replace function public.mp_delete(p_id text, p_secret text)
returns jsonb
language plpgsql security definer
set search_path = public, extensions, pg_temp
as $$
declare v_id text := upper(trim(coalesce(p_id, ''))); st text;
begin
  st := mp_private.auth(v_id, p_secret);
  if st = 'locked' then return jsonb_build_object('ok', false, 'error', 'locked'); end if;
  if st <> 'ok'    then return jsonb_build_object('ok', false, 'error', 'invalid_credentials'); end if;
  delete from public.mp_profiles where player_id = v_id;   -- история удалится каскадом
  return jsonb_build_object('ok', true);
end
$$;

-- ---------------------------------------------------------------------
--  Права на вызов: только четыре публичные функции
-- ---------------------------------------------------------------------
revoke all on function public.mp_register(text, text, text, text)                        from public;
revoke all on function public.mp_pull(text, text, boolean)                               from public;
revoke all on function public.mp_push(text, text, text, text, bigint, jsonb, boolean)    from public;
revoke all on function public.mp_delete(text, text)                                      from public;
grant execute on function public.mp_register(text, text, text, text)                     to anon, authenticated;
grant execute on function public.mp_pull(text, text, boolean)                            to anon, authenticated;
grant execute on function public.mp_push(text, text, text, text, bigint, jsonb, boolean) to anon, authenticated;
grant execute on function public.mp_delete(text, text)                                   to anon, authenticated;

notify pgrst, 'reload schema';
