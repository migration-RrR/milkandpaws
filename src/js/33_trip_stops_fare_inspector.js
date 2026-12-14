/* ===== длинные поездки: остановки, оплата и контролёр в автобусе, светофор для машины ===== */
var PV_NAMES = ['Парк', 'Рынок', 'Школа', 'Фонтан', 'Почта', 'Вокзал', 'Пекарня', 'Набережная', 'Цветочная', 'Мельница'];
var PV_FARE = 20;
var PV_INSP_K = {f: '#8a8a96', l: '#b4b4be', d: '#5a5a66', o: '#7a7a86', p: 'solid', tt: null, cl: '#22345e', cd: '#16224a', eye: '#e8c030', a: 'cap', ac: '#16224a'};
var PV_SLOTS = [{sd: 1, z: 4.1}, {sd: 1, z: 3.4}, {x: -.1, z: 3.6, st: 1}, {x: .2, z: 3.0, st: 1}, {sd: -1, z: 2.9}, {sd: 1, z: 2.7}, {sd: -1, z: 2.2}, {sd: 1, z: 2.05}, {x: -.15, z: 2.45, st: 1}, {sd: -1, z: 1.55}, {sd: 1, z: 1.5}, {x: .2, z: 1.75, st: 1}];
var PV_DOOR = {x: -1.0, z: 3.95};
function pvShuf(a){ return a.slice().sort(function(){ return Math.random() - .5; }); }
function pvSmooth(x){ x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
function pvDu(d, t){ var f = (t - d.pvT0) / .05, n = d.pvCum.length - 2; if(f <= 0) return 0; if(f >= n) return d.pvCum[n + 1]; var i = Math.floor(f), r = f - i; return d.pvCum[i] + (d.pvCum[i + 1] - d.pvCum[i]) * r; }
function pvVel(d, t){ var f = (t - d.pvT0) / .05, n = d.pvV.length - 2; if(f <= 0) return 0; if(f >= n) return 0; var i = Math.floor(f), r = f - i; return d.pvV[i] + (d.pvV[i + 1] - d.pvV[i]) * r; }
function pvSetup(d){
  var car = d.pov === 'car', s = d.seg, vk = d.vk || 1, K = car ? (Math.random() < .6 ? 1 : 0) : (Math.random() < .65 ? 2 : 3), h = car ? 5.6 : 6.0, i, names = pvShuf(PV_NAMES), extra = K ? Math.max(6, (K + 1) * (h + 3.6 + 4.5) - (s[2] - s[1] - 7.7)) : 8;
  s[2] += extra; s[3] += extra; d.D3 = driveD(s[3], s) * vk; d.pvStops = []; d.pvPaid = false; d.pvHold = false; d.pvInsp = null;
  var a = s[1] + 3.5, b = s[2] - 4.2;
  for(i = 0; i < K; i++) d.pvStops.push({ts: a + (b - a) * (i + 1) / (K + 1), h: h, kind: car ? 'light' : 'bus', name: names[i], bell: 0, X: 0});
  function mul(tt){ var m = 1; d.pvStops.forEach(function(st){ if(tt < st.ts - 1.8 || tt > st.ts + st.h + 1.8) return; if(tt < st.ts) m *= pvSmooth(1 - (tt - (st.ts - 1.8)) / 1.8); else if(tt <= st.ts + st.h) m = 0; else m *= pvSmooth((tt - (st.ts + st.h)) / 1.8); }); return m; }
  var tin = d.inCar ? s[0] : s[0] + .55, t0 = tin - .6, t1 = s[3] + 1.5, n = Math.ceil((t1 - t0) / .05) + 2, cum = new Float32Array(n + 1), vv = new Float32Array(n + 1), tt, v0;
  for(i = 0; i < n; i++){ tt = t0 + i * .05; v0 = (driveD(tt + .025, s) - driveD(tt - .025, s)) * vk / .05 / 20 * mul(tt); vv[i] = v0; cum[i + 1] = cum[i] + v0 * .05; }
  d.pvT0 = t0; d.pvCum = cum; d.pvV = vv; d.pvEnd = cum[n];
  d.pvStops.forEach(function(st){ st.X = pvDu(d, st.ts + 1); });
  d.pvPass = []; d.pvCross = [];
  if(car) pvPlanCross(d); else pvPlanBus(d);
}
function pvPlanCross(d){
  d.pvStops.forEach(function(st, si){ var ty = pvShuf([0, 1, 2, 3, 4, 5, 6]); for(var j = 0; j < 3; j++) d.pvCross.push({stop: si, j: j, k: ty[j]}); });
}
function pvPlanBus(d){
  var K = d.pvStops.length, types = pvShuf([0, 1, 2, 3, 4, 5, 6]), P = [], occ = {}, used = {}, si, i, p;
  function freeSlot(order){ for(var q = 0; q < order.length; q++) if(!occ[order[q]]) return order[q]; return -1; }
  function newType(){ for(var q = 0; q < types.length; q++) if(!used[types[q]]){ used[types[q]] = 1; return types[q]; } return -1; }
  var rnd = pvShuf(PV_SLOTS.map(function(_, q){ return q; })), nIn = 2 + Math.floor(Math.random() * 3);
  for(i = 0; i < nIn; i++){ var sl = freeSlot(rnd), ty = newType(); if(sl < 0 || ty < 0) break; occ[sl] = 1; P.push({k: ty, slot: sl, bs: -1, es: -1, j: 0, jw: 0, jx: 0, mode: Math.random() < .72 ? 'back' : 'sleep'}); }
  P.forEach(function(q){ if(Math.random() < .6) q.es = Math.floor(Math.random() * K); });
  var door = [0, 1, 2, 3, 5, 7, 4, 6, 8, 9, 10, 11], insp = (K >= 2 && Math.random() < .5) ? Math.floor(Math.random() * (K - 1)) : -1;
  for(si = 0; si < K; si++){
    var jx = 0, rel = [];
    P.forEach(function(q){ if(q.es === si && !q.gone){ q.jx = jx++; q.gone = 1; delete occ[q.slot]; rel.push(q.k); } });
    var nb = Math.random() < .2 ? 0 : (1 + (Math.random() < .45 ? 1 : 0)), jb = 0;
    for(i = 0; i < nb; i++){ var sl2 = freeSlot(door), ty2 = newType(); if(sl2 < 0 || ty2 < 0) break; occ[sl2] = 1; p = {k: ty2, slot: sl2, bs: si, es: (si < K - 1 && Math.random() < .5) ? si + 1 + Math.floor(Math.random() * (K - 1 - si)) : -1, j: jb, jw: jb, jx: 0, mode: Math.random() < .72 ? 'back' : 'sleep'}; jb++; P.push(p); }
    if(insp === si){ p = {k: -1, insp: true, slot: 2, bs: si, es: si + 1, j: jb, jw: jb, jx: 0, mode: 'front'}; P.push(p); d.pvInsp = {on: true, p: p, done: false, tr: 0}; }
    rel.forEach(function(kk){ delete used[kk]; });
  }
  d.pvPass = P;
}
function pvDoor(d, t){
  var f = 0; (d.pvStops || []).forEach(function(st){ if(st.kind !== 'bus') return; var a = st.ts + .6, b = st.ts + st.h - .9; if(t > a - .5 && t < b + .6) f = Math.max(f, Math.min(1, (t - a + .5) / .5, (b + .6 - t) / .6)); });
  return Math.max(0, f);
}
function pvLight(st, t){ if(t < st.ts - 4.5) return 'g'; if(t < st.ts - 3.4) return 'y'; if(t < st.ts + st.h - .6) return 'r'; return 'g'; }
/* состояние пассажира автобуса в момент t: null — его нет в салоне */
function pvPassState(d, p, t){
  var stops = d.pvStops, tB = p.bs >= 0 ? stops[p.bs].ts + 2.0 + p.j * .8 : -1e9, tE = p.es >= 0 ? stops[p.es].ts + 1.3 + p.jx * .7 : 1e9, Wk = 1.2, u, sl = PV_SLOTS[p.slot], base, I = d.pvInsp;
  if(t < tB) return null;
  if(p.insp){
    var tR = tB + 4.4, hold = {x: -.1, z: 3.6};
    if(t < tB + 1) { u = (t - tB); return {x: PV_DOOR.x + (-.1 - PV_DOOR.x) * u, z: PV_DOOR.z + (3.4 - PV_DOOR.z) * u, sit: false, alpha: Math.min(1, (t - tB) / .3), walk: true, front: true}; }
    if(!I.tr){ u = Math.min(1, (t - tB - 1) / (tR - tB - 1)); return {x: -.1 + .2 * u, z: 3.4 + (1.35 - 3.4) * u, sit: false, alpha: 1, walk: u < 1, front: true}; }
    if(t < tE){ u = Math.min(1, (t - I.tr) / 3); return {x: .1 + (hold.x - .1) * u, z: 1.35 + (hold.z - 1.35) * u, sit: false, alpha: 1, walk: u < 1, front: false}; }
    if(t < tE + Wk){ u = (t - tE) / Wk; return {x: hold.x + (PV_DOOR.x - hold.x) * u, z: hold.z + (PV_DOOR.z - hold.z) * u, sit: false, alpha: Math.min(1, (tE + Wk - t) / .35), walk: true, front: false}; }
    return null;
  }
  base = sl.st ? {x: sl.x, z: sl.z} : {x: sl.sd * .62, z: sl.z};
  if(t < tB + Wk){ u = (t - tB) / Wk; return {x: PV_DOOR.x + (base.x - PV_DOOR.x) * u, z: PV_DOOR.z + (base.z - PV_DOOR.z) * u, sit: false, alpha: Math.min(1, (t - tB) / .3), walk: true}; }
  if(t < tE) return {x: sl.st ? sl.x : sl.sd * .98, z: sl.z, sit: !sl.st, alpha: 1, walk: false, arm: sl.st ? 2.7 : null};
  if(t < tE + Wk){ u = (t - tE) / Wk; return {x: base.x + (PV_DOOR.x - base.x) * u, z: base.z + (PV_DOOR.z - base.z) * u, sit: false, alpha: Math.min(1, (tE + Wk - t) / .35), walk: true}; }
  return null;
}
function pvNext(d, t){
  for(var i = 0; i < d.pvStops.length; i++){ var st = d.pvStops[i]; if(st.kind === 'bus' && t < st.ts + st.h - .5) return {lab: t > st.ts - .3 ? 'ОСТАНОВКА' : 'СЛЕДУЮЩАЯ', name: st.name}; }
  return {lab: 'СЛЕДУЮЩАЯ', name: povStop(d)};
}
/* ---- оплата проезда и контролёр ---- */
function pvCss(){
  if(document.getElementById('pvcss')) return;
  var st = document.createElement('style'); st.id = 'pvcss';
  st.textContent = '@keyframes pvpulse{from{box-shadow:0 3px 0 #05090d,0 0 0 rgba(255,208,112,0)}to{box-shadow:0 3px 0 #05090d,0 0 16px rgba(255,208,112,.95)}}@keyframes pvbad{from{box-shadow:0 3px 0 #05090d,0 0 0 rgba(255,90,70,0)}to{box-shadow:0 3px 0 #05090d,0 0 16px rgba(255,90,70,.95)}}';
  document.head.appendChild(st);
}
function pvFareUI(d){
  var b = $('busfare');
  if(!d || d.pov !== 'bus' || d.pvHold || !d.pvStops){ if(b) b.style.display = 'none'; return; }
  pvCss();
  if(!b){ b = document.createElement('button'); b.id = 'busfare'; b.onclick = function(){ au(); pvPay(); }; $('ui').appendChild(b); }
  var I = d.pvInsp, aboard = I && I.on && !I.done && d.t > d.pvStops[I.p.bs].ts + 2 + I.p.j * .8, txt, cls, css = 'position:absolute;left:50%;transform:translateX(-50%);bottom:9%;z-index:30;padding:.6em 1.1em;border-radius:12px;font:inherit;font-size:.95em;pointer-events:auto;white-space:nowrap;';
  if(d.pvPaid){ txt = '🎫 Билет куплен ✓'; cls = 'ok'; css += 'border:2px solid #7ae0a8;background:linear-gradient(#1c4a32,#0f2a1e);color:#eafff2;pointer-events:none;'; }
  else if(aboard){ txt = '🚨 Контролёр в автобусе!'; cls = 'bad'; css += 'border:2px solid #ff7a60;background:linear-gradient(#5a1a14,#2a0a08);color:#ffe0d8;pointer-events:none;animation:pvbad .5s infinite alternate;'; }
  else if(game.money < PV_FARE){ txt = '🎫 Проезд ' + PV_FARE + ' ◈ (не хватает монет)'; cls = 'off'; css += 'border:2px solid #6a5a4a;background:#1a1612;color:#a89880;pointer-events:none;'; }
  else{ txt = '🎫 Оплатить проезд · ' + PV_FARE + ' ◈'; cls = 'pay'; css += 'border:2px solid #ffd070;background:linear-gradient(#3a2a14,#201408);color:#ffe8b0;animation:pvpulse .7s infinite alternate;'; }
  if(b.getAttribute('data-c') !== cls + txt){ b.setAttribute('data-c', cls + txt); b.textContent = txt; b.style.cssText = css; }
  b.style.display = 'block';
}
function pvPay(){
  var d = DRV; if(!d || d.pvPaid || d.pov !== 'bus' || game.money < PV_FARE) return;
  extMoney(-PV_FARE, 'Автобус: проезд'); d.pvPaid = true; tone(990, .1, 'triangle', .06); setTimeout(function(){ tone(1320, .14, 'triangle', .06); }, 100); pvFareUI(d);
}
function pvInspEnd(d){
  exPanel(''); d.pvHold = false; d.pvPaid = true; if(d.pvInsp){ d.pvInsp.done = true; d.pvInsp.tr = d.t; } pvFareUI(d);
}
function pvInspDialog(d){
  var I = d.pvInsp; if(!I || I.dlg) return; I.dlg = true; d.pvHold = true; I.tr = 0; pvFareUI(d); tone(520, .12, 'square', .05); setTimeout(function(){ tone(390, .2, 'square', .05); }, 130);
  var fine = PV_FARE * 2, go;
  if(d.pvPaid){
    exPanel(exHead('КОНТРОЛЁР') + '<div class="tx">Добрый день! Проверка билетов. Покажите, пожалуйста, ваш билет.</div><button class="bt p" id="insgo" style="display:block;width:100%">🎫 Показать билет</button>');
    $('insgo').onclick = function(){ au(); sClick(); exPanel(exHead('КОНТРОЛЁР') + '<div class="tx">Всё в порядке. Приятной поездки!</div><button class="bt p" id="insok" style="display:block;width:100%">Спасибо 🐾</button>'); $('insok').onclick = function(){ au(); sClick(); pvInspEnd(d); }; };
  }else{
    exPanel(exHead('КОНТРОЛЁР') + '<div class="tx">Добрый день! Проверка билетов. Ваш билет? ...Билета нет? Штраф вдвое больше проезда: <b>' + fine + ' ◈</b>.</div><button class="bt p" id="insgo" style="display:block;width:100%">Заплатить штраф ' + fine + ' ◈</button>');
    $('insgo').onclick = function(){
      au(); sClick(); var pay = Math.min(fine, Math.max(0, game.money)), rest = fine - pay; if(pay) extMoney(-pay, 'Штраф контролёра'); if(rest > 0) EXT().debt = (EXT().debt || 0) + rest; tone(220, .2, 'sawtooth', .05);
      exPanel(exHead('КОНТРОЛЁР') + '<div class="tx">Квитанция выписана' + (rest > 0 ? ' (не хватило ' + rest + ' ◈, они записаны в долг)' : '') + '. В следующий раз покупайте билет заранее!</div><button class="bt p" id="insok" style="display:block;width:100%">Понятно 😿</button>'); $('insok').onclick = function(){ au(); sClick(); pvInspEnd(d); };
    };
  }
}
function pvTick(d, t){
  if(!d.pvStops) return;
  d.pvStops.forEach(function(st){ if(!st.bell && t > st.ts - 1.9){ st.bell = 1; if(st.kind === 'bus'){ tone(880, .16, 'sine', .05); setTimeout(function(){ tone(660, .22, 'sine', .05); }, 170); } } });
  if(d.pov === 'bus'){
    pvFareUI(d); var I = d.pvInsp;
    if(I && I.on && !I.done && !I.dlg && !d.pvHold){ var st = d.pvStops[I.p.bs], tB = st.ts + 2 + I.p.j * .8; if(t >= tB + 4.4) pvInspDialog(d); }
  }
}
/* ---- что видно за окнами: остановки, ожидающие и вышедшие котята, светофор, переход ---- */
function pvGround(d, Du, fog){
  if(!d.pvStops) return;
  d.pvStops.forEach(function(st){
    var z1, f, i;
    if(st.kind === 'light'){ z1 = st.X + 3.2 - Du; if(z1 > .8 && z1 < 110){ f = Math.min(.9, z1 / 150); for(i = 0; i < 9; i++) pFlat(-4.2 + i * 1.05, -4.2 + i * 1.05 + .55, 0, z1, z1 + 3, pmix('#eef1f6', fog, f)); pFlat(-4.5, -1.5, 0, z1 - .5, z1 - .25, pmix('#ffffff', fog, f)); } }
    else{ z1 = st.X + 1.2 - Du; if(z1 + 9 > .8 && z1 < 110){ f = Math.min(.9, Math.max(0, z1) / 150); pFlat(-4.5, -4.2, .002, z1, z1 + 9, pmix('#e8c030', fog, f)); } }
  });
}
function pvOutside(d, S, Du, tt){
  if(!d.pvStops) return;
  function add(o){ if(o.id && d.man && d.man.kh && d.man.kh[o.id] > tt) return; if(o.z > 1.2 && o.z < 125) S.push(o); }
  d.pvStops.forEach(function(st){ if(st.kind === 'bus') add({z: st.X + 6.4 - Du, k: 'shelter', x: -7, st: st}); else add({z: st.X + 4.8 - Du, k: 'tlight', x: -4.75, st: st}); });
  (d.pvPass || []).forEach(function(p){
    var kk = p.insp ? PV_INSP_K : STR_K[p.k], st, tB, tE, u;
    if(p.bs >= 0){ st = d.pvStops[p.bs]; tB = st.ts + 2.0 + p.j * .8; if(tt < tB) add({z: st.X + 4.0 + p.jw * .75 - Du, k: 'idle', x: -(5.1 + (p.jw % 2) * .55), kk: kk}); }
    if(p.es >= 0){ st = d.pvStops[p.es]; tE = st.ts + 1.3 + p.jx * .7; u = tt - (tE + 1.2); if(u > 0 && u < 9) add({z: st.X + 3.95 + u * 1.0 - Du, k: 'walkc', x: -(5.5 + (p.jx % 2) * .5), dir: 1, kk: kk, ph: tt * 6 + p.slot}); }
  });
  (d.pvCross || []).forEach(function(c){
    var st = d.pvStops[c.stop], tc = st.ts + .2 + c.j * .9, x = -7 + (tt - tc) * 1.7, z = st.X + 4.7 + (c.j % 2) * .6 - Du;
    if(tt < tc) add({z: z, k: 'idle', id: 'i' + c.stop + '_' + c.j, x: -6.4, kk: STR_K[c.k]}); else if(x < 8) add({z: z, k: 'walkc', id: 'x' + c.stop + '_' + c.j, x: x, dir: 1, kk: STR_K[c.k], ph: tt * 6 + c.j});
  });
}
function pvShelter(o, fog, fzs, nf, win){
  var z1 = o.z - 1.6, z2 = o.z + 1.6, c = pmix('#2a3040', fog, fzs), g = pmix(mixCol('#2a3a4a', '#9ac8d8', 1 - nf * .5), fog, fzs);
  pWall(-8.0, .35, 2.4, z1, z2, g); pWall(-8.0, 2.3, 2.45, z1, z2, c); pFace(-8.3, -5.6, 2.45, 2.62, z1, c); pFlat(-8.3, -5.6, 2.62, z1, z2, c);
  if(win) pFlat(-8.3, -5.6, 2.66, z1, z2, pmix('#eef4fb', fog, fzs));
  pFace(-5.95, -5.82, 0, 2.5, z1, c); pFace(-5.95, -5.82, 0, 2.5, z2, c);
  pFlat(-7.9, -7.2, .45, z1 + .4, z2 - .4, pmix('#8a5a32', fog, fzs)); pFace(-7.9, -7.2, 0, .45, z1 + .4, pmix('#5a3a20', fog, fzs));
  pFace(-5.3, -5.2, 0, 2.9, z1 - .2, pmix('#20232e', fog, fzs)); pSign(o.st.name.toUpperCase().slice(0, 9), -6.1, -4.5, 2.95, 3.55, z1 - .2, pmix('#2a5aa8', fog, fzs * .6), '#fff');
}
function pvLightDraw(o, fog, fzs, nf){
  var x = o.x, z = o.z, s = pvLight(o.st, PV.t), sc = PV.F / z, cols = [['r', 3.3, '#ff4a3a', '#4a1812'], ['y', 3.05, '#ffd040', '#4a3a10'], ['g', 2.8, '#4aff7a', '#124a24']], i, P;
  pFace(x - .06, x + .06, 0, 3.7, z, pmix('#20232e', fog, fzs)); pFace(x - .24, x + .24, 2.6, 3.5, z, pmix('#16181e', fog, fzs));
  for(i = 0; i < 3; i++){ var on = cols[i][0] === s; pFace(x - .1, x + .1, cols[i][1] - .1, cols[i][1] + .1, z, pmix(on ? cols[i][2] : cols[i][3], fog, fzs)); if(on){ P = pPt(x, cols[i][1], z); GL(P[0], P[1], 1.1 * sc, .55, i === 0 ? '255,70,50' : (i === 1 ? '255,210,60' : '70,255,120')); } }
}

var _rd2 = renderDrive;
renderDrive = function(){
  var d = DRV, ip = povInfo(d);
  if(!ip){ pvFareUI(null); _rd2(); return; }
  if(ip.pov) povRender(d, ip); else{ pvFareUI(null); _rd2(); }
  if(ip.ov > 0){ ctx.fillStyle = 'rgba(0,0,0,' + Math.min(1, ip.ov) + ')'; ctx.fillRect(0, 0, W, H); }
};
var _sd2 = startDrive;
startDrive = function(m, f, i){ var wasCar = false; try{ wasCar = byCar(); }catch(e){} var r = _sd2(m, f, i); if(DRV && DRV.mode !== 'country') DRV.pov = wasCar ? 'car' : 'bus'; if(DRV && DRV.mode !== 'country' && DRV.mode !== 'car' && DRV.mode !== 'walk' && DRV_SEG[DRV.mode]) pvSetup(DRV); return r; };
var _ud1 = updateDrive;
updateDrive = function(dt){ var d = DRV; if(d && d.pvHold){ game.time += dt; return; } _ud1(dt); };
var _fd1 = finishDrive;
finishDrive = function(){ pvFareUI(null); try{ exPanel(''); }catch(e){} _fd1(); };

