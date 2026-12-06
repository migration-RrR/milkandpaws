/* ====== GTA 6 · VICE CITY — мини-игра в телевизоре ======
   Открытый город сверху: пешком и на машинах, трафик, полиция и розыск, задания, радио, день и ночь.
   Всё внутри одной функции openTvGame(), чтобы не пересекаться с остальным кодом игры. */
function openTvGame(){
  HM.menu = true; HM.dir = 0; au();
  var VW = 360, VH = 640, K = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  var root = document.createElement('div');
  root.style.cssText = 'position:absolute;inset:0;z-index:40;background:#05030d;touch-action:none;user-select:none;-webkit-user-select:none';
  var cv = document.createElement('canvas'); cv.width = VW * K; cv.height = VH * K;
  cv.style.cssText = 'width:100%;height:100%;display:block;touch-action:none';
  root.appendChild(cv); wr.appendChild(root);
  var g = cv.getContext('2d');
  var lc = document.createElement('canvas'); lc.width = VW * K; lc.height = VH * K; var lg = lc.getContext('2d');
  var PI = Math.PI, TAU = PI * 2;

  /* ---------- мелкие помощники ---------- */
  function rnd(a, b){ return a + Math.random() * (b - a); }
  function ri(a, b){ return Math.floor(rnd(a, b + 1)); }
  function cl(v, a, b){ return v < a ? a : v > b ? b : v; }
  function nrm(a){ while(a > PI) a -= TAU; while(a < -PI) a += TAU; return a; }
  function choose(a){ return a[Math.floor(Math.random() * a.length)]; }
  function hyp(a, b){ return Math.sqrt(a * a + b * b); }
  var seed = 20260;
  function sr(){ seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  function rp(x, y, w, h, r){ g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  /* ---------- сохранение ---------- */
  var G = game.owned.gta;
  if(!G){ G = game.owned.gta = {cash: 0, done: {}, fish: [], best: 0, played: 0}; }
  if(!G.done) G.done = {}; if(!G.fish) G.fish = [];
  if(game.owned.gtaBest){ delete game.owned.gtaBest; }

  /* ---------- мир ---------- */
  var N = 7, PITCH = 320, RW = 80, BS = 240, WS = N * PITCH + RW, INS = 34;
  var DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];
  function nodeP(i){ return i * PITCH + RW / 2; }
  var blocks = [], hotel, police, hospital, spray;
  var ROOFS = [['#ff7ab8', '#c9407f'], ['#5ee6d8', '#2a9d92'], ['#ffd27a', '#c99a2a'], ['#b48cff', '#7a52c9'], ['#7ab8ff', '#3f7ac9'], ['#ff9a7a', '#c9573a'], ['#9be87a', '#58a83a'], ['#efe9ff', '#a9a3c4']];
  var NAMES = ['КЛУБ «ПУШОК»', 'РЫБНЫЙ МОЛ', 'ТЦ «МЯУ-МОЛЛ»', 'БАНК «РЫБКА»', 'КАФЕ «МОЛОКО»', 'СПА «ПУРР»', 'КИНО «ЛАПА»', 'АЗС «ЛАПА-ОЙЛ»', 'ПИЦЦА «ТОЛСТЫЙ КОТ»', 'ТАТУ «ХВОСТ»', 'МУР-ТВ', 'СУШИ «ТУНЕЦ»', 'КАЗИНО «ВИСКАС»', 'ГАЛЕРЕЯ «УСЫ»'];
  var SPEC = {'3,3': 'park', '4,3': 'police', '2,3': 'hotel', '5,5': 'hospital', '1,4': 'spray', '1,0': 'park', '4,1': 'lot', '0,5': 'lot', '6,3': 'lot', '2,6': 'lot', '3,6': 'park'};
  (function buildCity(){
    var ni = 0;
    for(var j = 0; j < N; j++) for(var i = 0; i < N; i++){
      var b = {i: i, j: j, x: RW + i * PITCH, y: RW + j * PITCH, type: 'bld', rects: [], col: [], det: [], palms: [], lamps: [], name: '', roof: choose(ROOFS), tall: false, spawned: false};
      var sp = SPEC[i + ',' + j]; var r0 = sr(), r1 = sr();
      b.type = sp || (r0 < .1 ? 'lot' : r1 < .1 ? 'park' : 'bld');
      b.kind = sp || b.type;
      var bx = b.x, by = b.y;
      if(b.type === 'bld' || b.kind === 'police' || b.kind === 'hospital' || b.kind === 'hotel'){
        var e1 = Math.floor(sr() * 10), e2 = Math.floor(sr() * 10), e3 = Math.floor(sr() * 10), e4 = Math.floor(sr() * 10);
        b.bld = [bx + INS + e1, by + INS + e2, BS - 2 * INS - e1 - e3, BS - 2 * INS - e2 - e4];
        b.rects.push(b.bld);
        b.tall = sr() < .4;
        if(b.kind === 'police'){ b.roof = ['#5a7aff', '#2a3fa8']; b.name = 'ПОЛИЦИЯ'; }
        else if(b.kind === 'hospital'){ b.roof = ['#f4fbff', '#9ab0c4']; b.name = 'БОЛЬНИЦА'; }
        else if(b.kind === 'hotel'){ b.roof = ['#ff7ab8', '#c9407f']; b.name = 'ОТЕЛЬ «ФЛАМИНГО»'; }
        else b.name = NAMES[ni++ % NAMES.length];
        var nv = 3 + Math.floor(sr() * 4);
        for(var k = 0; k < nv; k++) b.det.push({x: b.bld[0] + 14 + sr() * (b.bld[2] - 28), y: b.bld[1] + 34 + sr() * (b.bld[3] - 50), w: 8 + sr() * 12, h: 6 + sr() * 8});
      } else if(b.type === 'park'){
        b.pond = {x: bx + 120, y: by + 120, r: 34}; b.col.push({x: bx + 120, y: by + 120, r: 33});
        for(var k = 0; k < 11; k++){ var tx = bx + 30 + sr() * 180, ty = by + 30 + sr() * 180; if(hyp(tx - bx - 120, ty - by - 120) < 52) continue; b.palms.push({x: tx, y: ty}); b.col.push({x: tx, y: ty, r: 4}); }
      } else if(b.type === 'lot'){ b.slots = []; for(var k = 0; k < 4; k++){ b.slots.push([bx + 52 + k * 40, by + 56], [bx + 52 + k * 40, by + 184]); } }
      if(b.kind === 'spray'){ b.type = 'spray'; b.rects.push([bx + INS, by + INS, BS - 2 * INS, 54]); b.zone = [bx + 50, by + 118, 140, 86]; b.name = 'PAY\'N\'SPRAY'; }
      /* пальмы и фонари по тротуару */
      if(b.type !== 'park'){
        var offs = [45, 105, 195];
        for(var s2 = 0; s2 < 4; s2++) for(var q = 0; q < 3; q++){
          if(b.kind === 'hotel' && s2 === 2) continue;
          if(sr() < .45) continue;
          var o = offs[q], px, py;
          if(s2 === 0){ px = bx + o; py = by + 11; } else if(s2 === 1){ px = bx + BS - 11; py = by + o; } else if(s2 === 2){ px = bx + o; py = by + BS - 11; } else { px = bx + 11; py = by + o; }
          b.palms.push({x: px, y: py}); b.col.push({x: px, y: py, r: 4});
        }
      }
      [[10, 10], [BS - 10, 10], [10, BS - 10], [BS - 10, BS - 10]].forEach(function(c4){ b.lamps.push({x: bx + c4[0], y: by + c4[1]}); b.col.push({x: bx + c4[0], y: by + c4[1], r: 3}); });
      blocks.push(b);
      if(b.kind === 'hotel') hotel = b; if(b.kind === 'police') police = b; if(b.kind === 'hospital') hospital = b; if(b.kind === 'spray') spray = b;
    }
  })();
  function blockAt(x, y){
    var i = Math.floor((x - RW) / PITCH), j = Math.floor((y - RW) / PITCH);
    if(i < 0 || j < 0 || i >= N || j >= N) return null;
    if(x - RW - i * PITCH > BS || y - RW - j * PITCH > BS) return null;
    return blocks[j * N + i];
  }
  /* точки интереса: середины сторон кварталов (тротуар) */
  var POI = [];
  blocks.forEach(function(b){
    POI.push({x: b.x + 150, y: b.y + 17, b: b, side: 0}, {x: b.x + BS - 17, y: b.y + 130, b: b, side: 1}, {x: b.x + 150, y: b.y + BS - 17, b: b, side: 2}, {x: b.x + 17, y: b.y + 130, b: b, side: 3});
  });
  function poiNear(x, y, dmin, dmax, ex){
    var l = POI.filter(function(p){ var d = hyp(p.x - x, p.y - y); return d >= dmin && d <= dmax && (!ex || hyp(p.x - ex.x, p.y - ex.y) > 200); });
    if(!l.length) l = POI; return choose(l);
  }

  /* ---------- столкновения со статикой ---------- */
  var SH = {nx: 0, ny: 0, d: 0};
  function circRect(x, y, r, rx, ry, rw, rh){
    var qx = cl(x, rx, rx + rw), qy = cl(y, ry, ry + rh), dx = x - qx, dy = y - qy, d2 = dx * dx + dy * dy;
    if(d2 >= r * r) return false;
    if(d2 > 1e-6){ var d = Math.sqrt(d2); SH.nx = dx / d; SH.ny = dy / d; SH.d = r - d; return true; }
    var l = x - rx, rr = rx + rw - x, t = y - ry, bt = ry + rh - y, m = Math.min(l, rr, t, bt);
    if(m === l){ SH.nx = -1; SH.ny = 0; } else if(m === rr){ SH.nx = 1; SH.ny = 0; } else if(m === t){ SH.nx = 0; SH.ny = -1; } else { SH.nx = 0; SH.ny = 1; }
    SH.d = m + r; return true;
  }
  function staticHit(x, y, r){
    var bd = 0, bnx = 0, bny = 0;
    if(x < r){ bd = r - x; bnx = 1; }
    if(WS - x < r && r - (WS - x) > bd){ bd = r - (WS - x); bnx = -1; bny = 0; }
    if(y < r && r - y > bd){ bd = r - y; bnx = 0; bny = 1; }
    if(WS - y < r && r - (WS - y) > bd){ bd = r - (WS - y); bnx = 0; bny = -1; }
    var i0 = Math.max(0, Math.floor((x - r - RW) / PITCH)), i1 = Math.min(N - 1, Math.floor((x + r - RW) / PITCH));
    var j0 = Math.max(0, Math.floor((y - r - RW) / PITCH)), j1 = Math.min(N - 1, Math.floor((y + r - RW) / PITCH));
    for(var j = j0; j <= j1; j++) for(var i = i0; i <= i1; i++){
      var b = blocks[j * N + i], k;
      for(k = 0; k < b.rects.length; k++){ var q = b.rects[k]; if(circRect(x, y, r, q[0], q[1], q[2], q[3]) && SH.d > bd){ bd = SH.d; bnx = SH.nx; bny = SH.ny; } }
      for(k = 0; k < b.col.length; k++){
        var o = b.col[k], dx = x - o.x, dy = y - o.y, rr = r + o.r, d2 = dx * dx + dy * dy;
        if(d2 < rr * rr){ var d = Math.sqrt(d2) || .01, pen = rr - d; if(pen > bd){ bd = pen; bnx = dx / d; bny = dy / d; } }
      }
    }
    if(bd > 0){ SH.d = bd; SH.nx = bnx; SH.ny = bny; return true; }
    return false;
  }
  function inSolid(x, y){ var b = blockAt(x, y); if(!b) return false; for(var k = 0; k < b.rects.length; k++){ var q = b.rects[k]; if(x > q[0] && x < q[0] + q[2] && y > q[1] && y < q[1] + q[3]) return true; } return false; }
  function los(x0, y0, x1, y1){
    var d = hyp(x1 - x0, y1 - y0), n = Math.ceil(d / 22);
    for(var k = 1; k < n; k++){ var t = k / n; if(inSolid(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)) return false; }
    return true;
  }

  /* ---------- миникарта (рисуется один раз) ---------- */
  var MMS = .1, mm = document.createElement('canvas'); mm.width = mm.height = Math.ceil(WS * MMS);
  (function(){
    var m = mm.getContext('2d'); m.fillStyle = '#3a3558'; m.fillRect(0, 0, mm.width, mm.height);
    blocks.forEach(function(b){
      m.fillStyle = b.type === 'park' ? '#2f7a4a' : b.type === 'lot' ? '#4a4668' : '#6a6490'; m.fillRect(b.x * MMS, b.y * MMS, BS * MMS, BS * MMS);
      if(b.bld){ m.fillStyle = b.kind === 'police' ? '#5a7aff' : b.kind === 'hospital' ? '#ffffff' : b.kind === 'hotel' ? '#ff7ab8' : '#8a84b4'; m.fillRect(b.bld[0] * MMS, b.bld[1] * MMS, b.bld[2] * MMS, b.bld[3] * MMS); }
      if(b.type === 'spray'){ m.fillStyle = '#ffd23f'; m.fillRect(b.zone[0] * MMS, b.zone[1] * MMS, b.zone[2] * MMS, b.zone[3] * MMS); }
    });
  })();

  /* ---------- состояние ---------- */
  var P = {x: 0, y: 0, a: -PI / 2, hp: 100, car: null, punchT: 0, walkT: 0, vx: 0, vy: 0, dmgT: 0, doorT: 0};
  var cars = [], peds = [], loot = [], parts = [], marks = [], ftx = [];
  var heat = 0, stars = 0, copCool = 0, crimeCd = 0, bust = 0, copSpawnT = 2;
  var mode = 'play', modeT = 0, shake = 0, tod = 300 * .12, sessT = 0, earned = 0, sndCd = 0;
  var toasts = [], subs = [], banner = null;
  var MS = null, missionCd = 3;
  var radio = 0, radT = 0, radStep = 0, paused = false, intro = 4;
  var cam = {x: 0, y: 0, z: 1.5};
  var ctlSteer = 0, sprayCd = 0, healCd = 0, fishN = 0;
  var FUR = ['#e8923a', '#c9c3d6', '#3a3550', '#f4e6c8', '#8a5a3a', '#ffb0c8', '#9a9ab0'];
  var SHIRT = ['#4ac8ff', '#ffd23f', '#7cf0a0', '#b48cff', '#ff8a4a', '#f4f0ff', '#ff4fa8', '#38d6c0', '#e84a4a'];
  var CCOL = ['#ff4fa8', '#4ac8ff', '#ffd23f', '#7cf0a0', '#b48cff', '#ff8a4a', '#f4f0ff', '#3a3a52', '#e84a4a', '#38d6c0'];

  function toast(t, sec, col){ toasts.push({t: t, l: sec || 2.2, m: sec || 2.2, c: col || '#fff'}); if(toasts.length > 4) toasts.shift(); }
  function say(who, t){ subs.push({w: who, t: t, l: 3.6 + t.length * .035}); }
  function addF(x, y, s, col){ ftx.push({x: x, y: y, s: s, c: col || '#7cf0a0', l: 1.1}); }
  function puff(x, y, n, col, spd, life, r, up){
    for(var i = 0; i < n; i++){ var a = rnd(0, TAU), s = rnd(.2, 1) * spd; parts.push({x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (up || 0), l: life * rnd(.6, 1), m: life, r: r * rnd(.6, 1.2), c: col}); }
    if(parts.length > 260) parts.splice(0, parts.length - 260);
  }

  /* ---------- машины ---------- */
  var CT = {
    sedan: {L: 40, W: 22, max: 250, acc: 230, brk: 430, grip: 8, turn: 2.6, hp: 100, m: 1},
    sport: {L: 42, W: 21, max: 340, acc: 330, brk: 480, grip: 9, turn: 2.8, hp: 90, m: .9},
    van:   {L: 50, W: 25, max: 210, acc: 150, brk: 330, grip: 7, turn: 2.1, hp: 150, m: 1.7},
    taxi:  {L: 40, W: 22, max: 260, acc: 250, brk: 440, grip: 8, turn: 2.6, hp: 100, m: 1},
    cop:   {L: 42, W: 22, max: 335, acc: 310, brk: 470, grip: 9, turn: 2.7, hp: 120, m: 1.2}
  };
  function mkCar(typ, x, y, a, md, col){
    var T = CT[typ];
    var c = {typ: typ, T: T, x: x, y: y, a: a, vx: 0, vy: 0, w: 0, hp: T.hp, md: md, col: col || (typ === 'taxi' ? '#ffd23f' : typ === 'cop' ? '#f4f4ff' : choose(CCOL)), drv: md === 'ai' || md === 'cop' || md === 'flee',
      sp: 0, lat: 0, seg: null, nd: -1, cruise: rnd(105, 150), stuck: 0, rev: 0, blk: false, burn: 0, fire: false, dead: false, brkL: false, dcol: choose(FUR), age: 0, hitCd: 0, direct: false};
    cars.push(c); return c;
  }
  function physCar(c, thr, stt, hb, dt){
    var T = c.T, ca = Math.cos(c.a), sa = Math.sin(c.a);
    var sf = c.vx * ca + c.vy * sa, sl = -c.vx * sa + c.vy * ca;
    if(c.hp <= 0){ thr = 0; stt = 0; hb = false; }
    var f = 0;
    if(thr > 0) f = T.acc * thr * Math.max(0, 1 - sf / T.max);
    else if(thr < 0){ if(sf > 10) f = T.brk * thr; else f = T.acc * .6 * thr * Math.max(0, 1 + sf / (T.max * .4)); }
    var idle = !c.drv || c.md === 'park' || c.md === 'wreck';
    f -= sf * (idle ? 2.4 : .3);
    sf += f * dt;
    if(hb){ var db = 260 * dt; sf = Math.abs(sf) <= db ? 0 : sf - (sf > 0 ? 1 : -1) * db; }
    var gr = (hb ? 1.1 : T.grip) * (idle ? 1.5 : 1); sl -= sl * Math.min(1, gr * dt);
    c.vx = ca * sf - sa * sl; c.vy = sa * sf + ca * sl;
    var av = stt * T.turn * Math.min(1, Math.abs(sf) / 70) / (1 + Math.abs(sf) / T.max * .9) * (hb ? 1.6 : 1); if(sf < 0) av = -av;
    c.a += (av + c.w) * dt; c.w -= c.w * Math.min(1, 5 * dt); c.w = cl(c.w, -4, 4);
    c.x += c.vx * dt; c.y += c.vy * dt; c.sp = sf; c.lat = sl; c.brkL = thr < -.05 && sf > 5;
    if(Math.abs(sl) > 85 && c.drv && c.hp > 0 && Math.random() < .5){ marks.push({x: c.x - ca * 10 - sa * 8, y: c.y - sa * 10 + ca * 8, a: c.a, l: 9}, {x: c.x - ca * 10 + sa * 8, y: c.y - sa * 10 - ca * 8, a: c.a, l: 9}); if(marks.length > 150) marks.splice(0, 2); }
  }
  var CX = 0, CY = 0, CR = 0;
  function cc(c, k){ var T = c.T, r = T.W / 2 + 1, d = T.L / 2 - r, o = (k - 1) * d; CX = c.x + Math.cos(c.a) * o; CY = c.y + Math.sin(c.a) * o; CR = r; }
  function dmgCar(c, d){
    if(d <= 0 || c.hp <= 0) return;
    c.hp -= d; if(c === P.car){ shake = Math.max(shake, Math.min(.5, d * .03)); }
    if(c.hp <= 0) ignite(c);
  }
  function ignite(c){
    if(c.fire) return; c.fire = true; c.burn = 2.6; c.hp = Math.min(c.hp, 0);
    if(c === P.car){ exitCar(true); toast('Машина горит! Беги!', 2.5, '#ff9a4a'); }
    if(c.drv && c.md !== 'mine'){ spawnDriver(c); }
    c.drv = false; c.md = 'wreck';
    if(MS && MS.car === c && MS.type === 'steal') failMission('Машина уничтожена');
  }
  function boom(x, y, src){
    puff(x, y, 16, '#ffb43a', 150, .7, 16, 20); puff(x, y, 12, '#ff5a2a', 110, .8, 14, 10); puff(x, y, 14, '#3a3448', 90, 1.6, 15, 40);
    shake = Math.max(shake, .7); if(Math.hypot(x - P.x, y - P.y) < 500){ tone(70, .6, 'sawtooth', .12); tone(110, .4, 'sine', .1); }
    cars.forEach(function(o){ if(o === src) return; var d = hyp(o.x - x, o.y - y); if(d < 95){ var k = 1 - d / 95; o.vx += (o.x - x) / (d || 1) * 230 * k; o.vy += (o.y - y) / (d || 1) * 230 * k; o.w += rnd(-2, 2) * k; dmgCar(o, 80 * k); if(o === P.car) dmgCar(o, 0); } });
    peds.forEach(function(p){ var d = hyp(p.x - x, p.y - y); if(d < 90 && p.state !== 'ko'){ hurtPed(p, 90, (p.x - x) / (d || 1) * 200, (p.y - y) / (d || 1) * 200, src && src.md === 'wreck' && src.byP); } });
    if(!P.car){ var d = hyp(P.x - x, P.y - y); if(d < 85) hurtP(55 * (1 - d / 85), P.x - x, P.y - y); }
  }
  function hitFx(x, y, s){ puff(x, y, 4, '#ffe38a', 90, .25, 1.6, 0); if(sndCd <= 0 && hyp(x - cam.x, y - cam.y) < 420){ sndCd = .09; tone(90 + Math.min(120, s * .3), .12, 'triangle', .07 * Math.min(1.5, s / 180)); } }
  function spawnDriver(c){
    var p = mkPed(c.x - Math.sin(c.a) * 20, c.y + Math.cos(c.a) * 20, {state: 'flee'}); p.t = 4; p.fur = c.dcol; panic(p.x, p.y, 100); return p;
  }

  /* ---------- пешеходы ---------- */
  function ringPt(b, k){ var a = 11, c = BS - 11; return k === 0 ? [b.x + a, b.y + a] : k === 1 ? [b.x + c, b.y + a] : k === 2 ? [b.x + c, b.y + c] : [b.x + a, b.y + c]; }
  function mkPed(x, y, o){
    var p = {x: x, y: y, a: rnd(0, TAU), spd: rnd(34, 52), fur: choose(FUR), shirt: choose(SHIRT), state: 'walk', hp: 40, t: 0, vx: 0, vy: 0, walkT: rnd(0, 6), cop: false, b: null, k: 0, cw: true, tx: x, ty: y, hitCd: 0, cash: ri(6, 26)};
    if(o) for(var k in o) p[k] = o[k];
    peds.push(p); return p;
  }
  function pedRing(p){
    var bi = cl(Math.round((p.x - RW - BS / 2) / PITCH), 0, N - 1), bj = cl(Math.round((p.y - RW - BS / 2) / PITCH), 0, N - 1);
    p.b = blocks[bj * N + bi]; var best = 0, bd = 1e9;
    for(var k = 0; k < 4; k++){ var q = ringPt(p.b, k), d = hyp(q[0] - p.x, q[1] - p.y); if(d < bd){ bd = d; best = k; } }
    p.k = best; p.cw = Math.random() < .5; var q2 = ringPt(p.b, best); p.tx = q2[0]; p.ty = q2[1];
  }
  var XMAP = {'1,0': {1: 0, 2: 3}, '-1,0': {0: 1, 3: 2}, '0,1': {2: 1, 3: 0}, '0,-1': {0: 3, 1: 2}};
  function pedNext(p){
    var kp = p.cw ? (p.k + 3) % 4 : (p.k + 1) % 4, a = ringPt(p.b, kp), c = ringPt(p.b, p.k);
    var hx = c[0] > a[0] ? 1 : c[0] < a[0] ? -1 : 0, hy = c[1] > a[1] ? 1 : c[1] < a[1] ? -1 : 0;
    if(!p.landed && Math.random() < .3){
      var m = XMAP[hx + ',' + hy]; var nb = m && m[p.k] !== undefined ? [p.b.i + hx, p.b.j + hy] : null;
      if(nb && nb[0] >= 0 && nb[1] >= 0 && nb[0] < N && nb[1] < N){ p.b = blocks[nb[1] * N + nb[0]]; p.k = m[p.k]; p.landed = true; var q = ringPt(p.b, p.k); p.tx = q[0]; p.ty = q[1]; return; }
    }
    p.landed = false;
    p.k = p.cw ? (p.k + 1) % 4 : (p.k + 3) % 4; var q2 = ringPt(p.b, p.k); p.tx = q2[0]; p.ty = q2[1];
  }
  function spawnPedNear(minD, maxD){
    minD = minD || 330; maxD = maxD || 620;
    var a = rnd(0, TAU), d = rnd(minD, maxD), x = cl(P.x + Math.cos(a) * d, 40, WS - 40), y = cl(P.y + Math.sin(a) * d, 40, WS - 40);
    var p = mkPed(x, y, {}); pedRing(p); p.x = p.tx; p.y = p.ty; pedNext(p);
    if(hyp(p.x - P.x, p.y - P.y) < minD * .9){ peds.pop(); }
  }
  function panic(x, y, r){ peds.forEach(function(p){ if(p.cop || p.state === 'ko' || p.state === 'wait') return; if(hyp(p.x - x, p.y - y) < r){ p.state = 'flee'; p.t = rnd(2.5, 4.5); p.fx = x; p.fy = y; } }); }
  function hurtPed(p, dmg, kx, ky, byP){
    if(p.state === 'ko') { p.vx += kx; p.vy += ky; return; }
    p.hp -= dmg; p.vx += kx; p.vy += ky; p.hitCd = .8;
    if(p.hp <= 0){
      p.state = 'ko'; p.t = 7; if(!p.cop || true){ loot.push({x: p.x + rnd(-6, 6), y: p.y + rnd(-6, 6), v: p.cop ? ri(30, 60) : p.cash, l: 30}); }
      if(byP) crime(p.cop ? 12 : 3);
      if(MS && MS.ped === p) failMission('Пассажир в нокауте');
    } else if(!p.cop){ p.state = 'flee'; p.t = 4; p.fx = p.x - kx; p.fy = p.y - ky; if(byP) crime(2); }
    else if(byP) crime(6);
    panic(p.x, p.y, 120);
  }
  function hurtP(d, kx, ky){
    if(mode !== 'play') return; P.hp -= d; P.dmgT = 0; shake = Math.max(shake, .25); P.vx += kx * .5; P.vy += ky * .5;
    tone(180, .12, 'triangle', .08); puff(P.x, P.y, 5, '#ffe38a', 70, .3, 2, 0);
    if(P.hp <= 0) setMode('dead');
  }

  /* ---------- ИИ трафика ---------- */
  function pickDir(c, s, chase){
    var ni = s.fi + DX[s.d], nj = s.fj + DY[s.d], opts = [];
    [[s.d, 5], [(s.d + 1) % 4, 2], [(s.d + 3) % 4, 2]].forEach(function(o){
      var ei = ni + DX[o[0]], ej = nj + DY[o[0]]; if(ei < 0 || ej < 0 || ei > N || ej > N) return;
      var sc = o[1] + Math.random();
      if(chase){ var d2 = hyp(nodeP(ei) - P.x, nodeP(ej) - P.y); sc = chase === 1 ? -d2 + Math.random() * 40 : d2 + Math.random() * 40; }
      opts.push([o[0], sc]);
    });
    opts.sort(function(a, b){ return b[1] - a[1]; }); return opts[0][0];
  }
  function snapSeg(c){
    var ri2 = cl(Math.round((c.x - RW / 2) / PITCH), 0, N), rj = cl(Math.round((c.y - RW / 2) / PITCH), 0, N);
    var hx = Math.cos(c.a), hy = Math.sin(c.a), d;
    if(Math.abs(c.x - nodeP(ri2)) < Math.abs(c.y - nodeP(rj))){
      d = hy >= 0 ? 1 : 3; var fj = d === 1 ? Math.floor((c.y - RW / 2) / PITCH) : Math.ceil((c.y - RW / 2) / PITCH);
      c.seg = {fi: ri2, fj: d === 1 ? cl(fj, 0, N - 1) : cl(fj, 1, N), d: d};
    } else {
      d = hx >= 0 ? 0 : 2; var fi = d === 0 ? Math.floor((c.x - RW / 2) / PITCH) : Math.ceil((c.x - RW / 2) / PITCH);
      c.seg = {fi: d === 0 ? cl(fi, 0, N - 1) : cl(fi, 1, N), fj: rj, d: d};
    }
    c.nd = -1;
  }
  /* возвращает [газ, руль] */
  var AIO = [0, 0];
  function aiCtl(c, dt, chase, ignoreCars){
    var s = c.seg, d = s.d, ux = DX[d], uy = DY[d], rx = -uy, ry = ux;
    var ax = nodeP(s.fi) + rx * 20, ay = nodeP(s.fj) + ry * 20, prog = (c.x - ax) * ux + (c.y - ay) * uy, sp = c.sp;
    if(c.nd < 0 && prog > PITCH - 140) c.nd = pickDir(c, s, chase);
    if(c.nd >= 0){
      var sw = c.nd === d ? 0 : (c.nd === (d + 1) % 4 ? 38 : -6);
      if(prog >= PITCH - sw){
        var ni = s.fi + ux, nj = s.fj + uy; c.seg = s = {fi: ni, fj: nj, d: c.nd}; c.nd = -1; d = s.d; ux = DX[d]; uy = DY[d]; rx = -uy; ry = ux;
        ax = nodeP(s.fi) + rx * 20; ay = nodeP(s.fj) + ry * 20; prog = (c.x - ax) * ux + (c.y - ay) * uy;
      }
    }
    var look = 55 + Math.abs(sp) * .25, tx = ax + ux * (prog + look), ty = ay + uy * (prog + look);
    var df = nrm(Math.atan2(ty - c.y, tx - c.x) - c.a), stt = cl(df * 2.4, -1, 1);
    var cr = c.cruise * (chase === 1 ? 1.5 : chase === 2 ? 1.35 : 1);
    var tgt = cr * (1 - Math.min(.6, Math.abs(df) * .7));
    if(c.nd >= 0 && c.nd !== d && prog > PITCH - 90) tgt = Math.min(tgt, 85);
    c.blk = false;
    if(!ignoreCars){
      var fx = Math.cos(c.a), fy = Math.sin(c.a), nf = 999;
      for(var i = 0; i < cars.length; i++){
        var o = cars[i]; if(o === c) continue; var dx = o.x - c.x, dy = o.y - c.y; if(dx > 120 || dx < -120 || dy > 120 || dy < -120) continue;
        var f = dx * fx + dy * fy, l = -dx * fy + dy * fx;
        if(f > 0 && f < 85 && Math.abs(l) < (c.T.W + o.T.W) / 2 + 5 && f < nf){ nf = f - o.T.L / 2; }
      }
      var chk = function(ox, oy, rad){ var dx = ox - c.x, dy = oy - c.y; var f = dx * fx + dy * fy, l = -dx * fy + dy * fx; if(f > 0 && f < 70 && Math.abs(l) < rad && f < nf) nf = f - 6; };
      if(!P.car && mode === 'play') chk(P.x, P.y, 15);
      for(var k = 0; k < peds.length; k++){ var p = peds[k]; if(Math.abs(p.x - c.x) < 90 && Math.abs(p.y - c.y) < 90 && p.state !== 'ko') chk(p.x, p.y, 15); }
      if(nf < 999){ c.blk = true; if(nf < 26) tgt = 0; else tgt = Math.min(tgt, (nf - 24) * 2.4); }
    }
    var thr = cl((tgt - sp) / 35, -1, 1); if(sp < 12 && thr < 0) thr = 0;
    if(Math.abs(sp) < 10 && !c.blk && tgt > 30) c.stuck += dt; else c.stuck = 0;
    if(c.stuck > 2.5 && c.rev <= 0){ c.rev = 1.1; c.stuck = 0; }
    if(c.rev > 0){ c.rev -= dt; thr = -1; stt = -stt; if(c.rev <= 0) snapSeg(c); }
    AIO[0] = thr; AIO[1] = stt;
  }
  function spawnTraffic(forceTyp, md, minD, maxD){
    for(var tries = 0; tries < 12; tries++){
      var fi = ri(0, N), fj = ri(0, N), d = ri(0, 3), ni = fi + DX[d], nj = fj + DY[d];
      if(ni < 0 || nj < 0 || ni > N || nj > N) continue;
      var ux = DX[d], uy = DY[d], s = rnd(10, PITCH - 130), x = nodeP(fi) + ux * s - uy * 20, y = nodeP(fj) + uy * s + ux * 20;
      var dd = hyp(x - P.x, y - P.y); if(dd < (minD || 430) || dd > (maxD || 720)) continue;
      var ok = true; for(var k = 0; k < cars.length; k++) if(hyp(cars[k].x - x, cars[k].y - y) < 60){ ok = false; break; } if(!ok) continue;
      var typ = forceTyp || (Math.random() < .07 ? 'cop' : Math.random() < .12 ? 'van' : Math.random() < .14 ? 'taxi' : Math.random() < .2 ? 'sport' : 'sedan');
      var c = mkCar(typ, x, y, Math.atan2(uy, ux), md || 'ai'); c.seg = {fi: fi, fj: fj, d: d}; if(typ === 'cop' && (md || 'ai') === 'ai') c.civCop = true; c.vx = ux * 90; c.vy = uy * 90; return c;
    }
    return null;
  }
  function spawnParkedLot(b){
    b.slots.forEach(function(s){ if(Math.random() < .55 && hyp(s[0] - P.x, s[1] - P.y) > 220){ var c = mkCar(choose(['sedan', 'sedan', 'sport', 'van']), s[0], s[1], s[1] < b.y + 120 ? PI / 2 : -PI / 2, 'park'); c.lot = b; } });
  }

  /* ---------- вход / выход из машины ---------- */
  function enterCar(c){
    if(c.hp <= 0 || c.md === 'wreck') return;
    var was = c.md;
    if(c.drv && was !== 'park'){ spawnDriver(c); crime(was === 'cop' ? 12 : 4); }
    else if(was === 'park' && !(MS && MS.car === c)) crime(1);
    c.md = 'mine'; c.drv = true; c.nd = -1; P.car = c; P.x = c.x; P.y = c.y; tone(330, .06, 'triangle', .05); setTimeout(function(){ tone(220, .08, 'triangle', .05); }, 70);
    ctlSteer = 0; if(c.lot){ c.lot = null; }
    if(MS && MS.car === c && MS.stage === 0) missionAdvance();
    if(MS && MS.type === 'taxi' && MS.stage === 1 && !MS.ped){ }
  }
  function exitCar(force){
    var c = P.car; if(!c) return;
    var ca = Math.cos(c.a), sa = Math.sin(c.a), off = c.T.W / 2 + 11, spots = [[sa, -ca], [-sa, ca], [-ca, -sa], [ca, sa]], ok = false;
    for(var i = 0; i < spots.length; i++){ var x = c.x + spots[i][0] * off, y = c.y + spots[i][1] * off; if(!staticHit(x, y, 7)){ P.x = x; P.y = y; ok = true; break; } }
    if(!ok){ P.x = c.x; P.y = c.y; }
    P.a = c.a - PI / 2; P.car = null; c.md = 'park'; c.drv = false; P.vx = P.vy = 0;
    if(MS && MS.car === c && MS.stage === 1 && !force) MS.off = 0;
  }

  /* ---------- столкновения ---------- */
  function carStatic(c){
    for(var k = 0; k < 3; k++){
      cc(c, k);
      if(staticHit(CX, CY, CR)){
        var nx = SH.nx, ny = SH.ny, pen = SH.d; c.x += nx * pen; c.y += ny * pen;
        var vn = c.vx * nx + c.vy * ny;
        if(vn < 0){
          c.vx -= 1.3 * vn * nx; c.vy -= 1.3 * vn * ny;
          var ox = CX - c.x, oy = CY - c.y; c.w = cl(c.w + (ox * ny - oy * nx) * (-vn) * .0012, -4, 4);
          if(-vn > 70){ dmgCar(c, (-vn - 70) * .11 / c.T.m); hitFx(CX - nx * CR, CY - ny * CR, -vn); if(c === P.car && -vn > 150) crime(.3); }
        }
      }
    }
  }
  function carCar(a, b){
    var R = (a.T.L + b.T.L) / 2 + 2, ddx = b.x - a.x, ddy = b.y - a.y; if(ddx > R || ddx < -R || ddy > R || ddy < -R || ddx * ddx + ddy * ddy > R * R) return;
    var done = false;
    for(var ka = 0; ka < 3 && !done; ka++){
      cc(a, ka); var ax = CX, ay = CY, ar = CR;
      for(var kb = 0; kb < 3; kb++){
        cc(b, kb); var dx = CX - ax, dy = CY - ay, rr = ar + CR, d2 = dx * dx + dy * dy;
        if(d2 >= rr * rr) continue;
        var d = Math.sqrt(d2) || .01, nx = dx / d, ny = dy / d, pen = rr - d, ma = a.T.m, mb = b.T.m;
        a.x -= nx * pen * mb / (ma + mb); a.y -= ny * pen * mb / (ma + mb); b.x += nx * pen * ma / (ma + mb); b.y += ny * pen * ma / (ma + mb);
        var rv = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if(rv > 0){
          var j = 1.35 * rv / (1 / ma + 1 / mb);
          a.vx -= j * nx / ma; a.vy -= j * ny / ma; b.vx += j * nx / mb; b.vy += j * ny / mb;
          var ox = ax - a.x, oy = ay - a.y; a.w = cl(a.w + (ox * ny - oy * nx) * j * .0006 / ma, -4, 4);
          ox = CX - b.x; oy = CY - b.y; b.w = cl(b.w - (ox * ny - oy * nx) * j * .0006 / mb, -4, 4);
          if(j > 45){ var dm = (j - 45) * .09; dmgCar(a, dm * mb / (ma + mb) * 1.4); dmgCar(b, dm * ma / (ma + mb) * 1.4); hitFx(ax + nx * ar, ay + ny * ar, j); }
          var pc = a === P.car ? b : b === P.car ? a : null;
          if(pc && j > 60 && crimeCd <= 0){ crimeCd = 1.2; if(pc.md === 'cop' || pc.civCop) crime(5); else if(pc.md !== 'wreck') crime(1.5); }
          if(pc && (pc.md === 'ai' || pc.md === 'cop') && j > 70 && pc.md === 'ai' && Math.random() < .5) honk(pc);
        }
        done = true; break;
      }
    }
  }
  function honk(c){ if(hyp(c.x - cam.x, c.y - cam.y) < 380 && sndCd <= 0){ sndCd = .25; tone(310, .22, 'square', .05); } }
  function carPeds(c){
    if(Math.abs(c.sp) < 38 && hyp(c.vx, c.vy) < 38) return;
    var spd = hyp(c.vx, c.vy), R = c.T.L / 2 + 8;
    for(var i = 0; i < peds.length; i++){
      var p = peds[i]; var dx = p.x - c.x, dy = p.y - c.y; if(dx > R || dx < -R || dy > R || dy < -R) continue;
      var ca = Math.cos(c.a), sa = Math.sin(c.a), f = dx * ca + dy * sa, l = -dx * sa + dy * ca;
      if(Math.abs(f) < c.T.L / 2 + 3 && Math.abs(l) < c.T.W / 2 + 4 && p.hitCd <= 0 && p.state !== 'wait'){
        var byP = c === P.car; if(p.state === 'ko' && spd < 60) continue;
        hurtPed(p, spd * .28, c.vx * .45, c.vy * .45, byP); p.hitCd = .7;
        if(!p.cop && byP && p.hp <= 0) crime(4);
        c.vx *= .985; c.vy *= .985; if(hyp(p.x - cam.x, p.y - cam.y) < 350) tone(240, .1, 'triangle', .07);
        puff(p.x, p.y, 3, '#fff', 60, .35, 2, 0);
      }
    }
    if(!P.car && mode === 'play' && c !== P.car){
      var dx2 = P.x - c.x, dy2 = P.y - c.y; if(Math.abs(dx2) < R && Math.abs(dy2) < R){
        var ca2 = Math.cos(c.a), sa2 = Math.sin(c.a), f2 = dx2 * ca2 + dy2 * sa2, l2 = -dx2 * sa2 + dy2 * ca2;
        if(Math.abs(f2) < c.T.L / 2 + 4 && Math.abs(l2) < c.T.W / 2 + 5 && spd > 55 && P.dmgT > .5){ hurtP((spd - 40) * .22, c.vx * .6, c.vy * .6); }
      }
    }
  }

  /* ---------- розыск, арест, нокаут ---------- */
  function starsOf(h){ return h <= 0 ? 0 : Math.min(5, 1 + Math.floor(h / 10)); }
  function crime(h){
    if(mode !== 'play' || h <= 0) return;
    var old = stars; heat += h; stars = starsOf(heat); copCool = 0;
    if(stars > old){
      toast('РОЗЫСК: ' + new Array(stars + 1).join('★'), 2.2, '#ff7a7a'); tone(660, .1, 'square', .05); setTimeout(function(){ tone(880, .12, 'square', .05); }, 110);
      cars.forEach(function(c){ if(c.civCop && c.md === 'ai' && hyp(c.x - P.x, c.y - P.y) < 650){ c.md = 'cop'; c.direct = false; snapSeg(c); } });
    }
  }
  function setMode(m){
    if(mode !== 'play') return; mode = m; modeT = 3.4; bust = 0;
    if(P.car) exitCar(true);
    if(m === 'dead'){ var f = Math.min(G.cash, 30 + Math.floor(G.cash * .05)); G.cash -= f; modeF = f; tone(120, .6, 'sawtooth', .1); }
    else { var f2 = Math.min(G.cash, 40 + stars * 30); G.cash -= f2; modeF = f2; tone(500, .15, 'square', .06); setTimeout(function(){ tone(380, .3, 'square', .06); }, 150); }
    if(MS) failMission(m === 'dead' ? 'Ты в нокауте' : 'Тебя арестовали');
  }
  var modeF = 0;
  function respawn(){
    var b = mode === 'busted' ? police : hospital;
    P.x = b.x + 120; P.y = b.y + BS - 11; P.hp = 100; P.car = null; P.a = -PI / 2; P.dmgT = 0;
    heat = 0; stars = 0; bust = 0; copCool = 0; mode = 'play';
    cars.forEach(function(c){ if(c.md === 'cop'){ c.md = 'ai'; c.snapT = 1; snapSeg(c); } });
    peds.forEach(function(p){ if(p.cop){ p.cop = false; p.state = 'walk'; pedRing(p); } });
    cam.x = P.x; cam.y = P.y; toast(b === police ? 'Ты вышел под залог' : 'Ты очнулся в больнице', 2.4, '#fff');
    saveG();
  }
  function saveG(){ try{ save(); }catch(e){} }

  function wantedTick(dt){
    var i, c, p;
    if(stars > 0){
      var near = false;
      for(i = 0; i < cars.length; i++){ c = cars[i]; if(c.md === 'cop' && hyp(c.x - P.x, c.y - P.y) < 240) near = true; }
      for(i = 0; i < peds.length; i++){ p = peds[i]; if(p.cop && hyp(p.x - P.x, p.y - P.y) < 220) near = true; }
      if(near) copCool = 0; else copCool += dt;
      if(copCool > 6) heat -= dt * 1.7;
      if(heat <= 0){ heat = 0; stars = 0; toast('Розыск снят', 2, '#7cf0a0'); } else stars = starsOf(heat);
    }
    var want = [0, 1, 2, 3, 3, 4][stars], cnt = 0;
    for(i = 0; i < cars.length; i++){ c = cars[i]; if(c.md === 'cop') cnt++; if(stars === 0 && c.md === 'cop'){ c.md = 'ai'; snapSeg(c); } }
    copSpawnT -= dt;
    if(cnt < want && copSpawnT <= 0 && mode === 'play'){
      var cc2 = spawnTraffic('cop', 'cop', 430, 700); copSpawnT = 2.4;
      if(cc2){ cc2.cruise = 150; cc2.col = '#f4f4ff'; }
    }
    if(stars === 0) peds.forEach(function(q){ if(q.cop){ q.cop = false; q.state = 'walk'; pedRing(q); } });
    /* арест */
    var bn = 0;
    if(stars > 0 && mode === 'play'){
      if(!P.car){ for(i = 0; i < peds.length; i++){ p = peds[i]; if(p.cop && p.state === 'chase' && hyp(p.x - P.x, p.y - P.y) < 17) bn = 1; } }
      else if(Math.abs(P.car.sp) < 45){
        for(i = 0; i < cars.length; i++){ c = cars[i]; if(c.md === 'cop' && hyp(c.x - P.x, c.y - P.y) < 44) bn = 1; }
        for(i = 0; i < peds.length; i++){ p = peds[i]; if(p.cop && p.state === 'chase' && hyp(p.x - P.x, p.y - P.y) < 30) bn = 1; }
      }
    }
    bust = cl(bust + (bn ? dt / (P.car ? 2.4 : 1.3) : -dt * .5), 0, 1);
    if(bust >= 1) setMode('busted');
  }
  function copFootSpawn(c){
    c.ejected = true; c.md = 'park'; c.drv = false;
    for(var k = 0; k < 2; k++){ var q = mkPed(c.x + (k ? 18 : -18) * Math.sin(c.a) + rnd(-4, 4), c.y - (k ? 18 : -18) * Math.cos(c.a) + rnd(-4, 4), {cop: true, uni: true, state: 'chase', fur: '#8a5a3a', shirt: '#2a3fa8', hp: 70, spd: 80}); }
  }

  /* ---------- задания ---------- */
  var GIVERS = [
    {id: 'taxi', n: 'БУБЛИК', i: 1, j: 1, c: '#ffd23f', sub: 'ТАКСИ'}, {id: 'courier', n: 'РЫЖИЙ КУЗЯ', i: 5, j: 1, c: '#6ee7a8', sub: 'КУРЬЕР'},
    {id: 'steal', n: 'ДЯДЯ МУРЗ', i: 0, j: 2, c: '#ff8a4a', sub: 'УГОН'}, {id: 'hit', n: 'МАДАМ ПУШИСТАЯ', i: 5, j: 3, c: '#ff6a9a', sub: 'ОХОТА'},
    {id: 'race', n: 'СПИДСТЕР', i: 3, j: 5, c: '#4ac8ff', sub: 'ГОНКА'}
  ];
  GIVERS.forEach(function(q){ var b = blocks[q.j * N + q.i]; q.x = b.x + 150; q.y = b.y + 17; });
  var FISH = (function(){
    var out = [], used = {};
    while(out.length < 14){ var k = Math.floor(sr() * POI.length); if(used[k]) continue; used[k] = 1; var p = POI[k]; if(GIVERS.some(function(q){ return hyp(q.x - p.x, q.y - p.y) < 40; })) continue; out.push({id: k, x: p.x, y: p.y}); }
    return out;
  })();
  function lvl(id){ return G.done[id] || 0; }
  function manh(a, b){ return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
  function startMission(q){
    var L = lvl(q.id), m = {type: q.id, lvl: L, stage: 0, left: 0, total: 0, run: false, reward: 0, col: q.c, title: q.sub + (L ? ' · ур. ' + (L + 1) : ''), who: q.n}, A, B, c;
    var sc = Math.max(.7, 1 - .06 * L);
    if(q.id === 'taxi'){
      A = poiNear(P.x, P.y, 250, 900); B = poiNear(A.x, A.y, 700, 1500, A); m.A = A; m.B = B; m.tlim = Math.round((manh(A, B) / 115 + 18) * sc); m.reward = 140 + L * 35;
      m.ped = mkPed(A.x, A.y, {state: 'wait', hp: 999}); say(q.n, 'Клиент мёрзнет на углу. Подбери его и довези вовремя — чаевые зависят от скорости!');
    } else if(q.id === 'courier'){
      A = poiNear(P.x, P.y, 250, 900); B = poiNear(A.x, A.y, 700, 1500, A); m.A = A; m.B = B; m.tlim = Math.round((manh(A, B) / 125 + 14) * sc); m.reward = 180 + L * 40;
      say(q.n, 'Посылка с рыбой. Забери и доставь, пока она не протухла. Тормозить некогда!');
    } else if(q.id === 'steal'){
      A = poiNear(P.x, P.y, 400, 1100); var hd = A.side === 0 ? 0 : A.side === 2 ? PI : A.side === 1 ? PI / 2 : -PI / 2;
      c = mkCar('sport', A.x, A.y, hd, 'park', '#ffd23f'); c.tgt = true; m.car = c; m.A = A; m.reward = 330 + L * 50;
      say(q.n, 'Золотой спорткар стоит на улице. Он мне нужен. Угони — но потом придётся оторваться от полиции!');
    } else if(q.id === 'hit'){
      c = spawnTraffic('van', 'flee', 480, 900); if(!c){ toast('Цель не нашлась, зайди позже', 2.2, '#ff9a6a'); missionCd = 2; return; }
      c.cruise = 160; c.hp = 150 + L * 10; c.col = '#e84a4a'; c.tgt = true; m.car = c; m.total = m.left = 110; m.run = true; m.reward = 380 + L * 60;
      say(q.n, 'Красный фургон «Ворчун» украл моё молоко! Найди и разбей его — пусть знает!');
    } else if(q.id === 'race'){
      var ci = cl(Math.round((P.x - RW / 2) / PITCH), 0, N), cj = cl(Math.round((P.y - RW / 2) / PITCH), 0, N), cps = [], pi = ci, pj = cj, tm = 12;
      for(var k = 0; k < 6; k++){
        var tries = 0, ni, nj, gd; do { ni = ri(0, N); nj = ri(0, N); gd = Math.abs(ni - pi) + Math.abs(nj - pj); tries++; } while((gd < 2 || gd > 4) && tries < 40);
        cps.push({x: nodeP(ni), y: nodeP(nj)}); tm += gd * PITCH / 135 + 3; pi = ni; pj = nj;
      }
      m.cps = cps; m.ci = 0; m.total = m.left = Math.round(tm * sc); m.run = true; m.reward = 300 + L * 45;
      say(q.n, 'Шесть контрольных точек, никаких светофоров. Покажи, на что способна твоя тачка!');
    }
    MS = m; tone(520, .1, 'triangle', .06); setTimeout(function(){ tone(780, .14, 'triangle', .06); }, 110);
  }
  function objLine(){
    var m = MS; if(!m) return '';
    if(m.type === 'taxi') return m.stage === 0 ? 'Забери пассажира на машине' : 'Довези пассажира';
    if(m.type === 'courier') return m.stage === 0 ? 'Забери посылку' : 'Доставь посылку';
    if(m.type === 'steal') return m.stage === 0 ? 'Угони золотой спорткар' : 'Отгони машину в точку (оторвись от копов)';
    if(m.type === 'hit') return 'Разбей красный фургон';
    if(m.type === 'race') return P.car ? 'Контрольная точка ' + (m.ci + 1) + '/6' : 'Сядь в машину!';
    return '';
  }
  function missionTarget(){ /* текущая точка задания для маркера и миникарты */
    var m = MS; if(!m) return null;
    if(m.type === 'taxi' || m.type === 'courier') return m.stage === 0 ? m.A : m.B;
    if(m.type === 'steal') return m.stage === 0 ? m.car : m.D;
    if(m.type === 'hit') return m.car;
    if(m.type === 'race') return m.cps[m.ci];
    return null;
  }
  function missionAdvance(){
    var m = MS; if(!m) return;
    if(m.type === 'steal' && m.stage === 0){
      m.stage = 1; m.tgt = true; m.D = poiNear(m.car.x, m.car.y, 650, 1400, m.A); m.total = m.left = Math.round(manh(m.A, m.D) / 105 + 34); m.run = true; crime(14);
      say(m.who, 'Отлично! Теперь вези её к точке и не царапай краску. Копы уже в пути!');
    }
  }
  function failMission(why){
    var m = MS; if(!m) return; MS = null; missionCd = 4;
    if(m.ped){ var ix = peds.indexOf(m.ped); if(ix >= 0) peds.splice(ix, 1); }
    if(m.car){ m.car.tgt = false; }
    banner = {t: 'ЗАДАНИЕ ПРОВАЛЕНО', s: why, l: 3, c: '#ff6a6a'}; tone(200, .35, 'sawtooth', .08);
  }
  function endMission(){
    var m = MS; if(!m) return;
    var bonus = m.run && m.left > 0 ? Math.floor(m.left * (m.type === 'race' ? 4 : 2)) : 0, pay = m.reward + bonus;
    G.cash += pay; earned += pay; G.done[m.type] = lvl(m.type) + 1; G.best = Math.max(G.best, G.cash);
    banner = {t: 'ЗАДАНИЕ ВЫПОЛНЕНО', s: '+$' + pay + (bonus ? ' (бонус ' + bonus + ')' : ''), l: 3.6, c: '#ffd23f'};
    [523, 659, 784, 1047].forEach(function(f, i){ setTimeout(function(){ tone(f, .18, 'triangle', .07); }, i * 110); });
    if(m.car) m.car.tgt = false; MS = null; missionCd = 3; saveG();
  }
  function tickMission(dt){
    var m = MS; if(!m) return;
    if(m.run){ m.left -= dt; if(m.left <= 0) return failMission('Время вышло'); }
    var c = P.car, sp = c ? Math.abs(c.sp) : 0;
    if(m.type === 'taxi'){
      if(m.stage === 0){
        if(hyp(P.x - m.A.x, P.y - m.A.y) < 40){
          if(c && sp < 150){ var ix = peds.indexOf(m.ped); if(ix >= 0) peds.splice(ix, 1); m.ped = null; m.stage = 1; m.run = true; m.total = m.left = m.tlim; tone(660, .1, 'triangle', .06); say('ПАССАЖИР', choose(['Мур-р, наконец-то! Гони, я опаздываю на молочную вечеринку!', 'Только без лихачества... ладно, с лихачеством тоже можно!', 'В «Рыбный мол», и побыстрее, шеф!'])); }
          else if(!c && !m.hint){ m.hint = 1; toast('Подъезжай на машине!', 2, '#ffd23f'); }
        }
      } else if(c && hyp(P.x - m.B.x, P.y - m.B.y) < 42 && sp < 220) endMission();
    } else if(m.type === 'courier'){
      if(m.stage === 0){ if(hyp(P.x - m.A.x, P.y - m.A.y) < (c ? 36 : 24)){ m.stage = 1; m.run = true; m.total = m.left = m.tlim; tone(660, .1, 'triangle', .06); toast('Посылка у тебя!', 1.8, '#6ee7a8'); } }
      else if(hyp(P.x - m.B.x, P.y - m.B.y) < (c ? 40 : 26)) endMission();
    } else if(m.type === 'steal'){
      if(m.stage === 1){
        if(c === m.car){ m.off = 0; if(hyp(P.x - m.D.x, P.y - m.D.y) < 44 && sp < 200) endMission(); }
        else { m.off = (m.off || 0) + dt; if(m.off > 10) failMission('Ты бросил машину'); }
      }
    } else if(m.type === 'hit'){
      if(m.fin){ }
      else if(m.car.hp <= 0 || m.car.dead){ m.fin = true; setTimeout(function(){ if(MS === m) endMission(); }, 900); }
      else if(hyp(m.car.x - P.x, m.car.y - P.y) > 1500) failMission('Фургон ушёл');
    } else if(m.type === 'race'){
      var cp = m.cps[m.ci];
      if(c && hyp(P.x - cp.x, P.y - cp.y) < 46){ m.ci++; tone(880 + m.ci * 80, .12, 'triangle', .07); if(m.ci >= m.cps.length) endMission(); else toast('Точка ' + m.ci + '/6', 1, '#4ac8ff'); }
    }
  }
  function tickPoints(dt){
    /* выдача заданий */
    if(!MS && missionCd <= 0 && mode === 'play'){
      for(var i = 0; i < GIVERS.length; i++){ var q = GIVERS[i]; if(hyp(P.x - q.x, P.y - q.y) < (P.car ? 36 : 22)){ startMission(q); break; } }
    }
    /* рыбки */
    for(var k = 0; k < FISH.length; k++){
      var f = FISH[k]; if(G.fish.indexOf(f.id) >= 0) continue;
      if(hyp(P.x - f.x, P.y - f.y) < (P.car ? 28 : 18)){
        G.fish.push(f.id); G.cash += 50; earned += 50; tone(988, .1, 'triangle', .06); setTimeout(function(){ tone(1319, .16, 'triangle', .06); }, 90);
        toast('Золотая рыбка ' + G.fish.length + '/14  +$50', 2.4, '#ffd23f');
        if(G.fish.length >= FISH.length){ G.cash += 1000; earned += 1000; banner = {t: 'ВСЕ РЫБКИ СОБРАНЫ!', s: '+$1000', l: 3.6, c: '#ffd23f'}; }
        saveG();
      }
    }
    /* деньги */
    for(var j = loot.length - 1; j >= 0; j--){
      var o = loot[j]; o.l -= dt; if(o.l <= 0){ loot.splice(j, 1); continue; }
      if(mode === 'play' && hyp(P.x - o.x, P.y - o.y) < (P.car ? 26 : 16)){ G.cash += o.v; earned += o.v; addF(o.x, o.y, '+$' + o.v); tone(1100, .06, 'triangle', .05); loot.splice(j, 1); }
    }
    /* больница */
    if(!P.car && mode === 'play' && healCd <= 0 && hyp(P.x - (hospital.x + 160), P.y - (hospital.y + BS - 17)) < 26 && P.hp < 100){ P.hp = 100; healCd = 8; toast('Врач подлатал тебя', 2, '#fff'); tone(784, .12, 'triangle', .06); }
    /* Pay'n'Spray */
    if(P.car && mode === 'play'){
      var z = spray.zone;
      if(P.x > z[0] && P.x < z[0] + z[2] && P.y > z[1] && P.y < z[1] + z[3] && Math.abs(P.car.sp) < 70){
        sprayCd += dt * 0; P.sprayT = (P.sprayT || 0) + dt;
        if(P.sprayT > .9){
          P.sprayT = 0; var fee = Math.min(G.cash, 30); G.cash -= fee; P.car.hp = P.car.T.hp; P.car.col = choose(CCOL); P.car.fire = false;
          if(stars > 0){ heat = 0; stars = 0; toast('Новая краска! Розыск снят', 2.4, '#7cf0a0'); } else toast('Покраска и ремонт  -$' + fee, 2.2, '#7cf0a0');
          tone(600, .12, 'triangle', .06); setTimeout(function(){ tone(900, .2, 'triangle', .06); }, 120);
        }
      } else P.sprayT = 0;
    } else P.sprayT = 0;
  }

  /* ---------- ввод ---------- */
  var keys = {}, stick = {id: -1, ox: 0, oy: 0, x: 0, y: 0}, held = {B: -1}, inp = {x: 0, y: 0, b: false, mag: 0};
  var BTN = {A: {x: 306, y: 566, r: 36}, B: {x: 238, y: 600, r: 29}, C: {x: 324, y: 494, r: 25}, R: {x: 338, y: 70, r: 14}, M: {x: 338, y: 26, r: 14}};
  function pt(e){ var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * VW, (e.clientY - r.top) / r.height * VH]; }
  function nearCar(){
    var best = null, bd = 1e9;
    cars.forEach(function(c){ if(c.hp <= 0 || c.md === 'wreck') return; var d = hyp(c.x - P.x, c.y - P.y); if(d < c.T.L / 2 + 20 && d < bd){ bd = d; best = c; } });
    return best;
  }
  function actA(){
    if(paused || mode !== 'play' || intro > 0 && false) return;
    if(P.car){ exitCar(); tone(260, .06, 'triangle', .05); return; }
    var c = nearCar(); if(c) enterCar(c);
  }
  function punch(){
    if(P.car || P.punchT > 0 || mode !== 'play') return; P.punchT = .32; tone(300, .06, 'triangle', .06);
    var ca = Math.cos(P.a), sa = Math.sin(P.a);
    peds.forEach(function(p){
      var dx = p.x - P.x, dy = p.y - P.y, d = hyp(dx, dy); if(d > 26 || p.state === 'wait') return;
      if(Math.abs(nrm(Math.atan2(dy, dx) - P.a)) < 1.1 || d < 10){ hurtPed(p, p.cop ? 26 : 42, ca * 170, sa * 170, true); puff(p.x, p.y, 4, '#fff', 70, .3, 2, 0); tone(140, .09, 'triangle', .09); }
    });
    cars.forEach(function(c){ /* стучим по машине */ });
  }
  function meow(){
    if(mode !== 'play') return;
    if(P.car){ tone(330, .2, 'square', .06); setTimeout(function(){ tone(330, .25, 'square', .06); }, 230); cars.forEach(function(c){ if(c.md === 'ai' && hyp(c.x - P.x, c.y - P.y) < 150) c.cruise *= 1.0; }); panic(P.x, P.y, 90); }
    else { tone(620, .18, 'sine', .07); setTimeout(function(){ tone(880, .22, 'sine', .07); }, 90); setTimeout(function(){ tone(540, .2, 'sine', .06); }, 230); panic(P.x, P.y, 70); }
  }
  var STATIONS = [{n: 'РАДИО ВЫКЛ'}, {n: 'МЯУ-FM 88.8', step: .21, w: 'triangle', lead: [12, 15, 19, 24, 19, 15, 12, 15, 10, 14, 17, 22, 17, 14, 10, 14, 8, 12, 15, 20, 15, 12, 8, 12, 7, 11, 14, 19, 14, 11, 7, 11], bass: [-12, -12, -14, -14, -16, -16, -17, -17]},
    {n: 'ПУРР-ФАНК 103', step: .16, w: 'square', lead: [12, null, 15, 12, null, 17, 15, null, 12, null, 19, 17, null, 15, 12, null, 10, null, 14, 10, null, 15, 14, null, 10, null, 17, 15, null, 12, 10, null], bass: [-12, -12, -12, -5, -12, -12, -10, -12, -14, -14, -14, -7, -14, -14, -12, -14]},
    {n: 'ЛАПА-ТЕХНО 140', step: .13, w: 'sine', lead: [null, 24, null, 24, null, 27, null, 24, null, 22, null, 22, null, 19, null, 22], bass: [-12, -12, -12, -12, -12, -12, -12, -12, -15, -15, -15, -15, -17, -17, -17, -17]}];
  function nextRadio(){ radio = (radio + 1) % STATIONS.length; radT = 0; radStep = 0; toast('♪ ' + STATIONS[radio].n, 1.8, '#ff9ae0'); tone(900, .04, 'triangle', .04); }
  function hz(s){ return 220 * Math.pow(2, s / 12); }
  function kd(e){
    var k = e.code;
    if(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyE', 'KeyR', 'KeyH', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyM', 'Escape', 'Enter'].indexOf(k) >= 0){ e.preventDefault(); e.stopPropagation(); } else return;
    if(e.repeat) return; keys[k] = 1; au();
    if(paused){ if(k === 'Escape' || k === 'Enter' || k === 'Space') paused = false; if(k === 'KeyE') closeGame(); return; }
    if(k === 'KeyE' || k === 'Enter' || k === 'KeyF') actA(); else if(k === 'Space') punch(); else if(k === 'KeyH' || k === 'KeyM') meow(); else if(k === 'KeyR') nextRadio(); else if(k === 'Escape') paused = true;
  }
  function ku(e){ var k = e.code; if(keys[k] !== undefined || ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].indexOf(k) >= 0){ e.stopPropagation(); keys[k] = 0; } }
  window.addEventListener('keydown', kd, true); window.addEventListener('keyup', ku, true);
  function inBtn(b, x, y){ return hyp(x - b.x, y - b.y) <= b.r + 6; }
  cv.onpointerdown = function(e){
    e.preventDefault(); au(); try{ cv.setPointerCapture(e.pointerId); }catch(_){}
    var p = pt(e), x = p[0], y = p[1];
    if(paused){ if(y > 270 && y < 330) paused = false; else if(y > 350 && y < 410) closeGame(); else if(y > 430 && y < 490){ nextRadio(); } return; }
    if(inBtn(BTN.M, x, y)){ paused = true; return; }
    if(inBtn(BTN.R, x, y)){ nextRadio(); return; }
    if(inBtn(BTN.A, x, y)){ actA(); return; }
    if(inBtn(BTN.B, x, y)){ held.B = e.pointerId; punch(); return; }
    if(inBtn(BTN.C, x, y)){ meow(); return; }
    if(x < 215 && y > 230 && stick.id < 0){ stick.id = e.pointerId; stick.ox = stick.x = x; stick.oy = stick.y = y; }
  };
  cv.onpointermove = function(e){
    if(e.pointerId !== stick.id) return; var p = pt(e); stick.x = p[0]; stick.y = p[1];
    var dx = stick.x - stick.ox, dy = stick.y - stick.oy, d = hyp(dx, dy); if(d > 54){ stick.ox = stick.x - dx / d * 54; stick.oy = stick.y - dy / d * 54; }
  };
  function pup(e){ if(e.pointerId === stick.id) stick.id = -1; if(e.pointerId === held.B) held.B = -1; }
  cv.onpointerup = pup; cv.onpointercancel = pup; cv.oncontextmenu = function(e){ e.preventDefault(); };
  function readInput(){
    var kx = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0), ky = (keys.ArrowDown || keys.KeyS ? 1 : 0) - (keys.ArrowUp || keys.KeyW ? 1 : 0);
    if(kx || ky){ var m = hyp(kx, ky); inp.x = kx / m; inp.y = ky / m; if(P.car){ inp.x = kx; inp.y = ky; } }
    else if(stick.id >= 0){ var dx = stick.x - stick.ox, dy = stick.y - stick.oy, d = hyp(dx, dy), mg = Math.min(1, d / 40); if(mg < .14){ inp.x = inp.y = 0; } else { inp.x = dx / d * mg; inp.y = dy / d * mg; } }
    else { inp.x = inp.y = 0; }
    inp.mag = hyp(inp.x, inp.y); inp.b = !!keys.Space || held.B >= 0;
  }

  /* ---------- копы: управление ---------- */
  function copCtl(c, dt){
    var tx = P.car ? P.x + P.car.vx * .4 : P.x, ty = P.car ? P.y + P.car.vy * .4 : P.y, dP = hyp(P.x - c.x, P.y - c.y);
    if(!P.car && dP < 120 && !c.ejected && mode === 'play'){ copFootSpawn(c); AIO[0] = 0; AIO[1] = 0; return; }
    if(dP < 240 && los(c.x, c.y, tx, ty) && mode === 'play'){
      c.direct = true;
      var df = nrm(Math.atan2(ty - c.y, tx - c.x) - c.a), thr = Math.abs(df) > 1.9 ? -.5 : 1;
      if(dP < 50 && !P.car) thr = 0;
      if(Math.abs(c.sp) < 12 && thr > 0) c.stuck += dt; else c.stuck = 0;
      if(c.stuck > 1.2){ c.rev = .9; c.stuck = 0; }
      var st2 = cl(df * 2.6, -1, 1);
      if(c.rev > 0){ c.rev -= dt; thr = -1; st2 = -st2; }
      AIO[0] = thr; AIO[1] = st2;
    } else {
      if(c.direct){ c.direct = false; snapSeg(c); }
      aiCtl(c, dt, 1, true);
    }
  }

  /* ---------- обновление мира ---------- */
  var spawnT = 0, pedT = 0, lotT = 0;
  function updPed(p, dt){
    p.hitCd -= dt; var dk = Math.exp(-4 * dt); p.vx *= dk; p.vy *= dk; p.x += p.vx * dt; p.y += p.vy * dt;
    if(p.state === 'walk'){
      var dx = p.tx - p.x, dy = p.ty - p.y, d = hyp(dx, dy);
      if(d < 3) pedNext(p); else { p.x += dx / d * p.spd * dt; p.y += dy / d * p.spd * dt; p.a = Math.atan2(dy, dx); p.walkT += dt * p.spd * .2; }
    } else if(p.state === 'flee'){
      p.t -= dt; var an = Math.atan2(p.y - p.fy, p.x - p.fx); p.a = an; p.x += Math.cos(an) * 108 * dt; p.y += Math.sin(an) * 108 * dt; p.walkT += dt * 22;
      if(p.t <= 0){ p.state = 'walk'; pedRing(p); }
    } else if(p.state === 'ko'){
      p.t -= dt; if(p.t <= 0){ p.state = 'flee'; p.hp = 25; p.t = 3; p.fx = P.x; p.fy = P.y; if(p.cop){ p.state = 'chase'; p.hp = 50; } }
    } else if(p.state === 'chase'){
      var tx = P.x, ty = P.y, d2 = hyp(tx - p.x, ty - p.y) || 1;
      if(mode === 'play'){ p.x += (tx - p.x) / d2 * p.spd * dt; p.y += (ty - p.y) / d2 * p.spd * dt; p.a = Math.atan2(ty - p.y, tx - p.x); p.walkT += dt * p.spd * .2; }
    }
    if(p.state === 'flee' || p.state === 'chase' || p.state === 'ko'){ if(staticHit(p.x, p.y, 5)){ p.x += SH.nx * SH.d; p.y += SH.ny * SH.d; } }
  }
  function update(dt){
    var i, c, p;
    sessT += dt; tod += dt; sndCd -= dt; crimeCd -= dt; missionCd -= dt; P.dmgT += dt; P.punchT -= dt; intro -= dt; healCd -= dt;
    shake = Math.max(0, shake - dt * 1.4);
    readInput();
    if(mode !== 'play'){ modeT -= dt; inp.x = inp.y = 0; inp.mag = 0; inp.b = false; if(modeT <= 0) respawn(); }
    /* игрок пешком */
    if(!P.car && mode === 'play'){
      var sp = 96 * Math.min(1, inp.mag);
      if(inp.mag > 0){ P.a = Math.atan2(inp.y, inp.x); P.walkT += dt * sp * .1; }
      P.x += (Math.cos(P.a) * (inp.mag > 0 ? sp : 0) + P.vx) * dt; P.y += (Math.sin(P.a) * (inp.mag > 0 ? sp : 0) + P.vy) * dt;
      var kk = Math.exp(-6 * dt); P.vx *= kk; P.vy *= kk;
      for(i = 0; i < 2; i++) if(staticHit(P.x, P.y, 7)){ P.x += SH.nx * SH.d; P.y += SH.ny * SH.d; }
      if(P.dmgT > 6 && P.hp < 100) P.hp = Math.min(100, P.hp + dt * 3);
    } else if(P.car){ P.x = P.car.x; P.y = P.car.y; }
    /* машины */
    for(i = 0; i < cars.length; i++){
      c = cars[i]; c.age += dt; var thr = 0, stt = 0, hb = false;
      if(c.md === 'mine'){
        if(mode === 'play'){ ctlSteer += (inp.x - ctlSteer) * Math.min(1, dt * 9); var sy = inp.y; thr = Math.abs(sy) > .15 ? -(sy > 0 ? 1 : -1) * (Math.abs(sy) - .15) / .85 : 0; stt = ctlSteer; hb = inp.b; }
      } else if(c.md === 'ai'){ aiCtl(c, dt, 0); thr = AIO[0]; stt = AIO[1]; }
      else if(c.md === 'flee'){ aiCtl(c, dt, 2); thr = AIO[0]; stt = AIO[1]; }
      else if(c.md === 'cop'){ copCtl(c, dt); thr = AIO[0]; stt = AIO[1]; }
      physCar(c, thr, stt, hb, dt); carStatic(c);
      if(c.fire){
        c.burn -= dt;
        if(Math.random() < dt * 30) puff(c.x + rnd(-8, 8), c.y + rnd(-8, 8), 1, Math.random() < .5 ? '#ff8a2a' : '#ffd23f', 30, .5, 6, 30);
        if(Math.random() < dt * 14) puff(c.x + rnd(-8, 8), c.y + rnd(-8, 8), 1, '#2a2630', 20, 1.2, 8, 40);
        if(c.burn <= 0){ c.fire = false; c.dead = true; c.col = '#26222e'; boom(c.x, c.y, c); }
      } else if(c.hp > 0 && c.hp < 35 && Math.random() < dt * 9) puff(c.x + Math.cos(c.a) * c.T.L * .35, c.y + Math.sin(c.a) * c.T.L * .35, 1, '#8a8498', 18, .9, 5, 25);
    }
    for(i = 0; i < cars.length; i++) for(var j = i + 1; j < cars.length; j++) carCar(cars[i], cars[j]);
    for(i = 0; i < cars.length; i++) carPeds(cars[i]);
    if(P.car){ P.x = P.car.x; P.y = P.car.y; }
    /* пешеходы */
    for(i = 0; i < peds.length; i++) updPed(peds[i], dt);
    peds = peds.filter(function(q){ return q.state === 'wait' || hyp(q.x - P.x, q.y - P.y) < 780; });
    cars = cars.filter(function(q){
      if(q === P.car || q.tgt || (MS && MS.car === q)) return true; var d = hyp(q.x - P.x, q.y - P.y);
      if(d > 820) return false; if(q.dead && q.age > 120 && d > 380) return false; return true;
    });
    /* спавн */
    spawnT -= dt; pedT -= dt; lotT -= dt;
    var aiN = 0; for(i = 0; i < cars.length; i++) if(cars[i].md === 'ai') aiN++;
    if(aiN < 14 && spawnT <= 0){ spawnTraffic(); spawnT = .5; }
    if(peds.length < 24 && pedT <= 0){ spawnPedNear(); pedT = .25; }
    if(lotT <= 0){ lotT = .6; blocks.forEach(function(b){ if(b.type !== 'lot') return; var d = hyp(b.x + 120 - P.x, b.y + 120 - P.y); if(d < 650 && !b.spawned){ spawnParkedLot(b); b.spawned = true; } else if(d > 980) b.spawned = false; }); }
    /* частицы и тексты */
    for(i = parts.length - 1; i >= 0; i--){ p = parts[i]; p.l -= dt; if(p.l <= 0){ parts.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96; }
    for(i = ftx.length - 1; i >= 0; i--){ ftx[i].l -= dt; ftx[i].y -= 22 * dt; if(ftx[i].l <= 0) ftx.splice(i, 1); }
    for(i = marks.length - 1; i >= 0; i--){ marks[i].l -= dt; if(marks[i].l <= 0) marks.splice(i, 1); }
    for(i = toasts.length - 1; i >= 0; i--){ toasts[i].l -= dt; if(toasts[i].l <= 0) toasts.splice(i, 1); }
    if(subs.length){ subs[0].l -= dt; if(subs[0].l <= 0) subs.shift(); }
    if(banner){ banner.l -= dt; if(banner.l <= 0) banner = null; }
    if(mode === 'play'){ wantedTick(dt); tickPoints(dt); tickMission(dt); }
    /* радио */
    if(radio > 0 && P.car && mode === 'play'){
      radT -= dt; var S = STATIONS[radio];
      if(radT <= 0){
        radT += S.step; var n = S.lead[radStep % S.lead.length]; if(n !== null && n !== undefined) tone(hz(n), S.step * 1.6, S.w, .022);
        if(radStep % 2 === 0){ var bn = S.bass[Math.floor(radStep / 2) % S.bass.length]; tone(hz(bn), S.step * 2, 'sine', .05); }
        radStep++;
      }
    }
    /* камера */
    var tx = P.car ? P.car.x + P.car.vx * .32 : P.x + P.vx * .2, ty = P.car ? P.car.y + P.car.vy * .32 : P.y + P.vy * .2;
    var tz = P.car ? cl(1.3 - hyp(P.car.vx, P.car.vy) / 340 * .42, .84, 1.3) : 1.6;
    cam.x += (tx - cam.x) * Math.min(1, dt * 5); cam.y += (ty - cam.y) * Math.min(1, dt * 5); cam.z += (tz - cam.z) * Math.min(1, dt * 2.2);
  }

  /* ---------- звук: мотор и сирена ---------- */
  var eng = null, sir = null;
  function audStart(){
    if(!ac || eng) return;
    try{
      var o = ac.createOscillator(), gn = ac.createGain(), lp = ac.createBiquadFilter(); o.type = 'sawtooth'; lp.type = 'lowpass'; lp.frequency.value = 420; gn.gain.value = 0;
      o.connect(lp); lp.connect(gn); gn.connect(outBus || ac.destination); o.start(); eng = {o: o, g: gn};
      var o2 = ac.createOscillator(), g2 = ac.createGain(), lp2 = ac.createBiquadFilter(); o2.type = 'square'; lp2.type = 'lowpass'; lp2.frequency.value = 1400; g2.gain.value = 0;
      o2.connect(lp2); lp2.connect(g2); g2.connect(outBus || ac.destination); o2.start(); sir = {o: o2, g: g2};
    }catch(e){ eng = null; }
  }
  function audTick(){
    if(!ac) return; if(!eng) audStart(); if(!eng) return;
    var v0 = game.snd.muted ? 0 : game.snd.sfx, t0 = ac.currentTime, inCar = P.car && mode === 'play' && !paused, sp = inCar ? hyp(P.car.vx, P.car.vy) : 0;
    try{
      eng.o.frequency.setTargetAtTime(46 + sp * .42, t0, .06); eng.g.gain.setTargetAtTime(inCar ? v0 * (.05 + Math.min(1, sp / 320) * .07) : 0, t0, .1);
      var nd = 9999; if(stars > 0 && !paused) cars.forEach(function(c){ if(c.md === 'cop'){ var d = hyp(c.x - P.x, c.y - P.y); if(d < nd) nd = d; } });
      sir.o.frequency.setTargetAtTime(780 + 240 * Math.sin(sessT * 7), t0, .03); sir.g.gain.setTargetAtTime(nd < 520 ? v0 * .035 * (1 - nd / 520) : 0, t0, .1);
    }catch(e){}
  }
  function audStop(){ try{ if(eng){ eng.o.stop(); eng.g.disconnect(); } if(sir){ sir.o.stop(); sir.g.disconnect(); } }catch(e){} eng = sir = null; }

  /* ---------- рисование: персонажи и машины ---------- */
  function drawCat(x, y, a, fur, shirt, wt, o){
    o = o || {}; g.save(); g.translate(x, y); g.rotate(a);
    var sw = Math.sin(wt) * 3;
    if(!o.noShadow){ g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(0, 1, 7, 8, 0, 0, TAU); g.fill(); }
    if(!o.head){
      g.strokeStyle = fur; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-5, 0); g.quadraticCurveTo(-9, Math.sin(wt * .7) * 4, -12, Math.sin(wt * .7 + 1) * 5); g.stroke();
      g.fillStyle = '#2a2236'; g.beginPath(); g.arc(sw, -3.4, 2.1, 0, TAU); g.arc(-sw, 3.4, 2.1, 0, TAU); g.fill();
      g.fillStyle = shirt; g.beginPath(); g.ellipse(-1, 0, 4.8, 7.4, 0, 0, TAU); g.fill();
      g.fillStyle = fur; g.beginPath(); g.arc(1 + sw * .3, -7, 2, 0, TAU); g.arc(1 - sw * .3, 7, 2, 0, TAU); g.fill();
      if(o.punch){ g.beginPath(); g.arc(11, 1.5, 3, 0, TAU); g.fill(); }
    }
    g.fillStyle = fur; g.beginPath(); g.arc(o.head ? 0 : 2, 0, 5.2, 0, TAU); g.fill();
    var hx = o.head ? 0 : 2;
    if(o.dog){ g.fillStyle = '#6a4a2a'; g.beginPath(); g.ellipse(hx - .5, -6, 2.4, 3.4, .2, 0, TAU); g.ellipse(hx - .5, 6, 2.4, 3.4, -.2, 0, TAU); g.fill(); }
    else { g.beginPath(); g.moveTo(hx - 2, -3.5); g.lineTo(hx + 1, -7.8); g.lineTo(hx + 3, -3); g.moveTo(hx - 2, 3.5); g.lineTo(hx + 1, 7.8); g.lineTo(hx + 3, 3); g.fill(); g.fillStyle = 'rgba(255,150,170,.7)'; g.beginPath(); g.moveTo(hx - .5, -3.6); g.lineTo(hx + 1, -6); g.lineTo(hx + 2, -3.4); g.moveTo(hx - .5, 3.6); g.lineTo(hx + 1, 6); g.lineTo(hx + 2, 3.4); g.fill(); }
    g.fillStyle = '#1a1424'; g.beginPath(); g.arc(hx + 3.4, -1.9, .95, 0, TAU); g.arc(hx + 3.4, 1.9, .95, 0, TAU); g.fill();
    g.fillStyle = '#ff7a9a'; g.beginPath(); g.arc(hx + 5.2, 0, 1, 0, TAU); g.fill();
    if(o.cap){ g.fillStyle = '#16226a'; g.beginPath(); g.arc(hx - .5, 0, 4.4, 0, TAU); g.fill(); g.fillRect(hx + 2, -3.2, 3.2, 6.4); g.fillStyle = '#ffd23f'; g.fillRect(hx - 1, -1, 1.8, 2); }
    g.restore();
  }
  function drawPed(p){
    if(p.state === 'ko'){
      g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = .95; g.fillStyle = p.shirt; g.beginPath(); g.ellipse(0, 0, 8, 5.5, 0, 0, TAU); g.fill(); g.fillStyle = p.fur; g.beginPath(); g.arc(7, 0, 4.6, 0, TAU); g.fill(); g.restore();
      for(var k = 0; k < 3; k++){ var an = sessT * 4 + k * 2.1; g.fillStyle = '#ffe85a'; g.beginPath(); g.arc(p.x + Math.cos(an) * 8, p.y - 4 + Math.sin(an) * 3, 1.7, 0, TAU); g.fill(); }
      return;
    }
    drawCat(p.x, p.y, p.a, p.fur, p.shirt, p.walkT, {dog: p.uni, cap: p.uni});
    if(p.state === 'wait'){ var by = Math.sin(sessT * 5) * 2; g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(p.x, p.y - 14 + by); g.lineTo(p.x - 5, p.y - 22 + by); g.lineTo(p.x + 5, p.y - 22 + by); g.fill(); }
  }
  function shadeA(col, a){ return col; }
  function drawCar(c){
    var T = c.T, L = T.L, W = T.W; g.save(); g.translate(c.x, c.y); g.rotate(c.a);
    g.fillStyle = 'rgba(0,0,0,.3)'; rp(-L / 2 + 2, -W / 2 + 3, L, W, 6); g.fill();
    g.fillStyle = '#15121f'; [[.3, -1], [.3, 1], [-.3, -1], [-.3, 1]].forEach(function(w){ g.fillRect(L * w[0] - 4.5, w[1] * (W / 2 - .5) - 1.8, 9, 3.6); });
    var dead = c.dead, col = c.col;
    g.fillStyle = col; rp(-L / 2, -W / 2, L, W, 6); g.fill(); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1; g.stroke();
    if(c.typ === 'cop' && !dead){ g.fillStyle = '#16183a'; g.fillRect(-L * .32, -W / 2 + .5, L * .5, W - 1); g.fillStyle = '#e8e8ff'; g.fillRect(-L * .02, -W / 2 + .5, L * .1, W - 1); }
    if(c.typ === 'sport' && !dead){ g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-L / 2 + 2, -1.6, L - 4, 3.2); }
    if(c.typ === 'van'){ g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(-L / 2 + 2, -W / 2 + 2, L * .55, W - 4); g.fillStyle = 'rgba(255,255,255,.35)'; for(var q = 0; q < 4; q++) g.fillRect(-L / 2 + 5 + q * 7, -W / 2 + 3, 3, W - 6); }
    g.fillStyle = dead ? '#161320' : 'rgba(24,36,70,.88)';
    if(c.typ === 'van'){ g.fillRect(L * .2, -W / 2 + 2.5, L * .15, W - 5); }
    else { g.fillRect(L * .06, -W / 2 + 2.5, L * .17, W - 5); g.fillRect(-L * .3, -W / 2 + 3, L * .09, W - 6); g.fillStyle = dead ? '#1c1828' : 'rgba(255,255,255,.14)'; g.fillRect(-L * .2, -W / 2 + 2.5, L * .26, W - 5); if(!dead){ g.fillStyle = col; g.globalAlpha = .35; g.fillRect(-L * .2, -W / 2 + 2.5, L * .26, W - 5); g.globalAlpha = 1; } }
    if(c.typ === 'taxi' && !dead){ g.fillStyle = '#fff'; g.fillRect(-L * .1, -3.5, 7, 7); g.fillStyle = '#16183a'; g.fillRect(-L * .1 + 1.5, -1.5, 4, 3); }
    if(!dead){
      g.fillStyle = '#fff6b0'; g.fillRect(L / 2 - 3, -W / 2 + 1.5, 3, 4); g.fillRect(L / 2 - 3, W / 2 - 5.5, 3, 4);
      g.fillStyle = c.brkL ? '#ff3030' : '#8a1a24'; g.fillRect(-L / 2, -W / 2 + 1.5, 2.6, 4); g.fillRect(-L / 2, W / 2 - 5.5, 2.6, 4);
      if(c.hp < c.T.hp * .5){ g.fillStyle = 'rgba(0,0,0,' + (.35 * (1 - c.hp / (c.T.hp * .5))) + ')'; rp(-L / 2, -W / 2, L, W, 6); g.fill(); }
    }
    if(c.md === 'cop' || (c.typ === 'cop' && false)){ var fl = Math.floor(sessT * 8) % 2; g.fillStyle = fl ? '#ff3030' : '#3060ff'; g.fillRect(-L * .06, -W / 2 + 3, 4, W / 2 - 3); g.fillStyle = fl ? '#3060ff' : '#ff3030'; g.fillRect(-L * .06, 0, 4, W / 2 - 3); }
    if(c.drv && !dead){ g.save(); g.translate(-L * .02, -W * .18); drawCat(0, 0, 0, c === P.car ? '#e8923a' : c.dcol, '#000', 0, {head: true, noShadow: true, dog: c.md === 'cop', cap: c.md === 'cop'}); g.restore(); }
    g.restore();
    if(c.md === 'cop'){ var f2 = Math.floor(sessT * 8) % 2; g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, 34); gr.addColorStop(0, f2 ? 'rgba(255,40,40,.35)' : 'rgba(60,100,255,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(c.x - 34, c.y - 34, 68, 68); g.restore(); }
  }
  function drawPalm(x, y, t){
    g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(x + 3, y + 5, 15, 12, 0, 0, TAU); g.fill();
    var sway = Math.sin(t * 1.3 + x * .05) * .08;
    for(var k = 0; k < 7; k++){
      var an = k / 7 * TAU + sway; g.fillStyle = k % 2 ? '#2f9a4a' : '#3cbf5c'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an - .28) * 17, y + Math.sin(an - .28) * 17); g.lineTo(x + Math.cos(an) * 21, y + Math.sin(an) * 21); g.lineTo(x + Math.cos(an + .28) * 17, y + Math.sin(an + .28) * 17); g.closePath(); g.fill();
    }
    g.fillStyle = '#7a5230'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill();
  }

  /* ---------- рисование: город ---------- */
  function drawBlock(b, t){
    var x = b.x, y = b.y;
    g.fillStyle = '#c4b8dc'; g.fillRect(x, y, BS, BS);
    g.strokeStyle = '#a89cc4'; g.lineWidth = 1; for(var k = 1; k < 8; k++){ g.beginPath(); g.moveTo(x + k * 30, y); g.lineTo(x + k * 30, y + 4); g.moveTo(x + k * 30, y + BS - 4); g.lineTo(x + k * 30, y + BS); g.stroke(); }
    g.strokeStyle = '#e8e0f6'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, BS - 2, BS - 2);
    if(b.type === 'park'){
      g.fillStyle = '#3aa05a'; rp(x + 8, y + 8, BS - 16, BS - 16, 10); g.fill(); g.fillStyle = '#4cb86c'; g.fillRect(x + 8, y + 112, BS - 16, 16); g.fillRect(x + 112, y + 8, 16, BS - 16);
      g.fillStyle = '#3ab4e8'; g.beginPath(); g.arc(b.pond.x, b.pond.y, b.pond.r, 0, TAU); g.fill(); g.strokeStyle = '#e8f6ff'; g.lineWidth = 2; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.arc(b.pond.x, b.pond.y, 18 + Math.sin(t * 2) * 3, .3, 2.2); g.stroke();
    } else if(b.type === 'lot' || b.type === 'spray'){
      g.fillStyle = '#3a3654'; g.fillRect(x + 8, y + 8, BS - 16, BS - 16);
      if(b.type === 'lot'){ g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.5; for(var q = 0; q <= 4; q++){ g.beginPath(); g.moveTo(x + 32 + q * 40, y + 30); g.lineTo(x + 32 + q * 40, y + 86); g.moveTo(x + 32 + q * 40, y + 154); g.lineTo(x + 32 + q * 40, y + 210); g.stroke(); } }
    }
    if(b.bld){
      var r = b.bld, ro = b.roof, sh = b.tall ? 12 : 7;
      g.fillStyle = 'rgba(30,20,60,.35)'; g.fillRect(r[0] + sh * .6, r[1] + sh, r[2], r[3]);
      g.fillStyle = ro[1]; g.fillRect(r[0], r[1], r[2], r[3]); g.fillStyle = ro[0]; g.fillRect(r[0] + 3, r[1] + 3, r[2] - 6, r[3] - 6);
      g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(r[0] + 3, r[1] + 3, r[2] - 6, 10);
      if(b.tall){ g.fillStyle = ro[1]; g.fillRect(r[0] + 22, r[1] + 22, r[2] - 44, r[3] - 44); g.fillStyle = ro[0]; g.globalAlpha = .9; g.fillRect(r[0] + 25, r[1] + 25, r[2] - 50, r[3] - 50); g.globalAlpha = 1; }
      g.fillStyle = 'rgba(0,0,0,.22)'; b.det.forEach(function(d){ g.fillRect(d.x, d.y, d.w, d.h); });
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.5; g.strokeRect(r[0] + 1.5, r[1] + 1.5, r[2] - 3, r[3] - 3);
      var cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2;
      if(b.kind === 'hospital'){ g.fillStyle = '#e83a4a'; g.fillRect(cx - 9, cy - 28, 18, 56); g.fillRect(cx - 28, cy - 9, 56, 18); }
      else if(b.kind === 'police'){ g.fillStyle = '#ffd23f'; g.beginPath(); for(var s = 0; s < 10; s++){ var ar = s * PI / 5 - PI / 2, rr = s % 2 ? 11 : 24; g.lineTo(cx + Math.cos(ar) * rr, cy + Math.sin(ar) * rr); } g.closePath(); g.fill(); }
      else if(b.kind === 'hotel'){ g.fillStyle = '#3ab4e8'; g.fillRect(cx - 30, cy - 16, 60, 32); g.strokeStyle = '#fff'; g.lineWidth = 2; g.strokeRect(cx - 30, cy - 16, 60, 32); }
      else if(b.tall){ g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, 11, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(cx - 1, cy - 6, 2, 12); g.fillRect(cx - 6, cy - 1, 12, 2); }
      g.font = 'bold 11px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      var ty2 = b.kind === 'hospital' || b.kind === 'police' || b.kind === 'hotel' ? r[1] + 16 : r[1] + r[3] - 16;
      g.fillStyle = 'rgba(20,10,40,.55)'; g.fillRect(cx - g.measureText(b.name).width / 2 - 5, ty2 - 8, g.measureText(b.name).width + 10, 16);
      g.fillStyle = b.kind === 'police' ? '#aebdff' : b.kind === 'hospital' ? '#ff8a9a' : '#ffeaa0'; g.fillText(b.name, cx, ty2);
    }
    if(b.type === 'spray'){
      var r2 = b.rects[0]; g.fillStyle = 'rgba(30,20,60,.35)'; g.fillRect(r2[0] + 4, r2[1] + 6, r2[2], r2[3]); g.fillStyle = '#6a6490'; g.fillRect(r2[0], r2[1], r2[2], r2[3]); g.fillStyle = '#ffd23f'; g.fillRect(r2[0] + 3, r2[1] + 3, r2[2] - 6, r2[3] - 6);
      g.fillStyle = '#2a2236'; g.font = 'bold 15px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PAY\'N\'SPRAY', r2[0] + r2[2] / 2, r2[1] + r2[3] / 2);
      var z = b.zone; g.fillStyle = 'rgba(255,210,63,.14)'; g.fillRect(z[0], z[1], z[2], z[3]); g.strokeStyle = '#ffd23f'; g.lineWidth = 3; g.setLineDash([10, 8]); g.lineDashOffset = -t * 20; g.strokeRect(z[0], z[1], z[2], z[3]); g.setLineDash([]);
      g.fillStyle = 'rgba(255,255,255,.7)'; g.font = 'bold 12px monospace'; g.fillText('ЗАЕЗЖАЙ  ·  $30', z[0] + z[2] / 2, z[1] + z[3] / 2);
    }
    if(b.kind === 'hospital'){ var hx = x + 160, hy = y + BS - 17; g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(hx, hy, 11, 0, TAU); g.fill(); g.fillStyle = '#e83a4a'; g.fillRect(hx - 6, hy - 2, 12, 4); g.fillRect(hx - 2, hy - 6, 4, 12); }
    b.lamps.forEach(function(l){ g.fillStyle = '#2a2540'; g.beginPath(); g.arc(l.x, l.y, 2.6, 0, TAU); g.fill(); g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(l.x, l.y, 1.4, 0, TAU); g.fill(); });
  }
  function drawRoads(vx0, vy0, vx1, vy1, t){
    g.fillStyle = '#ffd36b';
    for(var i = 0; i <= N; i++){
      var cxp = nodeP(i);
      if(cxp > vx0 - 8 && cxp < vx1 + 8){ for(var j = 0; j < N; j++){ var y0 = nodeP(j) + 62, y1 = nodeP(j + 1) - 62; if(y1 < vy0 || y0 > vy1) continue; for(var y = y0; y < y1; y += 30) g.fillRect(cxp - 1.5, y, 3, 17); } }
      if(cxp > vy0 - 8 && cxp < vy1 + 8){ for(var j2 = 0; j2 < N; j2++){ var x0 = nodeP(j2) + 62, x1 = nodeP(j2 + 1) - 62; if(x1 < vx0 || x0 > vx1) continue; for(var xx = x0; xx < x1; xx += 30) g.fillRect(xx, cxp - 1.5, 17, 3); } }
    }
    g.fillStyle = 'rgba(255,255,255,.8)';
    for(var a = 0; a <= N; a++) for(var b2 = 0; b2 <= N; b2++){
      var nx = nodeP(a), ny = nodeP(b2); if(nx < vx0 - 70 || nx > vx1 + 70 || ny < vy0 - 70 || ny > vy1 + 70) continue;
      for(var s = -36; s <= 30; s += 12){
        if(a < N) g.fillRect(nx + 44, ny + s, 12, 6); if(a > 0) g.fillRect(nx - 56, ny + s, 12, 6);
        if(b2 < N) g.fillRect(nx + s, ny + 44, 6, 12); if(b2 > 0) g.fillRect(nx + s, ny - 56, 6, 12);
      }
    }
  }
  function drawMarker(x, y, r, col, t, icon){
    g.save(); var pu = 1 + Math.sin(t * 4) * .08;
    g.fillStyle = col; g.globalAlpha = .2; g.beginPath(); g.arc(x, y, r * pu, 0, TAU); g.fill(); g.globalAlpha = .9; g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r * pu, 0, TAU); g.stroke();
    g.globalAlpha = 1; if(icon){ g.fillStyle = '#fff'; g.font = 'bold 16px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(icon, x, y); }
    g.restore();
  }
  function drawWorld(vx0, vy0, vx1, vy1, t){
    g.fillStyle = '#0f6a9a'; g.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
    g.fillStyle = '#ead7a4'; g.fillRect(-60, -60, WS + 120, WS + 120);
    g.fillStyle = '#2d2a45'; g.fillRect(0, 0, WS, WS);
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3; g.strokeRect(0, 0, WS, WS);
    drawRoads(vx0, vy0, vx1, vy1, t);
    var i0 = Math.max(0, Math.floor((vx0 - RW) / PITCH)), i1 = Math.min(N - 1, Math.floor((vx1 - RW) / PITCH)), j0 = Math.max(0, Math.floor((vy0 - RW) / PITCH)), j1 = Math.min(N - 1, Math.floor((vy1 - RW) / PITCH)), i, j;
    for(j = j0; j <= j1; j++) for(i = i0; i <= i1; i++) drawBlock(blocks[j * N + i], t);
    g.fillStyle = 'rgba(8,6,16,.5)'; marks.forEach(function(m){ g.save(); g.translate(m.x, m.y); g.rotate(m.a); g.globalAlpha = Math.min(1, m.l / 4) * .6; g.fillRect(-4, -1, 8, 2); g.restore(); });
    /* рыбки */
    FISH.forEach(function(f){ if(G.fish.indexOf(f.id) >= 0 || f.x < vx0 || f.x > vx1 || f.y < vy0 || f.y > vy1) return; var by = Math.sin(t * 3 + f.id) * 2;
      g.save(); g.translate(f.x, f.y + by); g.rotate(Math.sin(t * 2 + f.id) * .3); var gl = g.createRadialGradient(0, 0, 0, 0, 0, 16); gl.addColorStop(0, 'rgba(255,220,80,.5)'); gl.addColorStop(1, 'rgba(255,220,80,0)'); g.fillStyle = gl; g.fillRect(-16, -16, 32, 32);
      g.fillStyle = '#ffd23f'; g.beginPath(); g.ellipse(0, 0, 8, 4.5, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-7, 0); g.lineTo(-13, -5); g.lineTo(-13, 5); g.fill(); g.fillStyle = '#7a4a10'; g.beginPath(); g.arc(4, -1, 1, 0, TAU); g.fill(); g.restore(); });
    loot.forEach(function(o){ g.fillStyle = '#4ad07a'; g.save(); g.translate(o.x, o.y); g.rotate(.4); g.fillRect(-6, -3.5, 12, 7); g.fillStyle = '#1a6a3a'; g.font = 'bold 7px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 0, 0); g.restore(); });
    /* метки заданий */
    if(!MS && mode === 'play') GIVERS.forEach(function(q){ if(q.x < vx0 - 30 || q.x > vx1 + 30 || q.y < vy0 - 30 || q.y > vy1 + 30) return; drawMarker(q.x, q.y, 16, q.c, t, 'M'); g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 3; g.strokeText(q.n, q.x, q.y - 26); g.fillText(q.n, q.x, q.y - 26); g.fillStyle = q.c; g.strokeText(q.sub + (lvl(q.id) ? ' ур.' + (lvl(q.id) + 1) : ''), q.x, q.y - 17); g.fillText(q.sub + (lvl(q.id) ? ' ур.' + (lvl(q.id) + 1) : ''), q.x, q.y - 17); });
    if(MS){
      var m = MS;
      if(m.type === 'taxi' || m.type === 'courier'){ var tp = m.stage === 0 ? m.A : m.B; drawMarker(tp.x, tp.y, 24, m.stage === 0 ? '#ffd23f' : '#4ad07a', t, m.type === 'taxi' ? (m.stage === 0 ? '↑' : '⚑') : (m.stage === 0 ? '▣' : '⚑')); }
      else if(m.type === 'steal' && m.stage === 1) drawMarker(m.D.x, m.D.y, 30, '#4ad07a', t, '⚑');
      else if(m.type === 'race'){ var c1 = m.cps[m.ci], c2 = m.cps[m.ci + 1]; if(c2){ g.globalAlpha = .45; drawMarker(c2.x, c2.y, 30, '#ffffff', t); g.globalAlpha = 1; } drawMarker(c1.x, c1.y, 44, '#4ac8ff', t, String(m.ci + 1)); }
    }
    /* машины: сначала сгоревшие и припаркованные, затем остальные */
    var vis = function(o, r){ return o.x > vx0 - r && o.x < vx1 + r && o.y > vy0 - r && o.y < vy1 + r; };
    cars.forEach(function(c){ if(vis(c, 40) && (c.dead || c.md === 'park')) drawCar(c); });
    cars.forEach(function(c){ if(vis(c, 40) && !(c.dead || c.md === 'park')) drawCar(c); });
    peds.forEach(function(p){ if(vis(p, 30) && p.state === 'ko') drawPed(p); });
    peds.forEach(function(p){ if(vis(p, 30) && p.state !== 'ko') drawPed(p); });
    if(!P.car && mode !== 'dead'){
      g.fillStyle = '#ff4fa8'; g.beginPath(); g.moveTo(P.x, P.y - 17); g.lineTo(P.x - 4, P.y - 23); g.lineTo(P.x + 4, P.y - 23); g.fill();
      drawCat(P.x, P.y, P.a, '#e8923a', '#ff4fa8', P.walkT, {punch: P.punchT > 0});
    } else if(!P.car){ drawPed({x: P.x, y: P.y, a: P.a, state: 'ko', shirt: '#ff4fa8', fur: '#e8923a'}); }
    /* цель-стрелка над машиной задания */
    if(MS && MS.car && !MS.car.dead && (MS.stage === 0 || MS.type === 'hit') && MS.car !== P.car){ var tc = MS.car, by2 = Math.sin(t * 6) * 3; g.fillStyle = MS.type === 'hit' ? '#ff4a4a' : '#ffd23f'; g.beginPath(); g.moveTo(tc.x, tc.y - 20 + by2); g.lineTo(tc.x - 8, tc.y - 32 + by2); g.lineTo(tc.x + 8, tc.y - 32 + by2); g.closePath(); g.fill(); }
    parts.forEach(function(p){ if(!vis(p, 20)) return; g.globalAlpha = Math.max(0, p.l / p.m) * .85; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r * (1 + (1 - p.l / p.m) * .6), 0, TAU); g.fill(); }); g.globalAlpha = 1;
    for(j = j0; j <= j1; j++) for(i = i0; i <= i1; i++){ blocks[j * N + i].palms.forEach(function(pm){ drawPalm(pm.x, pm.y, t); }); }
    g.font = 'bold 12px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    ftx.forEach(function(f){ g.globalAlpha = Math.min(1, f.l * 2); g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 3; g.strokeText(f.s, f.x, f.y); g.fillStyle = f.c; g.fillText(f.s, f.x, f.y); }); g.globalAlpha = 1;
  }
  function drawNight(dark, z, shx, shy){
    var Kz = K * z, sxw = function(x){ return ((x - cam.x) * z + VW / 2 + shx) * K; }, syw = function(y){ return ((y - cam.y) * z + VH / 2 + shy) * K; };
    lg.setTransform(1, 0, 0, 1, 0, 0); lg.globalCompositeOperation = 'source-over'; lg.clearRect(0, 0, lc.width, lc.height); lg.fillStyle = 'rgba(8,4,38,' + dark + ')'; lg.fillRect(0, 0, lc.width, lc.height);
    lg.globalCompositeOperation = 'destination-out';
    var spot = function(x, y, r, a){ var sx2 = sxw(x), sy2 = syw(y), rr = r * Kz; if(sx2 < -rr || sx2 > lc.width + rr || sy2 < -rr || sy2 > lc.height + rr) return; var gr = lg.createRadialGradient(sx2, sy2, 0, sx2, sy2, rr); gr.addColorStop(0, 'rgba(0,0,0,' + a + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)'); lg.fillStyle = gr; lg.fillRect(sx2 - rr, sy2 - rr, rr * 2, rr * 2); };
    var vx0 = cam.x - VW / 2 / z - 90, vx1 = cam.x + VW / 2 / z + 90, vy0 = cam.y - VH / 2 / z - 90, vy1 = cam.y + VH / 2 / z + 90;
    blocks.forEach(function(b){ if(b.x > vx1 || b.x + BS < vx0 || b.y > vy1 || b.y + BS < vy0) return; b.lamps.forEach(function(l){ spot(l.x, l.y, 78, .95); }); });
    cars.forEach(function(c){ if(c.x < vx0 || c.x > vx1 || c.y < vy0 || c.y > vy1 || c.dead) return; var ca = Math.cos(c.a), sa = Math.sin(c.a); spot(c.x, c.y, 34, .7); if(c.drv){ spot(c.x + ca * 34, c.y + sa * 34, 46, .85); spot(c.x + ca * 70, c.y + sa * 70, 54, .8); } if(c.fire) spot(c.x, c.y, 70, .9); });
    spot(P.x, P.y, 40, .6);
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(lc, 0, 0);
    g.save(); g.globalCompositeOperation = 'lighter';
    blocks.forEach(function(b){ if(b.x > vx1 || b.x + BS < vx0 || b.y > vy1 || b.y + BS < vy0) return; b.lamps.forEach(function(l){ var sx2 = sxw(l.x), sy2 = syw(l.y), rr = 30 * Kz, gr = g.createRadialGradient(sx2, sy2, 0, sx2, sy2, rr); gr.addColorStop(0, 'rgba(255,214,130,' + (.28 * dark / .7) + ')'); gr.addColorStop(1, 'rgba(255,214,130,0)'); g.fillStyle = gr; g.fillRect(sx2 - rr, sy2 - rr, rr * 2, rr * 2); }); });
    g.restore();
  }

  /* ---------- интерфейс ---------- */
  function txt(s, x, y, size, col, al){ g.font = 'bold ' + size + 'px monospace'; g.textAlign = al || 'left'; g.textBaseline = 'middle'; g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,0,0,.78)'; g.strokeText(s, x, y); g.fillStyle = col || '#fff'; g.fillText(s, x, y); }
  function fmtT(s){ s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); }
  function drawBtn(b, label, sub, alpha, col){
    g.save(); g.globalAlpha = alpha; g.fillStyle = col || 'rgba(255,79,168,.45)'; g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.5; g.stroke();
    g.restore(); g.globalAlpha = Math.max(.5, alpha); txt(label, b.x, b.y - (sub ? 3 : 0), b.r > 30 ? 12 : 10, '#fff', 'center'); if(sub) txt(sub, b.x, b.y + 9, 8, '#ffe8f4', 'center'); g.globalAlpha = 1;
  }
  function drawHUD(t){
    var i, mx = 8, my = 8, ms = 88, half = 44;
    /* миникарта */
    g.save(); rp(mx, my, ms, ms, 10); g.clip(); g.fillStyle = '#0f6a9a'; g.fillRect(mx, my, ms, ms);
    try{ g.drawImage(mm, P.x * MMS - half, P.y * MMS - half, ms, ms, mx, my, ms, ms); }catch(e){}
    var mp = function(wx, wy){ return [mx + half + (wx - P.x) * MMS, my + half + (wy - P.y) * MMS]; };
    var dot = function(wx, wy, r, col, clampIt){ var p = mp(wx, wy), x = p[0], y = p[1]; if(clampIt){ x = cl(x, mx + 4, mx + ms - 4); y = cl(y, my + 4, my + ms - 4); } else if(x < mx || x > mx + ms || y < my || y > my + ms) return; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
    if(!MS) GIVERS.forEach(function(q){ dot(q.x, q.y, 3, q.c, false); });
    FISH.forEach(function(f){ if(G.fish.indexOf(f.id) < 0) dot(f.x, f.y, 1.6, '#ffd23f', false); });
    cars.forEach(function(c){ if(c.md === 'cop') dot(c.x, c.y, 3, Math.floor(t * 6) % 2 ? '#ff4a4a' : '#4a7aff', false); else if(c.tgt) dot(c.x, c.y, 3, '#ffd23f', false); });
    peds.forEach(function(p){ if(p.cop) dot(p.x, p.y, 2, '#6a9aff', false); });
    var mt = missionTarget(); if(mt) dot(mt.x, mt.y, 4 + Math.sin(t * 8), '#ffd23f', true);
    var pa = P.car ? P.car.a : P.a, pp = mp(P.x, P.y); g.save(); g.translate(pp[0], pp[1]); g.rotate(pa); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(5, 0); g.lineTo(-4, -3.6); g.lineTo(-2, 0); g.lineTo(-4, 3.6); g.closePath(); g.fill(); g.restore();
    g.restore(); g.strokeStyle = '#ff4fa8'; g.lineWidth = 2.5; rp(mx, my, ms, ms, 10); g.stroke();
    /* здоровье */
    g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(8, 100, 88, 7); g.fillStyle = P.hp > 35 ? '#4ad07a' : '#ff4a4a'; g.fillRect(8, 100, 88 * cl(P.hp / 100, 0, 1), 7);
    if(P.car){ g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(8, 109, 88, 5); g.fillStyle = P.car.hp > P.car.T.hp * .35 ? '#ffb43a' : '#ff4a4a'; g.fillRect(8, 109, 88 * cl(P.car.hp / P.car.T.hp, 0, 1), 5); }
    /* деньги и розыск */
    txt('$' + G.cash, 316, 22, 19, '#7cf0a0', 'right');
    var fl = stars > 0 && copCool < 1 && Math.floor(t * 5) % 2;
    for(i = 0; i < 5; i++) txt('★', 316 - (4 - i) * 16 + 4, 44, 16, i < stars ? (fl ? '#ff6a6a' : '#ffd23f') : 'rgba(255,255,255,.28)', 'right');
    if(radio > 0 && P.car) txt('♪ ' + STATIONS[radio].n, 316, 62, 10, '#ff9ae0', 'right');
    /* задание */
    if(MS){
      g.fillStyle = 'rgba(0,0,0,.5)'; rp(8, 120, 196, 46, 8); g.fill(); g.fillStyle = MS.col; g.fillRect(8, 124, 3, 38);
      txt(MS.title, 17, 132, 11, MS.col); txt(objLine(), 17, 148, 10, '#fff');
      if(MS.run) txt(fmtT(MS.left), 198, 132, 13, MS.left < 10 && Math.floor(t * 4) % 2 ? '#ff6a6a' : '#fff', 'right');
      var tg = missionTarget();
      if(tg && mode === 'play'){
        var sxp = (tg.x - cam.x) * cam.z + VW / 2, syp = (tg.y - cam.y) * cam.z + VH / 2;
        if(sxp < 14 || sxp > VW - 14 || syp < 120 || syp > VH - 150){
          var ex = cl(sxp, 22, VW - 22), ey = cl(syp, 130, VH - 160), an = Math.atan2(syp - ey, sxp - ex);
          if(sxp > 14 && sxp < VW - 14 && syp > 120 && syp < VH - 150){ } else {
            g.save(); g.translate(ex, ey); g.rotate(Math.atan2(tg.y - cam.y, tg.x - cam.x)); g.fillStyle = '#ffd23f'; g.strokeStyle = 'rgba(0,0,0,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(12, 0); g.lineTo(-7, -9); g.lineTo(-3, 0); g.lineTo(-7, 9); g.closePath(); g.stroke(); g.fill(); g.restore();
            txt(Math.round(hyp(tg.x - P.x, tg.y - P.y) / 10) + 'м', ex, ey + (ey > VH / 2 ? -18 : 18), 9, '#ffd23f', 'center');
          }
        }
      }
    }
    /* тосты */
    toasts.forEach(function(q, k){ g.globalAlpha = Math.min(1, q.l * 2.5); txt(q.t, VW / 2, 188 + k * 19, 13, q.c, 'center'); }); g.globalAlpha = 1;
    /* субтитры */
    if(subs.length){
      var s0 = subs[0], words = s0.t.split(' '), lines = [], cur = ''; g.font = 'bold 11px monospace';
      words.forEach(function(w){ if(g.measureText(cur + ' ' + w).width > 300){ lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }); lines.push(cur);
      var hh = 20 + lines.length * 14; g.fillStyle = 'rgba(0,0,0,.62)'; rp(20, 418 - hh / 2 + 10, 320, hh, 8); g.fill();
      txt(s0.w + ':', 28, 418 - hh / 2 + 21, 10, '#ffd23f'); lines.forEach(function(ln, k){ txt(ln, 28, 418 - hh / 2 + 35 + k * 14, 11, '#fff'); });
    } else if(!P.car && sessT < 40 && G.played < 90 && !MS && mode === 'play'){ txt('Подойди к розовой машине и нажми «ВОЙТИ»', VW / 2, 440, 11, '#fff', 'center'); }
    /* большой баннер */
    if(banner){ g.globalAlpha = Math.min(1, banner.l * 2); txt(banner.t, VW / 2, 260, 22, banner.c || '#fff', 'center'); txt(banner.s, VW / 2, 288, 17, '#fff', 'center'); g.globalAlpha = 1; }
    if(bust > 0 && mode === 'play'){ g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(100, 330, 160, 9); g.fillStyle = '#4a7aff'; g.fillRect(100, 330, 160 * bust, 9); txt('АРЕСТ!', VW / 2, 320, 12, '#9ab8ff', 'center'); }
    /* управление */
    var sd = hyp(inp.x, inp.y);
    if(stick.id >= 0){ g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 3; g.beginPath(); g.arc(stick.ox, stick.oy, 46, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,79,168,.55)'; g.beginPath(); g.arc(stick.x, stick.y, 20, 0, TAU); g.fill(); }
    else { g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2.5; g.beginPath(); g.arc(84, 568, 42, 0, TAU); g.stroke(); txt(P.car ? '▲ газ' : '', 84, 530, 9, 'rgba(255,255,255,.5)', 'center'); txt(P.car ? '▼ тормоз' : '', 84, 606, 9, 'rgba(255,255,255,.5)', 'center'); txt('◀ ▶', 84, 568, 12, 'rgba(255,255,255,.4)', 'center'); }
    drawBtn(BTN.A, P.car ? 'ВЫЙТИ' : 'ВОЙТИ', 'E', P.car || nearCar() ? .85 : .4);
    drawBtn(BTN.B, P.car ? 'РУЧНИК' : 'УДАР', 'ПРОБЕЛ', .75, 'rgba(74,200,255,.4)');
    drawBtn(BTN.C, P.car ? 'БИП' : 'МЯУ', 'H', .75, 'rgba(255,210,63,.4)');
    drawBtn(BTN.M, '☰', '', .8, 'rgba(0,0,0,.5)'); drawBtn(BTN.R, '♪', '', P.car ? .85 : .4, 'rgba(0,0,0,.5)');
    if(P.car) txt(Math.round(hyp(P.car.vx, P.car.vy) * .5) + ' км/ч', VW / 2, 622, 11, '#fff', 'center');
    /* заставки */
    if(mode !== 'play'){
      var dd = cl(1 - modeT / 3.4, 0, 1); g.fillStyle = mode === 'dead' ? 'rgba(90,0,10,' + (.35 + dd * .3) + ')' : 'rgba(0,20,80,' + (.35 + dd * .3) + ')'; g.fillRect(0, 0, VW, VH);
      txt(mode === 'dead' ? 'ВЫБЫЛ' : 'ПОЙМАН', VW / 2, 300, 40, mode === 'dead' ? '#ff6a6a' : '#7aa8ff', 'center'); txt('штраф -$' + modeF, VW / 2, 340, 14, '#fff', 'center');
    }
    if(intro > 0){ g.globalAlpha = cl(intro / 1.2, 0, 1); txt('GTA 6', VW / 2, 250, 44, '#ff4fa8', 'center'); txt('VICE CITY', VW / 2, 290, 22, '#4ae8ff', 'center'); g.globalAlpha = 1; }
    if(paused){
      g.fillStyle = 'rgba(6,4,20,.82)'; g.fillRect(0, 0, VW, VH); txt('ПАУЗА', VW / 2, 200, 28, '#ff4fa8', 'center');
      var ph = Math.floor((tod % 300) / 300 * 24), items = [['ПРОДОЛЖИТЬ', 270], ['ВЫЙТИ В КОМНАТУ', 350], ['РАДИО: ' + STATIONS[radio].n, 430]];
      items.forEach(function(it, k){ g.fillStyle = k === 1 ? 'rgba(200,60,80,.6)' : 'rgba(255,79,168,.35)'; rp(70, it[1], 220, 56, 12); g.fill(); g.strokeStyle = '#ff4fa8'; g.lineWidth = 2; g.stroke(); txt(it[0], VW / 2, it[1] + 28, 13, '#fff', 'center'); });
      var done = 0; for(var k2 in G.done) done += G.done[k2];
      txt('Заданий: ' + done + '   Рыбок: ' + G.fish.length + '/14', VW / 2, 520, 12, '#ffe8f4', 'center'); txt('Время суток: ' + ph + ':00', VW / 2, 540, 11, '#aaa', 'center');
      txt('WASD/стрелки · E вход · Пробел удар/ручник · H сигнал · R радио', VW / 2, 590, 8, '#999', 'center');
    }
  }
  function render(){
    var t = sessT; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#0b0a1a'; g.fillRect(0, 0, cv.width, cv.height);
    var z = cam.z, shx = shake > 0 ? rnd(-1, 1) * shake * 7 : 0, shy = shake > 0 ? rnd(-1, 1) * shake * 7 : 0;
    g.setTransform(K * z, 0, 0, K * z, K * (VW / 2 - cam.x * z + shx), K * (VH / 2 - cam.y * z + shy));
    var hw = VW / 2 / z + 50, hh = VH / 2 / z + 50;
    drawWorld(cam.x - hw, cam.y - hh, cam.x + hw, cam.y + hh, t);
    var d = .5 - .5 * Math.cos(tod / 300 * TAU), dark = cl((d - .35) * 1.15, 0, .72);
    if(dark > .03) drawNight(dark, z, shx, shy);
    g.setTransform(K, 0, 0, K, 0, 0); drawHUD(t);
  }

  /* ---------- запуск и выход ---------- */
  var last = performance.now(), raf = 0, closed = false;
  function frame(now){
    if(closed) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    try{ if(!paused) update(dt); render(); audTick(); }catch(e){ if(!frame.err){ frame.err = 1; console.error('GTA', e); } }
    raf = requestAnimationFrame(frame);
  }
  function closeGame(){
    if(closed) return; closed = true; cancelAnimationFrame(raf);
    window.removeEventListener('keydown', kd, true); window.removeEventListener('keyup', ku, true); audStop(); root.remove(); HM.menu = false;
    G.played = (G.played || 0) + sessT; G.best = Math.max(G.best || 0, G.cash);
    if(sessT > 20){
      game.needs.fatigue = cl01(game.needs.fatigue + Math.min(25, sessT / 12)); game.needs.thirst = cl01(game.needs.thirst + Math.min(12, sessT / 25));
      addMin(Math.min(120, 10 + Math.floor(sessT / 5))); sayHm('GTA 6: в кармане $' + G.cash + (earned ? ' (+$' + earned + ')' : '') + '. Глаза уже квадратные!', 4.5);
    }
    saveG();
  }
  (function init(){
    P.x = hotel.x + 138; P.y = hotel.y + BS - 17; P.a = 0;
    var sc = mkCar('sport', hotel.x + 170, hotel.y + BS - 17, 0, 'park', '#ff4fa8');
    cam.x = P.x; cam.y = P.y; cam.z = 1.6;
    for(var k = 0; k < 12; k++) spawnTraffic(null, null, 170, 700);
    for(var q = 0; q < 20; q++) spawnPedNear(170, 600);
  })();
  /*GTADBG*/
  raf = requestAnimationFrame(frame);
}
