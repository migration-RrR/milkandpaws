/* ---------- рисование дома ---------- */
function prSh(x, y, w){ ctx.fillStyle = 'rgba(0,0,0,.24)'; ctx.beginPath(); ctx.ellipse(x, y, w, Math.max(4, w * .09), 0, 0, 7); ctx.fill(); }
function prWall(rx, col, col2, wc){
  var i, g = ctx.createLinearGradient(0, PRY0, 0, PRFT); g.addColorStop(0, col); g.addColorStop(1, col); ctx.fillStyle = g; ctx.fillRect(rx, PRY0, PRW, PRFT - PRY0);
  ctx.fillStyle = col2; for(i = 0; i < 18; i++) ctx.fillRect(rx + i * 22, PRY0, 9, PRFT - PRY0);
  var sg = ctx.createLinearGradient(0, PRY0, 0, PRY0 + 90); sg.addColorStop(0, 'rgba(0,0,0,.28)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sg; ctx.fillRect(rx, PRY0, PRW, 90);
  R('#f2e4c4', rx, PRY0, PRW, 7); R('#d8c498', rx, PRY0 + 7, PRW, 3); R('rgba(0,0,0,.25)', rx, PRY0 + 10, PRW, 2);
  var wg = ctx.createLinearGradient(0, 262, 0, PRFT); wg.addColorStop(0, wc); wg.addColorStop(1, 'rgba(60,34,18,.55)'); R('rgba(0,0,0,.2)', rx, 258, PRW, 2); ctx.fillStyle = wc; ctx.fillRect(rx, 262, PRW, PRFT - 262); ctx.fillStyle = wg; ctx.fillRect(rx, 262, PRW, PRFT - 262);
  R('rgba(255,255,255,.35)', rx, 262, PRW, 3); for(i = 0; i < 5; i++){ R('rgba(0,0,0,.18)', rx + 10 + i * 72, 276, 54, 62); R('rgba(255,255,255,.14)', rx + 12 + i * 72, 278, 50, 58); }
  R('#e8d2a8', rx, PRFT - 10, PRW, 11); R('rgba(0,0,0,.25)', rx, PRFT + 1, PRW, 3);
  var fg = ctx.createLinearGradient(0, PRFT, 0, 600); fg.addColorStop(0, '#9a6a40'); fg.addColorStop(1, '#4e301a'); ctx.fillStyle = fg; ctx.fillRect(rx, PRFT, PRW, 600 - PRFT);
  for(i = 0; i < 12; i++){ var fy = PRFT + 10 + i * 18 + i * i * .5; R('rgba(0,0,0,.2)', rx, fy, PRW, 1.4); for(var j = 0; j < 4; j++) R('rgba(0,0,0,.12)', rx + ((i * 71 + j * 97) % PRW), fy, 1.2, 18 + i * .6); }
  var sh = ctx.createLinearGradient(rx, 0, rx + PRW, 0); sh.addColorStop(0, 'rgba(0,0,0,.2)'); sh.addColorStop(.12, 'rgba(0,0,0,0)'); sh.addColorStop(.88, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.2)'); ctx.fillStyle = sh; ctx.fillRect(rx, PRY0, PRW, 560 - PRY0);
  var gl = ctx.createLinearGradient(0, PRFT, 0, 470); gl.addColorStop(0, 'rgba(255,230,180,.16)'); gl.addColorStop(1, 'rgba(255,230,180,0)'); ctx.fillStyle = gl; ctx.fillRect(rx, PRFT, PRW, 110);
}
function prWin(x, y, w, h, nf){
  R('rgba(0,0,0,.25)', x - 8, y - 6, w + 16, h + 16);
  ctx.fillStyle = '#f4e8cc'; rr(x - 5, y - 5, w + 10, h + 10, 5); ctx.fill();
  var g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, mixCol('#7ab8e8', '#1a2244', nf)); g.addColorStop(1, mixCol('#e8f0fa', '#2a3458', nf)); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = mixCol('#ffffff', '#6a789c', nf); ctx.fillRect(x, y + h - 10, w, 10); for(var i = 0; i < 8; i++){ ctx.fillRect(x + ((i * 37 + game.time * 14) % w), y + ((i * 53 + game.time * 30) % (h - 14)), 2, 2); }
  if(nf > .3){ ctx.fillStyle = '#fff'; for(i = 0; i < 5; i++) ctx.fillRect(x + 8 + i * (w / 5), y + 8 + (i * 13) % 20, 1.6, 1.6); }
  R('#f4e8cc', x + w / 2 - 2, y, 4, h); R('#f4e8cc', x, y + h / 2 - 2, w, 4); R('#cfc0a0', x - 7, y + h + 3, w + 14, 5); R('rgba(255,255,255,.2)', x, y, w / 2, h / 2);
  ctx.fillStyle = '#d46a5a'; ctx.beginPath(); ctx.moveTo(x - 8, y - 8); ctx.lineTo(x + 14, y - 8); ctx.quadraticCurveTo(x + 8, y + h / 2, x + 12, y + h + 8); ctx.lineTo(x - 8, y + h + 8); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + w + 8, y - 8); ctx.lineTo(x + w - 14, y - 8); ctx.quadraticCurveTo(x + w - 8, y + h / 2, x + w - 12, y + h + 8); ctx.lineTo(x + w + 8, y + h + 8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1; for(i = 0; i < 3; i++){ ctx.beginPath(); ctx.moveTo(x - 4 + i * 3, y - 6); ctx.quadraticCurveTo(x + 2 + i * 2, y + h / 2, x + 4 + i * 3, y + h + 6); ctx.stroke(); }
  R('#6a3a28', x - 12, y - 14, w + 24, 5); R('#c8a050', x - 14, y - 15, 5, 7); R('#c8a050', x + w + 9, y - 15, 5, 7);
}
function prFrame(x, y, w, h, em){ R('rgba(0,0,0,.25)', x + 3, y + 4, w, h); ctx.fillStyle = '#7a4a2a'; rr(x, y, w, h, 3); ctx.fill(); R('#c8a050', x + 2, y + 2, w - 4, 1.5); ctx.fillStyle = '#f8ecd0'; ctx.fillRect(x + 4, y + 4, w - 8, h - 8); ctx.font = Math.floor(h * .5) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000'; ctx.fillText(em, x + w / 2, y + h / 2 + 1); }
function prRug(cx, cy, rw, rh, c1, c2){ ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(cx + 3, cy + 5, rw, rh, 0, 0, 7); ctx.fill(); ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(cx, cy, rw, rh, 0, 0, 7); ctx.fill(); ctx.strokeStyle = c2; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, rw - 10, rh - 5, 0, 0, 7); ctx.stroke(); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, cy, rw - 22, rh - 10, 0, 0, 7); ctx.stroke(); }
function prPend(x, y, len, col, glow){ R('#4a3a28', x - 1, PRY0 + 10, 2, len - PRY0 - 10); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 20, y + 4); ctx.quadraticCurveTo(x, y - 18, x + 20, y + 4); ctx.closePath(); ctx.fill(); R('#ffe9a8', x - 14, y + 4, 28, 3); GL(x, y + 20, glow, .32, '255,214,140'); }
function prYard(rx, nf, t){
  var sn = snC(nf), i, g = ctx.createLinearGradient(0, 330, 0, 600); g.addColorStop(0, mixCol('#dfe8f6', '#34406a', nf)); g.addColorStop(1, sn); ctx.fillStyle = g; ctx.fillRect(rx, 330, PRW, 270);
  ctx.fillStyle = mixCol('#b8c8e0', '#222c4c', nf); ctx.beginPath(); ctx.moveTo(rx, 330); for(i = 0; i <= 12; i++) ctx.lineTo(rx + i * 30, 300 - Math.sin(i * 1.3) * 18 - (i % 3) * 8); ctx.lineTo(rx + PRW, 330); ctx.closePath(); ctx.fill();
  for(i = 0; i < 6; i++) cSpruce(rx + 16 + i * 60 + (i % 2) * 14, 352, 74 + (i * 17) % 44, nf);
  cFence(rx, rx + 300, 372, nf);
  ctx.fillStyle = mixCol('#c6d2e8', '#2a3558', nf); for(i = 0; i < 6; i++){ ctx.beginPath(); ctx.ellipse(rx + 20 + i * 62, 540 + (i % 3) * 16, 42, 6, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = mixCol('#cdd8ec', '#2a3456', nf); ctx.beginPath(); ctx.moveTo(rx + 40, 470); ctx.quadraticCurveTo(rx + 180, 440, rx + 300, 486); ctx.lineTo(rx + 300, 520); ctx.quadraticCurveTo(rx + 160, 480, rx + 30, 506); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(80,100,140,.35)'; for(i = 0; i < 9; i++){ ctx.beginPath(); ctx.ellipse(rx + 60 + i * 26, 482 + Math.sin(i) * 8 + (i % 2) * 6, 4, 2.4, 0, 0, 7); ctx.fill(); }
  // дом
  R(cDim('#c8a070', nf), rx + 316, 50, 44, 310); for(i = 0; i < 14; i++) R('rgba(0,0,0,.1)', rx + 316, 56 + i * 22, 44, 2); R(cDim('#6a3a2a', nf), rx + 306, 30, 54, 28); R(snC(nf), rx + 302, 24, 58, 9);
  R(cDim('#7a5a3a', nf), rx + 296, 176, 64, 9); R(snC(nf), rx + 296, 172, 64, 5); R(cDim('#7a5a3a', nf), rx + 300, 176, 6, 300);
  prWin(rx + 326, 90, 26, 44, nf); GL(rx + 336, 112, 40, .3, '255,214,130'); GL(rx + 328, 206, 44, .4, '255,214,130'); R('#3a2a1a', rx + 324, 196, 4, 10); R('#ffe9a8', rx + 322, 204, 8, 12);
  for(i = 0; i < 3; i++) R(cDim('#b8a88a', nf), rx + 296 - i * 6, 478 + i * 5, 60 + i * 12, 6); 
  // гирлянда
  var fx = rx + 196; ctx.strokeStyle = 'rgba(40,40,50,.7)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(fx, 196); ctx.quadraticCurveTo(rx + 250, 236, rx + 300, 178); ctx.stroke();
  for(i = 1; i < 8; i++){ var u = i / 8, bx = fx + (300 - 196) * u, by = 196 + (178 - 196) * u + Math.sin(u * Math.PI) * 28 * (1 - 0 * u) + 6; ctx.fillStyle = ['#ff6a5a', '#ffd860', '#6ad8ff', '#8aff8a'][(i + Math.floor(t * 2)) % 4]; ctx.globalAlpha = nf > .2 ? 1 : .6; ctx.beginPath(); ctx.arc(bx, by, 2.6, 0, 7); ctx.fill(); if(nf > .2) GL(bx, by, 14, .35, '255,240,200'); } ctx.globalAlpha = 1;
  // снеговик
  var cx = rx + 92; prSh(cx, 404, 40);
  ctx.fillStyle = sn; ctx.beginPath(); ctx.arc(cx, 380, 30, 0, 7); ctx.arc(cx, 336, 22, 0, 7); ctx.arc(cx, 302, 15, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,40,.18)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#e8803a'; ctx.beginPath(); ctx.moveTo(cx, 303); ctx.lineTo(cx + 18, 307); ctx.lineTo(cx, 309); ctx.fill(); ctx.fillStyle = '#1a1a1a'; ctx.fillRect(cx - 7, 296, 3, 3); ctx.fillRect(cx + 3, 296, 3, 3); for(i = 0; i < 4; i++) ctx.fillRect(cx - 7 + i * 4.6, 305 + Math.abs(i - 1.5), 2, 2);
  ctx.fillStyle = '#3a3a48'; ctx.fillRect(cx - 14, 280, 28, 4); ctx.fillRect(cx - 9, 264, 18, 17); R('#c84a4a', cx - 9, 274, 18, 4); ctx.fillStyle = '#4a98c8'; ctx.fillRect(cx - 13, 318, 26, 5); ctx.fillStyle = '#c0c8d8'; ctx.fillRect(cx - 3, 322, 6, 4);
  for(i = 0; i < 3; i++){ ctx.fillStyle = '#2a2a2a'; ctx.beginPath(); ctx.arc(cx, 336 + i * 12, 2, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#5a3a1c'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx - 20, 338); ctx.lineTo(cx - 46, 322); ctx.lineTo(cx - 52, 314); ctx.moveTo(cx - 46, 322); ctx.lineTo(cx - 50, 328); ctx.moveTo(cx + 20, 338); ctx.lineTo(cx + 46, 324); ctx.lineTo(cx + 50, 316); ctx.stroke();
  // кормушка
  fx = rx + 196; prSh(fx, 402, 16); ctx.fillStyle = cDim('#5a3a1c', nf); ctx.fillRect(fx - 3, 230, 6, 172); ctx.fillStyle = cDim('#a8683a', nf); ctx.fillRect(fx - 20, 214, 40, 22); R('rgba(0,0,0,.15)', fx - 20, 214, 40, 3); ctx.fillStyle = cDim('#6a3a2a', nf); ctx.beginPath(); ctx.moveTo(fx - 26, 216); ctx.lineTo(fx, 192); ctx.lineTo(fx + 26, 216); ctx.closePath(); ctx.fill(); ctx.fillStyle = sn; ctx.fillRect(fx - 24, 208, 48, 6); ctx.beginPath(); ctx.ellipse(fx, 190, 8, 4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(fx, 226, 5, 0, 7); ctx.fill();
  ctx.fillStyle = '#c8a050'; for(i = 0; i < 5; i++) ctx.fillRect(fx - 12 + i * 5, 212, 2, 2);
  // санки и дрова
  var sx = rx + 262; prSh(sx, 412, 30); ctx.fillStyle = cDim('#a82a2a', nf); rr(sx - 24, 392, 48, 8, 3); ctx.fill(); R('#e8c860', sx - 20, 394, 40, 2); ctx.strokeStyle = cDim('#5a5a66', nf); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 28, 410); ctx.quadraticCurveTo(sx - 36, 408, sx - 30, 402); ctx.moveTo(sx - 28, 410); ctx.lineTo(sx + 28, 410); ctx.stroke(); ctx.strokeStyle = '#c8a050'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx - 28, 400); ctx.quadraticCurveTo(sx - 50, 418, sx - 40, 440); ctx.stroke();
  for(i = 0; i < 6; i++){ ctx.fillStyle = cDim(i % 2 ? '#8a5a2c' : '#a8703a', nf); ctx.beginPath(); ctx.arc(rx + 18 + (i % 3) * 14, 436 - Math.floor(i / 3) * 13, 7, 0, 7); ctx.fill(); ctx.fillStyle = cDim('#d8b878', nf); ctx.beginPath(); ctx.arc(rx + 18 + (i % 3) * 14, 436 - Math.floor(i / 3) * 13, 3.4, 0, 7); ctx.fill(); }
  ctx.fillStyle = sn; ctx.beginPath(); ctx.ellipse(rx + 32, 420, 26, 4, 0, 0, 7); ctx.fill();
}
function prHall(rx, nf){
  prWall(rx, '#ecd3ac', 'rgba(160,110,70,.09)', '#c8986a');
  var i, g = ctx.createLinearGradient(0, 110, 0, 500); g.addColorStop(0, mixCol('#bcd8f0', '#2a3458', nf)); g.addColorStop(1, mixCol('#f4f8ff', '#3a4468', nf)); ctx.fillStyle = g; ctx.fillRect(rx, 100, 58, 402);
  R('#6a3a1c', rx + 58, 94, 10, 410); R('#6a3a1c', rx, 94, 58, 9); R('#8a5a2a', rx + 68, 100, 14, 402); R('#b0763a', rx + 4, 468, 54, 9); R('#7a4a1c', rx + 62, 94, 2, 410);
  var lg = ctx.createLinearGradient(rx + 58, 0, rx + 220, 0); lg.addColorStop(0, 'rgba(255,248,220,' + (.22 * (1 - nf) + .06) + ')'); lg.addColorStop(1, 'rgba(255,248,220,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(rx + 58, 110); ctx.lineTo(rx + 230, 330); ctx.lineTo(rx + 270, 560); ctx.lineTo(rx + 58, 500); ctx.closePath(); ctx.fill();
  prRug(rx + 200, 540, 130, 24, '#a8484a', '#e8c890'); prPend(rx + 200, 84, 84, '#8a5a2a', 120);
  var cx = rx + 130; prSh(cx, 478, 26); R('#6a3a1c', cx - 4, 150, 8, 330); R('#6a3a1c', cx - 22, 160, 44, 5); R('#c8a050', cx - 6, 146, 12, 5); ctx.fillStyle = '#4a6a8a'; rr(cx - 24, 168, 22, 60, 6); ctx.fill(); ctx.fillStyle = '#a84a4a'; rr(cx + 4, 172, 22, 54, 6); ctx.fill(); ctx.fillStyle = '#e0a050'; rr(cx - 14, 236, 22, 44, 6); ctx.fill(); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(cx - 12, 142, 24, 18); R('rgba(255,255,255,.14)', cx - 22, 170, 6, 50); R('#b83a3a', cx + 8, 164, 16, 7);
  R('#7a4a2a', cx - 30, 462, 60, 6); R('#6a3a1c', cx - 26, 468, 5, 10); R('#6a3a1c', cx + 22, 468, 5, 10);
  var mx = rx + 190; prSh(mx, 478, 38); R('#7a4a2a', mx - 38, 400, 76, 8); R('#5a3418', mx - 34, 408, 6, 70); R('#5a3418', mx + 28, 408, 6, 70); R('#6a3a1c', mx - 34, 436, 68, 5);
  ctx.fillStyle = '#b8884a'; ctx.beginPath(); ctx.ellipse(mx, 204, 28, 60, 0, 0, 7); ctx.fill(); var mg = ctx.createLinearGradient(mx - 20, 150, mx + 20, 260); mg.addColorStop(0, '#d4e6f0'); mg.addColorStop(.5, '#f4fafc'); mg.addColorStop(1, '#bcd0dc'); ctx.fillStyle = mg; ctx.beginPath(); ctx.ellipse(mx, 204, 22, 54, 0, 0, 7); ctx.fill(); R('rgba(255,255,255,.35)', mx - 14, 168, 5, 40);
  ctx.fillStyle = '#6a98c8'; rr(mx - 22, 378, 16, 22, 4); ctx.fill(); R('#e8e0c0', mx - 17, 372, 6, 8); ctx.fillStyle = '#e07a8a'; ctx.beginPath(); ctx.arc(mx - 14, 366, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#f0d060'; ctx.beginPath(); ctx.arc(mx - 8, 370, 5, 0, 7); ctx.fill(); ctx.strokeStyle = '#4a8a48'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx - 14, 378); ctx.lineTo(mx - 14, 368); ctx.stroke(); ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.ellipse(mx + 12, 398, 14, 5, 0, Math.PI, 0); ctx.fill(); R('#b8b8c4', mx + 6, 394, 4, 3);
  prFrame(rx + 244, 108, 40, 40, '🐱'); prFrame(rx + 292, 112, 44, 36, '😺'); prFrame(rx + 252, 164, 34, 46, '🐈'); prFrame(rx + 296, 168, 40, 40, '🐾');
  R('#7a4a2a', rx + 236, 222, 112, 5); ctx.fillStyle = '#e8d8a8'; rr(rx + 98, 112, 40, 36, 3); ctx.fill(); ctx.strokeStyle = '#c84a4a'; ctx.lineWidth = 1.5; ctx.strokeRect(rx + 101, 115, 34, 30); ctx.fillStyle = '#c84a4a'; ctx.font = 'bold 7px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ДОМ,', rx + 118, 125); ctx.fillText('МИЛЫЙ', rx + 118, 132); ctx.fillText('ДОМ', rx + 118, 139);
  prSh(rx + 112, 472, 20); ctx.fillStyle = '#6a9a58'; rr(rx + 92, 462, 18, 9, 4); ctx.fill(); rr(rx + 114, 464, 18, 9, 4); ctx.fill(); R('#3a2a1a', rx + 70, 452, 14, 26); R('#3a2a1a', rx + 86, 456, 12, 22); R('#8a8a96', rx + 72, 448, 10, 5);
  R('#c8a050', rx + 134, 112, 12, 14); GL(rx + 140, 120, 50, .35, '255,214,130');
}
function prLiving(rx, nf){
  prWall(rx, '#dfa898', 'rgba(130,40,50,.12)', '#a86a5a');
  var i; prRug(rx + 230, 536, 150, 28, '#8a3a3a', '#e0b868'); prPend(rx + 190, 84, 84, '#a84a2a', 130);
  R('#6a3a1c', rx + 12, 120, 64, 352); R('rgba(255,255,255,.1)', rx + 12, 120, 4, 352); prSh(rx + 44, 478, 36);
  for(i = 0; i < 5; i++){ R('#8a5a2a', rx + 16, 128 + i * 68, 56, 4); for(var j = 0; j < 5; j++){ ctx.fillStyle = ['#a84a4a', '#4a6a8a', '#c8a050', '#5a8a58', '#8a5a8a'][(i + j) % 5]; ctx.fillRect(rx + 19 + j * 10.5, 70 + 128 + i * 68 - 66, 8, 58 - (j % 2) * 8); R('rgba(255,255,255,.2)', rx + 19 + j * 10.5, 70 + 128 + i * 68 - 66, 2, 58 - (j % 2) * 8); } }
  R('#8a5a44', rx + 86, 210, 112, 16); R('rgba(255,255,255,.15)', rx + 86, 210, 112, 3); R('#6a4636', rx + 98, 226, 88, 252); prSh(rx + 142, 478, 56); R('#8a5a44', rx + 92, 226, 8, 252); R('#8a5a44', rx + 184, 226, 8, 252); ctx.fillStyle = '#1a0e08'; ctx.fillRect(rx + 112, 290, 60, 188);
  R('#7a5a48', rx + 112, 280, 60, 10); for(i = 0; i < 6; i++) R(['#8a5a44', '#7a4a38'][i % 2], rx + 112 + i * 10, 280, 10, 10);
  for(i = 0; i < 3; i++){ var fl = Math.sin(game.time * 9 + i * 2) * 3; ctx.fillStyle = ['#ff8a2a', '#ffc040', '#ffe880'][i]; ctx.beginPath(); ctx.moveTo(rx + 120 + i * 14, 476); ctx.quadraticCurveTo(rx + 116 + i * 14 + fl, 430 - i * 6, rx + 134 + i * 14, 476 - 50 + i * 8); ctx.quadraticCurveTo(rx + 140 + i * 14 - fl, 440, rx + 148 + i * 14, 476); ctx.fill(); }
  R('#3a2a1c', rx + 118, 466, 48, 10); for(i = 0; i < 3; i++){ ctx.fillStyle = '#6a3a1c'; ctx.beginPath(); ctx.ellipse(rx + 126 + i * 16, 470, 8, 5, 0, 0, 7); ctx.fill(); }
  GL(rx + 142, 400, 120, .26 + .06 * Math.sin(game.time * 8), '255,150,60'); R('#4a2a18', rx + 114, 474, 56, 6);
  prFrame(rx + 112, 128, 56, 66, '🐟'); ctx.fillStyle = '#e8e0c0'; rr(rx + 100, 194, 14, 16, 3); ctx.fill(); ctx.fillStyle = '#ffe080'; ctx.beginPath(); ctx.ellipse(rx + 107, 190, 3, 5, 0, 0, 7); ctx.fill(); GL(rx + 107, 190, 16, .5, '255,210,120'); ctx.fillStyle = '#e8e0c0'; rr(rx + 168, 194, 14, 16, 3); ctx.fill(); ctx.fillStyle = '#ffe080'; ctx.beginPath(); ctx.ellipse(rx + 175, 190, 3, 5, 0, 0, 7); ctx.fill(); GL(rx + 175, 190, 16, .5, '255,210,120');
  ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.arc(rx + 142, 200, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#f8ecd0'; ctx.beginPath(); ctx.arc(rx + 142, 200, 6, 0, 7); ctx.fill(); ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(rx + 142, 200); ctx.lineTo(rx + 142, 195); ctx.moveTo(rx + 142, 200); ctx.lineTo(rx + 146, 201); ctx.stroke();
  prWin(rx + 216, 104, 66, 84, nf);
  prSh(rx + 248, 478, 64); ctx.fillStyle = '#a84a3a'; rr(rx + 196, 380, 104, 76, 12); ctx.fill(); ctx.fillStyle = '#b85a48'; rr(rx + 202, 392, 92, 40, 10); ctx.fill(); ctx.fillStyle = '#8a3a2c'; rr(rx + 190, 370, 20, 96, 8); ctx.fill(); rr(rx + 294, 370, 20, 96, 8); ctx.fill(); R('#5a2a1c', rx + 204, 456, 8, 22); R('#5a2a1c', rx + 290, 456, 8, 22);
  R('rgba(255,255,255,.12)', rx + 204, 394, 88, 4); ctx.fillStyle = '#e0b060'; rr(rx + 214, 398, 26, 22, 6); ctx.fill(); ctx.fillStyle = '#6a98c8'; rr(rx + 256, 400, 26, 22, 6); ctx.fill(); R('rgba(255,255,255,.3)', rx + 260, 404, 8, 3); ctx.fillStyle = '#d8d0b8'; rr(rx + 224, 424, 56, 22, 8); ctx.fill(); ctx.strokeStyle = '#a8784a'; ctx.lineWidth = 1.2; for(i = 0; i < 5; i++){ ctx.beginPath(); ctx.moveTo(rx + 230 + i * 10, 426); ctx.lineTo(rx + 230 + i * 10, 444); ctx.stroke(); }
  R('#5a3a1c', rx + 304, 330, 52, 8); R('rgba(255,255,255,.2)', rx + 304, 330, 52, 2); R('#6a4a2c', rx + 306, 338, 6, 140); R('#6a4a2c', rx + 346, 338, 6, 140); R('#5a3a1c', rx + 306, 420, 46, 5); prSh(rx + 330, 478, 30); ctx.fillStyle = '#2a2a32'; rr(rx + 308, 262, 46, 66, 5); ctx.fill();
  var tv = Math.floor(game.time * 3) % 3; ctx.fillStyle = ['#6ab0e0', '#e0b060', '#a0d890'][tv]; ctx.fillRect(rx + 313, 268, 36, 52); GL(rx + 330, 294, 60, .2, '180,220,255'); R('rgba(255,255,255,.18)', rx + 313, 268, 14, 52);
  ctx.strokeStyle = '#5a5a66'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx + 324, 262); ctx.lineTo(rx + 316, 244); ctx.moveTo(rx + 338, 262); ctx.lineTo(rx + 346, 242); ctx.stroke();
  prSh(rx + 250, 512, 44); R('#7a4a2a', rx + 214, 496, 70, 8); R('rgba(255,255,255,.2)', rx + 214, 496, 70, 2); R('#5a3418', rx + 220, 504, 6, 16); R('#5a3418', rx + 272, 504, 6, 16); ctx.fillStyle = '#e8e0d0'; rr(rx + 236, 484, 22, 12, 4); ctx.fill(); R('#c8a050', rx + 256, 488, 8, 3); ctx.fillStyle = '#fff'; rr(rx + 224, 489, 10, 7, 2); ctx.fill(); rr(rx + 268, 489, 10, 7, 2); ctx.fill();
  prSh(rx + 168, 520, 18); ctx.fillStyle = '#8a5a3a'; ctx.beginPath(); ctx.ellipse(rx + 168, 514, 18, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#d86a8a'; ctx.beginPath(); ctx.arc(rx + 162, 508, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#6ab0d8'; ctx.beginPath(); ctx.arc(rx + 174, 510, 6, 0, 7); ctx.fill(); ctx.strokeStyle = '#d86a8a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(rx + 162, 508); ctx.quadraticCurveTo(rx + 190, 520, rx + 200, 512); ctx.stroke();
  exPlant(rx + 78, 476, .8);
}
function prKitchen(rx, nf, t){
  prWall(rx, '#f2dfac', 'rgba(200,150,60,.1)', '#d8b878');
  var i, j; for(i = 0; i < 18; i++) for(j = 0; j < 5; j++){ ctx.fillStyle = (i + j) % 2 ? 'rgba(255,255,255,.55)' : 'rgba(120,180,200,.3)'; ctx.fillRect(rx + i * 20, 220 + j * 28, 20, 28); }
  R('#d8b878', rx, 216, PRW, 5); R('rgba(0,0,0,.2)', rx, 221, PRW, 2); prPend(rx + 270, 84, 86, '#c8a050', 110);
  prSh(rx + 40, 478, 36); R('#e8e8ee', rx + 12, 190, 56, 288); R('#c8c8d2', rx + 12, 190, 56, 6); R('rgba(255,255,255,.4)', rx + 14, 196, 6, 280); R('#8a8a96', rx + 56, 250, 4, 30); R('#8a8a96', rx + 56, 340, 4, 30); R('rgba(0,0,0,.2)', rx + 14, 330, 52, 2); prFrame(rx + 20, 206, 14, 14, '🐟'); ctx.fillStyle = '#e07a8a'; ctx.fillRect(rx + 38, 210, 12, 12); ctx.fillStyle = '#6ab0d8'; ctx.fillRect(rx + 22, 232, 10, 12);
  prWin(rx + 166, 90, 94, 90, nf); ctx.fillStyle = '#6a9a58'; for(i = 0; i < 3; i++){ ctx.beginPath(); ctx.ellipse(rx + 184 + i * 22, 190, 7, 4, 0, 0, 7); ctx.fill(); }
  prSh(rx + 124, 478, 56); R('#a8683a', rx + 76, 380, 96, 98); R('rgba(0,0,0,.18)', rx + 76, 380, 96, 4); R('#c88a4a', rx + 76, 372, 96, 10); R('rgba(255,255,255,.25)', rx + 76, 372, 96, 2); R('#8a5a2a', rx + 82, 392, 40, 80); R('#8a5a2a', rx + 126, 392, 40, 80); R('#e0c080', rx + 112, 430, 8, 2); R('#e0c080', rx + 126, 430, 8, 2);
  R('#2a2a32', rx + 92, 366, 24, 8); R('#2a2a32', rx + 130, 366, 24, 8); R('rgba(255,150,60,.5)', rx + 96, 366, 16, 2);
  ctx.fillStyle = '#b8b8c4'; rr(rx + 94, 340, 22, 26, 3); ctx.fill(); R('#8a8a96', rx + 92, 338, 26, 4); R('#3a2a1c', rx + 102, 332, 6, 6);
  ctx.fillStyle = '#c8503a'; rr(rx + 130, 346, 22, 20, 4); ctx.fill(); R('#3a2a1c', rx + 126, 352, 4, 3);
  for(i = 0; i < 3; i++){ var ph = (t * .5 + i * .33) % 1; ctx.strokeStyle = 'rgba(255,255,255,' + (.5 * (1 - ph)) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx + 100 + i * 7, 330); ctx.quadraticCurveTo(rx + 96 + i * 7 + Math.sin(t * 3 + i) * 4, 316 - ph * 12, rx + 100 + i * 7, 304 - ph * 20); ctx.stroke(); }
  R('#6a4a2c', rx + 74, 262, 100, 4); [[84, '#b8b8c4', 16], [112, '#c8503a', 20], [140, '#8a8a96', 14], [160, '#c8a050', 12]].forEach(function(p){ R('#5a4a3a', rx + p[0], 264, 2, 6); ctx.fillStyle = p[1]; ctx.beginPath(); ctx.ellipse(rx + p[0] + 1, 280, p[2] / 2, p[2] / 2.2, 0, 0, 7); ctx.fill(); R('rgba(255,255,255,.25)', rx + p[0] - 4, 274, 3, 8); });
  R('#7a5a38', rx + 286, 150, 66, 5); for(i = 0; i < 3; i++){ ctx.fillStyle = ['#c8503a', '#5a8a58', '#c8a050'][i]; rr(rx + 292 + i * 20, 126, 16, 24, 3); ctx.fill(); R('#e8e0d0', rx + 294 + i * 20, 122, 12, 5); }
  ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(rx + 288, 196); ctx.lineTo(rx + 350, 196); ctx.stroke(); for(i = 0; i < 4; i++){ ctx.fillStyle = ['#e8e0c0', '#c8a050', '#6a9a58', '#e8e0c0'][i]; ctx.beginPath(); ctx.ellipse(rx + 296 + i * 15, 210, 5, 9, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#8a6a3a'; ctx.beginPath(); ctx.moveTo(rx + 296 + i * 15, 196); ctx.lineTo(rx + 296 + i * 15, 202); ctx.stroke(); }
  prSh(rx + 274, 478, 86); ctx.fillStyle = '#a8683a'; rr(rx + 196, 400, 156, 12, 4); ctx.fill(); R('rgba(255,255,255,.25)', rx + 196, 400, 156, 2); ctx.fillStyle = '#fff4e0'; ctx.fillRect(rx + 200, 410, 148, 40); ctx.fillStyle = 'rgba(210,60,60,.5)'; for(i = 0; i < 8; i++) for(j = 0; j < 3; j++) if((i + j) % 2 === 0) ctx.fillRect(rx + 200 + i * 18.5, 410 + j * 13.3, 18.5, 13.3);
  R('#7a4a2a', rx + 206, 450, 8, 28); R('#7a4a2a', rx + 334, 450, 8, 28);
  R('#8a5a2a', rx + 184, 410, 8, 68); R('#8a5a2a', rx + 184, 400, 14, 8); R('#8a5a2a', rx + 346, 410, 8, 68); R('#8a5a2a', rx + 340, 400, 14, 8);
  var px = rx + 250, py = 400; ctx.fillStyle = '#f4ecd8'; ctx.beginPath(); ctx.ellipse(px, py + 1, 34, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#d8964a'; ctx.beginPath(); ctx.ellipse(px, py - 3, 26, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#e8b068'; ctx.beginPath(); ctx.ellipse(px, py - 5, 22, 5, 0, 0, 7); ctx.fill(); ctx.font = '10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🐟', px, py - 5);
  if(!(CUT && CUT.dined)) for(i = 0; i < 3; i++){ var ph2 = (t * .5 + i * .33) % 1; ctx.strokeStyle = 'rgba(255,255,255,' + (.5 * (1 - ph2)) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px - 12 + i * 12, py - 12); ctx.quadraticCurveTo(px - 16 + i * 12 + Math.sin(t * 3 + i) * 4, py - 24 - ph2 * 14, px - 12 + i * 12, py - 36 - ph2 * 22); ctx.stroke(); }
  [[rx + 300, 400], [rx + 326, 400]].forEach(function(p){ ctx.fillStyle = '#fff8ea'; rr(p[0] - 6, p[1] - 10, 12, 10, 3); ctx.fill(); R('#c8a050', p[0] + 5, p[1] - 8, 3, 5); });
  ctx.fillStyle = '#c8503a'; ctx.beginPath(); ctx.ellipse(rx + 222, 396, 12, 5, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#e8c040'; ctx.beginPath(); ctx.arc(rx + 220, 392, 3, 0, 7); ctx.fill(); ctx.fillStyle = '#7ac858'; ctx.beginPath(); ctx.arc(rx + 226, 393, 3, 0, 7); ctx.fill();
  prSh(rx + 176, 522, 20); ctx.fillStyle = '#6a98c8'; ctx.beginPath(); ctx.ellipse(rx + 176, 516, 18, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f4f4ee'; ctx.beginPath(); ctx.ellipse(rx + 176, 514, 14, 4.4, 0, 0, 7); ctx.fill(); R('#fff', rx + 168, 520, 16, 1); ctx.font = 'bold 6px monospace'; ctx.fillStyle = '#4a4a5a'; ctx.textAlign = 'center'; ctx.fillText('КОТЁНОК', rx + 176, 523);
  parNpc('mom', rx + 128, 468, 1, -1.3 + Math.sin(t * 5) * .3, 1.3);
}
function prShop(rx, nf, t){
  prWall(rx, '#bdae8e', 'rgba(80,60,40,.12)', '#8a7050');
  var i; prSh(rx + 82, 478, 80); R('#8a6a44', rx + 8, 330, 150, 14); R('rgba(255,255,255,.2)', rx + 8, 330, 150, 2); R('#6a4a2c', rx + 14, 344, 8, 134); R('#6a4a2c', rx + 144, 344, 8, 134); R('#7a5a38', rx + 14, 420, 138, 6); R('#d8b878', rx + 24, 500, 130, 0);
  R('#a8a8b4', rx + 120, 312, 22, 18); R('#6a6a76', rx + 128, 300, 6, 14); R('#c8503a', rx + 24, 408, 36, 12); R('#e8e0d0', rx + 28, 404, 12, 5); R('#8a8a96', rx + 66, 312, 40, 18); for(i = 0; i < 6; i++) R('#d8b878', rx + 24 + i * 22, 468 + (i % 2) * 3, 14, 3);
  prPend(rx + 90, 84, 124, '#6a8a58', 110); R('#2a1a0c', rx + 34, 66, 112, 22); R('#e8c860', rx + 36, 68, 108, 18); ctx.fillStyle = '#4a2a14'; ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('МАСТЕРСКАЯ', rx + 90, 78);
  R('#7a5a38', rx + 12, 130, 128, 6); R('#7a5a38', rx + 12, 190, 128, 5); for(i = 0; i < 5; i++){ ctx.fillStyle = ['#c8503a', '#5a8a58', '#c8a050', '#4a6a8a', '#8a5a8a'][i]; rr(rx + 18 + i * 24, 100, 18, 30, 4); ctx.fill(); R('#e8e0d0', rx + 20 + i * 24, 96, 14, 5); R('rgba(255,255,255,.3)', rx + 21 + i * 24, 104, 3, 20); rr(rx + 18 + i * 24, 160, 18, 30, 4); ctx.fillStyle = ['#8a5a8a', '#c8a050', '#4a6a8a', '#5a8a58', '#c8503a'][i]; ctx.fill(); R('#e8e0d0', rx + 20 + i * 24, 156, 14, 5); }
  R('#a89878', rx + 222, 110, 112, 150); R('rgba(0,0,0,.14)', rx + 222, 110, 112, 4); for(i = 0; i < 6; i++){ var tx = rx + 232 + (i % 3) * 34, ty = 128 + Math.floor(i / 3) * 62; ctx.fillStyle = ['#8a8a96', '#c8503a', '#6a6a76', '#c8a050', '#5a8a58', '#8a8a96'][i]; ctx.fillRect(tx, ty, 8, 44); ctx.fillRect(tx - 4, ty, 16, 10); R('rgba(255,255,255,.25)', tx, ty, 2, 44); }
  var gx = rx + 188; ctx.strokeStyle = '#5a3a1c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(gx, 200, 22, 30, 0, 0, 7); ctx.stroke(); ctx.fillStyle = '#c88a4a'; ctx.beginPath(); ctx.ellipse(gx, 200, 20, 28, 0, 0, 7); ctx.fill(); R('rgba(255,255,255,.2)', gx - 14, 184, 6, 30); ctx.fillStyle = '#3a2414'; ctx.beginPath(); ctx.arc(gx, 200, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#c88a4a'; ctx.fillRect(gx - 5, 140, 10, 30); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = .8; for(i = 0; i < 4; i++){ ctx.beginPath(); ctx.moveTo(gx - 3 + i * 2, 142); ctx.lineTo(gx - 3 + i * 2, 280); ctx.stroke(); }
  prSh(rx + 328, 478, 28); R('#8a6a44', rx + 306, 400, 44, 78); R('#a8885a', rx + 310, 380, 36, 24); R('rgba(0,0,0,.18)', rx + 306, 440, 44, 2); R('#c8503a', rx + 190, 458, 44, 18); R('#8a2a1a', rx + 190, 470, 44, 6); R('#e0c080', rx + 206, 454, 12, 5);
  ctx.fillStyle = '#d8b878'; for(i = 0; i < 8; i++){ ctx.beginPath(); ctx.ellipse(rx + 40 + (i * 37) % 100, 476, 6, 1.6, 0, 0, 7); ctx.fill(); }
  parNpc('dad', rx + 94, 468, 1, -1.2 + Math.sin(t * 6) * .4, 1.3);
}
function prKid(rx, nf){
  prWall(rx, '#acc8e4', 'rgba(255,255,255,.12)', '#7a98b8');
  var i; ctx.fillStyle = '#ffe890'; for(i = 0; i < 14; i++){ ctx.font = '10px sans-serif'; ctx.textAlign = 'center'; ctx.globalAlpha = .6 + .4 * Math.sin(game.time * 2 + i); ctx.fillText('✦', rx + 20 + (i * 53) % 330, 62 + (i * 37) % 80); } ctx.globalAlpha = 1; prRug(rx + 200, 530, 120, 22, '#5a8ab8', '#e8d070');
  R('#7a4a2a', rx + 36, 110, 118, 6); R('rgba(255,255,255,.2)', rx + 36, 110, 118, 2); ctx.fillStyle = '#e8d070'; rr(rx + 44, 82, 16, 28, 3); ctx.fill(); ctx.fillRect(rx + 50, 108, 4, 6); R('rgba(255,255,255,.4)', rx + 47, 86, 3, 18); ctx.fillStyle = '#f4ecd8'; ctx.fillRect(rx + 80, 90, 30, 20); ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.arc(rx + 128, 98, 11, 0, 7); ctx.fill(); ctx.fillRect(rx + 124, 108, 8, 6);
  prSh(rx + 86, 482, 70); R('#8a5a2a', rx + 20, 420, 130, 58); R('#7a4a1c', rx + 20, 396, 10, 82); R('#7a4a1c', rx + 142, 408, 8, 70); ctx.fillStyle = '#4a7ab8'; rr(rx + 30, 410, 112, 28, 8); ctx.fill(); R('rgba(255,255,255,.16)', rx + 32, 412, 108, 3); ctx.fillStyle = '#f4ecd8'; rr(rx + 32, 404, 38, 18, 8); ctx.fill(); ctx.fillStyle = '#6a98d0'; ctx.fillRect(rx + 78, 412, 8, 24); ctx.fillRect(rx + 104, 412, 8, 24);
  ctx.fillStyle = '#e07a4a'; ctx.beginPath(); ctx.ellipse(rx + 120, 406, 14, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(rx + 128, 403, 2, 2); ctx.beginPath(); ctx.moveTo(rx + 106, 406); ctx.lineTo(rx + 98, 400); ctx.lineTo(rx + 98, 412); ctx.closePath(); ctx.fillStyle = '#e07a4a'; ctx.fill();
  prWin(rx + 168, 150, 70, 80, nf); var lgk = ctx.createLinearGradient(rx + 170, 230, rx + 240, 470); lgk.addColorStop(0, 'rgba(255,250,220,' + (.2 * (1 - nf)) + ')'); lgk.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = lgk; ctx.beginPath(); ctx.moveTo(rx + 168, 232); ctx.lineTo(rx + 238, 232); ctx.lineTo(rx + 300, 520); ctx.lineTo(rx + 170, 500); ctx.closePath(); ctx.fill();
  prSh(rx + 206, 478, 34); R('#8a5a2a', rx + 178, 424, 60, 54); R('rgba(0,0,0,.18)', rx + 178, 424, 60, 3); ctx.fillStyle = '#6a3a1c'; ctx.fillRect(rx + 178, 418, 60, 8); R('#c8a050', rx + 202, 440, 12, 6); ctx.fillStyle = '#7a8a98'; ctx.beginPath(); ctx.ellipse(rx + 196, 410, 12, 8, 0, 0, 7); ctx.fill(); ctx.fillRect(rx + 190, 405, 4, 4); ctx.fillStyle = '#e04a4a'; ctx.fillRect(rx + 210, 396, 14, 22); R('#fff', rx + 214, 400, 6, 6);
  prSh(rx + 298, 478, 52); R('#a8683a', rx + 250, 390, 96, 10); R('rgba(255,255,255,.25)', rx + 250, 390, 96, 2); R('#8a5a2a', rx + 256, 400, 8, 78); R('#8a5a2a', rx + 332, 400, 8, 78); R('#8a5a2a', rx + 262, 420, 70, 8); R('#6a4a2c', rx + 268, 430, 24, 40);
  ctx.fillStyle = '#e8d070'; ctx.beginPath(); ctx.moveTo(rx + 330, 390); ctx.lineTo(rx + 316, 340); ctx.lineTo(rx + 306, 340); ctx.lineTo(rx + 318, 390); ctx.fill(); GL(rx + 310, 336, 50, .4, '255,226,150');
  ctx.fillStyle = '#4a98c8'; ctx.beginPath(); ctx.arc(rx + 284, 376, 11, 0, 7); ctx.fill(); ctx.strokeStyle = '#2a6a98'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(rx + 284, 376, 5, 11, 0, 0, 7); ctx.stroke(); ctx.fillStyle = '#5a9a58'; ctx.beginPath(); ctx.arc(rx + 280, 372, 3.4, 0, 7); ctx.fill(); R('#5a5a66', rx + 283, 387, 2, 4); R('#5a5a66', rx + 278, 391, 12, 2);
  ctx.fillStyle = '#f8ecd0'; ctx.fillRect(rx + 296, 380, 12, 10); ctx.fillStyle = '#e07a8a'; ctx.fillRect(rx + 298, 383, 8, 2);
  prFrame(rx + 258, 340, 26, 34, '🐱'); prFrame(rx + 288, 346, 22, 28, '👑');
  prFrame(rx + 256, 128, 84, 84, '🎸'); R('#e8d070', rx + 256, 218, 84, 3);
  var bl = [['#e04a4a', 244], ['#4a98e0', 266], ['#e0c040', 255]]; bl.forEach(function(b, k){ R(b[0], rx + b[1], 470 - (k === 2 ? 14 : 0), 16, 16); R('rgba(255,255,255,.3)', rx + b[1], 470 - (k === 2 ? 14 : 0), 16, 3); });
}
function renderParents(c){
  var t = game.time, nf = nightF(game.clock / 60), i, cam = c.cam, r;
  ctx.fillStyle = '#0a0705'; ctx.fillRect(0, 0, W, H);
  var pg0 = ctx.createLinearGradient(0, HV_T + HV_H, 0, H); pg0.addColorStop(0, '#4a2f1a'); pg0.addColorStop(.5, '#33200f'); pg0.addColorStop(1, '#22150b'); ctx.fillStyle = pg0; ctx.fillRect(0, HV_T + HV_H, W, H - HV_T - HV_H);
  for(i = 0; i < 6; i++){ ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(0, HV_T + HV_H + 20 + i * 24, W, 1); }
  var pg1 = ctx.createLinearGradient(0, 0, 0, HV_T); pg1.addColorStop(0, '#2e1d10'); pg1.addColorStop(1, '#1a100a'); ctx.fillStyle = pg1; ctx.fillRect(0, 0, W, HV_T);
  ctx.save(); ctx.beginPath(); ctx.rect(0, HV_T, W, HV_H); ctx.clip();
  ctx.translate(0, HV_T - PRY0 * HV_SC); ctx.scale(HV_SC, HV_SC);
  var hh = game.clock / 60; ctx.save(); ctx.scale(PRVW / W, 1); dsky(hh, nf); ctx.restore();
  ctx.save(); ctx.translate(-cam, 0);
  for(r = 0; r < PRN; r++){
    if(r * PRW > cam + PRVW + 4 || (r + 1) * PRW < cam - 4) continue;
    if(r === 0) prYard(0, nf, t); else if(r === 1) prHall(PRW, nf); else if(r === 2) prLiving(2 * PRW, nf); else if(r === 3) prKitchen(3 * PRW, nf, t); else if(r === 4) prShop(4 * PRW, nf, t); else prKid(5 * PRW, nf);
  }
  if(c.birds > 0){ ctx.strokeStyle = '#2a2a34'; ctx.lineWidth = 1.6; for(i = 0; i < 5; i++){ var u = (7 - c.birds) + i * .35, bx = 196 + Math.cos(u * 1.6 + i) * (50 - Math.min(40, u * 8)) + (i - 2) * 6, by = 214 - Math.sin(u * 2 + i) * 22 + Math.min(30, u * 6), fl = Math.sin(t * 16 + i * 2) * 3; ctx.beginPath(); ctx.moveTo(bx - 5, by - fl); ctx.lineTo(bx, by + 1); ctx.lineTo(bx + 5, by - fl); ctx.stroke(); ctx.fillStyle = i % 2 ? '#e0504a' : '#6a7a98'; ctx.beginPath(); ctx.arc(bx, by + 1, 2.4, 0, 7); ctx.fill(); } }
  prSh(c.hx, PRFY + 2, 24);
  drawHero(c.hx, PRFY, 1.2, c.face, {t: t, walk: c.walk && !c.tw, mode: c.mode, eyesClosed: c.eyes});
  ctx.restore();
  if(nf > 0){ ctx.fillStyle = 'rgba(8,8,36,' + (nf * .22) + ')'; ctx.fillRect(0, PRY0, PRVW, 560 - PRY0 + 60); }
  ctx.save(); ctx.translate(-cam, 0); ctx.globalCompositeOperation = 'lighter'; [[PRW + 200, 170, 120], [2 * PRW + 190, 170, 130], [3 * PRW + 270, 170, 110], [4 * PRW + 90, 210, 110]].forEach(function(l){ var g = ctx.createRadialGradient(l[0], l[1], 4, l[0], l[1], l[2]); g.addColorStop(0, 'rgba(255,214,140,' + (.12 + .2 * nf) + ')'); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.fillRect(l[0] - l[2], l[1] - l[2], l[2] * 2, l[2] * 2); }); ctx.restore(); ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
  var vg = ctx.createRadialGradient(W / 2, HV_T + HV_H / 2, 120, W / 2, HV_T + HV_H / 2, 330); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.34)'); ctx.save(); ctx.beginPath(); ctx.rect(0, HV_T, W, HV_H); ctx.clip(); ctx.fillStyle = vg; ctx.fillRect(0, HV_T, W, HV_H); ctx.restore();
  ctx.strokeStyle = '#b8823e'; ctx.lineWidth = 2; ctx.strokeRect(1, HV_T, W - 2, HV_H); ctx.fillStyle = '#d8a050'; [[1, HV_T], [W - 1, HV_T], [1, HV_T + HV_H], [W - 1, HV_T + HV_H]].forEach(function(p){ ctx.beginPath(); ctx.arc(p[0], p[1], 3, 0, 7); ctx.fill(); });
  parSyncUI();
  var fa = c.fade; if(c.out) fa = Math.max(fa, Math.min(1, c.ot / .8)); if(fa > 0){ ctx.fillStyle = 'rgba(0,0,0,' + fa + ')'; ctx.fillRect(0, 0, W, H); }
}
function enterFam(){
  game.phase = 'cut'; game.pendingHome = false; exHideUI(); exPanel('');
  CUT = {kind: 'parents', t: 0, fade: 1, hx: 70, face: 1, tx: null, pend: null, busy: false, cam: 0, used: {}, mode: 'stand', walk: false, dined: false, out: false, ot: 0, tw: null, tm: null, birds: 0, eyes: false, greet: false};
  FAM = {i: 0, score: 0, extra: 0, hE: '', mE: '', dE: '', et: 0};
  topBar(); try{ save(); }catch(e){}
}

function famStep(i){
  var cafe = game.cafe && game.cafe.hired, lic = game.lic && game.lic.passed, g = famG;
  switch(i){
    case 0: return {w: 'МАМА', t: 'Котёнок пришёл! Мой лапки и за стол: пирог ещё горячий 🥧', mE: '😻'};
    case 1: return {w: 'ОТЕЦ', t: 'Явился, работяга. Как тебя на работе отпустили в воскресенье?', o: [
      {t: 'Честно попросил' + g('ся', 'ась') + ': сказал, что мама пирог печёт.', p: 2, w: 'ОТЕЦ', r: 'Вот это правильный ответ. Начальство — тоже коты, а коты понимают про пироги.', dE: '😸'},
      {t: 'Отпросил' + g('ся', 'ась') + ', смену потом отработаю.', p: 1, w: 'ОТЕЦ', r: 'Ответственный. Весь в меня. Ну, почти.', dE: '😼'},
      {t: 'Зарплаты за день жалко, но пирог дороже.', p: 2, w: 'МАМА', r: 'Золотые слова, мой хороший! Деньги — дело наживное, а мама одна. Ешь давай!', mE: '🥰'}]};
    case 2: return {w: 'МАМА', t: 'Вот, с рыбкой, как ты любишь. Попробуй и скажи честно!', o: [
      {t: 'Вкуснее, чем в детстве!', p: 3, w: 'МАМА', r: 'Ой, у меня шерсть дыбом! 🥹 Папа, ты слышал?', mE: '🥹'},
      {t: 'Можно добавки?', p: 2, x: 12, w: 'МАМА', r: 'Вот это аппетит! Папа, неси тарелку, ребёнок голодный!', mE: '😻', dE: '😸'},
      {t: 'Мам, я на диете...', p: -1, w: 'МАМА', r: 'Какая диета?! Кожа да кости, а он диету придумал. Ешь, пока горячий.', mE: '😾'}]};
    case 3: return {w: 'ОТЕЦ', t: 'Ну, рассказывай. Что нового в большом городе?', o: [
      {t: 'Рассказать про работу', p: 2, w: 'МАМА', r: cafe ? 'Бариста в «МУРЛАБе»?! Папа, наш котёнок работает с технологиями! Только лапки береги от кофемашины.' : 'Бармен у молока — это же самая важная работа на свете! Только сам не перепей, а то усы слипнутся 😹', mE: '😻'},
      {t: lic ? 'Рассказать про машину' : 'Рассказать про автошколу', p: lic ? 2 : 1, w: 'ОТЕЦ', r: lic ? 'Как моя старушка? Масло проверяешь? Ладно-ладно, не оправдывайся. Главное — не гони и пристёгивайся.' : 'Права — дело серьёзное. Сдашь — ключи сами в руки. Я в тебя верю, но билеты учи!', dE: '😸'},
      {t: 'Рассказать про город и друзей', p: 1, w: 'МАМА', r: 'Друзья — это хорошо. Только пусть они тебя тоже кормят, а то ты худой, как селёдка 😿', mE: '🥰'}]};
    case 4: return {w: 'МАМА', t: 'Папа, ну скажи же что-нибудь! Он с утра репетировал у зеркала.', dE: '😳'};
    case 5: return {w: 'ОТЕЦ', t: 'Я это... В общем. Горжусь. Всё. Передай соль.', o: [
      {t: 'Спасибо, пап. Я вас обоих очень люблю.', p: 3, w: 'ОТЕЦ', r: 'Ну хватит. У меня что-то в глаз попало... Это перец. Значит, пирог слишком хорош.', dE: '🥹', mE: '🥹'},
      {t: 'Пап, ты что, плачешь?', p: 2, w: 'ОТЕЦ', r: 'Не плачу. Я моргаю. Усиленно.', dE: '😳', mE: '😹'},
      {t: 'Держи соль.', p: 1, w: 'ОТЕЦ', r: 'Вот и поговорили. Отличный разговор.', dE: '😼'}]};
    case 6: return {w: 'МАМА', t: 'Я собрала тебе с собой: рыбка, сыр, йогурты. И не спорь!', btn: '🧺 Взять контейнер', act: 'pack', mE: '😽'};
    case 7: return {w: 'ОТЕЦ', t: 'И это... Держи. На чёрный день. Только маме не говори.', btn: '💰 Взять', act: 'money', dE: '😼'};
    default: return {w: 'МАМА', t: 'Я всё слышала, старый хитрец! Ладно, пусть будет. А теперь иди, погуляй по дому, покажись всем уголкам 😽', btn: '▶ Выйти из-за стола', end: true, mE: '😻', dE: '😸'};
  }
}
function famShow(i){
  var c = CUT; if(!c || !FAM) return; FAM.i = i;
  var n = famStep(i), SP = '<div style="height:1px;background:rgba(216,176,104,.3);margin:.2em 0 .6em"></div>';
  if(n.mE != null && !n.o) FAM.mE = n.mE; if(n.dE != null && !n.o) FAM.dE = n.dE; FAM.hE = ''; FAM.et = 0;
  if(n.o){
    exPanel(exHead(n.w) + '<div class="tx">' + n.t + '</div>' + n.o.map(function(o, k){ return '<button class="bt opt" data-k="' + k + '"><em>' + 'АБВ'.charAt(k) + '</em><span>' + o.t + '</span></button>'; }).join(''));
    var bs = $('exui').querySelectorAll('[data-k]');
    for(var j = 0; j < bs.length; j++){ (function(b){ b.onclick = function(){
      au(); sClick(); if(CUT !== c) return; var o = n.o[parseInt(b.getAttribute('data-k'), 10)];
      FAM.score += o.p || 0; FAM.extra += o.x || 0; FAM.hE = o.p > 1 ? '😊' : (o.p < 0 ? '😅' : '🙂'); FAM.mE = o.mE || ''; FAM.dE = o.dE || ''; FAM.et = 0;
      tone(o.p > 0 ? 880 : 300, .1, 'triangle', .05);
      exPanel(exHead('ТЫ') + '<div class="tx">«' + o.t + '»</div>' + SP + '<div class="tx"><b style="color:#ffb060">' + o.w + ':</b> ' + o.r + '</div><button class="bt p" id="famgo" style="display:block;width:100%">Дальше ▶</button>');
      $('famgo').onclick = function(){ au(); sClick(); famShow(i + 1); };
    }; })(bs[j]); }
    return;
  }
  exPanel(exHead(n.w) + '<div class="tx">' + n.t + '</div><button class="bt p" id="famgo" style="display:block;width:100%">' + (n.btn || 'Дальше ▶') + '</button>');
  $('famgo').onclick = function(){
    au(); sClick(); if(CUT !== c) return;
    if(n.act === 'pack'){ tone(660, .08, 'triangle', .05); setTimeout(function(){ tone(880, .1, 'triangle', .05); }, 100); }
    if(n.act === 'money'){ tone(1200, .08, 'triangle', .05); setTimeout(function(){ tone(1500, .1, 'triangle', .05); }, 110); }
    if(n.end){ famFinish(); return; }
    famShow(i + 1);
  };
}
function famFinish(){ var c = CUT; if(!c) return; exPanel(''); c.stage = 'out'; c.ot = 0; }
function famLeave(){
  var f = FAMS(), sc = FAM ? FAM.score : 0, ex = FAM ? FAM.extra : 0, bonus = Math.max(15, Math.min(60, 15 + sc * 4));
  CUT = null; FAM = null;
  exAdd(210); homeInit();
  var n = game.needs; n.hunger = cl01(n.hunger - 85 - ex); n.thirst = cl01(n.thirst - 55); n.fatigue = cl01(n.fatigue - 10);
  game.food = game.food || {}; game.food.fish = (game.food.fish || 0) + 2; game.food.cheese = (game.food.cheese || 0) + 1; game.food.yogurt = (game.food.yogurt || 0) + 2;
  game.money += bonus; try{ kpTx('Папа: «на чёрный день»', bonus); }catch(e){}
  f.last = game.day; f.n++; f.warm += sc;
  try{ save(); }catch(e){}
  FAMMSG = {bonus: bonus, sc: sc};
  startCountry(true);
}
function updateFam(dt){
  var c = CUT; c.t += dt; if(c.fade > 0) c.fade = Math.max(0, c.fade - 1.5 * dt); FAM.et += dt;
  if(c.stage === 'walk' && c.t >= 1.8){ c.stage = 'talk'; famShow(0); }
  if(c.stage === 'out'){ c.ot += dt; if(c.ot > .9){ if(c.par) parResume(c); else famLeave(); } }
}
function famDad(x, y, t, arm){
  ctx.save(); ctx.translate(x, y); ctx.scale(-1.5, 1.5);
  smCatFig(DAD_K, t, 2.2, false, {arm: arm, sleeve: '#7a2c1c',
    dress: function(by){ ctx.save(); rr(-10, by + 8, 20, 17, 7); ctx.clip(); ctx.strokeStyle = 'rgba(40,0,0,.3)'; ctx.lineWidth = 1.4; for(var i = -8; i <= 8; i += 5){ ctx.beginPath(); ctx.moveTo(i, by + 8); ctx.lineTo(i, by + 25); ctx.stroke(); } for(var j = 0; j < 4; j++){ ctx.beginPath(); ctx.moveTo(-10, by + 11 + j * 4.5); ctx.lineTo(10, by + 11 + j * 4.5); ctx.stroke(); } ctx.restore(); }});
  ctx.restore();
}
function famMom(x, y, t, arm){
  ctx.save(); ctx.translate(x, y); ctx.scale(-1.5, 1.5);
  smCatFig(MOM_K, t, 1.7, false, {arm: arm, sleeve: '#a24560',
    dress: function(by){ ctx.fillStyle = '#fff6e4'; rr(-7, by + 12, 14, 13, 4); ctx.fill(); ctx.strokeStyle = 'rgba(90,40,30,.35)'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = '#e8406a'; ctx.fillRect(-1, by + 15, 2, 5); }});
  ctx.restore();
}
function renderFam(c){
  var t = game.time, i, j, f = FAM || {i: 0, score: 0, extra: 0, hE: '', mE: '', dE: '', et: 0};
  // стена и панель
  ctx.fillStyle = '#e2b98a'; ctx.fillRect(0, 0, W, 340);
  ctx.fillStyle = 'rgba(150,90,50,.14)'; for(i = 0; i < 18; i++) ctx.fillRect(i * 22, 0, 9, 340);
  R('#9a6a44', 0, 262, W, 78); R('#b8845a', 0, 262, W, 5); R('rgba(0,0,0,.12)', 0, 267, W, 5);
  // окно
  ctx.fillStyle = '#f4e8cc'; rr(18, 46, 104, 128, 5); ctx.fill();
  var wg = ctx.createLinearGradient(0, 52, 0, 168); wg.addColorStop(0, '#8ac4ec'); wg.addColorStop(1, '#fbe9c8'); ctx.fillStyle = wg; ctx.fillRect(24, 52, 92, 116);
  GL(96, 78, 46, .5, '255,236,170'); ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.arc(96, 78, 10, 0, 7); ctx.fill();
  R('#f4e8cc', 68, 52, 4, 116); R('#f4e8cc', 24, 108, 92, 4);
  ctx.fillStyle = '#d46a5a'; ctx.beginPath(); ctx.moveTo(18, 44); ctx.lineTo(44, 44); ctx.quadraticCurveTo(34, 110, 40, 176); ctx.lineTo(18, 176); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(122, 44); ctx.lineTo(96, 44); ctx.quadraticCurveTo(106, 110, 100, 176); ctx.lineTo(122, 176); ctx.closePath(); ctx.fill();
  R('#8a4a3a', 14, 40, 112, 6);
  // часы по игровому времени
  var cx = 238, cy = 78, mins = game.clock % 60, hrs = (game.clock / 60) % 12;
  ctx.fillStyle = '#fff8ea'; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, 7); ctx.fill(); ctx.strokeStyle = '#7a4a2a'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(hrs / 12 * 6.283) * 12, cy - Math.cos(hrs / 12 * 6.283) * 12); ctx.stroke();
  ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(mins / 60 * 6.283) * 18, cy - Math.cos(mins / 60 * 6.283) * 18); ctx.stroke();
  // семейные фото
  [[170, 106, '🐱'], [300, 112, '😺'], [270, 150, '🐈']].forEach(function(p){ ctx.fillStyle = '#7a4a2a'; rr(p[0] - 17, p[1] - 17, 34, 34, 3); ctx.fill(); ctx.fillStyle = '#f8ecd0'; ctx.fillRect(p[0] - 13, p[1] - 13, 26, 26); ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p[2], p[0], p[1] + 1); });
  R('#7a4a2a', 140, 196, 100, 6); exPlant(330, 264, .8);
  // пол и ковёр
  var fg = ctx.createLinearGradient(0, 340, 0, H); fg.addColorStop(0, '#8a5a36'); fg.addColorStop(1, '#5a3a22'); ctx.fillStyle = fg; ctx.fillRect(0, 340, W, H - 340);
  ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1; for(i = 0; i < 9; i++){ ctx.beginPath(); ctx.moveTo(0, 350 + i * 32); ctx.lineTo(W, 350 + i * 32); ctx.stroke(); }
  ctx.fillStyle = '#b8484a'; ctx.beginPath(); ctx.ellipse(230, 446, 160, 42, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#e8c890'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(230, 446, 144, 34, 0, 0, 7); ctx.stroke();
  // родители (стоят за столом)
  var mArm = f.mE ? -2.3 + Math.sin(t * 9) * .15 : null, dArm = f.dE ? -2.5 + Math.sin(t * 8) * .15 : null;
  famMom(238, 416, t, mArm); famDad(312, 416, t, dArm);
  // стол со скатертью
  ctx.fillStyle = '#a8683a'; rr(112, 388, 242, 12, 4); ctx.fill();
  ctx.fillStyle = '#fff4e0'; ctx.fillRect(116, 398, 234, 40);
  ctx.fillStyle = 'rgba(210,60,60,.5)'; for(i = 0; i < 12; i++) for(j = 0; j < 3; j++) if((i + j) % 2 === 0) ctx.fillRect(116 + i * 19.5, 398 + j * 13.3, 19.5, 13.3);
  R('rgba(0,0,0,.18)', 116, 436, 234, 4);
  // пирог
  var px = 176, py = 387, left = 8 - (f.i >= 3 ? 1 : 0) - (f.i >= 5 ? 1 : 0) - (f.extra > 0 ? 1 : 0) - (f.i >= 6 ? 1 : 0);
  ctx.fillStyle = '#f4ecd8'; ctx.beginPath(); ctx.ellipse(px, py + 1, 36, 9, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(90,60,30,.45)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#d8964a'; ctx.beginPath(); ctx.ellipse(px, py - 3, 28, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#e8b068'; ctx.beginPath(); ctx.ellipse(px, py - 5, 24, 6, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(140,80,30,.55)'; ctx.lineWidth = 1; for(i = -3; i <= 3; i++){ ctx.beginPath(); ctx.moveTo(px + i * 7, py - 10); ctx.lineTo(px + i * 7 + 6, py - 1); ctx.stroke(); }
  ctx.fillStyle = '#6a4a28'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🐟', px, py - 5);
  for(i = 7; i >= left && i >= 0; i--){ var a0 = -Math.PI * .5 + i * Math.PI / 4; ctx.fillStyle = '#f4ecd8'; ctx.beginPath(); ctx.moveTo(px, py - 3); ctx.ellipse(px, py - 3, 29, 9, 0, a0, a0 + Math.PI / 4); ctx.closePath(); ctx.fill(); }
  for(i = 0; i < 3; i++){ var ph = (t * .5 + i * .33) % 1; ctx.strokeStyle = 'rgba(255,255,255,' + (.5 * (1 - ph)) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px - 12 + i * 12, py - 12); ctx.quadraticCurveTo(px - 16 + i * 12 + Math.sin(t * 3 + i) * 4, py - 24 - ph * 14, px - 12 + i * 12, py - 36 - ph * 22); ctx.stroke(); }
  // чашки и чайник
  [[236, 388], [290, 388]].forEach(function(p){ ctx.fillStyle = '#fff8ea'; rr(p[0] - 7, p[1] - 11, 14, 11, 3); ctx.fill(); ctx.strokeStyle = 'rgba(90,60,30,.5)'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = '#f6f0e4'; ctx.fillRect(p[0] - 6, p[1] - 9, 12, 3); });
  ctx.fillStyle = '#e8d8c0'; rr(326, 372, 22, 16, 5); ctx.fill(); ctx.strokeStyle = 'rgba(90,60,30,.5)'; ctx.stroke(); R('#e8d8c0', 345, 376, 6, 3); R('#c8503a', 332, 369, 10, 4);
  // стул и герой
  R('#7a4a2a', 52, 380, 8, 62); R('#8a5a34', 52, 436, 62, 8); R('#6a3a1c', 56, 444, 6, 16); R('#6a3a1c', 104, 444, 6, 16);
  var hx = c.stage === 'walk' ? -40 + 126 * Math.min(1, c.t / 1.7) : 86, hy = 440;
  drawHero(hx, hy, .95, 1, {t: t, walk: c.stage === 'walk', mode: c.stage === 'walk' ? 'stand' : 'sit'});
  // эмодзи
  ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  var ea = Math.min(1, f.et / .2), up = Math.min(10, f.et * 30);
  ctx.globalAlpha = ea;
  if(f.hE) ctx.fillText(f.hE, hx + 26, hy - 112 - up + Math.sin(t * 5) * 2);
  if(f.mE) ctx.fillText(f.mE, 232, 292 - up + Math.sin(t * 5) * 2);
  if(f.dE) ctx.fillText(f.dE, 310, 292 - up + Math.sin(t * 5 + 1) * 2);
  ctx.globalAlpha = 1;
  if(f.score >= 6){ ctx.font = '14px sans-serif'; for(i = 0; i < 3; i++){ var hp = (t * .4 + i * .33) % 1; ctx.globalAlpha = 1 - hp; ctx.fillText('❤', 200 + i * 56 + Math.sin(t * 2 + i) * 6, 270 - hp * 50); } ctx.globalAlpha = 1; }
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 430); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.3)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  var fa = c.fade; if(c.stage === 'out') fa = Math.max(fa, Math.min(1, c.ot / .8)); if(fa > 0){ ctx.fillStyle = 'rgba(0,0,0,' + fa + ')'; ctx.fillRect(0, 0, W, H); }
}

