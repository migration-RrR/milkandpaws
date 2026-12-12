/* ===== 🐾 КОШАЧЬЯ ПЛОЩАДЬ: встречи игроков в реальном времени (Supabase Realtime) =====
   Передаётся только имя, внешность, одежда и позиция. Монеты и сохранения не передаются. */
var PL = null, PL_W = 1080, PL_H = 520, PL_MAX = 10, PL_SAY = ['👋', '😺', '❤️', '😂', '😮', '😢', '😡', '👍', '🎉', '🐟', '🥛', '💤'];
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
  el.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px"><button class="bt">‹ Домой</button><span>Подключаюсь…</span></div><canvas style="flex:1;min-height:0;width:100%;touch-action:none"></canvas><button aria-label="Эмодзи" style="position:absolute;right:10px;bottom:calc(16px + env(safe-area-inset-bottom));width:54px;height:54px;border-radius:50%;font-size:26px;background:#4a3015;border:2px solid #d8b068;cursor:pointer">💬</button><div style="position:absolute;right:10px;bottom:calc(80px + env(safe-area-inset-bottom));display:none;grid-template-columns:repeat(3,52px);gap:6px;padding:8px;background:rgba(30,20,30,.92);border:2px solid #d8b068;border-radius:14px"></div>';
  document.body.appendChild(el);
  var x = 440 + Math.random() * 200;
  var S = PL = {el: el, id: Math.random().toString(36).slice(2, 10), others: {}, online: false, cv: el.querySelector('canvas'), st: el.querySelector('span'), me: {x: x, y: 400, tx: x, ty: 400, e: -1, et: 0}, view: {s: 1, x: 0, y: 0}, last: performance.now()};
  ['pointerdown', 'pointerup', 'click', 'touchstart'].forEach(function(n){ el.addEventListener(n, function(e){ e.stopPropagation(); }); });
  el.querySelector('button').onclick = plClose;
  var pick = el.lastChild, chat = pick.previousSibling;
  chat.onclick = function(){ pick.style.display = pick.style.display === 'none' ? 'grid' : 'none'; };
  PL_SAY.forEach(function(t, i){ var b = document.createElement('button'); b.textContent = t; b.style.cssText = 'height:52px;font-size:28px;background:none;border:0;cursor:pointer'; b.onclick = function(){ S.me.e = i; S.me.et = Date.now() + 2500; pick.style.display = 'none'; plSend(); }; pick.appendChild(b); });
  S.cv.onpointerdown = function(e){
    pick.style.display = 'none';
    var r = S.cv.getBoundingClientRect(), v = S.view;
    S.me.tx = Math.max(30, plNum((e.clientX - r.left - v.x) / v.s, PL_W - 30));
    S.me.ty = Math.max(250, plNum((e.clientY - r.top - v.y) / v.s, PL_H - 20)); plSend();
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
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = '13px sans-serif'; var nw = ctx.measureText(o.n).width + 14; plR(o.x - nw / 2, o.y + 6, nw, 17, 'rgba(20,12,30,.7)', 8); ctx.fillStyle = '#ffe9c4'; ctx.fillText(o.n, o.x, o.y + 19);
  if(Date.now() < o.et){ plR(o.x - 22, o.y - 130, 44, 38, '#fff', 14); plO(o.x, o.y - 92, 4, 4, '#fff'); ctx.fillStyle = '#222'; ctx.font = '26px sans-serif'; ctx.textBaseline = 'middle'; ctx.fillText(PL_SAY[o.e], o.x, o.y - 110); ctx.textBaseline = 'alphabetic'; }
}
/* ---------- декорации ---------- */
function plR(x, y, w, h, c, r){ ctx.fillStyle = c; if(r){ rr(x, y, w, h, r); ctx.fill(); } else ctx.fillRect(x, y, w, h); }
function plO(x, y, rx, ry, c){ ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); }
function plGlow(x, y, r, a){ var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,200,110,' + a + ')'); g.addColorStop(1, 'rgba(255,200,110,0)'); plO(x, y, r, r, g); }
var plBg = document.createElement('canvas'), plBgKey = '';
function plPoly(c, a){ ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(a[0], a[1]); for(var i = 2; i < a.length; i += 2) ctx.lineTo(a[i], a[i + 1]); ctx.fill(); }
function plWin(x, y, w, h){ plR(x - 3, y - 3, w + 6, h + 6, '#3a2018', 4); var g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#fff0b8'); g.addColorStop(1, '#f0a850'); plR(x, y, w, h, g, 2); plR(x + w / 2 - 1, y, 2, h, '#6a3a22'); plR(x, y + h / 2 - 1, w, 2, '#6a3a22'); plR(x - 5, y + h + 2, w + 10, 4, '#fff', 2); }
function plHouse(x, y, w, c, roof){
  plR(x, y, w, 232 - y, c); plPoly(roof, [x - 5, y, x + w / 2, y - 30, x + w + 5, y]); plPoly('#eef2ff', [x - 6, y + 1, x + w / 2, y - 32, x + w + 6, y + 1, x + w / 2, y - 24]);
  for(var j = y + 12; j < 180; j += 28) for(var i = x + 8; i < x + w - 14; i += 22) plWin(i, j, 11, 15);
}
/* вывеска: цепочки, резная доска, снег, значок в медальоне, название и подпись */
function plSign(x, y, w, title, sub, col, icon){
  var l = x - w / 2, i, fs = 17;
  plR(l + 14, y - 10, 2, 12, '#c8a860'); plR(l + w - 16, y - 10, 2, 12, '#c8a860');
  plR(l + 2, y + 4, w, 36, 'rgba(0,0,0,.35)', 9); plR(l, y, w, 36, '#e8c474', 9); plR(l + 2.5, y + 2.5, w - 5, 31, '#5a361c', 7); plR(l + 4.5, y + 4.5, w - 9, 27, col, 6);
  [[l + 7, y + 7], [l + w - 7, y + 7], [l + 7, y + 29], [l + w - 7, y + 29]].forEach(function(n){ plO(n[0], n[1], 1.3, 1.3, '#ffe8a8'); });
  plR(l + 3, y - 3, w - 6, 5, '#f4f7ff', 3); for(i = l + 10; i < l + w - 8; i += 17) plO(i, y + 1, 4, 3, '#f4f7ff');
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  do { ctx.font = 'bold ' + fs + 'px Georgia,serif'; fs -= .5; } while(ctx.measureText(title).width > w - 16 && fs > 8);
  ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.strokeStyle = '#2a1408'; ctx.strokeText(title, x, y + 20); ctx.fillStyle = '#ffe6a0'; ctx.fillText(title, x, y + 20);
  ctx.font = 'italic 8.5px Georgia,serif'; ctx.fillStyle = '#fff6e0'; ctx.fillText(sub, x, y + 29.5);
  plO(x, y - 9, 12, 12, '#e8c474'); plO(x, y - 9, 9.5, 9.5, '#3a2214'); ctx.font = '12px sans-serif'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(icon, x, y - 8.5); ctx.textBaseline = 'alphabetic';
}
/* неподвижный фон рисуется один раз, поэтому деталей может быть много */
function plStatic(){
  var i, j, x, g = ctx.createLinearGradient(0, -200, 0, 232); g.addColorStop(0, '#0a0e28'); g.addColorStop(.6, '#2c2a62'); g.addColorStop(1, '#8a5a86'); plR(-460, -300, 1400, 540, g);
  for(i = 0; i < 380; i++) plR((i * 97) % 1100 - 370, (i * 53) % 330 - 200, i % 9 ? 1.2 : 2.4, i % 9 ? 1.2 : 2.4, 'rgba(255,255,255,' + (.3 + i % 5 * .14) + ')');
  plGlow(300, 6, 55, .3); plO(300, 6, 19, 19, '#fff3cc'); plO(294, 1, 4, 4, '#e8d9a8'); plO(306, 14, 3, 3, '#e8d9a8'); plO(308, -2, 2, 2, '#e8d9a8');
  for(i = -12; i < 26; i++){ var hh = 50 + (i * 37 + 600) % 60; plR(i * 30 - 20, 200 - hh, 28, hh, '#2a2654'); plR(i * 30 - 21, 200 - hh, 30, 4, '#8a90c0', 2); for(j = 210 - hh; j < 190; j += 14) if((i + j + 40) % 4) plR(i * 30 - 12 + (j % 3) * 4, j, 4, 6, '#c89860'); }
  plHouse(-12, 118, 78, '#3f5a78', '#28344e'); plHouse(294, 104, 80, '#7a4a6a', '#432a48');
  [[-350, 112, 96, '#8a6a3a', '#4a3424', ['ПЕКАРНЯ', 'тёплые булочки', '#7a3c1c', '🥐']], [-215, 100, 104, '#3f7a62', '#24483c', ['ЦВЕТЫ', 'букеты и горшки', '#1f5a46', '🌷']], [-96, 124, 70, '#6a4a80', '#3a2a50', ''], [408, 100, 108, '#3a6a90', '#223c58', ['РЫБКА', 'свежий улов', '#1c4a72', '🐟']], [538, 122, 80, '#8a4a52', '#4c2830', ''], [640, 106, 100, '#54704a', '#303f2c', ['КНИГИ', 'сказки на ночь', '#5a2a3a', '📚']]].forEach(function(b){
    plHouse(b[0], b[1], b[2], b[3], b[4]); if(!b[5]) return;
    var m = b[0] + b[2] / 2; plGlow(m, 205, 55, .35); plWin(b[0] + 12, 196, b[2] - 24, 28);
    for(var n = 0; n < b[2] - 8; n += 12) plO(b[0] + 10 + n, 188, 6, 7, n % 24 ? '#f6e6d0' : '#c8443c');
    plSign(m, 148, Math.min(104, b[2] + 2), b[5][0], b[5][1], b[5][2], b[5][3]);
  });
  /* кафе: крыша, труба, кирпич */
  plR(232, 8, 20, 40, '#6a3430'); plR(229, 4, 26, 8, '#fff', 3);
  plPoly('#5a2838', [62, 76, 180, 6, 298, 76]); for(j = 24; j < 74; j += 9) for(x = 180 - (j - 6) * 1.55; x < 176 + (j - 6) * 1.55; x += 12) plO(x + 6, j, 6, 4, (j % 2) ? '#743444' : '#66303e');
  plPoly('#f4f6ff', [58, 77, 180, 4, 302, 77, 290, 77, 180, 14, 70, 77]);
  plGlow(180, 50, 30, .4); plO(180, 50, 16, 16, '#3a2018'); plO(180, 50, 12, 12, '#ffd98a'); plR(179, 38, 2, 24, '#6a3a22'); plR(168, 49, 24, 2, '#6a3a22');
  plR(72, 76, 216, 156, '#8e4638');
  for(j = 78; j < 228; j += 9) for(x = 72 + (j % 2) * 9; x < 280; x += 18) plR(x, j, 16, 7, ['#9c503e', '#843e32', '#a65a44'][(x + j) % 3], 1);
  plR(68, 76, 224, 8, '#4a2430'); for(x = 72; x < 288; x += 9) plPoly('#dce8ff', [x, 84, x + 3, 89 + (x * 7) % 9, x + 6, 84]);
  plSign(180, 88, 154, 'MILK & PAWS', 'молочный бар для котов', '#3a1f16', '🐾');
  for(i = 0; i < 13; i++){ var c = i % 2 ? '#f6e6d0' : '#c8443c'; plPoly(c, [86 + i * 14.5, 124, 100.5 + i * 14.5, 124, 80 + (i + 1) * 15.5, 146, 80 + i * 15.5, 146]); plO(87.7 + i * 15.5, 146, 7.7, 6, c); }
  plGlow(125, 185, 75, .4); plGlow(233, 195, 80, .35);
  plR(204, 156, 56, 76, '#3a2018', 26); plR(208, 160, 48, 72, '#6e3c26', 22); plO(232, 180, 14, 14, '#ffd98a'); plR(231, 166, 2, 28, '#6a3a22'); plO(248, 200, 3.5, 3.5, '#ffd890');
  ctx.strokeStyle = '#2f7a52'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(232, 180, 17, 0, 7); ctx.stroke(); plO(232, 197, 6, 4, '#d8384a');
  plR(174, 190, 22, 34, '#c8945a', 3); plR(177, 193, 16, 26, '#24302c', 2); for(j = 198; j < 216; j += 5) plR(180, j, 10, 1.5, '#e8f0e0');
  /* площадь: брусчатка, свет, снег, следы лап */
  g = ctx.createLinearGradient(0, 232, 0, 620); g.addColorStop(0, '#55456a'); g.addColorStop(1, '#2e2644'); plR(-460, 232, 1400, 500, g);
  for(j = 0; j < 26; j++){ var rh = 10 + j * .6, y = 234 + j * 10 + j * j * .3; for(i = -22; i < 40; i++){ x = i * (26 + j) - (j % 2) * 13; if(x > -400 && x < 760){ var k = (i * 7 + j * 3 + 60) % 4; plR(x, y, 23 + j, rh, ['#6f5c7e', '#665474', '#7a6686', '#71607c'][k], 6); plR(x + 4, y + 1, 15 + j, 2, 'rgba(255,255,255,.12)'); } } }
  plGlow(232, 245, 70, .3); plGlow(125, 240, 70, .3); plGlow(84, 290, 80, .28); plGlow(318, 290, 80, .28);
  plR(-400, 228, 472, 10, '#e6ecff', 5); plR(288, 228, 472, 10, '#e6ecff', 5);
  [[0, 300, 34], [360, 320, 40], [10, 500, 55], [350, 510, 60], [180, 545, 40], [-300, 330, 45], [-220, 520, 50], [-120, 300, 30], [480, 540, 55], [620, 350, 46], [700, 500, 40]].forEach(function(d){ plO(d[0], d[1], d[2], d[2] * .3, '#c3cbe8'); plO(d[0] - 4, d[1] - 4, d[2] * .8, d[2] * .22, '#eef2ff'); });
  for(i = 0; i < 9; i++){ x = 215 + i * 9 + (i % 2) * 9; j = 500 - i * 14; plO(x, j, 3.5, 3, 'rgba(30,20,45,.35)'); for(var q = -1; q < 2; q++) plO(x + q * 4, j - 5 + Math.abs(q), 1.5, 1.5, 'rgba(30,20,45,.35)'); }
}
function plScene(t){
  var m = ctx.getTransform(), bw = Math.ceil(PL_W * m.a), key = bw + 'x' + ctx.canvas.height, i;
  if(key !== plBgKey){ plBgKey = key; plBg.width = bw; plBg.height = ctx.canvas.height; var sv = ctx; ctx = plBg.getContext('2d'); ctx.setTransform(m.a, 0, 0, m.d, 0, m.f); ctx.translate(360, 0); plStatic(); ctx = sv; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(plBg, Math.round(m.e), 0); ctx.restore(); ctx.save(); ctx.translate(360, 0);
  for(i = 0; i < 6; i++){ var q = (t * .25 + i / 6) % 1; plO(242 + Math.sin(q * 6) * 6 + q * 18, 2 - q * 50, 4 + q * 10, 4 + q * 9, 'rgba(220,215,240,' + (.35 * (1 - q)) + ')'); }
  plBarWindow(86, 154, 84, 60, t);
  ctx.strokeStyle = '#141028'; ctx.lineWidth = 1.5;
  [[-20, 70, 40, 116, 84, 140], [276, 140, 330, 108, 380, 62]].forEach(function(c){ ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.quadraticCurveTo(c[2], c[3], c[4], c[5]); ctx.stroke();
    for(var k = 1; k < 8; k++){ var u = k / 8, x = (1 - u) * (1 - u) * c[0] + 2 * u * (1 - u) * c[2] + u * u * c[4], y = (1 - u) * (1 - u) * c[1] + 2 * u * (1 - u) * c[3] + u * u * c[5] + 4, col = ['#ff7a7a', '#ffd86a', '#7ae8b0', '#8ac4ff'][(k + (t * 2 | 0)) % 4]; plO(x, y, 7, 7, col + '33'); plO(x, y, 2.6, 3.5, col); } });
  ctx.restore();
}
/* ---------- фонтан: каменная чаша, два яруса, кот с рыбкой ---------- */
function plFountain(x, y, t){
  var i, q, a, px, py;
  function grad(x0, x1, c1, c2, c3){ var g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, c1); g.addColorStop(.45, c2); g.addColorStop(1, c3); return g; }
  function water(cx, cy, rx, ry){ var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx); g.addColorStop(0, '#b8f0ff'); g.addColorStop(.5, '#4fb0dc'); g.addColorStop(1, '#24618f'); plO(cx, cy, rx, ry, g);
    for(var n = 0; n < 3; n++){ var r = (t * .5 + n / 3) % 1; ctx.strokeStyle = 'rgba(230,250,255,' + (.55 * (1 - r)) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, cy, rx * (.25 + r * .7), ry * (.25 + r * .7), 0, 0, 7); ctx.stroke(); } }
  function fall(cx, cy, r, drop, n){ for(var k = 0; k < n; k++){ var an = k / n * 6.283, sx = cx + Math.cos(an) * r, sy = cy + Math.sin(an) * r * .28, o = Math.sin(an) * r * .06;
    plPoly('rgba(170,225,255,.3)', [sx - 2, sy, sx + 2, sy, sx + 4 + o, sy + drop, sx - 4 + o, sy + drop]);
    for(var m = 0; m < 3; m++){ var u = (t * 1.6 + m / 3 + k * .17) % 1; plR(sx + o * u - .8, sy + u * u * drop, 1.6, 5, 'rgba(240,252,255,.9)'); }
    plO(sx + o, sy + drop, 4 + Math.sin(t * 9 + k) * 1.5, 1.8, 'rgba(235,250,255,.8)'); } }
  plO(x, y + 8, 100, 24, 'rgba(0,0,0,.35)'); plGlow(x, y - 20, 120, .16);
  plO(x, y + 4, 94, 25, '#6e6488'); plO(x, y, 94, 25, '#b9b0cc');
  /* стенка чаши с резными плитами */
  var st = grad(x - 84, x + 84, '#a79dbd', '#ded7ea', '#776d92');
  plR(x - 84, y - 24, 168, 24, st); plO(x, y, 84, 22, st);
  for(i = -3; i <= 3; i++){ px = x + i * 22; py = y - 2 + Math.sqrt(1 - (i * 22 / 84) * (i * 22 / 84)) * 14; plR(px - 8, py - 9, 16, 14, '#8d83a8', 4); plR(px - 6, py - 7, 12, 10, '#c9c1da', 3); ctx.font = '7px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#6a608a'; ctx.fillText(i % 2 ? '🐟' : '🐾', px, py); }
  plO(x, y - 24, 88, 23, '#eee9f6'); plO(x, y - 23, 77, 18, '#8d83a8'); water(x, y - 21, 74, 16);
  [[-48, -20], [-22, -12], [30, -14], [52, -22], [12, -9]].forEach(function(c, n){ plO(x + c[0], y + c[1], 3, 1.6, '#e8c050'); if((t * 2 + n | 0) % 5 === 0) plO(x + c[0], y + c[1] - 1, 1.5, 1.5, '#fff'); });
  /* колонна и нижняя тарелка */
  plO(x, y - 22, 17, 6, '#9a90b4'); plR(x - 10, y - 66, 20, 44, grad(x - 10, x + 10, '#b4aac8', '#ece7f4', '#80769a'), 3);
  for(i = -1; i < 2; i++) plR(x + i * 6 - 1, y - 60, 2, 32, 'rgba(90,80,120,.35)');
  plPoly(grad(x - 44, x + 44, '#a79dbd', '#e4deef', '#776d92'), [x - 44, y - 70, x + 44, y - 70, x + 14, y - 56, x - 14, y - 56]);
  plO(x, y - 70, 45, 11, '#eee9f6'); water(x, y - 70, 39, 8);
  /* верхняя тарелка */
  plR(x - 6, y - 100, 12, 30, grad(x - 6, x + 6, '#b4aac8', '#ece7f4', '#80769a'));
  plPoly('#b9b0cc', [x - 26, y - 101, x + 26, y - 101, x + 7, y - 90, x - 7, y - 90]); plO(x, y - 101, 27, 7, '#eee9f6'); water(x, y - 101, 22, 5);
  /* кот с рыбкой */
  var stone = grad(x - 14, x + 14, '#cfc7de', '#f8f5ff', '#9b91b4');
  ctx.strokeStyle = '#b9b0cc'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 9, y - 107); ctx.quadraticCurveTo(x + 24, y - 110, x + 17, y - 127); ctx.stroke(); ctx.lineCap = 'butt';
  plO(x, y - 115, 11, 14, stone); plO(x, y - 134, 12, 11, stone);
  plPoly('#e4deef', [x - 11, y - 137, x - 10, y - 152, x - 2, y - 143]); plPoly('#e4deef', [x + 11, y - 137, x + 10, y - 152, x + 2, y - 143]);
  ctx.strokeStyle = '#6a608a'; ctx.lineWidth = 1.3; [-5, 5].forEach(function(e){ ctx.beginPath(); ctx.arc(x + e, y - 136, 2.5, .2, 2.9); ctx.stroke(); });
  plO(x, y - 131, 1.6, 1.2, '#8a7a9a'); plO(x, y - 118, 9, 4.5, '#e8b850'); plPoly('#e8b850', [x - 8, y - 118, x - 16, y - 124, x - 15, y - 113]); plO(x + 5, y - 119, 1, 1, '#3a2a18'); plO(x - 5, y - 111, 3.5, 3, stone); plO(x + 5, y - 111, 3.5, 3, stone);
  /* вода: струя из рыбки, водопады, боковые дуги */
  for(i = 0; i < 16; i++){ q = (t * 1.1 + i / 16) % 1; plO(x + 9 + q * 16, y - 119 - Math.sin(q * 2.6) * 10 + q * q * 20, 1.8, 2, '#d8f4ff'); }
  fall(x, y - 100, 25, 28, 7); fall(x, y - 69, 43, 46, 11);
  [-1, 1].forEach(function(m){ for(i = 0; i < 18; i++){ q = (t * .8 + i / 18) % 1; plO(x + m * (76 - q * 26), y - 26 - Math.sin(q * 3.14) * 34 + q * 6, 1.8, 1.8, 'rgba(215,244,255,.95)'); } plO(x + m * 76, y - 28, 5, 6, '#c9c1da'); });
  /* снег, сосульки, искры */
  for(i = 0; i < 13; i++){ a = i / 12 * 3.14; px = x + Math.cos(a) * 86; py = y - 24 + Math.sin(a) * 22; plPoly('#dcecff', [px - 2.5, py, px, py + 4 + (i * 5) % 8, px + 2.5, py]); if(i % 3 !== 1) plO(px, py - 1, 7, 3, '#f8faff'); }
  for(i = 0; i < 8; i++){ q = (t * .7 + i * .37) % 1; ctx.fillStyle = 'rgba(255,255,255,' + Math.sin(q * 3.14) + ')'; px = x + (i * 53) % 130 - 65; py = y - 20 - (i * 31) % 90; ctx.fillRect(px - 3, py, 7, 1); ctx.fillRect(px, py - 3, 1, 7); }
}
/* ---------- ёлка: лохматые ярусы, снег, гирлянда, шары ---------- */
function plFir(x, y, k, t, full){
  var i, j, n, u, px, py;
  plO(x, y + 1, 50 * k, 10 * k, '#c3cbe8'); plO(x - 3, y - 2, 40 * k, 7 * k, '#eef2ff');
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  plR(-7, -20, 14, 20, '#5a3822', 2); plR(-3, -20, 3, 20, '#7a5030');
  for(i = 0; i < 6; i++){
    var by = -14 - i * 19, w = 46 - i * 6.2, top = by - 36, pts = [0, top], teeth = 8;
    for(j = 0; j <= teeth; j++){ u = j / teeth; px = w - 2 * w * u; py = by - Math.sin(u * 3.14) * -5; pts.push(px, py + 2); if(j < teeth) pts.push(px - w / teeth, py - 6); }
    plPoly(i % 2 ? '#1d6048' : '#19553f', pts);
    plPoly('rgba(120,220,160,.16)', [0, top, -w * .8, by - 2, -w * .15, by - 7]); plPoly('rgba(0,20,30,.25)', [0, top, w * .85, by - 1, w * .3, by - 6]);
    for(j = 0; j <= teeth; j += 2){ px = w - 2 * w * j / teeth; py = by + Math.sin(j / teeth * 3.14) * 5; plO(px * .93, py - 1, 6, 2.6, '#f4f7ff'); plO(px * .93 - 2, py + 1, 2, 2.4, '#dce6ff'); }
  }
  if(full){
    for(i = 0; i < 4; i++){ var gy = -26 - i * 26, gw = 34 - i * 7; ctx.strokeStyle = '#e8c060'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-gw, gy - 8); ctx.quadraticCurveTo(0, gy + 12, gw, gy - 8); ctx.stroke(); }
    [[-22, -32, '#e8384a'], [18, -27, '#3a8ae0'], [-6, -46, '#ffc030'], [24, -50, '#c050d0'], [-20, -62, '#3a8ae0'], [8, -68, '#e8384a'], [-8, -86, '#c050d0'], [14, -94, '#ffc030'], [-5, -110, '#e8384a']].forEach(function(b){ plR(b[0] - 1.5, b[1] - 7, 3, 3, '#e8c060'); plO(b[0], b[1], 5, 5, b[2]); plO(b[0] - 1.7, b[1] - 1.7, 1.6, 1.6, 'rgba(255,255,255,.85)'); });
  }
  for(n = 0; n < (full ? 18 : 7); n++){ u = (n * .618) % 1; py = -18 - u * 100; px = ((n * 37) % 100 / 50 - 1) * (38 - u * 32); var col = ['#ffe27a', '#ff7a7a', '#8ac4ff', '#8affc0'][n % 4], on = (n + (t * 2 | 0)) % 3; if(on === 0) plO(px, py, 6.5, 6.5, col + '55'); plO(px, py, 2, 2.6, on === 2 ? '#7a8a80' : col); }
  if(full){
    plGlow(0, -137, 24, .8); var star = []; for(i = 0; i < 10; i++){ var an = -1.571 + i * .628, r = i % 2 ? 4.5 : 11; star.push(Math.cos(an) * r, -137 + Math.sin(an) * r); } plPoly('#ffdf60', star); plO(-2, -139, 2, 2, '#fff');
    [[-34, 20, 18, '#d8384a', '#ffe27a'], [-13, 15, 13, '#8a4ac0', '#fff'], [20, 22, 21, '#2a7ac8', '#ffe27a']].forEach(function(g){ plR(g[0] - g[1] / 2, 4 - g[2], g[1], g[2], g[3], 2); plR(g[0] - 2, 4 - g[2], 4, g[2], g[4]); plR(g[0] - g[1] / 2 - 1, 4 - g[2], g[1] + 2, 4, g[3], 1); plO(g[0] - 4, 2 - g[2], 4, 2.6, g[4]); plO(g[0] + 4, 2 - g[2], 4, 2.6, g[4]); });
  } else { plPoly('#f4f7ff', [-6, -135, 0, -146, 6, -135]); }
  ctx.restore();
}
/* ---------- окно бара: бармен и гости в тёплом свете ---------- */
function plBarWindow(x, y, w, h, t){
  var i, sh = '#5a2c1c', g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ffe9a8'); g.addColorStop(1, '#e08a40');
  plR(x - 4, y - 4, w + 8, h + 8, '#3a2018', 5);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); plR(x, y, w, h, g);
  [y + 14, y + 27].forEach(function(sy){ plR(x, sy, w, 2, 'rgba(120,60,30,.55)'); for(i = 0; i < 11; i++){ var bx = x + 3 + i * 7.6, bh = 5 + (i * 3 + sy) % 5; plR(bx, sy - bh, 4, bh, 'rgba(130,70,40,.45)', 1); plR(bx + 1, sy - bh - 2, 2, 2, 'rgba(130,70,40,.45)'); } });
  plR(x + 41, y, 1, 9, sh); plPoly(sh, [x + 36, y + 14, x + 39, y + 8, x + 45, y + 8, x + 48, y + 14]); plGlow(x + 42, y + 17, 20, .8);
  function ears(cx, cy, r){ plO(cx, cy, r, r * .85, sh); plPoly(sh, [cx - r, cy - 1, cx - r * .8, cy - r * 1.7, cx - r * .1, cy - r * .7]); plPoly(sh, [cx + r, cy - 1, cx + r * .8, cy - r * 1.7, cx + r * .1, cy - r * .7]); }
  function tail(cx, cy, m, ph){ ctx.strokeStyle = sh; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo(cx + m * 12, cy, cx + m * (10 + Math.sin(t * 1.7 + ph) * 3), cy - 13); ctx.stroke(); ctx.lineCap = 'butt'; }
  /* бармен наливает молоко */
  var bob = Math.sin(t * 2) * .8, bx = x + 58;
  plO(bx, y + 43 + bob, 11, 14, sh); ears(bx, y + 27 + bob, 9);
  ctx.strokeStyle = sh; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx - 6, y + 37 + bob); ctx.lineTo(bx - 17, y + 32); ctx.stroke();
  plPoly(sh, [bx - 25, y + 29, bx - 16, y + 26, bx - 14, y + 36, bx - 21, y + 37]);
  if((t % 4) < 2.6) plR(bx - 25, y + 30, 1.6, 17, '#fff');
  /* гости у стойки */
  ears(x + 15, y + 35 + Math.sin(t * 1.3) * .7, 8); plO(x + 15, y + 50, 11, 12, sh); tail(x + 9, y + 50, -1, 0);
  ears(x + 74, y + 39 + Math.sin(t * 1.1 + 2) * .7, 6.5); plO(x + 74, y + 51, 9, 9, sh);
  plR(x, y + h - 11, w, 11, '#6a3420'); plR(x, y + h - 12, w, 2.5, '#c07a48');
  var fill = Math.min(1, (t % 4) / 2.6) * 8; plR(bx - 29, y + h - 22, 9, 10, 'rgba(255,255,255,.4)', 1); plR(bx - 28, y + h - 13 - fill, 7, fill, '#fff');
  plPoly('rgba(255,255,255,.16)', [x, y, x + 26, y, x, y + 40]);
  ctx.restore();
  plR(x + w / 2 - 1, y, 2, h, 'rgba(90,50,30,.8)'); plR(x, y + 18, w, 1.5, 'rgba(90,50,30,.7)');
  plR(x - 7, y + h + 2, w + 14, 6, '#f4f7ff', 3); for(i = 0; i < 4; i++){ plO(x + 4, y + h - 2 - i * 1.5, 7 - i, 2, 'rgba(244,247,255,.8)'); }
}
function plProps(t){
  function lamp(x){ return {y: 292, draw: function(){ plO(x, 292, 16, 4, 'rgba(0,0,0,.3)'); plGlow(x, 172, 60, .45); plR(x - 3, 184, 6, 104, '#22253f'); plR(x - 1, 184, 1.5, 104, '#5a6090'); plR(x - 9, 282, 18, 10, '#22253f', 3); plR(x - 8, 232, 16, 4, '#22253f', 2); plPoly('#ffe6a8', [x - 11, 162, x + 11, 162, x + 7, 185, x - 7, 185]); plR(x - 1, 162, 2, 23, '#22253f'); plPoly('#22253f', [x - 15, 163, x, 149, x + 15, 163]); plO(x, 148, 3, 3, '#22253f'); plR(x - 9, 155, 18, 3, '#fff', 2); }}; }
  function bench(x, y){ return {y: y, draw: function(){ plO(x, y, 38, 7, 'rgba(0,0,0,.35)'); [x - 29, x + 23].forEach(function(l){ plR(l, y - 36, 6, 36, '#241c30', 2); }); [-38, -29, -18, -12].forEach(function(dy, n){ plR(x - 34, y + dy, 68, n > 1 ? 6 : 7, n % 2 ? '#b0703e' : '#c4864c', 3); }); plR(x - 34, y - 41, 68, 4, '#f4f6ff', 2); plR(x - 34, y - 19, 24, 3, '#f4f6ff', 2); }}; }
  var tree = {y: 262, draw: function(){ plFir(34, 262, 1.15, t, true); }};
  var snowman = {y: 280, draw: function(){ var x = 330; plO(x, 280, 22, 5, 'rgba(0,0,0,.3)'); plO(x, 265, 19, 16, '#eef2ff'); plO(x, 242, 13, 12, '#f8faff'); plR(x - 13, 250, 26, 6, '#d8384a', 3); plR(x + 5, 252, 6, 16, '#d8384a', 2); plR(x - 9, 218, 18, 14, '#22253f', 2); plR(x - 14, 230, 28, 4, '#22253f', 2); plO(x - 4, 240, 2, 2, '#222'); plO(x + 5, 240, 2, 2, '#222'); plPoly('#f08a30', [x, 243, x - 14, 247, x, 248]); }};
  var fountain = {y: 368, draw: function(){ plFountain(180, 362, t); }};
  function fir(x, y){ return {y: y, draw: function(){ plFir(x, y, .72, t, false); }}; }
  return [lamp(74), lamp(296), lamp(-232), lamp(-98), lamp(391), lamp(624), tree, snowman, fountain, fir(-350, 335), fir(-55, 265), fir(526, 266), fir(705, 340), bench(46, 430), bench(314, 430), bench(-200, 350), bench(-90, 470), bench(460, 360), bench(590, 470)].map(function(p){ return {y: p.y, draw: function(){ ctx.save(); ctx.translate(360, 0); p.draw(); ctx.restore(); }}; });
}
function plSnow(t){ for(var i = 0; i < 90; i++) plO((i * 71 + Math.sin(t + i) * 12 + 400) % 400 - 20, (i * 47 + t * (14 + i % 5 * 6)) % 720 - 120, .8 + i % 4 * .5, .8 + i % 4 * .5, 'rgba(255,255,255,' + (.4 + i % 4 * .15) + ')'); }
function plFrame(now){
  var S = PL; if(!S) return;
  var dt = Math.min(.05, Math.max(0, (now - S.last) / 1000)); S.last = now;
  var w = S.cv.clientWidth, h = S.cv.clientHeight, d = Math.min(2, window.devicePixelRatio || 1), v = S.view, sv = ctx;
  if(S.cv.width !== (w * d | 0) || S.cv.height !== (h * d | 0)){ S.cv.width = w * d; S.cv.height = h * d; }
  v.s = Math.min(w / PL_W, h / PL_H); v.s = Math.min(w / 360, h / 520); v.x = -Math.max(0, Math.min(PL_W - w / v.s, S.me.x - w / v.s / 2)) * v.s; if(w / v.s > PL_W) v.x = (w - PL_W * v.s) / 2; v.y = Math.max(0, (h - PL_H * v.s) * .6);
  ctx = S.cv.getContext('2d');
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h); ctx.translate(v.x, v.y); ctx.scale(v.s, v.s);
  plScene(now / 1000);
  var me = S.me; me.n = plNick(); me.look = game.look; me.of = game.outfit || 0;
  Object.keys(S.others).map(function(k){ return S.others[k]; }).concat(me, plProps(now / 1000)).sort(function(a, b){ return a.y - b.y; }).forEach(function(o){ if(o.draw) o.draw(); else plCat(o, dt); });
  ctx.save(); ctx.translate(-v.x / v.s, 0); plSnow(now / 1000); ctx.restore();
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
