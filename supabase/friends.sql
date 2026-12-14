-- =====================================================================
--  Milk & Paws — друзья и личные сообщения.
--  Запускать ПОСЛЕ setup.sql: Supabase → SQL Editor → вставить → Run.
--  Безопасно запускать повторно.
--
--  * У игрока есть публичный код друга FR-XXXX-XXXX. Он НЕ связан с ID облачного
--    сохранения и секретом: код можно показывать другим, сохранение он не открывает.
--  * Секрет проверяется один раз (mp_login) и меняется на временный токен (12 часов).
--    Остальные функции работают по токену — это быстро и не дёргает bcrypt.
--  * Таблицы закрыты (RLS без политик): всё идёт только через функции.
--  * Лимиты: сообщение до 200 символов, не чаще 1 в секунду и 20 в минуту,
--    не больше 30 входящих заявок, не больше 100 друзей. Блокировка и жалобы.
-- =====================================================================

create table if not exists public.mp_social (
  player_id  text primary key references public.mp_profiles(player_id) on delete cascade,
  code       text not null unique check (code ~ '^FR-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$'),
  nick       text not null default 'Кот',
  updated_at timestamptz not null default now()
);

create table if not exists public.mp_sessions (
  token_hash text primary key,
  player_id  text not null references public.mp_profiles(player_id) on delete cascade,
  expires_at timestamptz not null
);
create index if not exists mp_sessions_exp on public.mp_sessions(expires_at);

-- пара хранится упорядоченно: a < b
create table if not exists public.mp_friends (
  a         text not null references public.mp_profiles(player_id) on delete cascade,
  b         text not null references public.mp_profiles(player_id) on delete cascade,
  status    text not null check (status in ('pending','accepted')),
  requester text not null,
  created_at timestamptz not null default now(),
  primary key (a, b),
  check (a < b)
);
create index if not exists mp_friends_b on public.mp_friends(b);

create table if not exists public.mp_messages (
  id         bigint generated always as identity primary key,
  from_id    text not null references public.mp_profiles(player_id) on delete cascade,
  to_id      text not null references public.mp_profiles(player_id) on delete cascade,
  body       text not null check (char_length(body) between 1 and 200),
  created_at timestamptz not null default now()
);
create index if not exists mp_messages_to  on public.mp_messages(to_id, id);
create index if not exists mp_messages_from on public.mp_messages(from_id, created_at);

create table if not exists public.mp_blocks (
  blocker text not null references public.mp_profiles(player_id) on delete cascade,
  blocked text not null references public.mp_profiles(player_id) on delete cascade,
  primary key (blocker, blocked)
);

create table if not exists public.mp_reports (
  id         bigint generated always as identity primary key,
  reporter   text not null,
  reported   text not null,
  reason     text,
  last_text  text,
  created_at timestamptz not null default now()
);

alter table public.mp_social   enable row level security;
alter table public.mp_sessions enable row level security;
alter table public.mp_friends  enable row level security;
alter table public.mp_messages enable row level security;
alter table public.mp_blocks   enable row level security;
alter table public.mp_reports  enable row level security;
revoke all on public.mp_social, public.mp_sessions, public.mp_friends,
              public.mp_messages, public.mp_blocks, public.mp_reports from public, anon, authenticated;

-- ---------- внутренние помощники ----------
create or replace function mp_private.tok(p_token text)
returns text language plpgsql security definer
set search_path = public, extensions, pg_temp as $$
declare v text;
begin
  if p_token is null or length(p_token) < 20 or length(p_token) > 80 then return null; end if;
  select player_id into v from public.mp_sessions
   where token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex') and expires_at > now();
  return v;
end $$;

create or replace function mp_private.rand_code()
returns text language plpgsql as $$
declare a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; s text := 'FR-'; i int;
begin
  for i in 1..8 loop
    s := s || substr(a, 1 + floor(random() * 32)::int, 1);
    if i = 4 then s := s || '-'; end if;
  end loop;
  return s;
end $$;

create or replace function mp_private.by_code(p_code text)
returns text language sql security definer set search_path = public, pg_temp as $$
  select player_id from public.mp_social where code = upper(trim(coalesce(p_code, '')));
$$;

-- грубый фильтр мата/спама на сервере (клиент фильтрует тоже)
create or replace function mp_private.clean(t text)
returns text language plpgsql immutable as $$
declare s text := regexp_replace(coalesce(t, ''), '[[:cntrl:]]+', ' ', 'g');
begin
  s := regexp_replace(s, '\s+', ' ', 'g');
  s := regexp_replace(s, '(https?://|www\.)\S+', '[ссылка]', 'gi');
  s := regexp_replace(s, '(хуй|хуе|хуи|пизд|ебан|ебат|ебал|блят|бляд|сука|сучка|мудак|залуп|fuck|shit|bitch)[а-яёa-z]*', '***', 'gi');
  return btrim(left(s, 200));
end $$;

-- ---------- вход: секрет -> токен + код друга ----------
create or replace function public.mp_login(p_id text, p_secret text, p_nick text default 'Кот')
returns jsonb language plpgsql security definer
set search_path = public, extensions, pg_temp as $$
declare
  v_id text := upper(trim(coalesce(p_id, ''))); st text; v_tok text; v_code text; n int := 0;
  v_nick text := left(btrim(regexp_replace(coalesce(p_nick, 'Кот'), '[[:cntrl:]]+', '', 'g')), 12);
begin
  st := mp_private.auth(v_id, p_secret);
  if st = 'locked' then return jsonb_build_object('ok', false, 'error', 'locked'); end if;
  if st <> 'ok'    then return jsonb_build_object('ok', false, 'error', 'invalid_credentials'); end if;
  if v_nick = '' then v_nick := 'Кот'; end if;

  select code into v_code from public.mp_social where player_id = v_id;
  if v_code is null then
    loop
      v_code := mp_private.rand_code(); n := n + 1;
      begin
        insert into public.mp_social(player_id, code, nick) values (v_id, v_code, v_nick);
        exit;
      exception when unique_violation then
        if n > 20 then return jsonb_build_object('ok', false, 'error', 'server'); end if;
      end;
    end loop;
  else
    update public.mp_social set nick = v_nick, updated_at = now() where player_id = v_id;
  end if;

  delete from public.mp_sessions where expires_at < now();
  v_tok := encode(extensions.gen_random_bytes(24), 'hex');
  insert into public.mp_sessions(token_hash, player_id, expires_at)
  values (encode(extensions.digest(v_tok, 'sha256'), 'hex'), v_id, now() + interval '12 hours');
  return jsonb_build_object('ok', true, 'token', v_tok, 'code', v_code, 'nick', v_nick);
end $$;

-- ---------- заявка в друзья по коду ----------
create or replace function public.mp_friend_request(p_token text, p_code text)
returns jsonb language plpgsql security definer
set search_path = public, extensions, pg_temp as $$
declare me text := mp_private.tok(p_token); o text; x public.mp_friends%rowtype; v_a text; v_b text;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad_token'); end if;
  o := mp_private.by_code(p_code);
  if o is null then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if o = me then return jsonb_build_object('ok', false, 'error', 'self'); end if;
  -- заблокировавшему не сообщаем о блокировке
  if exists (select 1 from public.mp_blocks where blocker = o and blocked = me) then
    return jsonb_build_object('ok', true, 'state', 'pending');
  end if;
  if exists (select 1 from public.mp_blocks where blocker = me and blocked = o) then
    delete from public.mp_blocks where blocker = me and blocked = o;
  end if;
  v_a := least(me, o); v_b := greatest(me, o);
  select * into x from public.mp_friends where mp_friends.a = v_a and mp_friends.b = v_b;
  if found then
    if x.status = 'accepted' then return jsonb_build_object('ok', true, 'state', 'friends'); end if;
    if x.requester <> me then
      update public.mp_friends set status = 'accepted' where mp_friends.a = v_a and mp_friends.b = v_b;
      return jsonb_build_object('ok', true, 'state', 'friends');
    end if;
    return jsonb_build_object('ok', true, 'state', 'pending');
  end if;
  if (select count(*) from public.mp_friends where status = 'pending' and requester <> o
        and (mp_friends.a = o or mp_friends.b = o)) >= 30 then
    return jsonb_build_object('ok', false, 'error', 'too_many');
  end if;
  if (select count(*) from public.mp_friends where status = 'accepted' and (mp_friends.a = me or mp_friends.b = me)) >= 100 then
    return jsonb_build_object('ok', false, 'error', 'limit');
  end if;
  if (select count(*) from public.mp_friends where requester = me and status = 'pending') >= 30 then
    return jsonb_build_object('ok', false, 'error', 'too_many');
  end if;
  insert into public.mp_friends(a, b, status, requester) values (v_a, v_b, 'pending', me);
  return jsonb_build_object('ok', true, 'state', 'pending');
end $$;

-- ---------- ответ на заявку / удаление ----------
create or replace function public.mp_friend_answer(p_token text, p_code text, p_action text)
returns jsonb language plpgsql security definer
set search_path = public, extensions, pg_temp as $$
declare me text := mp_private.tok(p_token); o text; v_a text; v_b text;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad_token'); end if;
  o := mp_private.by_code(p_code);
  if o is null then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  v_a := least(me, o); v_b := greatest(me, o);
  if p_action = 'accept' then
    update public.mp_friends set status = 'accepted'
     where mp_friends.a = v_a and mp_friends.b = v_b and status = 'pending' and requester <> me;
  elsif p_action in ('decline', 'remove') then
    delete from public.mp_friends where mp_friends.a = v_a and mp_friends.b = v_b;
  else
    return jsonb_build_object('ok', false, 'error', 'bad_action');
  end if;
  return jsonb_build_object('ok', true);
end $$;

-- ---------- список: друзья, входящие, число непрочитанных ----------
create or replace function public.mp_friend_list(p_token text)
returns jsonb language plpgsql security definer
set search_path = public, extensions, pg_temp as $$
declare me text := mp_private.tok(p_token); fr jsonb; inc jsonb; bl jsonb;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad_token'); end if;
  select coalesce(jsonb_agg(jsonb_build_object('code', s.code, 'nick', s.nick) order by s.nick), '[]') into fr
    from public.mp_friends f
    join public.mp_social s on s.player_id = case when f.a = me then f.b else f.a end
   where f.status = 'accepted' and (f.a = me or f.b = me)
     and not exists (select 1 from public.mp_blocks k where k.blocker = me and k.blocked = s.player_id);
  select coalesce(jsonb_agg(jsonb_build_object('code', s.code, 'nick', s.nick)), '[]') into inc
    from public.mp_friends f
    join public.mp_social s on s.player_id = f.requester
   where f.status = 'pending' and f.requester <> me and (f.a = me or f.b = me)
     and not exists (select 1 from public.mp_blocks k where k.blocker = me and k.blocked = s.player_id);
  select coalesce(jsonb_agg(jsonb_build_object('code', s.code, 'nick', s.nick)), '[]') into bl
    from public.mp_blocks k join public.mp_social s on s.player_id = k.blocked where k.blocker = me;
  return jsonb_build_object('ok', true, 'friends', fr, 'incoming', inc, 'blocked', bl);
end $$;

-- ---------- отправка сообщения (только друзьям) ----------
create or replace function public.mp_msg_send(p_token text, p_code text, p_text text)
returns jsonb language plpgsql security definer
set search_path = public, extensions, pg_temp as $$
declare me text := mp_private.tok(p_token); o text; t text; nid bigint;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad_token'); end if;
  o := mp_private.by_code(p_code);
  if o is null then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if not exists (select 1 from public.mp_friends where a = least(me, o) and b = greatest(me, o) and status = 'accepted') then
    return jsonb_build_object('ok', false, 'error', 'not_friends');
  end if;
  if exists (select 1 from public.mp_blocks where blocker = me and blocked = o) then
    return jsonb_build_object('ok', false, 'error', 'blocked');
  end if;
  t := mp_private.clean(p_text);
  if t = '' then return jsonb_build_object('ok', false, 'error', 'empty'); end if;
  if exists (select 1 from public.mp_messages where from_id = me and created_at > now() - interval '1 second') then
    return jsonb_build_object('ok', false, 'error', 'slow');
  end if;
  if (select count(*) from public.mp_messages where from_id = me and created_at > now() - interval '1 minute') >= 20 then
    return jsonb_build_object('ok', false, 'error', 'slow');
  end if;
  -- заблокировавшему сообщение «доставляется» в пустоту
  if exists (select 1 from public.mp_blocks where blocker = o and blocked = me) then
    return jsonb_build_object('ok', true, 'id', 0, 'text', t);
  end if;
  insert into public.mp_messages(from_id, to_id, body) values (me, o, t) returning id into nid;
  return jsonb_build_object('ok', true, 'id', nid, 'text', t);
end $$;

-- ---------- новые сообщения (входящие с id > p_after) ----------
create or replace function public.mp_msg_fetch(p_token text, p_after bigint default 0)
returns jsonb language plpgsql security definer
set search_path = public, extensions, pg_temp as $$
declare me text := mp_private.tok(p_token); r jsonb;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad_token'); end if;
  select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'from', s.code, 'text', m.body,
           't', floor(extract(epoch from m.created_at) * 1000)) order by m.id), '[]') into r
    from (select * from public.mp_messages
           where to_id = me and id > greatest(coalesce(p_after, 0), 0)
             and created_at > now() - interval '30 days'
           order by id limit 100) m
    join public.mp_social s on s.player_id = m.from_id
   where not exists (select 1 from public.mp_blocks k where k.blocker = me and k.blocked = m.from_id);
  return jsonb_build_object('ok', true, 'msgs', r);
end $$;

-- ---------- блокировка / жалоба ----------
create or replace function public.mp_block(p_token text, p_code text, p_on boolean default true)
returns jsonb language plpgsql security definer
set search_path = public, extensions, pg_temp as $$
declare me text := mp_private.tok(p_token); o text;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad_token'); end if;
  o := mp_private.by_code(p_code);
  if o is null or o = me then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if p_on then
    insert into public.mp_blocks(blocker, blocked) values (me, o) on conflict do nothing;
    delete from public.mp_friends where a = least(me, o) and b = greatest(me, o);
  else
    delete from public.mp_blocks where blocker = me and blocked = o;
  end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.mp_report(p_token text, p_code text, p_reason text default null)
returns jsonb language plpgsql security definer
set search_path = public, extensions, pg_temp as $$
declare me text := mp_private.tok(p_token); o text; lt text;
begin
  if me is null then return jsonb_build_object('ok', false, 'error', 'bad_token'); end if;
  o := mp_private.by_code(p_code);
  if o is null or o = me then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;
  if (select count(*) from public.mp_reports where reporter = me and created_at > now() - interval '1 day') >= 10 then
    return jsonb_build_object('ok', false, 'error', 'slow');
  end if;
  select body into lt from public.mp_messages where from_id = o and to_id = me order by id desc limit 1;
  insert into public.mp_reports(reporter, reported, reason, last_text)
  values (me, o, left(coalesce(p_reason, ''), 100), lt);
  return jsonb_build_object('ok', true);
end $$;

-- старые сообщения можно чистить вручную:  select mp_private.cleanup_social();
create or replace function mp_private.cleanup_social(p_days int default 30)
returns void language sql security definer set search_path = public, pg_temp as $$
  delete from public.mp_messages where created_at < now() - make_interval(days => p_days);
  delete from public.mp_sessions where expires_at < now();
$$;

-- ---------- права ----------
revoke all on function public.mp_login(text, text, text)              from public;
revoke all on function public.mp_friend_request(text, text)           from public;
revoke all on function public.mp_friend_answer(text, text, text)      from public;
revoke all on function public.mp_friend_list(text)                    from public;
revoke all on function public.mp_msg_send(text, text, text)           from public;
revoke all on function public.mp_msg_fetch(text, bigint)              from public;
revoke all on function public.mp_block(text, text, boolean)           from public;
revoke all on function public.mp_report(text, text, text)             from public;
grant execute on function public.mp_login(text, text, text)           to anon, authenticated;
grant execute on function public.mp_friend_request(text, text)        to anon, authenticated;
grant execute on function public.mp_friend_answer(text, text, text)   to anon, authenticated;
grant execute on function public.mp_friend_list(text)                 to anon, authenticated;
grant execute on function public.mp_msg_send(text, text, text)        to anon, authenticated;
grant execute on function public.mp_msg_fetch(text, bigint)           to anon, authenticated;
grant execute on function public.mp_block(text, text, boolean)        to anon, authenticated;
grant execute on function public.mp_report(text, text, text)          to anon, authenticated;
