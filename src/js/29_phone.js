/* ---- оболочка телефона ---- */
function kpBuild(){
  if($('kpw')) return;
  var w = document.createElement('div'); w.id = 'kpw';
  w.innerHTML = '<button class="kpx" data-a="close" title="Закрыть">✕</button><div class="kpph"><div class="kppw l"></div><div class="kppw r"></div><div class="kppb" data-a="close" title="Заблокировать"></div><div class="kps"><div class="kpis" data-a="shade"></div><div class="kpsb"><b id="kpst"></b><span id="kpsbb"></span></div><div class="kpa" id="kpa"></div><div class="ksh" id="ksh"></div><div class="kphb" data-a="home" title="Домой"></div></div></div>';
  $('ui').appendChild(w);
  var n = document.createElement('div'); n.id = 'kpn'; $('ui').appendChild(n);
  w.addEventListener('click', function(e){ if(e.target === w){ kpClose(); return; } var el = e.target.closest ? e.target.closest('[data-a]') : null; if(!el) return; au(); sClick(); kpAct(el.getAttribute('data-a'), el.getAttribute('data-b')); });
  w.addEventListener('input', function(e){ if(e.target.id === 'kpq'){ KP.tq = e.target.value; var l = $('kpl'); if(l) l.innerHTML = kpTubeList(); } });
  w.addEventListener('focusin', function(e){ if(e.target && e.target.tagName === 'INPUT') kpKb = 1; });
  w.addEventListener('focusout', function(){ kpKb = 0; setTimeout(function(){ if(!kpKb){ window.scrollTo(0, 0); resize(); } }, 150); });
  w.addEventListener('input', function(e){ if(e.target.id === 'kpfq'){ KP.fq = e.target.value; var l = $('kpfl'); if(l) l.innerHTML = kpEList(); } });
  var shy = 0, shx = 0, shm = 0;
  w.addEventListener('pointerdown', function(e){ shx = e.clientX; shy = e.clientY; var sc = w.querySelector('.kps'), r = sc ? sc.getBoundingClientRect() : null; shm = r && e.clientY - r.top < r.height * .09 ? 1 : (KP.shade ? 2 : 0); });
  w.addEventListener('pointerup', function(e){ var dy = e.clientY - shy, dx = e.clientX - shx; if(shm === 1 && !KP.shade && dy > 36 && dy > Math.abs(dx) && KP.bat > 0){ KP.shade = 1; kpSh(); } else if(shm === 2 && KP.shade && dy < -40 && Math.abs(dy) > Math.abs(dx)){ KP.shade = 0; kpSh(); } shm = 0; });
  var sx = 0, sy = 0, sin = false;
  w.addEventListener('pointerdown', function(e){ sx = e.clientX; sy = e.clientY; sin = !!(e.target.closest && e.target.closest('.kptk')) && !(e.target.closest('.kpsh')); });
  w.addEventListener('pointerup', function(e){ if(!sin || KP.app !== 'tok' || KP.ts === 'fav') return; sin = false; var dy = e.clientY - sy, dx = e.clientX - sx; if(Math.abs(dy) > 46 && Math.abs(dy) > Math.abs(dx)) kpGo(dy < 0 ? 1 : -1); });
  w.addEventListener('wheel', function(e){ if(KP.app !== 'tok' || KP.ts === 'fav' || KP.cmO) return; var t = performance.now(); if(t - KP.wh < 450) return; KP.wh = t; kpGo(e.deltaY > 0 ? 1 : -1); }, {passive: true});
}
function kpOpen(){
  var inP = game.phase === 'cut' && CUT && CUT.kind === 'parents' && !CUT.busy && !CUT.out, inH = game.phase === 'home' && !HM.act && !HM.menu && !HM.fadeCb;
  if(KP.open || !(inP || inH) || TAMRT.panel) return;
  kpBuild(); au(); KP.open = 1; KP.app = ''; KP.ts = ''; KP.cmO = 0; KP.ch = null; KP.tv = null; KP.sbk = '';
  var w = $('kpw'); w.style.display = 'block'; clearTimeout(KP.ct);
  var pw = w.querySelectorAll('.kppw'); for(var i = 0; i < pw.length; i++) pw[i].style.background = FURC;
  KP.shade = 0; kpSh(); kpSkin(); kpR(); kpSb(); tone(560, .05, 'triangle', .04); setTimeout(function(){ tone(760, .06, 'triangle', .04); }, 70);
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ if(KP.open) w.classList.add('on'); }); });
}
function kpClose(now){
  if(!KP.open) return; KP.open = 0; var w = $('kpw'); if(!w) return; w.classList.remove('on'); clearTimeout(KP.ct);
  KP.ct = setTimeout(function(){ if(!KP.open) w.style.display = 'none'; }, now ? 0 : 400); if(now) w.style.display = 'none';
  try{ tone(420, .05, 'triangle', .04); }catch(e){}
}
function kpSb(){
  var t = $('kpst'), b = $('kpsbb'); if(!t) return; var s = fmtClock(game.clock); if(t.textContent !== s) t.textContent = s;
  var p = Math.round(KP.bat), h = '▂▄▆ <i class="kpbt' + (p <= 20 ? ' lo' : '') + '"><b style="width:' + p + '%"></b></i>' + (KP.chg ? '⚡' : '') + p + '%';
  if(KP.sbk !== h){ KP.sbk = h; b.innerHTML = h; }
  var wt = $('kpwt'); if(wt && wt.textContent !== s) wt.textContent = s;
}
function kpRefresh(){ if(!KP.open) return; var ae = document.activeElement; if(ae && ae.tagName === 'INPUT') return; if(KP.app === 'tok' || KP.app === '' || KP.app === 'msg' && KP.ch || KP.app === 'tube' && KP.tv !== null){ if(KP.app === '') kpR(1); else if(KP.app === 'msg') kpR(1); return; } kpR(1); }
function kpFrame(cls, title, ic, body, foot){ return '<div class="kpap ' + cls + '"><div class="kph"><button class="kpbk" data-a="home">‹</button><b>' + ic + ' ' + title + '</b></div><div class="kpbody">' + body + '</div>' + (foot || '') + '</div>'; }
function kpR(keep){
  var a = $('kpa'); if(!a) return; var kps = a.closest ? a.closest('.kps') : null; if(kps) kps.classList.toggle('dk', kpNight()); var sc = a.querySelector('.kpbody'), st = sc ? sc.scrollTop : 0, h;
  if(KP.bat <= 0){ h = '<div class="kpap kpdead"><div style="font-size:5em">🪫</div><b>Телефон разряжен</b><div>Приложения недоступны до подзарядки.</div>' + (game.phase === 'home' ? '<button data-a="chg">' + (KP.chg ? '⚡ Заряжается...' : '🔌 Поставить на зарядку') + '</button>' : '') + '</div>'; }
  else if(KP.app === '') h = kpHome(); else if(KP.app === 'eda') h = kpEda(); else if(KP.app === 'tok') h = kpTok(); else if(KP.app === 'tube') h = kpTube(); else if(KP.app === 'msg') h = kpMsg(); else if(KP.app === 'bank') h = kpBank(); else if(KP.app === 'todo') h = kpTodo(); else if(KP.app === 'calls') h = kpCalls(); else if(KP.app === 'set') h = kpSet(); else if(KP.app === 'sav') h = extSavHtml(); else if(KP.app === 'cam') h = extCamHtml(); else h = kpWxCal();
  a.innerHTML = h; var f = a.firstChild; if(keep && f && f.classList) f.classList.add('kpst'); var nb = a.querySelector('.kpbody'); if(nb && keep) nb.scrollTop = st;
}
function kpHome(){
  var w = kpWx(game.day), un = KP.notes.map(function(n, i){ return {n: n, i: i}; }).filter(function(x){ return !x.n.r; }).slice(0, 3), mu = kpUnread(), ow = KP.orders.filter(function(o){ return o.st === 'wait'; }).length;
  var h = '<div class="kpap kphm ' + (kpNight() ? 'nt' : 'day') + '" style="background:' + WPS[KP.wp][1] + '"><div class="kpwid"><b id="kpwt">' + fmtClock(game.clock) + '</b><span>' + weekdayName(game.day) + ' · ' + extDateStr(game.day) + '</span><small>' + w.e + ' ' + kpTemp() + '°</small></div>';
  un.forEach(function(x){ h += '<div class="kpnt" data-a="note" data-b="' + x.i + '"><em>' + x.n.ic + '</em><div><b>' + esc(x.n.t) + '</b> · ' + x.n.c + '<small>' + esc(x.n.x) + '</small></div></div>'; });
  h += '<div class="kpgr">'; KAPPS.forEach(function(p){ var bd = p[0] === 'msg' ? mu : (p[0] === 'eda' ? ow : (p[0] === 'calls' ? kpMiss() : 0)), lb = p[2]; if(p[0] === 'chg') lb = KP.chg ? 'Заряжается' : 'Зарядка'; h += '<div class="kpi" data-a="app" data-b="' + p[0] + '"><u style="background:' + p[3] + '">' + p[1] + '</u>' + lb + (bd ? '<i>' + bd + '</i>' : '') + '</div>'; });
  return h + '</div></div>';
}
function kpAct(a, b){
  if(a === 'close'){ kpClose(); return; }
  if(a === 'home'){ if(KP.shade){ KP.shade = 0; kpSh(); return; } KP.app = ''; KP.ts = ''; KP.cmO = 0; KP.ch = null; KP.tv = null; kpR(); return; }
  if(a === 'chg'){ kpCharge(); kpR(1); return; }
  if(KP.bat <= 0) return;
  if(kpAct2(a, b)) return;
  if(a === 'app'){ if(b === 'chg'){ kpCharge(); kpR(1); return; } KP.app = b === 'cal' ? 'wx' : b; KP.ts = b === 'cal' ? 'c' : (b === 'wx' ? 'w' : (b === 'eda' ? 'menu' : (b === 'tok' ? 'feed' : ''))); KP.cmO = 0; KP.ch = null; KP.tv = null; kpR(); return; }
  if(a === 'note'){ var n = KP.notes[+b]; if(n){ n.r = 1; kpBadge(); if(n.ap){ KP.app = n.ap; KP.ts = n.ap === 'eda' ? 'ord' : (n.t === 'Календарь' ? 'c' : (n.ap === 'wx' ? 'w' : '')); } } kpR(); return; }
  /* КотоЕда */
  if(a === 'etab'){ KP.ts = b; kpR(); return; }
  if(a === 'ec'){ KP.fc = +b; kpR(1); return; }
  if(a === 'eq'){ var p = b.split('|'); KP.q[p[0]] = Math.max(1, Math.min(9, (KP.q[p[0]] || 1) + (+p[1]))); kpR(1); return; }
  if(a === 'ea'){ var q = KP.q[b] || 1; KP.cart[b] = Math.min(20, (KP.cart[b] || 0) + q); KP.q[b] = 1; try{ tone(880, .06, 'triangle', .05); }catch(e){} kpR(1); return; }
  if(a === 'ecp'){ var p2 = b.split('|'); KP.cart[p2[0]] = Math.max(0, Math.min(20, (KP.cart[p2[0]] || 0) + (+p2[1]))); if(!KP.cart[p2[0]]) delete KP.cart[p2[0]]; kpR(1); return; }
  if(a === 'ecd'){ delete KP.cart[b]; kpR(1); return; }
  if(a === 'eco'){ kpCheckout(); kpR(1); return; }
  /* КотоТок */
  if(a === 'ttab'){ KP.ts = b; KP.cmO = 0; kpR(); return; }
  if(a === 'topen'){ KP.ti = +b; KP.ts = 'feed'; kpR(); return; }
  if(a === 'tl'){ KP.likes[KP.ti] ? delete KP.likes[KP.ti] : KP.likes[KP.ti] = 1; kpCard(''); return; }
  if(a === 'tf'){ KP.favs[KP.ti] ? delete KP.favs[KP.ti] : KP.favs[KP.ti] = 1; kpCard(''); return; }
  if(a === 'tcm'){ KP.cmO = KP.cmO ? 0 : 1; kpCard(''); return; }
  if(a === 'tcs'){ var inp = $('kpci'), v = inp ? inp.value.trim() : ''; if(v){ (KP.uc[KP.ti] = KP.uc[KP.ti] || []).push(v.slice(0, 80)); KP.cmt++; if(!KP.nl) KP.nl = kpNow() + 100; } kpCard(''); return; }
  /* КотоТюб */
  if(a === 'tvo'){ KP.tv = +b; kpR(); return; }
  if(a === 'tvb'){ KP.tv = null; kpR(); return; }
  if(a === 'tvc'){ KP.tc = +b; kpR(1); return; }
  if(a === 'tvl'){ KP.tl[KP.tv] ? delete KP.tl[KP.tv] : KP.tl[KP.tv] = 1; kpR(1); return; }
  if(a === 'tvp'){ var e1 = document.querySelector('#kpa .kppl'), e2 = document.querySelector('#kpa .kppg'); if(e1) e1.classList.toggle('ps'); if(e2) e2.classList.toggle('ps'); return; }
  /* Мессенджер */
  if(a === 'chat'){ KP.ch = b; kpChat(b).u = 0; kpBadge(); kpR(); var bd = document.querySelector('#kpa .kpbody'); if(bd) bd.scrollTop = 99999; return; }
  if(a === 'chb'){ KP.ch = null; kpR(); return; }
  if(a === 'rep'){ var ch = kpChat(KP.ch), ev = KE[ch.p]; if(ev){ var o = ev[2][+b]; ch.h.push([1, o[0]]); ch.p = -1; kmS(ch).ask = ''; kmTrim(ch); kmRender(); if(ev[5] === 'inv') famInvAnswer(+b); kmPreset(o[1]); } return; }
  if(a === 'send'){ var mi = $('kpmi'), tx = mi ? mi.value.trim() : ''; if(!tx) return; mi.value = ''; if(KP.ch === 'chef') chefUser(tx); else kmUser(tx); mi.focus(); return; }
  /* Погода / календарь */
  if(a === 'wtab'){ KP.ts = b; kpR(1); return; }
}
function kpCharge(){
  if(KP.chg){ KP.chg = 0; return; }
  if(game.phase !== 'home'){ kpNote('Телефон', 'Заряжать телефон можно только дома', '🔌'); return; }
  KP.chg = 1; kpNote('Телефон', 'Зарядка подключена', '🔌');
}

/* ---- приложения ---- */
function kpEda(){
  var c = kpCart(), t = KP.ts || 'menu', h = '', i, ow = KP.orders.filter(function(o){ return o.st !== 'done'; }).length;
  if(t === 'menu'){
    h += '<input class="kpsr" id="kpfq" placeholder="🔎 Найти блюдо" value="' + esc(KP.fq) + '"><div class="kpch"><button class="' + (KP.fc < 0 ? 'on' : '') + '" data-a="ec" data-b="-1">🕘 Недавно</button>'; KCAT.forEach(function(x, ci){ h += '<button class="' + (ci === KP.fc ? 'on' : '') + '" data-a="ec" data-b="' + ci + '">' + x[0] + ' ' + x[1] + '</button>'; }); h += '</div><div id="kpfl">' + kpEList() + '</div>';
  }else if(t === 'cart'){
    if(!c.n) h += '<p style="text-align:center;margin:3em 0;color:#9a7a5a">🛒<br>Корзина пуста</p>';
    c.rows.forEach(function(r){ h += '<div class="kpit"><div class="kpim sm" style="background:hsl(' + (r.it.c * 26) + ',80%,88%)">' + r.it.e + '</div><div class="kpin"><b>' + esc(r.it.n) + '</b><div class="kpr"><span>' + (r.it.p * r.q) + ' ◈</span><span class="kpq"><button data-a="ecp" data-b="' + r.it.id + '|-1">−</button><i>' + r.q + '</i><button data-a="ecp" data-b="' + r.it.id + '|1">+</button></span><button class="kpbn" style="background:#d8c0a0" data-a="ecd" data-b="' + r.it.id + '">✕</button></div></div></div>'; });
    if(c.n){ h += '<div class="kptot"><div><span>Товары</span><span>' + c.sum + ' ◈</span></div><div><span>Доставка</span><span>' + (c.fee ? c.fee + ' ◈' : 'бесплатно') + '</span></div><div class="g"><span>Итого</span><span>' + c.tot + ' ◈</span></div><div style="color:#8a6a4a;font-size:.85em"><span>На счёте</span><span>' + game.money + ' ◈</span></div></div>' + (game.money < c.tot ? '<p style="color:#d03a3a;margin-top:.5em">Не хватает ' + (c.tot - game.money) + ' ◈</p>' : '') + '<button class="kpbig" data-a="eco"' + (game.money < c.tot ? ' disabled' : '') + '>Оформить заказ · ' + c.tot + ' ◈</button>'; }
  }else{
    if(!KP.orders.length) h += '<p style="text-align:center;margin:3em 0;color:#9a7a5a">📦<br>Заказов пока нет</p>';
    var now = kpNow(), ST = {cook: ['Готовится 🍳', 1], way: ['Курьер в пути 🛵', 2], wait: ['Курьер у двери 🔔', 3], done: ['Доставлен ✅', 4]};
    KP.orders.forEach(function(o){ var s = ST[o.st] || ST.done, items = []; for(var k in o.it) if(KI[k]) items.push(KI[k].e + ' ' + KI[k].n + ' x' + o.it[k]); var left = Math.max(0, Math.ceil(o.tA - now));
      h += '<div class="kptot" style="margin-bottom:.6em"><div><b>Заказ №' + o.n + '</b><span>' + o.tot + ' ◈</span></div><div style="font-size:.9em">' + s[0] + (o.st === 'cook' || o.st === 'way' ? ' · ещё ~' + left + ' мин' : '') + '</div><div class="kpst2"><i class="on"></i><i class="' + (s[1] >= 2 ? 'on' : '') + '"></i><i class="' + (s[1] >= 3 ? 'on' : '') + '"></i><i class="' + (s[1] >= 4 ? 'on' : '') + '"></i></div><div style="font-size:.8em;color:#8a6a4a;display:block">' + esc(items.join(', ')) + '</div>' + (o.st === 'wait' ? '<div style="font-size:.85em;color:#e0600c;display:block">' + (game.phase === 'home' ? 'Курьер стучит: откройте входную дверь.' : 'Вернитесь домой, курьер ждёт.') + '</div>' : '') + '<button class="kpbn" style="margin:.5em 0 0;width:100%" data-a="erep" data-b="' + o.n + '">🔁 Повторить заказ</button></div>'; });
  }
  var foot = '<div class="kptb"><button class="' + (t === 'menu' ? 'on' : '') + '" data-a="etab" data-b="menu"><em>🍽</em>Меню</button><button class="' + (t === 'cart' ? 'on' : '') + '" data-a="etab" data-b="cart"><em>🛒</em>Корзина' + (c.n ? ' (' + c.n + ')' : '') + '</button><button class="' + (t === 'ord' ? 'on' : '') + '" data-a="etab" data-b="ord"><em>📦</em>Заказы' + (ow ? ' (' + ow + ')' : '') + '</button></div>';
  return kpFrame('a-eda', 'КотоЕда', '🛵', h, foot);
}
function kpCardHtml(i, cls){
  var v = kpVid(i), lk = KP.likes[i] ? 1 : 0, uc = KP.uc[i] || [], cms = v.cm.concat(uc);
  var h = '<div class="kptk ' + cls + '" style="background:linear-gradient(165deg,hsl(' + v.h + ',65%,38%),hsl(' + ((v.h + 60) % 360) + ',60%,14%))"><div class="kpstg"><span class="kpe">' + v.e + '</span><i class="kpf f1">✨</i><i class="kpf f2">🐾</i><i class="kpf f3">💫</i></div>';
  h += '<div class="kpsd"><div><button class="' + (lk ? 'on' : '') + '" data-a="tl">' + (lk ? '❤️' : '🤍') + '</button><span>' + kpNum(v.l + lk) + '</span></div><div><button data-a="tcm">💬</button><span>' + (v.cm.length + uc.length) + '</span></div><div><button class="' + (KP.favs[i] ? 'on' : '') + '" data-a="tf">⭐</button><span>' + (KP.favs[i] ? 'в избр.' : 'избр.') + '</span></div></div>';
  h += '<div class="kptx"><b>' + v.a + '</b><br>' + v.c + '<br><span style="opacity:.8">' + v.tg + '</span><br><small>👁 ' + kpNum(v.v) + ' просмотров · свайп ↑ дальше</small></div>';
  if(KP.cmO){ h += '<div class="kpsh"><b style="margin-bottom:.4em">Комментарии (' + cms.length + ')</b><div class="kpcl">'; cms.forEach(function(c, k){ h += '<p><b>' + (k < v.cm.length ? TKA[(i + k) % TKA.length] : 'вы') + ':</b> ' + esc(c) + '</p>'; }); h += '</div><div class="kpin2"><input id="kpci" maxlength="80" placeholder="Ваш комментарий..."><button class="kpbn" data-a="tcs">➤</button></div><button class="kpbn" style="margin-top:.5em;background:#d8c8b0;color:#241a10" data-a="tcm">Закрыть</button></div>'; }
  return h + '</div>';
}
function kpCard(cls){ var w = $('kptkw'); if(w) w.innerHTML = kpCardHtml(KP.ti, cls || 'kpst'); }
function kpGo(d){ if(KP.shade) return; if(KP.app !== 'tok' || KP.ts === 'fav' || KP.cmO) return; var n = Math.max(0, KP.ti + d); if(n === KP.ti) return; KP.ti = n; var w = $('kptkw'); if(w) w.innerHTML = kpCardHtml(n, d > 0 ? '' : 'dn'); try{ tone(600 + (n % 5) * 40, .04, 'triangle', .03); }catch(e){} }
function kpTok(){
  var t = KP.ts || 'feed', h = '<div class="kpap a-tok" style="padding-top:0"><div class="kptt"><span class="' + (t === 'feed' ? 'on' : '') + '" data-a="ttab" data-b="feed">Лента</span><span class="' + (t === 'fav' ? 'on' : '') + '" data-a="ttab" data-b="fav">⭐ Избранное</span></div>';
  if(t === 'fav'){
    var ks = Object.keys(KP.favs).map(Number).sort(function(a, b){ return b - a; }); h += '<div class="kpbody" style="padding-top:5.6em;background:#111">' + (ks.length ? '' : '<p style="text-align:center;color:#aaa;margin-top:3em">Нет избранных видео.<br>Нажми ⭐ под роликом.</p>');
    ks.forEach(function(i){ var v = kpVid(i); h += '<div class="kptr" style="background:#222;color:#fff" data-a="topen" data-b="' + i + '"><span style="font-size:2em">' + v.e + '</span><span style="flex:1;margin-left:.6em"><b>' + v.a + '</b><small>' + v.c + '</small></span><b>▶</b></div>'; }); return h + '</div></div>';
  }
  return h + '<div id="kptkw" style="position:absolute;inset:0">' + kpCardHtml(KP.ti, 'kpst') + '</div></div>';
}
function kpTubeList(){
  var q = KP.tq.trim().toLowerCase(), cat = KTC[KP.tc], h = '', n = 0;
  KTV.forEach(function(v, i){ if((KP.tc && v[3] !== cat) || (q && (v[0] + ' ' + v[1]).toLowerCase().indexOf(q) < 0)) return; n++; h += '<div class="kpvc" data-a="tvo" data-b="' + i + '"><div class="kpvt" style="background:linear-gradient(135deg,hsl(' + (i * 31) % 360 + ',60%,40%),hsl(' + (i * 31 + 50) % 360 + ',55%,18%))">' + v[2] + '<small>' + v[5] + '</small></div><b>' + esc(v[0]) + '</b><span>' + esc(v[1]) + ' · ' + kpNum(v[4] + (KP.tl[i] ? 1 : 0)) + ' просмотров</span></div>'; });
  return n ? h : '<p style="text-align:center;color:#a898a8;margin:2em 0">Ничего не найдено</p>';
}
function kpTube(){
  if(KP.tv !== null){
    var v = KTV[KP.tv], i = KP.tv, rel = '';
    KTV.forEach(function(x, k){ if(k !== i && x[3] === v[3]) rel += '<div class="kptr" style="background:#2c242c;color:#fff" data-a="tvo" data-b="' + k + '"><span><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></span><span style="font-size:1.6em">' + x[2] + '</span></div>'; });
    return '<div class="kpap a-tube"><div class="kph"><button class="kpbk" data-a="tvb">‹</button><b>▶ КотоТюб</b></div><div class="kpbody"><div class="kppl" style="background:linear-gradient(135deg,hsl(' + (i * 31) % 360 + ',60%,40%),hsl(' + (i * 31 + 50) % 360 + ',55%,18%))" data-a="tvp"><span class="kpe">' + v[2] + '</span></div><div class="kppg"><i></i></div><b style="font-size:1.1em">' + esc(v[0]) + '</b><br><span style="color:#a898a8;font-size:.9em">' + esc(v[1]) + ' · ' + kpNum(v[4] + (KP.tl[i] ? 1 : 0)) + ' просмотров · ' + v[5] + '</span><div class="kpac"><button class="' + (KP.tl[i] ? 'on' : '') + '" data-a="tvl">👍 ' + (KP.tl[i] ? 'Нравится' : 'Лайк') + '</button><button data-a="tvp">⏯ Пауза</button><button data-a="tvb">← К списку</button></div>' + (rel ? '<b>Похожие</b><div style="margin-top:.5em">' + rel + '</div>' : '') + '</div></div>';
  }
  var h = '<input class="kpsr" id="kpq" placeholder="🔎 Поиск видео" value="' + esc(KP.tq) + '"><div class="kpch">'; KTC.forEach(function(c, k){ h += '<button class="' + (k === KP.tc ? 'on' : '') + '" data-a="tvc" data-b="' + k + '">' + c + '</button>'; });
  return kpFrame('a-tube', 'КотоТюб', '▶', h + '</div><div id="kpl">' + kpTubeList() + '</div>');
}
function kpMsg(){
  if(KP.ch){
    var c = KC.filter(function(x){ return x.id === KP.ch; })[0], ch = kpChat(c.id), h = '';
    h = (c.id === 'chef') ? chefBubbles(ch) : kmBubbles(ch);

    return '<div class="kpap a-msg"><div class="kph"><button class="kpbk" data-a="chb">‹</button><b>' + c.e + ' ' + c.n + '</b></div><div class="kpbody">' + h + '</div><div class="kpin2 ft"><input id="kpmi" maxlength="200" placeholder="' + (c.id === 'chef' ? 'Напиши Шефу...' : 'Напиши маме...') + '"><button class="kpbn" data-a="send">➤</button></div></div>';
  }
  var h2 = ''; KC.forEach(function(c){ var ch = kpChat(c.id), last = ch.h.length ? ch.h[ch.h.length - 1][1] : 'Нет сообщений'; h2 += '<div class="kpct" data-a="chat" data-b="' + c.id + '"><u style="background:' + c.c + '">' + c.e + '</u><div><b>' + c.n + '</b><small>' + esc(last) + '</small></div>' + (ch.u ? '<i>' + ch.u + '</i>' : '') + '</div>'; });
  return kpFrame('a-msg', 'Мессенджер', '💬', h2 + '<small style="color:#8a7a6a">Мама и Шеф пишут в течение игровых суток. Отвечайте готовыми фразами или пишите своими словами: они ответят.</small>');
}
function kpBank(){
  var inc = 0, out = 0; KP.tx.forEach(function(t){ if(t.a > 0) inc += t.a; else out -= t.a; });
  var h = '<div class="kpcd"><small>МурБанк · основной счёт</small><b>' + game.money + ' ◈</b><small>Поступления ' + inc + ' ◈ · Расходы ' + out + ' ◈</small></div><b>История операций</b><div style="margin-top:.5em">';
  if(!KP.tx.length) h += '<p style="color:#7a86a8;text-align:center;margin:2em 0">Операций пока нет</p>';
  KP.tx.forEach(function(t){ h += '<div class="kptr"><span>' + esc(t.t) + '<small>День ' + t.d + ' · ' + t.c + '</small></span><b class="' + (t.a > 0 ? 'p' : 'm') + '">' + (t.a > 0 ? '+' : '') + t.a + ' ◈</b></div>'; });
  return kpFrame('a-bank', 'МурБанк', '💳', h + '</div>');
}
function kpWxCal(){
  var t = KP.ts || 'w', w = kpWx(game.day), h = '<div class="kptab"><button class="' + (t === 'w' ? 'on' : '') + '" data-a="wtab" data-b="w">⛅ Погода</button><button class="' + (t === 'c' ? 'on' : '') + '" data-a="wtab" data-b="c">📅 Календарь</button></div>', d;
  if(t === 'w'){
    h += '<div class="kpw1"><em>' + w.e + '</em><b>' + kpTemp() + '°</b><div>' + w.n + ' · Мурзбург</div><small>' + fmtClock(game.clock) + '</small></div>';
    for(d = game.day; d < game.day + 5; d++){ var x = kpWx(d); h += '<div class="kprw' + (d === game.day ? ' td' : '') + '"><span>' + weekdayName(d) + '<small style="display:block;opacity:.7">' + extDateStr(d) + '</small></span><span>' + x.e + ' ' + x.n + '</span><b>' + x.t + '°</b></div>'; }
  }else{
    h += '<div class="kpw1"><b style="font-size:2.4em">' + weekdayName(game.day) + '</b><div>' + extDateFull(game.day) + ' · День ' + game.day + ' · ' + fmtClock(game.clock) + '</div></div><b>Расписание смен</b><div style="margin-top:.5em">';
    for(d = game.day; d < game.day + 7; d++){ var j = jobFor(d); h += '<div class="kprw' + (d === game.day ? ' td' : '') + '"><span>' + weekdayName(d) + '<small style="display:block;opacity:.7">' + extDateStr(d) + '</small></span><span style="text-align:right">' + jobIcon(j) + '</span></div>'; }
    h += '</div>';
  }
  return kpFrame('a-wx', t === 'w' ? 'Погода' : 'Календарь', t === 'w' ? '⛅' : '📅', h);
}

/* ---- v3: шторка, настройки, дела, звонки, банк, поиск в КотоЕде ---- */
var WPS = [['Закат', 'linear-gradient(170deg,#f6dcb4,#eaa078 42%,#6b4e8f 100%)', 0], ['Мята', 'linear-gradient(170deg,#d4f5e4,#5ab89a 50%,#2a5a7a)', 40], ['Молоко', 'linear-gradient(170deg,#fffaf2,#f0dcc4 55%,#c09870)', 60], ['Сакура', 'linear-gradient(170deg,#ffe0ec,#f090b4 50%,#8a4a8a)', 80], ['Космос', 'linear-gradient(170deg,#3a2a7a,#14143a 65%,#050510)', 100]];
var KCS = [['Классика', '#2c2c34', '#0c0c10', 0], ['Розовый', '#f4a8c4', '#c06088', 30], ['Лимон', '#f4e070', '#b8a020', 30], ['Океан', '#5a9af0', '#1a3a8a', 50], ['Золото', '#f6d070', '#9a7018', 120]];
var KCT = [['inc', '💰', 'Доходы', '#34c27a'], ['food', '🍔', 'Еда', '#ff8a1c'], ['trans', '🚌', 'Транспорт', '#4aa8e8'], ['shop', '🛍', 'Покупки', '#a85ae8'], ['oth', '📦', 'Прочее', '#8a94a8']];
function kpTk(t){ if(t.k) return t.k; var x = t.t || ''; if(t.a > 0) return 'inc'; if(/КотоЕда|Еда|еда/.test(x)) return 'food'; if(/Такси|Автобус|Билет|Проезд|Бензин/i.test(x)) return 'trans'; if(/магазин|Покупк|Обои|Чехол|Одежд/i.test(x)) return 'shop'; return 'oth'; }
function kpNight(){ var h = Math.floor(game.clock / 60) % 24; return KP.th === 'n' || (KP.th === 'a' && (h < 7 || h >= 20)); }
function kpMiss(){ return KP.calls.filter(function(c){ return c.s === 'miss'; }).length; }
function kpSnd(){ if(KP.snd === 's') return; if(KP.snd === 'v'){ vib([120, 60, 120]); return; } try{ tone(988, .08, 'sine', .05); setTimeout(function(){ tone(1319, .12, 'sine', .05); }, 110); }catch(e){} }
function kpSkin(){ var p = document.querySelector('#kpw .kpph'), c = KCS[KP.cs] || KCS[0]; if(p) p.style.background = 'linear-gradient(145deg,' + c[1] + ',' + c[2] + ')'; }
function kpCall(c, st){ KP.calls.unshift({n: c.name, em: c.em, d: game.day, c: fmtClock(game.clock), s: st}); if(KP.calls.length > 30) KP.calls.length = 30; if(st === 'miss') kpNote('Звонки', 'Пропущенный звонок: ' + c.name, '📵', 'calls'); }
function kpSh(){
  var el = $('ksh'); if(!el) return; el.className = 'ksh' + (KP.shade ? ' on' : ''); if(!KP.shade) return;
  var o = el.querySelector('.ksl'), st = o ? o.scrollTop : 0;
  var h = '<div class="ksb"><button class="' + (KP.dnd ? 'on' : '') + '" data-a="sdnd">' + (KP.dnd ? '🔕 Не беспокоить' : '🔔 Звук включён') + '</button><button data-a="sread">✓ Прочитать всё</button><button data-a="sclr">🗑 Очистить</button></div><div class="ksl">';
  if(!KP.notes.length) h += '<p style="text-align:center;opacity:.6;margin:3em 0">Уведомлений нет 🐾</p>';
  KP.notes.forEach(function(n, i){ h += '<div class="ksn' + (n.r ? ' rd' : '') + '" data-a="sn" data-b="' + i + '"><em>' + n.ic + '</em><div><b>' + esc(n.t) + '</b> · ' + n.c + '<small>' + esc(n.x) + '</small></div></div>'; });
  el.innerHTML = h + '</div><div class="ksg" data-a="shade"><i></i></div>'; o = el.querySelector('.ksl'); if(o) o.scrollTop = st;
}
function kpAct2(a, b){
  var i, o;
  if(extAct(a, b)) return 1;
  if(a === 'shade'){ KP.shade = KP.shade ? 0 : 1; kpSh(); return 1; }
  if(a === 'sdnd'){ KP.dnd = KP.dnd ? 0 : 1; kpSh(); kpR(1); return 1; }
  if(a === 'sread'){ KP.notes.forEach(function(n){ n.r = 1; }); kpBadge(); kpSh(); kpR(1); return 1; }
  if(a === 'sclr'){ KP.notes = []; kpBadge(); kpSh(); kpR(1); return 1; }
  if(a === 'sn'){ KP.shade = 0; kpSh(); kpAct('note', b); return 1; }
  if(a === 'erep'){ o = KP.orders.filter(function(x){ return x.n === +b; })[0]; if(o){ for(i in o.it) if(KI[i]) KP.cart[i] = Math.min(20, (KP.cart[i] || 0) + o.it[i]); KP.ts = 'cart'; kpR(); } return 1; }
  if(a === 'dtab'){ KP.ts = b; kpR(1); return 1; }
  if(a === 'tda'){ var inp = $('kpti'), v = inp ? inp.value.trim() : ''; if(v){ KP.todo.unshift({x: v.slice(0, 60), d: 0}); if(KP.todo.length > 30) KP.todo.length = 30; } kpR(1); return 1; }
  if(a === 'tdt'){ if(KP.todo[+b]) KP.todo[+b].d ^= 1; kpR(1); return 1; }
  if(a === 'tdd'){ KP.todo.splice(+b, 1); kpR(1); return 1; }
  if(a === 'cb'){ o = KP.calls[+b]; if(o){ o.s = 'back'; KP.calls.unshift({n: o.n, em: o.em, d: game.day, c: fmtClock(game.clock), s: 'out'}); kpBadge(); kpR(1); try{ tone(660, .1, 'triangle', .05); }catch(e){} setTimeout(function(){ kpNote(o.n, 'Спасибо, что перезвонили! Если что-то срочное, звоните в рабочие часы.', o.em, 'calls'); }, 2500); } return 1; }
  if(a === 'ssnd'){ KP.snd = b; kpSnd(); kpR(1); return 1; }
  if(a === 'sth'){ KP.th = b; kpR(1); return 1; }
  if(a === 'swp' || a === 'scs'){
    var W = a === 'swp', L = W ? WPS : KCS, ow = W ? KP.ownW : KP.ownC, it = L[+b], pr = it[W ? 2 : 3];
    if(!ow[b]){ if(game.money < pr){ kpNote('МурБанк', 'Не хватает ' + (pr - game.money) + ' ◈ на покупку', '🏦', 'bank'); return 1; } game.money -= pr; KP.lm = game.money; kpTx((W ? 'Обои «' : 'Чехол «') + it[0] + '»', -pr); topBar(); ow[b] = 1; save(); }
    if(W) KP.wp = +b; else KP.cs = +b; kpSkin(); kpR(1); return 1;
  }
  return 0;
}
function kpEItem(it){ var q = KP.q[it.id] || 1; return '<div class="kpit"><div class="kpim" style="background:hsl(' + (it.c * 26) + ',80%,88%)">' + it.e + '</div><div class="kpin"><b>' + esc(it.n) + '</b><small>' + esc(it.d) + '</small><div class="kpr"><span>' + it.p + ' ◈</span><span class="kpq"><button data-a="eq" data-b="' + it.id + '|-1">−</button><i>' + q + '</i><button data-a="eq" data-b="' + it.id + '|1">+</button></span><button class="kpbn" data-a="ea" data-b="' + it.id + '">В корзину</button></div></div></div>'; }
function kpEList(){
  var s = KP.fq.trim().toLowerCase(), L = [], h = '', seen = {};
  if(s) L = KIL.filter(function(x){ return (x.n + ' ' + x.d).toLowerCase().indexOf(s) >= 0; });
  else if(KP.fc < 0){ KP.orders.forEach(function(o){ for(var k in o.it) if(KI[k] && !seen[k] && L.length < 10){ seen[k] = 1; L.push(KI[k]); } }); if(KP.orders.length) h += '<button class="kpbig" style="margin:0 0 .7em" data-a="erep" data-b="' + KP.orders[0].n + '">🔁 Повторить последний заказ</button>'; }
  else L = KCAT[KP.fc][2].map(function(x, ii){ return KI['kd' + KP.fc + '_' + ii]; });
  L.forEach(function(it){ h += kpEItem(it); });
  if(!L.length) h += '<p style="text-align:center;margin:2em 0;color:#9a7a5a">' + (s ? 'Ничего не найдено' : 'Вы ещё ничего не заказывали') + '</p>';
  return h + '<small style="color:#8a6a4a">Доставка ' + KDEL + ' ◈, бесплатно от 60 ◈. Курьер привозит заказ к двери дома.</small>';
}
function kpTodo(){
  var t = KP.ts === 'l' ? 'l' : 's', d, h = '<div class="kptab"><button class="' + (t === 's' ? 'on' : '') + '" data-a="dtab" data-b="s">📅 Смены</button><button class="' + (t === 'l' ? 'on' : '') + '" data-a="dtab" data-b="l">✅ Заметки</button></div>';
  if(t === 's'){ for(d = game.day; d < game.day + 14; d++){ var j = jobFor(d); h += '<div class="kptr"' + (d === game.day ? ' style="border-left:.35em solid #e08a20"' : '') + '><span>' + weekdayName(d) + (d === game.day ? ' · сегодня' : (d === game.day + 1 ? ' · завтра' : '')) + '<small>' + extDateStr(d) + '</small></span><b style="text-align:right">' + jobIcon(j) + '</b></div>'; } }
  else{
    h += '<div class="kpin2"><input id="kpti" maxlength="60" placeholder="Новое дело или заметка..."><button class="kpbn" data-a="tda">＋</button></div><div style="margin-top:.7em">';
    KP.todo.forEach(function(x, i){ h += '<div class="kptr"><span data-a="tdt" data-b="' + i + '" style="flex:1;' + (x.d ? 'text-decoration:line-through;opacity:.5' : '') + '">' + (x.d ? '✅ ' : '⬜ ') + esc(x.x) + '</span><button class="kpbn" style="background:#d8c0a0;color:#3a2a1a" data-a="tdd" data-b="' + i + '">✕</button></div>'; });
    if(!KP.todo.length) h += '<p style="text-align:center;margin:2em 0;color:#9a7a5a">Пока пусто. Запишите дело, например «купить молоко».</p>';
    h += '</div>';
  }
  return kpFrame('a-td', 'Дела', '📝', h);
}
function kpCalls(){
  var h = ''; if(!KP.calls.length) h = '<p style="text-align:center;margin:3em 0;color:#5a7a6a">📞<br>Звонков пока нет</p>';
  KP.calls.forEach(function(c, i){ var st = c.s === 'miss' ? '📵 Пропущенный' : (c.s === 'in' ? '✅ Принятый' : (c.s === 'out' ? '↗ Исходящий' : '↩ Перезвонили')); h += '<div class="kptr"><span><b style="color:' + (c.s === 'miss' ? '#d03a3a' : 'inherit') + '">' + c.em + ' ' + esc(c.n) + '</b><small>' + st + ' · день ' + c.d + ', ' + c.c + '</small></span>' + (c.s === 'miss' ? '<button class="kpbn" data-a="cb" data-b="' + i + '">📞 Перезвонить</button>' : '') + '</div>'; });
  return kpFrame('a-call', 'Звонки', '📞', h);
}
function kpSet(){
  function ch(a, cur, L){ var x = '<div class="kpch" style="flex-wrap:wrap">'; L.forEach(function(v){ x += '<button class="' + (cur === v[0] ? 'on' : '') + '" data-a="' + a + '" data-b="' + v[0] + '">' + v[1] + '</button>'; }); return x + '</div>'; }
  function shop(L, own, cur, a, pi){ var x = ''; L.forEach(function(v, i){ var sw = a === 'swp' ? v[1] : 'linear-gradient(145deg,' + v[1] + ',' + v[2] + ')'; x += '<div class="kptr"><span style="display:flex;gap:.6em;align-items:center"><i style="display:block;width:2.2em;height:2.2em;border-radius:.6em;background:' + sw + '"></i>' + v[0] + '</span>' + (own[i] ? (cur === i ? '<b>✓ выбрано</b>' : '<button class="kpbn" data-a="' + a + '" data-b="' + i + '">Выбрать</button>') : '<button class="kpbn" data-a="' + a + '" data-b="' + i + '">' + v[pi] + ' ◈</button>') + '</div>'; }); return x; }
  var h = '<b>Уведомления</b><div class="kptr" style="margin-top:.5em" data-a="sdnd"><span>🔕 Не беспокоить<small>без всплывашек и звука везде</small></span><b>' + (KP.dnd ? 'ВКЛ' : 'выкл') + '</b></div>';
  h += '<b>Звук</b>' + ch('ssnd', KP.snd, [['m', '🔔 Мелодия'], ['s', '🔕 Тихо'], ['v', '📳 Вибрация']]);
  h += '<b>Тема</b>' + ch('sth', KP.th, [['a', '🌗 Авто (ночью тёмная)'], ['d', '☀️ Светлая'], ['n', '🌙 Тёмная']]);
  h += '<p style="margin:.7em 0 .3em"><b>Обои</b> <small style="color:#7a6a5a">на счёте ' + game.money + ' ◈</small></p>' + shop(WPS, KP.ownW, KP.wp, 'swp', 2) + '<p style="margin:.7em 0 .3em"><b>Чехлы</b></p>' + shop(KCS, KP.ownC, KP.cs, 'scs', 3);
  return kpFrame('a-set', 'Настройки', '⚙️', h);
}
function kpBank(){
  var inc = 0, out = 0, cat = {}, wk = {}, cur = Math.floor((game.day - 1) / 7), mx = 1, w, h;
  KP.tx.forEach(function(t){ var k = kpTk(t), x = Math.floor((t.d - 1) / 7); wk[x] = wk[x] || [0, 0]; if(t.a > 0){ inc += t.a; wk[x][0] += t.a; }else{ out -= t.a; wk[x][1] -= t.a; cat[k] = (cat[k] || 0) - t.a; } });
  h = '<div class="kpcd"><small>МурБанк · основной счёт</small><b>' + game.money + ' ◈</b><small>Поступления ' + inc + ' ◈ · Расходы ' + out + ' ◈</small></div><b>Траты по категориям</b><div style="margin-top:.4em">';
  KCT.slice(1).forEach(function(c){ var v = cat[c[0]] || 0; h += '<div class="kpcb"><span>' + c[1] + ' ' + c[2] + '</span><u><i style="width:' + (out ? Math.round(v / out * 100) : 0) + '%;background:' + c[3] + '"></i></u><b>' + v + '</b></div>'; });
  h += '</div><b>Доходы и расходы по неделям</b><div class="kpwk">';
  for(w = Math.max(0, cur - 3); w <= cur; w++){ var v = wk[w] || [0, 0]; mx = Math.max(mx, v[0], v[1]); }
  for(w = Math.max(0, cur - 3); w <= cur; w++){ var q = wk[w] || [0, 0]; h += '<div class="kpwc"><div class="kpwb"><i style="height:' + Math.round(q[0] / mx * 100) + '%;background:#34c27a"></i><i style="height:' + Math.round(q[1] / mx * 100) + '%;background:#e8604c"></i></div><small>нед. ' + (w + 1) + '</small></div>'; }
  h += '</div><small style="color:#7a86a8">🟩 доходы · 🟥 расходы</small><p style="margin:.8em 0 .3em"><b>История операций</b></p>';
  if(!KP.tx.length) h += '<p style="color:#7a86a8;text-align:center;margin:2em 0">Операций пока нет</p>';
  KP.tx.slice(0, 40).forEach(function(t){ var c = KCT.filter(function(x){ return x[0] === kpTk(t); })[0] || KCT[4]; h += '<div class="kptr"><span>' + c[1] + ' ' + esc(t.t) + '<small>День ' + t.d + ' · ' + t.c + '</small></span><b class="' + (t.a > 0 ? 'p' : 'm') + '">' + (t.a > 0 ? '+' : '') + t.a + ' ◈</b></div>'; });
  return kpFrame('a-bank', 'МурБанк', '💳', h);
}

/* ---- тик: заряд, заказы, сообщения, деньги, смена дня ---- */
function kpTick(dt){
  if(game.phase === 'title' || !game.needs) return;
  var now = kpNow(), ph = game.phase === 'home' || (game.phase === 'cut' && CUT && CUT.kind === 'parents'), dm;
  if(KP.lt == null) KP.lt = now; dm = now - KP.lt; KP.lt = now; if(dm < 0 || dm > 1440) dm = 0;
  if(KP.chg && ph) KP.bat += dm * 1.2; else KP.bat -= dm / 90;
  if(KP.open) KP.bat -= dt / 24;
  if(KP.chg && !ph) KP.chg = 0;
  KP.bat = Math.max(0, Math.min(100, KP.bat));
  if(KP.chg && KP.bat >= 100){ KP.chg = 0; kpNote('Телефон', 'Телефон полностью заряжен', '🔋'); }
  if(KP.bat > 25) KP.w20 = 0; if(KP.bat > 8) KP.w5 = 0;
  if(KP.bat <= 20 && !KP.w20 && KP.bat > 0){ KP.w20 = 1; kpNote('Телефон', 'У вас осталось мало заряда: ' + Math.round(KP.bat) + '%', '🪫'); }
  if(KP.bat <= 5 && !KP.w5 && KP.bat > 0){ KP.w5 = 1; kpNote('Телефон', 'Заряд почти на нуле! Поставьте телефон на зарядку дома', '🪫'); }
  if(KP.bat <= 0 && !KP.dead){ KP.dead = 1; if(KP.open){ KP.app = ''; kpR(); } } if(KP.bat > 0) KP.dead = 0;
  /* деньги -> банковская история */
  if(KP.lm == null) KP.lm = game.money; var dd = game.money - KP.lm;
  if(dd !== 0){ KP.lm = game.money; KP.acc += dd; KP.accT = 3; }
  if(KP.accT > 0){ KP.accT -= dt; if(KP.accT <= 0 && KP.acc !== 0){ var a = KP.acc; KP.acc = 0; var wk = game.phase === 'play' || game.phase === 'cafe'; kpTx(a > 0 ? (wk ? 'Зарплата и чаевые' : 'Поступление') : (game.phase === 'store' ? 'Покупки в магазине' : 'Траты'), a); } }
  /* новый день */
  if(!KP.ld) KP.ld = game.day;
  if(KP.ld !== game.day){ KP.ld = game.day; var tj = jobFor(game.day + 1); kpNote('Календарь', tj === 'off' ? 'Завтра выходной. Можно отдохнуть или сходить в магазин' : 'Завтра у вас рабочая смена: ' + jobIcon(tj), '📅', 'wx'); }
  /* заказы, курьер */
  kpOrders();
  var waiting = KP.orders.filter(function(o){ return o.st === 'wait'; }), cr = ph && waiting.length ? 1 : 0;
  if(cr && !KP.cr){ KP.cr = 1; if(waiting.some(function(o){ return !o.ann; })){ waiting.forEach(function(o){ o.ann = 1; }); kpBell(); showEvent('🛵 Кто-то стучит в дверь... Это курьер из «КотоЕда»: открой дверь.'); } }
  else if(!cr) KP.cr = 0;
  kdTick(dt, ph);
  /* сообщения и лайки */
  if(!KP.nm) KP.nm = now + 90; if(now >= KP.nm){ var sentM = kpIncoming(); KP.nm = now + (sentM === false ? 120 : 480 + Math.floor(Math.random() * 420)); }
  if(KP.nl && now >= KP.nl){ KP.nl = now + 220 + Math.floor(Math.random() * 180); kpNote('КотоТок', 'Вам поставили лайк под комментарием 💗', '❤️', 'tok'); }
  /* всплывающее уведомление */
  if(KP.popT > 0){ KP.popT -= dt; if(KP.popT <= 0){ var nb = $('kpn'); if(nb) nb.classList.remove('on'); } }
  if(KP.open){
    if(!ph || HM.act || HM.menu || HM.fadeCb || TAMRT.panel) kpClose(1);
    else{ kpSb(); KP.rt = (KP.rt || 0) + dt; if(KP.rt > 2){ KP.rt = 0; if(KP.app === 'eda' && KP.ts === 'ord') kpR(1); } }
  }
}
(function(){
  var _u = update; update = function(dt){ _u(dt); try{ kpTick(dt); }catch(e){ KP.err = e; } };
  var _pr = phoneRing; phoneRing = function(c){ if(KP.open) kpClose(1); if(c && !c.kl){ c.kl = 1; var tk = c.talk, ms = c.miss; c.talk = function(){ kpCall(c, 'in'); return tk.apply(c, arguments); }; c.miss = function(){ kpCall(c, 'miss'); if(ms) return ms.apply(c, arguments); }; } return _pr.apply(this, arguments); };
  var hn = $('hnav'), b = document.createElement('button'); b.id = 'kpb'; b.className = 'hnb'; b.title = 'Смартфон (P)'; b.innerHTML = '📱<i></i>'; hn.appendChild(b);
  b.addEventListener('click', function(){ au(); sClick(); if(KP.open) kpClose(); else kpOpen(); });
  kpBadge();
  window.addEventListener('keydown', function(e){
    var inp = e.target && e.target.tagName === 'INPUT';
    if(!KP.open){ if(e.code === 'KeyP' && game.phase === 'home' && !inp){ e.stopPropagation(); kpOpen(); } return; }
    e.stopPropagation();
    if(e.code === 'Escape'){ e.preventDefault(); if(KP.app || KP.ch || KP.tv !== null){ KP.app = ''; KP.ts = ''; KP.ch = null; KP.tv = null; KP.cmO = 0; kpR(); } else kpClose(); return; }
    if(e.code === 'KeyP' && !inp){ kpClose(); return; }
    if(e.code === 'Enter' && inp){ var t = e.target.id; if(t === 'kpci') kpAct('tcs'); else if(t === 'kpmi') kpAct('send'); else if(t === 'kpti') kpAct('tda'); return; }
    if(KP.app === 'tok' && !inp){ if(e.code === 'ArrowDown' || e.code === 'ArrowRight') kpGo(1); else if(e.code === 'ArrowUp' || e.code === 'ArrowLeft') kpGo(-1); }
  }, true);
})();

