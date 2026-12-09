/* ===================== ГРАФИКА КВАРТИРЫ ===================== */
function smt(t, x, y, sz, col, al){ if(sz <= 11) sz = Math.round(sz * TS * 2) / 2; ctx.font = 'bold ' + sz + 'px "Courier New",monospace'; ctx.textAlign = al || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(t, x, y); }
function hex2rgb(c){ return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
function mixCol(a, b, t){ var x = hex2rgb(a), y = hex2rgb(b); return 'rgb(' + Math.round(x[0] + (y[0] - x[0]) * t) + ',' + Math.round(x[1] + (y[1] - x[1]) * t) + ',' + Math.round(x[2] + (y[2] - x[2]) * t) + ')'; }
var SKYK = [[0, '#070b1e', '#161c3c'], [5, '#0d1230', '#2a2548'], [6.5, '#3a3e72', '#e89a6a'], [8, '#6aa8e0', '#f4d8a8'], [12, '#4a98e0', '#a8d8f4'], [17, '#5a90d0', '#f4c888'], [19, '#4a3a78', '#f08858'], [21, '#1a1840', '#4a3060'], [24, '#070b1e', '#161c3c']];
function skyAt(h){
  h = ((h % 24) + 24) % 24;
  for(var i = 0; i < SKYK.length - 1; i++){
    var a = SKYK[i], b = SKYK[i + 1];
    if(h >= a[0] && h <= b[0]){ var t = (h - a[0]) / (b[0] - a[0]); return [mixCol(a[1], b[1], t), mixCol(a[2], b[2], t)]; }
  }
  return [SKYK[0][1], SKYK[0][2]];
}
function nightF(h){
  h = ((h % 24) + 24) % 24;
  if(h >= 21 || h < 5.5) return 1; if(h < 7.5) return 1 - (h - 5.5) / 2; if(h < 18) return 0; return (h - 18) / 3;
}
var WINDOWS = [{r: 0, x: 240, y: 96, w: 52, h: 82}, {r: 1, x: 181, y: 212, w: 74, h: 126}, {r: 2, x: 148, y: 172, w: 65, h: 166}, {r: 3, x: 179, y: 228, w: 62, h: 110}];
function drawSkyIn(x, y, w, h){
  var hh = game.clock / 60, sk = skyAt(hh), nf = nightF(hh);
  var g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  if(nf > .2){ ctx.fillStyle = 'rgba(255,255,255,' + (nf * .85) + ')'; for(var i = 0; i < 16; i++){ var sx = x + ((i * 53) % w), sy = y + ((i * 31) % (h * .6)); var tw = .5 + .5 * Math.sin(game.time * 2 + i); ctx.globalAlpha = nf * (.4 + .5 * tw); ctx.fillRect(sx, sy, 1.6, 1.6); } ctx.globalAlpha = 1; }
  if(nf > .3){ ctx.fillStyle = '#f4ecc8'; ctx.beginPath(); ctx.arc(x + w * .72, y + h * .24, 9, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.beginPath(); ctx.arc(x + w * .72 + 3, y + h * .24 - 2, 8, 0, 7); ctx.fill(); }
  else if(hh > 7 && hh < 18){ ctx.fillStyle = '#fff0a0'; ctx.beginPath(); ctx.arc(x + w * .3, y + h * .22, 10, 0, 7); ctx.fill(); GL(x + w * .3, y + h * .22, 40, .25, '255,240,160'); }
  var cc = mixCol('#1a1a3a', '#4a5a78', 1 - nf);
  ctx.fillStyle = cc;
  for(var b = 0; b < 6; b++){ var bw = 14 + (b * 7) % 12, bx = x + b * (w / 5.2) - 4, bh = 22 + (b * 17) % 34; ctx.fillRect(bx, y + h - bh, bw, bh);
    if(nf > .3){ ctx.fillStyle = 'rgba(255,220,130,' + (nf * .9) + ')'; for(var wy = y + h - bh + 4; wy < y + h - 4; wy += 7) for(var wx = bx + 3; wx < bx + bw - 3; wx += 5) if(((wx * 7 + wy * 3) | 0) % 3) ctx.fillRect(wx, wy, 2, 3); ctx.fillStyle = cc; } }
  if(nf > .25){
    var x0 = x + 4, y0 = y + 4, ww = w - 8, hw = h - 8, ii = Math.round(w + h) % 5, b2, q;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, ww, hw); ctx.clip(); ctx.globalAlpha = Math.min(1, nf * 1.1);
    for(b2 = 0; b2 < 5; b2++){ var bh2 = hw * (.22 + ((b2 * 37 + ii * 11) % 30) / 100), bx2 = x0 + b2 * ww / 4.6 - 2, bw2 = ww / 4.6 + 2; ctx.fillStyle = '#0a0e1c'; ctx.fillRect(bx2, y0 + hw - bh2, bw2, bh2);
      for(q = 0; q < 6; q++){ if(((q * 7 + b2 * 3 + ii) % 3) === 0) continue; ctx.fillStyle = (q + b2) % 3 ? '#ffd88a' : '#9ad0ff'; ctx.fillRect(bx2 + 2 + (q % 2) * (bw2 / 2 - 1), y0 + hw - bh2 + 3 + Math.floor(q / 2) * 6, 2, 2); } }
    ctx.restore();
  }
}
/* ---------- герой-котик ---------- */
var FURC = '#eba85e', FURD = '#c8782c', CREAMC = '#f6e2bc', HK = 1.45, HOME_HS = 1.4; /* HOME_HS: размер котёнка дома */
function heroDress0(of, i, by){
  var c = of.c, d = of.d, l = of.l, ST = 'rgba(0,0,0,.4)';
  function body(x, y, w, h, r){ ctx.fillStyle = c; rr(x, y, w, h, r); ctx.fill(); ctx.strokeStyle = ST; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.lineJoin = 'round';
  if(i === 0){ // толстовка: капюшон, шнурки, карман-кенгуру, манжета
    body(-12.5, by + 1.5, 25, 26.5, 9.5);
    ctx.fillStyle = d; ctx.beginPath(); ctx.ellipse(0, by + 6.5, 9.5, 3.6, 0, 0, 7); ctx.fill();
    ctx.fillStyle = d; rr(-7, by + 17, 14, 7, 3); ctx.fill(); ctx.strokeStyle = ST; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = l; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-3, by + 8); ctx.lineTo(-3.5, by + 14); ctx.moveTo(3, by + 8); ctx.lineTo(3.5, by + 14); ctx.stroke();
    ctx.fillStyle = l; ctx.fillRect(-10, by + 24.5, 20, 2.5);
  }else if(i === 1){ // куртка: молния, воротник, нагрудный карман
    body(-12.5, by + 1.5, 25, 26.5, 9.5);
    ctx.fillStyle = d; ctx.beginPath(); ctx.moveTo(-8, by + 6); ctx.lineTo(-.6, by + 12); ctx.lineTo(-1.5, by + 5); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(8, by + 6); ctx.lineTo(.6, by + 12); ctx.lineTo(1.5, by + 5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = l; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, by + 11); ctx.lineTo(0, by + 27); ctx.stroke();
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(-1.6, by + 12, 3.2, 2);
    ctx.strokeStyle = ST; ctx.lineWidth = .9; ctx.strokeRect(3.5, by + 14, 5, 4);
    ctx.fillStyle = d; ctx.fillRect(-11, by + 24.5, 22, 2.5);
  }else if(i === 2){ // вязаный свитер: полоски и рубчатые края
    body(-12.5, by + 1.5, 25, 26.5, 9.5);
    ctx.fillStyle = l; ctx.globalAlpha = .55; ctx.fillRect(-11, by + 12, 22, 2); ctx.fillRect(-11, by + 17, 22, 2); ctx.globalAlpha = 1;
    ctx.fillStyle = d; rr(-8, by + 5, 16, 4.5, 2.2); ctx.fill();
    rr(-11, by + 23.5, 22, 3.8, 1.8); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = .8; ctx.beginPath(); for(var k = -9; k <= 9; k += 3){ ctx.moveTo(k, by + 23.8); ctx.lineTo(k, by + 27); } ctx.stroke();
  }else if(i === 3){ // дождевик: широкий, пуговицы, ремешок, капюшон
    body(-13.6, by + 1.5, 27.2, 28, 10);
    ctx.fillStyle = d; ctx.beginPath(); ctx.ellipse(0, by + 6, 11.5, 4.2, 0, 0, 7); ctx.fill();
    ctx.fillStyle = d; ctx.fillRect(-13, by + 17, 26, 2.6);
    ctx.fillStyle = l; for(var q = 0; q < 3; q++){ ctx.beginPath(); ctx.arc(0, by + 10 + q * 6, 1.3, 0, 7); ctx.fill(); }
    ctx.strokeStyle = ST; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(0, by + 9); ctx.lineTo(0, by + 28.5); ctx.stroke();
  }else if(i === 4){ // жилетка поверх рубашки
    body(-12.5, by + 1.5, 25, 26.5, 9.5);
    ctx.fillStyle = '#efe6d6'; ctx.beginPath(); ctx.moveTo(-5.5, by + 2); ctx.lineTo(5.5, by + 2); ctx.lineTo(0, by + 17); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = ST; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(-5.5, by + 2); ctx.lineTo(0, by + 17); ctx.lineTo(5.5, by + 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, by + 17); ctx.lineTo(0, by + 27.5); ctx.stroke();
    ctx.fillStyle = l; ctx.beginPath(); ctx.arc(0, by + 20, 1.1, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, by + 24, 1.1, 0, 7); ctx.fill();
    ctx.fillStyle = '#efe6d6'; ctx.beginPath(); ctx.moveTo(-6, by + 4); ctx.lineTo(0, by + 10); ctx.lineTo(-1.5, by + 5); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(6, by + 4); ctx.lineTo(0, by + 10); ctx.lineTo(1.5, by + 5); ctx.closePath(); ctx.fill();
  }else{ // смокинг: белая манишка, лацканы, бабочка
    body(-12.5, by + 1.5, 25, 26.5, 9.5);
    ctx.fillStyle = '#f2f0ea'; ctx.beginPath(); ctx.moveTo(-5.5, by + 3); ctx.lineTo(5.5, by + 3); ctx.lineTo(0, by + 21); ctx.closePath(); ctx.fill();
    ctx.fillStyle = l; ctx.beginPath(); ctx.moveTo(-5.5, by + 3); ctx.lineTo(-10, by + 6); ctx.lineTo(-1.5, by + 21); ctx.lineTo(0, by + 21); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(5.5, by + 3); ctx.lineTo(10, by + 6); ctx.lineTo(1.5, by + 21); ctx.lineTo(0, by + 21); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b01c34'; ctx.beginPath(); ctx.moveTo(0, by + 8.5); ctx.lineTo(-5, by + 5.5); ctx.lineTo(-5, by + 11.5); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(0, by + 8.5); ctx.lineTo(5, by + 5.5); ctx.lineTo(5, by + 11.5); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(0, by + 8.5, 1.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#d8d8d8'; ctx.beginPath(); ctx.arc(0, by + 15, .9, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, by + 19, .9, 0, 7); ctx.fill();
  }
}
function drawHero(x, y, s, face, o){
  o = o || {};
  var t = o.t != null ? o.t : game.time, mode = o.mode || 'stand', wk = !!o.walk, oi = PREV ? PREV.o : (game.outfit || 0), of = OUTFITS[oi], sit = (mode === 'sit' || mode === 'eat' || mode === 'bowl'), tcs = o.clean ? 0 : tamStage();
  var arm = null, eb = 0, ec = 0;
  if(mode === 'eat' || mode === 'bowl'){ var eph = (t * .9) % 1; eb = eph < .32 ? Math.sin(eph / .32 * Math.PI) : 0; ec = eph >= .3 ? 15 : 0; } /* eb: наклон за куском, ec: частота жевания */
  if(!wk){
    if(mode === 'drink') arm = -2.2 + Math.sin(t * 6) * .05;
    else if(mode === 'eat') arm = -1.5 - eb * .6;
    else if(mode === 'cook') arm = -1.35 + Math.sin(t * 8) * .3;
    else if(mode === 'prep') arm = -1.1 + Math.sin(t * 14) * .25;
    else if(mode === 'wash') arm = -1.0 + Math.sin(t * 12) * .15;
    else if(o.hold) arm = -.9;
  }
  if(o.cup) arm = o.cup.sipT > 0 ? -2.0 + Math.sin(t * 6) * .05 : -.9 + (wk ? Math.sin(t * 10) * .06 : 0);
  var K = o.K || heroK(of);
  var dv = (!o.clean && game.needs && game.needs.dirt) || 0, kk = HK / 1.9;
  ctx.save(); ctx.translate(x, y); ctx.scale(face * s * (o.yaw ? Math.max(.72, Math.cos(o.yaw * .75)) : 1), s);
  if(tcs >= 3 && tcs <= 4) ctx.rotate(Math.sin(t * 2.3) * .04);
  ctx.fillStyle = 'rgba(0,0,0,.33)'; ctx.beginPath(); ctx.ellipse(0, 3, (sit ? 36 : 28) * kk, 7 * kk + 1, 0, 0, 7); ctx.fill();
  ctx.scale(HK, HK);
  smCatFig(K, t, 0, wk, {sit: sit, arm: arm, armItem: o.cup ? 'cup' : mode, cupCol: o.cup ? o.cup.col : null, eyesClosed: o.eyesClosed || tamEyes(t, tcs, o), chew: ec, headDy: (mode === 'bowl' ? 11 + eb * 4 + (ec ? Math.sin(t * 16) * 1.1 : 0) : (mode === 'eat' ? eb * 6 + (ec ? Math.sin(t * 16) * .8 : 0) : 0)) + (tcs >= 2 && tcs <= 4 ? 2 : 0), sleeve: oi === 3 ? of.d : of.c,
    dress: function(by){ heroDress(of, oi, by); },
    after: function(hx, hy, by){
      heroAcc(hx, hy, by); tamFx(hx, hy, by, t, tcs, o);
      // грязь и запах
      if(dv > 30){ for(var di = 0; di < Math.floor((dv - 30) / 10) + 1; di++){ ctx.fillStyle = 'rgba(60,40,20,.45)'; ctx.beginPath(); ctx.arc(-9 + ((di * 29) % 18), by + 9 + ((di * 17) % 15), 1 + (di % 3) * .5, 0, 7); ctx.fill(); }
        if(dv >= 70){ ctx.strokeStyle = 'rgba(120,160,60,.7)'; ctx.lineWidth = 1.2; for(var fi = 0; fi < 3; fi++){ ctx.beginPath(); ctx.moveTo(-8 + fi * 8, by - 42); ctx.quadraticCurveTo(-10 + fi * 8 + Math.sin(t * 4 + fi) * 2, by - 48, -8 + fi * 8, by - 54); ctx.stroke(); } } }
    }});
  ctx.restore();
  if(o.hold){ ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(o.hold, x, y - 84 * HK * s + (sit ? 11 * HK * s : 0)); }
}
function sleepHead(x, y, s){
  var OL = 'rgba(18,9,4,.78)'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  [-1, 1].forEach(function(m){ ctx.fillStyle = FURC; ctx.beginPath(); ctx.moveTo(m * 5, -8); ctx.lineTo(m * 20, -34); ctx.lineTo(m * 29, -4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#f0a0b0'; ctx.beginPath(); ctx.moveTo(m * 9, -9); ctx.lineTo(m * 19, -26); ctx.lineTo(m * 25, -6); ctx.closePath(); ctx.fill(); });
  ctx.fillStyle = FURC; rr(-32, -24, 64, 48, 22); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.fillStyle = CREAMC; ctx.beginPath(); ctx.ellipse(0, 12, 15, 10, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,120,145,.42)'; ctx.beginPath(); ctx.ellipse(-21, 8, 6, 4, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(21, 8, 6, 4, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#6a3a1a'; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-18, -2); ctx.quadraticCurveTo(-12, 4, -6, -2); ctx.moveTo(6, -2); ctx.quadraticCurveTo(12, 4, 18, -2); ctx.stroke();
  ctx.fillStyle = '#d87888'; ctx.beginPath(); ctx.moveTo(-3.5, 5); ctx.lineTo(3.5, 5); ctx.lineTo(0, 9.5); ctx.fill(); ctx.lineCap = 'butt'; ctx.restore();
}

/* ---------- телевизор ---------- */
