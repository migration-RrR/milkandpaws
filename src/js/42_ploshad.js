/* ===== 🐾 КОШАЧЬЯ ПЛОЩАДЬ: встречи игроков в реальном времени (Supabase Realtime) =====
   Передаётся только имя, внешность, одежда и позиция. Монеты и сохранения не передаются. */
var PL = null, PL_W = 1800, PL_H = 520, PL_MAX = 10, PL_SAY = ['👋', '😺', '❤️', '😂', '😮', '😢', '😡', '👍', '🎉', '🐟', '🥛', '💤'];
function plNick(){ return String(EXT().nick || 'Кот').slice(0, 12); }
function plNum(v, max){ v = +v; return isFinite(v) ? Math.max(0, Math.min(max, v)) : 0; }
function plSend(ev){
  if(!PL || !PL.online) return; var m = PL.me;
  PL.ch.send({type: 'broadcast', event: ev || 'st', payload: {id: PL.id, n: plNick(), pc: frShareCode(), look: game.look, of: game.outfit || 0, x: m.x, y: m.y, tx: m.tx, ty: m.ty, s: m.ice ? 1 : 0, vx: Math.round(m.vx || 0), vy: Math.round(m.vy || 0), k: m.k || 0, t: Date.now() < m.et ? m.msg : ''}});
}
function plGot(msg){
  var p = msg && msg.payload; if(!PL || !p || typeof p.id !== 'string' || p.id.length > 16 || p.id === PL.id) return;
  var o = PL.others[p.id];
  if(!o){
    if(Object.keys(PL.others).length >= PL_MAX - 1) return;
    o = PL.others[p.id] = {x: plNum(p.x, PL_W), y: plNum(p.y, PL_H), k: 0, msg: '', et: 0};
    setTimeout(plSend, 200);
  }
  o.n = String(p.n == null ? 'Кот' : p.n).slice(0, 12); o.pc = (typeof p.pc === 'string' && FR_CODE_RE.test(p.pc)) ? p.pc : ''; o.look = cleanLook(p.look); o.of = plNum(p.of, OUTFITS.length - 1) | 0;
  o.tx = plNum(p.tx, PL_W); o.ty = plNum(p.ty, PL_H); o.seen = Date.now();
  o.ice = p.s === 1; o.vx = o.ice ? Math.max(-230, Math.min(230, +p.vx || 0)) : 0; o.vy = o.ice ? Math.max(-230, Math.min(230, +p.vy || 0)) : 0;
  o.gx = plNum(p.x, PL_W); o.gy = plNum(p.y, PL_H); if(!o.ice && Math.hypot(o.gx - o.x, o.gy - o.y) > 60){ o.x = o.gx; o.y = o.gy; }
  if(typeof p.t === 'string' && p.t && p.k !== o.k){ o.k = p.k; o.msg = p.t.slice(0, 60); o.et = Date.now() + 6000; }
}
function plConnect(){
  var S = PL; if(!S || S.cl) return;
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
    .on('broadcast', {event: 'bye'}, function(m){ if(m && m.payload && typeof m.payload.id === 'string') delete S.others[m.payload.id]; })
    .subscribe(function(st){ if(PL !== S) return; S.online = st === 'SUBSCRIBED'; if(S.online) plSend(); S.st.textContent = S.online ? 'Ты на площади' : 'Нет связи (' + st + ')'; });
}
function plOpen(){
  if(PL) return;
  var el = document.createElement('div');
  el.style.cssText = 'position:fixed;inset:0;z-index:999;background:#1d2340;color:#ffe9c4;display:flex;flex-direction:column;font:16px sans-serif;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';
  el.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 10px"><button class="bt" style="font-size:15px;padding:.45em .9em;touch-action:manipulation">‹ Домой</button><span style="font:14px Georgia,serif;text-align:right;opacity:.9">Подключаюсь…</span></div><canvas style="flex:1;min-height:0;width:100%;touch-action:none"></canvas><button aria-label="Эмодзи" style="position:absolute;right:10px;bottom:calc(16px + env(safe-area-inset-bottom));width:54px;height:54px;border-radius:50%;font-size:26px;background:#4a3015;border:2px solid #d8b068;cursor:pointer">💬</button><div style="position:absolute;left:10px;right:10px;top:calc(64px + env(safe-area-inset-top));max-width:340px;margin:auto;display:none;grid-template-columns:repeat(6,1fr);gap:4px;padding:8px;background:rgba(30,20,30,.92);border:2px solid #d8b068;border-radius:14px"></div>';
  document.body.appendChild(el);
  var x = 800 + Math.random() * 200;
  var S = PL = {el: el, id: Math.random().toString(36).slice(2, 10), others: {}, online: false, cv: el.querySelector('canvas'), st: el.querySelector('span'), me: {x: x, y: 400, tx: x, ty: 400, k: 0, msg: '', et: 0}, view: {s: 1, x: 0, y: 0}, last: performance.now()};
  ['pointerdown', 'pointerup', 'click', 'touchstart'].forEach(function(n){ el.addEventListener(n, function(e){ e.stopPropagation(); }); });
  el.querySelector('button').onclick = plClose;
  var pick = el.lastChild, chat = pick.previousSibling;
  chat.onclick = function(){ pick.style.display = pick.style.display === 'none' ? 'grid' : 'none'; };
  PL_SAY.forEach(function(t, i){ var b = document.createElement('button'); b.textContent = t; b.style.cssText = 'height:52px;font-size:28px;background:none;border:0;cursor:pointer'; b.onclick = function(){ say(t); }; pick.appendChild(b); });
  var row = document.createElement('div'); row.style.cssText = 'grid-column:1/-1;display:flex;gap:6px';
  row.innerHTML = '<input maxlength="60" placeholder="Напиши сообщение…" autocomplete="off" enterkeyhint="send" style="flex:1;min-width:0;font:bold 16px Courier New,monospace;padding:10px;border-radius:8px;border:2px solid #3a2414;background:#f0e8d0;color:#1a1410;user-select:text;-webkit-user-select:text"><button class="bt" aria-label="Отправить">➤</button>';
  pick.appendChild(row);
  var inp = row.firstChild;
  function say(t){ t = String(t).trim().slice(0, 60); if(!t || Date.now() - (S.me.sentAt || 0) < 1000) return; S.me.sentAt = Date.now(); S.me.msg = t; S.me.k = Date.now(); S.me.et = Date.now() + 6000; inp.value = ''; inp.blur(); pick.style.display = 'none'; plSend(); }
  row.lastChild.onclick = function(){ say(inp.value); };
  inp.onkeydown = function(e){ e.stopPropagation(); if(e.key === 'Enter') say(inp.value); };
  inp.onkeyup = function(e){ e.stopPropagation(); };
  /* джойстик как в ТЦ: веди пальцем в любом месте; короткое нажатие - идти в точку */
  S.cv.onpointerdown = function(e){
    if(S.pd) return;
    pick.style.display = 'none'; inp.blur();
    var r = S.cv.getBoundingClientRect(); S.pd = {id: e.pointerId, sx: e.clientX - r.left, sy: e.clientY - r.top, dx: 0, dy: 0, moved: false};
    try{ S.cv.setPointerCapture(e.pointerId); }catch(x){}
  };
  S.cv.onpointermove = function(e){
    var p = S.pd; if(!p || p.id !== e.pointerId) return;
    var r = S.cv.getBoundingClientRect(), dx = e.clientX - r.left - p.sx, dy = e.clientY - r.top - p.sy, l = Math.hypot(dx, dy) || 1;
    if(l > 10) p.moved = true;
    if(!p.moved) return;
    var m = Math.min(1, l / 34); p.dx = dx / l * Math.min(l, 34); p.dy = dy / l * Math.min(l, 34); S.joy = {x: dx / l * m, y: dy / l * m};
  };
  function up(e){
    var p = S.pd; if(!p || p.id !== e.pointerId) return; S.pd = null;
    if(p.moved){ S.joy = null; S.me.tx = S.me.x; S.me.ty = S.me.y; plSend(); return; }
    if(e.type === 'pointercancel') return;
    var v = S.view;
    var wx = (p.sx - v.x) / v.s, wy = (p.sy - v.y) / v.s, hit = null, hd = 1e9;
    Object.keys(S.others).forEach(function(k){ var o = S.others[k], dx = Math.abs(o.x - wx), dy = wy - o.y; if(o.pc && dx < 26 && dy > -56 && dy < 16 && dx + Math.abs(dy) < hd){ hd = dx + Math.abs(dy); hit = o; } });
    if(hit){ frPloshadPop(S.el, hit); return; }
    S.me.tx = Math.max(30, plNum((p.sx - v.x) / v.s, PL_W - 30));
    S.me.ty = Math.max(250, plNum((p.sy - v.y) / v.s, PL_H - 20)); plSend();
  }
  S.cv.onpointerup = up; S.cv.onpointercancel = up;
  S.iv = setInterval(function(){
    plSend(); var now = Date.now(); for(var k in S.others) if(now - S.others[k].seen > 12000) delete S.others[k];
    if(S.online) S.st.textContent = 'Котов на площади: ' + (Object.keys(S.others).length + 1);
  }, 3000);
  plConnect(); S.raf = requestAnimationFrame(plFrame);
}
function plClose(){
  var S = PL; if(!S) return; plSend('bye'); PL = null;
  clearInterval(S.iv); cancelAnimationFrame(S.raf); S.el.remove();
  if(S.cl) setTimeout(function(){ try{ S.cl.removeAllChannels(); }catch(e){} }, 400);   /* дать сообщению «bye» уйти */
}
/* препятствия: овалы у основания предметов [x, y, rx, ry]; x считается от центра площади */
var PL_SOLID = [[180, 358, 112, 34], [34, 258, 64, 19], [344, 275, 30, 10],
  [46, 424, 49, 15], [314, 424, 49, 15], [-200, 344, 49, 15], [-90, 464, 49, 15], [460, 354, 49, 15], [590, 464, 49, 15],
  [-350, 331, 36, 11], [885, 364, 62, 16], [-712, 341, 36, 11], [-368, 258, 30, 10], [914, 264, 36, 11], [1076, 341, 36, 11], [-690, 499, 49, 15], [-336, 486, 49, 15], [748, 444, 49, 15], [1010, 424, 49, 15], [-78, 261, 36, 11], [526, 262, 36, 11], [705, 336, 36, 11]].concat([74, 296, -232, -98, 391, 624, -600, -500, 742, 954].map(function(x){ return [x, 290, 17, 8]; }))
  .map(function(a){ return {x: a[0] + 720, y: a[1], rx: a[2], ry: a[3]}; });
function plHit(x, y){ for(var i = 0; i < PL_SOLID.length; i++){ var b = PL_SOLID[i], u = (x - b.x) / b.rx, v = (y - b.y) / b.ry; if(u * u + v * v < .999) return b; } return null; }
function plOut(b, x, y){ var u = (x - b.x) / b.rx, v = (y - b.y) / b.ry, l = Math.hypot(u, v); if(l < .001){ u = 0; v = l = 1; } return {x: b.x + u / l * b.rx, y: b.y + v / l * b.ry}; }
/* шаг к цели; упёрся в препятствие - обходит его по краю */
function plMove(o, step){
  var tx = o.tx, ty = o.ty, b = plHit(tx, ty), q;
  if(b){ q = plOut(b, tx, ty); tx = q.x; ty = q.y; }
  var dx = tx - o.x, dy = ty - o.y, l = Math.hypot(dx, dy);
  if(l < .5) return false;
  var k = Math.min(step, l), nx = o.x + dx / l * k, ny = o.y + dy / l * k, hit = plHit(nx, ny);
  if(!hit){ o.x = nx; o.y = ny; o.side = 0; return true; }
  var ux = (o.x - hit.x) / (hit.rx * hit.rx), uy = (o.y - hit.y) / (hit.ry * hit.ry), ul = Math.hypot(ux, uy) || 1, sx = -uy / ul, sy = ux / ul;
  if(!o.side) o.side = sx * dx + sy * dy >= 0 ? 1 : -1;
  q = plOut(hit, o.x + sx * o.side * step, o.y + sy * o.side * step);
  if(q.y > 505){ o.side = -o.side; return true; }
  o.x = q.x; o.y = q.y; return true;
}
/* рамка реплики в том же стиле, что и в баре */
function plBubble(o, left, right){
  if(Date.now() >= o.et || !o.msg) return;
  var big = PL_SAY.indexOf(o.msg) >= 0, p = 7, lh = big ? 26 : 13, L = [], cur = '', i;
  ctx.save(); ctx.font = big ? '22px sans-serif' : 'bold 11px "Courier New",monospace';
  String(o.msg).split(/\s+/).forEach(function(w){
    while(ctx.measureText(w).width > 150){ var n = w.length - 1; while(n > 1 && ctx.measureText(w.slice(0, n)).width > 150) n--; if(cur){ L.push(cur); cur = ''; } L.push(w.slice(0, n)); w = w.slice(n); }
    var t = cur ? cur + ' ' + w : w; if(ctx.measureText(t).width > 150 && cur){ L.push(cur); cur = w; } else cur = t;
  });
  if(cur) L.push(cur);
  var tw = 0; for(i = 0; i < L.length; i++) tw = Math.max(tw, ctx.measureText(L[i]).width);
  var x = o.x, y = o.y - 92, bw = tw + p * 2, bh = L.length * lh + p * 2, bx = Math.max(left + 4, Math.min(right - bw - 4, x - bw / 2)), by = y - bh - 10, tb = Math.max(bx + 10, Math.min(bx + bw - 10, x));
  ctx.fillStyle = 'rgba(0,0,0,.45)'; rr(bx + 2, by + 2, bw, bh, 7); ctx.fill();
  ctx.fillStyle = '#f0e8d0'; ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 2; rr(bx, by, bw, bh, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tb - 6, by + bh - 1); ctx.lineTo(x, by + bh + 9); ctx.lineTo(tb + 6, by + bh - 1); ctx.fill(); ctx.stroke(); ctx.fillRect(tb - 5, by + bh - 3, 10, 4);
  ctx.fillStyle = '#1a1410'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  for(i = 0; i < L.length; i++) ctx.fillText(L[i], bx + p, by + p + i * lh);
  ctx.restore();
}
/* ---------- каток: коньки и скольжение ---------- */
var PL_RINK = {x: 180, y: 405, rx: 166, ry: 82};
function plOnIce(x, y){ var u = (x - PL_RINK.x) / PL_RINK.rx, v = (y - PL_RINK.y) / PL_RINK.ry; return u * u + v * v < 1; }
/* свой кот: разгон, инерция, дуги на поворотах, отскок от бортика */
function plSkate(o, joy, dt){
  var ax = 0, ay = 0, dx, dy, l, sp;
  if(joy){ ax = joy.x; ay = joy.y; }
  else { dx = o.tx - o.x; dy = o.ty - o.y; l = Math.hypot(dx, dy); if(l > 28){ ax = dx / l; ay = dy / l; } else { o.tx = o.x; o.ty = o.y; } }
  var push = Math.hypot(ax, ay);
  if(push > .05){
    var ux = ax / push, uy = ay / push, along = o.vx * ux + o.vy * uy, sx = o.vx - ux * along, sy = o.vy - uy * along, grip = Math.exp(-1.7 * dt);
    along += (along < 0 ? 330 : 190) * push * dt;
    o.vx = ux * along + sx * grip; o.vy = uy * along + sy * grip;
    o.spray = along < 60 && Math.hypot(sx, sy) + Math.max(0, -along) > 70;
  } else o.spray = false;
  var fr = Math.exp(-.42 * dt); o.vx *= fr; o.vy *= fr;
  sp = Math.hypot(o.vx, o.vy); if(sp > 220){ o.vx *= 220 / sp; o.vy *= 220 / sp; } else if(sp < 3 && push < .05){ o.vx = o.vy = 0; }
  var nx = o.x + o.vx * dt, ny = o.y + o.vy * dt;
  if(!plOnIce(nx, ny)){
    var gx = (nx - PL_RINK.x) / (PL_RINK.rx * PL_RINK.rx), gy = (ny - PL_RINK.y) / (PL_RINK.ry * PL_RINK.ry), gl = Math.hypot(gx, gy) || 1; gx /= gl; gy /= gl;
    var out = push > .05 ? (ax * gx + ay * gy) / push : 0;
    if(out > .35 && Math.hypot(o.vx, o.vy) < 120){ o.x = nx; o.y = ny; return; }
    var vn = o.vx * gx + o.vy * gy; if(vn > 0){ o.vx -= 1.5 * vn * gx; o.vy -= 1.5 * vn * gy; if(vn > 60) tone(150, .07, 'triangle', .04); }
    return;
  }
  o.x = nx; o.y = ny;
}
/* следы от лезвий на льду */
function plTrail(o, now){
  var tr = o.tr || (o.tr = []), i, k;
  if(o.ice && Math.hypot(o.vx || 0, o.vy || 0) > 20 && (!tr.length || now - tr[tr.length - 1].t > 45)) tr.push({x: o.x, y: o.y, t: now});
  while(tr.length && now - tr[0].t > 2600) tr.shift();
  ctx.lineWidth = 1.4;
  for(i = 1; i < tr.length; i++){ if(tr[i].t - tr[i - 1].t > 200) continue; ctx.strokeStyle = 'rgba(255,255,255,' + (.9 * (1 - (now - tr[i].t) / 2600)) + ')';
    for(k = -1; k < 2; k += 2){ ctx.beginPath(); ctx.moveTo(tr[i - 1].x + k * 7, tr[i - 1].y); ctx.lineTo(tr[i].x + k * 7, tr[i].y); ctx.stroke(); } }
}
function plSkates(o){
  [-9, 9].forEach(function(d){ var x = o.x + d, y = o.y;
    plR(x - 6, y - 7, 12, 8, '#f8f8ff', 3); plR(x - 6, y - 2, 12, 3, '#d8384a', 1); plR(x - 1, y - 6, 2, 4, '#8a90b0');
    plR(x - 4, y + 1, 2, 3, '#9aa4c0'); plR(x + 2, y + 1, 2, 3, '#9aa4c0'); plR(x - 8, y + 3.5, 16, 1.8, '#e8f0ff', 1); plR(x + (o.face < 0 ? -10 : 6), y + 1.5, 4, 2.4, '#e8f0ff', 1); });
}
function plCat(o, dt){
  var px = o.x, walk, now = performance.now();
  if(o.mine){
    if(plOnIce(o.x, o.y)){
      if(!o.ice){ o.ice = true; var ex = o.tx - o.x, ey = o.ty - o.y, el = Math.hypot(ex, ey) || 1; o.vx = ex / el * 100; o.vy = ey / el * 100; tone(880, .08, 'sine', .04); }
      plSkate(o, PL.joy, dt); walk = !!(PL.joy || Math.hypot(o.tx - o.x, o.ty - o.y) > 28);
      if(now - (PL.sent || 0) > 160 && Math.hypot(o.vx, o.vy) > 5){ PL.sent = now; plSend(); }
    } else { if(o.ice){ o.ice = false; if(!PL.joy && Math.hypot(o.tx - o.x, o.ty - o.y) < 30){ o.tx = o.x; o.ty = o.y; } } o.vx = o.vy = 0; walk = plMove(o, 110 * dt); }
  } else if(o.ice){
    o.gx += o.vx * dt; o.gy += o.vy * dt; var f = Math.min(1, dt * 9); o.x += (o.gx - o.x) * f; o.y += (o.gy - o.y) * f; o.vx *= Math.exp(-.42 * dt); o.vy *= Math.exp(-.42 * dt); walk = false;
  } else walk = plMove(o, 110 * dt);
  if(Math.abs(o.x - px) > .05) o.face = o.x < px ? -1 : 1;
  var of = OUTFITS[o.of] || OUTFITS[0], pv = PREV;
  PREV = {o: o.of, a: {}};
  ctx.save();
  if(o.ice){ ctx.translate(o.x, o.y); ctx.rotate(Math.max(-.22, Math.min(.22, (o.vx || 0) / 700))); ctx.translate(-o.x, -o.y); }
  try{ drawHero(o.x, o.y, .7, o.face || 1, {walk: walk, clean: true, t: performance.now() / (o.ice ? 1700 : 1000), K: heroKL(o.look, of)}); }catch(e){}
  if(o.ice){ plSkates(o); if(o.spray) for(var n = 0; n < 9; n++) plO(o.x - (o.vx || 0) * .05 + (Math.random() - .5) * 30, o.y + Math.random() * 6 - 4, 1.6, 1.6, '#fff'); }
  ctx.restore();
  PREV = pv;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = '13px sans-serif'; var nw = ctx.measureText(o.n).width + 14; plR(o.x - nw / 2, o.y + 6, nw, 17, 'rgba(20,12,30,.7)', 8); ctx.fillStyle = '#ffe9c4'; ctx.fillText(o.n, o.x, o.y + 19);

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
/* дверь бара: каменная арка, дубовые доски, кованые петли, венок, ступенька */
function plDoor(x){
  var i, a, g;
  function arch(w, top, c){ ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - w, 229); ctx.lineTo(x - w, top + w); ctx.arc(x, top + w, w, Math.PI, 0); ctx.lineTo(x + w, 229); ctx.fill(); }
  plGlow(x, 185, 55, .35);
  arch(31, 149, '#4a3038');
  for(i = 0; i <= 8; i++){ a = Math.PI + i / 8 * Math.PI; plO(x + Math.cos(a) * 27.5, 180 + Math.sin(a) * 27.5, 5.2, 5.2, i % 2 ? '#c8b4ac' : '#a89298'); }
  for(i = 0; i < 5; i++){ plR(x - 31, 182 + i * 10, 7, 9, i % 2 ? '#c8b4ac' : '#a89298', 2); plR(x + 24, 182 + i * 10, 7, 9, i % 2 ? '#a89298' : '#c8b4ac', 2); }
  arch(24, 155, '#2a160e');
  g = ctx.createLinearGradient(x - 22, 0, x + 22, 0); g.addColorStop(0, '#6a3820'); g.addColorStop(.4, '#9a5a32'); g.addColorStop(1, '#5a2e1a'); arch(22, 157, g);
  for(i = -2; i <= 2; i++){ plR(x + i * 8.6 - 4.6, 170, .9, 59, 'rgba(40,18,8,.6)'); plR(x + i * 8.6 - 3.4, 172, .6, 55, 'rgba(255,200,140,.22)'); }
  /* окошко: тёплый свет и котик внутри */
  plO(x, 180, 13.5, 13.5, '#e8c060'); plO(x, 180, 11.8, 11.8, '#3a2018');
  g = ctx.createRadialGradient(x, 176, 1, x, 180, 11); g.addColorStop(0, '#fff6c8'); g.addColorStop(1, '#f0a040'); plO(x, 180, 10, 10, g);
  plO(x + 3, 188, 6, 3.5, '#6a3420'); plO(x + 3, 183, 4, 3.6, '#6a3420'); plPoly('#6a3420', [x - 1, 182, x, 177, x + 3, 180]); plPoly('#6a3420', [x + 7, 182, x + 6, 177, x + 3, 180]);
  plR(x - .7, 170, 1.4, 20, '#4a2818'); plR(x - 10, 179.3, 20, 1.4, '#4a2818');
  /* венок */
  for(i = 0; i < 26; i++){ a = i / 26 * 6.283; plO(x + Math.cos(a) * 16.5, 180 + Math.sin(a) * 16.5, 4.2, 3, ['#1f6a46', '#2f8a58', '#18533a'][i % 3]); }
  for(i = 0; i < 7; i++){ a = i * .93 - 1.2; plO(x + Math.cos(a) * 16.5, 180 + Math.sin(a) * 16.5, 1.8, 1.8, i % 2 ? '#ff4a5a' : '#ffd25a'); }
  plPoly('#d8384a', [x, 196, x - 10, 191, x - 9, 201]); plPoly('#d8384a', [x, 196, x + 10, 191, x + 9, 201]); plPoly('#b82c3c', [x - 1, 197, x - 7, 208, x - 2, 206]); plPoly('#b82c3c', [x + 1, 197, x + 7, 208, x + 2, 206]); plO(x, 196, 2.8, 2.8, '#ff5a6a');
  /* петли, ручка, табличка */
  [202, 220].forEach(function(hy){ plR(x - 22, hy, 17, 2.6, '#221c28', 1); plO(x - 5, hy + 1.3, 2.4, 2.4, '#221c28'); plO(x - 18, hy + 1.3, .8, .8, '#b8b0c8'); });
  plO(x + 14, 208, 3.6, 3.6, '#8a6420'); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x + 14, 212, 3.5, 0, 7); ctx.stroke(); plO(x + 13, 207, 1.2, 1.2, '#fff0b0');
  ctx.strokeStyle = '#d8b068'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(x - 9, 214); ctx.lineTo(x - 2, 210); ctx.lineTo(x + 5, 214); ctx.stroke();
  plR(x - 16, 214, 28, 10, '#f4e4c0', 2); ctx.fillStyle = '#7a2a1c'; ctx.font = 'bold 4.3px Georgia,serif'; ctx.textAlign = 'center'; ctx.fillText('ОТКРЫТО', x - 2, 220.8);
  /* фонарик над аркой и ступенька с ковриком */
  plGlow(x, 150, 16, .8); plR(x - .6, 141, 1.2, 5, '#221c28'); plPoly('#221c28', [x - 6, 149, x, 144, x + 6, 149]); plR(x - 4, 149, 8, 8, '#ffe9a8', 2);
  plR(x - 33, 227, 66, 6, '#b8a8b4', 2); plR(x - 37, 232, 74, 5, '#8a7a90', 2); plR(x - 17, 227.5, 34, 4.5, '#8a3440', 1.5); ctx.fillStyle = '#ffe0c0'; ctx.font = '4px sans-serif'; ctx.fillText('🐾 МЯУ 🐾', x, 231.3);
}
/* неподвижный фон рисуется один раз, поэтому деталей может быть много */
function plStatic(){
  var i, j, x, g = ctx.createLinearGradient(0, -200, 0, 232); g.addColorStop(0, '#0a0e28'); g.addColorStop(.6, '#2c2a62'); g.addColorStop(1, '#8a5a86'); plR(-820, -300, 2120, 540, g);
  for(i = 0; i < 620; i++) plR((i * 97) % 1840 - 740, (i * 53) % 330 - 200, i % 9 ? 1.2 : 2.4, i % 9 ? 1.2 : 2.4, 'rgba(255,255,255,' + (.3 + i % 5 * .14) + ')');
  plGlow(300, 6, 55, .3); plO(300, 6, 19, 19, '#fff3cc'); plO(294, 1, 4, 4, '#e8d9a8'); plO(306, 14, 3, 3, '#e8d9a8'); plO(308, -2, 2, 2, '#e8d9a8');
  for(i = -24; i < 38; i++){ var hh = 50 + (i * 37 + 1200) % 60; plR(i * 30 - 20, 200 - hh, 28, hh, '#2a2654'); plR(i * 30 - 21, 200 - hh, 30, 4, '#8a90c0', 2); for(j = 210 - hh; j < 190; j += 14) if((i + j + 80) % 4) plR(i * 30 - 12 + (j % 3) * 4, j, 4, 6, '#c89860'); }
  plHouse(-12, 118, 78, '#3f5a78', '#28344e'); plHouse(294, 104, 80, '#7a4a6a', '#432a48');
  [[-350, 112, 96, '#8a6a3a', '#4a3424', ['ПЕКАРНЯ', 'тёплые булочки', '#7a3c1c', '🥐']], [-215, 100, 104, '#3f7a62', '#24483c', ['ЦВЕТЫ', 'букеты и горшки', '#1f5a46', '🌷']], [-96, 124, 70, '#6a4a80', '#3a2a50', ''], [408, 100, 108, '#3a6a90', '#223c58', ['РЫБКА', 'свежий улов', '#1c4a72', '🐟']], [538, 122, 80, '#8a4a52', '#4c2830', ''], [640, 106, 100, '#54704a', '#303f2c', ['КНИГИ', 'сказки на ночь', '#5a2a3a', '📚']],
   [-706, 108, 100, '#8a4a6a', '#502840', ['ИГРУШКИ', 'клубки и мышки', '#5a2460', '🧶']], [-584, 120, 80, '#4a6a7a', '#2a404c', ''], [-482, 102, 100, '#8a5a40', '#503020', ['КАКАО', 'с зефирками', '#5a2c18', '☕']],
   [760, 104, 100, '#9a5a70', '#5a3044', ['СЛАДОСТИ', 'пряники', '#7a2440', '🍭']], [878, 122, 72, '#4a5a8a', '#2a3454', ''], [968, 100, 100, '#5a7a6a', '#30483c', ['ШАРФЫ', 'тепло и уютно', '#1f4a5a', '🧣']]].forEach(function(b){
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
  plDoor(232);
  plR(174, 190, 22, 34, '#c8945a', 3); plR(177, 193, 16, 26, '#24302c', 2); for(j = 198; j < 216; j += 5) plR(180, j, 10, 1.5, '#e8f0e0');
  /* площадь: брусчатка, свет, снег, следы лап */
  g = ctx.createLinearGradient(0, 232, 0, 620); g.addColorStop(0, '#55456a'); g.addColorStop(1, '#2e2644'); plR(-820, 232, 2120, 500, g);
  for(j = 0; j < 26; j++){ var rh = 10 + j * .6, y = 234 + j * 10 + j * j * .3; for(i = -36; i < 54; i++){ x = i * (26 + j) - (j % 2) * 13; if(x > -780 && x < 1120){ var k = (i * 7 + j * 3 + 300) % 4; plR(x, y, 23 + j, rh, ['#6f5c7e', '#665474', '#7a6686', '#71607c'][k], 6); plR(x + 4, y + 1, 15 + j, 2, 'rgba(255,255,255,.12)'); } } }
  plGlow(232, 245, 70, .3); plGlow(125, 240, 70, .3); plGlow(84, 290, 80, .28); plGlow(318, 290, 80, .28);
  plR(-760, 228, 832, 10, '#e6ecff', 5); plR(288, 228, 832, 10, '#e6ecff', 5);
  var ig = ctx.createLinearGradient(-710, 320, -370, 490); ig.addColorStop(0, '#d8f4ff'); ig.addColorStop(.5, '#8cc8ec'); ig.addColorStop(1, '#c4ecff');
  plO(-540, 408, 182, 94, 'rgba(30,20,50,.3)'); plO(-540, 405, 182, 93, '#f2f6ff'); plO(-540, 405, 170, 85, ig);
  ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1; for(i = 0; i < 22; i++){ ctx.beginPath(); ctx.ellipse(-540 + (i * 47) % 230 - 115, 405 + (i * 29) % 96 - 48, 18 + i % 4 * 9, 6 + i % 3 * 3, i, 0, 2.6); ctx.stroke(); }
  plR(-580, 295, 80, 19, '#5a361c', 5); plR(-568, 312, 4, 12, '#5a361c'); plR(-516, 312, 4, 12, '#5a361c'); ctx.fillStyle = '#ffe6a0'; ctx.font = 'bold 11px Georgia,serif'; ctx.textAlign = 'center'; ctx.fillText('⛸ КАТОК', -540, 308);
  [[0, 300, 34], [360, 320, 40], [-690, 520, 50], [-380, 320, 34], [800, 530, 55], [1040, 330, 40], [920, 500, 45], [10, 500, 55], [350, 510, 60], [180, 545, 40], [-300, 330, 45], [-220, 520, 50], [-120, 300, 30], [480, 540, 55], [620, 350, 46], [700, 500, 40]].forEach(function(d){ plO(d[0], d[1], d[2], d[2] * .3, '#c3cbe8'); plO(d[0] - 4, d[1] - 4, d[2] * .8, d[2] * .22, '#eef2ff'); });
  for(i = 0; i < 9; i++){ x = 215 + i * 9 + (i % 2) * 9; j = 500 - i * 14; plO(x, j, 3.5, 3, 'rgba(30,20,45,.35)'); for(var q = -1; q < 2; q++) plO(x + q * 4, j - 5 + Math.abs(q), 1.5, 1.5, 'rgba(30,20,45,.35)'); }
}
function plScene(t){
  var m = ctx.getTransform(), z = Math.min(1, 2.2 / m.a), bw = Math.ceil(PL_W * m.a * z), bh = Math.ceil(ctx.canvas.height * z), key = bw + 'x' + bh, i;
  if(key !== plBgKey){ plBgKey = key; plBg.width = bw; plBg.height = bh; var sv = ctx; ctx = plBg.getContext('2d'); ctx.setTransform(m.a * z, 0, 0, m.d * z, 0, m.f * z); ctx.translate(720, 0); plStatic(); ctx = sv; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(plBg, Math.round(m.e), 0, bw / z, bh / z); ctx.restore(); ctx.save(); ctx.translate(720, 0);
  for(i = 0; i < 6; i++){ var q = (t * .25 + i / 6) % 1; plO(242 + Math.sin(q * 6) * 6 + q * 18, 2 - q * 50, 4 + q * 10, 4 + q * 9, 'rgba(220,215,240,' + (.35 * (1 - q)) + ')'); }
  plBarWindow(86, 154, 84, 60, t);
  ctx.strokeStyle = '#141028'; ctx.lineWidth = 1.5;
  [[62, 80, 114, 58, 180, 10], [180, 10, 246, 58, 298, 80], [-12, 119, 28, 138, 66, 119], [294, 105, 334, 126, 374, 105]].forEach(function(c){ ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.quadraticCurveTo(c[2], c[3], c[4], c[5]); ctx.stroke();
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
/* ---------- лавочка: кованые боковины, доски с текстурой, снег и мелочи ---------- */
function plBench(x, y, t){
  var v = Math.abs(Math.round(x / 7 + y)) % 3, i;
  plO(x, y + 1, 52, 9, 'rgba(0,0,0,.32)'); plO(x - 30, y + 2, 13, 3.5, '#e4eaff'); plO(x + 31, y + 2, 11, 3, '#e4eaff');
  function iron(path, w){ ctx.lineCap = 'round'; ctx.strokeStyle = '#1c1a2c'; ctx.lineWidth = w; ctx.beginPath(); path(); ctx.stroke(); ctx.strokeStyle = '#575878'; ctx.lineWidth = 1; ctx.beginPath(); path(); ctx.stroke(); }
  function board(by, bh, c){
    var g = ctx.createLinearGradient(0, by, 0, by + bh); g.addColorStop(0, '#e0a864'); g.addColorStop(.25, c); g.addColorStop(1, '#7a4422');
    plR(x - 41, by, 82, bh, '#4a2814', 3); plR(x - 40, by + .7, 80, bh - 1.4, g, 2.5);
    ctx.strokeStyle = 'rgba(80,40,16,.45)'; ctx.lineWidth = .7;
    for(var n = 0; n < 4; n++){ var gx = x - 34 + n * 19 + (by | 0) % 7; ctx.beginPath(); ctx.moveTo(gx, by + bh * .55); ctx.quadraticCurveTo(gx + 6, by + bh * .25, gx + 13, by + bh * .6); ctx.stroke(); }
    [-34, 34].forEach(function(d){ plO(x + d, by + bh / 2, 1.5, 1.5, '#2a1c20'); plO(x + d - .5, by + bh / 2 - .5, .6, .6, '#d8d0e0'); });
  }
  [-1, 1].forEach(function(m){ iron(function(){ ctx.moveTo(x + m * 34, y - 16); ctx.quadraticCurveTo(x + m * 38, y - 36, x + m * 34, y - 52); }, 5); });
  board(y - 50, 9, '#c4864c'); board(y - 39, 9, '#b87840'); board(y - 28, 6, '#b0703c');
  /* сиденье: две доски с толщиной */
  board(y - 20, 7, '#cc9054'); board(y - 13, 7, '#b4743e');
  [-1, 1].forEach(function(m){
    var e = x + m * 38;
    iron(function(){ ctx.moveTo(e, y - 8); ctx.bezierCurveTo(e + m * 2, y - 2, e - m * 2, y - 4, e + m * 6, y); }, 4.5);
    iron(function(){ ctx.moveTo(e - m * 7, y - 8); ctx.quadraticCurveTo(e - m * 6, y - 3, e - m * 11, y); }, 4);
    iron(function(){ ctx.moveTo(e, y - 14); ctx.lineTo(e + m * 1, y - 31); ctx.bezierCurveTo(e + m * 8, y - 33, e + m * 8, y - 23, e + m * 3, y - 25); }, 4);
    plR(e - 7, y - 33, 14, 4.5, '#8a5028', 2); plR(e - 7, y - 33, 14, 1.3, '#e0a864', 1); plO(e, y - 34, 7, 2.4, '#f6f8ff');
    plO(x + m * 34, y - 53, 3.5, 3.5, '#1c1a2c'); plO(x + m * 34 - 1, y - 54, 1.2, 1.2, '#8a8cb0');
  });
  /* снег на спинке и краю сиденья */
  plR(x - 39, y - 53, 78, 5, '#f6f8ff', 3); for(i = 0; i < 7; i++) plO(x - 32 + i * 11, y - 50, 4 + i % 3, 2.6 + (i * 5 % 3) * .5, '#f6f8ff');
  plO(x - 29, y - 20, 11, 3, '#f6f8ff'); plO(x + 31, y - 19, 7, 2.2, '#f6f8ff');
  for(i = 0; i < 4; i++) plPoly('#dcecff', [x - 37 + i * 5, y - 6, x - 35.5 + i * 5, y - 1 - (i * 3) % 4, x - 34 + i * 5, y - 6]);
  /* на каждой лавочке что-то своё */
  if(v === 0){ plR(x + 13, y - 32, 9, 14, '#f4f7ff', 2); plR(x + 15, y - 36, 5, 5, '#f4f7ff'); plR(x + 14.5, y - 38, 6, 3, '#d8384a', 1); plR(x + 13, y - 28, 9, 6, '#7ab8ff'); }
  else if(v === 1){ plR(x - 22, y - 22, 27, 6, '#c8384a', 3); plR(x - 2, y - 20, 7, 17, '#c8384a', 2); for(i = 0; i < 3; i++){ plR(x - 19 + i * 8, y - 22, 3, 6, '#f6e6d0'); plR(x - 2, y - 15 + i * 5, 7, 2, '#f6e6d0'); } for(i = 0; i < 4; i++) plR(x - 1.5 + i * 1.8, y - 3, 1, 4, '#c8384a'); }
  else { var hop = Math.max(0, Math.sin(t * 3 + x)) * 2, bx = x + 14, by = y - 57 - hop; plO(bx, by, 6, 5.5, '#7a5a4a'); plO(bx + 1, by + 1.5, 4, 3.5, '#e8603c'); plO(bx + 3, by - 4, 3.8, 3.8, '#7a5a4a'); plPoly('#f0b030', [bx + 6, by - 5, bx + 10, by - 3.5, bx + 6, by - 2.5]); plO(bx + 4, by - 5, .9, .9, '#111'); plPoly('#5a4038', [bx - 4, by - 1, bx - 11, by - 4, bx - 9, by + 2]); }
  ctx.lineCap = 'butt';
}
/* ---------- снеговик: объёмные комья, цилиндр, шарф, руки-ветки ---------- */
function plSnowman(x, y, t){
  var i, sway = Math.sin(t * 2), wave = Math.sin(t * 3) * 3;
  function ball(cx, cy, r){ var g = ctx.createRadialGradient(cx - r * .35, cy - r * .4, r * .1, cx, cy, r * 1.05); g.addColorStop(0, '#ffffff'); g.addColorStop(.65, '#e6ecfc'); g.addColorStop(1, '#aab6da'); plO(cx, cy, r, r * .94, g);
    for(var n = 0; n < 6; n++) plO(cx + ((n * 37) % 20 - 10) / 12 * r, cy + ((n * 53) % 18 - 9) / 12 * r, .8, .8, 'rgba(150,170,215,.6)'); }
  function line(c, w, pts){ ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for(var n = 2; n < pts.length; n += 2) ctx.lineTo(pts[n], pts[n + 1]); ctx.stroke(); ctx.lineCap = 'butt'; }
  plO(x, y + 1, 34, 7, 'rgba(0,0,0,.3)'); plO(x, y - 2, 30, 7, '#dfe6fb');
  /* метла */
  line('#7a5030', 3, [x + 34, y - 1, x + 24, y - 54]); plPoly('#d8a848', [x + 26, y - 52, x + 13, y - 70, x + 21, y - 68, x + 23, y - 74, x + 27, y - 68, x + 33, y - 70, x + 29, y - 52]); line('#d8384a', 3, [x + 23, y - 54, x + 28, y - 55]);
  /* руки-ветки: левая машет */
  line('#6a4028', 3, [x - 12, y - 41, x - 27, y - 50 - wave, x - 36, y - 60 - wave * 2]); line('#6a4028', 2, [x - 27, y - 50 - wave, x - 37, y - 49 - wave]); line('#6a4028', 2, [x - 32, y - 55 - wave * 1.5, x - 32, y - 65 - wave * 2]);
  line('#6a4028', 3, [x + 12, y - 41, x + 26, y - 39]);
  ball(x, y - 17, 21); ball(x, y - 43, 16); ball(x, y - 66, 13);
  plO(x + 26, y - 39, 5, 5, '#d8384a'); plO(x + 24, y - 42, 2, 2.4, '#d8384a');
  /* пуговицы и сапожки */
  [-46, -38, -20, -11].forEach(function(dy){ plO(x, y + dy, 2.8, 2.8, '#2a2438'); plO(x - .8, y + dy - .8, .9, .9, '#8a88a8'); });
  [-10, 10].forEach(function(d){ plO(x + d, y, 8, 4, '#3a2a40'); plO(x + d - 2, y - 1.5, 3, 1.2, '#6a5a78'); });
  /* шарф */
  plR(x - 14, y - 57, 28, 8, '#d8384a', 4); plPoly('#c02c40', [x + 4, y - 52, x + 13, y - 52, x + 17 + sway * 2, y - 29, x + 8 + sway * 2, y - 28]);
  for(i = 0; i < 4; i++) plR(x - 11 + i * 7, y - 57, 2.5, 8, '#ffe0c0');
  plR(x + 7 + sway, y - 43, 9, 3, '#ffe0c0'); for(i = 0; i < 4; i++) line('#c02c40', 1.2, [x + 9 + i * 2.2 + sway * 2, y - 29, x + 9 + i * 2.2 + sway * 2.4, y - 24]);
  /* лицо */
  [-5, 5].forEach(function(d){ plO(x + d, y - 69, 2.3, 2.6, '#1c1826'); plO(x + d - .7, y - 70, .8, .8, '#fff'); plO(x + d * 1.8, y - 64, 3, 1.8, 'rgba(255,120,130,.45)'); });
  plPoly('#f58a28', [x - 1, y - 68, x - 16, y - 63, x, y - 62]); plPoly('#d86a18', [x - 16, y - 63, x, y - 63.5, x, y - 62]);
  for(i = -2; i <= 2; i++) plO(x + i * 2.8, y - 57.8 - i * i * .55, 1.2, 1.2, '#2a2438');
  /* цилиндр с лентой и веточкой остролиста */
  plO(x, y - 77, 17, 4.5, '#1c1a2c'); var g = ctx.createLinearGradient(x - 11, 0, x + 11, 0); g.addColorStop(0, '#1c1a2c'); g.addColorStop(.35, '#4a4870'); g.addColorStop(1, '#1c1a2c');
  plR(x - 11, y - 96, 22, 19, g, 2); plO(x, y - 96, 11, 3, '#34324e'); plR(x - 11, y - 83, 22, 4.5, '#d8384a');
  plO(x + 6, y - 83, 4, 2, '#2f8a58'); plO(x + 11, y - 81, 4, 2, '#2f8a58'); plO(x + 8, y - 81, 2, 2, '#ff4a5a'); plO(x - 4, y - 97, 6, 1.8, '#f6f8ff');
}
function plProps(t){
  function lamp(x){ return {x: x, y: 292, draw: function(){ plO(x, 292, 16, 4, 'rgba(0,0,0,.3)'); plGlow(x, 172, 60, .45); plR(x - 3, 184, 6, 104, '#22253f'); plR(x - 1, 184, 1.5, 104, '#5a6090'); plR(x - 9, 282, 18, 10, '#22253f', 3); plR(x - 8, 232, 16, 4, '#22253f', 2); plPoly('#ffe6a8', [x - 11, 162, x + 11, 162, x + 7, 185, x - 7, 185]); plR(x - 1, 162, 2, 23, '#22253f'); plPoly('#22253f', [x - 15, 163, x, 149, x + 15, 163]); plO(x, 148, 3, 3, '#22253f'); plR(x - 9, 155, 18, 3, '#fff', 2); }}; }
  function bench(x, y){ return {x: x, y: y, draw: function(){ plBench(x, y, t); }}; }
  var tree = {x: 34, y: 262, draw: function(){ plFir(34, 262, 1.15, t, true); }};
  var snowman = {x: 344, y: 280, draw: function(){ plSnowman(344, 280, t); }};
  var fountain = {x: 180, y: 368, draw: function(){ plFountain(180, 362, t); }};
  function fir(x, y){ return {x: x, y: y, draw: function(){ plFir(x, y, .72, t, false); }}; }
  var stall = {x: 885, y: 372, draw: function(){ var x = 885, i;
    plO(x, 372, 66, 10, 'rgba(0,0,0,.32)'); plGlow(x, 322, 75, .45);
    plR(x - 50, 288, 5, 80, '#5a3820'); plR(x + 45, 288, 5, 80, '#5a3820'); plR(x - 56, 330, 112, 42, '#9a5a30', 4); for(i = 1; i < 8; i++) plR(x - 56 + i * 14, 332, 1.5, 38, '#6a3a1e');
    plR(x - 60, 325, 120, 9, '#d89c5c', 3);
    for(i = 0; i < 9; i++){ var c = i % 2 ? '#f6e6d0' : '#c8443c'; plPoly(c, [x - 45 + i * 10, 272, x - 35 + i * 10, 272, x - 63 + (i + 1) * 14, 295, x - 63 + i * 14, 295]); plO(x - 56 + i * 14, 295, 7, 5, c); }
    plR(x - 48, 265, 96, 9, '#f6f8ff', 4);
    [-32, -12, 30].forEach(function(dx, n){ plR(x + dx - 6, 313, 12, 13, ['#d8384a', '#3a8ad0', '#2f8a58'][n], 3); plO(x + dx, 313, 6, 2, '#6a3a20'); for(i = 0; i < 3; i++){ var q = (t * .5 + i / 3 + n * .2) % 1; plO(x + dx + Math.sin(q * 6 + n) * 3, 309 - q * 20, 1.5 + q * 3, 1.5 + q * 3, 'rgba(255,255,255,' + (.5 * (1 - q)) + ')'); } });
    ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('🍪', x + 10, 325);
    plR(x - 50, 340, 100, 22, '#e8c474', 6); plR(x - 48, 342, 96, 18, '#2e1a14', 5); ctx.fillStyle = '#ffe6a0'; var fs = 10; do { ctx.font = 'bold ' + fs + 'px Georgia,serif'; fs -= .5; } while(ctx.measureText('ГОРЯЧЕЕ КАКАО').width > 88 && fs > 6); ctx.fillText('ГОРЯЧЕЕ КАКАО', x, 354.5); } };
  return [lamp(74), lamp(296), lamp(-232), lamp(-98), lamp(391), lamp(624), tree, snowman, fountain, fir(-350, 335), fir(-712, 345), fir(-368, 262), fir(914, 268), fir(1076, 345), lamp(-600), lamp(-500), lamp(742), lamp(954), bench(-690, 505), bench(-336, 492), bench(748, 450), bench(1010, 430), stall, fir(-78, 265), fir(526, 266), fir(705, 340), bench(46, 430), bench(314, 430), bench(-200, 350), bench(-90, 470), bench(460, 360), bench(590, 470)].map(function(p){ return {y: p.y, draw: function(){ var m = ctx.getTransform(), sx = (p.x + 720) * m.a + m.e; if(sx < -130 * m.a || sx > ctx.canvas.width + 130 * m.a) return; ctx.save(); ctx.translate(720, 0); p.draw(); ctx.restore(); }}; });
}
function plSnow(t){ for(var i = 0; i < 90; i++) plO((i * 71 + Math.sin(t + i) * 12 + 400) % 400 - 20, (i * 47 + t * (14 + i % 5 * 6)) % 720 - 120, .8 + i % 4 * .5, .8 + i % 4 * .5, 'rgba(255,255,255,' + (.4 + i % 4 * .15) + ')'); }
function plFrame(now){
  var S = PL; if(!S) return;
  var sv = ctx;
  try{ plDraw(S, now); }catch(e){ try{ console.error(e); }catch(_){} }
  ctx = sv;
  if(PL === S) S.raf = requestAnimationFrame(plFrame);
}
function plDraw(S, now){
  var dt = Math.min(.05, Math.max(0, (now - S.last) / 1000)); S.last = now;
  var w = S.cv.clientWidth, h = S.cv.clientHeight, d = Math.min(2, window.devicePixelRatio || 1), v = S.view;
  if(S.cv.width !== (w * d | 0) || S.cv.height !== (h * d | 0)){ S.cv.width = w * d; S.cv.height = h * d; }
  v.s = Math.min(w / 360, h / 520); v.x = -Math.max(0, Math.min(PL_W - w / v.s, S.me.x - w / v.s / 2)) * v.s; if(w / v.s > PL_W) v.x = (w - PL_W * v.s) / 2; v.y = Math.max(0, (h - PL_H * v.s) * .6);
  ctx = S.cv.getContext('2d');
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h); ctx.translate(v.x, v.y); ctx.scale(v.s, v.s);
  plScene(now / 1000);
  if(S.joy){
    S.me.tx = Math.max(30, Math.min(PL_W - 30, S.me.x + S.joy.x * 40));
    S.me.ty = Math.max(250, Math.min(PL_H - 20, S.me.y + S.joy.y * 40));
    if(now - (S.sent || 0) > 200){ S.sent = now; plSend(); }
  }
  var me = S.me; me.mine = true; me.n = plNick(); me.look = game.look; me.of = game.outfit || 0;
  Object.keys(S.others).map(function(k){ return S.others[k]; }).concat(me).forEach(function(o){ plTrail(o, performance.now()); });
  Object.keys(S.others).map(function(k){ return S.others[k]; }).concat(me, plProps(now / 1000)).sort(function(a, b){ return a.y - b.y; }).forEach(function(o){ if(o.draw) o.draw(); else plCat(o, dt); });
  ctx.save(); ctx.translate(-v.x / v.s, 0); plSnow(now / 1000); ctx.restore();
  Object.keys(S.others).map(function(k){ return S.others[k]; }).concat(me).forEach(function(o){ plBubble(o, -v.x / v.s, (w - v.x) / v.s); });
  if(S.pd && S.pd.moved){
    var q = S.pd; ctx.setTransform(d, 0, 0, d, 0, 0); ctx.strokeStyle = 'rgba(255,230,160,.55)'; ctx.fillStyle = 'rgba(255,230,160,.25)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(q.sx, q.sy, 34, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(q.sx + q.dx, q.sy + q.dy, 16, 0, 7); ctx.fill(); ctx.stroke();
  }
}
/* кнопка на экране дома, под «Бонусом» */
var plDbSync = dbSync;
dbSync = function(){
  plDbSync(); var h = $('hbon'); if(!h) return;
  var b = $('hpl');
  if(!b){ b = document.createElement('button'); b.id = 'hpl'; b.textContent = '🐾 Площадь'; b.onclick = plOpen; h.parentNode.appendChild(b); }
  b.style.display = 'block';
};
