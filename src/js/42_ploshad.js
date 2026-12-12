/* ===== 🐾 КОШАЧЬЯ ПЛОЩАДЬ: встречи игроков в реальном времени (Supabase Realtime) =====
   Передаётся только имя, внешность, одежда и позиция. Монеты и сохранения не передаются. */
var PL = null, PL_W = 360, PL_H = 520, PL_MAX = 10, PL_SAY = ['Привет!', 'Мяу!', '❤️', 'Пошли за мной', 'Пока!'];
function plNick(){ return String(EXT().nick || 'Кот').slice(0, 12); }
function plNum(v, max){ v = +v; return isFinite(v) ? Math.max(0, Math.min(max, v)) : 0; }
function plSend(ev){
  if(!PL || !PL.online) return; var m = PL.me;
  PL.ch.send({type: 'broadcast', event: ev || 'st', payload: {id: PL.id, n: plNick(), look: game.look, of: game.outfit || 0, x: m.x, y: m.y, tx: m.tx, ty: m.ty, e: Date.now() < m.et ? m.e : -1}});
}
function plGot(msg){
  var p = msg.payload; if(!PL || !p || typeof p.id !== 'string' || p.id === PL.id) return;
  var o = PL.others[p.id];
  if(!o){
    if(Object.keys(PL.others).length >= PL_MAX - 1) return;
    o = PL.others[p.id] = {x: plNum(p.x, PL_W), y: plNum(p.y, PL_H), e: -1, et: 0};
    setTimeout(plSend, 200);
  }
  o.n = String(p.n).slice(0, 12); o.look = cleanLook(p.look); o.of = plNum(p.of, OUTFITS.length - 1) | 0;
  o.tx = plNum(p.tx, PL_W); o.ty = plNum(p.ty, PL_H); o.seen = Date.now();
  if(p.e >= 0 && p.e < PL_SAY.length){ o.e = p.e | 0; o.et = Date.now() + 2500; }
}
function plConnect(){
  var S = PL; if(!S) return;
  if(!CLOUD_OK){ S.st.textContent = 'Площадь не настроена (cloud-config.js)'; return; }
  if(!window.supabase){
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.js';
    s.onload = plConnect; s.onerror = function(){ s.remove(); S.st.textContent = 'Нет интернета. Выйди и зайди ещё раз.'; };
    document.head.appendChild(s); return;
  }
  S.cl = window.supabase.createClient(CLOUD_URL, CLOUD_ANON, {auth: {persistSession: false}});
  S.ch = S.cl.channel('mp-ploshad-v1');
  S.ch.on('broadcast', {event: 'st'}, plGot)
    .on('broadcast', {event: 'bye'}, function(m){ delete S.others[m.payload.id]; })
    .subscribe(function(st){ if(PL !== S) return; S.online = st === 'SUBSCRIBED'; if(S.online) plSend(); S.st.textContent = S.online ? 'Ты на площади' : 'Нет связи (' + st + ')'; });
}
function plOpen(){
  if(PL) return;
  var el = document.createElement('div');
  el.style.cssText = 'position:fixed;inset:0;z-index:999;background:#1d2340;color:#ffe9c4;display:flex;flex-direction:column;font:16px sans-serif;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';
  el.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px"><button class="bt">‹ Домой</button><span>Подключаюсь…</span></div><canvas style="flex:1;min-height:0;width:100%;touch-action:none"></canvas><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:8px"></div>';
  document.body.appendChild(el);
  var x = 80 + Math.random() * 200;
  var S = PL = {el: el, id: Math.random().toString(36).slice(2, 10), others: {}, online: false, cv: el.querySelector('canvas'), st: el.querySelector('span'), me: {x: x, y: 400, tx: x, ty: 400, e: -1, et: 0}, view: {s: 1, x: 0, y: 0}, last: performance.now()};
  ['pointerdown', 'pointerup', 'click', 'touchstart'].forEach(function(n){ el.addEventListener(n, function(e){ e.stopPropagation(); }); });
  el.querySelector('button').onclick = plClose;
  PL_SAY.forEach(function(t, i){ var b = document.createElement('button'); b.className = 'bt'; b.textContent = t; b.onclick = function(){ S.me.e = i; S.me.et = Date.now() + 2500; plSend(); }; el.lastChild.appendChild(b); });
  S.cv.onpointerdown = function(e){
    var r = S.cv.getBoundingClientRect(), v = S.view;
    S.me.tx = Math.max(30, plNum((e.clientX - r.left - v.x) / v.s, PL_W - 30));
    S.me.ty = Math.max(230, plNum((e.clientY - r.top - v.y) / v.s, PL_H - 20)); plSend();
  };
  S.iv = setInterval(function(){
    plSend(); var now = Date.now(); for(var k in S.others) if(now - S.others[k].seen > 12000) delete S.others[k];
    if(S.online) S.st.textContent = 'Котов на площади: ' + (Object.keys(S.others).length + 1);
  }, 3000);
  plConnect(); S.raf = requestAnimationFrame(plFrame);
}
function plClose(){
  var S = PL; if(!S) return; plSend('bye'); PL = null;
  clearInterval(S.iv); cancelAnimationFrame(S.raf); if(S.cl) S.cl.removeAllChannels(); S.el.remove();
}
function plCat(o, dt){
  var dx = o.tx - o.x, dy = o.ty - o.y, l = Math.hypot(dx, dy), step = 110 * dt, walk = l > step;
  if(walk){ o.x += dx / l * step; o.y += dy / l * step; } else { o.x = o.tx; o.y = o.ty; }
  if(dx) o.face = dx < 0 ? -1 : 1;
  var of = OUTFITS[o.of] || OUTFITS[0], pv = PREV;
  PREV = {o: o.of, a: {}};
  try{ drawHero(o.x, o.y, .7, o.face || 1, {walk: walk, clean: true, t: performance.now() / 1000, K: heroKL(o.look, of)}); }catch(e){}
  PREV = pv;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = '13px sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText(o.n, o.x, o.y + 18);
  if(Date.now() < o.et){ var t = PL_SAY[o.e], w = ctx.measureText(t).width + 14; ctx.fillRect(o.x - w / 2, o.y - 115, w, 21); ctx.fillStyle = '#222'; ctx.fillText(t, o.x, o.y - 100); }
}
function plFrame(now){
  var S = PL; if(!S) return;
  var dt = Math.min(.05, Math.max(0, (now - S.last) / 1000)); S.last = now;
  var w = S.cv.clientWidth, h = S.cv.clientHeight, d = window.devicePixelRatio || 1, v = S.view, sv = ctx;
  if(S.cv.width !== (w * d | 0) || S.cv.height !== (h * d | 0)){ S.cv.width = w * d; S.cv.height = h * d; }
  v.s = Math.min(w / PL_W, h / PL_H); v.x = (w - PL_W * v.s) / 2; v.y = (h - PL_H * v.s) / 2;
  ctx = S.cv.getContext('2d');
  function R(x, y, rw, rh, c){ ctx.fillStyle = c; ctx.fillRect(x, y, rw, rh); }
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h); ctx.translate(v.x, v.y); ctx.scale(v.s, v.s);
  R(0, 0, PL_W, 200, '#2b3360'); R(0, 200, PL_W, PL_H - 200, '#6d5a63');
  for(var i = 0; i < PL_W; i += 40) for(var j = 200; j < PL_H; j += 40) if((i + j) / 40 % 2) R(i, j, 40, 40, '#75616a');
  R(80, 70, 200, 130, '#8a4b35'); R(68, 58, 224, 24, '#c8503c'); R(100, 110, 60, 50, '#ffd98a'); R(200, 110, 60, 90, '#ffd98a');
  ctx.fillStyle = '#ffe9c4'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('MILK & PAWS', 180, 75);
  [30, 330].forEach(function(x){ R(x - 3, 90, 6, 130, '#181c30'); R(x - 11, 76, 22, 20, '#ffd98a'); });
  var me = S.me; me.n = plNick(); me.look = game.look; me.of = game.outfit || 0;
  Object.keys(S.others).map(function(k){ return S.others[k]; }).concat(me).sort(function(a, b){ return a.y - b.y; }).forEach(function(o){ plCat(o, dt); });
  ctx = sv; S.raf = requestAnimationFrame(plFrame);
}
/* кнопка на экране дома, под «Бонусом» */
var plDbSync = dbSync;
dbSync = function(){
  plDbSync(); var h = $('hbon'); if(!h) return;
  var b = $('hpl');
  if(!b){ b = document.createElement('button'); b.id = 'hpl'; b.textContent = '🐾 Площадь'; b.onclick = plOpen; h.parentNode.appendChild(b); }
  b.style.display = 'block';
};
