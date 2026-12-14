/* ===================== ВИД ИЗНУТРИ: за рулём и в автобусе (от первого лица) ===================== */
/* Дорога считается в перспективе (как на автодроме): камера внутри машины/автобуса, слева тротуар с прохожими котятами,
   впереди и встречно трафик. Старый вид сбоку остаётся для посадки, высадки и пешей прогулки. */
var PV = {F: 360, HY: 282, cx: 0, ch: 1.15};
var PV_CARS = ['#c8503a', '#3a6ac8', '#e8e0d0', '#5a5a66', '#2f8a5a', '#d8a030', '#8a4a9a', '#2a2a30'];
var PV_WALL = ['#9a4a38', '#c8a060', '#6a7a9a', '#d8c8a8', '#4a8a8a', '#8a5a7a', '#b0825a'];
var PV_SIGNS = ['ЛАВКА', 'КНИГИ', 'КОФЕ', 'ПЕКАРНЯ', 'АПТЕКА', 'РЫБА', 'ЦВЕТЫ', 'МОЛОКО'];
function pcol(c){ if(c.charAt(0) === '#') return hex2rgb(c); var m = c.match(/\d+/g); return [+m[0], +m[1], +m[2]]; }
function pmix(a, b, t){ var x = pcol(a), y = pcol(b); t = Math.max(0, Math.min(1, t)); return 'rgb(' + Math.round(x[0] + (y[0] - x[0]) * t) + ',' + Math.round(x[1] + (y[1] - x[1]) * t) + ',' + Math.round(x[2] + (y[2] - x[2]) * t) + ')'; }
/* повороты дороги при ручном вождении: боковой сдвиг мира на дальности z (PV.bends = [[от, до, кривизна], ...] относительно машины, PV.psi = угол машины к дороге) */
function pBend(z){ var o = -(PV.psi || 0) * z, B = PV.bends, i, a, b; for(i = 0; i < B.length; i++){ a = B[i][0]; if(z <= a) continue; b = B[i][1]; o += B[i][2] * .5 * ((z - a) * (z - a) - (z > b ? (z - b) * (z - b) : 0)); } return o; }
function pPt(x, y, z){ return [W / 2 + (x - PV.cx + (PV.bends ? pBend(z) : 0)) * PV.F / z, PV.HY + (PV.ch - y) * PV.F / z]; }
function pPoly(col, a){ ctx.fillStyle = col; ctx.beginPath(); for(var i = 0; i < a.length; i++){ if(i) ctx.lineTo(a[i][0], a[i][1]); else ctx.moveTo(a[i][0], a[i][1]); } ctx.closePath(); ctx.fill(); }
function pWall(xw, y1, y2, za, zb, col){ if(zb < .7) return; if(za < .7) za = .7; pPoly(col, [pPt(xw, y1, za), pPt(xw, y2, za), pPt(xw, y2, zb), pPt(xw, y1, zb)]); }
function pFace(xa, xb, y1, y2, z, col){ if(z < .7) return; pPoly(col, [pPt(xa, y1, z), pPt(xa, y2, z), pPt(xb, y2, z), pPt(xb, y1, z)]); }
function pFlat(xa, xb, y, za, zb, col){ if(zb < .7) return; if(za < .7) za = .7; pPoly(col, [pPt(xa, y, za), pPt(xb, y, za), pPt(xb, y, zb), pPt(xa, y, zb)]); }
function pSign(txt, xa, xb, y1, y2, z, bg, fg){
  if(z < 1.2) return; pFace(xa, xb, y1, y2, z, bg);
  var c = pPt((xa + xb) / 2, (y1 + y2) / 2, z), sz = Math.round((y2 - y1) * PV.F / z * .55);
  if(sz >= 6){ ctx.font = 'bold ' + sz + 'px "Courier New",monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = fg; ctx.fillText(txt, c[0], c[1] + 1); }
}
/* прохожий котёнок: спиной (идёт от нас) или лицом (идёт навстречу) */
/* голова пассажира в салоне автобуса (над спинкой) */
function povHead(sx, sy, sc, k){
  ctx.fillStyle = k.cl; rr(sx - .24 * sc, sy + .1 * sc, .48 * sc, .3 * sc, .08 * sc); ctx.fill();
  ctx.fillStyle = k.f; ctx.beginPath(); ctx.arc(sx, sy, .2 * sc, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(sx - .19 * sc, sy - .06 * sc); ctx.lineTo(sx - .15 * sc, sy - .24 * sc); ctx.lineTo(sx - .03 * sc, sy - .15 * sc); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(sx + .19 * sc, sy - .06 * sc); ctx.lineTo(sx + .15 * sc, sy - .24 * sc); ctx.lineTo(sx + .03 * sc, sy - .15 * sc); ctx.closePath(); ctx.fill();
  ctx.fillStyle = k.ac; if(k.a === 'scarf') ctx.fillRect(sx - .2 * sc, sy + .12 * sc, .4 * sc, .07 * sc); else{ ctx.beginPath(); ctx.arc(sx, sy - .02 * sc, .2 * sc, Math.PI, 0); ctx.fill(); }
}

/* ---- улица в перспективе ---- */
var PV_TX = {};
function pTex(txt, fg){
  var k = txt + fg, c = PV_TX[k]; if(c) return c;
  c = document.createElement('canvas'); c.width = Math.max(120, txt.length * 36); c.height = 56;
  var x = c.getContext('2d'); x.font = 'bold 40px "Trebuchet MS",Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 5; x.lineJoin = 'round';
  x.strokeStyle = 'rgba(20,10,5,.55)'; x.strokeText(txt, c.width / 2, 30); x.fillStyle = fg; x.fillText(txt, c.width / 2, 29); PV_TX[k] = c; return c;
}
/* вывеска, приклеенная к стене: доска и текст идут в перспективе вместе с фасадом (текст режется на полоски по длине стены) */
function pWallText(txt, side, xw, y1, y2, zc, len, bg, fg, fz){
  var za = zc - len / 2, zb = zc + len / 2, N = 16, i, tx, zA, zB, zl, zr, xl, xr, ytl, ytr, ybl, ybr, u0, u1, swp, a;
  if(zb < 1) return;
  pWall(xw, y1, y2, za, zb, bg); pWall(xw, y2 - .09, y2, za, zb, 'rgba(255,240,200,.38)'); pWall(xw, y1, y1 + .09, za, zb, 'rgba(0,0,0,.28)');
  if(zc > 75 || y2 <= y1) return;
  tx = pTex(txt, fg); ctx.save(); ctx.globalAlpha = Math.max(.2, 1 - fz * .75);
  for(i = 0; i < N; i++){
    zA = za + (zb - za) * i / N; zB = za + (zb - za) * (i + 1) / N; zl = Math.max(zA, .9); zr = zB; if(zr <= .9) continue;
    var pl = pPt(xw, y2, zl), pr = pPt(xw, y2, zr), bl = pPt(xw, y1, zl), br = pPt(xw, y1, zr);
    u0 = side < 0 ? (zl - za) / len : (zb - zl) / len; u1 = side < 0 ? (zr - za) / len : (zb - zr) / len;
    var xA = Math.min(pl[0], pr[0]), xB = Math.max(pl[0], pr[0]); if(xB < -10 || xA > W + 10) continue;
    var uu0 = Math.min(u0, u1), uu1 = Math.max(u0, u1); swp = (uu1 - uu0) * tx.width; if(swp < .5) continue;
    var L = pl[0] <= pr[0] ? [pl, bl] : [pr, br], R = pl[0] <= pr[0] ? [pr, br] : [pl, bl], dx = R[0][0] - L[0][0];
    ctx.save(); ctx.transform(dx / swp, (R[0][1] - L[0][1]) / swp, 0, (L[1][1] - L[0][1]) / tx.height, L[0][0], L[0][1]);
    ctx.drawImage(tx, uu0 * tx.width, 0, swp, tx.height, 0, 0, swp + .7 * swp / Math.max(dx, .5), tx.height); ctx.restore();
  }
  ctx.restore();
}
function povDest(d){ return {home: ['ДОМ', '#e8d4a8', '#4a8a5a', 2], food: ['ПРОДУКТЫ', '#d6d8e2', '#c8403a', 1], cloth: ['ТЦ', '#c8a0c8', '#6a4ac8', 1], gas: ['АЗС', '#d4dccf', '#1f8a4c', 1], work: ['MILK & PAWS', '#9a4a38', '#2a1a10', 3]}[d.mode] || null; }
function povBlock(d, side, n, Du, nf, win, fog, BL){
  var za = n * BL - Du, zb = za + BL, xw = side < 0 ? -9.6 : 11.6, fl = 2 + Math.floor(hr(n, side < 0 ? 32 : 42) * 5), bh = fl * 2.9 + 1, ci = Math.floor(hr(n, side < 0 ? 33 : 43) * PV_WALL.length), i, f, c, zc, lit;
  if(zb < .8 || za > 125) return;
  var fz = Math.min(.8, Math.max(0, zb) / 150), base = mixCol('#0a0c18', PV_WALL[ci], .3 + .7 * (1 - nf)), wc = pmix(base, fog, fz);
  var dep = 16, xo = xw + (side < 0 ? -dep : dep), zn = Math.max(za, .8), sd = side < 0 ? 1 : -1, sw = pmix(mixCol('#05060c', PV_WALL[ci], .2 + .5 * (1 - nf)), fog, fz);
  if(za > .8){
    pPoly(sw, [pPt(xw, 0, za), pPt(xw, bh, za), pPt(xo, bh, za), pPt(xo, 0, za)]);
    for(f = 1; f < fl; f++) for(c = 0; c < 2; c++){ var wx0 = xw + (side < 0 ? -(2.2 + c * 6) : (2.2 + c * 6)), lt = hr(n * 5 + f * 2 + c, side < 0 ? 7 : 8) < (nf > .4 ? .55 : .1); pFace(wx0, wx0 + (side < 0 ? -1.6 : 1.6), f * 2.9 + .55, f * 2.9 + 2, za, pmix(lt ? (nf > .4 ? '#d8b070' : '#cdb890') : mixCol('#121828', '#5a7088', 1 - nf), fog, fz)); }
    pFace(xw, xw + sd * .35, bh - .35, bh, za, pmix(mixCol('#14100c', '#6a5a52', .3 + .7 * (1 - nf)), fog, fz));
    pFace(xw, xw + sd * .22, 0, .5, za, pmix(mixCol('#0a0a10', '#4a4448', .3 + .7 * (1 - nf)), fog, fz));
  }
  pWall(xw, 0, bh, za, zb, wc);
  pWall(xw, 0, .5, za, zb, pmix(mixCol('#0a0a10', '#5a5458', .3 + .7 * (1 - nf)), fog, fz));
  pWall(xw + sd * .35, bh - .35, bh, za, zb, pmix(mixCol('#14100c', '#7a6a62', .3 + .7 * (1 - nf)), fog, fz));
  pWall(xw + sd * .35, bh - .45, bh - .35, za, zb, 'rgba(0,0,0,.22)');
  if(win) pWall(xw, bh, bh + .3, za, zb, pmix('#e6eef8', fog, fz));
  for(f = 1; f < fl; f++) for(c = 0; c < 3; c++){
    zc = za + (c + .5) * BL / 3; lit = hr(n * 7 + f * 3 + c, side < 0 ? 5 : 6) < (nf > .4 ? .6 : .14);
    pWall(xw, f * 2.9 + .55, f * 2.9 + 2, zc - .75, zc + .75, pmix(lit ? (nf > .4 ? '#ffd98a' : '#f1d9a8') : mixCol('#1a2236', '#8aa8c4', 1 - nf), fog, fz));
    if(win) pWall(xw, f * 2.9 + .5, f * 2.9 + .62, zc - .85, zc + .85, pmix('#eef4fb', fog, fz));
  }
  if(side < 0 && hr(n, 34) < .66){
    pWall(xw, .25, 2.5, za + .8, zb - .8, pmix(nf > .3 ? '#ffd890' : mixCol('#2a3040', '#9ab4c8', 1 - nf * .5), fog, fz));
    for(i = 0; i < 6; i++) pWall(xw, 2.55, 3.05, za + .5 + i * (BL - 1) / 6, za + .5 + (i + 1) * (BL - 1) / 6, pmix(i % 2 ? '#f4f0e8' : ['#c8403a', '#3a6ac8', '#2f8a5a'][n % 3], fog, fz));
    var sg = PV_SIGNS[Math.floor(hr(n, 35) * PV_SIGNS.length)];
    pWallText(sg, side, xw, 3.2, 4.3, za + BL / 2, Math.min(BL - 1.6, .62 * sg.length + .9), pmix(['#6a3a2a', '#2a4a6a', '#3a5a3a'][n % 3], fog, fz * .6), '#fff2d0', fz);
  }else{
    pWall(xw, 0, 2.3, za + BL / 2 - .6, za + BL / 2 + .6, pmix(['#6a3a2a', '#2a4a6a', '#3a5a3a'][n % 3], fog, fz));
    for(c = 0; c < 2; c++){ zc = za + (c ? BL * .82 : BL * .18); pWall(xw, .9, 2.1, zc - .6, zc + .6, pmix(nf > .4 ? '#ffd98a' : mixCol('#1a2236', '#8aa8c4', 1 - nf), fog, fz)); }
  }
}
function povDestBlock(d, Du, nf, win, fog){
  var dd = povDest(d); if(!dd) return;
  var xw = -9.6, Xs = d.pvEnd - 6, za = Xs - Du, zb = za + 24, bh = dd[3] === 2 ? 6.6 : 8.4, fz = Math.min(.8, Math.max(0, zb) / 150), i, c, zc;
  if(zb < .8 || za > 125) return;
  var base = pmix(mixCol('#0a0c18', dd[1], .3 + .7 * (1 - nf)), fog, fz);
  if(za > .8) pPoly(pmix(mixCol('#05060c', dd[1], .2 + .5 * (1 - nf)), fog, fz), [pPt(xw, 0, za), pPt(xw, bh, za), pPt(xw - 16, bh, za), pPt(xw - 16, 0, za)]);
  pWall(xw, 0, bh, za, zb, base); pWall(xw + .35, bh - .4, bh, za, zb, pmix('#4a3a30', fog, fz)); if(win) pWall(xw, bh, bh + .35, za, zb, pmix('#e6eef8', fog, fz));
  var lampc = pmix(nf > .3 ? '#ffd890' : mixCol('#2a3040', '#9ab4c8', 1 - nf * .5), fog, fz);
  if(d.mode === 'home'){
    for(i = 0; i < 2; i++) for(c = 0; c < 3; c++){ zc = za + 3 + c * 7 + i * 0; pWall(xw, 3.3 + i * 0 + (i ? 0 : -2.5), 4.7 + (i ? 0 : -2.5), zc - 1, zc + 1, lampc); }
    pWall(xw, 0, 2.5, za + 11, za + 13.2, pmix('#4a8a5a', fog, fz));
  }else{
    pWall(xw, .3, 3, za + 2, zb - 2, lampc);
    for(i = 0; i < 12; i++) pWall(xw, 3.1, 3.7, za + 1.5 + i * 1.75, za + 1.5 + (i + 1) * 1.75, pmix(i % 2 ? '#f4f0e8' : dd[2], fog, fz));
    if(d.mode === 'cloth') for(c = 0; c < 6; c++) pWall(xw, 5.7, 7.9, za + 2 + c * 3.4, za + 4 + c * 3.4, pmix(nf > .3 ? '#ffe0a0' : '#8aa8c4', fog, fz));
  }
  pWallText(dd[0], -1, xw, d.mode === 'home' ? 5.0 : 3.9, d.mode === 'home' ? 6.0 : 5.3, za + 12, Math.min(20, .8 * dd[0].length + 1.2), pmix(dd[2], fog, fz * .5), '#fff2d0', fz);
}
/* прохожие котята на тротуарах: позиции считаются от времени и пути (отдельная функция, чтобы по ним же считать наезды) */
function pvKits(d, Du, tt){
  var seed = Math.floor(d.c0 || 0), out = [], j;
  for(j = 0; j < 12; j++){
    var run = hr(j + seed, 62) < .25, dir = hr(j + seed, 61) < .5 ? -1 : 1, vs = (run ? 1.9 : .8) * dir, X = (((j * 17.5 + hr(j + seed, 63) * 10 + vs * tt - Du) % 210) + 210) % 210;
    if(X > 2 && X < 110) out.push({z: X, k: 'kit', id: 'k' + j, x: -(5.4 + hr(j + seed, 64) * 3.4), dir: dir, kk: STR_K[j % STR_K.length], ph: tt * (run ? 10 : 6) + j * 1.7, run: run});
  }
  return out;
}
/* ОБЪЁМНАЯ машина: борта, капот/багажник, стёкла, колёса, фары. proj(x, y, глубина) -> [sx, sy], near — каким концом машина повёрнута к камере.
   Работает и для основного вида, и для зеркал (там другая проекция). */
function pvCar3(proj, o, fog, fzs, nf, win, camX, near){
  var kind = o.kind || (o.big ? 'van' : 'car'), isB = kind === 'bus', isV = kind === 'van', big = isB || isV,
      len = o.len || (isB ? 9 : (isV ? 5.6 : 4.2)), w = o.w || (isB ? 2.5 : (isV ? 2.0 : 1.8)), hb = o.h || (isB ? 2.7 : (isV ? 1.95 : .95)),
      x = o.x, xl = x - w / 2, xr = x + w / 2, zn = o.zn != null ? o.zn : o.z - len / 2, front = near === 'front', br = !!o.br, f = len / 4.2, i;
  if(zn + len < .9) return;
  var day = 1 - nf * .6, bc = pcol(o.col);
  function C(k){ k *= day; return pmix('rgb(' + Math.min(255, Math.round(bc[0] * k)) + ',' + Math.min(255, Math.round(bc[1] * k)) + ',' + Math.min(255, Math.round(bc[2] * k)) + ')', fog, fzs); }
  var G = pmix(mixCol('#141a24', '#7a9ab4', 1 - nf * .6), fog, fzs), DK = pmix('#101014', fog, fzs * .6);
  function P(xx, yy, l){ return proj(xx, yy, Math.max(.85, zn + (front ? len - l : l))); }
  var side = camX < xl ? -1 : (camX > xr ? 1 : 0), xs = side < 0 ? xl : xr, lt = side < 0 ? .8 : .66, xc = side < 0 ? xl + .08 : xr - .08, ln = front ? len : 0, dN = Math.max(.85, zn + (front ? 0 : 0)), kpx = Math.abs(proj(1, 0, dN)[0] - proj(0, 0, dN)[0]);
  /* тень */
  pPoly('rgba(0,0,0,.28)', [P(xl - .12, 0, -.1), P(xr + .12, 0, -.1), P(xr + .12, 0, len + .1), P(xl - .12, 0, len + .1)]);
  if(side){
    pPoly(C(lt), [P(xs, .22, 0), P(xs, hb, 0), P(xs, hb, len), P(xs, .22, len)]);
    pPoly(C(lt * 1.18), [P(xs, hb - .08, 0), P(xs, hb, 0), P(xs, hb, len), P(xs, hb - .08, len)]);
    var wl = big ? [1.3, len - 1.3] : [.85 * f, len - .85 * f], wr = big ? .4 : .34;
    wl.forEach(function(l){ pPoly(DK, [P(xs, 0, l - wr), P(xs, big ? .8 : .62, l - wr * .8), P(xs, big ? .8 : .62, l + wr * .8), P(xs, 0, l + wr)]); });
  }
  if(!big){
    var hc = hb + .5, l1 = .8 * f, l2 = 1.5 * f, l3 = 2.95 * f, l4 = 3.55 * f;
    pPoly(C(1.1), [P(xl + .06, hb, 0), P(xr - .06, hb, 0), P(xr - .06, hb, l1), P(xl + .06, hb, l1)]);          // багажник
    pPoly(C(1.12), [P(xl + .06, hb, l4), P(xr - .06, hb, l4), P(xr - .06, hb, len), P(xl + .06, hb, len)]);     // капот
    if(side){
      pPoly(C(lt * .95), [P(xc, hb, l1), P(xc, hc, l2), P(xc, hc, l3), P(xc, hb, l4)]);
      pPoly(G, [P(xc, hb + .05, l1 + .18 * f), P(xc, hc - .05, l2 + .1 * f), P(xc, hc - .05, l3 - .1 * f), P(xc, hb + .05, l4 - .18 * f)]);
      pPoly(C(lt * .9), [P(xc, hb, 2.2 * f - .05), P(xc, hc, 2.2 * f - .05), P(xc, hc, 2.2 * f + .05), P(xc, hb, 2.2 * f + .05)]);
    }
    var lb = front ? l4 : l1, lh = front ? l3 : l2;
    pPoly(G, [P(x - .76, hb, lb), P(x + .76, hb, lb), P(x + .66, hc, lh), P(x - .66, hc, lh)]);                // заднее / лобовое стекло
    pPoly(C(.85), [P(x - .78, hb, lb), P(x - .66, hc, lh), P(x - .6, hc, lh), P(x - .7, hb, lb)]); pPoly(C(.85), [P(x + .78, hb, lb), P(x + .66, hc, lh), P(x + .6, hc, lh), P(x + .7, hb, lb)]);
  }else if(side){
    pPoly(G, [P(xc, hb * .55, .5), P(xc, hb * .88, .5), P(xc, hb * .88, len - .5), P(xc, hb * .55, len - .5)]);
    for(i = 1; i < len / 1.5; i++) pPoly(C(lt * .9), [P(xc, hb * .55, i * 1.5 - .05), P(xc, hb * .88, i * 1.5 - .05), P(xc, hb * .88, i * 1.5 + .05), P(xc, hb * .55, i * 1.5 + .05)]);
    if(isB) pPoly(pmix('#e8b030', fog, fzs), [P(xs, .42, 0), P(xs, .52, 0), P(xs, .52, len), P(xs, .42, len)]);
  }
  /* торец, обращённый к камере */
  pPoly(C(.96), [P(xl, .22, ln), P(xl, hb, ln), P(xr, hb, ln), P(xr, .22, ln)]);
  pPoly(DK, [P(xl, .22, ln), P(xl, .44, ln), P(xr, .44, ln), P(xr, .22, ln)]);
  if(big) pPoly(G, [P(xl + .15, hb * .55, ln), P(xl + .15, hb * .9, ln), P(xr - .15, hb * .9, ln), P(xr - .15, hb * .55, ln)]);
  var y1 = big ? .6 : .56, y2 = big ? .86 : .78, pl;
  if(!front){
    var lc = br ? '#ff4a3a' : (nf > .3 ? '#e03a30' : '#9a2a24');
    pPoly(lc, [P(xl + .08, y1, ln), P(xl + .08, y2, ln), P(xl + .42, y2, ln), P(xl + .42, y1, ln)]); pPoly(lc, [P(xr - .42, y1, ln), P(xr - .42, y2, ln), P(xr - .08, y2, ln), P(xr - .08, y1, ln)]);
    if(br || nf > .3){ pl = P(xl + .25, (y1 + y2) / 2, ln); GL(pl[0], pl[1], (br ? 1.7 : 1.0) * kpx, br ? .5 : .26, '255,60,40'); pl = P(xr - .25, (y1 + y2) / 2, ln); GL(pl[0], pl[1], (br ? 1.7 : 1.0) * kpx, br ? .5 : .26, '255,60,40'); }
    pPoly('#e8e4d0', [P(x - .24, .46, ln), P(x - .24, .58, ln), P(x + .24, .58, ln), P(x + .24, .46, ln)]);
  }else{
    pPoly(DK, [P(x - .38, .48, ln), P(x - .38, .72, ln), P(x + .38, .72, ln), P(x + .38, .48, ln)]);
    pPoly('#fff4b0', [P(xl + .1, y1, ln), P(xl + .1, y2, ln), P(xl + .46, y2, ln), P(xl + .46, y1, ln)]); pPoly('#fff4b0', [P(xr - .46, y1, ln), P(xr - .46, y2, ln), P(xr - .1, y2, ln), P(xr - .1, y1, ln)]);
    pl = P(xl + .28, (y1 + y2) / 2, ln); GL(pl[0], pl[1], (1.2 + nf * 1.8) * kpx, .22 + nf * .45, '255,240,170'); pl = P(xr - .28, (y1 + y2) / 2, ln); GL(pl[0], pl[1], (1.2 + nf * 1.8) * kpx, .22 + nf * .45, '255,240,170');
  }
}
function povStreet(d, Du, v, F, ch, cx, sk, nf, win, wx, hh, honk, acc){
  PV.F = F; PV.cx = cx; PV.ch = ch; PV.t = (d.man && d.man.on) ? d.man.tt : d.t; var HY = PV.HY, i, j, n, m, z, z1, z2, fog = sk[1], tt = PV.t, BL = 12, S = [], g;
  g = ctx.createLinearGradient(0, 0, 0, HY + 10); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); ctx.fillStyle = g; ctx.fillRect(-8, -8, W + 16, HY + 18);
  if(nf > .3){ ctx.fillStyle = 'rgba(255,255,255,' + (nf * .85) + ')'; for(i = 0; i < 34; i++) ctx.fillRect(hr(i, 5) * W, hr(i, 6) * (HY - 60), 1 + (i % 5 === 0 ? 1 : 0), 1 + (i % 5 === 0 ? 1 : 0)); }
  var cloudy = wx.n !== 'Ясно';
  if(nf < .55){ GL(W * .72, HY - 120, 120, .4 * (1 - nf), '255,236,180'); ctx.fillStyle = 'rgba(255,248,214,' + (.95 * (1 - nf)) + ')'; ctx.beginPath(); ctx.arc(W * .72, HY - 120, 15, 0, 7); ctx.fill(); }
  else{ GL(W * .26, HY - 150, 90, .3 * nf, '200,216,255'); ctx.fillStyle = 'rgba(236,240,255,' + (.9 * nf) + ')'; ctx.beginPath(); ctx.arc(W * .26, HY - 150, 12, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(30,40,80,' + (.9 * nf) + ')'; ctx.beginPath(); ctx.arc(W * .26 + 5, HY - 154, 10, 0, 7); ctx.fill(); }
  if(nf > .1 && nf < .9){ var wm = Math.sin(nf * Math.PI); g = ctx.createLinearGradient(0, HY - 90, 0, HY + 4); g.addColorStop(0, 'rgba(255,150,80,0)'); g.addColorStop(1, 'rgba(255,160,90,' + (.55 * wm) + ')'); ctx.fillStyle = g; ctx.fillRect(0, HY - 90, W, 96); }
  ctx.fillStyle = cloudy ? 'rgba(' + (nf > .5 ? '40,50,80' : '190,200,220') + ',.45)' : 'rgba(255,255,255,' + (.3 * (1 - nf)) + ')';
  for(i = 0; i < 6; i++){ var cxx = ((hr(i, 8) * (W + 160) - tt * (3 + i)) % (W + 160) + W + 160) % (W + 160) - 80, cyy = 40 + hr(i, 9) * 110; ctx.beginPath(); ctx.ellipse(cxx, cyy, 44 + hr(i, 10) * 30, 10 + hr(i, 11) * 6, 0, 0, 7); ctx.ellipse(cxx + 22, cyy - 7, 26, 9, 0, 0, 7); ctx.fill(); }
  for(i = 0; i < 16; i++){ var bx = i * 24 - 14 + hr(i, 12) * 10, bhh = 22 + hr(i, 13) * 66; ctx.fillStyle = pmix(nf > .5 ? '#0c1020' : '#8a9ab8', fog, .5); ctx.fillRect(bx, HY - bhh, 16 + hr(i, 14) * 14, bhh + 2); if(nf > .4){ ctx.fillStyle = 'rgba(255,214,130,.6)'; for(j = 0; j < 3; j++) if(hr(i * 3 + j, 15) < .5) ctx.fillRect(bx + 4 + j * 5, HY - bhh + 8 + hr(i + j, 16) * (bhh - 14), 2, 2); } }
  ctx.fillStyle = win ? mixCol('#3a4466', '#e6eef8', 1 - nf) : mixCol('#14281e', '#5a8a5a', 1 - nf); ctx.fillRect(-8, HY, W + 16, H - HY + 8);
  var cRoad = mixCol('#14161e', win ? '#4c505e' : '#565a66', 1 - nf), cWalk = mixCol('#2a3048', win ? '#d4deec' : '#9a9aa4', 1 - nf), cCurb = mixCol('#22262e', '#8a8e9a', 1 - nf), N = (d.man && d.man.on) ? 40 : 22, zN = 1.5, zF = 150;
  for(j = N - 1; j >= 0; j--){
    z1 = zF * Math.pow(zN / zF, j / N); z2 = zF * Math.pow(zN / zF, (j + 1) / N); var fz = Math.min(.9, Math.pow(z2 / 150, .8)), cr = pmix(cRoad, fog, fz), cw = pmix(cWalk, fog, fz);
    pFlat(-4.5, 4.5, 0, z2, z1, cr); pFlat(-9.6, -4.5, .16, z2, z1, cw); pFlat(4.5, 11.6, .16, z2, z1, cw); pWall(-4.5, 0, .16, z2, z1, pmix(cCurb, fog, fz)); pWall(4.5, 0, .16, z2, z1, pmix(cCurb, fog, fz));
    pFlat(1.35, 1.45, 0, z2, z1, pmix('#e6c04a', fog, fz)); pFlat(1.55, 1.65, 0, z2, z1, pmix('#e6c04a', fog, fz));
    pFlat(-4.35, -4.23, 0, z2, z1, pmix('#e8eaf0', fog, fz)); pFlat(4.23, 4.35, 0, z2, z1, pmix('#e8eaf0', fog, fz));
  }
  for(m = Math.floor(Du / 7); m < Math.floor((Du + 120) / 7); m++){ z1 = m * 7 - Du; if(z1 < .7 || z1 > 110) continue; pFlat(-1.56, -1.44, 0, z1, z1 + 3, pmix('#e8eaf0', fog, Math.min(.9, z1 / 150))); }
  for(m = Math.floor((Du - 20) / 60); m < Math.floor((Du + 110) / 60); m++){ z1 = m * 60 + 30 - Du - 1.5; if(z1 < .7 || z1 > 100) continue; for(i = 0; i < 9; i++) pFlat(-4.2 + i * 1.05, -4.2 + i * 1.05 + .55, 0, z1, z1 + 3, pmix('#eef1f6', fog, Math.min(.9, z1 / 150))); }
  for(m = Math.floor(Du / 2.2); m < Math.floor((Du + 46) / 2.2); m++){ z1 = m * 2.2 - Du; if(z1 < .8) continue; var jc = pmix(mixCol('#1a2036', win ? '#9aa8c0' : '#6a6a74', 1 - nf), fog, Math.min(.9, z1 / 150)); pFlat(-9.6, -4.5, .17, z1, z1 + .06, jc); pFlat(4.5, 11.6, .17, z1, z1 + .06, jc); }
  pvGround(d, Du, fog);
  if(d.man && d.man.on) manGround(d, Du, fog);
  var nA = Math.floor(Du / BL) - 1, nB = Math.floor((Du + 125) / BL);
  for(n = nB; n >= nA; n--){ povBlock(d, 1, n, Du, nf, win, fog, BL); povBlock(d, -1, n, Du, nf, win, fog, BL); }
  povDestBlock(d, Du, nf, win, fog);
  for(m = Math.floor((Du - 4) / 16); m < Math.floor((Du + 126) / 16); m++){ z = m * 16 + 4 - Du; if(z > 1 && z < 125) S.push({z: z, k: 'lamp', x: -4.95, s: -1}); z = m * 16 + 12 - Du; if(z > 1 && z < 125) S.push({z: z, k: 'lamp', x: 4.95, s: 1}); }
  for(m = Math.floor((Du - 11) / 22); m < Math.floor((Du + 126) / 22); m++){ if(hr(m, 51) < .85){ z = m * 22 + 11 - Du; if(z > 1 && z < 125) S.push({z: z, k: 'tree', x: -6.1}); } if(hr(m, 52) < .8){ z = m * 22 + 3 - Du; if(z > 1 && z < 125) S.push({z: z, k: 'tree', x: 6.6}); } }
  pvKits(d, Du, tt).forEach(function(o){ if(d.man && d.man.kh && d.man.kh[o.id] > tt) return; S.push(o); });
  var sp = Math.max(0, Math.min(1, v / 13)), zl = 11 + 6 * (1 - sp) + 1.2 * Math.sin(tt * .4);
  if(d.man && d.man.on){
    /* ручное вождение: настоящие машины с ИИ (см. 43_traffic_rules.js) */
    (d.man.traf || []).forEach(function(c){ var zn = c.s - c.len / 2 - Du; if(zn + c.len > 1 && zn < 118) S.push({z: zn + c.len / 2, zn: zn, k: 'car', x: c.x, col: c.col, front: c.dir < 0, big: c.big, kind: c.kind, br: c.br, len: c.len, w: c.w, h: c.h}); });
  }else{
    for(j = 0; j < 5; j++){ var X2 = (((20 + j * 41 + hr(j, 71) * 16) + (8.5 + hr(j, 72) * 6.5) * tt - Du) % 250 + 250) % 250; if(X2 > 3 && X2 < 105) S.push({z: X2, k: 'car', x: 0, col: PV_CARS[Math.floor(hr(j, 73) * 8)], front: false, big: hr(j, 74) < .16, br: false}); }
    for(j = 0; j < 7; j++){ var X3 = (((24 + j * 31 + hr(j, 75) * 12) - (8 + hr(j, 76) * 5) * tt - Du) % 240 + 240) % 240; if(X3 > 2.4 && X3 < 105) S.push({z: X3, k: 'car', x: 3, col: PV_CARS[Math.floor(hr(j, 77) * 8)], front: true, big: hr(j, 78) < .18, br: false}); }
    S.push({z: zl, k: 'car', x: -3, col: '#3a6ac8', front: false, big: false, br: acc < -.7 || honk > 0});
    S.push({z: zl + 15 + 4 * Math.sin(tt * .27 + 1), k: 'car', x: -3, col: '#d8a030', front: false, big: false, br: acc < -.7});
  }
  PV.Du = Du; PV.sk = sk; PV.nf = nf; PV.win = win; PV.fog = fog;
  PV.mcars = (d.man && d.man.on) ? (d.man.traf || []) : [{s: Du - (14 + 3 * Math.sin(tt * .27)), x: -3, len: 4.2, w: 1.8, h: .95, col: '#3a6ac8', dir: 1, big: false, br: acc < -.7}];
  pvOutside(d, S, Du, tt);
  if(d.man && d.man.on) d.man.peds = S.filter(function(o){ return o.id; }).map(function(o){ return {id: o.id, x: o.x, z: o.z, k: o.k}; });
  S.sort(function(a, b){ return b.z - a.z; });
  for(i = 0; i < S.length; i++){
    var o = S[i], P = pPt(o.x, 0, o.z), sc = PV.F / o.z, fzs = Math.min(.85, Math.pow(o.z / 150, .8));
    if(P[0] < -90 || P[0] > W + 90) continue;
    ctx.globalAlpha = 1 - fzs * .55;
    if(o.k === 'lamp'){
      pFace(o.x - .06, o.x + .06, 0, 4.4, o.z, pmix('#20232e', fog, fzs)); pFace(Math.min(o.x, o.x - o.s * 1.4), Math.max(o.x, o.x - o.s * 1.4), 4.3, 4.45, o.z, pmix('#20232e', fog, fzs)); pFace(o.x - o.s * 1.7, o.x - o.s * 1.2, 4.12, 4.3, o.z, pmix(nf > .2 ? '#ffe8a8' : '#c8c8c0', fog, fzs));
      if(nf > .2){ var hp = pPt(o.x - o.s * 1.45, 4.2, o.z); GL(hp[0], hp[1], 2.4 * sc, .5 * nf, '255,226,150'); ctx.fillStyle = 'rgba(255,230,160,' + (.1 * nf) + ')'; ctx.beginPath(); ctx.ellipse(pPt(o.x - o.s * 1.45, 0, o.z)[0], P[1], 2.2 * sc, .4 * sc, 0, 0, 7); ctx.fill(); }
    }else if(o.k === 'tree'){
      var tc = pmix(mixCol('#10241e', '#356e52', 1 - nf), fog, fzs), tcs = pmix(mixCol('#6a7a9a', '#f2f6fc', 1 - nf), fog, fzs);
      pFace(o.x - .12, o.x + .12, 0, 1.1, o.z, pmix('#3a2616', fog, fzs));
      for(j = 0; j < 3; j++){ var yk = .9 + j * 1.25, wk = 1.25 - j * .3; pPoly(tc, [pPt(o.x - wk, yk, o.z), pPt(o.x, yk + 1.9, o.z), pPt(o.x + wk, yk, o.z)]); if(win) pPoly(tcs, [pPt(o.x - wk * .55, yk + .85, o.z), pPt(o.x, yk + 1.9, o.z), pPt(o.x + wk * .55, yk + .85, o.z)]); }
    }else if(o.k === 'kit') dCatNPC(P[0], P[1], o.dir, o.kk, o.ph, o.run, sc / 74);
    else if(o.k === 'shelter') pvShelter(o, fog, fzs, nf, win);
    else if(o.k === 'tlight') pvLightDraw(o, fog, fzs, nf);
    else if(o.k === 'idle') povCat(P[0], P[1], sc / 74, o.kk, 0, false, null, null, false);
    else if(o.k === 'walkc') dCatNPC(P[0], P[1], o.dir, o.kk, o.ph, false, sc / 74);
    else pvCar3(pPt, o, fog, fzs, nf, win, PV.cx, o.front ? 'front' : 'rear');
    ctx.globalAlpha = 1;
  }
}

/* ---- погода за стеклом ---- */
function povWeather(wx, v, nf, win, fog){
  var t = game.time, i, a, r, dist, x, y, n = wx.n, s;
  if(n === 'Снег'){
    for(i = 0; i < 90; i++){ a = hr(i, 1) * 6.283; r = (hr(i, 2) + t * (.1 + v * .008 + hr(i, 3) * .05)) % 1; dist = r * r * 440 + 8; x = W / 2 + Math.cos(a) * dist * .9 + Math.sin(t * .8 + i) * 3; y = PV.HY - 20 + Math.sin(a) * dist * .8 + r * 30; ctx.globalAlpha = .25 + .65 * r; ctx.fillStyle = mixCol('#aab8d8', '#f6f9ff', 1 - nf * .6); s = 1 + r * 2.6; ctx.fillRect(x, y, s, s); }
    ctx.globalAlpha = 1;
  }else if(n === 'Дождь' || n === 'Ливни' || n === 'Гроза'){
    ctx.strokeStyle = 'rgba(200,220,255,.35)'; ctx.lineWidth = 1; ctx.beginPath();
    for(i = 0; i < (n === 'Дождь' ? 60 : 110); i++){ x = hr(i, 4) * (W + 40); y = ((hr(i, 5) * H + t * (520 + hr(i, 6) * 240)) % (H + 30)) - 15; ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 15); }
    ctx.stroke();
    if(n === 'Гроза' && Math.sin(t * .9) * Math.sin(t * 2.3) > .9){ ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(0, 0, W, H); }
  }else if(n === 'Туман'){
    var c = pcol(fog), g = ctx.createLinearGradient(0, PV.HY - 140, 0, PV.HY + 280); g.addColorStop(0, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',.05)'); g.addColorStop(.45, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',.55)'); g.addColorStop(1, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',.12)'); ctx.fillStyle = g; ctx.fillRect(0, PV.HY - 140, W, 420);
  }
}
/* ---- кабина: руль с лапками, приборка с настоящим бензином и временем ---- */
function povPaw(x, y, s, m){
  ctx.save(); ctx.translate(x, y); ctx.rotate(m * .25); ctx.fillStyle = '#c88f62'; ctx.beginPath(); ctx.ellipse(0, 0, 19 * s, 14 * s, 0, 0, 7); ctx.fill();
  for(var j = 0; j < 3; j++){ ctx.beginPath(); ctx.ellipse((-9 + j * 9) * s, -11 * s, 4.6 * s, 6.5 * s, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(115,65,48,.5)'; ctx.beginPath(); ctx.ellipse(0, 3 * s, 6 * s, 3.4 * s, 0, 0, 7); ctx.fill(); ctx.restore();
}
function povGauge(cx, cy, r, ang, nf, mark, red){
  var i, a;
  ctx.fillStyle = '#14161a'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#2a2d33'; ctx.lineWidth = 3; ctx.stroke();
  if(nf > .1) GL(cx, cy, r * 1.7, .18 * nf, '255,170,70');
  ctx.strokeStyle = nf > .2 ? '#d89a50' : '#9a8a70'; ctx.lineWidth = 1.2;
  for(i = 0; i <= 8; i++){ a = (135 + i * 33.75) * Math.PI / 180; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r * .72, cy + Math.sin(a) * r * .72); ctx.lineTo(cx + Math.cos(a) * r * .9, cy + Math.sin(a) * r * .9); ctx.stroke(); }
  ctx.strokeStyle = red ? '#ff5040' : '#ff8a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * r * .8, cy + Math.sin(ang) * r * .8); ctx.stroke();
  ctx.fillStyle = '#0a0a0c'; ctx.beginPath(); ctx.arc(cx, cy, 3, 0, 7); ctx.fill();
  if(mark) smt(mark, cx, cy + r * .5, 8, nf > .2 ? '#e8a860' : '#b0a088');
}
function povCockpit(d, v, nf, honk, wx, win){
  var t = game.time, i, g, sp = Math.min(1, v / 13), cxw = 150, cyw = 668, R0 = 104, fuel = Math.max(0, Math.min(100, EXT().fuel || 0));
  /* крыша, стойки и двери: цвета салона, с подсвеченной кромкой, стойки идут до самой панели */
  var pc = mixCol('#1a1511', '#43392f', 1 - nf * .5), pe = mixCol('#2a221c', '#7a6a58', 1 - nf * .5), pg = ctx.createLinearGradient(0, 30, 0, 78);
  pg.addColorStop(0, 'rgba(20,16,12,.38)'); pg.addColorStop(1, 'rgba(20,16,12,0)'); ctx.fillStyle = pg; ctx.fillRect(0, 30, W, 48);
  ctx.fillStyle = pc; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(18, 0); ctx.lineTo(46, 470); ctx.lineTo(50, 524); ctx.lineTo(0, 524); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W - 16, 0); ctx.lineTo(W - 42, 470); ctx.lineTo(W - 46, 524); ctx.lineTo(W, 524); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 30); ctx.quadraticCurveTo(W / 2, 46, 0, 30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = pe; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(46, 470); ctx.moveTo(W - 16, 0); ctx.lineTo(W - 42, 470); ctx.moveTo(0, 30); ctx.quadraticCurveTo(W / 2, 46, W, 30); ctx.stroke();
  ctx.strokeStyle = 'rgba(8,6,4,.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(21, 0); ctx.lineTo(49, 470); ctx.moveTo(W - 19, 0); ctx.lineTo(W - 45, 470); ctx.moveTo(0, 33); ctx.quadraticCurveTo(W / 2, 49, W, 33); ctx.stroke();
  ctx.strokeStyle = pe; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 500); ctx.lineTo(48, 496); ctx.moveTo(W, 496); ctx.lineTo(W - 44, 492); ctx.stroke();
  /* зеркало заднего вида и рыбка-брелок */
  pvMirrors(nf);
  var sw = Math.sin(t * 2.3) * (2 + sp * 3) + (honk > 0 ? 3 : 0), fx = W / 2 + 36 + sw, fy = 74;
  ctx.strokeStyle = '#c8c8cc'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(W / 2 + 36, 42); ctx.lineTo(fx, fy - 6); ctx.stroke();
  ctx.fillStyle = '#ff8a3a'; ctx.beginPath(); ctx.ellipse(fx, fy, 8, 5, sw * .04, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx + 6, fy); ctx.lineTo(fx + 13, fy - 5); ctx.lineTo(fx + 13, fy + 5); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#16120e'; ctx.fillRect(fx - 4, fy - 1, 2, 2);
  /* капот и приборная панель */
  g = ctx.createLinearGradient(0, 456, 0, 530); g.addColorStop(0, mixCol('#14161c', '#3e4654', 1 - nf * .6)); g.addColorStop(1, '#0c0d10'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 496); ctx.quadraticCurveTo(W / 2, 452, W, 492); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(220,226,240,' + (.12 + (1 - nf) * .1) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 500); ctx.quadraticCurveTo(W / 2, 457, W, 496); ctx.stroke();
  if(win){ ctx.fillStyle = 'rgba(240,246,252,.82)'; ctx.beginPath(); ctx.ellipse(W / 2 - 20, 470, 90, 5, 0, 0, 7); ctx.ellipse(W / 2 + 90, 478, 60, 4, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#101114'; ctx.beginPath(); ctx.moveTo(0, 528); ctx.quadraticCurveTo(W / 2, 498, W, 524); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#0a0b0e'; rr(62, 506, 176, 80, 22); ctx.fill();
  if(nf > .15) GL(150, 546, 110, .22 * nf, '255,160,60');
  povGauge(112, 543, 28, (135 + sp * 270) * Math.PI / 180, nf, 'km', false);
  povGauge(190, 545, 22, (180 + (fuel / 100) * 180) * Math.PI / 180, nf, 'E  F', fuel <= 15 && Math.floor(t * 2) % 2 === 0);
  smt(fmtClock(game.clock), 150, 578, 9, nf > .2 ? '#ffb04a' : '#c89a60');
  /* центральная консоль */
  ctx.fillStyle = '#0a0b0e'; rr(W - 122, 520, 104, 58, 10); ctx.fill(); ctx.fillStyle = nf > .2 ? '#3a2410' : '#2a1c10'; rr(W - 118, 524, 96, 50, 7); ctx.fill();
  smt('MILK&PAWS FM', W - 70, 535, 8, '#ffb04a'); smt(kpTemp() + '° ' + wx.e, W - 70, 551, 11, '#ffd890'); smt('♪ ' + (honk > 0 ? 'БИП!' : 'радио'), W - 70, 566, 8, '#c89a60');
  /* руль */
  ctx.save(); ctx.translate(cxw, cyw); ctx.rotate(Math.sin(t * 1.1) * .012 * sp + Math.sin(t * 7) * .002 * sp + ((DRV && DRV.man && DRV.man.on) ? DRV.man.steer * .85 : 0));
  ctx.strokeStyle = '#08090a'; ctx.lineWidth = 21; ctx.beginPath(); ctx.arc(0, 0, R0, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#4a4640'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, R0 - 6, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.fillStyle = '#16171a'; ctx.beginPath(); ctx.moveTo(-16, -30); ctx.lineTo(-92, -42); ctx.lineTo(-88, -26); ctx.lineTo(-14, -6); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(16, -30); ctx.lineTo(92, -42); ctx.lineTo(88, -26); ctx.lineTo(14, -6); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#b87f52'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(34, 668); ctx.lineTo(88, 598); ctx.moveTo(266, 668); ctx.lineTo(212, 598); ctx.stroke(); ctx.lineCap = 'butt';
  povPaw(88, 590, .85, -1); povPaw(212, 590, .85, 1);
  /* дворники */
  if(wx.n === 'Снег' || wx.n === 'Дождь' || wx.n === 'Ливни' || wx.n === 'Гроза'){
    var wa = .06 + (.5 + .5 * Math.sin(t * 2.6)) * 1.2; ctx.strokeStyle = 'rgba(30,26,22,.78)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    [[80, 470], [190, 466]].forEach(function(p){ ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(wa) * 86, p[1] - Math.sin(wa) * 86); ctx.stroke(); }); ctx.lineCap = 'butt';
  }
  if(honk > 0){ ctx.globalAlpha = Math.min(1, honk / .35); TX('БИП!', W / 2 - 30, 216 - (.7 - honk) * 40, 18, '#ffe08a'); ctx.globalAlpha = 1; }
}
/* ---- салон автобуса: сиденья, пассажиры, окна на улицу ---- */
function povBackHead(k, hx, hy){
  var OL = 'rgba(18,9,4,.75)', g;
  ctx.fillStyle = k.f; rr(hx - 20, hy - 15.5, 40, 31, 15); ctx.fill();
  g = ctx.createLinearGradient(0, hy - 15.5, 0, hy + 15.5); g.addColorStop(0, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); ctx.fillStyle = g; ctx.fill();
  if(k.p === 'striped'){ ctx.fillStyle = k.d; ctx.globalAlpha = .7; ctx.fillRect(hx - 1, hy - 15, 2, 8); ctx.fillRect(hx - 6, hy - 15, 2, 6); ctx.fillRect(hx + 4, hy - 15, 2, 6); ctx.globalAlpha = 1; }
  ctx.strokeStyle = OL; ctx.lineWidth = 1.5; rr(hx - 20, hy - 15.5, 40, 31, 15); ctx.stroke();
  if(k.a === 'cap'){ ctx.fillStyle = k.ac; rr(hx - 15, hy - 20, 30, 12, 5); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1.2; ctx.stroke(); }
}
/* игровой кот. mode 'back': спиной к зрителю (смотрит в окно или вперёд), 'sleep': дремлет с закрытыми глазами */
function povCat(sx, sy, s, k, ph, sit, arm, mode, walk, alpha){
  var o = sit ? {sit: true} : (arm != null ? {arm: arm} : {});
  if(mode === 'back'){ o.dress = function(by){}; o.after = function(hx, hy, by){ povBackHead(k, hx, hy); }; }
  else if(mode === 'sleep'){ o.eyesClosed = true; o.headDy = 2; }
  else if(k === PV_INSP_K){ o.after = function(hx, hy, by){ ctx.fillStyle = '#e8c030'; rr(hx + 5, by + 9, 7, 8, 2); ctx.fill(); ctx.strokeStyle = '#8a6a10'; ctx.lineWidth = .8; rr(hx + 5, by + 9, 7, 8, 2); ctx.stroke(); }; }
  ctx.save(); if(alpha != null && alpha < 1) ctx.globalAlpha *= alpha; ctx.translate(sx, sy);
  if(!sit){ ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(0, 2 * s, 17 * s / .66 * .5, 4 * s, 0, 0, 7); ctx.fill(); }
  ctx.scale(s, s); smCatFig(k, game.time, ph, !!walk, o); ctx.restore();
}
function povStop(d){
  if(d.mode === 'home') return 'ДОМ'; if(d.mode === 'food') return 'ПРОДУКТЫ'; if(d.mode === 'cloth') return 'ТЦ'; if(d.mode === 'gas') return 'АЗС';
  var n = String(workName()), m = n.match(/«([^»]+)»/); return m ? m[1] : n.replace(/^кофейню\s*/i, '').toUpperCase();
}
function povBus(d, v, nf, hh){
  var i, a, w, t = d.t, sp = Math.min(1, v / 13), ic = function(c){ return mixCol('#0a0a14', c, .45 + .55 * (1 - nf * .7)); }, dopen = pvDoor(d, t);
  PV.ch = 1.25; PV.cx = 0;
  var zA = .7, zB = 4.7, H2 = 2.35, wz = [.95, 2.2, 3.45];
  pFlat(-1.25, 1.25, H2, zA, zB, ic('#d8d2c2')); pFlat(-.95, -.7, H2 - .01, zA, zB, nf > .3 ? '#fff0b8' : '#fffaf0'); pFlat(.7, .95, H2 - .01, zA, zB, nf > .3 ? '#fff0b8' : '#fffaf0');
  pFlat(-.2, .2, H2 - .01, zA, zB, ic('#c4bcaa')); for(i = 0; i < 6; i++) pFlat(-.16, .16, H2 - .012, 1 + i * .62, 1.2 + i * .62, ic('#a89e8c'));
  pFlat(-1.25, -1.17, H2 - .005, zA, zB, ic('#c4622e')); pFlat(1.17, 1.25, H2 - .005, zA, zB, ic('#c4622e'));
  [-1, 1].forEach(function(sd){
    var xw = sd * 1.25; ctx.fillStyle = ic('#5f8a86'); ctx.beginPath(); var q = [pPt(xw, 0, zA), pPt(xw, H2, zA), pPt(xw, H2, zB), pPt(xw, 0, zB)]; ctx.moveTo(q[0][0], q[0][1]); for(a = 1; a < 4; a++) ctx.lineTo(q[a][0], q[a][1]); ctx.closePath();
    for(w = 0; w < 3; w++){ var yb = (sd < 0 && w === 2) ? .12 : .92, wq = [pPt(xw, yb, wz[w]), pPt(xw, 2.12, wz[w]), pPt(xw, 2.12, wz[w] + 1.05), pPt(xw, yb, wz[w] + 1.05)]; ctx.moveTo(wq[0][0], wq[0][1]); for(a = 1; a < 4; a++) ctx.lineTo(wq[a][0], wq[a][1]); ctx.closePath(); }
    ctx.fill('evenodd');
    for(w = 0; w < 3; w++){ if(sd < 0 && w === 2) continue; pWall(xw, .92, 2.12, wz[w], wz[w] + 1.05, 'rgba(160,200,230,' + (.07 + .05 * (1 - nf)) + ')'); pWall(xw, .92, 1.06, wz[w], wz[w] + 1.05, 'rgba(235,242,250,.14)'); pWall(xw, 2.0, 2.12, wz[w], wz[w] + 1.05, 'rgba(255,255,255,.06)'); }
    for(w = 0; w < 3; w++){ pWall(xw, 2.14, 2.3, wz[w] + .1, wz[w] + .95, ic(['#e8b84a', '#4a7ac8', '#c8503a'][(w + (sd > 0 ? 1 : 0)) % 3])); }
  });
  /* двери слева (у тротуара): две створки, разъезжаются на остановках */
  var hz = wz[2] + .525, half = .525;
  [-1, 1].forEach(function(s2){ var za = s2 < 0 ? wz[2] : hz + dopen * half, zb = s2 < 0 ? hz - dopen * half : wz[2] + 1.05; if(zb - za > .02){ pWall(-1.25, .12, .92, za, zb, ic('#3a5a64')); pWall(-1.25, .12, .24, za, zb, '#d8b030'); pWall(-1.25, .92, 2.12, za, zb, 'rgba(150,210,235,' + (.3 + .1 * (1 - nf)) + ')'); pWall(-1.25, 2.1, 2.14, za, zb, ic('#26343a')); } });
  pWall(-1.25, 2.2, 2.3, 3.85, 4.1, dopen > .05 ? '#5aff8a' : '#ff5a4a');
  pFlat(-1.25, 1.25, 0, zA, zB, ic('#46464e')); pFlat(-.7, .7, 0, zA, zB, ic('#34343c')); pFlat(-.3, .3, .001, zA, zB, ic('#3c3c44'));
  for(i = 0; i < 34; i++){ var zf = .75 + i * .12; pFlat(-.7, .7, .002, zf, zf + .025, i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.2)'); }
  [0, 1, 2, 3].forEach(function(k){ var zc = 1.0 + k * .95 + hr(Math.floor(d.c0 || 0) + k, 77) * .3, xc = (hr(Math.floor(d.c0 || 0) + k, 78) - .5) * .8; pFlat(xc - .16, xc + .16, .003, zc, zc + .22, 'rgba(210,225,240,' + (.1 + .1 * (1 - nf)) + ')'); });
  pFlat(-.73, -.69, .004, zA, zB, '#d8b030'); pFlat(.69, .73, .004, zA, zB, '#d8b030'); pFlat(-1.25, -.7, .004, 3.4, 3.46, '#d8b030');
  [-1, 1].forEach(function(sd){ var xw = sd * 1.25, xi = sd * .72, ze = sd < 0 ? 3.35 : zB; pWall(xw, .45, 1.0, zA, ze, ic('#d0743a')); pWall(xw, .98, 1.04, zA, ze, ic('#8a3e1c')); pFlat(Math.min(xw, xi), Math.max(xw, xi), .45, zA, ze, ic('#c4622e')); pWall(xi, 0, .45, zA, ze, ic('#7a3a1a')); pWall(xi, .4, .45, zA, ze, ic('#e07a3a')); });
  /* кабина водителя и табло: следующая остановка */
  pFace(-1.25, 1.25, 0, .8, 4.5, ic('#3a3a42')); pFace(-1.25, -1.1, .8, 2.35, 4.5, ic('#4a4a52')); pFace(1.1, 1.25, .8, 2.35, 4.5, ic('#4a4a52')); pFace(-1.25, 1.25, 2.2, 2.35, 4.5, ic('#4a4a52'));
  pFace(-1.1, 1.1, .74, .8, 4.5, ic('#6a6a74'));
  var DP = pPt(.62, 1.02, 4.1), dsc = PV.F / 4.1; povHead(DP[0], DP[1], dsc * .95, STR_K[2]);
  var WP = pPt(.62, .86, 4.4), wsc = PV.F / 4.4; ctx.strokeStyle = '#16161a'; ctx.lineWidth = Math.max(2, .05 * wsc); ctx.beginPath(); ctx.ellipse(WP[0], WP[1], .26 * wsc, .1 * wsc, 0, 0, 7); ctx.stroke();
  var nx = pvNext(d, t), nm = nx.name.toUpperCase(), LP = pPt(0, 2.07, 4.5), lw = 2 * PV.F / 4.5;
  ctx.fillStyle = '#1a1208'; rr(LP[0] - lw / 2, LP[1] - 8, lw, 22, 4); ctx.fill(); smt(nx.lab, LP[0], LP[1] - 1, 6, '#a8782a'); smt(nm.length > 12 ? nm.slice(0, 12) : nm, LP[0], LP[1] + 8, 9, '#ffb030');
  var vp = pPt(-.6, .95, 4.5), vw = .5 * PV.F / 4.5; ctx.fillStyle = '#16161c'; rr(vp[0] - vw / 2, vp[1] - 7, vw, 12, 2); ctx.fill(); ctx.fillStyle = d.pvPaid ? '#7ae0a0' : (nf > .3 ? '#e0b05a' : '#c09040'); ctx.fillRect(vp[0] - vw / 2 + 2, vp[1] - 5, vw - 4, 4);
  /* поручни над проходом и качающиеся петли */
  var swy = (sp > 0 ? Math.sin(t * 2.1) * .03 * sp : 0), ra = Math.max(2, .045 * PV.F / 2);
  [-.5, .5].forEach(function(rx){ var r0 = pPt(rx, 2.1, zA), r1 = pPt(rx, 2.1, zB); ctx.strokeStyle = '#c8c8cc'; ctx.lineWidth = ra; ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(r1[0], r1[1]); ctx.stroke();
    [1.2, 2.2, 3.2, 4.1].forEach(function(zs){ var a1 = pPt(rx, 2.1, zs), a2 = pPt(rx + swy * 4, 1.72, zs), k2 = PV.F / zs / 100; ctx.strokeStyle = '#2a2a30'; ctx.lineWidth = Math.max(1, 1.6 * k2); ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); ctx.stroke(); ctx.strokeStyle = '#e8e8ea'; ctx.lineWidth = Math.max(1, 2.2 * k2); ctx.beginPath(); ctx.ellipse(a2[0], a2[1] + 9 * k2, 6 * k2, 9 * k2, 0, 0, 7); ctx.stroke(); }); });
  /* пассажиры из плана поездки: входят и выходят на остановках */
  var items = [];
  (d.pvPass || []).forEach(function(p){
    var st = pvPassState(d, p, t); if(!st) return;
    var kk = p.insp ? PV_INSP_K : STR_K[p.k];
    items.push({z: st.z, f: function(){
      var P = st.sit ? pPt(st.x, .45, st.z) : pPt(st.x, 0, st.z), s = PV.F / st.z / (st.sit ? 82 : 72), mode = p.insp ? (st.front ? null : 'back') : ((st.walk || !st.sit) ? 'back' : p.mode);
      povCat(P[0], P[1], s, kk, p.slot + (p.k < 0 ? 3 : p.k), st.sit, st.walk ? null : st.arm, mode, st.walk, st.alpha);
    }});
  });
  [[-.7, 3.6], [.7, 3.6], [-.7, 2.35], [.7, 2.35], [-.7, 1.35], [.7, 1.35]].forEach(function(p){ items.push({z: p[1] - .05, f: function(){ var b = pPt(p[0], 0, p[1]), tp = pPt(p[0], H2, p[1]); ctx.strokeStyle = '#c8c8cc'; ctx.lineWidth = Math.max(2, .05 * PV.F / p[1]); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(tp[0], tp[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(b[0] - 1, b[1]); ctx.lineTo(tp[0] - 1, tp[1]); ctx.stroke(); }}); });
  items.sort(function(x, y){ return y.z - x.z; }); items.forEach(function(o){ o.f(); });
}
/* ---- главный вид поездки и подключение к старой логике ---- */
function povInfo(d){
  if(!d || !d.pov || d.mode === 'country' || d.mode === 'car' || d.mode === 'walk' || !DRV_SEG[d.mode]) return null;
  var s = d.seg, t = d.t, tin = d.inCar ? s[0] : s[0] + .55, tout = s[2] + (s[3] - s[2]) * .6, f = .35;
  if(t < tin - f) return {pov: false, ov: 0};
  if(t < tin) return {pov: false, ov: (t - (tin - f)) / f};
  if(t < tin + f) return {pov: true, ov: 1 - (t - tin) / f, tin: tin};
  if(t < tout - f) return {pov: true, ov: 0, tin: tin};
  if(t < tout) return {pov: true, ov: (t - (tout - f)) / f, tin: tin};
  if(t < tout + f) return {pov: false, ov: 1 - (t - tout) / f};
  return {pov: false, ov: 0};
}
function sp0(v){ return Math.min(1, v / 13); }
function povRender(d, ip){
  var t = d.t, seg = d.seg, hh = game.clock / 60, nf = nightF(hh), car = d.pov === 'car', win = EXT_MT[extDate(game.day).getMonth()] <= 1, wx = kpWx(game.day), sk = skyAt(hh), vk = d.vk || 1, honk = d.honk || 0;
  function spd(tt){ return (driveD(tt + .05, seg) - driveD(tt - .05, seg)) * vk / .1 / 20; }
  if(d.pvEnd == null) d.pvEnd = driveD(seg[3], seg) * vk / 20;
  var Du = d.pvCum ? pvDu(d, t) : driveD(t, seg) * vk / 20, v = d.pvCum ? pvVel(d, t) : spd(t), acc = d.pvCum ? (pvVel(d, t + .1) - pvVel(d, t - .1)) / .2 : (spd(t + .1) - spd(t - .1)) / .2, bob = Math.sin(t * 13) * Math.min(1, v / 13) * (car ? 1.1 : .7);
  d.carX = d.mode === 'work' ? W - 150 : 150;
  pvTick(d, t);
  ctx.save(); ctx.translate(0, bob);
  povStreet(d, Du, v, car ? 360 : 235, car ? 1.15 : 2.15, car ? -3.05 : -3.0, sk, nf, win, wx, hh, honk, acc);
  povWeather(wx, v, nf, win, sk[1]); ctx.restore();
  if(car) povCockpit(d, v, nf, honk, wx, win); else{ ctx.save(); ctx.translate(Math.sin(t * 1.7) * sp0(v) * 1.2, bob * .8); povBus(d, v, nf, hh); ctx.restore(); }
  var home = d.mode === 'home', shop = d.mode === 'food' || d.mode === 'cloth' || d.mode === 'gas', capA = 0, cap1 = '', cap2 = '';
  if(d.mode === 'work' && ip && t < ip.tin + 3.2){ capA = Math.min(1, (t - ip.tin + .3) / .6, (ip.tin + 3.2 - t) / .5); cap1 = 'ДЕНЬ ' + game.day; cap2 = (car ? 'Едем на машине в ' : 'Автобус едет в ') + workName() + ' · приедем к 08:30'; }
  else if(t > seg[2] + 1.0 && t < seg[3] - 1.2){ capA = Math.min(1, (t - seg[2] - 1.0) / .6); cap1 = home ? 'ДОМ, МИЛЫЙ ДОМ' : (shop ? (d.mode === 'food' ? 'МАГАЗИН ЕДЫ' : (d.mode === 'gas' ? 'АЗС' : 'ТОРГОВЫЙ ЦЕНТР')) : 'ПРИЕХАЛИ'); cap2 = home ? 'Пора отдохнуть' : (shop ? (d.mode === 'gas' ? 'Пора заправляться' : 'Пора за покупками') : 'Сегодня будет хороший день'); }
  if(!capA && d.pvStops) d.pvStops.forEach(function(st){ if(t > st.ts - 1.4 && t < st.ts + 3.2){ capA = Math.min(1, (t - st.ts + 1.4) / .5, (st.ts + 3.2 - t) / .5); cap1 = st.kind === 'bus' ? 'ОСТАНОВКА: ' + st.name.toUpperCase() : 'КРАСНЫЙ СВЕТ'; cap2 = st.kind === 'bus' ? 'Двери открываются: котята выходят и входят' : 'Котята переходят дорогу'; } });
  if(capA > 0){ ctx.fillStyle = 'rgba(14,9,5,' + (.82 * capA) + ')'; ctx.fillRect(0, 96, W, 62); ctx.fillStyle = 'rgba(200,120,56,' + capA + ')'; ctx.fillRect(0, 96, W, 2); ctx.fillRect(0, 156, W, 2); ctx.globalAlpha = capA; TX(cap1, W / 2, 118, 18, '#ffd890'); TX(cap2, W / 2, 142, 10, '#e8dcc0'); ctx.globalAlpha = 1; }
  if(t > seg[1] + 1 && t < seg[2] - 1){ var ha = Math.min(1, (t - seg[1] - 1) / 1.2, (seg[2] - 1 - t) / 1.2) * .8; ctx.globalAlpha = ha; TX(DRVHOLD ? 'ЕДЕМ БЫСТРЕЕ!' : (car ? 'Зажми экран: быстрее · тап по рулю: сигнал' : 'Зажми экран: время идёт быстрее'), W / 2, 84, 10, '#e8dcc0'); ctx.globalAlpha = 1; }
  if(nf > 0){ ctx.fillStyle = 'rgba(8,8,36,' + (nf * .18) + ')'; ctx.fillRect(0, 0, W, H); }
  var vg = ctx.createRadialGradient(W / 2, H / 2, 190, W / 2, H / 2, 430); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if(d.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + d.fade + ')'; ctx.fillRect(0, 0, W, H); }
}
