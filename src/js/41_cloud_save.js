/* ===================== ☁️ ОБЛАЧНЫЕ СОХРАНЕНИЯ (Supabase) =====================
   Что делает файл:
   * Даёт каждому игроку ID вида MP-8K29-X7QA и секретный код восстановления (создаются при первом запуске).
   * Копирует ТОТ ЖЕ JSON, что игра пишет в localStorage (см. buildSave/save в 01_special_guests.js), в облако.
     Старая система не заменена: localStorage остаётся главным хранилищем, облако — его копия.
   * Очередь отправки: debounce + пауза между запросами, повтор при отсутствии сети, отправка при сворачивании.
   * Контроль версий: сервер знает номер версии; запись, основанная на устаревшей версии, отклоняется (конфликт).
   * Окна: восстановление сохранения, конфликт, «в облаке новее». Локальное сохранение никогда не
     заменяется без подтверждения и без резервной копии (localStorage['milkpaws_cloudbackup_*']).
   Все настройки подключения лежат в cloud-config.js (адрес проекта и публичный ключ). Секретных ключей здесь нет. */

var CLOUD_CFG = (typeof window.MP_CLOUD_CONFIG === 'object' && window.MP_CLOUD_CONFIG) || {};
var CLOUD_URL = String(CLOUD_CFG.SUPABASE_URL || '').replace(/\/+$/, '');
var CLOUD_ANON = String(CLOUD_CFG.SUPABASE_ANON_KEY || '');
var CLOUD_OK = /^https:\/\/[^\s\/]+/.test(CLOUD_URL) && CLOUD_ANON.length > 20;
var CLOUD_META_KEY = 'mp_cloud_v1', CLOUD_BK = 'milkpaws_cloudbackup_', CLOUD_SCHEMA = 10;
var CLOUD_MIG = {};   /* миграции формата: CLOUD_MIG[N] = function(save){ ...; return save; } превращает схему N в N+1 */
var CLOUD = {frozen: false, busy: false, busyP: null, again: false, timer: 0, timerAt: 0, lastPushAt: 0, fail: 0, err: '', lastRaw: null, lastSig: null, remote: null, notified: '', uiAt: 0, stop: false};
var CM = null;   /* метаданные облака этого устройства (хранятся отдельно от сохранения игры) */

/* ---------- утилиты ---------- */
function cHash(s){   /* cyrb53: быстрый некриптографический хеш, нужен только чтобы понять «изменилось ли» */
  var h1 = 0xdeadbeef, h2 = 0x41c6ce57, c;
  for(var i = 0; i < s.length; i++){ c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36) + ':' + s.length;
}
var C_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   /* 32 символа без похожих 0/O и 1/I: байт & 31 без перекоса */
function cRand(n){
  var b = new Uint8Array(n), out = '', i;
  try{ window.crypto.getRandomValues(b); }catch(e){ for(i = 0; i < n; i++) b[i] = Math.floor(Math.random() * 256); }
  for(i = 0; i < n; i++) out += C_ALPHA.charAt(b[i] & 31);
  return out;
}
function cGenId(){ return 'MP-' + cRand(4) + '-' + cRand(4); }
function cGenSecret(){ return cRand(4) + '-' + cRand(4) + '-' + cRand(4) + '-' + cRand(4); }
function cNormId(s){
  var t = String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if(t.length === 10 && t.indexOf('MP') === 0) t = t.slice(2);
  if(!/^[A-HJ-NP-Z2-9]{8}$/.test(t)) return '';
  return 'MP-' + t.slice(0, 4) + '-' + t.slice(4);
}
function cNormSecret(s){
  var t = String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if(!/^[A-HJ-NP-Z2-9]{16}$/.test(t)) return '';
  return t.slice(0, 4) + '-' + t.slice(4, 8) + '-' + t.slice(8, 12) + '-' + t.slice(12);
}
function cFmtTime(ms){
  if(!ms) return '—';
  var d = new Date(ms), p = function(n){ return ('0' + n).slice(-2); };
  return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
function cDeviceLabel(){
  var u = navigator.userAgent || '', os = /Android/i.test(u) ? 'Android' : /iPhone|iPad|iPod/i.test(u) ? 'iOS' : /Windows/i.test(u) ? 'Windows' : /Mac OS/i.test(u) ? 'macOS' : /Linux/i.test(u) ? 'Linux' : '';
  var br = /; wv\)|Version\/[\d.]+ Chrome|\bwv\b/i.test(u) && /Android/i.test(u) ? 'APK' : /Firefox\//i.test(u) ? 'Firefox' : /Edg\//i.test(u) ? 'Edge' : /OPR\//i.test(u) ? 'Opera' : /Chrome\//i.test(u) ? 'Chrome' : /Safari\//i.test(u) ? 'Safari' : 'Браузер';
  return (br + (os ? ' · ' + os : '')).slice(0, 40);
}
function cEsc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
function cSumText(s){
  if(!s) return 'нет данных';
  var a = ['День ' + (s.day != null ? s.day : '?'), '◈ ' + (s.money != null ? Math.round(s.money) : '?')];
  if(s.total != null) a.push('обслужено ' + s.total);
  if(s.dead) a.push('💀 кот погиб');
  return a.join(' · ');
}
function cRaw(){ try{ return localStorage.getItem(KEY) || localStorage.getItem(OLDKEY) || ''; }catch(e){ return ''; } }
function cLocalSummary(){
  var r = cRaw(); if(!r) return null;
  try{ var d = JSON.parse(r); return {day: d.day || 1, money: d.money != null ? d.money : 50, total: d.total || 0, dead: !!(d.cat && d.cat.dead)}; }catch(e){ return null; }
}

/* ---------- метаданные (ID, секрет, версия) ---------- */
function cmFresh(){ return {v: 1, id: cGenId(), secret: cGenSecret(), device: 'D' + cRand(12), enabled: true, registered: false, base: 0, hash: '', syncAt: 0, conflict: null, prev: []}; }
function cmLoad(){
  var m = null;
  try{
    var o = JSON.parse(localStorage.getItem(CLOUD_META_KEY));
    if(o && typeof o === 'object' && cNormId(o.id) && cNormSecret(o.secret)){ m = Object.assign(cmFresh(), o); m.id = cNormId(o.id); m.secret = cNormSecret(o.secret); }
  }catch(e){}
  if(!m){ m = cmFresh(); CM = m; cmSave(); }
  return m;
}
function cmSave(){ try{ localStorage.setItem(CLOUD_META_KEY, JSON.stringify(CM)); }catch(e){} }

/* ---------- обращение к серверу ---------- */
function crpc(fn, body, keepalive){
  return new Promise(function(resolve){
    if(!CLOUD_OK){ resolve({ok: false, error: 'not_configured'}); return; }
    var done = false, ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    function fin(r){ if(done) return; done = true; clearTimeout(to); resolve(r); }
    var to = setTimeout(function(){ try{ if(ctl) ctl.abort(); }catch(e){} fin({ok: false, error: 'network'}); }, 20000);
    var h = {'Content-Type': 'application/json', 'apikey': CLOUD_ANON};
    if(/^eyJ/.test(CLOUD_ANON)) h['Authorization'] = 'Bearer ' + CLOUD_ANON;   /* новые ключи sb_publishable_… — не JWT, им Authorization не нужен */
    var str = JSON.stringify(body), opt = {method: 'POST', headers: h, body: str};
    if(ctl) opt.signal = ctl.signal;
    if(keepalive && str.length < 60000) opt.keepalive = true;
    try{
      fetch(CLOUD_URL + '/rest/v1/rpc/' + fn, opt).then(function(r){
        return r.text().then(function(t){ var j = null; try{ j = JSON.parse(t); }catch(e){} return {st: r.status, j: j}; });
      }).then(function(x){
        if(x.j && typeof x.j === 'object' && typeof x.j.ok === 'boolean') fin(x.j);
        else if(x.st === 404 || (x.j && x.j.code === 'PGRST202')) fin({ok: false, error: 'not_deployed'});
        else if(x.st === 401 || x.st === 403) fin({ok: false, error: 'bad_key'});
        else fin({ok: false, error: 'server', status: x.st});
      }).catch(function(){ fin({ok: false, error: 'network'}); });
    }catch(e){ fin({ok: false, error: 'network'}); }
  });
}
function cMsg(code){
  return ({
    not_configured: 'Облако не настроено в этой сборке игры.',
    network: 'Нет связи с сервером. Проверь интернет и попробуй ещё раз.',
    server: 'Сервер ответил ошибкой. Попробуй чуть позже.',
    invalid_credentials: 'Неверный ID или код восстановления.',
    auth: 'Облако не принимает код восстановления этого устройства.',
    locked: 'Слишком много неверных попыток. Подожди 15 минут.',
    not_deployed: 'На сервере не развёрнуты функции облака (нужно выполнить supabase/setup.sql).',
    bad_key: 'Сервер не принял ключ проекта. Проверь cloud-config.js.',
    bad_format: 'ID или код записаны неверно.',
    bad_data: 'Сохранение не прошло проверку на сервере.',
    too_large: 'Сохранение слишком большое для облака.',
    conflict: 'На другом устройстве уже есть более новое сохранение.',
    no_save: 'Профиль найден, но сохранения в облаке ещё нет.',
    corrupt: 'Облачное сохранение повреждено и не может быть загружено.',
    newer_game: 'Сохранение создано в более новой версии игры. Обнови игру.',
    backup: 'Не удалось сделать резервную копию текущего сохранения (нет места?). Ничего не изменено.'
  })[code] || 'Ошибка облака (' + code + ').';
}

/* ---------- состояние для интерфейса ---------- */
function cDirty(){ var r = cRaw(); return !!r && cHash(r) !== CM.hash; }
function cStatus(){
  if(!CLOUD_OK) return 'unconfigured';
  if(!CM.enabled) return 'off';
  if(CM.conflict) return 'conflict';
  if(CLOUD.busy) return 'syncing';
  if(CLOUD.err === 'network' || CLOUD.err === 'server') return 'offline';
  if(CLOUD.err) return 'error';
  if(CLOUD.remote) return 'remote';
  if(cDirty()) return 'pending';
  return 'ok';
}
var C_ST = {
  unconfigured: ['○', 'НЕ НАСТРОЕНО', '#9a866a'], off: ['⏸', 'ОТКЛЮЧЕНО', '#9a866a'], conflict: ['⚠', 'КОНФЛИКТ', '#e0a060'],
  syncing: ['↻', 'СИНХРОНИЗАЦИЯ…', '#e0c880'], offline: ['○', 'НЕТ СВЯЗИ · ОЖИДАЕТ ОТПРАВКИ', '#d8a070'], error: ['⚠', 'ОШИБКА', '#d86a5a'],
  remote: ['⬇', 'В ОБЛАКЕ ЕСТЬ НОВЕЕ', '#e0c880'], pending: ['●', 'ЖДЁТ ОТПРАВКИ', '#e0c880'], ok: ['●', 'ПОДКЛЮЧЕНО', '#78c878']
};
function cUi(force){
  var now = Date.now(); if(!force && now - CLOUD.uiAt < 400) return; CLOUD.uiAt = now;
  var st = cStatus(), s = C_ST[st], e = $('cldst');
  if(e){ e.textContent = s[0] + ' ' + s[1]; e.style.color = s[2]; }
  var el = $('cldlast');
  if(el){
    var t = CM.syncAt ? 'Последняя синхронизация: ' + cFmtTime(CM.syncAt) : 'Ещё не синхронизировалось';
    if(CLOUD.err && CLOUD.err !== 'network' && CLOUD.err !== 'server') t += '<br><span style="color:#d86a5a">' + cEsc(cMsg(CLOUD.err)) + '</span>';
    else if(st === 'offline') t += '<br>Прогресс сохранён на устройстве и уйдёт в облако, когда появится интернет.';
    else if(st === 'conflict') t += '<br><span style="color:#e0a060">На другом устройстве есть другое сохранение. Нажми «Решить».</span>';
    else if(st === 'remote') t += '<br><span style="color:#e0c880">В облаке более новый прогресс. Нажми «Загрузить».</span>';
    el.innerHTML = t;
  }
  var tt = $('cldtt'); if(tt) tt.innerHTML = CLOUD_OK ? '<span style="color:' + s[2] + '">' + s[0] + '</span> ☁️ ' + s[1].toLowerCase() : '';
  var rs = $('cldres'); if(rs) rs.style.display = (st === 'conflict' || st === 'remote') ? 'block' : 'none';
}

/* ---------- ядро синхронизации ---------- */
function cSig(o){   /* «важные» поля: их изменение (новый день, покупка, внешность…) отправляем быстро */
  var g = o.ext && o.ext.got ? Object.keys(o.ext.got).length : 0;
  return JSON.stringify([o.day, o.shiftNo, o.upg, o.owned, o.decor, o.acc, o.outfit, o.look, o.subUntil, o.lic, o.cafe, o.review, o.ach, o.tutDone, g]);
}
function cloudOnSave(o, raw){
  if(!CM || !CLOUD_OK || !CM.enabled || CLOUD.frozen) return;
  if(raw === CLOUD.lastRaw) return;
  CLOUD.lastRaw = raw;
  var sig = cSig(o), important = CM.base === 0 || (CLOUD.lastSig !== null && sig !== CLOUD.lastSig); CLOUD.lastSig = sig;   /* base=0: в облаке ещё ничего нет — отправляем быстро */
  if(CM.conflict || CLOUD.stop) return;   /* пока конфликт не решён, не пытаемся писать */
  cSchedule(important ? 3000 : 90000);
  if(!CLOUD.busy) cUi();
}
function cSchedule(ms){
  var at = Date.now() + ms;
  if(CLOUD.timer && CLOUD.timerAt <= at) return;
  clearTimeout(CLOUD.timer); CLOUD.timerAt = at; CLOUD.timer = setTimeout(cRun, ms);
}
function cRun(){
  CLOUD.timer = 0; CLOUD.timerAt = 0;
  var wait = CLOUD.lastPushAt + 15000 - Date.now();   /* не чаще одного запроса в 15 секунд */
  if(wait > 0){ cSchedule(wait); return; }
  cloudSync({});
}
function cEnsureReg(tries){
  if(CM.registered) return Promise.resolve({ok: true});
  tries = tries || 0;
  return crpc('mp_register', {p_id: CM.id, p_secret: CM.secret, p_device: CM.device, p_label: cDeviceLabel()}).then(function(r){
    if(r.ok){ CM.registered = true; if(!r.created) CM.base = r.version || 0; else CM.base = 0; cmSave(); return {ok: true}; }
    if(r.error === 'id_taken' && tries < 4){ CM.id = cGenId(); CM.secret = cGenSecret(); CM.base = 0; CM.hash = ''; cmSave(); return cEnsureReg(tries + 1); }   /* ID ещё нигде не использовался — безопасно выбрать другой */
    return r;
  });
}
/* Одна попытка синхронизации. opts: {manual, check, force} */
function cDo(opts){
  if(CM.conflict && !opts.force) return Promise.resolve({ok: false, error: 'conflict'});
  var raw = cRaw(), h = raw ? cHash(raw) : '', dirty = !!raw && h !== CM.hash;
  function push(retried){
    var data;
    try{ data = {schema: CLOUD_SCHEMA, app: 'milkpaws', clientTime: Date.now(), save: JSON.parse(raw)}; }catch(e){ return Promise.resolve({ok: false, error: 'corrupt'}); }
    return crpc('mp_push', {p_id: CM.id, p_secret: CM.secret, p_device: CM.device, p_label: cDeviceLabel(), p_base: CM.base, p_data: data, p_force: !!opts.force}, !!opts.keepalive).then(function(r){
      if(r.error !== 'network' && r.error !== 'server') CLOUD.lastPushAt = Date.now();   /* пауза между запросами нужна только после ответа сервера; при обрывах работает отдельный «backoff» */
      if(r.ok){ CM.base = r.version; CM.hash = h; CM.syncAt = r.saved_at || r.server_time || Date.now(); CM.conflict = null; CLOUD.remote = null; cmSave(); return {ok: true, pushed: true}; }
      if(r.error === 'conflict'){ CM.conflict = {version: r.version, savedAt: r.saved_at, label: r.device_label, summary: r.summary}; cmSave(); return {ok: false, error: 'conflict'}; }
      if(r.error === 'invalid_credentials' && !retried){   /* профиля нет на сервере (удалён) — регистрируем заново тем же ID и кодом */
        return crpc('mp_register', {p_id: CM.id, p_secret: CM.secret, p_device: CM.device, p_label: cDeviceLabel()}).then(function(g){
          if(g.ok){ CM.registered = true; if(g.created) CM.base = 0; else CM.base = g.version || 0; cmSave(); return push(true); }
          return {ok: false, error: 'auth'};
        });
      }
      return r;
    });
  }
  if(dirty) return push(false);
  if(!opts.manual && !opts.check) return Promise.resolve({ok: true, idle: true});
  return crpc('mp_pull', {p_id: CM.id, p_secret: CM.secret, p_with_data: false}).then(function(r){
    if(!r.ok){
      if(r.error === 'invalid_credentials'){   /* профиля нет — следующая отправка зарегистрирует его заново */
        return crpc('mp_register', {p_id: CM.id, p_secret: CM.secret, p_device: CM.device, p_label: cDeviceLabel()}).then(function(g){
          if(g.ok){ CM.registered = true; CM.base = g.created ? 0 : (g.version || 0); cmSave(); if(g.created && raw){ CM.hash = ''; return push(true); } return {ok: true}; }
          return {ok: false, error: 'auth'};
        });
      }
      return r;
    }
    if(r.has_save && r.version > CM.base){ CLOUD.remote = {version: r.version, savedAt: r.saved_at, label: r.device_label, summary: r.summary}; return {ok: true, remoteNewer: true}; }
    CLOUD.remote = null;
    if(!r.has_save && raw){ CM.hash = ''; return push(false); }
    CM.syncAt = r.server_time || Date.now(); cmSave();
    return {ok: true, checked: true};
  });
}
function cloudSync(opts){
  opts = opts || {};
  if(!CLOUD_OK || !CM) return Promise.resolve({ok: false, error: 'not_configured'});
  if(!CM.enabled && !opts.force) return Promise.resolve({ok: false, error: 'off'});
  if(!opts.manual && !cRaw()) return Promise.resolve({ok: true, idle: true});   /* профиль в облаке создаём только когда есть что сохранять */
  if(CLOUD.busy){ CLOUD.again = true; return CLOUD.busyP; }
  CLOUD.busy = true; CLOUD.again = false; cUi(true);
  CLOUD.busyP = cEnsureReg().then(function(g){ return g.ok ? cDo(opts) : g; }).then(function(r){
    CLOUD.busy = false;
    if(r.ok){ CLOUD.err = ''; CLOUD.fail = 0; CLOUD.stop = false; }
    else if(r.error === 'network' || r.error === 'server'){ CLOUD.err = r.error; CLOUD.fail++; cSchedule(Math.min(300000, 15000 * Math.pow(2, Math.min(CLOUD.fail, 5)))); }
    else if(r.error === 'conflict'){ CLOUD.err = ''; }
    else { CLOUD.err = r.error || 'server'; CLOUD.stop = true; }
    cmSave(); cUi(true); cNotify(r, opts);
    if(r.ok && (CLOUD.again || cDirty()) && !CM.conflict) cSchedule(CLOUD.again ? 2000 : 20000);
    return r;
  });
  return CLOUD.busyP;
}
function cloudFlush(){   /* сворачивание / закрытие: отправляем, если есть что отправлять */
  try{
    if(!CLOUD_OK || !CM || !CM.enabled || CLOUD.frozen || CM.conflict || CLOUD.stop || CLOUD.remote || !cDirty()) return;
    if(CLOUD.busy){ CLOUD.again = true; return; }
    cloudSync({keepalive: true});
  }catch(e){}
}

/* ---------- уведомления о конфликтах / «в облаке новее» ---------- */
function cNotify(r, opts){
  var key = r.error === 'conflict' ? 'c' + (CM.conflict && CM.conflict.version) : r.remoteNewer && CLOUD.remote ? 'r' + CLOUD.remote.version : '';
  if(!key || (CLOUD.notified === key && !opts.manual)) return;
  CLOUD.notified = key;
  if(game.phase === 'title'){ if(!CM_ELEM_OPEN()) (r.error === 'conflict' ? cloudConflictDialog : cloudRemoteDialog)(); }
  else if(opts.manual){ (r.error === 'conflict' ? cloudConflictDialog : cloudRemoteDialog)(); }
  else { try{ showEvent(r.error === 'conflict' ? '☁️ Конфликт сохранений. Открой Настройки → Облачное сохранение.' : '☁️ В облаке более новый прогресс. См. Настройки.'); }catch(e){} }
}

/* ---------- замена локального сохранения облачным (только после подтверждения) ---------- */
function cValidate(data){
  if(!data || typeof data !== 'object' || !data.save || typeof data.save !== 'object') return {err: 'corrupt'};
  var sc = data.schema | 0, sv = data.save;
  if(sc > CLOUD_SCHEMA) return {err: 'newer_game'};
  for(; sc < CLOUD_SCHEMA; sc++){ if(CLOUD_MIG[sc]) try{ sv = CLOUD_MIG[sc](sv); }catch(e){ return {err: 'corrupt'}; } }
  if(typeof sv.day !== 'number' || !isFinite(sv.day) || sv.day < 1 || sv.day > 100000) return {err: 'corrupt'};
  if(sv.money != null && (typeof sv.money !== 'number' || !isFinite(sv.money))) return {err: 'corrupt'};
  if(sv.rel != null && typeof sv.rel !== 'object') return {err: 'corrupt'};
  if(sv.cat != null && typeof sv.cat !== 'object') return {err: 'corrupt'};
  return {save: sv};
}
function cBackup(){   /* копия текущего локального сохранения + прежней облачной личности устройства */
  var raw = cRaw(); if(!raw) return true;
  try{
    localStorage.setItem(CLOUD_BK + Date.now(), JSON.stringify({ts: Date.now(), raw: raw, cloud: {id: CM.id, secret: CM.secret}}));
    var ks = [], i, k;
    for(i = 0; i < localStorage.length; i++){ k = localStorage.key(i); if(k && k.indexOf(CLOUD_BK) === 0) ks.push(k); }
    ks.sort(); while(ks.length > 5) localStorage.removeItem(ks.shift());
    return true;
  }catch(e){ return false; }
}
/* adopt: {id, secret} — присоединить это устройство к найденному профилю */
function cApply(data, version, adopt){
  var v = cValidate(data); if(v.err) return {ok: false, error: v.err};
  if(!cBackup()) return {ok: false, error: 'backup'};
  var raw = JSON.stringify(v.save);
  CLOUD.frozen = true;
  try{ localStorage.setItem(KEY, raw); }catch(e){ CLOUD.frozen = false; return {ok: false, error: 'backup'}; }
  if(adopt){ CM.id = adopt.id; CM.secret = adopt.secret; CM.enabled = true; CM.registered = true; }
  CM.base = version; CM.hash = cHash(raw); CM.syncAt = Date.now(); CM.conflict = null; CLOUD.remote = null; CLOUD.err = ''; CLOUD.stop = false; CLOUD.lastRaw = null;
  cmSave();
  return {ok: true};
}
function cAfterApply(){   /* на титульном экране перезапуск не нужен: «ПРОДОЛЖИТЬ» сам прочитает localStorage */
  if(game.phase === 'title'){ CLOUD.frozen = false; showTitle(); cmClose(); return; }
  cmShow('<div class="st">☁️ ГОТОВО</div><div class="cldt">Сохранение из облака загружено. Игра перезапустится, а предыдущая версия лежит в резервной копии на этом устройстве.</div><button class="bt p" id="cmok">ОК</button>');
  $('cmok').onclick = function(){ au(); sClick(); try{ location.reload(); }catch(e){} };
}

/* ---------- окна ---------- */
function CM_ELEM_OPEN(){ var e = $('cldm'); return !!(e && !e.classList.contains('hid')); }
function cmShow(html){
  var e = $('cldm');
  if(!e){ e = document.createElement('div'); e.id = 'cldm'; $('ui').appendChild(e); }
  e.classList.remove('hid'); e.innerHTML = '<div class="box">' + html + '</div>';
  var ins = e.querySelectorAll('input');
  for(var i = 0; i < ins.length; i++) ins[i].addEventListener('keydown', function(ev){ ev.stopPropagation(); });   /* чтобы клавиши игры не срабатывали при вводе */
  return e;
}
function cmClose(){ var e = $('cldm'); if(e){ e.classList.add('hid'); e.innerHTML = ''; } }
function cSideBySide(local, cloudS, cloudTime, cloudLabel){
  return '<div class="cldcmp"><div><b>НА ЭТОМ УСТРОЙСТВЕ</b>' + cEsc(local ? cSumText(local) : 'сохранения нет') + '</div>' +
    '<div><b>В ОБЛАКЕ' + (cloudLabel ? ' · ' + cEsc(cloudLabel) : '') + '</b>' + cEsc(cSumText(cloudS)) + '<small>сохранено ' + cFmtTime(cloudTime) + '</small></div></div>';
}
function cPullAndReplace(meta, adopt, back){   /* общий шаг: скачать данные, показать «заменить?», применить */
  cmShow('<div class="st">☁️ ЗАГРУЗКА…</div><div class="cldt">Получаем сохранение из облака…</div>');
  var id = adopt ? adopt.id : CM.id, sec = adopt ? adopt.secret : CM.secret;
  crpc('mp_pull', {p_id: id, p_secret: sec, p_with_data: true}).then(function(r){
    if(!r.ok){ cmError(r.error === 'invalid_credentials' ? 'invalid_credentials' : r.error, back); return; }
    if(!r.has_save || !r.data){ cmError('no_save', back); return; }
    var v = cValidate(r.data); if(v.err){ cmError(v.err, back); return; }
    var local = cLocalSummary(), hasLocal = !!local;
    cmShow('<div class="st">ЗАМЕНИТЬ ПРОГРЕСС?</div>' + cSideBySide(local, r.summary, r.saved_at, r.device_label) +
      '<div class="cldt">' + (hasLocal ? '<b style="color:#e0a060">Текущий прогресс на этом устройстве будет заменён.</b> Его копия сохранится в резерве на устройстве.' : 'Облачное сохранение будет загружено на это устройство.') + '</div>' +
      '<button class="bt p" id="cmgo">' + (hasLocal ? 'ЗАМЕНИТЬ И ЗАГРУЗИТЬ' : 'ЗАГРУЗИТЬ') + '</button><button class="bt" id="cmno">ОТМЕНА</button>');
    $('cmno').onclick = function(){ au(); sClick(); back ? back() : cmClose(); };
    $('cmgo').onclick = function(){
      au(); sClick();
      var a = cApply(r.data, r.version, adopt);
      if(!a.ok){ cmError(a.error, back); return; }
      cAfterApply();
    };
  });
}
function cmError(code, back){
  cmShow('<div class="st">☁️ НЕ ПОЛУЧИЛОСЬ</div><div class="cldt" style="color:#e8b0a0">' + cEsc(cMsg(code)) + '</div><button class="bt p" id="cmok">' + (back ? 'НАЗАД' : 'ОК') + '</button>');
  $('cmok').onclick = function(){ au(); sClick(); back ? back() : cmClose(); };
}
/* Окно «Восстановить сохранение» (ID + секретный код) */
function cloudOpenRestore(){
  var e = cmShow('<div class="st">ВОССТАНОВИТЬ СОХРАНЕНИЕ</div><div class="cldt">Введи ID игрока и код восстановления. Их можно найти в настройках игры на другом устройстве (раздел «Облачное сохранение»).</div>' +
    '<label class="cldl">ID ИГРОКА</label><input class="cldin" id="cmid" maxlength="14" placeholder="MP-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false">' +
    '<label class="cldl">КОД ВОССТАНОВЛЕНИЯ</label><input class="cldin" id="cmsec" maxlength="19" placeholder="XXXX-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false">' +
    '<div class="cldt" id="cmerr" style="color:#e8b0a0;min-height:1.3em"></div>' +
    '<button class="bt p" id="cmgo">ПРОВЕРИТЬ</button><button class="bt" id="cmno">ОТМЕНА</button>');
  $('cmno').onclick = function(){ au(); sClick(); cmClose(); };
  var busy = false;
  function go(){
    if(busy) return;
    var id = cNormId($('cmid').value), sec = cNormSecret($('cmsec').value), er = $('cmerr');
    if(!id){ er.textContent = 'ID выглядит так: MP-8K29-X7QA'; return; }
    if(!sec){ er.textContent = 'Код восстановления состоит из 16 символов: XXXX-XXXX-XXXX-XXXX'; return; }
    if(!CLOUD_OK){ er.textContent = cMsg('not_configured'); return; }
    busy = true; er.style.color = '#d8c8a8'; er.textContent = 'Проверяем…'; $('cmgo').disabled = true;
    crpc('mp_pull', {p_id: id, p_secret: sec, p_with_data: false}).then(function(r){
      busy = false; $('cmgo').disabled = false; er.style.color = '#e8b0a0';
      if(!r.ok){ er.textContent = cMsg(r.error); return; }
      if(!r.has_save){ er.textContent = cMsg('no_save'); return; }
      cPullAndReplace(r, {id: id, secret: sec}, cloudOpenRestore);
    });
  }
  $('cmgo').onclick = function(){ au(); sClick(); go(); };
  $('cmsec').addEventListener('keydown', function(ev){ if(ev.key === 'Enter') go(); });
}
/* Облако новее, локально ничего не менялось */
function cloudRemoteDialog(){
  var rm = CLOUD.remote; if(!rm) return;
  cmShow('<div class="st">☁️ В ОБЛАКЕ НОВЕЕ</div><div class="cldt">На другом устройстве есть более свежий прогресс.</div>' +
    cSideBySide(cLocalSummary(), rm.summary, rm.savedAt, rm.label) +
    '<button class="bt p" id="cmgo">ЗАГРУЗИТЬ ИЗ ОБЛАКА</button><button class="bt" id="cmno">ПОТОМ</button>');
  $('cmno').onclick = function(){ au(); sClick(); cmClose(); };
  $('cmgo').onclick = function(){ au(); sClick(); cPullAndReplace(rm, null, cloudRemoteDialog); };
}
/* Конфликт: на этом устройстве есть несохранённые в облако изменения, а в облаке — другая версия */
function cloudConflictDialog(){
  var c = CM.conflict; if(!c) return;
  cmShow('<div class="st">⚠ КОНФЛИКТ СОХРАНЕНИЙ</div><div class="cldt">Игра шла на двух устройствах. Выбери, какой прогресс оставить. Заменённый вариант не удаляется: загруженный из облака уходит в резервную копию на устройстве, а перезаписанный облачный остаётся в архиве на сервере.</div>' +
    cSideBySide(cLocalSummary(), c.summary, c.savedAt, c.label) +
    '<button class="bt p" id="cmloc">ОСТАВИТЬ ЭТО УСТРОЙСТВО</button><button class="bt" id="cmcl">ЗАГРУЗИТЬ ИЗ ОБЛАКА</button><button class="bt" id="cmno">РЕШИТЬ ПОЗЖЕ</button>');
  $('cmno').onclick = function(){ au(); sClick(); cmClose(); };
  $('cmcl').onclick = function(){ au(); sClick(); cPullAndReplace(c, null, cloudConflictDialog); };
  $('cmloc').onclick = function(){
    au(); sClick();
    cmShow('<div class="st">ПЕРЕЗАПИСАТЬ ОБЛАКО?</div><div class="cldt">Облачное сохранение будет заменено прогрессом этого устройства. Предыдущая версия облака остаётся в архиве на сервере.</div><button class="bt p" id="cmy">ДА, ПЕРЕЗАПИСАТЬ</button><button class="bt" id="cmn">НАЗАД</button>');
    $('cmn').onclick = function(){ au(); sClick(); cloudConflictDialog(); };
    $('cmy').onclick = function(){
      au(); sClick(); cmShow('<div class="st">☁️ ОТПРАВКА…</div>');
      CM.conflict = null; cmSave();
      cloudSync({force: true, manual: true}).then(function(r){ if(r.ok) cmClose(); else cmError(r.error, cloudConflictDialog); });
    };
  };
}
/* «Новая игра»: предупреждаем, что облачное сохранение будет заменено */
function cloudBeforeNewGame(go){
  if(!CLOUD_OK || !CM || !CM.enabled || !(CM.base > 0)){ go(); return; }
  var old = {id: CM.id, secret: CM.secret};
  cmShow('<div class="st">☁️ НОВАЯ ИГРА</div><div class="cldt">В облаке хранится твоё сохранение. Если начать новую игру с тем же ID, оно будет заменено новым прогрессом.</div>' +
    '<button class="bt p" id="cmnew">НОВАЯ ИГРА С НОВЫМ ID<small>старое облачное сохранение останется нетронутым</small></button>' +
    '<button class="bt" id="cmsame">НОВАЯ ИГРА С ТЕМ ЖЕ ID<small>заменит сохранение в облаке</small></button><button class="bt" id="cmno">ОТМЕНА</button>');
  $('cmno').onclick = function(){ au(); sClick(); cmClose(); };
  $('cmsame').onclick = function(){ au(); sClick(); cmClose(); go(); };
  $('cmnew').onclick = function(){
    au(); sClick(); cBackup();
    CM.prev = (CM.prev || []).concat([{id: old.id, secret: old.secret, ts: Date.now()}]).slice(-5);
    CM.id = cGenId(); CM.secret = cGenSecret(); CM.registered = false; CM.base = 0; CM.hash = ''; CM.conflict = null; CLOUD.remote = null; CLOUD.err = ''; CLOUD.stop = false; cmSave();
    cmShow('<div class="st">СТАРЫЙ ID</div><div class="cldt">Запиши, если захочешь вернуться к прежнему прогрессу (Восстановить сохранение):</div><div class="cldcode">' + cEsc(old.id) + '<br>' + cEsc(old.secret) + '</div><button class="bt p" id="cmok">ПОНЯТНО, НАЧАТЬ</button>');
    $('cmok').onclick = function(){ au(); sClick(); cmClose(); go(); };
  };
}

/* ---------- раздел в настройках ---------- */
function cCopy(text, btn){
  var ok = function(){ if(btn){ var t = btn.textContent; btn.textContent = 'СКОПИРОВАНО ✓'; setTimeout(function(){ btn.textContent = t; }, 1400); } };
  function legacy(){
    try{
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-999px;top:0;opacity:0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      var r = document.execCommand('copy'); document.body.removeChild(ta); if(r) ok(); else if(btn) btn.textContent = 'ВЫДЕЛИ И СКОПИРУЙ';
    }catch(e){ if(btn) btn.textContent = 'ВЫДЕЛИ И СКОПИРУЙ'; }
  }
  try{ if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(ok, legacy); return; } }catch(e){}
  legacy();
}
function cloudSettingsHtml(){
  if(!CM) return '';
  var h = '<div class="cldc"><div class="cldh">☁️ ОБЛАЧНОЕ СОХРАНЕНИЕ</div>';
  if(!CLOUD_OK){
    return h + '<div class="cldt">Облако не настроено в этой сборке: заполни <b>cloud-config.js</b> и пересобери игру (см. README). Игра работает как раньше, сохранения лежат на устройстве.</div>' +
      '<div class="cldr"><span>ID игрока</span><b class="cldid">' + cEsc(CM.id) + '</b></div></div>';
  }
  h += '<div class="cldr"><span>Статус</span><b id="cldst"></b></div>' +
    '<div class="cldr"><span>ID игрока</span><b class="cldid" id="cldid">' + cEsc(CM.id) + '</b></div>' +
    '<div class="cldb"><button class="sbtn" id="cldcp">КОПИРОВАТЬ ID</button></div>' +
    '<div class="cldr"><span>Код восстановления</span><b class="cldid" id="cldsec">••••-••••-••••-••••</b></div>' +
    '<div class="cldb"><button class="sbtn" id="cldshow">ПОКАЗАТЬ</button><button class="sbtn" id="cldcps">КОПИРОВАТЬ КОД</button></div>' +
    '<div class="cldt" style="font-size:.82em">Запиши ID и код: они нужны, чтобы открыть прогресс на другом устройстве. Никому не показывай код.</div>' +
    '<div class="cldt" id="cldlast"></div>' +
    '<div class="cldb" id="cldres" style="display:none"><button class="sbtn" id="cldfix" style="flex:1">РЕШИТЬ / ЗАГРУЗИТЬ</button></div>' +
    '<div class="cldb"><button class="sbtn" id="cldsync" style="flex:1">СИНХРОНИЗИРОВАТЬ</button><button class="sbtn" id="cldrest" style="flex:1">ВОССТАНОВИТЬ</button></div>' +
    '<div class="cldb"><button class="sbtn" id="cldtog" style="flex:1">' + (CM.enabled ? 'ОТКЛЮЧИТЬ СИНХРОНИЗАЦИЮ' : 'ВКЛЮЧИТЬ СИНХРОНИЗАЦИЮ') + '</button></div>' +
    '<div class="cldb"><button class="sbtn" id="cldrm" style="flex:1;opacity:.75">УДАЛИТЬ КОПИЮ В ОБЛАКЕ</button></div></div>';
  return h;
}
function cloudSettingsMount(){
  if(!CM || !CLOUD_OK){ return; }
  var shown = false;
  $('cldcp').onclick = function(){ au(); sClick(); cCopy(CM.id, this); };
  $('cldcps').onclick = function(){ au(); sClick(); cCopy(CM.secret, this); };
  $('cldshow').onclick = function(){ au(); sClick(); shown = !shown; $('cldsec').textContent = shown ? CM.secret : '••••-••••-••••-••••'; this.textContent = shown ? 'СКРЫТЬ' : 'ПОКАЗАТЬ'; };
  $('cldsync').onclick = function(){
    au(); sClick(); var b = this; b.disabled = true; CLOUD.stop = false; CLOUD.err = '';
    cloudSync({manual: true, force: false}).then(function(r){
      b.disabled = false;
      var l = $('cldlast');
      if(r.ok && !r.remoteNewer && l){ cUi(true); }
      else if(!r.ok && r.error !== 'conflict'){ cUi(true); }
    });
  };
  $('cldrest').onclick = function(){ au(); sClick(); optsEl.classList.add('hid'); cloudOpenRestore(); };
  $('cldfix').onclick = function(){ au(); sClick(); if(CM.conflict) cloudConflictDialog(); else if(CLOUD.remote) cloudRemoteDialog(); };
  $('cldtog').onclick = function(){
    au(); sClick(); CM.enabled = !CM.enabled; cmSave();
    if(CM.enabled){ CLOUD.stop = false; CLOUD.err = ''; cloudSync({manual: true}); } else { clearTimeout(CLOUD.timer); CLOUD.timer = 0; CLOUD.timerAt = 0; }
    openOpts();
  };
  $('cldrm').onclick = function(){
    au(); sClick();
    cmShow('<div class="st">УДАЛИТЬ КОПИЮ?</div><div class="cldt">Сохранение будет удалено с сервера вместе с архивом. Игра на этом устройстве не изменится, синхронизация отключится.</div><button class="bt no" id="cmy">УДАЛИТЬ ИЗ ОБЛАКА</button><button class="bt" id="cmn">ОТМЕНА</button>');
    $('cmn').onclick = function(){ au(); sClick(); cmClose(); };
    $('cmy').onclick = function(){
      au(); sClick();
      crpc('mp_delete', {p_id: CM.id, p_secret: CM.secret}).then(function(r){
        if(r.ok || r.error === 'invalid_credentials'){ CM.registered = false; CM.base = 0; CM.hash = ''; CM.enabled = false; CM.conflict = null; CLOUD.remote = null; CLOUD.err = ''; cmSave(); cmClose(); openOpts(); }
        else cmError(r.error, cmClose);
      });
    };
  };
  cUi(true);
}

/* ---------- запуск ---------- */
function cloudTitleMount(){   /* вызывается из showTitle() */
  var r = $('cr'); if(r) r.onclick = function(){ au(); sClick(); cloudOpenRestore(); };
  cUi(true);
}
function cloudBootCheck(){
  if(!CLOUD_OK || !CM || !CM.enabled || CLOUD.frozen) return;
  cloudSync({check: true});
}
(function(){
  CM = cmLoad();
  if(!CLOUD_OK) return;
  try{ var r0 = cRaw(); if(r0) CLOUD.lastSig = cSig(JSON.parse(r0)); }catch(e){}
  window.addEventListener('online', function(){ CLOUD.err = (CLOUD.err === 'network' || CLOUD.err === 'server') ? '' : CLOUD.err; if(CM.enabled && cDirty() && !CM.conflict) cSchedule(1500); });
  window.addEventListener('offline', function(){ cUi(true); });
  window.addEventListener('pagehide', cloudFlush);
  document.addEventListener('visibilitychange', function(){
    if(document.hidden) cloudFlush();
    else if(Date.now() - (CLOUD.lastPushAt || 0) > 60000 && !CLOUD.busy) cloudSync({check: true});   /* вернулись в игру: узнаём, не появилось ли новее */
  });
  setTimeout(cloudBootCheck, 1500);
})();
