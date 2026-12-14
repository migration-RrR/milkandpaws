/* ===== Друзья и личные сообщения (Supabase: supabase/friends.sql) =====
   Друзья добавляются по коду FR-XXXX-XXXX или тапом по коту на Площади.
   Переписка идёт в телефоне, в «Мессенджере», рядом с мамой и Шефом.
   История друзей хранится в отдельном ключе localStorage, а не в файле сохранения. */
var FR_CODE_RE = /^FR-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;
var FR_KEY = 'mp_friends_v1';
var FR = {on: false, token: '', code: '', nick: '', friends: [], incoming: [], blocked: [], chats: {}, after: 0, cid: '',
          busy: 0, err: '', info: '', tick: 0, timer: 0, lastSend: 0, view: '', loaded: 0, loginP: null};

function frLoad(){
  if(FR.loaded) return; FR.loaded = 1;
  try{
    var o = JSON.parse(localStorage.getItem(FR_KEY) || 'null');
    if(o && typeof o === 'object' && (!CM || o.cid === CM.id)){
      FR.on = !!o.on; FR.code = FR_CODE_RE.test(o.code) ? o.code : ''; FR.after = Math.max(0, +o.after || 0); FR.cid = o.cid || '';
      FR.friends = Array.isArray(o.friends) ? o.friends.filter(frOkUser).slice(0, 100) : [];
      if(o.chats && typeof o.chats === 'object'){
        Object.keys(o.chats).slice(0, 120).forEach(function(k){
          var c = o.chats[k]; if(!FR_CODE_RE.test(k) || !c || !Array.isArray(c.h)) return;
          FR.chats[k] = {u: Math.max(0, +c.u || 0), h: c.h.slice(-60).filter(function(m){ return Array.isArray(m) && typeof m[1] === 'string'; }).map(function(m){ return [m[0] ? 1 : 0, m[1].slice(0, 200)]; })};
        });
      }
    }
  }catch(e){}
}
function frOkUser(u){ return u && typeof u.code === 'string' && FR_CODE_RE.test(u.code) && typeof u.nick === 'string'; }
function frSave(){
  try{
    var ch = {}; Object.keys(FR.chats).forEach(function(k){ ch[k] = {u: FR.chats[k].u, h: FR.chats[k].h.slice(-60)}; });
    localStorage.setItem(FR_KEY, JSON.stringify({cid: CM ? CM.id : '', on: FR.on, code: FR.code, after: FR.after, friends: FR.friends, chats: ch}));
  }catch(e){}
}
function frChat(code){ if(!FR.chats[code]) FR.chats[code] = {h: [], u: 0}; return FR.chats[code]; }
function frName(code){
  for(var i = 0; i < FR.friends.length; i++) if(FR.friends[i].code === code) return FR.friends[i].nick;
  for(var j = 0; j < FR.incoming.length; j++) if(FR.incoming[j].code === code) return FR.incoming[j].nick;
  return 'Друг';
}
function frShareCode(){ return (FR.on && FR.code) ? FR.code : ''; }
function frUnread(){ var s = 0; Object.keys(FR.chats).forEach(function(k){ s += FR.chats[k].u || 0; }); return s; }

/* ---- сеть ---- */
function frErr(e){
  return ({not_configured: 'Облако не настроено', network: 'Нет связи с сервером', not_deployed: 'На сервере не выполнен supabase/friends.sql', bad_key: 'Неверный ключ Supabase',
    locked: 'Слишком много попыток входа. Подожди 15 минут', invalid_credentials: 'Облачный профиль не найден', not_found: 'Такого кода нет', self: 'Это твой собственный код',
    too_many: 'Слишком много заявок, попробуй позже', limit: 'Достигнут лимит друзей', not_friends: 'Вы пока не друзья', blocked: 'Ты заблокировал этого игрока',
    slow: 'Не так быстро, подожди секунду', empty: 'Пустое сообщение', server: 'Ошибка сервера'})[e] || 'Не получилось';
}
function frLogin(force){
  if(FR.token && !force) return Promise.resolve({ok: true});
  if(FR.loginP) return FR.loginP;
  if(!CM) return Promise.resolve({ok: false, error: 'not_configured'});
  FR.loginP = cEnsureReg().then(function(r){
    if(!r.ok) return r;
    return crpc('mp_login', {p_id: CM.id, p_secret: CM.secret, p_nick: plNick()});
  }).then(function(r){
    FR.loginP = null;
    if(r && r.ok && r.token){ FR.token = r.token; FR.code = FR_CODE_RE.test(r.code) ? r.code : FR.code; FR.nick = r.nick || ''; frSave(); return {ok: true}; }
    return r || {ok: false, error: 'server'};
  });
  return FR.loginP;
}
/* вызов с автоматическим повторным входом, если токен истёк */
function frCall(fn, body){
  function go(){ body.p_token = FR.token; return crpc(fn, body); }
  return frLogin().then(function(l){
    if(!l.ok) return l;
    return go().then(function(r){
      if(r && r.error === 'bad_token'){ FR.token = ''; return frLogin(true).then(function(l2){ return l2.ok ? go() : l2; }); }
      return r;
    });
  });
}
function frRefresh(){
  return frCall('mp_friend_list', {}).then(function(r){
    if(r && r.ok){
      FR.friends = (r.friends || []).filter(frOkUser); FR.incoming = (r.incoming || []).filter(frOkUser); FR.blocked = (r.blocked || []).filter(frOkUser); frSave();
    }
    return r;
  });
}
function frPoll(){
  if(!FR.on || FR.busy) return Promise.resolve();
  FR.busy = 1;
  return frCall('mp_msg_fetch', {p_after: FR.after}).then(function(r){
    FR.busy = 0;
    if(!r || !r.ok || !Array.isArray(r.msgs)) return;
    var got = 0, inOpen = false;
    r.msgs.forEach(function(m){
      if(!m || typeof m.text !== 'string' || !FR_CODE_RE.test(m.from) || !(m.id > 0)) return;
      FR.after = Math.max(FR.after, m.id);
      var c = frChat(m.from), txt = m.text.slice(0, 200);
      c.h.push([0, txt]); if(c.h.length > 60) c.h.splice(0, c.h.length - 60);
      if(KP.open && KP.app === 'msg' && KP.ch === 'f:' + m.from) inOpen = true; else c.u++;
      got++;
      if(!(KP.open && KP.app === 'msg' && KP.ch === 'f:' + m.from)) kpNote(frName(m.from), txt, '💬', 'msg');
    });
    if(got){ frSave(); kpBadge(); frRender(inOpen); }
    if(FR.friendsStale || (got && r.msgs.some(function(m){ return !FR.friends.some(function(f){ return f.code === m.from; }); }))){ FR.friendsStale = 0; frRefresh().then(function(){ frRender(); }); }
  });
}
function frTick(){
  if(!FR.on) return;
  FR.tick++;
  var fast = KP.open && KP.app === 'msg';
  if(fast || FR.tick % 6 === 0){
    if(typeof document !== 'undefined' && document.hidden) return;
    frPoll().then(function(){ if(FR.tick % 12 === 0 || (fast && FR.tick % 4 === 0)) return frRefresh().then(function(){ if(fast && !KP.ch) frRender(); }); });
  }
}
function frStart(){
  frLoad(); if(!CLOUD_OK) return;
  if(!FR.timer) FR.timer = setInterval(frTick, 8000);
}
function frEnable(){
  frLoad(); FR.on = true; frSave(); frStart();
  FR.err = ''; FR.info = '⏳ Подключаюсь…'; frRender();
  frLogin().then(function(r){
    if(!r.ok){ FR.err = frErr(r.error); FR.info = ''; frRender(); return; }
    FR.info = ''; return frRefresh().then(function(){ frRender(); return frPoll(); });
  });
}

/* ---- действия ---- */
function frAdd(code, from){
  code = String(code || '').toUpperCase().replace(/[\s_]+/g, '-').trim();
  if(/^FR[A-Z0-9]{8}$/.test(code)) code = code.slice(0, 2) + '-' + code.slice(2, 6) + '-' + code.slice(6);
  if(!FR_CODE_RE.test(code)){ FR.err = 'Код выглядит так: FR-ABCD-2345'; FR.info = ''; frRender(); return Promise.resolve({ok: false}); }
  if(!FR.on){ FR.on = true; frSave(); frStart(); }
  FR.err = ''; FR.info = '⏳ Отправляю заявку…'; frRender();
  return frCall('mp_friend_request', {p_code: code}).then(function(r){
    if(r && r.ok){ FR.info = r.state === 'friends' ? '✅ Вы теперь друзья!' : '📨 Заявка отправлена. Ждём, когда её примут'; FR.err = ''; return frRefresh().then(function(){ frRender(); return r; }); }
    FR.err = frErr(r && r.error); FR.info = ''; frRender(); return r || {ok: false};
  });
}
function frAnswer(code, act){
  return frCall('mp_friend_answer', {p_code: code, p_action: act}).then(function(r){
    if(r && r.ok){
      if(act === 'remove'){ delete FR.chats[code]; if(KP.ch === 'f:' + code) KP.ch = null; FR.info = 'Друг удалён'; }
      else FR.info = act === 'accept' ? '✅ Друг добавлен' : 'Заявка отклонена';
      frSave(); return frRefresh().then(function(){ frRender(); });
    }
    FR.err = frErr(r && r.error); frRender();
  });
}
function frBlock(code){
  return frCall('mp_block', {p_code: code, p_on: true}).then(function(r){
    if(r && r.ok){ delete FR.chats[code]; if(KP.ch === 'f:' + code) KP.ch = null; FR.info = '🚫 Игрок заблокирован'; frSave(); return frRefresh().then(function(){ frRender(); }); }
    FR.err = frErr(r && r.error); frRender();
  });
}
function frUnblock(code){
  return frCall('mp_block', {p_code: code, p_on: false}).then(function(r){ if(r && r.ok){ FR.info = 'Разблокирован'; return frRefresh().then(function(){ frRender(); }); } FR.err = frErr(r && r.error); frRender(); });
}
function frReport(code){
  return frCall('mp_report', {p_code: code, p_reason: 'chat'}).then(function(r){ FR.info = (r && r.ok) ? '🚩 Жалоба отправлена' : frErr(r && r.error); frRender(); });
}
var FR_BAD = /(хуй|хуе|хуи|пизд|ебан|ебат|ебал|блят|бляд|сука|сучка|мудак|залуп|fuck|shit|bitch)[а-яёa-z]*/gi;
function frClean(t){
  return String(t).replace(/[\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').replace(/(https?:\/\/|www\.)\S+/gi, '[ссылка]').replace(FR_BAD, '***').trim().slice(0, 200);
}
function frSend(code, raw){
  var tx = frClean(raw); if(!tx) return;
  var now = Date.now(); if(now - FR.lastSend < 1000) return; FR.lastSend = now;
  var c = frChat(code), m = [1, tx]; c.h.push(m); if(c.h.length > 60) c.h.shift(); frSave(); frRender(true);
  frCall('mp_msg_send', {p_code: code, p_text: tx}).then(function(r){
    if(r && r.ok){ if(typeof r.text === 'string') m[1] = r.text.slice(0, 200); frSave(); frRender(true); return; }
    var i = c.h.indexOf(m); if(i >= 0) c.h.splice(i, 1);
    c.h.push([0, '⚠ Не отправлено: ' + frErr(r && r.error)]); frSave(); frRender(true);
  });
}
function frCopy(txt){
  try{ if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt); return true; } }catch(e){}
  return false;
}

/* ---- интерфейс (внутри «Мессенджера») ---- */
function frRender(keepScroll){
  if(!(KP.open && KP.app === 'msg')) { if(KP.open) kpRefresh(); return; }
  var mi = $('kpmi'), val = mi ? mi.value : '', foc = mi && document.activeElement === mi;
  var bd = document.querySelector('#kpa .kpbody'), nearEnd = bd ? (bd.scrollHeight - bd.scrollTop - bd.clientHeight < 80) : true;
  kpR(1);
  mi = $('kpmi'); if(mi && val){ mi.value = val; if(foc) mi.focus(); }
  bd = document.querySelector('#kpa .kpbody'); if(bd && keepScroll && nearEnd) bd.scrollTop = 99999;
  frAfterOpen();
}
function frHeadHtml(title, back){ return '<div class="kpap a-msg"><div class="kph"><button class="kpbk" data-a="chb">‹</button><b>' + title + '</b></div>'; }
function frStatusHtml(){
  return (FR.err ? '<p style="color:#c0392b;margin:.3em 0">' + esc(FR.err) + '</p>' : '') + (FR.info ? '<p style="color:#1a7a4a;margin:.3em 0">' + esc(FR.info) + '</p>' : '');
}
function frChatView(code){
  var c = frChat(code), h = '';
  c.h.forEach(function(m){ h += '<div class="kpbb' + (m[1].charAt(0) === '⚠' && !m[0] ? '' : '') + (m[0] ? ' me' : '') + '">' + esc(m[1]) + '</div>'; });
  if(!c.h.length) h = '<p style="text-align:center;color:#8a7a6a;margin:2em 0">Сообщений пока нет. Напиши первым 🐾</p>';
  return frHeadHtml('🐱 ' + esc(frName(code))) + '<div class="kpbody">' + h + '</div><div class="kpin2 ft"><input id="kpmi" maxlength="200" placeholder="Напиши другу..."><button class="kpbn" data-a="send">➤</button></div></div>';
}
function frManageView(){
  var h = '<div class="kpct" style="cursor:default"><u style="background:#34c27a">🆔</u><div><b>Твой код друга</b><small style="font-size:1.15em;letter-spacing:.05em;color:#1a7a4a"><b>' + esc(FR.code || '…') + '</b></small></div><button class="kpbn" data-a="fr" data-b="copy">📋</button></div>';
  h += '<small style="color:#8a7a6a">Дай этот код другу или нажми на его кота на Площади. Код не открывает твоё сохранение.</small>';
  h += '<div class="kpin2"><input id="kpfc" maxlength="14" placeholder="Код друга FR-XXXX-XXXX" autocapitalize="characters" autocomplete="off"><button class="kpbn" data-a="fr" data-b="add">➕</button></div>';
  h += frStatusHtml();
  if(FR.incoming.length){
    h += '<b style="display:block;margin:.7em 0 .3em">Заявки в друзья</b>';
    FR.incoming.forEach(function(u){ h += '<div class="kpct" style="cursor:default"><u style="background:#f0b040">📨</u><div><b>' + esc(u.nick) + '</b><small>' + esc(u.code) + '</small></div><button class="kpbn" data-a="fr" data-b="ok|' + u.code + '">✔</button><button class="kpbn" style="background:#c0392b" data-a="fr" data-b="no|' + u.code + '">✖</button></div>'; });
  }
  h += '<b style="display:block;margin:.7em 0 .3em">Друзья (' + FR.friends.length + ')</b>';
  if(!FR.friends.length) h += '<small style="color:#8a7a6a">Пока никого. Добавь по коду.</small>';
  FR.friends.forEach(function(u){
    h += '<div class="kpct" data-a="chat" data-b="f:' + u.code + '"><u style="background:#6a9ae0">🐱</u><div><b>' + esc(u.nick) + '</b><small>' + esc(u.code) + '</small></div>' + (frChat(u.code).u ? '<i>' + frChat(u.code).u + '</i>' : '') + '</div>';
  });
  if(FR.blocked.length){
    h += '<b style="display:block;margin:.7em 0 .3em">Заблокированные</b>';
    FR.blocked.forEach(function(u){ h += '<div class="kpct" style="cursor:default"><u style="background:#888">🚫</u><div><b>' + esc(u.nick) + '</b></div><button class="kpbn" data-a="fr" data-b="unb|' + u.code + '">Разблок.</button></div>'; });
  }
  return frHeadHtml('👥 Друзья') + '<div class="kpbody">' + h + '</div></div>';
}
function frAfterOpen(){ var i = $('kpfc'); if(i){ i.onkeydown = function(e){ e.stopPropagation(); if(e.key === 'Enter') frAct('add'); }; i.onkeyup = function(e){ e.stopPropagation(); }; } }
function frAct(b){
  var p = String(b).split('|'), op = p[0], code = p[1];
  if(code && !FR_CODE_RE.test(code)) return;
  if(op === 'on'){ frEnable(); return; }
  if(op === 'open'){ frLoad(); FR.view = 'list'; FR.err = ''; FR.info = ''; if(!FR.on) frEnable(); else { frRender(); frRefresh().then(function(){ frRender(); }); } return; }
  if(op === 'add'){ var i = $('kpfc'); frAdd(i ? i.value : ''); return; }
  if(op === 'copy'){ FR.info = frCopy(FR.code) ? '📋 Код скопирован' : 'Скопируй код вручную'; frRender(); return; }
  if(op === 'ok') frAnswer(code, 'accept'); else if(op === 'no') frAnswer(code, 'decline'); else if(op === 'unb') frUnblock(code);
  else if(op === 'del'){ if(confirm('Удалить из друзей?')) frAnswer(code, 'remove'); }
  else if(op === 'blk'){ if(confirm('Заблокировать игрока? Он пропадёт из друзей.')) frBlock(code); }
  else if(op === 'rep'){ if(confirm('Отправить жалобу на этого игрока?')) frReport(code); }
}
/* оборачиваем экран мессенджера */
var _kpMsgFr = kpMsg;
kpMsg = function(){
  frLoad();
  if(KP.ch && KP.ch.indexOf('f:') === 0){
    var code = KP.ch.slice(2);
    if(FR_CODE_RE.test(code)){
      var v = frChatView(code);
      return v.replace('<b>', '<b style="flex:1">').replace('</div><div class="kpbody">', '<span class="kpfm"><button class="kpbn" data-a="fr" data-b="rep|' + code + '" title="Пожаловаться">🚩</button> <button class="kpbn" data-a="fr" data-b="blk|' + code + '" title="Заблокировать">🚫</button> <button class="kpbn" data-a="fr" data-b="del|' + code + '" title="Удалить из друзей">🗑</button></span></div><div class="kpbody">');
    }
  }
  if(FR.view === 'list' && !KP.ch) return frManageView();
  var html = _kpMsgFr();
  if(KP.ch) return html;
  var add = '<div class="kpct" data-a="fr" data-b="open"><u style="background:#6a9ae0">👥</u><div><b>Друзья</b><small>' + (FR.on ? (FR.friends.length ? 'Друзей: ' + FR.friends.length : 'Добавить по коду') : 'Подключить друзей') + '</small></div>' + (FR.incoming.length ? '<i>' + FR.incoming.length + '</i>' : '') + '</div>';
  FR.friends.forEach(function(u){ var c = frChat(u.code), last = c.h.length ? c.h[c.h.length - 1][1] : 'Нет сообщений'; add += '<div class="kpct" data-a="chat" data-b="f:' + u.code + '"><u style="background:#6a9ae0">🐱</u><div><b>' + esc(u.nick) + '</b><small>' + esc(last) + '</small></div>' + (c.u ? '<i>' + c.u + '</i>' : '') + '</div>'; });
  return html.replace('<div class="kpbody">', '<div class="kpbody">' + add);
};
var _kpActFr = kpAct;
kpAct = function(a, b){
  if(a === 'fr'){ if(KP.bat > 0) frAct(b); return; }
  if(a === 'chat' && typeof b === 'string' && b.indexOf('f:') === 0){
    if(KP.bat <= 0) return; var code = b.slice(2); if(!FR_CODE_RE.test(code)) return;
    KP.ch = b; frChat(code).u = 0; frSave(); kpBadge(); kpR(); var bd = document.querySelector('#kpa .kpbody'); if(bd) bd.scrollTop = 99999; return;
  }
  if(a === 'chb' && FR.view && KP.app === 'msg' && !KP.ch){ FR.view = ''; kpR(); return; }
  if(a === 'chb' && KP.ch && String(KP.ch).indexOf('f:') === 0){ KP.ch = null; kpR(); return; }
  if(a === 'send' && KP.ch && String(KP.ch).indexOf('f:') === 0){
    if(KP.bat <= 0) return; var mi = $('kpmi'), tx = mi ? mi.value.trim() : ''; if(!tx) return; mi.value = ''; frSend(KP.ch.slice(2), tx); var m2 = $('kpmi'); if(m2) m2.focus(); return;
  }
  if(a === 'home' || a === 'app' || a === 'close') FR.view = '';
  _kpActFr(a, b);
  if(KP.app === 'msg' && FR.view) frAfterOpen();
};
/* общая сумма непрочитанных (значок на иконке) */
var _kpUnreadFr = kpUnread;
kpUnread = function(){ return _kpUnreadFr() + frUnread(); };

/* ---- Площадь: нажатие на кота с кодом ---- */
function frPloshadPop(root, o){
  var old = root.querySelector('.frpop'); if(old) old.remove();
  var d = document.createElement('div'); d.className = 'frpop';
  var known = FR.friends.some(function(f){ return f.code === o.pc; });
  d.innerHTML = '<b>🐱 ' + esc(o.n || 'Кот') + '</b>' + (known ? '<span>уже в друзьях ✔</span>' : '<button>➕ В друзья</button>') + '<i>✕</i>';
  var btn = d.querySelector('button'), x = d.querySelector('i');
  x.onclick = function(){ d.remove(); };
  if(btn) btn.onclick = function(){
    if(!CLOUD_OK){ d.querySelector('b').textContent = 'Облако не настроено'; btn.remove(); return; }
    btn.disabled = true; btn.textContent = '⏳';
    frLoad(); if(!FR.on){ FR.on = true; frSave(); frStart(); }
    frCall('mp_friend_request', {p_code: o.pc}).then(function(r){
      if(r && r.ok){ btn.outerHTML = '<span>' + (r.state === 'friends' ? 'вы друзья ✔' : 'заявка отправлена 📨') + '</span>'; frRefresh(); }
      else { btn.outerHTML = '<span>' + esc(frErr(r && r.error)) + '</span>'; }
    });
  };
  root.appendChild(d); setTimeout(function(){ if(d.parentNode) d.remove(); }, 9000);
}
function frBoot(){ frLoad(); if(FR.on) frStart(); }
setTimeout(frBoot, 3000);
