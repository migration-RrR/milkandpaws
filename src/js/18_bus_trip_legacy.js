/* ===================== ПОЕЗДКА НА АВТОБУСЕ ===================== */
var DRV = null, DRVHOLD = false, DRV_V = 260;
/* Автобус: отправление 08:05, приезд в бар 08:30. Опоздал — бежишь пешком (+усталость, −10% заработка за смену). */
var BUS_DEP = 8 * 60 + 5, BUS_ARR = 8 * 60 + 30, WALK_MIN = 50, BUSRT = {k: 0};
/* расписание: автобус отправляется от остановки каждые 30 минут — в :05 и :35 (утренний в 08:05 — один из них) */
var BUS_STEP = 30;
function busNext(c){ return Math.min(1499, Math.ceil((c + 10 - 5) / BUS_STEP) * BUS_STEP + 5); }
var DRV_SEG = {home: [3.8, 5.2, 17.0, 22.0], work: [3.2, 4.6, 12.6, 17.6], walk: [3.4, 4.6, 16.0, 20.0], food: [3.2, 4.6, 10.6, 15.6], cloth: [3.2, 4.6, 12.0, 17.0], gas: [3.2, 4.6, 10.6, 15.6], car: [3.8, 5.2, 17.0, 22.0]};
function driveD(t, seg){
  var s1 = seg[0], s2 = seg[1], s3 = seg[2], end = seg[3], d = 0;
  if(t <= s1) return 0;
  var a = Math.min(t, s2) - s1; d += DRV_V * a * a / (2 * (s2 - s1));
  if(t <= s2) return d;
  d += DRV_V * (Math.min(t, s3) - s2); if(t <= s3) return d;
  var br = (end - s3) * .7, b = Math.min(t - s3, br); return d + DRV_V * b - DRV_V * b * b / (2 * br);
}
function startDrive(mode, from, inCar){
  game.phase = 'drive'; var seg = DRV_SEG[mode].slice(), pre = 0;
  if(mode === 'work' && !byCar()){ pre = Math.min(7, 1.2 + Math.max(0, BUS_DEP - game.clock) * .09); seg = seg.map(function(v){ return v + pre; }); }
  /* после бара и кофейни: без машины кот идёт на остановку и ждёт автобус по расписанию */
  var bus2 = mode === 'car' && (from || 'bar') === 'bar' && !inCar && !byCar(), busT2 = 0;
  if(bus2){ busT2 = busNext(game.clock); pre = Math.min(7, 1.2 + Math.max(0, busT2 - game.clock) * .09); seg = seg.map(function(v){ return v + pre; }); }
  DRV = {mode: mode, from: from || 'bar', bus: bus2, busT: busT2, t: 0, seg: seg, c0: game.clock, pre: pre, carLate: mode === 'work' && byCar() && game.clock > CAR_DEP, honk: 0, vk: mode === 'walk' ? .5 : 1, D3: driveD(seg[3], seg) * (mode === 'walk' ? .5 : 1), fade: 1, fadeTo: 0, done: false, engT: 0, inCar: !!inCar, menu: false};
  if(inCar){ DRV.t = (mode === 'car') ? seg[0] + .6 : seg[0]; DRV.fade = 0; }
  if(mode !== 'work' && mode !== 'car' && mode !== 'walk') game.clock = Math.min(game.clock + 5, 1499);
  sumEl.classList.add('hid'); shopEl.classList.add('hid'); shopEl.classList.remove('loc'); titleEl.classList.add('hid'); $('carmenu').style.display = 'none';
  $('homeui').style.display = 'none'; $('hud').style.display = 'none'; $('hint').style.display = 'none';
  ['talk', 'hold', 'bdoc', 'bsnack', 'bmod'].forEach(function(id){ var e = $(id); if(e) e.style.display = 'none'; }); trayEl.style.display = 'none';
  topBar();
}
function driveTap(e, down){
  DRVHOLD = !!down;
  if(down && e && DRV){
    var r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width, py = (e.clientY - r.top) * H / r.height;
    if(DRV.mode === 'work' || DRV.mode === 'walk') px = W - px;
    if(py > (DRV.mode === 'work' ? 440 : 500) && px > DRV.carX - 80 && px < DRV.carX + 80){ DRV.honk = .7; tone(392, .22, 'square', .05); setTimeout(function(){ tone(330, .26, 'square', .05); }, 120); }
  }
}
function updateDrive(dt){
  game.time += dt;
  if(evtT > 0){ evtT -= dt; if(evtT <= 0) $('evt').style.display = 'none'; }
  var d = DRV; if(!d) return;
  if(d.mode === 'country'){ updateCountry(d, dt); return; }
  if(d.mode === 'car'){
    d.t = Math.min(d.t + dt * (DRVHOLD ? 2.4 : 1), d.seg[0] + .6); if(d.honk > 0) d.honk -= dt;
    if(d.bus) drvClock(d);
    if(d.fade > d.fadeTo) d.fade = Math.max(d.fadeTo, d.fade - 1.7 * dt);
    if(d.t >= d.seg[0] + .6 && !d.menu){ d.menu = true; showCarMenu(); }
    return;
  }
  d.t += dt * (DRVHOLD ? 2.4 : 1); if(d.honk > 0) d.honk -= dt;
  var seg = d.seg;
  if(d.mode === 'work' || d.mode === 'walk') drvClock(d);
  if(d.t > seg[2] + (seg[3] - seg[2]) * .78 && !d.done){ d.fadeTo = 1; }
  if(d.fade !== d.fadeTo){ var sp = 1.7 * dt; d.fade = d.fade < d.fadeTo ? Math.min(d.fadeTo, d.fade + sp) : Math.max(d.fadeTo, d.fade - sp); }
  d.engT -= dt; if(d.engT <= 0 && d.t > seg[0] && d.t < seg[2] && d.mode !== 'walk'){ d.engT = .16; tone(62 + Math.random() * 6, .14, 'sawtooth', .012); }
  if(d.t >= seg[3] && !d.done){ d.done = true; finishDrive(); }
}
function finishDrive(){
  var dr = DRV, m = DRV.mode; DRV = null; DRVHOLD = false; var c0 = dr.c0 != null ? dr.c0 : game.clock;
  if(m === 'home'){ game.clock = Math.min(game.clock + 25, 1499); enterHome(true); }
  else if(m === 'food' || m === 'cloth'){ game.clock = Math.min(game.clock + 15, 1499); enterStore(m); }
  else{
    var walked = m === 'walk', carLate = !walked && !!dr.carLate;
    if(jobFor(game.day) === 'cafe'){ cafeArrive(walked, carLate, c0); return; }
    game.shift = 0; game.clock = walked ? Math.min(c0 + WALK_MIN, 1499) : (carLate ? Math.min(c0 + 10, 1499) : BUS_ARR); game.late = walked || carLate;
    tamSync();
    if(walked){ homeInit(); var nn = game.needs; nn.fatigue = cl01(nn.fatigue + 22); nn.thirst = cl01(nn.thirst + 8); nn.hunger = cl01(nn.hunger + 4); }
    save(); startShift(); topBar(); refresh();
    if(walked) showEvent('🏃 Ты опоздал на работу! Заработок за смену −10%, кот запыхался.');
    else if(carLate) showEvent('🚗 Ты опоздал на работу! Заработок за смену −10%.');
  }
}
/* ---- выбор в машине и магазины-локации ---- */
var STO = null;
function showCarMenu(){
  var d = DRV; if(!d) return; var el = $('carmenu'), from = d.from || 'bar';
  var items = [['home', '🏠 ДОМОЙ', 'Отдохнуть, поесть и лечь спать', 'p'], ['food', '🛒 МАГАЗИН ЕДЫ', 'Тележка, 80+ товаров, касса', ''], ['cloth', '👕 ТОРГОВЫЙ ЦЕНТР', 'Бутики: Adidas, Puma, Nike, Zara…', '']];
  if(hasCar()) items.push(['gas', '⛽ АЗС', gasMenuSub(), '']);
  var h = '<div class="cmt">' + (byCar() ? '🚗 ЗА РУЛЁМ' : '🚌 В АВТОБУСЕ') + '</div><div class="cms">Куда едем? &nbsp;·&nbsp; ' + fmtClock(game.clock) + ' &nbsp;·&nbsp; ◈ ' + game.money + '</div>';
  items.forEach(function(it){ if(it[0] === from) return; h += '<button class="bt ' + it[3] + '" data-go="' + it[0] + '">' + it[1] + '<small>' + it[2] + '</small></button>'; });
  el.innerHTML = h; el.style.display = 'flex';
  el.querySelectorAll('[data-go]').forEach(function(b){ b.onclick = function(){ au(); sClick(); el.style.display = 'none'; startDrive(b.getAttribute('data-go'), from, true); }; });
}
function enterStore(kind){
  homeInit(); game.phase = 'store'; game.store = kind; game.pendingHome = true; DRV = null; DRVHOLD = false;
  STO = {kind: kind, fade: 1};
  sumEl.classList.add('hid'); titleEl.classList.add('hid'); $('carmenu').style.display = 'none';
  $('homeui').style.display = 'none'; $('hud').style.display = 'none'; $('hint').style.display = 'none';
  ['talk', 'hold', 'bdoc', 'bsnack', 'bmod'].forEach(function(id){ var e = $(id); if(e) e.style.display = 'none'; }); trayEl.style.display = 'none';
  topBar(); save(); if(kind === 'food') smEnter(); else if(kind === 'cloth') mlEnter(); else openStore(kind);
}
function leaveStore(){
  var k = game.store || 'food'; smHide(); mlHide();
  shopEl.classList.add('hid'); shopEl.classList.remove('loc');
  game.clock = Math.min(game.clock + 15, 1499); STO = null; save();
  startDrive('car', k);
}


