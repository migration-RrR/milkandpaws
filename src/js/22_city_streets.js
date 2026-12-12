/* ---------- город: три слоя с деталями ---------- */
function hr(k, s){ var v = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
function bwin(bx, by, bw, bh, k, nf, lit, cw, ch){
  var day = mixCol('#0c1230', '#a8c8e4', 1 - nf);
  for(var wy = by + 8; wy + ch < by + bh - 5; wy += ch + 6){
    for(var wx = bx + 6; wx + cw < bx + bw - 4; wx += cw + 6){
      var r = hr(k * 13 + wx * .37, wy * .19), on = r < lit && nf > .18;
      if(on){
        ctx.fillStyle = r < lit * .22 ? 'rgba(150,200,255,' + (.5 + .35 * nf) + ')' : 'rgba(255,' + (200 + Math.floor(r * 40)) + ',' + (120 + Math.floor(r * 60)) + ',' + (.6 + .35 * nf) + ')';
        ctx.fillRect(wx, wy, cw, ch); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(wx, wy, cw, 2);
        if(r > lit * .6){ ctx.fillStyle = 'rgba(40,20,10,.35)'; ctx.fillRect(wx + cw - 3, wy, 3, ch); }
      }else{
        ctx.fillStyle = day; ctx.globalAlpha = .75; ctx.fillRect(wx, wy, cw, ch); ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(wx, wy, cw, 2);
      }
    }
  }
}
function broof(bx, top, bw, k, col, nf){
  var kind = Math.floor(hr(k, 2) * 6), cx = bx + bw * (.3 + hr(k, 3) * .4);
  ctx.fillStyle = col;
  if(kind === 1){ ctx.fillRect(cx - 1, top - 34, 2, 34); ctx.fillStyle = (Math.sin(game.time * 3 + k) > 0 && nf > .2) ? '#ff4a3a' : '#7a2a2a'; ctx.fillRect(cx - 2, top - 38, 4, 4); if(nf > .2 && Math.sin(game.time * 3 + k) > 0) GL(cx, top - 36, 22, .5, '255,70,50'); }
  else if(kind === 2){ ctx.fillRect(cx - 9, top - 22, 18, 16); ctx.beginPath(); ctx.moveTo(cx - 10, top - 22); ctx.lineTo(cx, top - 30); ctx.lineTo(cx + 10, top - 22); ctx.fill(); ctx.fillRect(cx - 8, top - 6, 2, 6); ctx.fillRect(cx + 6, top - 6, 2, 6); }
  else if(kind === 3){ ctx.fillRect(bx + bw * .2, top - 16, bw * .6, 16); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(bx + bw * .2, top - 16, bw * .6, 2); }
  else if(kind === 4){ ctx.beginPath(); ctx.moveTo(bx - 2, top); ctx.lineTo(bx + 8, top - 18); ctx.lineTo(bx + bw - 8, top - 18); ctx.lineTo(bx + bw + 2, top); ctx.fill(); }
  else if(kind === 5){ ctx.fillRect(bx + 6, top - 9, 14, 9); ctx.fillRect(bx + 26, top - 7, 10, 7); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(bx + 6, top - 9, 14, 2); }
  ctx.fillStyle = col; ctx.fillRect(bx - 1, top - 3, bw + 2, 3);
}
function dcityFar(D, hh, nf){
  var sk = skyAt(hh), col = mixCol(sk[1], mixCol('#0c1028', '#3a5470', 1 - nf), .76), cell = 54, off = D * .05, k0 = Math.floor(off / cell) - 1, k;
  var hg = ctx.createLinearGradient(0, 300, 0, 462); hg.addColorStop(0, 'rgba(0,0,0,0)'); hg.addColorStop(1, nf > .3 ? 'rgba(210,100,130,' + (.28 * nf) + ')' : 'rgba(255,240,220,.3)'); ctx.fillStyle = hg; ctx.fillRect(0, 300, W, 162);
  for(k = k0; k < k0 + Math.ceil(W / cell) + 3; k++){
    var bw = cell * (.8 + hr(k, 1) * .55), bh = 120 + hr(k, 4) * 140, bx = k * cell - off + hr(k, 5) * 12, top = 462 - bh;
    ctx.fillStyle = col; ctx.fillRect(bx, top, bw, bh);
    if(hr(k, 6) > .72){ ctx.beginPath(); ctx.moveTo(bx + bw * .2, top); ctx.lineTo(bx + bw * .5, top - 36); ctx.lineTo(bx + bw * .8, top); ctx.fill(); }
    if(nf > .25){ ctx.fillStyle = 'rgba(255,210,140,' + (.5 * nf) + ')'; for(var wy = top + 8; wy < 454; wy += 14) for(var wx = bx + 5; wx < bx + bw - 6; wx += 10) if(hr(k * 7 + wx * .3, wy * .2) < .18) ctx.fillRect(wx, wy, 3, 4); }
  }
}
function dcityMid(D, hh, nf){
  var cell = 86, off = D * .16, k0 = Math.floor(off / cell) - 1, k, tones = ['#1c2446', '#242a4a', '#1a2240', '#2a2c4c'];
  for(k = k0; k < k0 + Math.ceil(W / cell) + 3; k++){
    var bw = cell * (.82 + hr(k, 11) * .42), bh = 100 + hr(k, 14) * 120, bx = k * cell - off + hr(k, 15) * 10, top = 462 - bh;
    var col = mixCol(tones[Math.floor(hr(k, 12) * 4)], '#8aa6c0', (1 - nf) * .7), dark = mixCol(col, '#04060f', .3);
    ctx.fillStyle = col; ctx.fillRect(bx, top, bw, bh);
    ctx.fillStyle = dark; ctx.fillRect(bx + bw - bw * .18, top, bw * .18, bh);
    ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(bx, top, bw, 3);
    broof(bx, top, bw, k, col, nf);
    bwin(bx, top + 4, bw * .82, bh - 4, k, nf, .5, 9, 12);
    if(hr(k, 16) > .55){ ctx.fillStyle = dark; for(var fy = top + 40; fy < 440; fy += 44) ctx.fillRect(bx + 3, fy, bw * .8, 2); }
  }
}
var SHOPN = ['КАФЕ', 'РЫБА', 'МОЛОКО', 'ЦВЕТЫ', 'ПЕКАРНЯ', 'КНИГИ', 'АПТЕКА', 'ЛАВКА'];
function dcityNear(D, hh, nf){
  var cell = 132, off = D * .38, k0 = Math.floor(off / cell) - 1, k, pal = ['#6a3c30', '#4a4a62', '#3a5450', '#6a5238', '#5a3a4a'];
  for(k = k0; k < k0 + Math.ceil(W / cell) + 3; k++){
    if(hr(k, 21) > .86) continue;
    var bw = cell * (.78 + hr(k, 22) * .2), bh = 150 + hr(k, 24) * 70, bx = k * cell - off + hr(k, 25) * 8, top = 462 - bh, shopH = 66;
    var col = mixCol(pal[Math.floor(hr(k, 23) * 5)], '#0a0c1e', nf * .5), dark = mixCol(col, '#04060f', .35), light = mixCol(col, '#ffffff', .12);
    ctx.fillStyle = dark; ctx.fillRect(bx - 2, top - 2, bw + 4, bh + 2);
    ctx.fillStyle = col; ctx.fillRect(bx, top, bw, bh);
    ctx.fillStyle = light; ctx.fillRect(bx - 4, top - 6, bw + 8, 7); ctx.fillStyle = dark; ctx.fillRect(bx - 4, top, bw + 8, 2);
    broof(bx, top - 6, bw, k + 50, dark, nf);
    for(var by = top + 8, row = 0; by + 24 < 462 - shopH; by += 40, row++){
      for(var wx = bx + 10, c = 0; wx + 18 < bx + bw - 6; wx += 30, c++){
        var r = hr(k * 31 + c * 7, row * 3), on = r < .55 && nf > .18;
        ctx.fillStyle = '#1a0f0a'; ctx.fillRect(wx - 2, by - 2, 22, 28);
        ctx.fillStyle = on ? 'rgba(255,' + (190 + Math.floor(r * 50)) + ',' + (110 + Math.floor(r * 70)) + ',.95)' : mixCol('#101830', '#a8c8e4', 1 - nf);
        ctx.fillRect(wx, by, 18, 24);
        if(on){ ctx.fillStyle = 'rgba(30,14,6,.45)'; ctx.fillRect(wx, by, 4, 24); ctx.fillRect(wx + 14, by, 4, 24); GL(wx + 9, by + 12, 22, .12, '255,200,120'); }
        ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(wx, by, 18, 2); ctx.fillStyle = dark; ctx.fillRect(wx + 8, by, 2, 24); ctx.fillRect(wx - 3, by + 25, 24, 3);
        if(r > .6 && r < .8){ ctx.fillStyle = '#6a7a84'; ctx.fillRect(wx - 3, by + 17, 24, 2); ctx.fillStyle = '#3a8a48'; ctx.beginPath(); ctx.arc(wx + 4, by + 16, 3, 0, 7); ctx.arc(wx + 11, by + 15, 3.5, 0, 7); ctx.fill(); }
      }
    }
    var sy = 462 - shopH; ctx.fillStyle = dark; ctx.fillRect(bx, sy, bw, shopH);
    var glow = nf > .15, gw = bw * .62, gx = bx + 8;
    ctx.fillStyle = '#120a06'; ctx.fillRect(gx - 2, sy + 18, gw + 4, shopH - 18);
    var sg = ctx.createLinearGradient(0, sy + 20, 0, 462); sg.addColorStop(0, glow ? '#ffd890' : '#9ec4d8'); sg.addColorStop(1, glow ? '#e0a050' : '#7aa4b8'); ctx.fillStyle = sg; ctx.fillRect(gx, sy + 20, gw, shopH - 22);
    ctx.fillStyle = 'rgba(60,30,12,.55)'; for(var sh = 0; sh < 3; sh++) ctx.fillRect(gx + 4, sy + 30 + sh * 12, gw - 8, 2);
    ctx.fillStyle = 'rgba(80,40,20,.75)'; for(var it = 0; it < 4; it++) ctx.fillRect(gx + 8 + it * (gw / 4.4), sy + 36 + (it % 2) * 10, 8, 8);
    if(glow) GL(gx + gw / 2, sy + 40, 54, .2, '255,200,120');
    var dx2 = gx + gw + 8; ctx.fillStyle = '#120a06'; ctx.fillRect(dx2 - 2, sy + 14, bw - (dx2 - bx) - 4, shopH - 14); ctx.fillStyle = glow ? '#e0a860' : '#7a5a3a'; ctx.fillRect(dx2, sy + 16, bw - (dx2 - bx) - 8, shopH - 16);
    var ac1 = hr(k, 26) > .5 ? '#c84a3a' : '#2f7a7a';
    for(var a = 0; a < 6; a++){ ctx.fillStyle = (a & 1) ? ac1 : '#f0e4c8'; ctx.fillRect(bx + 4 + a * ((bw - 8) / 6), sy + 8, (bw - 8) / 6 + 1, 14); }
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(bx + 4, sy + 22, bw - 8, 3);
    var nm = SHOPN[Math.floor(hr(k, 27) * SHOPN.length)]; ctx.fillStyle = '#1a0f07'; ctx.fillRect(bx + 8, sy - 4, bw - 16, 12); smt(nm, bx + bw / 2, sy + 2, 8, glow ? '#ffe090' : '#e8dcc0');
  }
  var fg = ctx.createLinearGradient(0, 420, 0, 462); fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(1, nf > .3 ? 'rgba(120,70,110,.22)' : 'rgba(255,255,255,.12)'); ctx.fillStyle = fg; ctx.fillRect(0, 420, W, 42);
}
function dhedge(D, nf){
  var cell = 46, k0 = Math.floor(D / cell) - 1, col = mixCol('#1a3a24', '#3a8a48', 1 - nf);
  for(var k = k0; k < k0 + Math.ceil(W / cell) + 2; k++){ var x = k * cell - D, h = 12 + hr(k, 31) * 8; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 12, 462 - h / 2, h * .8, 0, 7); ctx.arc(x + 30, 462 - h / 2 + 2, h * .7, 0, 7); ctx.fill(); }
}
function dbench(x, nf){
  var wood = mixCol('#2a1a10', '#8a5a2c', 1 - nf * .55);
  ctx.fillStyle = '#1a1a22'; ctx.fillRect(x + 2, 444, 3, 18); ctx.fillRect(x + 34, 444, 3, 18); ctx.fillStyle = wood; ctx.fillRect(x, 440, 40, 4); ctx.fillRect(x, 430, 40, 3); ctx.fillRect(x, 435, 40, 2);
}
function dstop(x, nf){
  ctx.fillStyle = '#1a1a22'; ctx.fillRect(x, 400, 3, 62); ctx.fillRect(x + 66, 400, 3, 62); ctx.fillStyle = 'rgba(20,24,40,.9)'; ctx.fillRect(x - 4, 396, 78, 6);
  ctx.fillStyle = nf > .2 ? 'rgba(255,230,160,.35)' : 'rgba(160,200,220,.4)'; ctx.fillRect(x + 4, 404, 60, 44); ctx.fillStyle = '#c84a3a'; ctx.fillRect(x + 20, 384, 28, 12); smt('АВТОБУС', x + 34, 390, 7, '#fff'); if(nf > .2) GL(x + 34, 430, 50, .25, '255,230,160');
  dbench(x + 14, nf);
}

function dlamp(x, nf){
  ctx.fillStyle = '#1a1a22'; ctx.fillRect(x - 2, 380, 4, 90); ctx.fillRect(x - 2, 380, 20, 4); ctx.fillStyle = '#3a3a46'; ctx.fillRect(x + 10, 383, 12, 5);
  ctx.fillStyle = nf > .2 ? '#ffe8a8' : '#c8c8c0'; ctx.fillRect(x + 12, 388, 8, 3);
  if(nf > .2){ GL(x + 16, 392, 70, .5 * nf, '255,226,150'); ctx.fillStyle = 'rgba(255,230,160,' + (.12 * nf) + ')'; ctx.beginPath(); ctx.moveTo(x + 12, 391); ctx.lineTo(x - 18, 470); ctx.lineTo(x + 50, 470); ctx.closePath(); ctx.fill(); }
}
function dtree(x, nf){
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(x - 4, 420, 8, 50); ctx.fillStyle = mixCol('#1a3a24', '#3a8a48', 1 - nf);
  ctx.beginPath(); ctx.arc(x, 410, 26, 0, 7); ctx.arc(x - 18, 424, 18, 0, 7); ctx.arc(x + 18, 424, 18, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.arc(x - 8, 402, 12, 0, 7); ctx.fill();
}
function dBarFront(dx, nf, open){
  var x = dx - 110, y = 140, w = 220;
  R('rgba(0,0,0,.3)', x + 6, 470, w, 8);
  R('#1a0f07', x - 4, y - 8, w + 8, 340); var g = ctx.createLinearGradient(0, y, 0, 470); g.addColorStop(0, '#8a4a30'); g.addColorStop(1, '#6a3220'); ctx.fillStyle = g; ctx.fillRect(x, y, w, 330);
  for(var by = y + 4, i = 0; by < 470; by += 10, i++){ R('rgba(30,10,4,.35)', x, by, w, 1); for(var bx = x + ((i & 1) ? 12 : 0); bx < x + w; bx += 24) R('rgba(30,10,4,.3)', bx, by, 1, 10); }
  R('#3a2414', x - 8, y - 10, w + 16, 14); R('#6a4326', x - 8, y - 10, w + 16, 4);
  R('#1a0f07', x + 6, 220, 82, 100); R('#3a2a1a', x + 9, 223, 76, 94);
  var wg = ctx.createLinearGradient(0, 223, 0, 317); wg.addColorStop(0, open ? '#ffd890' : '#4a3a2a'); wg.addColorStop(1, open ? '#e0a050' : '#2a1e14'); ctx.fillStyle = wg; ctx.fillRect(x + 12, 226, 70, 88);
  R('#3a2414', x + 45, 226, 3, 88); R('#3a2414', x + 12, 268, 70, 3);
  R('#1a0f07', x + 134, 220, 82, 100); R('#3a2a1a', x + 137, 223, 76, 94); ctx.fillStyle = wg; ctx.fillRect(x + 140, 226, 70, 88); R('#3a2414', x + 173, 226, 3, 88); R('#3a2414', x + 140, 268, 70, 3);
  if(open){ ctx.fillStyle = 'rgba(30,16,8,.8)'; ctx.beginPath(); ctx.arc(x + 28, 298, 7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 22, 294); ctx.lineTo(x + 22, 286); ctx.lineTo(x + 27, 291); ctx.fill(); ctx.beginPath(); ctx.arc(x + 62, 300, 6, 0, 7); ctx.fill(); }
  // дверь
  R('#1a0f07', dx - 28, 238, 56, 232); R('#5a3418', dx - 25, 241, 50, 229); var dgl = open ? '#ffd890' : '#4a3a2a'; R(dgl, dx - 18, 252, 36, 62); R('#3a2414', dx - 1, 252, 2, 62); R('#e0b060', dx + 15, 372, 5, 5);
  if(open) GL(dx, 330, 110, .3, '255,200,120');
  // навес
  for(i = 0; i < 8; i++) R(i & 1 ? '#c84a3a' : '#f4ecd8', dx - 56 + i * 14, 200, 14, 36); ctx.fillStyle = '#c84a3a'; for(i = 0; i < 8; i++){ ctx.beginPath(); ctx.arc(dx - 49 + i * 14, 236, 7, 0, Math.PI); ctx.fill(); }
  R('rgba(0,0,0,.25)', dx - 56, 236, 112, 4);
  // вывеска
  R('#1a0f07', dx - 3, y + 4, 6, 40); R('#1a0f07', x + 38, y + 36, 144, 44); R('#6a4326', x + 41, y + 39, 138, 38); R('#2a190d', x + 45, y + 43, 130, 30);
  smt('MILK & PAWS', dx, y + 58, 16, nf > .2 ? '#ffe090' : '#e0b060'); if(nf > .2) GL(dx, y + 58, 100, .22, '255,200,100');
  R(open ? '#ffd870' : '#8a3a2a', dx + 40, 336, 38, 16); smt(open ? 'OPEN' : 'ЗАКРЫТО', dx + 59, 344, 8, open ? '#3a2414' : '#ffdcd6');
}
function dApartFront(dx, nf){
  var x = dx - 120, y = 80, w = 240;
  R('rgba(0,0,0,.3)', x + 6, 470, w, 8); R('#1a0f07', x - 4, y - 8, w + 8, 400);
  var g = ctx.createLinearGradient(0, y, 0, 470); g.addColorStop(0, '#9a8a74'); g.addColorStop(1, '#7a6a58'); ctx.fillStyle = g; ctx.fillRect(x, y, w, 390);
  R('#4a3a2a', x - 6, y - 10, w + 12, 12); R('#7a6a58', x - 6, y - 10, w + 12, 3);
  for(var r = 0; r < 5; r++) for(var c = 0; c < 4; c++){
    var wx = x + 14 + c * 56, wy = y + 14 + r * 62, lit = ((r * 7 + c * 3 + 1) % 3) !== 0 && (nf > .25 || ((r + c) % 4 === 0));
    R('#1a0f07', wx, wy, 40, 46); R(lit ? '#ffd890' : '#4a5a6a', wx + 3, wy + 3, 34, 40); if(lit) R('rgba(255,200,120,.35)', wx + 3, wy + 3, 34, 14);
    R('#3a2a1a', wx + 19, wy + 3, 2, 40); R('#3a2a1a', wx + 3, wy + 22, 34, 2); R('#6a5a48', wx - 3, wy + 46, 46, 4);
    if((r + c) % 3 === 0){ ctx.fillStyle = '#3a7a44'; ctx.beginPath(); ctx.arc(wx + 8, wy + 44, 6, 0, 7); ctx.arc(wx + 18, wy + 43, 5, 0, 7); ctx.fill(); }
    if(lit && nf > .25) GL(wx + 20, wy + 24, 34, .14, '255,200,120');
  }
  R('#1a0f07', dx - 30, 396, 60, 74); R('#4a2c18', dx - 27, 399, 54, 71); R(nf > .15 ? '#ffd890' : '#9ab0b8', dx - 20, 406, 40, 44); R('#3a2414', dx - 1, 406, 2, 44); R('#e0b060', dx + 18, 438, 4, 4);
  if(nf > .15) GL(dx, 440, 90, .3, '255,200,120');
  R('#3a2414', dx - 40, 388, 80, 8); R('#c84a3a', dx - 40, 388, 80, 3); R('#1a0f07', dx + 40, 372, 40, 18); smt('ДОМ 7', dx + 60, 381, 10, '#ffe8a0');
  R('#3a2a1a', x + 20, 40, 3, 30); R('#8a8a90', x + 14, 36, 16, 6);
}
function dCar(cx, gy, D, lights, cat, honk, nf){
  ctx.save(); ctx.translate(cx, gy);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 2, 76, 8, 0, 0, 7); ctx.fill();
  if(lights){ var bg = ctx.createLinearGradient(66, 0, 300, 0); bg.addColorStop(0, 'rgba(255,240,170,' + (.42 * (.4 + nf)) + ')'); bg.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(66, -24); ctx.lineTo(300, -52); ctx.lineTo(300, 12); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#1a1a1a'; rr(-68, -34, 136, 30, 10); ctx.fill();
  var bgd = ctx.createLinearGradient(0, -34, 0, -4); bgd.addColorStop(0, '#f2e8d0'); bgd.addColorStop(1, '#c8b890'); ctx.fillStyle = bgd; rr(-66, -32, 132, 26, 9); ctx.fill();
  ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.moveTo(-36, -32); ctx.lineTo(-27, -62); ctx.lineTo(32, -62); ctx.lineTo(46, -32); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.moveTo(-33, -32); ctx.lineTo(-25, -59); ctx.lineTo(30, -59); ctx.lineTo(43, -32); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#9ad0e0'; ctx.beginPath(); ctx.moveTo(-28, -35); ctx.lineTo(-22, -56); ctx.lineTo(0, -56); ctx.lineTo(0, -35); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(5, -35); ctx.lineTo(5, -56); ctx.lineTo(28, -56); ctx.lineTo(39, -35); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-20, -54, 4, 16);
  if(cat){ ctx.fillStyle = FURC; ctx.beginPath(); ctx.arc(14, -44, 10, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(6, -50); ctx.lineTo(7, -62); ctx.lineTo(13, -54); ctx.fill(); ctx.beginPath(); ctx.moveTo(22, -50); ctx.lineTo(21, -62); ctx.lineTo(15, -54); ctx.fill(); R('#fff', 15, -47, 4, 4); R(EYEC, 17, -46, 2, 3); R('#e07888', 21, -41, 3, 2); }
  R('#2f7a7a', -66, -20, 132, 5); R('#c8c8c8', -72, -14, 7, 8); R('#c8c8c8', 65, -14, 7, 8);
  ctx.fillStyle = lights ? '#fff4b0' : '#e8d890'; ctx.beginPath(); ctx.arc(61, -24, 5, 0, 7); ctx.fill(); ctx.fillStyle = lights ? '#ff4040' : '#8a2a2a'; ctx.fillRect(-66, -26, 5, 8);
  if(lights) GL(61, -24, 40, .5, '255,240,170');
  for(var k = 0; k < 2; k++){ var wx = k ? 38 : -38; ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(wx, -4, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#9a9a9a'; ctx.beginPath(); ctx.arc(wx, -4, 6, 0, 7); ctx.fill(); ctx.strokeStyle = '#444'; ctx.lineWidth = 2; var wa = D / 12; ctx.beginPath(); ctx.moveTo(wx + Math.cos(wa) * 6, -4 + Math.sin(wa) * 6); ctx.lineTo(wx - Math.cos(wa) * 6, -4 - Math.sin(wa) * 6); ctx.moveTo(wx + Math.cos(wa + 1.57) * 6, -4 + Math.sin(wa + 1.57) * 6); ctx.lineTo(wx - Math.cos(wa + 1.57) * 6, -4 - Math.sin(wa + 1.57) * 6); ctx.stroke(); }
  if(honk > 0){ ctx.strokeStyle = 'rgba(255,230,140,' + Math.min(1, honk * 2) + ')'; ctx.lineWidth = 2; for(k = 0; k < 3; k++){ ctx.beginPath(); ctx.arc(30, -66, 10 + k * 8 + (1 - honk) * 8, -2.3, -.8); ctx.stroke(); } smt('ПИП-ПИП!', 30, -92, 12, '#ffe8a0'); }
  ctx.restore();
}
function dBus(cx, gy, D, lights, cat, honk, nf){
  if(byCar()){ dCar(cx, gy, D, lights, cat, honk, nf); return; }
  var i;
  ctx.save(); ctx.translate(cx, gy);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 2, 94, 8, 0, 0, 7); ctx.fill();
  if(lights){ var bg0 = ctx.createLinearGradient(84, 0, 320, 0); bg0.addColorStop(0, 'rgba(255,240,170,' + (.42 * (.4 + nf)) + ')'); bg0.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = bg0; ctx.beginPath(); ctx.moveTo(84, -22); ctx.lineTo(320, -50); ctx.lineTo(320, 12); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#16120e'; rr(-90, -74, 180, 70, 11); ctx.fill();
  var bgd = ctx.createLinearGradient(0, -72, 0, -6); bgd.addColorStop(0, '#f4e9c8'); bgd.addColorStop(1, '#d2bf90'); ctx.fillStyle = bgd; rr(-88, -72, 176, 66, 10); ctx.fill();
  R('#c8503a', -88, -26, 176, 8); R('#2f7a7a', -88, -18, 176, 5);
  ctx.fillStyle = '#16120e'; rr(-34, -72, 68, 11, 3); ctx.fill(); smt('7 · MILK & PAWS', 0, -66, 7, '#ffb040');
  ctx.fillStyle = '#16120e';
  [-80, -56, 14, 38].forEach(function(x){ rr(x - 1, -58, 24, 26, 4); ctx.fill(); });
  rr(-34, -60, 28, 52, 3); ctx.fill();
  ctx.fillStyle = '#9ad0e0';
  [-80, -56, 14, 38].forEach(function(x){ rr(x + 1, -56, 20, 22, 3); ctx.fill(); });
  ctx.fillStyle = '#8cc4d6'; ctx.fillRect(-32, -58, 11, 38); ctx.fillRect(-19, -58, 11, 38); R('#16120e', -21, -58, 2, 38);
  ctx.fillStyle = '#9ad0e0'; ctx.beginPath(); ctx.moveTo(62, -58); ctx.lineTo(84, -58); ctx.lineTo(86, -30); ctx.lineTo(62, -30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(3, -54, 4, 16); ctx.fillRect(-77, -54, 4, 16);
  ctx.fillStyle = lights ? '#fff4b0' : '#e8d890'; ctx.beginPath(); ctx.arc(83, -22, 5, 0, 7); ctx.fill(); ctx.fillStyle = lights ? '#ff4040' : '#8a2a2a'; ctx.fillRect(-88, -30, 5, 9);
  if(lights) GL(83, -22, 40, .5, '255,240,170');
  for(var k = 0; k < 2; k++){ var wx = k ? 52 : -52; ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(wx, -4, 14, 0, 7); ctx.fill(); ctx.fillStyle = '#9a9a9a'; ctx.beginPath(); ctx.arc(wx, -4, 6.5, 0, 7); ctx.fill(); ctx.strokeStyle = '#444'; ctx.lineWidth = 2; var wa = D / 12; ctx.beginPath(); ctx.moveTo(wx + Math.cos(wa) * 6.5, -4 + Math.sin(wa) * 6.5); ctx.lineTo(wx - Math.cos(wa) * 6.5, -4 - Math.sin(wa) * 6.5); ctx.stroke(); }
  if(honk > 0){ ctx.strokeStyle = 'rgba(255,230,140,' + Math.min(1, honk * 2) + ')'; ctx.lineWidth = 2; for(i = 0; i < 3; i++){ ctx.beginPath(); ctx.arc(40, -80, 10 + i * 8 + (1 - honk) * 8, -2.3, -.8); ctx.stroke(); } smt('БИ-БИП!', 40, -106, 12, '#ffe8a0'); }
  ctx.restore();
}
function drawDriveInterior(progress, moving){
  var a = Math.max(0, Math.min(1, progress));
  if(a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  // затемнение салона по краям и широкое лобовое стекло
  var vg = ctx.createLinearGradient(0,0,0,190); vg.addColorStop(0,'rgba(8,10,13,.88)'); vg.addColorStop(1,'rgba(8,10,13,0)');
  ctx.fillStyle = vg; ctx.fillRect(0,0,W,190);
  ctx.fillStyle = '#17191b'; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(34,0); ctx.lineTo(78,82); ctx.lineTo(0,130); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(W,0); ctx.lineTo(W-34,0); ctx.lineTo(W-78,82); ctx.lineTo(W,130); ctx.closePath(); ctx.fill();
  // стойки и уплотнитель стекла
  ctx.strokeStyle = '#090b0d'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(28,0); ctx.lineTo(92,150); ctx.moveTo(W-28,0); ctx.lineTo(W-92,150); ctx.stroke();
  // капот
  var hood = ctx.createLinearGradient(0,475,0,560); hood.addColorStop(0,'#343638'); hood.addColorStop(1,'#111315');
  ctx.fillStyle = hood; ctx.beginPath(); ctx.moveTo(0,500); ctx.quadraticCurveTo(W/2,450,W,500); ctx.lineTo(W,650); ctx.lineTo(0,650); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(220,210,190,.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0,506); ctx.quadraticCurveTo(W/2,462,W,506); ctx.stroke();
  // приборная панель
  ctx.fillStyle = '#171819'; ctx.beginPath(); ctx.moveTo(0,540); ctx.quadraticCurveTo(W/2,490,W,540); ctx.lineTo(W,650); ctx.lineTo(0,650); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#282b2c'; rr(105,535,270,43,12); ctx.fill();
  ctx.fillStyle = '#b78a4c'; ctx.font = '10px "Courier New",monospace'; ctx.textAlign='center'; ctx.fillText('MILK & PAWS  •  DRIVE',240,561);
  // руль с лапками главного героя — вид от первого лица
  ctx.save(); ctx.translate(W/2,610); ctx.rotate(moving ? Math.sin(game.time*1.4)*.035 : 0);
  ctx.strokeStyle = '#08090a'; ctx.lineWidth = 19; ctx.beginPath(); ctx.arc(0,0,68,Math.PI*1.08,Math.PI*1.92); ctx.stroke();
  ctx.strokeStyle = '#55504a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0,0,58,Math.PI*1.08,Math.PI*1.92); ctx.stroke();
  ctx.fillStyle = '#26292b'; ctx.beginPath(); ctx.moveTo(-13,-6); ctx.lineTo(-46,-54); ctx.lineTo(-35,-60); ctx.lineTo(0,-20); ctx.lineTo(35,-60); ctx.lineTo(46,-54); ctx.lineTo(13,-6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c88f62';
  [-1,1].forEach(function(m){
    ctx.save(); ctx.translate(m*53,-42); ctx.rotate(m*.18);
    ctx.beginPath(); ctx.ellipse(0,0,19,13,0,0,7); ctx.fill();
    for(var j=0;j<3;j++){ ctx.beginPath(); ctx.ellipse(m*(-10+j*9),-10,4.2,6,0,0,7); ctx.fill(); }
    ctx.fillStyle='rgba(115,65,48,.55)'; ctx.beginPath(); ctx.ellipse(0,3,5,3,0,0,7); ctx.fill(); ctx.restore(); ctx.fillStyle='#c88f62';
  });
  ctx.restore();
  // короткая надпись во время пересадки в салон
  if(a < .98){ ctx.fillStyle='rgba(8,8,8,'+(a*.72)+')'; ctx.fillRect(0,0,W,H); ctx.globalAlpha=a; TX('САДИМСЯ ЗА РУЛЬ…',W/2,300,15,'#f0d5a0'); }
  ctx.restore();
}

function renderDrive(){
  var d = DRV; if(!d){ ctx.fillStyle = '#0a0705'; ctx.fillRect(0, 0, W, H); return; }
  var flip = d.mode === 'work' || d.mode === 'walk', walk = d.mode === 'walk';
  if(flip){
    ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1);
    var _ft = Object.getPrototypeOf(ctx).fillText;
    ctx.fillText = function(t, x, y, mw){ var a = ctx.textAlign; ctx.save(); ctx.translate(x, y); ctx.scale(-1, 1); ctx.textAlign = (a === 'left' || a === 'start') ? 'right' : ((a === 'right' || a === 'end') ? 'left' : a); _ft.call(ctx, t, 0, 0); ctx.restore(); };
  }
  var t = d.t, seg = d.seg, D = d.mode === 'car' ? 0 : driveD(t, seg) * (d.vk || 1), hh = game.clock / 60, nf = nightF(hh), home = d.mode === 'home', shop = d.mode === 'food' || d.mode === 'cloth' || d.mode === 'gas', car = d.mode === 'car', i;
  function ease(p){ p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }
  dsky(hh, nf);
  dcityFar(D, hh, nf); dcityMid(D, hh, nf); dcityNear(D, hh, nf);
  // фасады
  var X0 = 150, X1 = d.D3 + 190;
  var f0 = X0 - D, f1 = X1 - D;
  var k0f = flip ? 'home' : (d.from || 'bar'), k1f = flip ? 'bar' : (shop ? d.mode : 'home');
  if(f0 > -140 && f0 < W + 140) drvFront(k0f, f0, nf, false);
  if(f1 > -140 && f1 < W + 140) drvFront(k1f, f1, nf, true);
  // тротуар и деревья/фонари
  R(mixCol('#2a2a34', '#7a7a80', 1 - nf), 0, 462, W, 14);
  dhedge(D, nf);
  k0 = Math.floor(D / 520) - 1; for(i = k0; i < k0 + 3; i++){ var sx = i * 520 + 300 - D; if(sx > -90 && sx < W + 30 && Math.abs(sx - f0) > 150 && Math.abs(sx - f1) > 150){ if(i % 2) dstop(sx, nf); else dbench(sx, nf); } }
  var k0 = Math.floor(D / 260) - 1; for(i = k0; i < k0 + 4; i++){ var tx = i * 260 + 100 - D; if(tx > -60 && tx < W + 60 && Math.abs(tx - f0) > 130 && Math.abs(tx - f1) > 130) dtree(tx, nf); }
  k0 = Math.floor(D / 190) - 1; for(i = k0; i < k0 + 5; i++){ var lx = i * 190 + 40 - D; if(lx > -60 && lx < W + 60) dlamp(lx, nf); }
  R(mixCol('#1a1a20', '#9a9aa0', 1 - nf), 0, 474, W, 4);
  var rg = ctx.createLinearGradient(0, 478, 0, H); rg.addColorStop(0, mixCol('#16161c', '#4a4a52', 1 - nf)); rg.addColorStop(1, mixCol('#0c0c10', '#2e2e34', 1 - nf)); ctx.fillStyle = rg; ctx.fillRect(0, 478, W, H - 478);
  ctx.fillStyle = 'rgba(255,230,150,.7)'; for(i = Math.floor(D / 70) - 1; i < Math.floor(D / 70) + 7; i++) ctx.fillRect(i * 70 - D, 560, 36, 5);
  R('rgba(255,255,255,.35)', 0, 482, W, 2); R('rgba(255,255,255,.2)', 0, 628, W, 2);
  // машина
  var CY = flip ? 522 : 590;
  var carX = 250; if(t > seg[0] && !car) carX = 250 - 120 * ease((t - seg[0]) / (seg[1] - seg[0]));
  d.carX = carX;
  var lights = t > seg[0] - .6, sit = true, parked = t > seg[2] + (seg[3] - seg[2]) * .7;
  // В салоне котёнок больше не высовывает мордочку в окно.
  var catIn = false;
  var shake = (t > seg[1] && t < seg[2] + 3) ? Math.sin(t * 28) * .7 : 0;
  if(!walk) dBus(carX, CY + shake, D, lights, catIn, d.honk, nf);
  else if(t < 4.8){ var bxw = 250 - 700 * ease((t - 2.0) / 2.6); dBus(bxw, CY, t > 2 ? (t - 2) * 260 : 0, t > 1.4, false, 0, nf); }
  // кот идёт
  var dr0 = f0, dr1 = f1;
  if(t < seg[0] - .2 && !d.inCar){
    var p = ease((t - .5) / 2.6); var hx = dr0 + (carX - 8 - dr0) * p, hy = 470 + (CY - 470) * p;
    if(t > .4) drawHero(hx, hy, .5 - p * .02, 1, {walk: p > 0 && p < 1});
  }
  // Короткая отдельная анимация посадки: котёнок подходит к двери, запрыгивает внутрь и исчезает за кузовом.
  var boardP = ease((t - (seg[0] - .2)) / .68);
  if(t >= seg[0] - .2 && t < seg[0] + .48 && !d.inCar && !walk){
    ctx.save(); ctx.globalAlpha = 1 - boardP;
    drawHero(carX - 8 + boardP * 19, CY - boardP * 18, .48 * (1 - boardP * .62), 1, {walk: boardP < .25});
    ctx.restore();
  }
  var ex = seg[2] + (seg[3] - seg[2]) * .72;
  if(walk && t >= seg[0] - .2 && t <= ex){ drawHero(carX, CY, .54, 1, {walk: true}); if(nf < 1){ ctx.fillStyle = 'rgba(200,225,245,.85)'; var sw = (t * 9) % 1; ctx.beginPath(); ctx.arc(carX + 22, CY - 54 + sw * 8, 2.2, 0, 7); ctx.fill(); } }
  if(t > ex && t < seg[3] + 1){
    var p2 = ease((t - ex) / ((seg[3] - ex) * .95)); var hx2 = carX + 10 + (dr1 - carX - 10) * p2, hy2 = CY + (470 - CY) * p2;
    drawHero(hx2, hy2, .5 - p2 * .1, 1, {walk: p2 > 0 && p2 < 1});
  }
  // После подхода котёнок садится в машину; поездка остаётся внешним кинематографичным видом.
  if(flip){ delete ctx.fillText; ctx.restore(); }
  // подписи
  var capA = 0, cap1 = '', cap2 = '';
  if(car){ if(d.from === 'bar' && t < seg[0]){ capA = Math.min(1, t / .6, (seg[0] - t) / .5); cap1 = 'СМЕНА ЗАКОНЧЕНА'; cap2 = 'Заработано за день: +' + (game.lastEarn || 0) + ' ◈  ·  В кармане: ' + game.money + ' ◈'; } }
  else if(flip && t < seg[0]){ capA = Math.min(1, t / .6, (seg[0] - t) / .5); cap1 = walk ? 'АВТОБУС УЕХАЛ!' : 'ДЕНЬ ' + game.day; cap2 = walk ? 'Бежим пешком… опоздание: −10% заработка' : (hasCar() ? 'Едем на машине в ' + workName() + ' · приедем к 08:30' : 'Автобус едет в ' + workName() + ' · приедем к 08:30'); }
  else if(t > seg[2] + 1.0 && t < seg[3] - 1.2){ capA = Math.min(1, (t - seg[2] - 1.0) / .6); cap1 = home ? 'ДОМ, МИЛЫЙ ДОМ' : (shop ? (d.mode === 'food' ? 'МАГАЗИН ЕДЫ' : (d.mode === 'gas' ? 'АЗС' : 'ТОРГОВЫЙ ЦЕНТР')) : (walk ? 'ДОБЕЖАЛИ' : 'ПРИЕХАЛИ')); cap2 = home ? 'Пора отдохнуть' : (shop ? (d.mode === 'gas' ? 'Пора заправляться' : 'Пора за покупками') : (walk ? 'Запыхался, но уже в баре' : 'Сегодня будет хороший день')); }
  if(capA > 0){ ctx.fillStyle = 'rgba(14,9,5,' + (.82 * capA) + ')'; ctx.fillRect(0, 172, W, 62); ctx.fillStyle = 'rgba(200,120,56,' + capA + ')'; ctx.fillRect(0, 172, W, 2); ctx.fillRect(0, 232, W, 2); ctx.globalAlpha = capA; TX(cap1, W / 2, 194, 18, '#ffd890'); TX(cap2, W / 2, 218, 10, '#e8dcc0'); ctx.globalAlpha = 1; }
  if(t > seg[1] + 1 && t < seg[2] - 1){ var ha = Math.min(1, (t - seg[1] - 1) / 1.2, (seg[2] - 1 - t) / 1.2) * .75; ctx.globalAlpha = ha; TX(DRVHOLD ? (walk ? 'БЕЖИМ БЫСТРЕЕ!' : 'ЕДЕМ БЫСТРЕЕ!') : (walk ? 'Зажми экран: бежать быстрее' : (hasCar() ? 'Зажми экран: быстрее · тап по машине: сигнал' : 'Зажми экран: быстрее · тап по автобусу: сигнал')), W / 2, 612, 10, '#e8dcc0'); ctx.globalAlpha = 1; }
  if(nf > 0){ ctx.fillStyle = 'rgba(8,8,36,' + (nf * .2) + ')'; ctx.fillRect(0, 0, W, H); }
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 420); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if(d.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + d.fade + ')'; ctx.fillRect(0, 0, W, H); }
}


/* ===================== ЗИМНЯЯ УЛИЦА: снег, тротуар, трафик, прохожие, остановка ===================== */
var DRV_STOPX = 290, DRV_HY = 468;
var STR_K = [
  {f: '#eba85e', l: '#f6e2bc', d: '#c8782c', o: '#e0a050', p: 'striped', cl: '#4a6a9a', cd: '#33507a', eye: '#3a9a50', a: 'scarf', ac: '#d8403a'},
  {f: '#8e949c', l: '#c8ccd0', d: '#5e646c', o: '#b0b4bc', p: 'striped', cl: '#a8486a', cd: '#7a3050', eye: '#d8a838', a: 'cap', ac: '#3a6ac8'},
  {f: '#f4f1ea', l: '#fffaf0', d: '#d6d0c2', o: '#e8e0d0', p: 'solid', cl: '#3a8a7a', cd: '#2a6a5c', eye: '#4a8ad8', a: 'scarf', ac: '#e8b030'},
  {f: '#2a2a2f', l: '#3c3c45', d: '#16161b', o: '#3a3a44', p: 'solid', cl: '#c8603a', cd: '#984828', eye: '#e8c030', a: 'cap', ac: '#e8789a'},
  {f: '#8a5a38', l: '#c9a27a', d: '#5e3a22', o: '#a87848', p: 'striped', cl: '#6a5a9a', cd: '#4c3e7a', eye: '#5ab06a', a: 'scarf', ac: '#7ae0a8'},
  {f: '#f2dfb8', l: '#fbf1da', d: '#d8bc84', o: '#e8d0a0', p: 'solid', cl: '#8a9a3a', cd: '#667426', eye: '#4a9ad0', a: 'cap', ac: '#c8503a'},
  {f: '#34343c', l: '#f4f0e8', d: '#16161c', o: '#3a3a44', p: 'tuxedo', cl: '#5a7a5a', cd: '#3e583e', eye: '#8a5a8a', a: 'scarf', ac: '#f0f0f0'}
];
function snC(nf){ return mixCol('#7d88a8', '#f2f6fc', 1 - nf); }
function snS(nf){ return mixCol('#4e5878', '#c4d0e4', 1 - nf); }
function drvClock(d){
  var t = d.t, s = d.seg, c, k;
  function cl(v){ return Math.max(0, Math.min(1, v)); }
  if(d.mode === 'work' && !byCar()){
    if(t < s[0]) c = d.c0 + (BUS_DEP - d.c0) * cl((t - .5) / Math.max(.1, s[0] - .5));
    else c = BUS_DEP + (BUS_ARR - BUS_DEP) * cl((t - s[0]) / (s[2] - s[0]));
  }else if(d.mode === 'work'){
    var arr = d.carLate ? Math.min(1499, d.c0 + 10) : BUS_ARR; c = d.c0 + (arr - d.c0) * cl((t - s[0]) / (s[2] - s[0]));
  }else if(d.mode === 'car' && d.bus){
    c = d.c0 + (d.busT - d.c0) * cl((t - .5) / Math.max(.1, s[0] - .5));
  }else c = d.c0 + WALK_MIN * cl((t - .3) / (s[2] - .3));
  k = Math.floor(c); var chg = k !== Math.floor(game.clock); game.clock = c; if(chg) topBar();
}
/* снег на крышах зданий */
function dRoofSnow(x0, w, ytop, nf){
  var sn = snC(nf), sh = snS(nf), i;
  R(sh, x0, ytop - 3, w, 4); R(sn, x0 - 2, ytop - 8, w + 4, 7);
  ctx.fillStyle = sn; for(i = 0; i < 9; i++){ var mx = x0 + 10 + i * (w - 20) / 8, mr = 8 + hr(i, 17) * 8; ctx.beginPath(); ctx.ellipse(mx, ytop - 8, mr, 4 + hr(i, 19) * 4, 0, Math.PI, 0); ctx.fill(); }
}
function dSidewalk(D, nf){
  var sn = snC(nf), sh = snS(nf), i, k0;
  var g = ctx.createLinearGradient(0, 450, 0, 480); g.addColorStop(0, mixCol('#566086', '#d6e0f0', 1 - nf)); g.addColorStop(1, sn); ctx.fillStyle = g; ctx.fillRect(0, 450, W, 30);
  ctx.fillStyle = 'rgba(100,120,160,.26)'; k0 = Math.floor(D / 52) - 1; for(i = k0; i < k0 + Math.ceil(W / 52) + 3; i++) ctx.fillRect(i * 52 - D, 456, 1.5, 22);
  ctx.fillStyle = 'rgba(100,120,160,.2)'; ctx.fillRect(0, 466, W, 1.2);
  k0 = Math.floor(D / 70) - 1; for(i = k0; i < k0 + Math.ceil(W / 70) + 3; i++){ var bx = i * 70 + hr(i, 3) * 20 - D, br = 14 + hr(i, 4) * 14; ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(bx, 452, br, 4 + hr(i, 5) * 3, 0, Math.PI, 0); ctx.fill(); }
  R(mixCol('#2c3048', '#aab6cc', 1 - nf), 0, 478, W, 5); R(sn, 0, 476, W, 3); R('rgba(0,0,0,.18)', 0, 483, W, 3);
  for(i = 0; i < 26; i++){ var wx = i * 61 + hr(i, 9) * 50, sx = ((wx - D) % 1586 + 1586) % 1586; if(sx > W) continue; ctx.globalAlpha = Math.max(0, .35 + .55 * Math.sin(game.time * 3 + i * 1.7)); ctx.fillStyle = '#fff'; ctx.fillRect(sx, 456 + hr(i, 11) * 20, 2, 2); } ctx.globalAlpha = 1;
}
function dRoadWinter(D, nf){
  var sn = snC(nf), i, k0;
  var rg = ctx.createLinearGradient(0, 483, 0, H); rg.addColorStop(0, mixCol('#16161c', '#56565f', 1 - nf)); rg.addColorStop(1, mixCol('#0c0c10', '#34343c', 1 - nf)); ctx.fillStyle = rg; ctx.fillRect(0, 483, W, H - 483);
  ctx.fillStyle = 'rgba(225,235,250,.09)'; ctx.fillRect(0, 530, W, 12); ctx.fillRect(0, 604, W, 12);
  ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(0, 536, W, 3); ctx.fillRect(0, 610, W, 3);
  k0 = Math.floor(D / 64) - 1; for(i = k0; i < k0 + Math.ceil(W / 64) + 3; i++){ var bx = i * 64 + hr(i, 21) * 24 - D, br = 22 + hr(i, 22) * 16; ctx.fillStyle = mixCol('#8a94ac', '#e4ecf8', 1 - nf); ctx.beginPath(); ctx.ellipse(bx, 489, br, 5 + hr(i, 23) * 4, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(bx - 2, 488, br * .8, 3 + hr(i, 24) * 3, 0, Math.PI, 0); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,230,150,.7)'; for(i = Math.floor(D / 70) - 1; i < Math.floor(D / 70) + 7; i++) ctx.fillRect(i * 70 - D, 578, 36, 4);
  for(i = 0; i < 30; i++){ var wx = i * 53 + hr(i, 31) * 40, sx = ((wx - D) % 1590 + 1590) % 1590; if(sx > W) continue; ctx.fillStyle = 'rgba(235,242,255,.28)'; ctx.fillRect(sx, 500 + hr(i, 32) * 130, 3 + hr(i, 33) * 4, 1.5); }
  R('rgba(255,255,255,.25)', 0, 630, W, 2);
}
function dhedge(D, nf){
  var cell = 46, k0 = Math.floor(D / cell) - 1, col = mixCol('#142a22', '#3a7a58', 1 - nf), sn = snC(nf);
  for(var k = k0; k < k0 + Math.ceil(W / cell) + 2; k++){ var x = k * cell - D, h = 12 + hr(k, 31) * 8; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 12, 456 - h / 2, h * .8, 0, 7); ctx.arc(x + 30, 456 - h / 2 + 2, h * .7, 0, 7); ctx.fill(); ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(x + 12, 456 - h * 1.05, h * .75, 3.4, 0, Math.PI, 0); ctx.ellipse(x + 30, 456 - h * .9, h * .65, 3, 0, Math.PI, 0); ctx.fill(); }
}
function dbench(x, nf){
  var wood = mixCol('#2a1a10', '#8a5a2c', 1 - nf * .55);
  ctx.fillStyle = '#1a1a22'; ctx.fillRect(x + 2, 444, 3, 18); ctx.fillRect(x + 34, 444, 3, 18); ctx.fillStyle = wood; ctx.fillRect(x, 440, 40, 4); ctx.fillRect(x, 430, 40, 3); ctx.fillRect(x, 435, 40, 2);
  var sn = snC(nf); ctx.fillStyle = sn; ctx.fillRect(x - 1, 437, 42, 3); ctx.beginPath(); ctx.ellipse(x + 20, 429, 20, 3, 0, Math.PI, 0); ctx.fill();
}
function dstop(x, nf){
  var sn = snC(nf); smt('в :05 и :35', x + 34, 377, 7, nf > .2 ? '#ffe8b0' : '#2a2018');
  ctx.fillStyle = '#1a1a22'; ctx.fillRect(x, 400, 3, 62); ctx.fillRect(x + 66, 400, 3, 62); ctx.fillStyle = 'rgba(20,24,40,.9)'; ctx.fillRect(x - 4, 396, 78, 6);
  ctx.fillStyle = nf > .2 ? 'rgba(255,230,160,.35)' : 'rgba(160,200,220,.4)'; ctx.fillRect(x + 4, 404, 60, 44); ctx.fillStyle = '#c84a3a'; ctx.fillRect(x + 20, 384, 28, 12); smt('АВТОБУС', x + 34, 390, 7, '#fff'); if(nf > .2) GL(x + 34, 430, 50, .25, '255,230,160');
  R(sn, x - 5, 392, 80, 5); ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(x + 20, 392, 18, 4, 0, Math.PI, 0); ctx.ellipse(x + 52, 392, 16, 3.4, 0, Math.PI, 0); ctx.fill();
  dbench(x + 14, nf);
}
function dlamp(x, nf){
  ctx.fillStyle = '#1a1a22'; ctx.fillRect(x - 2, 380, 4, 90); ctx.fillRect(x - 2, 380, 20, 4); ctx.fillStyle = '#3a3a46'; ctx.fillRect(x + 10, 383, 12, 5);
  ctx.fillStyle = nf > .2 ? '#ffe8a8' : '#c8c8c0'; ctx.fillRect(x + 12, 388, 8, 3);
  ctx.fillStyle = snC(nf); ctx.beginPath(); ctx.ellipse(x + 16, 382, 9, 3, 0, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, 470, 9, 3.4, 0, Math.PI, 0); ctx.fill();
  if(nf > .2){ GL(x + 16, 392, 70, .5 * nf, '255,226,150'); ctx.fillStyle = 'rgba(255,230,160,' + (.12 * nf) + ')'; ctx.beginPath(); ctx.moveTo(x + 12, 391); ctx.lineTo(x - 18, 470); ctx.lineTo(x + 50, 470); ctx.closePath(); ctx.fill(); }
}
function dtree(x, nf){
  var sn = snC(nf), col = mixCol('#10241e', '#356e52', 1 - nf);
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(x - 4, 420, 8, 50); ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(x, 410, 26, 0, 7); ctx.arc(x - 18, 424, 18, 0, 7); ctx.arc(x + 18, 424, 18, 0, 7); ctx.fill();
  ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(x, 388, 20, 6, 0, Math.PI, 0); ctx.ellipse(x - 20, 410, 12, 4.4, -.2, Math.PI, 0); ctx.ellipse(x + 20, 410, 12, 4.4, .2, Math.PI, 0); ctx.ellipse(x - 6, 402, 9, 3.4, 0, Math.PI, 0); ctx.ellipse(x + 10, 418, 12, 3.6, 0, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, 470, 14, 4, 0, Math.PI, 0); ctx.fill();
}
/* падающий снег (как за окном бара: пиксельные снежинки, два слоя) */
function dSnowFall(D, nf){
  var t = game.time, i, L, n, sp, par, s, sx, sy, sz, WW = W + 60;
  for(L = 0; L < 2; L++){
    n = L ? 28 : 70; sp = L ? 64 : 36; par = L ? .5 : .22;
    for(i = 0; i < n; i++){
      s = hr(i + L * 100, 7); sx = hr(i + L * 100, 8) * WW - D * par + Math.sin(t * .9 + i * 1.7) * (6 + L * 6) - t * (L ? 14 : 8); sx = ((sx % WW) + WW) % WW - 30;
      sy = ((hr(i + L * 100, 9) * H + t * sp * (.7 + s * .6)) % (H + 20)) - 10; sz = L ? (s < .5 ? 2 : 3) : (s < .5 ? 1 : 2);
      ctx.globalAlpha = (L ? .55 : .35) + .4 * s; ctx.fillStyle = mixCol('#aab8d8', '#f6f9ff', 1 - nf * .6); ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
      if(sz === 3){ ctx.globalAlpha *= .7; ctx.fillRect(Math.round(sx) - 1, Math.round(sy) + 1, 1, 1); ctx.fillRect(Math.round(sx) + 3, Math.round(sy) + 1, 1, 1); ctx.fillRect(Math.round(sx) + 1, Math.round(sy) - 1, 1, 1); ctx.fillRect(Math.round(sx) + 1, Math.round(sy) + 3, 1, 1); }
    }
  }
  ctx.globalAlpha = 1;
}
/* встречные машины */
function dTrafficCar(x, gy, dir, ci, ty, nf){
  var cols = ['#c8503a', '#3a6ac8', '#e8e0d0', '#5a5a66', '#2f8a5a', '#d8a030', '#8a4a9a', '#2a2a30'], col = ty === 3 ? '#f0c030' : cols[ci % cols.length];
  var L = ty === 2 ? 98 : (ty === 1 ? 70 : 84), hb = ty === 2 ? 40 : 24, sn = snC(nf), i;
  ctx.save(); ctx.translate(x, gy); ctx.scale(dir * 1.5, 1.5);
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 2, L * .56, 6, 0, 0, 7); ctx.fill();
  if(nf > .25){ var bg = ctx.createLinearGradient(L / 2, 0, L / 2 + 150, 0); bg.addColorStop(0, 'rgba(255,240,170,' + (.34 * nf) + ')'); bg.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(L / 2 - 2, -14); ctx.lineTo(L / 2 + 150, -34); ctx.lineTo(L / 2 + 150, 6); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#16120e'; rr(-L / 2 - 1, -hb - 9, L + 2, hb + 2, 8); ctx.fill(); ctx.fillStyle = col; rr(-L / 2, -hb - 8, L, hb, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-L / 2 + 5, -hb - 6, L - 10, 3);
  if(ty === 2){ ctx.fillStyle = mixCol('#2a3a4c', '#a8d0e4', 1 - nf * .4); rr(L / 2 - 30, -hb - 3, 24, 16, 3); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(-L / 2 + 6, -hb + 2, 30, 14); }
  else{
    var cw = ty === 1 ? 38 : 40; ctx.fillStyle = '#16120e'; ctx.beginPath(); ctx.moveTo(-cw * .62, -hb - 8); ctx.lineTo(-cw * .38, -hb - 24); ctx.lineTo(cw * .4, -hb - 24); ctx.lineTo(cw * .68, -hb - 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-cw * .58, -hb - 8); ctx.lineTo(-cw * .35, -hb - 22); ctx.lineTo(cw * .38, -hb - 22); ctx.lineTo(cw * .63, -hb - 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixCol('#2a3a4c', '#a8d0e4', 1 - nf * .4); ctx.beginPath(); ctx.moveTo(-cw * .5, -hb - 9); ctx.lineTo(-cw * .32, -hb - 20); ctx.lineTo(-1, -hb - 20); ctx.lineTo(-1, -hb - 9); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(3, -hb - 9); ctx.lineTo(3, -hb - 20); ctx.lineTo(cw * .34, -hb - 20); ctx.lineTo(cw * .55, -hb - 9); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(0, -hb - 22, cw * .34, 3, 0, Math.PI, 0); ctx.fill();
    if(ty === 3){ ctx.fillStyle = '#16120e'; rr(-8, -hb - 31, 16, 8, 2); ctx.fill(); ctx.fillStyle = '#fff4b0'; ctx.fillRect(-6, -hb - 29, 12, 4); }
  }
  ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(-L * .2, -hb - 8, L * .22, 2.6, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = nf > .2 ? '#fff4b0' : '#e8d890'; rr(L / 2 - 6, -hb + 4, 6, 6, 2); ctx.fill(); ctx.fillStyle = '#ff4040'; rr(-L / 2, -hb + 4, 5, 6, 2); ctx.fill(); if(nf > .2) GL(L / 2 - 2, -hb + 7, 30, .5, '255,240,170');
  ctx.fillStyle = '#111'; [-L * .3, L * .3].forEach(function(wx){ ctx.beginPath(); ctx.arc(wx, -9, 9.5, 0, 7); ctx.fill(); }); ctx.fillStyle = '#9a9a9a'; [-L * .3, L * .3].forEach(function(wx){ ctx.beginPath(); ctx.arc(wx, -9, 4, 0, 7); ctx.fill(); });
  ctx.fillStyle = 'rgba(235,242,255,.4)'; for(i = 0; i < 3; i++){ ctx.beginPath(); ctx.arc(-L / 2 - 5 - i * 7 - ((game.time * 8 + i * 3) % 6), -8 - i * 3 + Math.sin(game.time * 3 + i) * 1.4, 2.6 + i * .8, 0, 7); ctx.fill(); }
  ctx.restore();
}
function dTraffic(D, nf, laneY){
  var P = 1360, k, v = 92, low = laneY > 580;
  for(k = 0; k < 4; k++){
    var sx = (((k * 340 + (low ? 150 : 0) + (hr(k, 82) - .5) * 50 - v * game.time - D) % P) + P) % P - 220;
    if(sx < -150 || sx > W + 150) continue;
    var ty = Math.floor(hr(k + (low ? 9 : 0), 83) * 4);
    dTrafficCar(sx, laneY, -1, Math.floor(hr(k + (low ? 5 : 0), 84) * 8), ty, nf);
  }
}
/* прохожие коты */
function dCatNPC(x, y, dir, k, ph, run, s){
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(0, 2, 17 * s / .66, 4, 0, 0, 7); ctx.fill(); ctx.scale(dir * s, s);
  smCatFig(k, game.time * (run ? 1.75 : 1), ph, true, {}); ctx.restore();
}
function dWalkers(D, nf, avoidStop){
  var P = 1200, j;
  for(j = 0; j < 8; j++){
    var run = hr(j, 71) < .4, v = run ? 95 + hr(j, 72) * 50 : 14 + hr(j, 73) * 18, dir = hr(j, 74) < .5 ? -1 : 1, base = j * 160 + hr(j, 75) * 90;
    var sx = (((base + dir * v * game.time - D) % P) + P) % P - 140;
    if(sx < -50 || sx > W + 50) continue; if(avoidStop && sx > 170 && sx < 360) continue;
    dCatNPC(sx, 460 + hr(j, 76) * 12, dir, STR_K[j % STR_K.length], j * 1.9, run, .66);
    if(run && nf < .9){ ctx.fillStyle = 'rgba(235,242,255,.5)'; var bp = (game.time * 2 + j) % 1; ctx.beginPath(); ctx.arc(sx + dir * 14 - dir * bp * 8, 420 - bp * 8, 2 + bp * 2, 0, 7); ctx.fill(); }
  }
}
function renderDrive(){
  var d = DRV; if(!d){ ctx.fillStyle = '#0a0705'; ctx.fillRect(0, 0, W, H); return; }
  if(d.mode === 'country'){ renderCountry(d); return; }
  var flip = d.mode === 'work' || d.mode === 'walk', walk = d.mode === 'walk';
  if(flip){
    ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1);
    var _ft = Object.getPrototypeOf(ctx).fillText;
    ctx.fillText = function(t, x, y, mw){ var a = ctx.textAlign; ctx.save(); ctx.translate(x, y); ctx.scale(-1, 1); ctx.textAlign = (a === 'left' || a === 'start') ? 'right' : ((a === 'right' || a === 'end') ? 'left' : a); _ft.call(ctx, t, 0, 0); ctx.restore(); };
  }
  var t = d.t, seg = d.seg, D = d.mode === 'car' ? 0 : driveD(t, seg) * (d.vk || 1), hh = game.clock / 60, nf = nightF(hh), home = d.mode === 'home', shop = d.mode === 'food' || d.mode === 'cloth' || d.mode === 'gas', car = d.mode === 'car', i, k0;
  var bus = !byCar() && (!car || d.bus) && !walk, busIn = (d.mode === 'work' || (car && d.bus)) && !byCar(), sn = snC(nf);
  function ease(p){ p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }
  dsky(hh, nf); ctx.fillStyle = 'rgba(205,218,240,' + (.2 * (1 - nf)) + ')'; ctx.fillRect(0, 0, W, 470);
  dcityFar(D, hh, nf); dcityMid(D, hh, nf); dcityNear(D, hh, nf);
  var X0 = 150, X1 = d.D3 + 190, f0 = X0 - D, f1 = X1 - D;
  var k0f = flip ? 'home' : (d.from || 'bar'), k1f = flip ? 'bar' : (shop ? d.mode : 'home');
  function front(kind, x, op){ if(x < -140 || x > W + 140) return; drvFront(kind, x, nf, op); if(kind === 'bar') dRoofSnow(x - 118, 236, 130, nf); else if(kind === 'home') dRoofSnow(x - 126, 252, 70, nf); else dRoofSnow(x - 118, 236, 140, nf); }
  front(k0f, f0, false); front(k1f, f1, true);
  dSidewalk(D, nf); dhedge(D, nf);
  var stopX = DRV_STOPX - D;
  k0 = Math.floor(D / 520) - 1; for(i = k0; i < k0 + 3; i++){ var sx = i * 520 + 300 - D; if(sx > -90 && sx < W + 30 && Math.abs(sx - f0) > 150 && Math.abs(sx - f1) > 150 && Math.abs(sx - stopX) > 140){ if(i % 2) dstop(sx, nf); else dbench(sx, nf); } }
  k0 = Math.floor(D / 260) - 1; for(i = k0; i < k0 + 4; i++){ var tx = i * 260 + 100 - D; if(tx > -60 && tx < W + 60 && Math.abs(tx - f0) > 130 && Math.abs(tx - f1) > 130 && Math.abs(tx - stopX - 30) > 70) dtree(tx, nf); }
  k0 = Math.floor(D / 190) - 1; for(i = k0; i < k0 + 5; i++){ var lx = i * 190 + 40 - D; if(lx > -60 && lx < W + 60 && Math.abs(lx - stopX) > 40) dlamp(lx, nf); }
  if(!byCar() && (!car || d.bus) && stopX > -100 && stopX < W + 100) dstop(stopX, nf);
  dWalkers(D, nf, bus && t < seg[0] + 1);
  dRoadWinter(D, nf);
  // ---- полосы движения ----
  var CY = flip ? 546 : 616, OY = flip ? 616 : 546;
  var carX = 250; if(t > seg[0] && !car) carX = 250 - 120 * ease((t - seg[0]) / (seg[1] - seg[0]));
  d.carX = carX;
  var lights = nf > .25 || t > seg[0] - .6, parked = t > seg[2] + (seg[3] - seg[2]) * .7, shake = (t > seg[1] && t < seg[2] + 3) ? Math.sin(t * 28) * .7 : 0;
  function ourVehicle(){
    if(!walk){
      var vx = carX;
      if(busIn && t < seg[0] - 2.2){ var ap = ease((t - (seg[0] - 5.0)) / 2.8); vx = carX - (1 - ap) * 560; dBus(vx, CY, t * 260, true, false, 0, nf); }
      else dBus(vx, CY + shake, D, lights, false, d.honk, nf);
      if(!byCar()){ ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(vx, CY - 76, 82, 4, 0, Math.PI, 0); ctx.fill(); } else { ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(vx + 2, CY - 63, 30, 3.4, 0, Math.PI, 0); ctx.fill(); }
    }else if(t < 4.8){ var bxw = 250 - 700 * ease((t - 2.0) / 2.6); dBus(bxw, CY, t > 2 ? (t - 2) * 260 : 0, t > 1.4, false, 0, nf); ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(bxw, CY - 76, 82, 4, 0, Math.PI, 0); ctx.fill(); }
  }
  /* транспорт рисуется ПОСЛЕ людей: кот заходит за автобус/машину и за встречные машины, а не сквозь них */
  function drawVeh(){ if(CY < OY){ ourVehicle(); dTraffic(D, nf, OY); } else { dTraffic(D, nf, OY); ourVehicle(); } }
  // ---- пассажиры на остановке (садятся вместе с котом) ----
  var DX = carX + (byCar() ? -4 : -20), nC = 0, stopCats = [];
  /* вырез кузова: кот заходит ЗА транспорт к двери, а не сквозь него */
  function vClip(){ var bw = byCar() ? 70 : 91, bh = byCar() ? 63 : 75; ctx.beginPath(); ctx.rect(-3000, -3000, 9000, 9000); ctx.rect(carX - bw, CY - bh, bw * 2, bh + 5); ctx.clip('evenodd'); }
  if(bus && !d.inCar){
    nC = 2 + (Math.floor(hr(d.mode.length + (game.day || 1), 91) * 2));
    for(i = 0; i < nC; i++) stopCats.push({x0: 304 + i * 24, k: STR_K[(i * 2 + (game.day || 0)) % STR_K.length], tb: seg[0] - .25 - (nC - i) * .45});
    stopCats.forEach(function(c, ci){
      var p = ease((t - c.tb) / .85), x = c.x0 + (DX - c.x0) * Math.min(1, p * 1.5), y = DRV_HY + (CY - 22 - DRV_HY) * ease((p - .55) / .45);
      var wx = c.x0 - (t > seg[0] ? 0 : 0);
      if(t < c.tb){ dCatNPC(c.x0 - D * 0, 466 + (ci % 2) * 3, -1, c.k, ci * 2.3, false, .62); if(nf < .9){ ctx.fillStyle = 'rgba(235,242,255,.45)'; var bp = (game.time * .8 + ci) % 1; ctx.beginPath(); ctx.arc(c.x0 - 10 - bp * 6, 424 - bp * 8, 1.6 + bp * 2, 0, 7); ctx.fill(); } }
      else if(p < 1){ ctx.save(); ctx.translate(x, y); ctx.scale(1 + p * .06, 1 + p * .06); dCatNPC(0, 0, -1, c.k, ci * 2.3, p < .7, .62); ctx.restore(); }
    });
  }
  // ---- кот ----
  var dr0 = f0, dr1 = f1, tb0 = seg[0] - .9, boardP = ease((t - tb0) / 1.1), ex = seg[2] + (seg[3] - seg[2]) * .72;
  if(t < tb0 && !d.inCar){
    var p = ease((t - .5) / Math.max(1, Math.min(2.6, tb0 - .65))), hx = dr0 + (DX - dr0) * p;
    if(t > .4){
      drawHero(hx, DRV_HY, .5, 1, {walk: p > 0 && p < 1});
      if(p >= 1 && nf < .95){ ctx.fillStyle = 'rgba(235,242,255,.55)'; var bq = (game.time * .8) % 1; ctx.beginPath(); ctx.arc(hx + 12 - bq * 6, DRV_HY - 56 - bq * 8, 1.8 + bq * 2.2, 0, 7); ctx.fill(); }
    }
    if(t > .5 && p < 1){ ctx.fillStyle = 'rgba(110,130,170,.38)'; for(i = 0; i < 40; i++){ var fx = dr0 + 14 + i * 12; if(fx > hx - 8) break; ctx.beginPath(); ctx.ellipse(fx, DRV_HY - 2 + (i % 2) * 3, 3, 1.5, 0, 0, 7); ctx.fill(); } }
  }
  if(t >= tb0 && t < seg[0] + .3 && !d.inCar && !walk){
    ctx.save(); drawHero(DX, DRV_HY + (CY - 12 - DRV_HY) * boardP, .5 + boardP * .05, 1, {walk: boardP < .97}); ctx.restore();
  }
  if(walk && t >= seg[0] - .2 && t <= ex){ drawHero(carX, DRV_HY, .54, 1, {walk: true}); if(nf < 1){ ctx.fillStyle = 'rgba(200,225,245,.85)'; var sw = (t * 9) % 1; ctx.beginPath(); ctx.arc(carX + 22, DRV_HY - 56 + sw * 8, 2.2, 0, 7); ctx.fill(); } ctx.fillStyle = 'rgba(235,242,255,.6)'; for(i = 0; i < 4; i++){ var pf = (t * 3 + i * .25) % 1; ctx.beginPath(); ctx.arc(carX - 10 - pf * 34, DRV_HY - 4 - pf * 5, 2 + pf * 3, 0, 7); ctx.fill(); } }
  if(t > ex && t < seg[3] + 1){
    var p2 = ease((t - ex) / ((seg[3] - ex) * .95)), q = ease(Math.min(1, p2 / .3)), hw = Math.max(0, (p2 - .3) / .7), hx2 = DX + (dr1 - DX) * hw, hy2 = (CY - 12) + (DRV_HY - (CY - 12)) * q;
    ctx.save(); drawHero(hx2, hy2, .55 - p2 * .05, 1, {walk: p2 > 0 && p2 < 1}); ctx.restore();
  }
  drawVeh();
  dSnowFall(D, nf);
  if(flip){ delete ctx.fillText; ctx.restore(); }
  // ---- подписи ----
  var capA = 0, cap1 = '', cap2 = '', waitPh = busIn && d.pre > .3 && t < seg[0] - 2.4;
  if(car){ if(d.from === 'bar' && t < seg[0]){ capA = Math.min(1, t / .6, (seg[0] - t) / .5); if(waitPh){ cap1 = 'ОСТАНОВКА'; cap2 = 'Ждём автобус · он придёт в ' + fmtClock(d.busT) + ' · ' + fmtClock(game.clock); } else{ cap1 = 'СМЕНА ЗАКОНЧЕНА'; cap2 = 'Заработано за день: +' + (game.lastEarn || 0) + ' ◈  ·  В кармане: ' + game.money + ' ◈'; } } }
  else if(flip && t < seg[0]){
    capA = Math.min(1, t / .6, (seg[0] - t) / .5);
    if(waitPh){ cap1 = 'ОСТАНОВКА'; cap2 = 'Ждём автобус · он придёт в ' + fmtClock(BUS_DEP) + ' · ' + fmtClock(game.clock); }
    else{ cap1 = walk ? 'АВТОБУС УЕХАЛ!' : 'ДЕНЬ ' + game.day; cap2 = walk ? 'Бежим пешком по тротуару… опоздание: −10% заработка' : (byCar() ? 'Едем на машине в ' + workName() + ' · приедем к 08:30' : 'Автобус едет в ' + workName() + ' · приедем к 08:30'); }
  }
  else if(t > seg[2] + 1.0 && t < seg[3] - 1.2){ capA = Math.min(1, (t - seg[2] - 1.0) / .6); cap1 = home ? 'ДОМ, МИЛЫЙ ДОМ' : (shop ? (d.mode === 'food' ? 'МАГАЗИН ЕДЫ' : (d.mode === 'gas' ? 'АЗС' : 'ТОРГОВЫЙ ЦЕНТР')) : (walk ? 'ДОБЕЖАЛИ' : 'ПРИЕХАЛИ')); cap2 = home ? 'Пора отдохнуть' : (shop ? (d.mode === 'gas' ? 'Пора заправляться' : 'Пора за покупками') : (walk ? 'Запыхался, но уже на работе' : 'Сегодня будет хороший день')); }
  if(capA > 0){ ctx.fillStyle = 'rgba(14,9,5,' + (.82 * capA) + ')'; ctx.fillRect(0, 172, W, 62); ctx.fillStyle = 'rgba(200,120,56,' + capA + ')'; ctx.fillRect(0, 172, W, 2); ctx.fillRect(0, 232, W, 2); ctx.globalAlpha = capA; TX(cap1, W / 2, 194, 18, '#ffd890'); TX(cap2, W / 2, 218, 10, '#e8dcc0'); ctx.globalAlpha = 1; }
  if(waitPh){ ctx.globalAlpha = .75; TX(DRVHOLD ? '⏩ ВРЕМЯ ИДЁТ БЫСТРЕЕ' : 'Зажми экран: время пойдёт быстрее', W / 2, 612, 10, '#e8dcc0'); ctx.globalAlpha = 1; }
  if(t > seg[1] + 1 && t < seg[2] - 1){ var ha = Math.min(1, (t - seg[1] - 1) / 1.2, (seg[2] - 1 - t) / 1.2) * .75; ctx.globalAlpha = ha; TX(DRVHOLD ? (walk ? 'БЕЖИМ БЫСТРЕЕ!' : 'ЕДЕМ БЫСТРЕЕ!') : (walk ? 'Зажми экран: бежать быстрее' : (byCar() ? 'Зажми экран: быстрее · тап по машине: сигнал' : 'Зажми экран: быстрее · тап по автобусу: сигнал')), W / 2, 612, 10, '#e8dcc0'); ctx.globalAlpha = 1; }
  if(nf > 0){ ctx.fillStyle = 'rgba(8,8,36,' + (nf * .2) + ')'; ctx.fillRect(0, 0, W, H); }
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 420); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if(d.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + d.fade + ')'; ctx.fillRect(0, 0, W, H); }
}


/* ===================== ДОРОГА К РОДИТЕЛЯМ ЗА ГОРОД ===================== */
/* Родители живут в посёлке Мурлыково за городом. Путь: окраина → поля → лес → мост → посёлок → улица родителей.
   На машине около 55 минут, на автобусе около 1 ч 35 мин в одну сторону. Зажми экран, чтобы ехать быстрее. */
var CTR_LEN = 17000, CTRBACK = false, CTRLM = [], FAMMSG = null;
function ctrF(wx){ var u = (wx - 270) / CTR_LEN; u = Math.max(0, Math.min(1, u)); return CTRBACK ? 1 - u : u; }
function ctrWX(f){ return (CTRBACK ? 1 - f : f) * CTR_LEN + 270; }
function ctrZone(f){ return f < .1 ? 0 : (f < .38 ? 1 : (f < .56 ? 2 : (f < .64 ? 3 : (f < .93 ? 4 : 5)))); }
function ctrDist(d, t){
  var V = d.V, ta = d.ta, tb = d.tb, Tc = d.Tc;
  if(t <= ta) return V * t * t / (2 * ta);
  if(t <= ta + Tc) return V * ta / 2 + V * (t - ta);
  var u = Math.min(t - ta - Tc, tb); return V * ta / 2 + V * Tc + V * u - V * u * u / (2 * tb);
}
var CTR_CAP = {
  there: [['ГОРОД ПОЗАДИ', 'Дома становятся ниже и реже'], ['ЗА ГОРОДОМ', 'Белые поля и столбы вдоль дороги'], ['ЛЕС', 'Тихо. Только ели и снег'], ['МОСТ', 'Под колёсами замёрзшая речка'], ['ПОСЁЛОК МУРЛЫКОВО', 'Частные дома, дымок из труб'], ['УЛИЦА РОДИТЕЛЕЙ', 'Вон их дом: окна уже светятся']],
  back: [['ГОРОД', 'Вдали уже видны городские огни'], ['ПОЛЯ', 'Белая тишина по сторонам'], ['ЛЕС', 'Ели стоят, как часовые'], ['МОСТ', 'Речка спит подо льдом'], ['ПОСЁЛОК МУРЛЫКОВО', 'Огоньки в окнах остаются позади'], ['УЛИЦА РОДИТЕЛЕЙ', 'Мама с папой машут вслед']]
};
function startCountry(back){
  var car = byCar(), V = car ? 330 : 240, ta = 2.4, tb = 3.4, Tc = (CTR_LEN - V * (ta + tb) / 2) / V;
  CTRBACK = !!back; CTRLM = [[ctrWX(.665), 100], [ctrWX(.8), 110], [ctrWX(1), 210]];
  game.phase = 'drive'; game.pendingHome = true;
  DRV = {mode: 'country', back: !!back, t: 0, ta: ta, tb: tb, Tc: Tc, T: ta + Tc + tb, V: V, c0: game.clock, leg: car ? 55 : 95, D: 0, fade: 1, fadeTo: 0, done: false, engT: 0, honk: 0, carX: 175, zone: -1, capT: 0, cap1: '', cap2: ''};
  DRVHOLD = false;
  sumEl.classList.add('hid'); shopEl.classList.add('hid'); shopEl.classList.remove('loc'); titleEl.classList.add('hid'); $('carmenu').style.display = 'none';
  $('homeui').style.display = 'none'; $('hpanel').style.visibility = 'visible'; $('hud').style.display = 'none'; $('hint').style.display = 'none';
  ['talk', 'hold', 'bdoc', 'bsnack', 'bmod'].forEach(function(id){ var e = $(id); if(e) e.style.display = 'none'; }); trayEl.style.display = 'none';
  topBar();
}
function ctrCaption(d, z){
  var c = CTR_CAP[d.back ? 'back' : 'there'][z];
  if(d.zone === -1) c = d.back ? ['ДОМОЙ', 'Дорога обратно тоже неблизкая'] : ['ВОСКРЕСЕНЬЕ', 'К родителям ехать далеко: устраивайся удобнее'];
  d.zone = z; d.cap1 = c[0]; d.cap2 = c[1]; d.capT = 3.8;
}
function updateCountry(d, dt){
  d.t += dt * (DRVHOLD ? 2.4 : 1); if(d.honk > 0) d.honk -= dt;
  d.D = ctrDist(d, Math.min(d.t, d.T));
  var q = Math.min(1, d.D / CTR_LEN);
  game.clock = Math.min(1499, Math.round(d.c0 + d.leg * q));
  var z = ctrZone(ctrF(d.D + d.carX)); if(z !== d.zone) ctrCaption(d, z);
  if(d.capT > 0) d.capT -= dt;
  d.engT -= dt; if(d.engT <= 0 && d.t > .5 && d.t < d.T - 2){ d.engT = .16; tone(62 + Math.random() * 6, .14, 'sawtooth', .012); }
  if(d.t > d.T - 1.1) d.fadeTo = 1;
  if(d.fade !== d.fadeTo){ var sp = 1.7 * dt; d.fade = d.fade < d.fadeTo ? Math.min(d.fadeTo, d.fade + sp) : Math.max(d.fadeTo, d.fade - sp); }
  if(d.t >= d.T && !d.done){ d.done = true; finishCountry(); }
}
function finishCountry(){
  var dr = DRV; DRV = null; DRVHOLD = false;
  homeInit(); var n = game.needs; n.fatigue = cl01(n.fatigue + 4); n.thirst = cl01(n.thirst + 5); n.hunger = cl01(n.hunger + 3);
  if(!dr.back){ enterFam(); return; }
  var m = FAMMSG || {bonus: 15, sc: 0}; FAMMSG = null;
  enterHome(false); topBar();
  setTimeout(function(){ if(game.phase === 'home') showEvent('🥧 Отличный день с родителями! Папа сунул тебе +' + m.bonus + ' ◈, мама собрала еду: рыбка ×2, сыр, йогурты ×2. Дорога заняла немало времени, но оно того стоило.'); }, 500);
  setTimeout(function(){ famMomSay(m.sc >= 7 ? 'Спасибо, что приехал, мой хороший. Папа весь вечер ходит довольный и напевает. Целую в носик 😽' : 'Спасибо, что заглянул, котёнок. Дома без тебя тихо. Приезжай ещё 🐾', -1, ''); }, 6000);
}
/* ---------- рисование ---------- */
var CH_WALL = ['#c8a070', '#a8b8c8', '#d8c0a0', '#8aa088', '#c8a8a8', '#b8b090'], CH_ROOF = ['#6a3a2a', '#3a4a5a', '#5a3a3a', '#4a5a3a'];
function cDim(c, nf){ return mixCol(c, '#0e1226', nf * .6); }
function cSmoke(x, y, seed){
  for(var p = 0; p < 3; p++){ var u = (game.time * .3 + p / 3 + seed * .37) % 1; ctx.globalAlpha = .42 * (1 - u); ctx.fillStyle = '#e4e8f0'; ctx.beginPath(); ctx.arc(x + u * 20 + Math.sin(game.time + p) * 2, y - u * 44, 3 + u * 7, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
}
function cFence(x0, x1, base, nf){
  var sn = snC(nf), col = cDim('#7a5a3a', nf), x;
  ctx.fillStyle = col; ctx.fillRect(x0, base - 11, x1 - x0, 2); ctx.fillRect(x0, base - 5, x1 - x0, 2);
  for(x = x0; x <= x1; x += 12){ ctx.fillStyle = col; ctx.fillRect(x, base - 15, 3, 15); ctx.fillStyle = sn; ctx.fillRect(x - 1, base - 17, 5, 3); }
}
function cHouse(sx, base, w, h, wi, nf, o){
  o = o || {}; var wall = cDim(CH_WALL[wi % CH_WALL.length], nf), roof = cDim(CH_ROOF[(wi >> 1) % CH_ROOF.length], nf), rh = h * .55, sn = snC(nf), x0 = sx - w / 2, lit = nf > .25 || o.lit, i;
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(sx, base + 2, w * .6, 4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = wall; ctx.fillRect(x0, base - h, w, h); ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(x0, base - 6, w, 6);
  var cx = sx + w * .22; ctx.fillStyle = cDim('#8a5a48', nf); ctx.fillRect(cx - 5, base - h - rh * .9, 10, rh * .8); ctx.fillStyle = sn; ctx.fillRect(cx - 6, base - h - rh * .9 - 2, 12, 3);
  ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(x0 - 7, base - h + 2); ctx.lineTo(sx, base - h - rh); ctx.lineTo(x0 + w + 7, base - h + 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = sn; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x0 - 5, base - h + 1); ctx.lineTo(sx, base - h - rh + 1); ctx.lineTo(x0 + w + 5, base - h + 1); ctx.stroke();
  ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(x0 - 3, base - h + 2, 7, 3, 0, 0, 7); ctx.ellipse(x0 + w + 3, base - h + 2, 7, 3, 0, 0, 7); ctx.fill();
  var ww = Math.max(10, w * .18), wy = base - h * .72, wh = Math.max(11, h * .32), pos = w > 70 ? [.2, .5, .8] : [.28, .72], dr = w > 70 ? 1 : 1;
  for(i = 0; i < pos.length; i++){
    var px = x0 + w * pos[i];
    if(i === dr){ ctx.fillStyle = cDim('#6a4a30', nf); ctx.fillRect(px - 6, base - 22, 12, 22); ctx.fillStyle = sn; ctx.fillRect(px - 8, base - 24, 16, 3); if(lit) GL(px, base - 10, 22, .22, '255,220,140'); continue; }
    ctx.fillStyle = '#f4f0e0'; ctx.fillRect(px - ww / 2 - 2, wy - 2, ww + 4, wh + 4);
    ctx.fillStyle = lit ? '#ffd88a' : cDim('#9ab4c8', nf); ctx.fillRect(px - ww / 2, wy, ww, wh);
    ctx.fillStyle = 'rgba(244,240,224,.9)'; ctx.fillRect(px - 1, wy, 2, wh); ctx.fillStyle = sn; ctx.fillRect(px - ww / 2 - 3, wy + wh + 2, ww + 6, 2);
    if(lit) GL(px, wy + wh / 2, 26, .22, '255,210,120');
  }
  if(o.smoke) cSmoke(cx, base - h - rh * .9, wi);
  if(o.fence) cFence(x0 - 14, x0 + w + 14, base + 6, nf);
}
function cSpruce(sx, base, h, nf){
  var col = mixCol('#2c5a46', '#0c1c1c', nf * .85), col2 = mixCol('#386e54', '#12281f', nf * .85), sn = snC(nf), i, tw = h * .34;
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(sx, base + 2, tw * .8, 3.5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = cDim('#3a2616', nf); ctx.fillRect(sx - 3, base - 10, 6, 10);
  for(i = 0; i < 3; i++){
    var y1 = base - 6 - i * h * .28, ww = tw * (1 - i * .25), th = h * .42;
    ctx.fillStyle = i % 2 ? col2 : col; ctx.beginPath(); ctx.moveTo(sx - ww, y1); ctx.lineTo(sx, y1 - th); ctx.lineTo(sx + ww, y1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sn; ctx.beginPath(); ctx.moveTo(sx - ww * .72, y1 - th * .28); ctx.lineTo(sx, y1 - th); ctx.lineTo(sx + ww * .72, y1 - th * .28); ctx.quadraticCurveTo(sx, y1 - th * .5, sx - ww * .72, y1 - th * .28); ctx.fill();
  }
}
function cBlock(sx, base, w, h, nf, k){
  var col = cDim(['#9a9eb0', '#b0a898', '#8a98a8'][k % 3], nf), sn = snC(nf), x0 = sx - w / 2, wx, wy;
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(sx, base + 2, w * .6, 4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = col; ctx.fillRect(x0, base - h, w, h); ctx.fillStyle = sn; ctx.fillRect(x0 - 2, base - h - 3, w + 4, 4);
  for(wy = base - h + 8; wy < base - 14; wy += 14) for(wx = x0 + 7; wx < x0 + w - 9; wx += 12){ ctx.fillStyle = (nf > .25 && ((wx * 7 + wy * 3 + k) | 0) % 3) ? '#ffd88a' : cDim('#9ab4c8', nf); ctx.fillRect(wx, wy, 6, 8); }
}
function cDeer(sx, base, nf){
  var col = cDim('#9a6a3e', nf), lg = cDim('#6a4426', nf), bob = Math.sin(game.time * 1.6) * 1.2;
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(sx, base + 2, 18, 3.5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lg; ctx.fillRect(sx - 12, base - 16, 3, 16); ctx.fillRect(sx - 6, base - 16, 3, 16); ctx.fillRect(sx + 7, base - 16, 3, 16); ctx.fillRect(sx + 13, base - 16, 3, 16);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(sx, base - 20, 17, 8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(sx + 11, base - 24); ctx.lineTo(sx + 21, base - 38 + bob); ctx.lineTo(sx + 26, base - 36 + bob); ctx.lineTo(sx + 17, base - 20); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(sx + 25, base - 38 + bob, 6, 4, .3, 0, 7); ctx.fill();
  ctx.strokeStyle = lg; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx + 24, base - 42 + bob); ctx.lineTo(sx + 21, base - 52 + bob); ctx.lineTo(sx + 17, base - 54 + bob); ctx.moveTo(sx + 21, base - 52 + bob); ctx.lineTo(sx + 24, base - 55 + bob); ctx.stroke();
  ctx.fillStyle = sx > 0 ? snC(nf) : '#fff'; ctx.beginPath(); ctx.ellipse(sx - 17, base - 23, 3, 2.4, 0, 0, 7); ctx.fill();
}
function cHay(sx, base, nf){ ctx.fillStyle = cDim('#c8a458', nf); ctx.beginPath(); ctx.ellipse(sx, base, 20, 18, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = snC(nf); ctx.beginPath(); ctx.ellipse(sx, base - 12, 17, 7, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.beginPath(); ctx.ellipse(sx, base + 2, 22, 3.4, 0, 0, 7); ctx.fill(); }
function cSign(sx, base, t1, t2, nf){
  ctx.fillStyle = cDim('#4a4a52', nf); ctx.fillRect(sx - 14, base - 36, 3, 36); ctx.fillRect(sx + 11, base - 36, 3, 36);
  ctx.fillStyle = cDim('#2f6a4a', nf); ctx.fillRect(sx - 38, base - 66, 76, 32); ctx.fillStyle = cDim('#f4f0e0', nf); ctx.fillRect(sx - 36, base - 64, 72, 1.5); ctx.fillRect(sx - 36, base - 36, 72, 1.5);
  ctx.fillStyle = snC(nf); ctx.fillRect(sx - 38, base - 69, 76, 4);
  TX(t1, sx, base - 55, 10, cDim('#ffffff', nf)); TX(t2, sx, base - 42, 10, cDim('#ffe8a0', nf));
}
function cStore(sx, base, nf){
  var lit = nf > .25, sn = snC(nf), x0 = sx - 52;
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(sx, base + 2, 60, 4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = cDim('#b8a888', nf); ctx.fillRect(x0, base - 52, 104, 52); ctx.fillStyle = cDim('#5a3a2a', nf); ctx.fillRect(x0 - 5, base - 58, 114, 8); ctx.fillStyle = sn; ctx.fillRect(x0 - 6, base - 62, 116, 5);
  ctx.fillStyle = lit ? '#ffd88a' : cDim('#9ab4c8', nf); ctx.fillRect(x0 + 10, base - 38, 40, 26); ctx.fillRect(x0 + 62, base - 38, 30, 26); if(lit) GL(sx, base - 26, 70, .22, '255,210,120');
  ctx.fillStyle = cDim('#c84a3a', nf); for(var i = 0; i < 8; i++) if(i % 2 === 0) ctx.fillRect(x0 + 6 + i * 11, base - 42, 11, 6);
  ctx.fillStyle = cDim('#2a2018', nf); ctx.fillRect(x0 + 30, base - 78, 44, 16); TX('ПРОДУКТЫ', sx, base - 70, 10, lit ? '#ffe8a0' : cDim('#e8dcc0', nf));
}
function cParents(sx, nf){
  var sn = snC(nf), lit = true, i;
  cFence(sx - 130, sx - 96, 484, nf); cFence(sx + 96, sx + 160, 484, nf);
  cHouse(sx, 478, 170, 84, 2, nf, {smoke: 1, lit: 1});
  ctx.fillStyle = cDim('#a82a3a', nf); ctx.beginPath(); ctx.arc(sx, 456, 6, 0, 7); ctx.fill();
  for(i = 0; i < 12; i++){ var gx = sx - 86 + i * 15.6, gy = 478 - 84 + 2 - Math.abs(i - 5.5) * -0 + 0; ctx.fillStyle = (Math.floor(game.time * 2 + i) % 3 === 0) ? '#ffd860' : ((i % 2) ? '#ff7a6a' : '#7ad8ff'); ctx.globalAlpha = nf > .2 ? 1 : .55; ctx.fillRect(gx, 400 + Math.abs(i - 5.5) * 3.4 + 0, 3, 3); }
  ctx.globalAlpha = 1;
  ctx.fillStyle = cDim('#5a4636', nf); ctx.fillRect(sx - 130, 462, 3, 24); ctx.fillStyle = cDim('#c84a3a', nf); ctx.fillRect(sx - 136, 452, 16, 11); ctx.fillStyle = sn; ctx.fillRect(sx - 137, 449, 18, 3);
  ctx.fillStyle = snC(nf); ctx.beginPath(); ctx.arc(sx + 118, 474, 11, 0, 7); ctx.arc(sx + 118, 459, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#e8803a'; ctx.fillRect(sx + 118, 458, 7, 2.4); ctx.fillStyle = '#1a1a1a'; ctx.fillRect(sx + 114, 455, 2, 2); ctx.fillRect(sx + 120, 455, 2, 2);
  try{ dCatNPC(sx - 62, 472, -1, MOM_K, 1.1, false, .72); dCatNPC(sx - 36, 474, -1, DAD_K, 2.2, false, .76); }catch(e){}
  if(nf > .2) GL(sx - 20, 440, 60, .26 * nf + .1, '255,220,140');
}
function cBridge(D, nf){
  var a = ctrWX(.56), b = ctrWX(.64), x0 = Math.min(a, b) - D, x1 = Math.max(a, b) - D, i, xa, xb;
  if(x1 < -20 || x0 > W + 20) return;
  xa = Math.max(-10, x0); xb = Math.min(W + 10, x1);
  var g = ctx.createLinearGradient(0, 446, 0, 484); g.addColorStop(0, mixCol('#b4cce4', '#2a3c60', nf)); g.addColorStop(1, mixCol('#88a8cc', '#1c2a48', nf)); ctx.fillStyle = g; ctx.fillRect(xa, 446, xb - xa, 38);
  ctx.fillStyle = mixCol('#e8f0fa', '#46547a', nf); for(i = Math.floor(x0 / 60) - 1; i < Math.ceil(x1 / 60) + 1; i++){ var px = i * 60 + hr(i + 50, 3) * 30; if(px > xa && px < xb){ ctx.beginPath(); ctx.ellipse(px, 460 + hr(i + 50, 4) * 16, 18 + hr(i + 50, 5) * 14, 3, 0, 0, 7); ctx.fill(); } }
  ctx.fillStyle = 'rgba(255,255,255,.25)'; for(i = 0; i < 9; i++){ var sx2 = xa + ((i * 71 + 20) % Math.max(10, xb - xa)); ctx.fillRect(sx2, 452 + (i * 13) % 26, 18, 1.5); }
  var rail = cDim('#6a6a76', nf), sn = snC(nf);
  ctx.fillStyle = rail; ctx.fillRect(xa, 466, xb - xa, 3); ctx.fillRect(xa, 476, xb - xa, 3);
  for(var px2 = Math.ceil(xa / 34) * 34; px2 < xb; px2 += 34){ ctx.fillStyle = rail; ctx.fillRect(px2, 464, 3, 22); ctx.fillStyle = sn; ctx.fillRect(px2 - 1, 462, 5, 3); }
  ctx.fillStyle = sn; ctx.fillRect(xa, 464, xb - xa, 2);
  [x0, x1].forEach(function(px){ if(px > -20 && px < W + 20){ ctx.fillStyle = cDim('#8a8a96', nf); ctx.fillRect(px - 6, 446, 12, 40); ctx.fillStyle = sn; ctx.fillRect(px - 8, 443, 16, 4); if(nf > .2) GL(px, 450, 40, .4 * nf, '255,226,150'); } });
}
function cPoles(D, nf){
  var P = 260, k0 = Math.floor(D / P) - 1, k, col = cDim('#4a3626', nf), wc = mixCol('#3a3a48', '#0a0a14', nf * .6), sn = snC(nf);
  for(k = k0; k < k0 + Math.ceil(W / P) + 3; k++){
    var wx = k * P + 40, f = ctrF(wx), f2 = ctrF(wx + P), x = wx - D;
    if(f < .12 || f > .96 || f2 < .12 || f2 > .96) continue;
    ctx.strokeStyle = wc; ctx.lineWidth = 1.2;
    [[-16, 374], [16, 374], [0, 388]].forEach(function(o){ ctx.beginPath(); ctx.moveTo(x + o[0], o[1]); ctx.quadraticCurveTo(x + P / 2 + o[0], o[1] + 18, x + P + o[0], o[1]); ctx.stroke(); });
    ctx.fillStyle = col; ctx.fillRect(x - 2.5, 366, 5, 118); ctx.fillRect(x - 18, 374, 36, 3); ctx.fillRect(x - 12, 388, 24, 3);
    ctx.fillStyle = sn; ctx.fillRect(x - 3, 364, 6, 3); ctx.fillRect(x - 19, 372, 38, 2.5);
  }
}
function cGround(D, nf){
  var sn = snC(nf), i, g = ctx.createLinearGradient(0, 446, 0, 484); g.addColorStop(0, mixCol('#dfe8f6', '#34406a', nf)); g.addColorStop(1, sn); ctx.fillStyle = g; ctx.fillRect(0, 446, W, 38);
  ctx.fillStyle = mixCol('#c6d2e8', '#2a3558', nf); for(i = Math.floor(D * .7 / 90) - 1; i < Math.floor(D * .7 / 90) + Math.ceil(W / 90) + 3; i++){ var bx = i * 90 + hr(i, 61) * 40 - D * .7; ctx.beginPath(); ctx.ellipse(bx, 458 + hr(i, 63) * 14, 30 + hr(i, 62) * 30, 3 + hr(i, 64) * 2, 0, 0, 7); ctx.fill(); }
  for(i = 0; i < 24; i++){ var wx = i * 59 + hr(i, 9) * 50, sx = ((wx - D) % 1416 + 1416) % 1416; if(sx > W) continue; ctx.globalAlpha = Math.max(0, .3 + .55 * Math.sin(game.time * 3 + i * 1.7)); ctx.fillStyle = '#fff'; ctx.fillRect(sx, 452 + hr(i, 11) * 26, 2, 2); } ctx.globalAlpha = 1;
  R(mixCol('#2c3048', '#aab6cc', 1 - nf), 0, 481, W, 3);
}
function cHills(D, nf){
  var layers = [[.06, 405, 52, '#9aa8c8', '#2a3254', .0042, .0091], [.14, 432, 36, '#b4c0da', '#343e62', .006, .013]], li, x, u, y;
  for(li = 0; li < 2; li++){
    var L = layers[li];
    ctx.fillStyle = mixCol(L[3], L[4], nf); ctx.beginPath(); ctx.moveTo(0, 470);
    for(x = 0; x <= W + 10; x += 10){ u = x + D * L[0]; y = L[1] - L[2] * (.55 + .3 * Math.sin(u * L[5]) + .2 * Math.sin(u * L[6] + 1.7)); ctx.lineTo(x, y); }
    ctx.lineTo(W + 10, 470); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = mixCol('#eef3fb', '#6a789c', nf); ctx.lineWidth = 3; ctx.globalAlpha = .55; ctx.beginPath();
    for(x = 0; x <= W + 10; x += 10){ u = x + D * L[0]; y = L[1] - L[2] * (.55 + .3 * Math.sin(u * L[5]) + .2 * Math.sin(u * L[6] + 1.7)); if(x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function cFarTrees(D, nf){
  var par = .3, cell = 24, k0 = Math.floor(D * par / cell) - 1, col = mixCol('#5a7a74', '#141e2e', nf), sn = mixCol('#dde6f2', '#5a6684', nf), k;
  for(k = k0; k < k0 + Math.ceil(W / cell) + 3; k++){
    var x = k * cell - D * par, h = 26 + hr(k, 41) * 26;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 11, 462); ctx.lineTo(x, 462 - h); ctx.lineTo(x + 11, 462); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sn; ctx.beginPath(); ctx.moveTo(x - 4, 462 - h + 12); ctx.lineTo(x, 462 - h); ctx.lineTo(x + 4, 462 - h + 12); ctx.closePath(); ctx.fill();
  }
}
function cNear(i, D, nf){
  var wx = i * 120 + hr(i, 51) * 40, sx = wx - D, f = ctrF(wx), z = ctrZone(f), r = hr(i, 52), r2 = hr(i, 53), wi = Math.floor(hr(i, 54) * 12), j;
  if(sx < -130 || sx > W + 130) return;
  if(z === 3) return;
  for(j = 0; j < CTRLM.length; j++) if(Math.abs(wx - CTRLM[j][0]) < CTRLM[j][1] && (z >= 4)) return;
  if(z === 0){ var tall = .45 + .55 * (1 - Math.min(1, f / .1)); if(r < .5) cBlock(sx, 478, 56 + r2 * 28, (50 + r2 * 70) * tall, nf, wi); else if(r < .78) cHouse(sx, 478, 58, 34, wi, nf, {smoke: 1}); else cSpruce(sx, 481, 40 + r2 * 22, nf); }
  else if(z === 1){ if(r < .16) cHay(sx, 478, nf); else if(r < .34) cSpruce(sx, 481, 46 + r2 * 30, nf); else if(r < .42) cHouse(sx, 478, 70, 34, wi, nf, {fence: 1}); }
  else if(z === 2){ cSpruce(sx, 481, 62 + r2 * 50, nf); cSpruce(sx + 46, 479, 44 + r * 40, nf); if(r < .1) cDeer(sx - 26, 472, nf); }
  else if(z === 4){
    if(r < .82) cHouse(sx, 478, 54 + r2 * 26, 34 + r2 * 18, wi, nf, {smoke: r2 < .7, fence: r < .55}); else cSpruce(sx, 481, 38 + r2 * 24, nf);
    if(r > .78 && r < .96){ var dir = r2 < .5 ? -1 : 1; dCatNPC(sx + ((game.time * 14 * dir + r * 100) % 80) - 40, 470 + r2 * 6, dir, STR_K[wi % STR_K.length], r * 7, false, .62); }
  }
  else if(z === 5){ if(r < .5) cHouse(sx, 478, 70 + r2 * 20, 42 + r * 14, wi, nf, {smoke: 1, fence: 1}); if(r2 < .5) dlamp(sx + 60, nf); }
}
function renderCountry(d){
  var D = d.D, hh = game.clock / 60, nf = nightF(hh), lights = nf > .25 || d.t < 1.2, i, k0, CY = 616, f0 = ctrF(D + d.carX), sn = snC(nf);
  var shake = (d.t > .3 && d.t < d.T - 3.4) ? Math.sin(d.t * 26) * .6 : 0;
  dsky(hh, nf); ctx.fillStyle = 'rgba(205,218,240,' + (.2 * (1 - nf)) + ')'; ctx.fillRect(0, 0, W, 470);
  cHills(D, nf);
  if(f0 < .16){ ctx.globalAlpha = Math.max(0, 1 - f0 / .16); dcityFar(D, hh, nf); dcityMid(D, hh, nf); ctx.globalAlpha = 1; }
  cFarTrees(D, nf); cGround(D, nf);
  cBridge(D, nf);
  for(i = 0; i < CTR_SIGNS.length; i++){ var swx = ctrWX(CTR_SIGNS[i]), ssx = swx - D; if(ssx > -60 && ssx < W + 60) cSign(ssx, 482, d.back ? 'ГОРОД' : 'МУРЛЫКОВО', Math.round((d.back ? CTR_SIGNS[i] : 1 - CTR_SIGNS[i]) * 26) + ' км', nf); }
  k0 = Math.floor(D / 120) - 2; for(i = k0; i < k0 + Math.ceil(W / 120) + 5; i++) cNear(i, D, nf);
  var stx = ctrWX(.665) - D, shx = ctrWX(.8) - D, phx = ctrWX(1) - D;
  if(stx > -100 && stx < W + 100) dstop(stx - 34, nf);
  if(shx > -140 && shx < W + 140) cStore(shx, 478, nf);
  if(phx > -260 && phx < W + 260) cParents(phx, nf);
  cPoles(D, nf);
  if(ctrZone(f0) === 1 || ctrZone(f0) === 0){ ctx.strokeStyle = mixCol('#2a2a34', '#0a0a14', nf); ctx.lineWidth = 1.6; for(i = 0; i < 6; i++){ var bx = ((i * 71 + game.time * (32 + i * 4)) % (W + 80)) - 40, by = 110 + i * 15 + Math.sin(game.time * 2 + i) * 6, fl = Math.sin(game.time * 9 + i * 2) * 3; ctx.beginPath(); ctx.moveTo(bx - 6, by - fl); ctx.lineTo(bx, by + 1); ctx.lineTo(bx + 6, by - fl); ctx.stroke(); } }
  dRoadWinter(D, nf);
  for(i = 0; i < 2; i++){ var tx = (((i * 4300 + 1800 - (150 * game.time + D)) % 9000) + 9000) % 9000 - 220; if(tx > -150 && tx < W + 150) dTrafficCar(tx, 546, -1, i * 3 + 1, i === 0 ? 2 : 0, nf); }
  dBus(d.carX, CY + shake, D, lights, false, d.honk, nf);
  ctx.fillStyle = sn; ctx.beginPath(); if(!byCar()) ctx.ellipse(d.carX, CY - 76, 82, 4, 0, Math.PI, 0); else ctx.ellipse(d.carX + 2, CY - 63, 30, 3.4, 0, Math.PI, 0); ctx.fill();
  dSnowFall(D, nf);
  // прогресс пути
  var q = Math.min(1, D / CTR_LEN), bw = 230, bx0 = (W - bw) / 2;
  ctx.fillStyle = 'rgba(14,9,5,.55)'; ctx.fillRect(bx0 - 14, 92, bw + 28, 44);
  TX(d.back ? 'РОДИТЕЛИ' : 'ГОРОД', bx0, 103, 10, '#e8dcc0', 'left'); TX(d.back ? 'ГОРОД' : 'РОДИТЕЛИ', bx0 + bw, 103, 10, '#e8dcc0', 'right');
  ctx.fillStyle = 'rgba(232,220,192,.3)'; ctx.fillRect(bx0, 120, bw, 4); ctx.fillStyle = '#e0a050'; ctx.fillRect(bx0, 120, bw * q, 4);
  TX(byCar() ? '🚗' : '🚌', bx0 + bw * q, 118, 14, '#fff');
  if(nf > 0){ ctx.fillStyle = 'rgba(8,8,36,' + (nf * .2) + ')'; ctx.fillRect(0, 0, W, H); }
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 420); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if(d.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + d.fade + ')'; ctx.fillRect(0, 0, W, H); }
}
var CTR_SIGNS = [.13, .3, .47, .7, .9];


function showTitle(){
  game.phase = 'title'; titleEl.classList.remove('hid');
  titleEl.innerHTML = '<div class="logo">MILK &amp;<br>PAWS</div><div class="sub">УЮТНЫЙ БАР В МИРЕ КОТОВ</div>' + (hasSave() ? (tamSaveDead() ? '<div class="sub" style="color:#d86a5a;margin:.2em 0 .9em">💀 Кот погиб — кампания завершена</div><button class="bt" id="codead" disabled style="opacity:.45">ПРОДОЛЖИТЬ НЕДОСТУПНО</button>' : '<button class="bt p" id="co">ПРОДОЛЖИТЬ</button>') : '') + '<button class="bt" id="nw">НОВАЯ ИГРА</button><button class="bt" id="cr" style="font-size:1.08em">☁️ ВОССТАНОВИТЬ СОХРАНЕНИЕ</button><div id="cldtt" class="cldtt"></div>';
  try{ cloudTitleMount(); }catch(e){}
  $('nw').onclick = function(){ au(); sClick(); openCreator('new'); };
  var co = $('co');
  if(co) co.onclick = function(){
    au(); sClick();
    if(!load()){ game.day = 1; game.shift = 0; game.money = 50; }
    titleEl.classList.add('hid');
    if(game.tutDone && game.atHomeSaved){ game.atHomeSaved = false; enterHome(false); }
    else if(game.tutDone && game.pendingHome){ homeInit(); startDrive('car', 'bar', true); }
    else startShift();
  };
}


