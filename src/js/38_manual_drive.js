/* ===================== РУЧНОЕ УПРАВЛЕНИЕ МАШИНОЙ =====================
   Поездка на машине (дом, работа, магазин еды, ТЦ, АЗС) идёт по прежним маршрутам и с прежними переходами:
   сначала привычное вступление (заводим машину), потом игрок сам рулит по дороге с поворотами,
   останавливается у цели, а дальше играет прежний финал поездки (приехали → дверь/магазин/бар).
   Мир, кабина, светофоры, прохожие, топливо и оплата берутся из существующих систем (32_pov_drive_views, 33_trip_stops, 34_gas_station).
   Управление: ◀ ▶ руль, ГАЗ, ТОРМОЗ (на стоянке тормоз включает задний ход).
   Клавиатура: W/↑ газ, S/↓ тормоз и задний ход, A/← и D/→ повороты, Space/H сигнал.
   Всё, что можно подкрутить, собрано в MAN. */
var MAN = {
  vmax: 15,          // максимальная скорость вперёд, ед/с (на спидометре ×4 = км/ч)
  rmax: 4,           // максимальная скорость назад
  accel: 5.4,        // разгон
  brake: 12,         // торможение
  coast: .55,        // накат: постоянное замедление без газа
  drag: .1,          // сопротивление, растёт со скоростью
  steerK: .05,       // максимальная кривизна руля (поворот на малой скорости)
  steerV: 8,         // на этой скорости руль «тяжелеет»
  curbV: 4.5,        // предел скорости по тротуару
  len: {home: 440, work: 460, food: 320, cloth: 380, gas: 260}, // длина маршрута, м
  zoneA: 2, zoneB: 20, // участок парковки перед целью (относительно начала здания)
  redFine: 5           // штраф за красный
};
var MAN_IN = {L: 0, R: 0, G: 0, B: 0}, MAN_KB = {L: 0, R: 0, G: 0, B: 0};
var MAN_NAME = {home: 'ДОМ', work: 'MILK & PAWS', food: 'МАГАЗИН ЕДЫ', cloth: 'ТОРГОВЫЙ ЦЕНТР', gas: 'АЗС'};

function manEligible(d){ return !!(d && d.pov === 'car' && d.mode !== 'country' && d.mode !== 'car' && d.mode !== 'walk' && DRV_SEG[d.mode] && MAN.len[d.mode] && d.pvStops); }
function manClamp(v, a, b){ return v < a ? a : (v > b ? b : v); }

/* ---- маршрут: повороты и светофоры ---- */
function manBuildBends(d, L, stopsX){
  var bends = [], s = 55 + hr(game.day, 91) * 20, k = 0, sg = hr(game.day + 3, 92) < .5 ? -1 : 1, len, c, bad;
  while(s < L - 75){
    len = 38 + hr(k + game.day, 93) * 34; c = (.0068 + hr(k + game.day, 94) * .0042) * sg;
    bad = stopsX.some(function(x){ return s < x + 34 && s + len > x - 34; });
    if(!bad){ bends.push({a: s, b: s + len, c: c}); sg = -sg; }
    s += len + 28 + hr(k + game.day, 95) * 45; k++;
  }
  return bends;
}
function manStart(d){
  var L = MAN.len[d.mode], K = d.pvStops.length, sx = [];
  d.pvStops.forEach(function(st, i){ st.X = L * (i + 1) / (K + 1); st.ts = 1e9; st.trig = 0; st.fined = 0; sx.push(st.X); });
  d.pvEnd = L + 6;                         // здание цели стоит на отметке L
  d.fade = 0; d.fadeTo = 0;
  d.man = {on: true, phase: 'drive', s: 0, v: 0, lat: -3.05, psi: 0, steer: 0, thr: 0, brk: 0, acc: 0, tt: 0, L: L,
    bends: manBuildBends(d, L, sx), lead: [24 + hr(game.day, 96) * 14, 52 + hr(game.day, 97) * 20], cars: [], hit: 0, shake: 0, flash: 0, msg: '', msgT: 0, engT: 0, hint0: 6, park: 0, out: 0, rev: false};
  MAN_IN.L = MAN_IN.R = MAN_IN.G = MAN_IN.B = 0; MAN_KB.L = MAN_KB.R = MAN_KB.G = MAN_KB.B = 0;
  manUI(true);
}
function manMsg(m, txt, life){ m.msg = txt; m.msgT = life || 2; }

/* ---- физика и правила ---- */
function manUpdate(d, dt){
  var m = d.man; game.time += dt; if(evtT > 0){ evtT -= dt; if(evtT <= 0) $('evt').style.display = 'none'; }
  dt = Math.min(dt, .05); m.tt += dt; if(d.honk > 0) d.honk -= dt; if(m.hit > 0) m.hit -= dt; if(m.shake > 0) m.shake -= dt * 1.6; if(m.flash > 0) m.flash -= dt; if(m.msgT > 0) m.msgT -= dt; if(m.hint0 > 0) m.hint0 -= dt;
  var locked = m.phase !== 'drive', L = m.L;
  var inL = (MAN_IN.L || MAN_KB.L) && !locked, inR = (MAN_IN.R || MAN_KB.R) && !locked, gas = (MAN_IN.G || MAN_KB.G) && !locked, brk = (MAN_IN.B || MAN_KB.B) && !locked;
  if(gas && brk) gas = false;
  /* руль и педали плавные */
  var st = (inR ? 1 : 0) - (inL ? 1 : 0);
  m.steer += (st - m.steer) * Math.min(1, dt * (st ? 6.5 : 9));
  m.thr += ((gas ? 1 : 0) - m.thr) * Math.min(1, dt * (gas ? 3.4 : 7));
  m.brk += ((brk ? 1 : 0) - m.brk) * Math.min(1, dt * 9);
  var v = m.v, onWalk = Math.abs(m.lat - 3) > 7.9 ? false : (m.lat < -4.9 || m.lat > 4.9), vmax = onWalk ? MAN.curbV : MAN.vmax, a = 0;
  if(m.thr > .01){ a += v < 0 ? MAN.accel * 1.6 * m.thr : MAN.accel * m.thr * Math.max(0, 1 - v / vmax); }
  if(m.brk > .01){
    if(v > .35) a -= MAN.brake * m.brk;
    else if(v > -MAN.rmax){ a -= 3.4 * m.brk; m.rev = true; }
    else a += (v + MAN.rmax) * -4;
  }
  if(!gas && !(brk && v <= .35)){ var cs = (MAN.coast + MAN.drag * Math.abs(v)) * (v > 0 ? -1 : 1); if(Math.abs(v) < .45 && !brk){ v *= Math.max(0, 1 - dt * 5); } else a += cs; }
  if(v > vmax) a -= 9;
  var v0 = v; v += a * dt;
  if(!gas && !brk && ((v0 > 0 && v < 0) || (v0 < 0 && v > 0))) v = 0;
  if(v > vmax + 1) v = vmax + 1; if(v < -MAN.rmax) v = -MAN.rmax;
  m.acc = (v - m.v) / Math.max(dt, .001); m.v = v;
  /* поворот: на малой скорости руль послушный, на большой тяжелее */
  var kap = m.steer * MAN.steerK / (1 + Math.pow(Math.abs(v) / MAN.steerV, 2) * .55);
  var rc = manCurv(m, m.s);
  m.psi += v * (kap - rc) * dt;
  if(Math.abs(st) < .05 && Math.abs(v) > 1.5) m.psi -= m.psi * Math.min(1, dt * .4);   // лёгкая помощь: машина сама ровняется по дороге
  m.psi = manClamp(m.psi, -.9, .9);
  m.s += v * Math.cos(m.psi) * dt; m.lat += v * Math.sin(m.psi) * dt;
  if(m.s < -2){ m.s = -2; m.v = Math.max(0, m.v); }
  /* обочина и стены домов */
  if(m.lat < -8.9){ m.lat = -8.9; m.v *= .5; m.psi *= .5; manBump(m, 'Стена!'); }
  if(m.lat > 10.6){ m.lat = 10.6; m.v *= .5; m.psi *= .5; manBump(m, 'Стена!'); }
  if(onWalk && Math.abs(m.v) > 1.5){ m.shake = Math.max(m.shake, .25); if(!m.walkMsg){ manMsg(m, 'Это тротуар! Вернись на дорогу', 2); m.walkMsg = 1; } } else if(!onWalk) m.walkMsg = 0;
  /* другие машины */
  if(m.hit <= 0 && m.cars){
    for(var i = 0; i < m.cars.length; i++){ var o = m.cars[i];
      if(o.z > 2.3 && o.z < 4.0 && Math.abs(o.x - m.lat) < 1.75){
        m.hit = 1.3; m.flash = .45; m.shake = .55; m.v = m.v > 0 ? m.v * .25 : m.v; m.psi += (m.lat > o.x ? 1 : -1) * .1; m.lat += (m.lat > o.x ? .7 : -.7);
        manMsg(m, 'Осторожно! Машина!', 1.6); tone(110, .22, 'sawtooth', .07); vib(40); break;
      }
    }
  }
  /* светофоры по ходу маршрута: красный включается, когда подъезжаешь */
  d.pvStops.forEach(function(sp){
    if(sp.kind !== 'light') return;
    if(!sp.trig && m.s > sp.X - 58 && m.s < sp.X + 4){ sp.trig = 1; sp.ts = m.tt + 4.4; }
    if(sp.trig && !sp.fined && m.s > sp.X + .7 && m.s < sp.X + 6 && Math.abs(m.v) > 1.2 && pvLight(sp, m.tt) === 'r'){
      sp.fined = 1; var f = Math.min(game.money, MAN.redFine); game.money -= f; if(game.st) game.st.fines += f; topBar();
      manMsg(m, '🚦 Красный! Штраф −' + f + ' ◈', 2.4); tone(200, .2, 'sawtooth', .06);
    }
  });
  /* часы и бензин идут по пройденному пути */
  var pr = manClamp(m.s / L, 0, 1);
  if(d.mode === 'work'){ var arr = d.carLate ? Math.min(1499, d.c0 + 10) : BUS_ARR, c = d.c0 + (arr - d.c0) * pr, ch = Math.floor(c) !== Math.floor(game.clock); game.clock = c; if(ch) topBar(); }
  if(d.fuelUse != null) EXT().fuel = Math.max(.01, d.fuel0 - d.fuelUse * pr);
  /* звук мотора */
  m.engT -= dt; if(m.engT <= 0 && (Math.abs(v) > .4 || m.thr > .1)){ m.engT = .15; tone(52 + Math.abs(v) * 3.2 + m.thr * 6, .13, 'sawtooth', .012); }
  /* парковка у цели */
  if(m.phase === 'drive'){
    var zoneOK = m.s >= L + MAN.zoneA && m.s <= L + MAN.zoneB, slow = Math.abs(m.v) < 1.1;
    if(zoneOK && slow && m.lat < .5 && m.v >= -.5){ m.phase = 'park'; m.park = 0; manUI(false); tone(660, .12, 'triangle', .05); setTimeout(function(){ tone(880, .16, 'triangle', .05); }, 120); }
  }else if(m.phase === 'park'){
    m.v *= Math.max(0, 1 - dt * 6); m.s += m.v * dt; m.park += dt; m.steer *= .9; m.thr = 0;
    if(m.park > .7) { m.phase = 'out'; m.out = 0; }
  }else if(m.phase === 'out'){
    m.out += dt / .6; m.v = 0;
    if(m.out >= 1){
      var s = d.seg; d.t = s[2] + (s[3] - s[2]) * .6; m.on = false; manUI(false); d.fade = 0; d.fadeTo = 0;   // дальше играет прежний финал поездки
    }
  }
}
function manCurv(m, s){ for(var i = 0; i < m.bends.length; i++){ var b = m.bends[i]; if(s >= b.a && s <= b.b) return b.c; } return 0; }
function manBump(m, txt){ if(m.hit > 0) return; m.hit = .8; m.shake = .4; manMsg(m, txt, 1.2); tone(120, .15, 'sawtooth', .06); vib(25); }

/* ---- отрисовка ---- */
function manGround(d, Du, fog){
  var m = d.man, L = m.L, za = L - Du, zb = L + 22 - Du; if(zb < .9 || za > 120) return;
  var a = Math.max(za, .9), f = Math.min(.9, a / 150), pu = .2 + .1 * Math.sin(game.time * 4);
  pFlat(-4.45, -1.3, .015, a, zb, 'rgba(110,255,150,' + pu + ')');
  pFlat(-4.45, -4.3, .02, a, zb, 'rgba(255,255,255,.55)'); pFlat(-1.45, -1.3, .02, a, zb, 'rgba(255,255,255,.55)');
  if(za > .9) pFlat(-4.45, -1.3, .02, za, za + .25, 'rgba(255,255,255,.55)');
  if(zb - .25 > .9) pFlat(-4.45, -1.3, .02, zb - .25, zb, 'rgba(255,255,255,.55)');
}
function manRender(d){
  var m = d.man, hh = game.clock / 60, nf = nightF(hh), win = EXT_MT[extDate(game.day).getMonth()] <= 1, wx = kpWx(game.day), sk = skyAt(hh), v = Math.abs(m.v), sp = Math.min(1, v / 13), t = m.tt;
  d.carX = 150;
  var bob = Math.sin(t * 13) * sp * 1.1 + (m.shake > 0 ? (Math.random() - .5) * 7 * m.shake : 0);
  /* повороты дороги относительно машины */
  var B = [], i, b; for(i = 0; i < m.bends.length; i++){ b = m.bends[i]; if(b.b > m.s && b.a < m.s + 150) B.push([Math.max(0, b.a - m.s), b.b - m.s, b.c]); }
  PV.bends = B; PV.psi = m.psi;
  ctx.save(); ctx.translate(0, bob);
  povStreet(d, m.s, m.v, 360, 1.15, m.lat, sk, nf, win, wx, hh, d.honk || 0, m.acc);
  /* значок цели над зданием */
  var zp = m.L + 12 - m.s;
  if(zp > 3 && zp < 130){
    var P = pp(-9.4, 7.6, zp), bobp = Math.sin(game.time * 3) * 3; ctx.globalAlpha = Math.min(1, (130 - zp) / 30);
    ctx.fillStyle = '#6cf08a'; ctx.beginPath(); ctx.moveTo(P[0], P[1] + 12 + bobp); ctx.lineTo(P[0] - 9, P[1] - 2 + bobp); ctx.lineTo(P[0] + 9, P[1] - 2 + bobp); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#0c2a14'; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
  }
  PV.bends = null; PV.psi = 0;
  povWeather(wx, m.v, nf, win, sk[1]); ctx.restore();
  povCockpit(d, m.v, nf, d.honk || 0, wx, win);
  if(nf > 0){ ctx.fillStyle = 'rgba(8,8,36,' + (nf * .18) + ')'; ctx.fillRect(0, 0, W, H); }
  var vg = ctx.createRadialGradient(W / 2, H / 2, 190, W / 2, H / 2, 430); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if(m.flash > 0){ ctx.fillStyle = 'rgba(255,70,50,' + (m.flash * .5) + ')'; ctx.fillRect(0, 0, W, H); }
  manHud(d);
  if(m.phase === 'out'){ ctx.fillStyle = 'rgba(0,0,0,' + Math.min(1, m.out) + ')'; ctx.fillRect(0, 0, W, H); }
}
function manHud(d){
  var m = d.man, L = m.L, rem = Math.max(0, Math.round(L - m.s)), pr = manClamp(m.s / L, 0, 1), name = MAN_NAME[d.mode] || '', t = game.time;
  /* плашка цели и полоса маршрута под верхней панелью */
  ctx.fillStyle = 'rgba(14,9,5,.82)'; ctx.fillRect(14, 46, W - 28, 30); ctx.fillStyle = 'rgba(200,120,56,.9)'; ctx.fillRect(14, 46, W - 28, 1.5);
  smt('ЦЕЛЬ: ' + name, 22, 56, 10, '#ffd890', 'left'); smt(m.s > L + MAN.zoneB ? 'проехали!' : rem + ' м', W - 22, 56, 10, m.s > L + MAN.zoneB ? '#ff8a6a' : '#e8dcc0', 'right');
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(22, 67, W - 44, 4);
  var zx = 22 + (W - 44) * Math.min(1, (L + MAN.zoneA) / (L + 30)); ctx.fillStyle = 'rgba(108,240,138,.55)'; ctx.fillRect(22 + (W - 44) * Math.min(1, (L + MAN.zoneA) / (L + 30)), 66, (W - 44) * 18 / (L + 30), 6);
  ctx.fillStyle = '#ffb04a'; ctx.fillRect(22, 67, (W - 44) * Math.min(1, m.s / (L + 30)), 4);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(22 + (W - 44) * Math.min(1, Math.max(0, m.s) / (L + 30)), 69, 4, 0, 7); ctx.fill();
  /* скорость */
  var kmh = Math.round(Math.abs(m.v) * 4), gear = m.v < -.2 ? 'R' : (Math.abs(m.v) < .2 ? 'P' : 'D');
  ctx.fillStyle = 'rgba(14,9,5,.7)'; ctx.fillRect(14, 82, 74, 24); smt(kmh + ' км/ч', 44, 94, 10, kmh > 52 ? '#ffb04a' : '#e8dcc0'); smt(gear, 76, 94, 11, gear === 'R' ? '#ff8a6a' : '#6cf08a');
  /* сообщение и подсказки */
  var txt = '', col = '#e8dcc0';
  if(m.msgT > 0){ txt = m.msg; col = '#ffd890'; }
  else if(m.phase === 'park'){ txt = 'Приехали!'; col = '#6cf08a'; }
  else if(m.hint0 > 0 && m.s < 12){ txt = 'ГАЗ — ехать · ◀ ▶ — руль · ТОРМОЗ — стоп'; }
  else if(m.s > m.L + MAN.zoneB + 2){ txt = 'Проехали! Включи задний ход: ТОРМОЗ (S)'; col = '#ff8a6a'; }
  else if(m.s > m.L - 40 && m.s <= m.L + MAN.zoneB){ txt = m.lat >= .5 ? 'Прижмись к краю дороги слева' : 'Остановись на зелёной разметке'; col = '#6cf08a'; }
  if(txt){ var w = txt.length * 6.4 + 22; ctx.fillStyle = 'rgba(14,9,5,.78)'; ctx.fillRect(W / 2 - w / 2, 114, w, 22); smt(txt, W / 2, 125, 10, col); }
}

/* ---- кнопки на экране и клавиатура ---- */
var MAN_UI = null;
function manStyle(){
  if(document.getElementById('mancss')) return;
  var st = document.createElement('style'); st.id = 'mancss';
  st.textContent = [
    '#mnc{position:absolute;left:0;right:0;bottom:0;height:15em;z-index:18;display:none;pointer-events:none}',
    '#mnc .mnb{position:absolute;pointer-events:auto;touch-action:none;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#fff0d0;font:bold 1em "Courier New",monospace;letter-spacing:1px;background:rgba(58,36,20,.7);border:2px solid rgba(200,120,56,.9);border-radius:1em;box-shadow:0 .2em 0 rgba(10,7,5,.8),inset 0 0 1em rgba(0,0,0,.35);user-select:none;-webkit-user-select:none;cursor:pointer;bottom:.8em}',
    '#mnc .mnb b{font-size:2.2em;line-height:1;pointer-events:none}',
    '#mnc .mnb small{font-size:.8em;letter-spacing:0;font-weight:normal;opacity:.85;margin-top:.2em;pointer-events:none}',
    '#mnc .mnb.on{background:rgba(200,120,56,.92);color:#2a1608;transform:translateY(.15em);box-shadow:none}',
    '#mnc .mnl{left:.8em;width:5.6em;height:5.6em}',
    '#mnc .mnr{left:7em}',
    '#mnc .mng{right:.8em;bottom:5.8em;width:8em;height:5.4em;background:rgba(48,92,44,.72);border-color:rgba(130,220,120,.9)}',
    '#mnc .mng.on{background:rgba(130,220,120,.95);color:#10300c}',
    '#mnc .mnk{right:.8em;width:8em;height:4.6em;background:rgba(110,40,32,.72);border-color:rgba(230,110,90,.9)}',
    '#mnc .mnk.on{background:rgba(230,110,90,.95);color:#3a0e08}',
    '#mnc .mnb:not(.mnl) b{font-size:1.5em}'
  ].join('');
  document.head.appendChild(st);
}
function manUI(show){
  manStyle();
  if(!MAN_UI){
    var el = document.createElement('div'); el.id = 'mnc';
    el.innerHTML = '<div class="mnb mnl" data-k="L"><b>◀</b></div><div class="mnb mnl mnr" data-k="R"><b>▶</b></div><div class="mnb mng" data-k="G"><b>ГАЗ</b><small>W / ↑</small></div><div class="mnb mnk" data-k="B"><b>ТОРМОЗ</b><small>назад: S / ↓</small></div>';
    $('ui').appendChild(el); MAN_UI = el;
    el.addEventListener('contextmenu', function(e){ e.preventDefault(); });
    Array.prototype.forEach.call(el.querySelectorAll('.mnb'), function(b){
      var k = b.getAttribute('data-k');
      function on(e){ e.preventDefault(); e.stopPropagation(); MAN_IN[k] = 1; b.classList.add('on'); try{ b.setPointerCapture(e.pointerId); }catch(x){} }
      function off(e){ MAN_IN[k] = 0; b.classList.remove('on'); }
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off); b.addEventListener('pointerleave', off);
    });
  }
  MAN_UI.style.display = show ? 'block' : 'none';
  if(!show){ MAN_IN.L = MAN_IN.R = MAN_IN.G = MAN_IN.B = 0; Array.prototype.forEach.call(MAN_UI.querySelectorAll('.mnb'), function(b){ b.classList.remove('on'); }); }
}
(function(){
  var map = {KeyW: 'G', ArrowUp: 'G', KeyS: 'B', ArrowDown: 'B', KeyA: 'L', ArrowLeft: 'L', KeyD: 'R', ArrowRight: 'R'};
  function act(){ return game.phase === 'drive' && DRV && DRV.man && DRV.man.on; }
  window.addEventListener('keydown', function(e){
    if(!act()) return;
    var k = map[e.code];
    if(k){ e.preventDefault(); MAN_KB[k] = 1; return; }
    if((e.code === 'Space' || e.code === 'KeyH') && !e.repeat){ e.preventDefault(); DRV.honk = .7; tone(392, .22, 'square', .05); setTimeout(function(){ tone(330, .26, 'square', .05); }, 120); }
  });
  window.addEventListener('keyup', function(e){ var k = map[e.code]; if(k) MAN_KB[k] = 0; });
  window.addEventListener('blur', function(){ MAN_KB.L = MAN_KB.R = MAN_KB.G = MAN_KB.B = 0; MAN_IN.L = MAN_IN.R = MAN_IN.G = MAN_IN.B = 0; });
  setInterval(function(){ if(MAN_UI && MAN_UI.style.display !== 'none' && !(act() && DRV.man.phase === 'drive')) manUI(false); }, 250);
})();

/* ---- подключение к существующей поездке ---- */
var _ud3 = updateDrive;
updateDrive = function(dt){
  var d = DRV;
  if(d && d.man && d.man.on){ manUpdate(d, dt); return; }
  _ud3(dt);
  d = DRV;
  if(d && !d.man && manEligible(d)){ var tin = d.inCar ? d.seg[0] : d.seg[0] + .55; if(d.t >= tin + .36) manStart(d); }
};
var _rd3 = renderDrive;
renderDrive = function(){ var d = DRV; if(d && d.man && d.man.on){ manRender(d); return; } _rd3(); };
