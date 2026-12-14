/* ===================== АЗС: бензин стоит денег, за ним надо ехать ===================== */
/* Бак хранится в процентах (EXT().fuel, 0..100), 100% = FUEL_L литров.
   - Расход: каждая поездка на машине тратит процент бака по длине маршрута (FUEL_USE), поездка к родителям — FUEL_COUNTRY за одну сторону.
     Бак убывает плавно прямо во время поездки (стрелка в кабине ползёт вниз).
   - Заправка: только на АЗС. Туда ведёт пункт «⛽ АЗС» в меню «Куда едем?» (по дороге домой с работы) и кнопка у двери в выходной.
   - Цена литра меняется каждый день (GAS_MIN..GAS_MIN+1.3). Платишь за каждый залитый литр.
   - Бак пуст: машина не едет, остаётся автобус. На АЗС тогда можно купить только канистру (дороже), её выльют в бак дома. */
var FUEL_L = 40, FUEL_USE = {work: 6, home: 6, food: 4, cloth: 5, gas: 3, chefup: 3, lake: 6, chefdrop: 3}, FUEL_COUNTRY = 14;
var GAS_MIN = 2.2, CAN_L = 10, CAN_MARK = 1.4, CAN_MAX = 2;
var GAS = null;
function gasPrice(day){ day = day == null ? game.day : day; return GAS_MIN + ((day * 37 + 5) % 14) / 10; }
function gasLit(pct){ return pct * FUEL_L / 100; }
function gasCost(pct, mult){ return Math.ceil(gasLit(pct) * gasPrice() * (mult || 1)); }
function gasFmt(n){ return (Math.round(n * 10) / 10).toString().replace('.', ','); }
function gasMenuSub(){ var x = EXT(); return 'Бак ' + Math.round(x.fuel) + '% · бензин ' + gasFmt(gasPrice()) + ' ◈/л'; }
function gasTripNote(){
  var x = EXT(), need = FUEL_COUNTRY * 2;
  if(x.fuel <= 0) return 'бак пуст, поедешь на автобусе';
  var s = 'бензина уйдёт ~' + Math.round(gasLit(need)) + ' л (≈' + gasCost(need) + ' ◈) туда и обратно';
  if(x.fuel < need) s += '. <b>Бака не хватит на дорогу обратно!</b>';
  return s;
}

/* ---- расход: списывается плавно во время поездки ---- */
var _sdg = startDrive;
startDrive = function(m, f, i){
  var car = false; try{ car = !!(game.tutDone && m !== 'car' && byCar()); }catch(e){}
  var r = _sdg(m, f, i);
  if(car && DRV){ var x = EXT(); DRV.fuel0 = x.fuel; DRV.fuelUse = FUEL_USE[m] || 0; x.dirt = Math.min(100, x.dirt + 9); }
  return r;
};
var _scg = startCountry;
startCountry = function(back){
  var car = false; try{ car = !!byCar(); }catch(e){}
  var r = _scg(back);
  if(car && DRV){ DRV.fuel0 = EXT().fuel; DRV.fuelUse = FUEL_COUNTRY; }
  return r;
};
var _udg = updateDrive;
updateDrive = function(dt){
  _udg(dt);
  var d = DRV; if(!d || d.fuelUse == null || d.done) return;
  var p = d.mode === 'country' ? Math.min(1, d.D / CTR_LEN) : Math.max(0, Math.min(1, (d.t - d.seg[0]) / Math.max(.1, d.seg[2] - d.seg[0])));
  EXT().fuel = Math.max(.01, d.fuel0 - d.fuelUse * p);
};
function gasSettle(d){
  if(!d || d.fuelUse == null) return;
  var x = EXT(); x.fuel = Math.max(0, d.fuel0 - d.fuelUse); d.fuelUse = null;
  if(x.fuel <= 0 && d.mode !== 'gas') setTimeout(function(){ try{ if(game.phase !== 'drive') showEvent('⛽ Бак пуст! Дальше только автобус. Бензин покупают на АЗС.'); }catch(e){} }, 1500);
}
var _fcg = finishCountry;
finishCountry = function(){ try{ gasSettle(DRV); }catch(e){} _fcg(); };
var _fdg = finishDrive;
finishDrive = function(){
  var d = DRV; try{ gasSettle(d); }catch(e){}
  if(d && d.mode === 'gas'){ try{ pvFareUI(null); exPanel(''); }catch(e){} DRV = null; DRVHOLD = false; game.clock = Math.min(game.clock + 10, 1499); enterGas(); return; }
  _fdg();
};
/* канистра: дома выливается в бак */
var _ehg = enterHome;
enterHome = function(fresh){
  var r = _ehg(fresh);
  try{ var x = EXT(); if(x.can > 0){ var add = Math.min(x.can, 100 - x.fuel); x.fuel += add; x.can = 0; save(); setTimeout(function(){ if(game.phase === 'home') showEvent('🛢 Канистра перелита в бак: теперь ' + Math.round(x.fuel) + '%.'); }, 700); } }catch(e){}
  return r;
};

/* ---- сцена АЗС ---- */
function enterGas(){
  homeInit(); game.phase = 'store'; game.store = 'gas'; game.pendingHome = true; DRV = null; DRVHOLD = false;
  STO = {kind: 'gas', fade: 1}; GAS = {fill: null, shown: 0};
  sumEl.classList.add('hid'); shopEl.classList.add('hid'); shopEl.classList.remove('loc'); titleEl.classList.add('hid'); $('carmenu').style.display = 'none';
  $('homeui').style.display = 'none'; $('hud').style.display = 'none'; $('hint').style.display = 'none';
  ['talk', 'hold', 'bdoc', 'bsnack', 'bmod'].forEach(function(id){ var e = $(id); if(e) e.style.display = 'none'; }); trayEl.style.display = 'none';
  topBar(); save(); gasPanel(byCar() ? 'Подъехали к колонке.' : 'Машина осталась дома: в баке пусто.');
}
function gasLeave(){
  if(!GAS || GAS.fill) return;
  exPanel(''); STO = null; GAS = null; game.clock = Math.min(game.clock + 5, 1499); save();
  startDrive('car', 'gas');
}
function gasBtn(id, label, cls, off){ return '<button class="bt ' + (cls || '') + '" id="' + id + '" style="display:block;width:100%;margin-bottom:.45em;text-align:left' + (off ? ';opacity:.45' : '') + '">' + label + '</button>'; }
function gasPanel(msg){
  if(!GAS) return;
  var x = EXT(), pr = gasPrice(), car = byCar(), h, opts = [], full = 100 - x.fuel, b;
  h = exHead('⛽ АЗС «МУР-ОЙЛ»') + '<div class="tx" style="font-size:1.05em">' + (msg ? msg + '<br>' : '') +
    'Бензин: <b>' + gasFmt(pr) + ' ◈/л</b> · в баке <b>' + Math.round(x.fuel) + '%</b> (' + gasFmt(gasLit(x.fuel)) + ' из ' + FUEL_L + ' л) · в кармане <b>' + game.money + ' ◈</b></div>';
  if(car){
    if(full < .5){ h += '<div class="tx" style="font-size:1.05em">Бак полный. Заливать нечего.</div>'; }
    else{
      [[10, '+10 л'], [20, '+20 л']].forEach(function(o){ var pc = o[0] * 100 / FUEL_L; if(pc < full - .5) opts.push([pc, o[1] + ' (' + gasCost(pc) + ' ◈)']); });
      opts.push([full, 'Полный бак, +' + gasFmt(gasLit(full)) + ' л (' + gasCost(full) + ' ◈)']);
      var allPc = Math.min(full, Math.floor(game.money / pr / FUEL_L * 100 * 10) / 10);
      if(game.money < gasCost(full) && allPc >= 1) opts.push([allPc, 'На все деньги, +' + gasFmt(gasLit(allPc)) + ' л (' + gasCost(allPc) + ' ◈)']);
      opts.forEach(function(o, k){ h += gasBtn('gsf' + k, '⛽ ' + o[1], k === opts.length - 1 && game.money >= gasCost(full) ? 'p' : '', game.money < gasCost(o[0])); });
    }
  }else{
    var can = x.can || 0, cc = gasCost(CAN_L * 100 / FUEL_L, CAN_MARK);
    h += '<div class="tx" style="font-size:1.05em">Можно взять канистру ' + CAN_L + ' л (бензин в розлив дороже: ' + gasFmt(pr * CAN_MARK) + ' ◈/л). Дома её выльют в бак.' + (can > 0 ? ' Уже куплено: ' + gasFmt(gasLit(can)) + ' л.' : '') + '</div>';
    if(can < CAN_MAX * CAN_L * 100 / FUEL_L - .5) h += gasBtn('gscan', '🛢 Купить канистру ' + CAN_L + ' л (' + cc + ' ◈)', game.money >= cc ? 'p' : '', game.money < cc);
  }
  h += gasBtn('gsgo', car ? '🚗 Уехать' : '🚌 Уехать', '', false);
  exPanel(h);
  $('gsgo').onclick = function(){ au(); sClick(); gasLeave(); };
  opts.forEach(function(o, k){ b = $('gsf' + k); if(b) b.onclick = function(){ au(); sClick(); gasFill(o[0]); }; });
  if($('gscan')) $('gscan').onclick = function(){ au(); sClick(); gasCan(); };
}
function gasCan(){
  var x = EXT(), cc = gasCost(CAN_L * 100 / FUEL_L, CAN_MARK);
  if(game.money < cc){ tone(180, .15, 'sawtooth'); gasPanel('Не хватает денег: канистра стоит ' + cc + ' ◈.'); return; }
  extMoney(-cc, 'АЗС: канистра ' + CAN_L + ' л'); x.can = (x.can || 0) + CAN_L * 100 / FUEL_L; tone(520, .1, 'triangle', .05); save();
  gasPanel('🛢 Канистра у тебя в руках.');
}
function gasFill(pc){
  if(!GAS || GAS.fill) return; var x = EXT(), cost = gasCost(pc);
  if(game.money < cost){ tone(180, .15, 'sawtooth'); gasPanel('Не хватает денег: нужно ' + cost + ' ◈.'); return; }
  pc = Math.min(pc, 100 - x.fuel); if(pc <= 0) return;
  extMoney(-cost, 'АЗС: бензин ' + gasFmt(gasLit(pc)) + ' л');
  GAS.fill = {from: x.fuel, add: pc, p: 0, lit: gasLit(pc), cost: cost, tk: 0};
  exPanel(exHead('⛽ АЗС «МУР-ОЙЛ»') + '<div class="tx" style="font-size:1.05em">Идёт заправка: ' + gasFmt(gasLit(pc)) + ' л…</div>');
}
setInterval(function(){
  try{
    var f = GAS && GAS.fill; if(!f || game.phase !== 'store') return;
    f.p = Math.min(1, f.p + .06 / (1 + f.add / 100 * 3)); EXT().fuel = f.from + f.add * f.p;
    if(++f.tk % 3 === 0) tone(300 + 500 * f.p, .04, 'square', .02);
    if(f.p >= 1){
      var x = EXT(); x.fuel = Math.min(100, f.from + f.add); GAS.fill = null; var m = Math.ceil(3 + f.add * .15); addMin(Math.min(m, 1499 - game.clock)); save();
      tone(880, .08, 'triangle', .05); setTimeout(function(){ tone(1175, .12, 'triangle', .05); }, 90);
      gasPanel('✅ Залито ' + gasFmt(f.lit) + ' л, оплачено ' + f.cost + ' ◈.');
    }
  }catch(e){}
}, 60);

var _rsg = renderStore;
renderStore = function(){ if(STO && STO.kind === 'gas'){ gasRender(); return; } _rsg(); };

function gasRender(){
  var hh = game.clock / 60, nf = nightF(hh), t = game.time, i, x = EXT(), fl = GAS && GAS.fill, lit = fl ? gasLit(fl.from + fl.add * fl.p) - gasLit(fl.from) : 0;
  dsky(hh, nf);
  dcity(0, 1, 268, 34, 56, 26, 30, mixCol('#262b44', '#9ba5bd', 1 - nf), nf, true);
  /* площадка: снег по краям, асфальт посередине */
  R(snC(nf), 0, 262, W, 14); R(mixCol('#23232b', '#6c6c74', 1 - nf), 0, 276, W, H - 276);
  var rg = ctx.createLinearGradient(0, 276, 0, H); rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = rg; ctx.fillRect(0, 276, W, H - 276);
  R('rgba(255,255,255,.22)', 0, 372, W, 2);
  for(i = 0; i < 6; i++) R('rgba(255,230,150,.55)', 20 + i * 62, 440, 34, 4);
  /* магазинчик справа */
  R('rgba(0,0,0,.3)', 236, 300, 120, 8); R('#d8d2c2', 240, 196, 110, 104); R('#a8402e', 234, 186, 122, 12); R(snC(nf), 234, 180, 122, 8);
  R('#1a0f07', 252, 214, 54, 40); R(nf > .25 ? '#ffd890' : '#9ec4d8', 255, 217, 48, 34); R('rgba(255,255,255,.25)', 255, 217, 48, 8);
  R('#5a3418', 318, 214, 22, 86); R(nf > .25 ? '#ffd890' : '#9ec4d8', 321, 217, 16, 40); smt('МАГАЗИН', 295, 266, 9, '#3a2a1a');
  /* навес */
  R('#9a9aa6', 26, 122, 9, 178); R('#9a9aa6', 188, 122, 9, 178); R('rgba(0,0,0,.25)', 26, 296, 9, 4); R('rgba(0,0,0,.25)', 188, 296, 9, 4);
  R('#e8e8ee', 8, 96, 216, 22); R('#1f8a4c', 8, 118, 216, 7); R(snC(nf), 6, 89, 220, 8); smt('АЗС', 116, 108, 13, '#1f6a3c');
  if(nf > .15){ for(i = 0; i < 3; i++){ GL(52 + i * 62, 128, 70, .3 * nf, '255,235,170'); R('#fff4c8', 48 + i * 62, 125, 8, 3); } }
  /* ценник на столбе */
  R('#3a3a44', 232, 142, 7, 44); R('#16161c', 204, 50, 128, 92); R('#1f8a4c', 208, 54, 120, 20); smt('МУР-ОЙЛ', 268, 64, 12, '#eaffe8');
  smt('БЕНЗИН', 268, 86, 9, '#a8b8a8'); smt(gasFmt(gasPrice()), 262, 112, 28, '#8aff9a'); smt('◈/л', 316, 118, 10, '#8aff9a'); if(nf > .15) GL(268, 98, 90, .25 * nf, '120,255,150');
  /* колонка */
  var px = 66; R('rgba(0,0,0,.3)', px - 4, 300, 38, 7); R('#d8d8de', px, 214, 30, 88); R('#1f8a4c', px, 206, 30, 10); R('#16241a', px + 4, 224, 22, 18);
  smt(fl ? gasFmt(lit) : gasFmt(gasPrice()), px + 15, 233, 10, '#8aff9a'); R('#b8b8c4', px + 4, 254, 22, 3); R('#3a3a44', px + 22, 262, 7, 24); smt(fl ? 'ЛИТРЫ' : '◈/л', px + 15, 247, 6, '#2a6a3c'); if(nf > .15) GL(px + 15, 233, 40, .3 * nf, '120,255,150');
  /* машина у колонки и шланг к люку бака */
  var cx = 168, cy = 338, car = byCar();
  if(car) dCar(cx, cy, 0, nf > .3, false, 0, nf);
  if(car){
    ctx.strokeStyle = '#17171c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 26, 262); ctx.bezierCurveTo(px + 26, 310, cx - 80, 300, cx - 60, cy - 30); ctx.stroke();
    R('#b8b8c4', cx - 63, cy - 36, 7, 6);
    if(fl){ ctx.fillStyle = 'rgba(138,255,154,.9)'; ctx.beginPath(); ctx.arc(cx - 59 + Math.sin(t * 20) * .7, cy - 40 - ((t * 40) % 8), 1.6, 0, 7); ctx.fill(); }
  }
  /* кот с кошельком рядом */
  drawHero(cx + 118, 352, .62, 1, {walk: false});
  /* тусклый вечер + виньетка */
  if(nf > 0){ ctx.fillStyle = 'rgba(8,8,36,' + (nf * .18) + ')'; ctx.fillRect(0, 0, W, H); }
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 420); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if(STO && STO.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + STO.fade + ')'; ctx.fillRect(0, 0, W, H); }
}

/* ---- вид АЗС из окна (поездка к ней): здание сбоку ---- */
function dGasFront(dx, nf){
  var i;
  R('rgba(0,0,0,.3)', dx - 124, 470, 250, 8);
  /* магазинчик */
  R('#1a0f07', dx + 6, 296, 106, 176); R('#d8d2c2', dx + 10, 300, 98, 170); R('#a8402e', dx + 2, 288, 114, 12); R(snC(nf), dx + 2, 282, 114, 7);
  R('#1a0f07', dx + 20, 326, 60, 44); R(nf > .2 ? '#ffd890' : '#9ec4d8', dx + 23, 329, 54, 38); R('rgba(255,255,255,.25)', dx + 23, 329, 54, 9);
  R('#5a3418', dx + 84, 340, 20, 130); R(nf > .2 ? '#ffd890' : '#9ec4d8', dx + 87, 343, 14, 44); smt('МАГАЗИН', dx + 56, 392, 9, '#3a2a1a');
  /* навес */
  R('#9a9aa6', dx - 104, 262, 9, 208); R('#9a9aa6', dx - 14, 262, 9, 208);
  R('#e8e8ee', dx - 118, 236, 124, 20); R('#1f8a4c', dx - 118, 256, 124, 6); R(snC(nf), dx - 120, 229, 128, 8); smt('АЗС', dx - 56, 247, 11, '#1f6a3c');
  /* колонки */
  [dx - 82, dx - 38].forEach(function(px){ R('#d8d8de', px, 402, 18, 68); R('#1f8a4c', px, 394, 18, 9); R('#16241a', px + 3, 410, 12, 12); R('#3a3a44', px + 13, 436, 4, 18); });
  /* столб с ценой */
  R('#3a3a44', dx - 140, 160, 6, 310); R('#16161c', dx - 170, 90, 96, 76); R('#1f8a4c', dx - 167, 93, 90, 16); smt('МУР-ОЙЛ', dx - 122, 101, 10, '#eaffe8'); smt(gasFmt(gasPrice()) + ' ◈/л', dx - 122, 134, 14, '#8aff9a');
  if(nf > .15){ GL(dx - 56, 270, 130, .4 * nf, '255,235,170'); GL(dx - 122, 130, 70, .3 * nf, '120,255,150'); GL(dx + 56, 350, 80, .3 * nf, '255,200,120'); }
}
