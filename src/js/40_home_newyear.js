/* ===== НОВОГОДНЕЕ ОФОРМЛЕНИЕ ГОСТИНОЙ =====
   Покупается в «🎨 Ремонт» → гостиная → «Новогоднее оформление» (350 ◈), id 'ny' в DECOR (35_home_decor.js).
   nyDraw() рисует украшения в кэш комнаты (вызывается из ROOMX[2]), nyTwinkle() мерцает огоньками каждый кадр (из renderHome). */
var NY_COL = ['#ff5a4a', '#ffd24a', '#5ad46a', '#5aa8ff'];
var NY_L = null; /* огоньки [x, y, цвет]: общие для рисунка и мерцания */
var NY_TREE = {x: 40, y: 562, h: 128};

function nyStar(cx, cy, ro, ri, col, line){
  var i, a;
  ctx.beginPath(); for(i = 0; i < 10; i++){ a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(cx + Math.cos(a) * (i % 2 ? ri : ro), cy + Math.sin(a) * (i % 2 ? ri : ro)); } ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = line || '#1a0f07'; ctx.stroke();
}
function nyBall(x, y, r, c){
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.fill();
  ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(x - r * .35, y - r * .4, r * .32, 0, 7); ctx.fill();
}
function nyTier(cx, y0, y1, hw, k){
  var o = 2;
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(cx, y0 - o); ctx.lineTo(cx + hw + o, y1 + o); ctx.lineTo(cx - hw - o, y1 + o); ctx.closePath(); ctx.fill();
  ctx.fillStyle = k % 2 ? '#2a6e3a' : '#25603a'; ctx.beginPath(); ctx.moveTo(cx, y0); ctx.lineTo(cx + hw, y1); ctx.lineTo(cx - hw, y1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(120,220,140,.22)'; ctx.beginPath(); ctx.moveTo(cx, y0 + 2); ctx.lineTo(cx - hw + 3, y1 - 1); ctx.lineTo(cx - hw * .3, y1 - 1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.moveTo(cx + 2, y0 + 4); ctx.lineTo(cx + hw - 1, y1 - 1); ctx.lineTo(cx + hw * .35, y1 - 1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.moveTo(cx - hw * .55, y1 - 2); ctx.quadraticCurveTo(cx - hw * .3, y1 + 3, cx - hw * .05, y1 - 2); ctx.quadraticCurveTo(cx + hw * .2, y1 + 3, cx + hw * .5, y1 - 2); ctx.lineTo(cx + hw * .5, y1 - 4); ctx.lineTo(cx - hw * .55, y1 - 4); ctx.fill();
}
function nyBuild(){
  var L = [], T = NY_TREE, i, t, k, cx = T.x, top = T.y - T.h - 8;
  for(k = 0; k < 4; k++){
    var y1 = top + 34 + k * 28, hw = 10 + k * 8;
    for(i = 0; i < 3 + k; i++){ var f = (i + .5) / (3 + k); L.push([cx - hw * .8 + hw * 1.6 * f, y1 - 6 - (i % 2) * 7, NY_COL[(i + k) % 4]]); }
  }
  for(i = 0; i < 9; i++){ t = i / 8; L.push([128 * (1 - t) * (1 - t) + 2 * 182 * (1 - t) * t + 234 * t * t, 156 * (1 - t) * (1 - t) + 2 * 194 * (1 - t) * t + 156 * t * t + 3, NY_COL[(i + 1) % 4]]); }
  for(i = 0; i < 5; i++){ var a = i / 5 * Math.PI * 2 + .6; L.push([76 + Math.cos(a) * 16, 342 + Math.sin(a) * 16, NY_COL[i % 4]]); }
  NY_L = L;
}
function nyDraw(){
  var i, t, x, y, T = NY_TREE, cx = T.x, by = T.y, top = by - T.h - 8;
  nyBuild();
  ctx.save();
  /* гирлянда из еловых веток на карнизе у окна */
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(128, 156); ctx.quadraticCurveTo(182, 194, 234, 156); ctx.strokeStyle = '#1a0f07'; ctx.lineWidth = 9; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(128, 156); ctx.quadraticCurveTo(182, 194, 234, 156); ctx.strokeStyle = '#2a6e3a'; ctx.lineWidth = 6.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(128, 155); ctx.quadraticCurveTo(182, 192, 234, 155); ctx.strokeStyle = 'rgba(140,230,150,.35)'; ctx.lineWidth = 1.6; ctx.stroke();
  for(i = 1; i < 14; i++){ t = i / 14; x = 128 * (1 - t) * (1 - t) + 2 * 182 * (1 - t) * t + 234 * t * t; y = 156 * (1 - t) * (1 - t) + 2 * 194 * (1 - t) * t + 156 * t * t; ctx.strokeStyle = '#1f5a30'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x + (i % 2 ? -4 : 4), y + 7); ctx.stroke(); }
  [.2, .5, .8].forEach(function(tt, n){ var px = 128 * (1 - tt) * (1 - tt) + 2 * 182 * (1 - tt) * tt + 234 * tt * tt, py = 156 * (1 - tt) * (1 - tt) + 2 * 194 * (1 - tt) * tt + 156 * tt * tt; nyBall(px, py + 6, 4, ['#d84a3a', '#e8c048', '#d84a3a'][n]); });
  /* венок на двери (глазок смотрит через серединку) */
  ctx.beginPath(); ctx.arc(76, 342, 15, 0, 7); ctx.strokeStyle = '#1a0f07'; ctx.lineWidth = 9; ctx.stroke();
  ctx.beginPath(); ctx.arc(76, 342, 15, 0, 7); ctx.strokeStyle = '#2a6e3a'; ctx.lineWidth = 6.5; ctx.stroke();
  for(i = 0; i < 12; i++){ var wa = i / 12 * Math.PI * 2; ctx.strokeStyle = i % 2 ? '#1f5a30' : '#3a8a4a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(76 + Math.cos(wa) * 12, 342 + Math.sin(wa) * 12); ctx.lineTo(76 + Math.cos(wa) * 19, 342 + Math.sin(wa) * 19); ctx.stroke(); }
  for(i = 0; i < 5; i++){ var ba = i * 1.3 + .3; ctx.fillStyle = '#d84a3a'; ctx.beginPath(); ctx.arc(76 + Math.cos(ba) * 15, 342 + Math.sin(ba) * 15, 2, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(76, 358); ctx.lineTo(66, 352); ctx.lineTo(66, 365); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(76, 358); ctx.lineTo(86, 352); ctx.lineTo(86, 365); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d83a30'; ctx.beginPath(); ctx.moveTo(76, 358); ctx.lineTo(68, 354); ctx.lineTo(68, 363); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(76, 358); ctx.lineTo(84, 354); ctx.lineTo(84, 363); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(76, 358, 4, 0, 7); ctx.fill(); ctx.fillStyle = '#f0c040'; ctx.beginPath(); ctx.arc(76, 358, 2.8, 0, 7); ctx.fill();
  /* снежинки за стеклом */
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  for(i = 0; i < 12; i++){ ctx.beginPath(); ctx.arc(170 + (i * 37) % 24, 182 + (i * 53) % 150, i % 3 ? 1.2 : 1.8, 0, 7); ctx.fill(); }
  /* носки на полке */
  [[283, '#d83a30', '#f4f0e0'], [304, '#2f8a4a', '#f4f0e0'], [325, '#d83a30', '#f4f0e0']].forEach(function(s){
    var sx = s[0], sy = 337;
    ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(sx - 7, sy - 1); ctx.lineTo(sx + 7, sy - 1); ctx.lineTo(sx + 7, sy + 16); ctx.lineTo(sx + 15, sy + 22); ctx.lineTo(sx + 15, sy + 29); ctx.lineTo(sx - 4, sy + 29); ctx.lineTo(sx - 7, sy + 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = s[1]; ctx.beginPath(); ctx.moveTo(sx - 5, sy + 3); ctx.lineTo(sx + 5, sy + 3); ctx.lineTo(sx + 5, sy + 16); ctx.lineTo(sx + 13, sy + 22); ctx.lineTo(sx + 13, sy + 27); ctx.lineTo(sx - 3, sy + 27); ctx.lineTo(sx - 5, sy + 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = s[2]; ctx.fillRect(sx - 7, sy, 14, 5); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(sx + 3, sy + 5, 2, 11);
  });
  /* ёлка */
  FS(cx, by + 2, 78, 10);
  R('#1a0f07', cx - 6, by - 14, 12, 16); R('#5a381e', cx - 4, by - 14, 8, 15);
  for(i = 0; i < 4; i++) nyTier(cx, top + i * 28, top + 34 + i * 28, 10 + i * 8, i);
  /* мишура и шары */
  ctx.lineWidth = 2; ctx.strokeStyle = '#f0c848';
  for(i = 0; i < 3; i++){ var ty = top + 52 + i * 28, hw = 10 + (i + 1) * 8 - 8; ctx.beginPath(); ctx.moveTo(cx - hw * .85, ty); ctx.quadraticCurveTo(cx, ty + 9, cx + hw * .85, ty - 2); ctx.stroke(); }
  [[-14, 52, '#d84a3a'], [12, 58, '#4a8ae0'], [-3, 74, '#e8c048'], [-22, 94, '#4a8ae0'], [18, 92, '#d84a3a'], [4, 110, '#e8c048'], [-12, 112, '#d84a3a'], [26, 112, '#e8c048']].forEach(function(b){ nyBall(cx + b[0], top + b[1], 3.6, b[2]); });
  nyStar(cx, top - 3, 9, 4, '#ffd84a');
  /* огоньки (ночью их оживляет nyTwinkle) */
  NY_L.forEach(function(p){ ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(p[0], p[1], 3, 0, 7); ctx.fill(); ctx.fillStyle = p[2]; ctx.beginPath(); ctx.arc(p[0], p[1], 2.1, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(p[0] - 1, p[1] - 1, 1, 1); });
  /* подарки */
  [[cx - 24, by - 11, 20, 13, '#c83a3a', '#f0d070'], [cx + 8, by - 8, 18, 10, '#3a6ab0', '#f4f0e0'], [cx - 2, by - 16, 12, 9, '#4a9a5a', '#f0d070']].forEach(function(g){
    R('#1a0f07', g[0] - 1, g[1] - 1, g[2] + 2, g[3] + 2); R(g[4], g[0], g[1], g[2], g[3]); R(g[5], g[0] + g[2] / 2 - 1, g[1], 2, g[3]); R(g[5], g[0], g[1] + g[3] / 2 - 1, g[2], 2); R('rgba(255,255,255,.25)', g[0], g[1], g[2], 2);
  });
  ctx.restore();
}
/* мерцание огоньков поверх комнаты: ox — левый край гостиной в мире */
function nyTwinkle(ox, t){
  if(!NY_L) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for(var i = 0; i < NY_L.length; i++){
    var p = NY_L[i], a = .22 + .78 * Math.max(0, Math.sin(t * 2.6 + i * 1.9));
    ctx.globalAlpha = a * .5; ctx.fillStyle = p[2]; ctx.beginPath(); ctx.arc(ox + p[0], p[1], 5.5, 0, 7); ctx.fill();
    ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(ox + p[0], p[1], 2.2, 0, 7); ctx.fill();
  }
  ctx.restore();
}
