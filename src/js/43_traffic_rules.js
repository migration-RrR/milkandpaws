/* ===================== ТРАФИК С ИИ, ПДД И ЗЕРКАЛА (ручное вождение) =====================
   Подключается к 38_manual_drive.js:
   · mtUpdate    — живые машины: у каждой своя скорость и полоса, едут за впереди идущим (модель IDM), тормозят перед игроком,
                   стоят на красный, перестраиваются, чтобы объехать медленную машину. Появляются только за пределами видимости,
                   поэтому больше не «выпрыгивают» перед носом и не врезаются в игрока;
   · mtCollide   — столкновение игрока с машиной (штраф за ДТП, если виноват игрок);
   · mtPeds      — наезд на котёнка (тротуар / пешеходный переход);
   · manRules    — ПДД: скорость, встречная полоса, тротуар, красный свет;
   · pvMirrors   — рабочие зеркала заднего вида (салонное + два боковых): в них видна дорога и машины сзади.
   Все числа, которые можно подкрутить, собраны в MANT. */
var MANT = {
  vSame: [7.4, 10.2],   // желаемая скорость попутных машин, ед/с (×4 = км/ч)
  vOpp: [7.4, 10.2],    // то же для встречных
  lanes: [-3, 0],       // центры попутных полос
  oppX: 3,              // центр встречной полосы
  maxBehind: 3, maxAhead: 4, maxOpp: 5,
  T: 1.3, s0: 2.3, amax: 2.6, bcomf: 4.2,   // параметры IDM: интервал, минимальный зазор, разгон, комфортное торможение
  pRear: -1.6, pFront: 2.4, pW: 1.8,         // габариты машины игрока относительно камеры (s) и ширина
  limit: 10,            // лимит скорости: 10 ед/с = 40 км/ч
  fineSpeed: 8, fineOpp: 12, fineWalk: 10, fineCar: 25, fineKit: 80
};

/* ---- штрафы ---- */
function manFine(d, amt, why){
  var m = d.man, pay = Math.min(amt, Math.max(0, game.money)), rest = amt - pay;
  if(pay) extMoney(-pay, 'Штраф ПДД: ' + why);
  if(rest > 0) EXT().debt = (EXT().debt || 0) + rest;
  if(game.st) game.st.fines += amt;
  m.fines = (m.fines || 0) + amt; m.fineList.push(why); topBar();
  return amt;
}

/* ---- создание машин ---- */
function mtMake(m, dir, s, x){
  var r = Math.random(), kind = r < .07 ? 'bus' : (r < .17 ? 'van' : 'car'), big = kind !== 'car', rg = dir > 0 ? MANT.vSame : MANT.vOpp, vd = rg[0] + Math.random() * (rg[1] - rg[0]);
  if(big) vd *= .88;
  return {id: ++m.tid, dir: dir, s: s, x: x, lane: x, v: vd, vd: vd, kind: kind, big: big, len: kind === 'bus' ? 9 : (kind === 'van' ? 5.6 : 4.2), w: kind === 'bus' ? 2.5 : (kind === 'van' ? 2 : 1.8), h: kind === 'bus' ? 2.7 : (kind === 'van' ? 1.95 : .95),
    col: kind === 'bus' ? '#d8a030' : PV_CARS[Math.floor(Math.random() * PV_CARS.length)], br: false, lcool: 2 + Math.random() * 4, hornT: 0};
}
function mtFree(m, s, x, len, gap){
  for(var i = 0; i < m.traf.length; i++){ var c = m.traf[i]; if(Math.abs(c.x - x) < 2.2 && Math.abs(c.s - s) < (c.len + len) / 2 + gap) return false; }
  return Math.abs(m.lat - x) > 2.2 || Math.abs(m.s - s) > 30;
}
function mtSeed(m){
  m.traf = []; m.tid = 0; m.spawnT = .4;
  [[1, 42], [1, 78], [1, 105], [-1, 66], [-1, 108]].forEach(function(p){ var x = p[0] > 0 ? MANT.lanes[Math.floor(Math.random() * 2)] : MANT.oppX, c = mtMake(m, p[0], m.s + p[1], x); if(mtFree(m, c.s, c.x, c.len, 8)) m.traf.push(c); });
}
function mtSpawn(m){
  var cnt = {b: 0, a: 0, o: 0}, i, c, r = Math.random(), dir, s, x, cat;
  for(i = 0; i < m.traf.length; i++){ c = m.traf[i]; if(c.dir < 0){ if(c.s > m.s - 40) cnt.o++; } else if(c.s < m.s) cnt.b++; else cnt.a++; }
  if(r < .38 && cnt.b < MANT.maxBehind){ dir = 1; s = m.s - 100 - Math.random() * 25; x = MANT.lanes[Math.floor(Math.random() * 2)]; }
  else if(r < .62 && cnt.a < MANT.maxAhead){ dir = 1; s = m.s + 128 + Math.random() * 30; x = MANT.lanes[Math.floor(Math.random() * 2)]; }
  else if(cnt.o < MANT.maxOpp){ dir = -1; s = m.s + 128 + Math.random() * 60; x = MANT.oppX; }
  else return;
  c = mtMake(m, dir, s, x); if(mtFree(m, c.s, c.x, c.len, 12)) m.traf.push(c);
}

/* ---- движение ИИ ---- */
function mtLeader(d, m, c){
  /* ближайшее препятствие по ходу движения машины c: другая машина, игрок или красный свет → {gap, v} */
  var best = null, i, o, dl, gap, hw;
  function cand(g, v){ if(g < -2) return; if(!best || g < best.gap) best = {gap: g, v: v}; }
  for(i = 0; i < m.traf.length; i++){
    o = m.traf[i]; if(o === c || o.dir !== c.dir) continue;
    dl = (o.s - c.s) * c.dir; if(dl <= 0) continue;
    if(Math.abs(o.x - c.x) < (c.w + o.w) / 2 + .15) cand(dl - (c.len + o.len) / 2, o.v);
  }
  dl = (m.s + .4 - c.s) * c.dir;
  if(dl > 0 && Math.abs(m.lat - c.x) < (c.w + MANT.pW) / 2 + .2){ gap = dl - (c.len + (MANT.pFront - MANT.pRear)) / 2; cand(gap, c.dir > 0 ? m.v : -m.v); }
  if(c.dir > 0 && d.pvStops){
    for(i = 0; i < d.pvStops.length; i++){
      o = d.pvStops[i]; if(o.kind !== 'light' || !o.trig) continue;
      var st = pvLight(o, m.tt), line = o.X + 2.0, g2 = line - (c.s + c.len / 2);
      if((st === 'r' || (st === 'y' && g2 > 7)) && g2 > -1 && g2 < 70) cand(Math.max(.1, g2), 0);
    }
  }
  return best;
}
function mtUpdate(d, m, dt){
  var cars = m.traf, i, c, L, acc, sStar, dv, lim;
  m.spawnT -= dt; if(m.spawnT <= 0){ mtSpawn(m); m.spawnT = .5 + Math.random() * .9; }
  for(i = cars.length - 1; i >= 0; i--){
    c = cars[i];
    if((c.dir > 0 && (c.s - m.s > 190 || m.s - c.s > 170)) || (c.dir < 0 && (m.s - c.s > 80 || c.s - m.s > 260))){ cars.splice(i, 1); continue; }
    L = mtLeader(d, m, c);
    acc = MANT.amax * (1 - Math.pow(c.v / c.vd, 4));
    if(L){
      dv = c.v - L.v; sStar = MANT.s0 + Math.max(0, c.v * MANT.T + c.v * dv / (2 * Math.sqrt(MANT.amax * MANT.bcomf)));
      acc = MANT.amax * (1 - Math.pow(c.v / c.vd, 4) - Math.pow(sStar / Math.max(L.gap, .15), 2));
      if(L.gap < .4) c.v = Math.min(c.v, Math.max(0, L.v));
    }
    acc = Math.max(acc, -9);
    c.br = acc < -1.4 || (c.v < .4 && !!L && L.gap < 7);
    c.v = Math.max(0, c.v + acc * dt); c.s += c.dir * c.v * dt;
    /* сигналят, если игрок мешает (стоит на их полосе) */
    c.hornT -= dt;
    if(L && L.gap < 6 && c.v < 1.2 && c.hornT <= 0 && Math.abs(m.lat - c.x) < 1.9 && ((m.s - c.s) * c.dir > 0)){
      c.hornT = 4; tone(330, .16, 'square', .035); setTimeout(function(){ tone(300, .2, 'square', .035); }, 140);
      if(m.msgT <= 0) manMsg(m, c.dir > 0 ? 'Сзади сигналят — не мешай движению' : 'Встречная машина сигналит!', 1.6);
    }
    /* перестроение попутных машин: объезжаем медленную машину / игрока */
    c.lcool -= dt;
    if(c.dir > 0){
      if(c.lcool <= 0 && L && L.gap < 18 && L.gap > 3 && L.v < c.vd - 1.2 && Math.abs(c.x - c.lane) < .05){
        var tx = c.lane < -1.5 ? MANT.lanes[1] : MANT.lanes[0], ok = true, j, o;
        for(j = 0; j < cars.length && ok; j++){ o = cars[j]; if(o !== c && o.dir > 0 && Math.abs(o.x - tx) < 2 && o.s > c.s - 13 - o.len / 2 && o.s < c.s + c.len / 2 + 14 + o.len / 2) ok = false; }
        if(ok && Math.abs(m.lat - tx) < 2.4 && m.s > c.s - 13 && m.s < c.s + 16) ok = false;
        if(ok){ c.lane = tx; c.lcool = 6 + Math.random() * 4; }
      }
      if(c.x !== c.lane){ var stp = 1.9 * dt, df = c.lane - c.x; c.x += Math.abs(df) < stp ? df : stp * (df > 0 ? 1 : -1); }
    }
  }
}
function mtCollide(d, m){
  if(m.hit > 0) return;
  for(var i = 0; i < m.traf.length; i++){
    var c = m.traf[i], px = Math.abs(c.x - m.lat), ds = c.s - (m.s + (MANT.pRear + MANT.pFront) / 2);
    if(px < (c.w + MANT.pW) / 2 - .08 && Math.abs(ds) < (c.len + (MANT.pFront - MANT.pRear)) / 2 - .15){
      var atFault = !(Math.abs(m.v) < .7 && c.dir > 0 && ds < 0), push = (c.len + (MANT.pFront - MANT.pRear)) / 2;
      m.hit = 1.4; m.flash = .55; m.shake = .7;
      if(ds > 0){ m.s = c.s - push - (MANT.pRear + MANT.pFront) / 2 - .05; m.v = Math.min(m.v, 0) * .2; }
      else{ m.lat += (m.lat > c.x ? .6 : -.6); m.v *= .4; }
      c.v *= c.dir > 0 ? .35 : .2;
      m.psi += (m.lat > c.x ? 1 : -1) * .08;
      tone(90, .3, 'sawtooth', .09); vib(70);
      if(atFault){ manFine(d, MANT.fineCar, 'ДТП'); manMsg(m, '💥 ДТП! Штраф −' + MANT.fineCar + ' ◈', 2.6); m.crashes = (m.crashes || 0) + 1; }
      else manMsg(m, 'В тебя врезались! Ты не виноват', 2.2);
      break;
    }
  }
}
function mtPeds(d, m){
  if(!m.peds) return;
  for(var i = 0; i < m.peds.length; i++){
    var p = m.peds[i];
    if(m.v > .8 && p.z > .6 && p.z < 3.6 && Math.abs(p.x - m.lat) < 1.15 && !(m.kh[p.id] > m.tt)){
      m.kh[p.id] = m.tt + 14; m.flash = .8; m.shake = .8; m.v *= .35; m.hit = Math.max(m.hit, .8); m.kitHits = (m.kitHits || 0) + 1;
      manFine(d, MANT.fineKit, 'сбит котёнок');
      manMsg(m, '😿 Ты сбил котёнка! Штраф −' + MANT.fineKit + ' ◈', 3.4);
      tone(70, .4, 'sawtooth', .1); setTimeout(function(){ tone(200, .25, 'sine', .06); }, 160); vib([80, 50, 120]);
      try{ glyph(W / 2, 250, '😿', '#fff', 40); }catch(e){}
      break;
    }
  }
}

/* ---- правила дорожного движения ---- */
function manRules(d, m, dt, onWalk){
  var ft = m.fT, v = Math.abs(m.v);
  ft.speed -= dt; ft.opp -= dt; ft.walk -= dt;
  /* скорость: камера штрафует, если ехать быстрее лимита +15% дольше 1.4 с */
  if(m.v > MANT.limit * 1.15){ m.ovT += dt; if(m.ovT > 1.4 && ft.speed <= 0){ ft.speed = 14; m.ovT = 0; manFine(d, MANT.fineSpeed, 'превышение скорости'); manMsg(m, '📸 Камера! Превышение скорости. Штраф −' + MANT.fineSpeed + ' ◈', 2.6); tone(1200, .08, 'square', .05); } }
  else m.ovT = Math.max(0, m.ovT - dt * 2);
  /* встречная полоса: за двойной сплошной (x > 1.9) */
  if(m.lat > 1.9 && v > 1.5){ m.oppT += dt; if(m.oppT > .15 && !m.oppMsg){ m.oppMsg = 1; manMsg(m, '⛔ Двойная сплошная! Встречная полоса', 1.6); } if(m.oppT > 1 && ft.opp <= 0){ ft.opp = 10; manFine(d, MANT.fineOpp, 'выезд на встречную'); manMsg(m, '🚔 Выезд на встречную. Штраф −' + MANT.fineOpp + ' ◈', 2.6); tone(200, .2, 'sawtooth', .06); } }
  else{ m.oppT = 0; if(m.lat < 1.5) m.oppMsg = 0; }
  /* тротуар */
  if(onWalk && v > 1.5){ m.walkT += dt; if(m.walkT > .7 && ft.walk <= 0){ ft.walk = 10; manFine(d, MANT.fineWalk, 'езда по тротуару'); manMsg(m, '🚔 Тротуар — для котов! Штраф −' + MANT.fineWalk + ' ◈', 2.6); tone(200, .2, 'sawtooth', .06); } }
  else m.walkT = 0;
  /* красный свет */
  d.pvStops.forEach(function(sp){
    if(sp.kind !== 'light') return;
    if(!sp.trig && m.s > sp.X - 58 && m.s < sp.X + 4){ sp.trig = 1; sp.ts = m.tt + 4.4; }
    if(sp.trig && !sp.fined && m.s > sp.X + .7 && m.s < sp.X + 6 && v > 1.2 && pvLight(sp, m.tt) === 'r'){
      sp.fined = 1; manFine(d, MAN.redFine, 'красный свет'); manMsg(m, '🚦 Красный! Штраф −' + MAN.redFine + ' ◈', 2.6); tone(200, .2, 'sawtooth', .06);
    }
  });
}
/* итог поездки */
function manSummary(d, m){
  try{
    if(m.fines > 0) showEvent('🚔 Нарушения за поездку: −' + m.fines + ' ◈ (' + m.fineList.join(', ') + ')');
    else if(!m.crashes && !m.kitHits) showEvent('✅ Доехал без нарушений. Так держать!');
  }catch(e){}
}

/* =================== ЗЕРКАЛА ЗАДНЕГО ВИДА =================== */
/* вид назад: проекция строится от машины игрока. off — смещение «взгляда» вбок (у боковых зеркал), Fm — «зум» */
function pvMirror(x, y, w, h, off, Fm, fr){
  var nf = PV.nf || 0, sk = PV.sk || ['#6aa8e0', '#a8d8f4'], fog = PV.fog || '#a8d8f4', win = PV.win, Du = PV.Du || 0, lat = PV.cx, hy = y + h * .46, i, n, side;
  var cars = PV.mcars || [], dayN = 1 - nf * .6;
  ctx.fillStyle = '#0a0a0d'; rr(x - 4, y - 3, w + 8, h + 6, 9); ctx.fill();
  ctx.save(); rr(x, y, w, h, 6); ctx.clip();
  function pr(X, Y, d){ return [x + w / 2 + (X - lat - off) * Fm / d, hy + (1.15 - Y) * Fm / d]; }
  var g = ctx.createLinearGradient(0, y, 0, hy); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); ctx.fillStyle = g; ctx.fillRect(x, y, w, hy - y + 1);
  ctx.fillStyle = win ? mixCol('#3a4466', '#e6eef8', 1 - nf) : mixCol('#14281e', '#5a8a5a', 1 - nf); ctx.fillRect(x, hy, w, y + h - hy);
  var cRoad = mixCol('#14161e', win ? '#4c505e' : '#565a66', 1 - nf), cWalk = mixCol('#2a3048', win ? '#d4deec' : '#9a9aa4', 1 - nf), D0 = .9, D1 = 110;
  function flat(xa, xb, Y, da, db, col){ pPoly(col, [pr(xa, Y, da), pr(xb, Y, da), pr(xb, Y, db), pr(xa, Y, db)]); }
  flat(-9.6, -4.5, .16, D0, D1, cWalk); flat(4.5, 11.6, .16, D0, D1, cWalk); flat(-4.5, 4.5, 0, D0, D1, cRoad);
  /* дома по бокам: те же кварталы, что и впереди */
  var BL = 12, nA = Math.floor((Du - D1) / BL), nB = Math.floor(Du / BL) + 1, fl, ci, bh, dn, df, base, xw, f2, c2;
  for(n = nA; n <= nB; n++){
    dn = Du - (n * BL + BL) + 1; df = Du - n * BL + 1; if(df < D0 + .3 || dn > D1) continue; dn = Math.max(dn, D0);
    for(side = -1; side <= 1; side += 2){
      fl = 2 + Math.floor(hr(n, side < 0 ? 32 : 42) * 5); bh = fl * 2.9 + 1; ci = Math.floor(hr(n, side < 0 ? 33 : 43) * PV_WALL.length); xw = side < 0 ? -9.6 : 11.6;
      f2 = Math.min(.85, Math.pow(Math.max(dn, 1) / 150, .8)); base = pmix(mixCol('#0a0c18', PV_WALL[ci], .3 + .7 * (1 - nf)), fog, f2);
      pPoly(base, [pr(xw, 0, dn), pr(xw, bh, dn), pr(xw, bh, df), pr(xw, 0, df)]);
      for(c2 = 1; c2 < fl; c2++){ var lit = hr(n * 7 + c2 * 3, side < 0 ? 5 : 6) < (nf > .4 ? .6 : .14); pPoly(pmix(lit ? (nf > .4 ? '#ffd98a' : '#f1d9a8') : mixCol('#1a2236', '#8aa8c4', 1 - nf), fog, f2), [pr(xw, c2 * 2.9 + .55, dn + (df - dn) * .25), pr(xw, c2 * 2.9 + 2, dn + (df - dn) * .25), pr(xw, c2 * 2.9 + 2, dn + (df - dn) * .75), pr(xw, c2 * 2.9 + .55, dn + (df - dn) * .75)]); }
    }
  }
  /* разметка */
  var k0 = Math.floor((Du - D1) / 7), k1 = Math.floor(Du / 7) + 1, sA, sB, dd1, dd2;
  for(i = k0; i <= k1; i++){ sA = i * 7; sB = sA + 3; dd1 = Du - sB + 1; dd2 = Du - sA + 1; if(dd1 < D0 || dd2 > D1) continue; flat(-1.56, -1.44, 0, dd1, dd2, '#eef0f4'); }
  flat(1.35, 1.45, 0, D0, D1, '#e6c04a'); flat(1.55, 1.65, 0, D0, D1, '#e6c04a'); flat(-4.35, -4.23, 0, D0, D1, '#e8eaf0'); flat(4.23, 4.35, 0, D0, D1, '#e8eaf0');
  /* дымка у горизонта */
  var fg = ctx.createLinearGradient(0, hy - 6, 0, hy + h * .22); fg.addColorStop(0, 'rgba(160,180,200,0)'); fg.addColorStop(.35, pmix(fog, fog, 0).replace('rgb', 'rgba').replace(')', ',.55)')); fg.addColorStop(1, 'rgba(160,180,200,0)'); ctx.fillStyle = fg; ctx.fillRect(x, hy - 6, w, h * .3);
  /* машины сзади: попутные видны «лицом» (фары), встречные уже проехали — видны «спиной» */
  var list = [];
  for(i = 0; i < cars.length; i++){ var c = cars[i], dnear = Du - (c.s + c.len / 2) + 1.2; if(dnear > .9 && dnear < 95) list.push({c: c, d: dnear}); }
  list.sort(function(a, b){ return b.d - a.d; });
  list.forEach(function(e){
    var c = e.c, fz = Math.min(.85, Math.pow(e.d / 150, .8)); ctx.globalAlpha = 1 - fz * .5;
    pvCar3(pr, {x: c.x, zn: e.d, len: c.len, w: c.w, h: c.h, col: c.col, big: c.big, kind: c.kind, br: c.br}, fog, fz, nf, win, lat + off, c.dir > 0 ? 'front' : 'rear');
    ctx.globalAlpha = 1;
  });
  /* кузов своей машины по краю бокового зеркала */
  if(fr === 'L' || fr === 'R'){ ctx.fillStyle = 'rgba(14,16,20,.9)'; ctx.beginPath(); if(fr === 'L'){ ctx.moveTo(x, y + h); ctx.lineTo(x, y + h * .55); ctx.lineTo(x + w * .18, y + h); } else{ ctx.moveTo(x + w, y + h); ctx.lineTo(x + w, y + h * .55); ctx.lineTo(x + w - w * .18, y + h); } ctx.closePath(); ctx.fill(); }
  /* блик стекла и ночь */
  if(nf > 0){ ctx.fillStyle = 'rgba(8,8,36,' + (nf * .22) + ')'; ctx.fillRect(x, y, w, h); }
  var gl = ctx.createLinearGradient(x, y, x + w, y + h); gl.addColorStop(0, 'rgba(255,255,255,.2)'); gl.addColorStop(.35, 'rgba(255,255,255,0)'); gl.addColorStop(1, 'rgba(255,255,255,.06)'); ctx.fillStyle = gl; ctx.fillRect(x, y, w, h);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 1; rr(x, y, w, h, 6); ctx.stroke();
}
function pvMirrors(nf){
  pvMirror(W / 2 + 8, 84, 92, 24, 0, 66, '');       // салонное (под плашкой цели, чтобы не прятаться за верхней панелью)
  pvMirror(10, 392, 48, 26, -2.4, 52, 'L');         // левое боковое
  pvMirror(W - 58, 392, 48, 26, 2.4, 52, 'R');      // правое боковое
}
