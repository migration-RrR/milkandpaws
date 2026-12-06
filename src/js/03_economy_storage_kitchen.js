/* ===== ЭКОНОМИКА ===== */
// Цена бидона растёт плавно с днями (+ небольшая надбавка за повторные покупки в смену),
// а оплата за стаканы растёт вместе с днями, так что денег хватает и на 30-й день.
function milkPrice(){
  return 12 + Math.floor(game.day * .9) + Math.min(4, game.canShift) * 2;
}
function payScale(){ return 1 + Math.min(.9, (game.day - 1) * .035); }
function glassPrice(){ return 16 + (game.glassTotal - 3) * 2; }
function buyGlass(){
  if(game.glassTotal >= 12){ addFloat(36, 360, 'Максимум стаканов', '#e0a060'); return false; }
  var p = glassPrice();
  if(game.money < p){ tone(180, .15, 'sawtooth'); addFloat(36, 360, 'Не хватает ◈', '#e06060'); return false; }
  game.money -= p; game.glassTotal += 2; game.cleanGlasses += 2; game.st.spent += p;
  tone(700, .09, 'triangle'); setTimeout(function(){ tone(940, .1, 'triangle'); }, 80);
  addFloat(36, 360, '+2 стакана', '#78c878'); topBar(); save(); refresh();
  return true;
}

function drawMilkCan(x, y, full, tilt){
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt || 0);
  ctx.fillStyle = '#7a8a96';
  rr(-22, -32, 44, 64, 8); ctx.fill();
  ctx.strokeStyle = '#3e4a54'; ctx.lineWidth = 2; rr(-22, -32, 44, 64, 8); ctx.stroke();
  ctx.fillStyle = '#96a8b6';
  rr(-14, -42, 28, 12, 3); ctx.fill();
  ctx.strokeRect(-14, -42, 28, 12);
  ctx.strokeStyle = '#4a5864'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-22, -20); ctx.lineTo(-28, -10); ctx.lineTo(-22, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, -20); ctx.lineTo(28, -10); ctx.lineTo(22, 0); ctx.stroke();
  ctx.fillStyle = full ? '#f5ecd8' : '#3a4650';
  ctx.fillRect(-16, -12, 32, 26);
  ctx.fillStyle = full ? '#c87838' : '#5a6872';
  ctx.beginPath(); ctx.arc(0, 1, 7, 0, 7); ctx.fill();
  ctx.restore();
}

/* ===== СКЛАД ===== */
function rack(x, w, ys){
  R('#2e4a68', x, 60, 4, 190); R('#2e4a68', x + w - 4, 60, 4, 190);
  for(var i = 0; i < ys.length; i++){ R('#c8782a', x, ys[i], w, 5); R('#e89a48', x, ys[i], w, 1); R('rgba(0,0,0,.35)', x, ys[i] + 5, w, 3); }
}
function box(x, y, w, h, c){ R('#1a0f07', x-1, y-1, w+2, h+1); R(c, x, y, w, h); R('#d8c898', x + w/2 - 2, y, 4, h); R('rgba(0,0,0,.2)', x, y + h - 3, w, 3); R('#f0e8d0', x + 3, y + h/2, 6, 4); }
/* ===== СКЛАД: новый задний план ===== */
function wTx(t, x, y, sz, col, al){
  ctx.font = 'bold ' + sz + 'px "Courier New",monospace'; ctx.textAlign = al || 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = col; ctx.fillText(t, x, y);
}
function wBox(x, y, w, h, c, v){
  R('rgba(0,0,0,.35)', x + 2, y + h, w, 3);
  R('#1a0f07', x - 1, y - 1, w + 2, h + 1); R(c, x, y, w, h);
  R('rgba(255,235,190,.22)', x, y, w, 2); R('rgba(0,0,0,.22)', x, y + h - 3, w, 3); R('rgba(0,0,0,.18)', x + w - 3, y, 3, h);
  R('#d8c898', x + w/2 - 3, y, 6, h); R('rgba(0,0,0,.18)', x + w/2 + 3, y, 1, h);
  if(v === 1){ R('#f0e8d0', x + 3, y + h - 12, 11, 9); R('#a04030', x + 5, y + h - 10, 7, 1); R('#3a2414', x + 5, y + h - 7, 7, 1); }
  else if(v === 2){ wTx('▲▲', x + w/2 + 11, y + h/2, 6, '#3a2414'); R('#f0e8d0', x + 3, y + 4, 8, 6); R('#3a2414', x + 4, y + 6, 6, 1); }
  else{ R('#f0e8d0', x + 3, y + h/2, 6, 4); R('#3a2414', x + 4, y + h/2 + 1, 4, 1); }
  if(w > 30 && h > 20 && v !== 1) wTx('MILK', x + w - 12, y + h - 6, 6, 'rgba(60,36,16,.7)');
}
function wSack(x, y, w, h, c, label){
  R('rgba(0,0,0,.35)', x + 2, y + h, w, 3);
  ctx.fillStyle = '#1a0f07'; rr(x - 1, y + 3, w + 2, h - 2, 8); ctx.fill();
  ctx.fillStyle = c; rr(x, y + 4, w, h - 4, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,235,190,.2)'; rr(x + 3, y + 7, 5, h - 14, 2); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.2)'; rr(x + w - 8, y + 8, 5, h - 14, 2); ctx.fill();
  R('#1a0f07', x + w/2 - 7, y, 14, 6); R(c, x + w/2 - 6, y + 1, 12, 5); R('#8c382c', x + 2, y + 5, w - 4, 2);
  R('#efe2c4', x + w/2 - 11, y + h/2 - 3, 22, 10); wTx(label, x + w/2, y + h/2 + 2, 6, '#3a2414');
}
function wBottle(cx, on){
  if(on){
    R('#1a0f07', cx + 3, 68, 10, 4); R('#c8d4dc', cx + 4, 69, 8, 2);
    R('#1a0f07', cx + 4, 71, 8, 8); R('#f5ecd8', cx + 5, 72, 6, 7);
    R('#1a0f07', cx, 77, 16, 22); R('#f5ecd8', cx + 1, 78, 14, 20);
    R('#4a7aa8', cx + 1, 86, 14, 7); R('#f5ecd8', cx + 4, 88, 8, 3);
    R('rgba(255,255,255,.7)', cx + 2, 79, 2, 14); R('rgba(0,0,0,.15)', cx + 12, 79, 3, 19);
  }else{
    R('#1c262e', cx + 4, 70, 8, 8); R('#1c262e', cx + 1, 78, 14, 20); R('#2e3a44', cx + 1, 78, 14, 1);
    wTx('·', cx + 8, 90, 8, '#46545e');
  }
}
function wCan(x, y){
  R('rgba(0,0,0,.35)', x + 2, y + 26, 20, 3);
  R('#1a0f07', x + 6, y, 12, 5); R('#9aa8b4', x + 7, y + 1, 10, 3);
  R('#1a0f07', x + 8, y + 4, 8, 6); R('#7a8a96', x + 9, y + 5, 6, 5);
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(x + 8, y + 9); ctx.lineTo(x + 16, y + 9); ctx.lineTo(x + 22, y + 15); ctx.lineTo(x + 2, y + 15); ctx.fill();
  ctx.fillStyle = '#8a9aa8'; ctx.beginPath(); ctx.moveTo(x + 9, y + 10); ctx.lineTo(x + 15, y + 10); ctx.lineTo(x + 20, y + 15); ctx.lineTo(x + 4, y + 15); ctx.fill();
  R('#1a0f07', x + 1, y + 14, 22, 13); R('#96a8b6', x + 2, y + 15, 20, 11);
  R('rgba(255,255,255,.35)', x + 4, y + 15, 3, 11); R('rgba(0,0,0,.25)', x + 17, y + 15, 5, 11);
  R('#5a6a78', x + 2, y + 18, 20, 1); R('#5a6a78', x + 2, y + 23, 20, 1); R('#c8d4dc', x + 7, y + 19, 10, 4);
  R('#1a0f07', x - 1, y + 16, 3, 7); R('#1a0f07', x + 22, y + 16, 3, 7);
}
function wRack(x, w, ys){
  var i;
  R('rgba(0,0,0,.28)', x + 4, 60, w, 190);
  for(i = 0; i < ys.length; i++){
    var by = ys[i];
    R('rgba(0,0,0,.4)', x + 4, by + 8, w - 8, 14);
    R('#10161c', x, by - 1, w, 8); R('#c8782a', x, by, w, 5); R('#f0a858', x, by, w, 1); R('#8a4e18', x, by + 4, w, 1); R('rgba(0,0,0,.3)', x, by + 5, w, 2);
    var tx = x + w - 30;
    R('#1a0f07', tx, by + 1, 20, 4); R('#f0e8d0', tx + 1, by + 1, 18, 3);
  }
  R('#10161c', x - 1, 58, 7, 192); R('#2e4a68', x, 60, 5, 190); R('#4a6a8a', x, 60, 1, 190);
  R('#10161c', x + w - 6, 58, 7, 192); R('#2e4a68', x + w - 5, 60, 5, 190); R('#4a6a8a', x + w - 5, 60, 1, 190);
  for(i = 0; i < 9; i++){ R('#0a0e12', x + 2, 70 + i*20, 2, 2); R('#0a0e12', x + w - 3, 70 + i*20, 2, 2); }
  R('#10161c', x - 2, 56, w + 4, 4); R('#4a6a8a', x - 2, 56, w + 4, 1);
}
function wLamp(cx, cy, fl){
  var t = game.time;
  R('#0a0e12', cx, 12, 1, cy - 12);
  R('#10161c', cx - 6, cy - 2, 12, 4); R('#2e3a46', cx - 7, cy + 2, 14, 2);
  ctx.fillStyle = '#10161c'; ctx.beginPath(); ctx.arc(cx, cy + 5, 6, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,' + Math.round(230 - 20*fl) + ',160,' + (.55 + .4*fl) + ')'; ctx.beginPath(); ctx.arc(cx, cy + 5, 4, 0, 7); ctx.fill();
  ctx.strokeStyle = '#46545e'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cx, cy + 5, 6, 0, 7); ctx.moveTo(cx - 6, cy + 5); ctx.lineTo(cx + 6, cy + 5); ctx.moveTo(cx, cy - 1); ctx.lineTo(cx, cy + 11); ctx.stroke();
}
function bgWarehouse(){
  var t = game.time, i, x, y, r = 0;
  var fl1 = .86 + .14*Math.sin(t*2.3 + 1) + (Math.sin(t*37) > .96 ? -.35 : 0);
  var fl2 = .9 + .1*Math.sin(t*1.7);
  // стена из бетонных блоков
  var wg = ctx.createLinearGradient(0, 0, 0, 250); wg.addColorStop(0, '#121a22'); wg.addColorStop(.55, '#26323c'); wg.addColorStop(1, '#303e4a');
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 250);
  for(y = 16; y < 250; y += 18, r++){
    R('rgba(0,0,0,.32)', 0, y, W, 1); R('rgba(170,200,220,.05)', 0, y + 1, W, 1);
    for(x = (r & 1) ? 18 : 0; x < W; x += 36) R('rgba(0,0,0,.22)', x, y, 1, 18);
  }
  for(i = 0; i < 26; i++){ var bx2 = (i*53) % 350, by2 = 20 + (i*37) % 220; R('rgba(0,0,0,.10)', bx2, by2, 12 + (i % 4)*5, 5); R('rgba(170,200,220,.03)', bx2 + 14, by2 + 8, 8, 3); }
  // потолочная балка, труба с вентилем
  R('#0a1016', 0, 0, W, 12); R('#1c2832', 0, 12, W, 3); R('rgba(170,200,220,.16)', 0, 15, W, 1);
  for(x = 20; x < W; x += 60){ R('#2e3a46', x, 0, 4, 15); R('#0a0e12', x + 1, 3, 2, 2); }
  R('#10161c', 0, 17, 152, 8); R('#4a5a68', 0, 18, 152, 6); R('#8aa0b0', 0, 19, 152, 1); R('rgba(0,0,0,.4)', 0, 23, 152, 1);
  for(x = 34; x < 152; x += 40){ R('#10161c', x - 1, 15, 6, 12); R('#2e3a46', x, 16, 4, 10); }
  R('#0a0e12', 112, 24, 3, 8); ctx.strokeStyle = '#c04838'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(113, 34, 4, 0, 7); ctx.stroke(); R('#c04838', 109, 34, 8, 1);
  for(i = 0; i < 3; i++){
    var sp = (t*.7 + i/3) % 1; ctx.fillStyle = 'rgba(210,225,235,' + (.2*(1 - sp)) + ')';
    ctx.beginPath(); ctx.arc(60 + Math.sin(t + i)*2, 26 + sp*14, 2 + sp*4, 0, 7); ctx.fill();
  }
  // таблички на цепях
  [[12, '#2a4a6a', 'ХОЛОД'], [298, '#6a3a1e', 'МОЛОКО']].forEach(function(s){
    var sx = s[0], sw = 50, sy = 30 + Math.sin(t*1.1 + sx)*.6;
    R('#8a8478', sx + 6, 15, 1, 15); R('#8a8478', sx + sw - 7, 15, 1, 15);
    R('#0a0e12', sx - 1, sy - 1, sw + 2, 17); R(s[1], sx, sy, sw, 15); R('rgba(255,255,255,.14)', sx, sy, sw, 1); R('rgba(0,0,0,.3)', sx, sy + 13, sw, 2);
    wTx(s[2], sx + sw/2, sy + 8, 9, '#f0e8d0');
  });
  // стеллажи и товар
  wRack(10, 140, [98, 154, 210]); wRack(196, 130, [98, 154, 210]);
  wBox(18, 70, 40, 28, '#a8803e', 1); wBox(62, 76, 30, 22, '#8a6630', 2); wBox(98, 66, 44, 32, '#b08a44', 0);
  wBox(18, 126, 34, 28, '#8a6630', 0); wBox(56, 132, 44, 22, '#a8803e', 1); wBox(106, 120, 36, 34, '#9a7438', 2);
  wBox(18, 184, 46, 26, '#b08a44', 2); wSack(70, 178, 38, 32, '#b89a68', 'САХАР'); wBox(112, 188, 30, 22, '#a8803e', 1);
  var lit = Math.ceil(Math.max(0, Math.min(1, game.milk)) * 6 - .001);
  R('#10161c', 203, 99, 118, 3);
  for(i = 0; i < 6; i++) wBottle(206 + i*20, i < lit);
  for(i = 0; i < 4; i++) wCan(208 + i*26, 128);
  wBox(206, 178, 44, 32, '#a8803e', 1); wBox(256, 184, 36, 26, '#8a6630', 2); wBox(296, 176, 26, 34, '#b08a44', 0);
  // шкала запаса: стеклянная трубка на щитке
  var mp = Math.max(0, Math.min(1, game.milk));
  R('#0a0e12', 159, 55, 42, 132); R('#3a4856', 160, 56, 40, 130); R('#566678', 160, 56, 40, 1); R('rgba(0,0,0,.35)', 160, 184, 40, 2);
  R('#2e3a46', 162, 58, 36, 126);
  [[163, 59], [195, 59], [163, 181], [195, 181]].forEach(function(b){ R('#0a0e12', b[0], b[1], 3, 3); R('#8a9aa8', b[0], b[1], 1, 1); });
  R('#0a0e12', 164, 60, 32, 10); wTx('ЗАПАС', 180, 65, 7, '#9ab0c0');
  R('#0a0e12', 171, 71, 18, 106);
  R('#10161c', 172, 72, 16, 104);
  R(mp < .2 ? '#e07060' : '#f5ecd8', 173, 73 + 102*(1 - mp), 14, 102*mp);
  if(mp > .02){ R('rgba(255,255,255,.55)', 173, 73 + 102*(1 - mp), 14, 1); R('rgba(0,0,0,.18)', 183, 73 + 102*(1 - mp), 4, 102*mp); }
  R('rgba(255,255,255,.22)', 174, 73, 2, 102);
  for(i = 0; i <= 5; i++){ R('#9ab0c0', 190, 73 + i*20, 5, 1); if(i % 5) R('#6a7e8e', 190, 83 + i*20, 3, 1); }
  R('#0a0e12', 164, 176, 32, 9); wTx(Math.round(mp*100) + '%', 180, 181, 8, mp < .2 ? '#ff8070' : '#ffd890');
  // огнетушитель, табличка, термометр справа
  R('#8a8478', 336, 148, 1, 5); R('#1a0f07', 334, 152, 12, 30); R('#c03a2c', 335, 153, 10, 28); R('rgba(255,255,255,.3)', 336, 154, 2, 26);
  R('#1a0f07', 336, 146, 8, 7); R('#2a2a2e', 337, 147, 6, 5); R('#e8e0d0', 336, 164, 8, 8); R('#2a2a2e', 340, 182, 1, 10); R('#8a8478', 332, 168, 14, 2);
  R('#1a0f07', 331, 62, 22, 28); R('#e8dcc0', 332, 63, 20, 26); R('#c8b898', 332, 63, 20, 3);
  for(i = 0; i < 4; i++) R('#6a5a44', 334, 70 + i*5, 14 - (i & 1)*4, 1);
  R('#c0c4cc', 340, 60, 4, 4);
  R('#1a0f07', 337, 100, 10, 32); R('#e8f0f4', 338, 101, 8, 30); R('#e06050', 341, 112, 2, 17); R('#e06050', 340, 126, 4, 4);
  for(i = 0; i < 4; i++) R('#3a4650', 338, 104 + i*6, 3, 1);
  // пол: бетон с разметкой
  R('#d8b030', 0, 246, W, 4); for(x = 0; x < W; x += 16) R('#1a1a1a', x, 246, 8, 4);
  var fg = ctx.createLinearGradient(0, 250, 0, 340); fg.addColorStop(0, '#2c343c'); fg.addColorStop(1, '#1e262c'); ctx.fillStyle = fg; ctx.fillRect(0, 250, W, 90);
  var jy = [250, 262, 278, 300, 328];
  for(i = 0; i < jy.length; i++) R('rgba(0,0,0,.4)', 0, jy[i], W, 1);
  for(i = -2; i < 12; i++){ ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(i*34 + 20, 250); ctx.lineTo(180 + (i*34 - 160)*1.45, 340); ctx.stroke(); }
  R('rgba(255,255,255,.04)', 0, 251, W, 1);
  R('#c8a030', 0, 300, W, 2); for(x = 8; x < W; x += 40) R('#232b32', x, 300, 18, 2);
  // пролитое молоко и слив
  ctx.fillStyle = 'rgba(245,236,216,.55)'; ctx.beginPath(); ctx.ellipse(176, 322, 16, 3.5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(172, 321, 6, 1.2, 0, 0, 7); ctx.fill();
  R('#10161c', 126, 316, 22, 9); R('#3a4650', 127, 317, 20, 7); for(i = 0; i < 5; i++) R('#10161c', 129 + i*4, 317, 1, 7);
  // паллета с коробками
  R('rgba(0,0,0,.4)', 12, 326, 76, 4);
  R('#10161c', 12, 313, 74, 14); R('#9a7a44', 13, 314, 72, 4); R('#5a4020', 13, 321, 72, 4);
  for(i = 0; i < 4; i++){ R('#7a5a30', 14 + i*19, 318, 14, 3); R('#10161c', 14 + i*19 + 15, 318, 4, 3); }
  R('#c8a870', 13, 314, 72, 1);
  wBox(18, 286, 32, 27, '#a8803e', 1); wBox(52, 291, 30, 22, '#8a6630', 2); wBox(26, 264, 34, 22, '#b08a44', 0);
  R('rgba(235,245,255,.14)', 18, 286, 64, 27); R('rgba(255,255,255,.2)', 22, 287, 2, 25);
  // ручная тележка с коробкой
  R('rgba(0,0,0,.4)', 232, 331, 38, 3);
  R('#10161c', 238, 270, 4, 62); R('#3a5a8a', 239, 270, 2, 60); R('#10161c', 254, 270, 4, 62); R('#3a5a8a', 255, 270, 2, 60);
  R('#10161c', 236, 268, 24, 4); R('#8a9aa8', 238, 268, 20, 2); R('#10161c', 238, 322, 26, 4); R('#6a7a88', 239, 322, 24, 2);
  ctx.fillStyle = '#10161c'; ctx.beginPath(); ctx.arc(252, 330, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#46505a'; ctx.beginPath(); ctx.arc(252, 330, 4.5, 0, 7); ctx.fill(); R('#10161c', 251, 329, 2, 2);
  wBox(240, 298, 22, 24, '#9a7438', 1);
  // ведро со шваброй
  R('rgba(0,0,0,.4)', 296, 332, 34, 3);
  R('#1a0f07', 298, 306, 30, 27); R('#e8c030', 299, 307, 28, 25); R('rgba(255,255,255,.3)', 301, 308, 3, 22); R('rgba(0,0,0,.2)', 321, 308, 5, 24);
  R('#a88a18', 299, 314, 28, 1); R('#1a0f07', 297, 304, 32, 4); R('#c8a420', 298, 305, 30, 2); R('#cfe0ea', 302, 305, 22, 1);
  R('#1a0f07', 322, 262, 4, 44); R('#a88a58', 323, 262, 2, 42); R('#c8b888', 322, 262, 1, 42);
  R('#1a0f07', 316, 296, 16, 10); R('#e8e0d0', 317, 297, 14, 7); R('#c8c0b0', 318, 302, 12, 1);
  // освещение: конусы, блики, пыль
  var cn = [[100, 20, fl1], [255, 20, fl2]];
  for(i = 0; i < cn.length; i++){
    var cl = ctx.createLinearGradient(0, cn[i][1] + 10, 0, 250); cl.addColorStop(0, 'rgba(255,225,170,' + (.2*cn[i][2]) + ')'); cl.addColorStop(1, 'rgba(255,225,170,0)');
    ctx.fillStyle = cl; ctx.beginPath(); ctx.moveTo(cn[i][0] - 5, cn[i][1] + 10); ctx.lineTo(cn[i][0] + 5, cn[i][1] + 10); ctx.lineTo(cn[i][0] + 62, 250); ctx.lineTo(cn[i][0] - 62, 250); ctx.fill();
    GL(cn[i][0], cn[i][1] + 6, 46, .26*cn[i][2], '255,220,160');
  }
  wLamp(100, 18, fl1); wLamp(255, 18, fl2);
  // центральная лампа дневного света
  R('#0a0e12', 160, 12, 1, 24); R('#0a0e12', 199, 12, 1, 24); R('#10161c', 152, 35, 56, 7); R('#3a4650', 153, 36, 54, 4);
  R('rgba(235,245,255,' + (.75 + .25*fl2) + ')', 156, 41, 48, 3); R('rgba(255,255,255,.5)', 160, 41, 40, 1);
  GL(180, 46, 120, .20*fl2, '200,225,255');
  for(i = 0; i < 16; i++){
    var mx2 = 60 + (i*83) % 240 + Math.sin(t*.4 + i*2)*6, my2 = 60 + ((t*5 + i*29) % 180);
    ctx.fillStyle = 'rgba(255,240,210,' + (.10 + .12*Math.sin(t*2 + i)) + ')'; ctx.fillRect(Math.round(mx2), Math.round(my2), 1.5, 1.5);
  }
  var eg = ctx.createLinearGradient(0, 0, 26, 0); eg.addColorStop(0, 'rgba(0,0,0,.45)'); eg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = eg; ctx.fillRect(0, 0, 26, 250);
  var eg2 = ctx.createLinearGradient(W - 26, 0, W, 0); eg2.addColorStop(0, 'rgba(0,0,0,0)'); eg2.addColorStop(1, 'rgba(0,0,0,.45)');
  ctx.fillStyle = eg2; ctx.fillRect(W - 26, 0, 26, 250);
}
function bgWarehouseOld(){
  var wg = ctx.createLinearGradient(0, 0, 0, 250); wg.addColorStop(0, '#18212a'); wg.addColorStop(1, '#2a3640');
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 250);
  for(var y = 0, r = 0; y < 250; y += 20, r++){ R('rgba(0,0,0,.28)', 0, y, W, 1); for(var x = (r & 1) ? 20 : 0; x < W; x += 40) R('rgba(0,0,0,.2)', x, y, 1, 20); }
  R('#10161c', 0, 0, W, 14); R('#1c2630', 0, 14, W, 3);
  R('#0a0e12', 179, 14, 2, 24); R('#3a4650', 170, 38, 20, 9); R('#e8f4ff', 174, 46, 12, 4);
  GL(180, 52, 150, .2, '200,225,255');
  rack(10, 140, [98, 154, 210]); rack(196, 130, [98, 154, 210]);
  box(18, 70, 40, 28, '#a8803e'); box(62, 76, 30, 22, '#8a6630'); box(98, 66, 44, 32, '#b08a44');
  box(18, 126, 34, 28, '#8a6630'); box(56, 132, 44, 22, '#a8803e'); box(106, 120, 36, 34, '#9a7438');
  box(18, 184, 46, 26, '#b08a44'); box(70, 178, 38, 32, '#8a6630'); box(112, 188, 30, 22, '#a8803e');
  var lit = Math.ceil(Math.max(0, Math.min(1, game.milk)) * 6 - .001), i;
  for(i = 0; i < 6; i++){
    var cx = 206 + i*20, on = i < lit;
    R('#1a0f07', cx-1, 71, 18, 28); R(on ? '#f5ecd8' : '#2a343c', cx, 72, 16, 26);
    R(on ? '#4a7aa8' : '#3a4650', cx, 72, 16, 7); R(on ? 'rgba(255,255,255,.6)' : 'rgba(255,255,255,.08)', cx + 2, 82, 2, 12);
  }
  for(i = 0; i < 4; i++){ R('#7a8a96', 208 + i*26, 132, 20, 22); R('#96a8b6', 211 + i*26, 128, 14, 5); R('#3e4a54', 208 + i*26, 142, 20, 2); }
  box(206, 178, 44, 32, '#a8803e'); box(256, 184, 36, 26, '#8a6630'); box(296, 176, 26, 34, '#b08a44');
  // шкала запаса
  var mp = Math.max(0, Math.min(1, game.milk));
  R('#10161c', 160, 56, 40, 130); R('#2e3a46', 162, 58, 36, 126); TX('ЗАПАС', 180, 64, 7, '#9ab0c0');
  R('#0a0e12', 172, 72, 16, 104); R(mp < .2 ? '#e07060' : '#f5ecd8', 173, 73 + 102*(1 - mp), 14, 102*mp);
  for(i = 0; i <= 5; i++) R('#9ab0c0', 190, 73 + i*20, 5, 1);
  TX(Math.round(mp*100) + '%', 180, 181, 8, '#e8f0f4');
  R('#d8b030', 0, 246, W, 4); for(x = 0; x < W; x += 16) R('#1a1a1a', x, 246, 8, 4);
  R('#222a30', 0, 250, W, 90); R('#c8a030', 0, 300, W, 2);
  for(x = 8; x < W; x += 40) R('#222a30', x, 300, 18, 2);
  R('#7a5a30', 14, 316, 70, 6); R('#5a4020', 14, 322, 70, 4); box(20, 292, 28, 24, '#a8803e'); box(52, 296, 26, 20, '#8a6630');
}
function counterWarehouse(){
  var k;
  var g = ctx.createLinearGradient(0, 335, 0, 472); g.addColorStop(0, '#46525c'); g.addColorStop(1, '#262f37');
  ctx.fillStyle = g; ctx.fillRect(0, 335, W, 137);
  R('rgba(200,225,240,.3)', 0, 335, W, 2); R('#d8b030', 0, 468, W, 4);
  for(var x = 10; x < W; x += 36){ R('rgba(0,0,0,.4)', x, 352, 3, 3); R('rgba(0,0,0,.4)', x, 452, 3, 3); }
  R('#1a2026', 70, 446, 92, 8); R(game.warehouseCan ? 'rgba(224,160,96,.5)' : '#46525c', 70, 446, 92, 2);
  var fx = 275, fy = 395, mp = Math.max(0, Math.min(1, game.milk));
  // ящик со стаканами
  var gp = glassPrice(), gMax = game.glassTotal >= 12, canG = !gMax && game.money >= gp, gpu = .5 + .5*Math.sin(game.time*5);
  R('rgba(0,0,0,.4)', 6, 442, 60, 4);
  R(canG ? '#6a4426' : '#3a2a1a', 6, 366, 60, 76); R('rgba(0,0,0,.25)', 6, 392, 60, 2);
  for(k = 0; k < 3; k++) cup(19 + k*17, 384, 14, 20, 'clean');
  R('#f0e4c8', 9, 404, 54, 32); TX('СТАКАНЫ', 36, 411, 7, '#3a2414');
  TX(gMax ? 'МАКС' : '+2 · ' + gp + ' ◈', 36, 424, 8, canG ? '#9a5a14' : '#8a6855');
  TX(game.glassTotal + '/13', 36, 432, 6, '#6a5040');
  ctx.strokeStyle = canG ? 'rgba(224,160,96,' + (.6 + gpu*.4) + ')' : '#4a301c'; ctx.lineWidth = 2; ctx.strokeRect(6, 366, 60, 76);
  if(!canG){ ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(6, 366, 60, 76); }
  // бочонок
  R('rgba(0,0,0,.4)', fx-40, 466, 80, 5);
  R('#5e3b1e', fx-36, 410, 72, 56); R('#7a4e28', fx-30, 410, 24, 56); R('#2a180a', fx-36, 410, 2, 56);
  R('#9e763a', fx-37, 418, 74, 6); R('#9e763a', fx-37, 452, 74, 6);
  R('#10161c', fx+42, 410, 12, 56); R('#0a0e12', fx+44, 412, 8, 52); R(mp < .2 ? '#e07060' : '#f5ecd8', fx+44, 412 + 52*(1 - mp), 8, 52*mp);
  R('#3a3430', fx - 14, fy, 28, 15);
  ctx.fillStyle = '#5a5048'; ctx.beginPath(); ctx.moveTo(fx - 34, fy - 24); ctx.lineTo(fx + 34, fy - 24); ctx.lineTo(fx + 16, fy + 4); ctx.lineTo(fx - 16, fy + 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a7658'; ctx.lineWidth = 2; ctx.stroke(); R('rgba(255,255,255,.2)', fx - 30, fy - 22, 54, 2);
  R('#10161c', fx - 37, 338, 74, 20); rr(fx - 35, 340, 70 * mp, 16, 2); ctx.fillStyle = mp < .2 ? '#e06060' : '#f5ecd8'; ctx.fill();
  TX('БОЧОНОК ' + Math.round(mp*100) + '%', fx, 348, 8, mp > .5 ? '#3a2414' : '#e8f0f4');
  if(game.warehouseCan && !game.drag.active && game.pouringCan <= 0) drawMilkCan(115, 395, true, 0);
  if(game.pouringCan > 0){
    drawMilkCan(fx - 36, fy - 42, true, 1.05);
    ctx.fillStyle = '#f5ecd8'; ctx.fillRect(fx - 6, fy - 26, 6, 30);
  }
  R('#1a2026', 0, 472, W, 168);
  for(x = 0; x < W; x += 16){ R('#d8b030', x, 472, 8, 5); R('#1a1a1a', x + 8, 472, 8, 5); }
  var price = milkPrice(), canBuy = !game.warehouseCan && game.pouringCan <= 0 && game.money >= price;
  var bx = 50, by = 500, bw = W - 100, bh = 96, pu = .5 + .5*Math.sin(game.time*5);
  R('rgba(0,0,0,.4)', bx, by + bh, bw, 6);
  R('#7a5a30', bx, by + bh - 8, bw, 8); R('#5a4020', bx + 20, by + bh - 8, 20, 8); R('#5a4020', bx + bw - 40, by + bh - 8, 20, 8);
  R(canBuy ? '#6a4426' : '#3a2a1a', bx, by, bw, bh - 8); R('rgba(0,0,0,.25)', bx, by + 28, bw, 2); R('rgba(0,0,0,.25)', bx, by + 56, bw, 2);
  ctx.strokeStyle = canBuy ? 'rgba(224,160,96,' + (.6 + pu*.4) + ')' : '#4a301c'; ctx.lineWidth = 2.5; rr(bx, by, bw, bh - 8, 4); ctx.stroke();
  drawMilkCan(bx + 42, by + 48, true, 0);
  R('#f0e4c8', bx + 78, by + 10, 120, 56); R('#1a0f07', bx + 78, by + 10, 120, 1);
  TX(game.warehouseCan ? 'БИДОН ЗАБРАТЬ ↑' : 'БИДОН +60%', bx + 138, by + 26, 11, '#3a2414');
  TX(price + ' ◈', bx + 138, by + 50, 16, canBuy ? '#9a5a14' : '#8a6855');
  R('#c87838', bx + 206, by + 8, 2, 14); R('#e8c070', bx + 200, by + 22, 14, 3);
  if(!canBuy){ ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(bx, by, bw, bh - 8); }
}

/* ===== КУХНЯ (светлая, стальная, плиточная — улучшенная) ===== */
var kitLayer = null;
function ob(c, x, y, w, h){ R('#2a3a42', x - 1, y - 1, w + 2, h + 2); R(c, x, y, w, h); R('rgba(255,255,255,.45)', x + 1, y + 1, 1, Math.max(1, h - 2)); }
function drawKitchenStatic(){
  var i, x, y, k, r;
  // стена: глянцевая плитка с фаской
  var kg = ctx.createLinearGradient(0, 0, 0, 196); kg.addColorStop(0, '#a6bcc1'); kg.addColorStop(1, '#cfdede');
  ctx.fillStyle = kg; ctx.fillRect(0, 0, W, 196);
  for(y = 0, r = 0; y < 196; y += 14, r++){
    for(x = (r & 1) ? -12 : 0; x < W; x += 24){
      R('rgba(255,255,255,.26)', x + 1, y + 1, 22, 1); R('rgba(255,255,255,.12)', x + 1, y + 2, 1, 11);
      R('rgba(50,76,86,.16)', x + 1, y + 12, 22, 1); R('rgba(50,76,86,.35)', x + 24, y, 1, 14);
    }
    R('rgba(50,76,86,.35)', 0, y, W, 1);
  }
  ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(130, 0); ctx.lineTo(70, 196); ctx.lineTo(0, 196); ctx.fill();
  ctx.beginPath(); ctx.moveTo(230, 0); ctx.lineTo(262, 0); ctx.lineTo(222, 196); ctx.lineTo(190, 196); ctx.fill();
  var vg = ctx.createLinearGradient(0, 0, 0, 40); vg.addColorStop(0, 'rgba(30,50,58,.35)'); vg.addColorStop(1, 'rgba(30,50,58,0)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, 40);
  // бирюзовый бордюр с узором
  R('#1e3e4c', 0, 196, W, 18); R('#2e6478', 0, 198, W, 14); R('rgba(255,255,255,.35)', 0, 198, W, 1); R('rgba(0,0,0,.3)', 0, 211, W, 1);
  for(x = 6; x < W; x += 24){ ctx.fillStyle = '#e8f4f4'; ctx.beginPath(); ctx.moveTo(x, 205); ctx.lineTo(x + 5, 200); ctx.lineTo(x + 10, 205); ctx.lineTo(x + 5, 210); ctx.closePath(); ctx.fill(); R('#e0a850', x + 4, 204, 2, 2); }
  R('#e8f0f0', 0, 195, W, 2); R('#e8f0f0', 0, 213, W, 1);
  // нижняя панель: крупная плитка
  for(y = 214; y < 246; y += 16){
    for(x = 0; x < W; x += 36){
      R('#7f9aa2', x, y, 36, 16); R('#9ab4ba', x + 1, y + 1, 34, 14); R('rgba(255,255,255,.35)', x + 1, y + 1, 34, 1); R('rgba(40,64,74,.35)', x + 1, y + 14, 34, 1); R('rgba(40,64,74,.3)', x + 35, y, 1, 16);
    }
  }
  R('#6a7a84', 0, 246, W, 5); R('#c8d6dc', 0, 246, W, 1);
  // фартук из нержавейки
  var sg = ctx.createLinearGradient(0, 251, 0, 340); sg.addColorStop(0, '#b4c2ca'); sg.addColorStop(.5, '#8fa0aa'); sg.addColorStop(1, '#6a7a84');
  ctx.fillStyle = sg; ctx.fillRect(0, 251, W, 89);
  for(x = 0; x < W; x += 45){ R('rgba(40,56,64,.45)', x, 251, 1, 89); R('rgba(255,255,255,.3)', x + 1, 251, 1, 89); R('#d8e4ea', x + 5, 258, 2, 2); R('#d8e4ea', x + 5, 330, 2, 2); R('#4a5a64', x + 6, 259, 1, 1); R('#4a5a64', x + 6, 331, 1, 1); }
  ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.moveTo(30, 251); ctx.lineTo(90, 251); ctx.lineTo(50, 340); ctx.lineTo(0, 340); ctx.lineTo(0, 300); ctx.fill();
  ctx.beginPath(); ctx.moveTo(220, 251); ctx.lineTo(250, 251); ctx.lineTo(215, 340); ctx.lineTo(190, 340); ctx.fill();
  var sh = ctx.createLinearGradient(0, 251, 0, 266); sh.addColorStop(0, 'rgba(0,0,0,.3)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 251, W, 15);

  // стальная рейка с утварью
  R('#2a3a42', 18, 21, 124, 5); R('#b8c8d0', 19, 22, 122, 3); R('#f0f8fc', 19, 22, 122, 1);
  R('#2a3a42', 17, 19, 4, 9); R('#8a9aa4', 17, 20, 4, 7); R('#2a3a42', 139, 19, 4, 9); R('#8a9aa4', 139, 20, 4, 7);
  // половник
  R('#4a5a64', 32, 26, 2, 24); R('#9ab0ba', 32, 26, 1, 24); ob('#aebcc4', 28, 50, 10, 7);
  // сковорода
  R('#4a5a64', 54, 26, 2, 20); ob('#3a4650', 46, 46, 18, 3); ob('#c87838', 48, 46, 14, 10); R('#e8a060', 49, 47, 12, 2);
  // шумовка
  R('#4a5a64', 80, 26, 2, 16); ob('#9aaab4', 74, 42, 14, 14); R('#2a3a42', 77, 46, 2, 2); R('#2a3a42', 82, 46, 2, 2); R('#2a3a42', 77, 51, 2, 2); R('#2a3a42', 82, 51, 2, 2);
  // венчик
  R('#4a5a64', 104, 26, 2, 24); ob('#a87838', 101, 50, 8, 7); R('#c8d0d4', 100, 56, 10, 1);

  // полки со стальными кронштейнами
  function shelf(sy){
    R('rgba(0,0,0,.28)', 10, sy + 6, 142, 4);
    R('#2a3a42', 8, sy, 144, 7); R('#e4eef0', 9, sy + 1, 142, 3); R('#8a9aa4', 9, sy + 4, 142, 2); R('#fff', 9, sy + 1, 142, 1);
    ctx.fillStyle = '#5a6a74'; ctx.beginPath(); ctx.moveTo(22, sy + 7); ctx.lineTo(30, sy + 7); ctx.lineTo(22, sy + 18); ctx.fill();
    ctx.beginPath(); ctx.moveTo(138, sy + 7); ctx.lineTo(130, sy + 7); ctx.lineTo(138, sy + 18); ctx.fill();
  }
  shelf(100);
  for(i = 0; i < 4; i++){ ob(i & 1 ? '#f2f2ec' : '#e2eaea', 16, 96 - i*4, 30, 3); R('#4a8aa8', 17, 97 - i*4, 28, 1); }
  ob('#e8e8e0', 54, 84, 16, 16); R('#c8d0d0', 54, 94, 16, 2); R('#2a3a42', 70, 88, 5, 8); R('#e8e8e0', 70, 89, 3, 6);
  ob('#7aa0b8', 80, 86, 12, 14); ob('#c87838', 96, 86, 12, 14); ob('#f0e6d0', 112, 86, 12, 14);
  ob('#c8d6de', 128, 88, 18, 12); ob('#aebcc4', 144, 90, 5, 3); R('#2a3a42', 133, 83, 8, 5); R('#e8f0f4', 134, 84, 6, 3);
  shelf(152);
  ob('#3a7aa8', 20, 124, 12, 28); ob('#e0e0e0', 21, 119, 10, 5); ob('#f0f0f0', 22, 134, 8, 8);
  ob('#4aa860', 40, 130, 14, 22); ob('#e8e8e8', 42, 138, 10, 8); ob('#e0c040', 44, 124, 6, 6);
  ob('#e0c040', 62, 142, 18, 10); ob('#4a8a4a', 62, 139, 18, 3);
  // горшочек с базиликом
  ob('#c8683a', 88, 140, 14, 12); R('#e08a54', 88, 140, 14, 2);
  ctx.fillStyle = '#3f9a4c'; ctx.beginPath(); ctx.ellipse(95, 134, 4, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#4ab058'; ctx.beginPath(); ctx.ellipse(90, 137, 3, 6, -.8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(100, 137, 3, 6, .8, 0, 7); ctx.fill();
  ob('#e8a040', 108, 132, 12, 20); R('#fff', 110, 140, 8, 6); R('#8a5a2c', 108, 128, 12, 4);
  ob('#c8d6de', 126, 136, 20, 16); R('#e8f0f0', 128, 138, 16, 4); R('#6a7a84', 128, 145, 16, 1);

  // табличка МОЙКА
  R('#6a7a84', 152, 168, 1, 8); R('#6a7a84', 207, 168, 1, 8);
  R('#2a3a42', 146, 175, 68, 20); R('#e8f0f0', 147, 176, 66, 18); R('#2a5a72', 149, 178, 62, 14); R('rgba(255,255,255,.2)', 149, 178, 62, 2);
  TX('МОЙКА', 180, 186, 10, '#f0f8fc');

  // двухдверный стальной холодильник
  R('#1e2e36', 284, 26, 72, 170); R('#4a5a64', 286, 28, 68, 166);
  var fg = ctx.createLinearGradient(288, 0, 352, 0); fg.addColorStop(0, '#a4b6be'); fg.addColorStop(.35, '#d4e0e6'); fg.addColorStop(.7, '#8ea2ac'); fg.addColorStop(1, '#7a8e98');
  ctx.fillStyle = fg; ctx.fillRect(288, 30, 64, 100); ctx.fillRect(288, 134, 64, 58);
  for(x = 290; x < 352; x += 4) R('rgba(255,255,255,.07)', x, 30, 1, 162);
  R('#3a4a54', 288, 130, 64, 4); R('rgba(255,255,255,.4)', 288, 30, 64, 2); R('rgba(255,255,255,.35)', 289, 30, 1, 162);
  R('#2a3a42', 340, 78, 5, 36); R('#e8f0f4', 341, 79, 2, 34); R('#2a3a42', 340, 142, 5, 28); R('#e8f0f4', 341, 143, 2, 26);
  R('#2a3a42', 300, 44, 26, 18); R('#f4f0e0', 301, 45, 24, 16); R('#c87838', 303, 48, 14, 2); R('#4a8aa8', 303, 53, 18, 2); R('#e06858', 303, 57, 10, 2);
  R('#e05050', 331, 100, 7, 7); R('#4aa8d8', 304, 112, 7, 7); R('#e0c040', 322, 118, 7, 7);
  R('#2a3a42', 284, 192, 72, 4); R('rgba(0,0,0,.25)', 284, 196, 72, 4);

  // подвесная стальная лампа
  R('#2a3a42', 179, 0, 2, 100);
  ctx.fillStyle = '#2a3a42'; ctx.beginPath(); ctx.moveTo(164, 122); ctx.lineTo(196, 122); ctx.lineTo(187, 98); ctx.lineTo(173, 98); ctx.closePath(); ctx.fill();
  var lg = ctx.createLinearGradient(164, 0, 196, 0); lg.addColorStop(0, '#8ea2ac'); lg.addColorStop(.4, '#e4eef2'); lg.addColorStop(1, '#6a7e88');
  ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(166, 120); ctx.lineTo(194, 120); ctx.lineTo(186, 100); ctx.lineTo(174, 100); ctx.closePath(); ctx.fill();
  R('#f8fcff', 172, 120, 16, 3);
  // часы
  ctx.fillStyle = '#f6f6f0'; ctx.beginPath(); ctx.arc(206, 56, 15, 0, 7); ctx.fill();
  ctx.strokeStyle = '#8a9aa4'; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = '#2a3a42'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(206, 56, 17, 0, 7); ctx.stroke();
  for(i = 0; i < 12; i++){ var ta = i * Math.PI / 6; R('#3a4a54', 206 + Math.sin(ta)*11.5 - .5, 56 - Math.cos(ta)*11.5 - .5, 1.5, 1.5); }
}
function bgKitchen(){
  if(!kitLayer){
    kitLayer = mkLayer(); kitLayer.x.setTransform(DPR, 0, 0, DPR, 0, 0);
    var _c = ctx; ctx = kitLayer.x; drawKitchenStatic(); ctx = _c;
  }
  ctx.drawImage(kitLayer.cv, 0, 0, W, H);
  var a1 = game.time*.25, a2 = game.time*.02; ctx.strokeStyle = '#2a3a42'; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(206, 56); ctx.lineTo(206 + Math.sin(a1)*11, 56 - Math.cos(a1)*11); ctx.moveTo(206, 56); ctx.lineTo(206 + Math.sin(a2)*7, 56 - Math.cos(a2)*7); ctx.stroke();
  var fl = .5 + .5*Math.sin(game.time*2.3);
  GL(180, 124, 110, .20 + fl*.03, '225,242,255'); GL(180, 300, 130, .10, '225,242,255');
}
function counterKitchen(){
  var wsh = game.wash.active, pct = wsh ? Math.min(1, game.wash.t / game.wash.dur) : 0, t = game.time, i, k;
  // столешница: полированный камень
  var kg = ctx.createLinearGradient(0, 335, 0, 466); kg.addColorStop(0, '#dde6e8'); kg.addColorStop(1, '#a4b5bc');
  ctx.fillStyle = kg; ctx.fillRect(0, 335, W, 131);
  for(i = 0; i < 90; i++){
    var px = (i*53 + 17) % W, py = 338 + (i*37) % 124;
    R(i & 1 ? 'rgba(255,255,255,.45)' : 'rgba(90,112,122,.20)', px, py, 1 + (i % 3), 1);
  }
  ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.moveTo(40, 335); ctx.lineTo(120, 335); ctx.lineTo(70, 466); ctx.lineTo(0, 466); ctx.fill();
  ctx.beginPath(); ctx.moveTo(250, 335); ctx.lineTo(290, 335); ctx.lineTo(260, 466); ctx.lineTo(220, 466); ctx.fill();
  var sh = ctx.createLinearGradient(0, 335, 0, 352); sh.addColorStop(0, 'rgba(40,60,70,.35)'); sh.addColorStop(1, 'rgba(40,60,70,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 335, W, 17);
  R('rgba(255,255,255,.7)', 0, 335, W, 2);
  R('#c8d6dc', 0, 460, W, 6); R('#f4fafc', 0, 460, W, 1); R('#6a7a84', 0, 466, W, 6); R('#e8f0f4', 0, 466, W, 1); R('rgba(0,0,0,.22)', 0, 472, W, 4);

  // бутылка мыла и баночка с губками
  R('#2a3a42', 113, 318, 16, 28); R('#f4f4f0', 114, 323, 14, 23); R('#4aa8d8', 114, 330, 14, 8); R('#fff', 115, 324, 2, 21); R('#2a3a42', 118, 312, 6, 8); R('#e05050', 119, 313, 4, 6); R('#e8e8e8', 119, 312, 12, 3);
  R('#2a3a42', 225, 320, 22, 26); R('#3a7aa8', 226, 323, 20, 23); R('#e0e0e0', 226, 318, 20, 5); R('#e8d060', 230, 330, 12, 8); R('rgba(255,255,255,.4)', 227, 324, 2, 21);
  // растение справа
  R('#2a3a42', 300, 330, 28, 16); R('#f0f0ea', 301, 331, 26, 15); R('#c8d4d8', 301, 340, 26, 6);
  ctx.fillStyle = '#3f9a4c'; ctx.beginPath(); ctx.ellipse(314, 320, 5, 13, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#4ab058'; ctx.beginPath(); ctx.ellipse(306, 324, 4, 10, -.7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(322, 324, 4, 10, .7, 0, 7); ctx.fill();
  // колонка слева для баланса
  R('#2a3a42', 22, 324, 22, 22); R('#e8e8e0', 23, 325, 20, 21); R('#c87838', 23, 332, 20, 6); R('#fff', 24, 326, 2, 19);

  // мойка: стальная раковина с голубой водой
  R('#2a3a42', 92, 347, 176, 111);
  var og = ctx.createLinearGradient(0, 349, 0, 456); og.addColorStop(0, '#d4e0e4'); og.addColorStop(1, '#8a9ca6');
  ctx.fillStyle = og; rr(94, 349, 172, 107, 10); ctx.fill();
  ctx.strokeStyle = '#6a7a84'; ctx.lineWidth = 2; ctx.stroke();
  R('rgba(255,255,255,.7)', 106, 351, 148, 1);
  var wg = ctx.createLinearGradient(0, 361, 0, 444); wg.addColorStop(0, '#4a86a8'); wg.addColorStop(1, '#1e4260');
  ctx.fillStyle = wg; rr(106, 361, 148, 83, 8); ctx.fill();
  R('rgba(180,225,255,.2)', 108, 380, 144, 2); R('rgba(180,225,255,.12)', 108, 400, 144, 1);
  ctx.fillStyle = '#10222e'; ctx.beginPath(); ctx.arc(236, 432, 6, 0, 7); ctx.fill();
  ctx.strokeStyle = '#8aa0aa'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(236, 432, 6, 0, 7); ctx.stroke(); R('#6a7a84', 231, 432, 10, 1); R('#6a7a84', 236, 427, 1, 10);
  var n = wsh ? 16 : 5;
  for(k = 0; k < n; k++){
    var bx = 116 + ((k*53) % 124), by = 376 + ((k*29) % 50) - (wsh ? ((t*20 + k*9) % 30)*.3 : 0), bwb = wsh ? Math.sin(t*5 + k)*3 : 0;
    ctx.fillStyle = 'rgba(235,248,255,.8)'; ctx.beginPath(); ctx.arc(bx + bwb, by, 2 + (k % 3), 0, 7); ctx.fill();
    R('#fff', bx + bwb - 1, by - 2, 1, 1);
  }
  if(wsh){
    var gy2 = 404;
    cup(180, gy2, 30, 42, 'dirty'); ctx.globalAlpha = pct; cup(180, gy2, 30, 42, 'clean'); ctx.globalAlpha = 1;
    var sx = 180 + Math.sin(t*7)*10, sy = 396;
    R('#4a8a4a', sx - 13, sy - 7, 26, 5); R('#e0c040', sx - 13, sy - 3, 26, 10); R('#b09020', sx - 13, sy + 5, 26, 2);
    R('#0e1a22', 118, 430, 124, 9); R('#78d0f0', 119, 431, 122*pct, 7); TX(Math.round(pct*100) + '%', 180, 435, 7, '#fff');
    R('rgba(170,220,255,.85)', 178, 352, 4, 40); for(k = 0; k < 4; k++) R('#fff', 178 + (k & 1)*2, 354 + ((t*60 + k*10) % 36), 2, 3);
  }else if(game.dirtyGlasses > 0){
    TX('▼ бросай стакан сюда', 180, 410, 8, 'rgba(235,248,255,.8)');
  }
  // хромированный кран
  R('#2a3a42', 166, 328, 30, 12); R('#9aaab4', 168, 330, 26, 8); R('#f0f8fc', 168, 330, 26, 2);
  R('#2a3a42', 174, 296, 12, 40); var cg = ctx.createLinearGradient(176, 0, 184, 0); cg.addColorStop(0, '#9aaab4'); cg.addColorStop(.4, '#f4fafc'); cg.addColorStop(1, '#8a9aa4'); ctx.fillStyle = cg; ctx.fillRect(176, 298, 8, 36);
  R('#2a3a42', 170, 344, 20, 10); R('#c8d6de', 172, 346, 16, 6); R('#fff', 172, 346, 16, 1);
  R('#2a3a42', 154, 322, 24, 10); R('#8aa0aa', 156, 324, 20, 6); R('#e05050', 156, 321, 5, 4); R('#4a8ad8', 168, 321, 5, 4);

  // лоток с грязными стаканами
  var vd = game.dirtyGlasses - (wsh ? 1 : 0) - (game.drag.active && game.drag.type === 'dirty_glass' ? 1 : 0); if(vd < 0) vd = 0;
  R('rgba(0,0,0,.25)', 12, 438, 88, 4);
  R('#2a3a42', 11, 423, 90, 16); R('#7a8a94', 12, 424, 88, 14); R('#d0dce2', 12, 424, 88, 2); R('#5a6a74', 12, 434, 88, 4);
  R('#2a3a42', 13, 353, 82, 14); R('#5a2420', 14, 354, 80, 12); R('#e0b0a8', 14, 354, 80, 1); TX('ГРЯЗНЫЕ ×' + vd, 54, 360, 8, '#ffdcd6');
  for(k = 0; k < Math.min(vd, 8); k++) cup(28 + (k % 4)*20, 407 - Math.floor(k / 4)*16, 22, 32, 'dirty');
  if(vd > 8) TX('+' + (vd - 8), 90, 396, 9, '#5a2420');
  // стойка с чистыми стаканами
  R('rgba(0,0,0,.25)', 272, 432, 76, 4);
  R('#2a3a42', 271, 423, 78, 10); R('#9aaab4', 272, 424, 76, 8); R('#e0eaee', 272, 424, 76, 2);
  R('#2a3a42', 273, 353, 74, 14); R('#2d4a28', 274, 354, 72, 12); R('#a8d0a0', 274, 354, 72, 1); TX('ЧИСТЫЕ ×' + game.cleanGlasses, 310, 360, 8, '#e4f4dc');
  for(k = 0; k < 4; k++){ R('#6a7a84', 282 + k*18, 408, 3, 16); R('#c8d6de', 282 + k*18, 408, 1, 16); if(k < game.cleanGlasses) cup(283 + k*18, 400, 18, 26, 'clean', true); }
  if(game.cleanGlasses > 4) TX('+' + (game.cleanGlasses - 4), 310, 444, 9, '#2d4a28');

  // нижние шкафы: белая сталь
  R('#3a4650', 0, 474, W, 166);
  R('#4a5a64', 0, 476, W, 164);
  for(k = 0; k < 3; k++){
    var dx = 8 + k*118;
    R('#2a3a42', dx - 1, 481, 114, 126); R('#8a9aa2', dx, 482, 112, 124);
    var dg = ctx.createLinearGradient(0, 484, 0, 604); dg.addColorStop(0, '#e8f0f2'); dg.addColorStop(1, '#c4d2d6');
    ctx.fillStyle = dg; ctx.fillRect(dx + 2, 484, 108, 120);
    R('rgba(0,0,0,.10)', dx + 10, 510, 92, 84); R('#f4fafc', dx + 10, 510, 92, 1); R('rgba(60,84,92,.3)', dx + 10, 593, 92, 1); R('rgba(60,84,92,.2)', dx + 10, 510, 1, 84); R('rgba(255,255,255,.4)', dx + 101, 510, 1, 84);
    R('#2a3a42', dx + 34, 494, 44, 7); R('#aebcc4', dx + 35, 495, 42, 5); R('#fff', dx + 35, 495, 42, 1);
    R('rgba(255,255,255,.35)', dx + 2, 484, 1, 120);
  }
  // полотенце на стальной перекладине
  R('#2a3a42', 134, 520, 40, 4); R('#c8d6de', 135, 521, 38, 2);
  R('#2a3a42', 142, 523, 24, 48); R('#c84a3a', 143, 524, 22, 46); for(k = 0; k < 4; k++) R('#f0e4cc', 143, 531 + k*9, 22, 3);
  R('#3a4650', 0, 606, W, 12);
  for(k = 0; k < W; k += 20){ R(((k / 20) & 1) ? '#8a9aa2' : '#6a7a84', k, 618, 20, 11); R(((k / 20) & 1) ? '#6a7a84' : '#8a9aa2', k, 629, 20, 11); R('rgba(255,255,255,.18)', k, 618, 20, 1); R('rgba(255,255,255,.18)', k, 629, 20, 1); }
}

