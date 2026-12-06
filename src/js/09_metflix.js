/* ===== МЕТФЛИКС: фильм «ПАУК-КОТ» (идёт ~25 минут, прогресс сохраняется) ===== */
var MOVIE = [[5, 'title'], [14, 'bar'], [12, 'kittens'], [12, 'sneak'], [16, 'lab'], [12, 'powers'], [14, 'chase'], [24, 'fight'], [10, 'fish'], [9, 'dawn'], [6, 'end']], MOVIE_LEN = 134;
var MOVIE_SUB = {
  bar: ['Ночь. Бар Мурзика.', 'Радио: пропала рыба!', 'Её украл доктор Сом!', 'Котята голодают...'],
  kittens: ['Пустой рыбный рынок', 'Котята просят еды', 'Мурзик: «Я найду её!»', 'След ведёт в порт'],
  sneak: ['Склад доктора Сома', 'Вот она, вся рыба!', 'Тсс... тихо...', 'Мурзик лезет внутрь'],
  lab: ['Тайная лаборатория', 'Сом растит монстра', 'С потолка — паучок', 'ЗЗАП! Укус!', 'Лапы липнут к стене'],
  powers: ['Что со мной?!', 'Я лезу по стенам!', 'Паутина из лап!', 'Я — ПАУК-КОТ!'],
  chase: ['Сом бежит с рыбой!', 'Погоня по крышам!', 'Прыжок над улицей', 'Паутина цепляет Сома'],
  fight: ['Бой на мосту!', 'Щупальца Сома!', 'Мурзик ловко прыгает', 'Паутина — мимо!', 'Паутина — в цель!', 'Сом опутан. Победа!'],
  fish: ['Рыба вернулась!', 'Котята сыты', 'Спасибо, Паук-Кот!'],
  dawn: ['Город спасён', 'Мурзик снова бармен', 'Но Сом сбежал...']
};
function mvCat(cx, cy, s, ang, hero){
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang || 0); ctx.scale(s, s);
  var bc = hero ? '#c8202a' : '#e8964a', tw = Math.sin(game.time * 6) * 2;
  ctx.strokeStyle = bc; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(3, 6); ctx.quadraticCurveTo(9, 6 + tw, 8, -1 + tw); ctx.stroke();
  ctx.fillStyle = bc; ctx.beginPath(); ctx.ellipse(0, 3, 4, 5, 0, 0, 7); ctx.fill();
  ctx.fillRect(-3, 7.5, 2.2, 2.2); ctx.fillRect(.8, 7.5, 2.2, 2.2);
  if(hero){ ctx.fillStyle = '#2a4ac8'; ctx.fillRect(-4, 4.5, 8, 2.2); ctx.fillStyle = '#fff'; ctx.fillRect(-.5, 1, 1, 2.5); ctx.fillRect(-2, 2, 4, .7); }
  else{ ctx.fillStyle = '#f6e6c8'; ctx.beginPath(); ctx.ellipse(0, 4, 2.2, 3.2, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = bc; ctx.beginPath(); ctx.arc(0, -4, 4, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-4, -6); ctx.lineTo(-3, -11); ctx.lineTo(-.5, -7.5); ctx.fill();
  ctx.beginPath(); ctx.moveTo(4, -6); ctx.lineTo(3, -11); ctx.lineTo(.5, -7.5); ctx.fill();
  if(hero){ ctx.fillStyle = '#101018'; ctx.fillRect(-3.6, -5.8, 3.2, 2.6); ctx.fillRect(.4, -5.8, 3.2, 2.6); ctx.fillStyle = '#fff'; ctx.fillRect(-3, -5.2, 2, 1.6); ctx.fillRect(1, -5.2, 2, 1.6); }
  else{ ctx.fillStyle = '#222'; ctx.fillRect(-2.6, -5, 1.4, 1.8); ctx.fillRect(1.2, -5, 1.4, 1.8); ctx.fillStyle = '#f6e6c8'; ctx.fillRect(-1.5, -2.6, 3, 1.6); ctx.fillStyle = '#d86a7a'; ctx.fillRect(-.6, -3, 1.2, .8); }
  ctx.restore();
}
function mvKit(cx, cy, s, col, ph){
  var bob = Math.abs(Math.sin(game.time * 4 + ph)) * 1.5;
  ctx.save(); ctx.translate(cx, cy - bob); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 3, 3, 3.4, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, -2, 3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-3, -3.5); ctx.lineTo(-2.4, -6.8); ctx.lineTo(-.6, -4.6); ctx.fill(); ctx.beginPath(); ctx.moveTo(3, -3.5); ctx.lineTo(2.4, -6.8); ctx.lineTo(.6, -4.6); ctx.fill();
  ctx.fillStyle = '#111'; ctx.fillRect(-2, -2.6, 1.3, 1.6); ctx.fillRect(.8, -2.6, 1.3, 1.6);
  ctx.restore();
}
function mvSom(cx, cy, s, mad){
  var t = game.time; ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.strokeStyle = '#6a3a8a'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for(var i = 0; i < 4; i++){ ctx.beginPath(); ctx.moveTo(6, -2 + i * 2); ctx.quadraticCurveTo(12 + Math.sin(t * 5 + i) * 3, 1 + i * 3, 14 + Math.sin(t * 6 + i) * 3, -3 + i * 4 + Math.cos(t * 5 + i) * 2); ctx.stroke(); }
  ctx.fillStyle = '#6a3a8a'; ctx.beginPath(); ctx.ellipse(0, 0, 9, 11, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#9a6aba'; ctx.beginPath(); ctx.ellipse(0, 4, 6, 6, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#2a1a3a'; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(-3, 2); ctx.quadraticCurveTo(-11, 4, -12, 10 + Math.sin(t * 4) * 2); ctx.moveTo(3, 2); ctx.quadraticCurveTo(11, 4, 12, 10 + Math.cos(t * 4) * 2); ctx.stroke();
  ctx.fillStyle = '#ffe070'; ctx.beginPath(); ctx.arc(-3.5, -4, 2.6, 0, 7); ctx.arc(3.5, -4, 2.6, 0, 7); ctx.fill();
  ctx.fillStyle = '#111'; ctx.fillRect(-4, -5, 1.6, 2.6); ctx.fillRect(3, -5, 1.6, 2.6);
  ctx.strokeStyle = '#111'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-6, mad ? -8 : -7); ctx.lineTo(-1.5, -6.4); ctx.moveTo(6, mad ? -8 : -7); ctx.lineTo(1.5, -6.4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4, 2); ctx.quadraticCurveTo(0, mad ? 6 : 0, 4, 2); ctx.stroke();
  ctx.restore();
}
function mvFish(x, y, s, rot, col){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); ctx.fillStyle = col || '#6ab0e0';
  ctx.beginPath(); ctx.ellipse(0, 0, 4, 2, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(-6.5, -2.4); ctx.lineTo(-6.5, 2.4); ctx.fill();
  ctx.fillStyle = '#111'; ctx.fillRect(1.6, -.8, 1, 1); ctx.restore();
}
function mvSack(x, y, s){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#9a7a4a'; ctx.beginPath(); ctx.ellipse(0, 0, 6, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#7a5a30'; ctx.fillRect(-2, -6, 4, 2.5); ctx.fillStyle = '#6ab0e0'; ctx.beginPath(); ctx.moveTo(1, -6); ctx.lineTo(5, -10); ctx.lineTo(5, -4); ctx.fill(); ctx.restore();
}
function mvSpider(x, y, s){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#111'; ctx.lineWidth = .8;
  for(var i = -1; i <= 1; i += 2) for(var j = 0; j < 4; j++){ ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(i * (3 + j), -2 + j * 1.6 - 2); ctx.lineTo(i * (5 + j * 1.2), 2 + j * 1.8); ctx.stroke(); }
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, 7); ctx.fill(); ctx.fillStyle = '#e03030'; ctx.fillRect(-1, -1, .8, .8); ctx.fillRect(.4, -1, .8, .8); ctx.restore();
}
function mvBurst(x, y, r, col, rot){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.fillStyle = col; ctx.beginPath();
  for(var i = 0; i < 16; i++){ var rr = i % 2 ? r * .45 : r, aa = i * Math.PI / 8; ctx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function mvHeart(x, y, s, col){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-1.4, -1, 1.7, 0, 7); ctx.arc(1.4, -1, 1.7, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-3, -.3); ctx.lineTo(3, -.3); ctx.lineTo(0, 3.4); ctx.fill(); ctx.restore();
}
function mvWeb(x1, y1, x2, y2, pr){
  var ex = x1 + (x2 - x1) * pr, ey = y1 + (y2 - y1) * pr;
  ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(ex, ey); ctx.stroke();
}
function mvCity(x, y, w, h, off, c1, c2, col, win, base){
  var g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  var bw = 9, k0 = Math.floor(off / bw) - 1, k, hs, bh, bx, wy;
  for(k = k0; k < k0 + Math.ceil(w / bw) + 3; k++){
    hs = Math.abs(Math.sin(k * 12.9898) * 43758.5453) % 1; bh = h * (.22 + hs * .36); bx = x + k * bw - off;
    ctx.fillStyle = col; ctx.fillRect(bx, base - bh, bw - 1, bh + h);
    if(win){ ctx.fillStyle = 'rgba(255,220,130,.85)'; for(wy = base - bh + 3; wy < base - 2; wy += 5) if(((k * 7 + wy) | 0) % 3 === 0) ctx.fillRect(bx + 2, wy, 2, 2); }
  }
}
function drawMovie(x, y, w, h, cin, Tov){
  var T = (Tov != null ? Tov : (game.movieT || 0)) % MOVIE_LEN, acc = 0, sc = MOVIE[0], lt = T, i, j, t = game.time;
  for(i = 0; i < MOVIE.length; i++){ if(T < acc + MOVIE[i][0]){ sc = MOVIE[i]; lt = T - acc; break; } acc += MOVIE[i][0]; }
  var k = sc[1], dur = sc[0], p = Math.max(0, Math.min(1, lt / dur)), cx = x + w / 2, base = y + h * .8, g, a, pp, u, up;
  var X = function(f){ return x + w * f; }, Y = function(f){ return y + h * f; }, cl = function(v){ return Math.max(0, Math.min(1, v)); };
  if(k === 'title'){
    ctx.fillStyle = '#050508'; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = .6; for(i = 0; i < 5; i++){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + i * h / 4); ctx.moveTo(x + w, y); ctx.lineTo(x, y + i * h / 4); ctx.stroke(); }
    smt(cin ? 'ПЛЕКС ПРЕДСТАВЛЯЕТ' : 'МЕТФЛИКС ПРЕДСТАВЛЯЕТ', cx, y + h * .25, 3.6, '#c8c8d0');
    smt('ПАУК-КОТ', cx, y + h * .5, 9.5 * (1 + .04 * Math.sin(t * 3)), '#ff3040'); smt('ЧАСТЬ I', cx, y + h * .72, 5, '#ffe070');
  }else if(k === 'bar'){
    g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#2a1a10'); g.addColorStop(1, '#4a2e1a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#6a4a2a'; ctx.fillRect(x, Y(.32), w, 2); var bc = ['#e8c070', '#8ab868', '#c84a3a', '#9ad0e8', '#e8e0c8'];
    for(i = 0; i < 7; i++){ ctx.fillStyle = bc[i % 5]; ctx.fillRect(x + 3 + i * 6.5, Y(.32) - 8 - (i % 3) * 2, 3.5, 8 + (i % 3) * 2); }
    smt('BAR', X(.8), Y(.12), 6, Math.sin(t * 9) > -.6 ? '#ff5a9a' : '#6a2a4a');
    var cc = X(.52); mvCat(cc, Y(.6), 2.1, Math.sin(t * 2) * .05, false);
    var gx = cc + 9 + Math.sin(t * 5) * 2.5; ctx.strokeStyle = '#e8964a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cc + 6, Y(.62)); ctx.lineTo(gx, Y(.6)); ctx.stroke();
    ctx.fillStyle = 'rgba(200,230,240,.8)'; ctx.fillRect(gx - 2, Y(.52), 5, 7);
    ctx.fillStyle = '#7a4a24'; ctx.fillRect(x, Y(.7), w, h * .3); ctx.fillStyle = '#a8763e'; ctx.fillRect(x, Y(.7), w, 2.5);
    ctx.fillStyle = '#222'; ctx.fillRect(X(.05), Y(.55), 14, 9); ctx.fillStyle = '#6a6a74'; ctx.fillRect(X(.07), Y(.58), 6, 4); ctx.fillStyle = '#e0b060'; ctx.beginPath(); ctx.arc(X(.26), Y(.6), 1.5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#222'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(X(.12), Y(.55)); ctx.lineTo(X(.2), Y(.42)); ctx.stroke();
    for(i = 0; i < 3; i++){ ctx.strokeStyle = 'rgba(255,255,255,' + (.6 - ((t * 2 + i * .33) % 1) * .6) + ')'; ctx.lineWidth = .7; ctx.beginPath(); ctx.arc(X(.14), Y(.6), 3 + ((t * 2 + i * .33) % 1) * 9, -1.2, -.2); ctx.stroke(); }
    if(p > .22 && Math.sin(t * 8) > -.3) smt('СРОЧНО!', X(.3), Y(.4), 4.4, '#ff4040');
    if(p > .72){ smt('!', cc, Y(.18) - Math.abs(Math.sin(t * 6)) * 2, 10, '#ffe070'); }
  }else if(k === 'kittens'){
    mvCity(x, y, w, h, lt * 5, '#0a0a28', '#2a2a60', '#12122a', true, Y(.66));
    ctx.fillStyle = '#1c1c34'; ctx.fillRect(x, Y(.72), w, h * .3); ctx.fillStyle = '#2a2a48'; ctx.fillRect(x, Y(.72), w, 1.5);
    var sx = X(.46);
    ctx.fillStyle = '#2a1a0c'; ctx.fillRect(sx + 3, Y(.2), 16, 6); smt('РЫБА', sx + 11, Y(.2) + 3, 4.4, '#ffe070');
    for(i = 0; i < 4; i++){ ctx.fillStyle = i % 2 ? '#ffffff' : '#c8302a'; ctx.fillRect(sx + i * 5.5, Y(.34), 5.5, 6); }
    ctx.fillStyle = '#6a4326'; ctx.fillRect(sx + 1, Y(.52), 20, 14); ctx.fillStyle = '#8a5a2c'; ctx.fillRect(sx - 1, Y(.5), 24, 2.5);
    ctx.fillStyle = '#b8b8c0'; ctx.beginPath(); ctx.ellipse(sx + 11, Y(.5) - 1.5, 7, 2, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#ff4040'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(sx + 8, Y(.5) - 5); ctx.lineTo(sx + 14, Y(.5)); ctx.moveTo(sx + 14, Y(.5) - 5); ctx.lineTo(sx + 8, Y(.5)); ctx.stroke();
    var kc = ['#9aa0aa', '#f4ecd8', '#c89a6a']; for(i = 0; i < 3; i++) mvKit(X(.08 + i * .13), Y(.7), 1, kc[i], i * 1.7);
    ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.ellipse(X(.21), Y(.36), 7, 5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(X(.21), Y(.5), 1, 0, 7); ctx.arc(X(.21), Y(.46), 1.6, 0, 7); ctx.fill();
    mvFish(X(.21), Y(.36), .8, 0, '#6ab0e0'); ctx.strokeStyle = '#ff4040'; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(X(.21) - 4, Y(.36) - 3); ctx.lineTo(X(.21) + 4, Y(.36) + 3); ctx.moveTo(X(.21) + 4, Y(.36) - 3); ctx.lineTo(X(.21) - 4, Y(.36) + 3); ctx.stroke();
    var mx = p < .5 ? X(1.08) - (p / .5) * w * .4 : (p < .8 ? X(.68) : X(.68) + Math.pow((p - .8) / .2, 2) * w * .6), my = Y(.7) - (p < .5 || p > .8 ? Math.abs(Math.sin(lt * 7)) * 1.5 : 0);
    mvCat(mx, my, 1.15, 0, false); ctx.fillStyle = '#fff'; ctx.fillRect(mx - 9, my + 1, 3, 6); ctx.fillStyle = '#c8302a'; ctx.fillRect(mx - 9, my, 3, 1.4);
    if(p > .5 && p < .8) smt('!', mx, my - 15 - Math.abs(Math.sin(t * 8)) * 2, 8, '#ffe070');
  }else if(k === 'sneak'){
    g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#050818'); g.addColorStop(1, '#1c2c4c'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#f4ecc8'; ctx.beginPath(); ctx.arc(X(.82), Y(.12), 4.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#10203a'; ctx.fillRect(x, Y(.76), w, h * .3);
    for(i = 0; i < 6; i++){ ctx.fillStyle = 'rgba(244,236,200,.25)'; ctx.fillRect(X(.7) + Math.sin(t * 2 + i) * 4, Y(.8) + i * 2.4, 6 - i * .6, .8); }
    ctx.fillStyle = '#2a2430'; ctx.fillRect(X(.52), Y(.36), w * .5, h * .4); ctx.beginPath(); ctx.moveTo(X(.5), Y(.36)); ctx.lineTo(X(.77), Y(.22)); ctx.lineTo(X(1.04), Y(.36)); ctx.fill();
    smt('СКЛАД', X(.77), Y(.31), 4.4, '#8a7a9a');
    var dw = cl((p - .7) / .15); ctx.fillStyle = '#14101a'; ctx.fillRect(X(.68), Y(.5), 11, Y(.76) - Y(.5)); ctx.fillStyle = 'rgba(255,220,120,.9)'; ctx.fillRect(X(.68), Y(.5), 11 * dw, Y(.76) - Y(.5));
    var s3 = X(.2) + cl(p / .72) * w * .46, stp = Math.floor(p * 14) / 14, catx = X(.04) + stp * w * .6;
    if(p < .78){ mvSack(s3 - 12, Y(.72), .9); mvSom(s3, Y(.66), .75, 0); }
    if(p < .94) mvCat(catx, Y(.66), .9, .1, false);
    ctx.fillStyle = '#6a4a2a'; ctx.fillRect(X(.28), Y(.6), 10, Y(.76) - Y(.6)); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(X(.28), Y(.6) + 3.5, 10, .7); ctx.fillRect(X(.28), Y(.6) + 7, 10, .7);
    a = 1 + Math.sin(t * 1.3) * .45; ctx.fillStyle = 'rgba(255,255,200,.16)'; ctx.beginPath(); ctx.moveTo(X(.02), Y(.1)); ctx.lineTo(X(.02) + Math.cos(a - .13) * 90, Y(.1) + Math.sin(a - .13) * 90); ctx.lineTo(X(.02) + Math.cos(a + .13) * 90, Y(.1) + Math.sin(a + .13) * 90); ctx.fill();
    ctx.fillStyle = '#4a4a5a'; ctx.fillRect(X(0), Y(.06), 3, 18);
    if(p > .42 && p < .56) smt('!', catx, Y(.46), 7, '#ff4040');
  }else if(k === 'lab'){
    ctx.fillStyle = '#10281c'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#1c3c2c'; ctx.fillRect(x, Y(.78), w, h * .22);
    ctx.strokeStyle = '#2a5a44'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, Y(.12)); ctx.lineTo(x + w, Y(.12)); ctx.moveTo(x, Y(.2)); ctx.lineTo(x + w, Y(.2)); ctx.stroke();
    var tx = X(.62), ty = Y(.22), tw2 = w * .34, th = h * .56;
    ctx.fillStyle = 'rgba(110,255,160,.28)'; ctx.fillRect(tx, ty, tw2, th); ctx.strokeStyle = '#7ad0a0'; ctx.lineWidth = 1; ctx.strokeRect(tx, ty, tw2, th);
    var fy2 = ty + th * .5 + Math.sin(t * 1.5) * 3; ctx.fillStyle = '#1a4a2a'; ctx.beginPath(); ctx.ellipse(tx + tw2 / 2, fy2, tw2 * .36, th * .17, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(tx + tw2 * .8, fy2); ctx.lineTo(tx + tw2 * .98, fy2 - 5); ctx.lineTo(tx + tw2 * .98, fy2 + 5); ctx.fill();
    ctx.fillStyle = '#ff4040'; ctx.beginPath(); ctx.arc(tx + tw2 * .3, fy2 - 1, 1.4, 0, 7); ctx.fill();
    for(i = 0; i < 5; i++){ ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(tx + 3 + i * (tw2 - 6) / 4, ty + th - ((t * 8 + i * 11) % th), 1, 0, 7); ctx.fill(); }
    if(p < .34) mvSom(X(.34) - cl((p - .24) / .1) * w * .6, Y(.66), .85, 1);
    var hero = p > .58, cxh = X(.14), cyh = Y(.64), ang = 0;
    if(p > .5 && p < .62) cxh += Math.sin(t * 60) * 1.2;
    if(p > .8){ u = cl((p - .8) / .2); cxh = X(.13) + u * 2; cyh = Y(.64) - u * h * .5; }
    if(p > .25 && p < .52){ u = cl((p - .25) / .27); var spx = X(.15), spy = y + 2 + u * (Y(.5) - y - 2) + Math.sin(t * 6) * .8; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(spx, y); ctx.lineTo(spx, spy); ctx.stroke(); mvSpider(spx, spy, .9); }
    if(p > .6 && p < .82) for(i = 0; i < 3; i++){ ctx.strokeStyle = 'rgba(255,90,90,' + (.7 - .2 * i) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cxh, cyh, 6 + ((t * 14 + i * 5) % 14), 0, 7); ctx.stroke(); }
    mvCat(cxh, cyh, 1.2, ang, hero);
    ctx.fillStyle = '#6a4a2a'; ctx.fillRect(X(.04), Y(.66), 13, Y(.8) - Y(.66)); ctx.fillStyle = '#3a2a14'; ctx.fillRect(X(.04), Y(.7), 13, 1); ctx.fillRect(X(.04), Y(.75), 13, 1);
    if(p > .5 && p < .62){ ctx.fillStyle = 'rgba(255,255,255,' + (1 - (p - .5) / .12) + ')'; ctx.fillRect(x, y, w, h); smt('ЗЗАП!', cx, Y(.4), 9, '#e0302a'); }
  }else if(k === 'powers'){
    mvCity(x, y, w, h, lt * 3, '#0a0a28', '#2a2a60', '#12122a', true, Y(.92));
    ctx.fillStyle = '#4a2e34'; ctx.fillRect(x, Y(.5), w * .4, h * .5); ctx.fillStyle = '#2a1c22'; ctx.fillRect(x, Y(.5), w * .43, 3);
    for(j = 0; j < 8; j++){ ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x, Y(.55) + j * 6, w * .4, .6); for(i = 0; i < 5; i++) ctx.fillRect(x + i * 8 + (j % 2) * 4, Y(.55) + j * 6, .6, 6); }
    ctx.fillStyle = '#3a3a4a'; ctx.fillRect(X(.5), Y(.04), w * .5, 2); ctx.fillRect(X(.6) - 1, Y(.04), 2, 5);
    var ax = X(.6), ay = Y(.06), L = 18, hx, hy;
    if(p < .4){ pp = p / .4; hx = X(.4) + 2; hy = Y(.95) + (Y(.5) - 11 - Y(.95)) * pp + Math.sin(lt * 9) * .8; mvCat(hx, hy, 1.1, .15, true); ctx.fillStyle = '#fff'; for(i = 0; i < 3; i++) ctx.fillRect(X(.4) - 1, hy - 4 + i * 4 + Math.sin(lt * 9 + i), 1.3, 1.3); }
    else if(p < .62){ hx = X(.34); hy = Y(.5) - 11; mvCat(hx, hy, 1.1, 0, true); mvWeb(hx + 3, hy - 3, ax, ay, cl((p - .45) / .12)); }
    else{ pp = cl((p - .62) / .35); a = -.76 + 1.51 * (1 - Math.cos(pp * Math.PI)) / 2; hx = ax + Math.sin(a) * L; hy = ay + Math.cos(a) * L; mvWeb(ax, ay, hx, hy - 3, 1); mvCat(hx, hy, 1.1, -a * .7, true); }
    if(p > .86){ var ta = cl((p - .86) / .08); ctx.globalAlpha = ta; mvBurst(cx, Y(.3), 16, 'rgba(255,60,60,.5)', t * 2); smt('ПАУК-КОТ!', cx, Y(.3), 7.5, '#ffe070'); ctx.globalAlpha = 1; }
  }else if(k === 'chase'){
    var off = lt * 34;
    mvCity(x, y, w, h, off * .35, '#1a1038', '#6a2a50', '#14102a', true, Y(.66));
    mvCity(x, y, w, h, off * .7, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', '#0c0818', false, Y(.8));
    ctx.fillStyle = '#0c0818'; for(j = -1; j < 4; j++){ var rx = x + j * 26 - (off % 26); ctx.fillRect(rx, base, 19, h); ctx.fillRect(rx + 4, base - 5, 4, 5); }
    for(j = 0; j < 5; j++){ ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x + ((j * 23 - off * 2) % w + w) % w, Y(.18) + j * 7, 9, .6); }
    var jh = Math.abs(Math.sin(lt * 3.3)) * 7, js = Math.abs(Math.sin(lt * 3.3 + 1)) * 5, hx2 = X(.28), sxx = X(.7);
    if(p > .82) sxx -= cl((p - .82) / .18) * w * .26;
    var hcy = base - 10 - jh, scy = base - 9 - js;
    mvSack(sxx + 9, scy - 2, .8); mvSom(sxx, scy, .75, 1);
    if(p > .72) mvWeb(hx2 + 3, hcy - 2, sxx - 5, scy, cl((p - .72) / .1));
    mvCat(hx2, hcy, 1.05, .12, true);
    var fq = (lt * .5) % 1; if(fq < .5 && p < .8){ mvFish(sxx + 6 - fq * 30, scy - 2 - Math.sin(fq / .5 * Math.PI) * 6 + fq * 22, .7, fq * 6, '#6ab0e0'); }
    if(p > .86) mvBurst(sxx - 6, scy - 4, 6, 'rgba(255,230,90,.9)', t * 4);
  }else if(k === 'fight'){
    var fl = (lt % 8) < .14, rr = Math.min(2, Math.floor(p * 3)), rp = p * 3 - rr;
    ctx.fillStyle = fl ? '#d8d8ff' : '#2a0a14'; ctx.fillRect(x, y, w, h);
    if(!fl){ g = ctx.createLinearGradient(0, y, 0, base); g.addColorStop(0, '#2a0a14'); g.addColorStop(1, '#6a1a2a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, base - y); }
    ctx.strokeStyle = '#3a2a30'; ctx.lineWidth = .8; for(i = 0; i < 5; i++){ ctx.beginPath(); ctx.moveTo(x + i * 12, base); ctx.quadraticCurveTo(x + i * 12 + 6, y + h * .3, x + i * 12 + 12, base); ctx.stroke(); }
    var sh = (rr === 0 && rp > .5 && rp < .65) ? Math.sin(t * 70) * 1.2 : 0;
    ctx.save(); ctx.translate(sh, 0);
    ctx.fillStyle = '#1a1014'; ctx.fillRect(x - 3, base, w + 6, h); ctx.fillStyle = '#2a1c22'; ctx.fillRect(x - 3, base - 1, w + 6, 1.5);
    var smx = X(.27), hxx = X(.74), hyy = base - 10, smy = base - 14, mad = 1;
    if(rr === 0){
      u = cl(rp / .5); var tipx = smx + 8 + u * (hxx - 6 - smx - 8), tipy = base - 3 - (1 - u) * 14;
      if(rp > .7) u = 0;
      if(rp < .7){ ctx.strokeStyle = '#6a3a8a'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(smx + 8, smy - 4); ctx.quadraticCurveTo((smx + tipx) / 2, Y(.25), tipx, tipy); ctx.stroke(); }
      if(rp > .4 && rp < .72) hyy -= Math.sin((rp - .4) / .32 * Math.PI) * 14;
      if(rp > .5 && rp < .68){ mvBurst(tipx, base - 2, 7, 'rgba(255,220,90,.9)', t * 5); smt('БАМ!', cx, Y(.3), 8, '#ffd040'); }
    }else if(rr === 1){
      var wp = rp < .45 ? cl((rp - .12) / .2) : 0;
      if(rp > .3 && rp < .52) smy -= Math.sin((rp - .3) / .22 * Math.PI) * 12;
      if(rp < .5 && wp > 0){ mvWeb(hxx - 4, hyy - 2, X(.02), hyy + 2, wp); }
      if(rp > .38 && rp < .56) smt('МИМО!', cx, Y(.28), 6, '#ffffff');
      if(rp > .6){ u = cl((rp - .6) / .18); mvWeb(hxx - 4, hyy - 2, smx + 6, smy - 2, u); if(rp > .78){ mvBurst(smx + 8, smy - 2, 8, 'rgba(255,230,90,.95)', t * 4); smx -= Math.min(5, (rp - .78) * 25); } }
    }else{
      var n2 = Math.floor(rp * 9), fi = rp * Math.PI * 6;
      hxx = smx + Math.cos(fi) * 17; hyy = base - 10 - (Math.sin(fi) + 1) * 3;
      if(rp > .86){ hxx = X(.74); hyy = base - 10; mad = 0; }
      for(j = 0; j < Math.min(n2, 8); j++){ ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.ellipse(smx, smy, 10 + (j % 2) * 2, 14, j * .4, 0, 7); ctx.stroke(); }
      if(rp > .84){ ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(smx, smy, 11, 15, 0, 0, 7); ctx.fill(); mvBurst(smx, smy - 4, 10, 'rgba(255,230,90,.9)', t * 3); }
    }
    mvSom(smx, smy, 1.3, mad); mvCat(hxx, hyy, 1.1, rr === 2 ? Math.sin(fi) * .3 : -.1, true);
    if(rr === 2 && rp > .88) smt('ПОБЕДА!', cx, Y(.22), 7, '#ffe070');
    ctx.restore();
  }else if(k === 'fish'){
    g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ff9a6a'); g.addColorStop(1, '#ffe0a0'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    mvCity(x, y, w, h, lt * 1.5, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', '#6a3a4a', false, Y(.74));
    ctx.fillStyle = '#4a2a34'; ctx.fillRect(x, Y(.74), w, h);
    var fc = ['#6ab0e0', '#f08a6a', '#e8d070'], tgx = [.1, .2, .3, .42, .52, .62, .18, .36, .56];
    for(i = 0; i < 9; i++){
      var ft = lt - .6 - i * .3, fxx = X(tgx[i]), fyy = Y(.76) - (i % 3) * 1.6;
      if(ft > 0 && ft < 1.1){ u = ft / 1.1; mvFish(X(.85) + (fxx - X(.85)) * u, Y(.5) - Math.sin(u * Math.PI) * 12 + u * (fyy - Y(.5)), .9, u * 5, fc[i % 3]); }
      else if(ft >= 1.1) mvFish(fxx, fyy, .8, 0, fc[i % 3]);
    }
    var kx = [.12, .32, .54]; for(i = 0; i < 3; i++) mvKit(X(kx[i]), Y(.72) - (p > .2 ? Math.abs(Math.sin(t * 5 + i)) * 3 : 0), 1.1, ['#9aa0aa', '#f4ecd8', '#c89a6a'][i], i * 1.7);
    mvSack(X(.86), Y(.52) + 3, 1.4);
    mvCat(X(.86), Y(.66), 1.1, -.12, true);
    if(p > .35) for(i = 0; i < 4; i++){ u = ((t * .7 + i * .25) % 1); mvHeart(X(.14 + i * .15), Y(.5) - u * 12, .8, 'rgba(255,90,130,' + (1 - u) + ')'); }
  }else if(k === 'dawn'){
    up = Math.min(1, lt / 6);
    mvCity(x, y, w, h, lt * 1.5, '#ff8a4a', '#ffe0a0', '#3a2a3a', false, base);
    ctx.fillStyle = '#fff2a8'; ctx.beginPath(); ctx.arc(X(.3), Y(.64) - up * h * .32, 6, 0, 7); ctx.fill();
    ctx.fillStyle = '#2a1e2a'; ctx.fillRect(x, base, w, h); ctx.fillRect(X(.42) - 6, base - 5, 12, 7);
    ctx.fillStyle = '#1a1018'; ctx.fillRect(X(.84), Y(.3), 5, Y(.8) - Y(.3)); ctx.beginPath(); ctx.moveTo(X(.82), Y(.3)); ctx.lineTo(X(.865), Y(.22)); ctx.lineTo(X(.91), Y(.3)); ctx.fill();
    if(p > .5){ ctx.globalAlpha = cl((p - .5) / .15); mvSom(X(.866), Y(.2) - 2, .38, 1); ctx.globalAlpha = 1; if(Math.sin(t * 5) > 0){ ctx.fillStyle = '#ffe070'; ctx.fillRect(X(.866) - 2, Y(.2) - 4, 1.2, 1.2); ctx.fillRect(X(.866) + 1, Y(.2) - 4, 1.2, 1.2); } }
    mvCat(X(.42), base - 8, 1.1, p > .65 ? .15 : 0, true);
  }else{
    ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h);
    for(i = 0; i < 12; i++){ ctx.fillStyle = 'rgba(255,255,255,' + (.3 + .5 * Math.abs(Math.sin(t + i))) + ')'; ctx.fillRect(x + (i * 37) % w, y + (i * 23) % h, 1, 1); }
    smt('КОНЕЦ?', cx, y + h * .42, 9, '#ff3040'); smt('ПРОДОЛЖЕНИЕ СЛЕДУЕТ', cx, y + h * .62, 3.6, '#e8e8f0');
  }
  if(lt < .35 && k !== 'title'){ ctx.fillStyle = 'rgba(0,0,0,' + (1 - lt / .35) + ')'; ctx.fillRect(x, y, w, h); }
  var bb = Math.max(5, h * .12);
  ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, bb * .7); ctx.fillRect(x, y + h - bb - 2, w, bb + 2);
  if(!cin) smt('МЕТФЛИКС', x + 14, y + 2.5, 3.6, '#e50914');
  var subs = MOVIE_SUB[k];
  if(subs){
    var si = Math.min(subs.length - 1, Math.floor(p * subs.length)), sf = p * subs.length - si;
    if(sf < .9){ var st = subs[si], fz = 3.8; ctx.font = 'bold ' + fz + 'px "Courier New",monospace'; var mw = ctx.measureText(st).width; if(mw > w - 3) fz *= (w - 3) / mw; smt(st, cx, y + h - bb / 2 - 1, fz, '#fff'); }
  }
  ctx.fillStyle = '#e50914'; ctx.fillRect(x, y + h - 2, w * (T / MOVIE_LEN), 2);
}
function drawTVScreen(x, y, w, h){
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  var t = game.time, ch = HM.tv, i;
  if(HM.tvNoise > 0){
    ctx.fillStyle = '#9aa0a8'; ctx.fillRect(x, y, w, h);
    for(i = 0; i < 90; i++){ ctx.fillStyle = Math.random() < .5 ? '#222' : '#e8e8e8'; ctx.fillRect(x + Math.random() * w, y + Math.random() * h, 3, 2); }
  }else if(ch === 1){
    var g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#1c3a6a'); g.addColorStop(1, '#0e2040'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(120,180,255,.25)'; for(i = 0; i < 5; i++) ctx.fillRect(x + 4 + i * 11, y + 4, 6, 14);
    ctx.fillStyle = '#c8302a'; ctx.fillRect(x + w - 24, y + 4, 20, 8); smt('NEWS', x + w - 14, y + 8, 6, '#fff');
    ctx.fillStyle = '#2a2a3a'; ctx.fillRect(x + w * .12, y + h * .62, w * .34, h * .38);
    ctx.fillStyle = '#9aa0aa'; ctx.beginPath(); ctx.arc(x + w * .29, y + h * .42, 8, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + w * .29 - 8, y + h * .42 - 3); ctx.lineTo(x + w * .29 - 7, y + h * .42 - 12); ctx.lineTo(x + w * .29 - 2, y + h * .42 - 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + w * .29 + 8, y + h * .42 - 3); ctx.lineTo(x + w * .29 + 7, y + h * .42 - 12); ctx.lineTo(x + w * .29 + 2, y + h * .42 - 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(x + w * .29 - 4, y + h * .42 - 2, 2, 2); ctx.fillRect(x + w * .29 + 2, y + h * .42 - 2, 2, 2);
    ctx.fillStyle = '#6a4326'; ctx.fillRect(x + 2, y + h * .8, w * .6, 4);
    ctx.fillStyle = '#c0302a'; ctx.fillRect(x, y + h - 9, w, 9);
    smt('МУРЛЫКИНО: РЕКОРДНЫЙ УРОЖАЙ ВАЛЕРЬЯНКИ  •  В БАРЕ MILK&PAWS НОВЫЕ ПОЛКИ  •  ', x - ((t * 18) % 260) + 260, y + h - 4.5, 6.5, '#fff', 'left');
  }else if(ch === 6){
    var tg = ctx.createLinearGradient(0, y, 0, y + h); tg.addColorStop(0, '#2a1450'); tg.addColorStop(.6, '#d0408a'); tg.addColorStop(1, '#14102a'); ctx.fillStyle = tg; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#ffd060'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * .55, 9, 0, 7); ctx.fill();
    smt('GTA 6', x + w / 2, y + h * .25, 12, '#fff'); if(Math.sin(t * 4) > 0) smt('PRESS START', x + w / 2, y + h * .85, 6, '#ffe070');
  }else if(ch === 5){
    drawMovie(x, y, w, h);
  }else if(ch === 2){
    ctx.fillStyle = '#2a1442'; ctx.fillRect(x, y, w, h);
    for(i = 0; i < 3; i++){ var ax = x + w * (.2 + i * .3), sw2 = Math.sin(t * 1.6 + i * 2) * 14; ctx.fillStyle = ['rgba(255,120,200,.28)', 'rgba(120,200,255,.28)', 'rgba(255,230,120,.28)'][i]; ctx.beginPath(); ctx.moveTo(ax, y); ctx.lineTo(ax + sw2 - 10, y + h); ctx.lineTo(ax + sw2 + 10, y + h); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#5a2a6a'; ctx.fillRect(x, y + h * .78, w, h * .22);
    var jb = Math.abs(Math.sin(t * 5)) * 8; ctx.fillStyle = '#ffb060'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * .5 - jb, 6, 0, 7); ctx.fill(); ctx.fillRect(x + w / 2 - 5, y + h * .5 + 4 - jb, 10, 10); ctx.fillRect(x + w / 2 - 8, y + h * .5 + 6 - jb + Math.sin(t * 10) * 3, 4, 8); ctx.fillRect(x + w / 2 + 5, y + h * .5 + 6 - jb - Math.sin(t * 10) * 3, 4, 8);
    for(i = 0; i < 14; i++){ ctx.fillStyle = ['#ff6a9a', '#6ad0ff', '#ffe060', '#8aff9a'][i % 4]; ctx.fillRect(x + ((i * 37) % w), y + ((t * 30 + i * 13) % h), 2, 2); }
    smt('ШОУ ХВОСТАТЫХ', x + w / 2, y + 6, 6.5, '#ffe8a0');
  }else if(ch === 3){
    var ad = Math.floor(t / 3) % 3, fl = (t % 3) < .15;
    if(ad === 0){ ctx.fillStyle = '#f4f0e0'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#fff'; ctx.fillRect(x + w / 2 - 8, y + 8, 16, 22); ctx.fillStyle = '#c8302a'; ctx.beginPath(); ctx.moveTo(x + w / 2 - 8, y + 8); ctx.lineTo(x + w / 2, y + 2); ctx.lineTo(x + w / 2 + 8, y + 8); ctx.fill(); ctx.fillStyle = '#4a8aa8'; ctx.fillRect(x + w / 2 - 6, y + 14, 12, 8); smt('MILK & PAWS', x + w / 2, y + h - 12, 7, '#c8302a'); smt('молоко как дома', x + w / 2, y + h - 5, 6, '#6a4326'); }
    else if(ad === 1){ ctx.fillStyle = '#2a6a9a'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#ffb060'; ctx.beginPath(); ctx.ellipse(x + w / 2 + Math.sin(t * 3) * 4, y + h * .42, 14, 7, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + w / 2 - 12 + Math.sin(t * 3) * 4, y + h * .42); ctx.lineTo(x + w / 2 - 22 + Math.sin(t * 3) * 4, y + h * .42 - 6); ctx.lineTo(x + w / 2 - 22 + Math.sin(t * 3) * 4, y + h * .42 + 6); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(x + w / 2 + 6 + Math.sin(t * 3) * 4, y + h * .42 - 2, 2, 2); smt('РЫБКА-ТАЙМ', x + w / 2, y + h - 11, 7.5, '#fff0a0'); smt('всегда свежая!', x + w / 2, y + h - 4, 6, '#fff'); }
    else{ ctx.fillStyle = '#f4d040'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#c8302a'; ctx.fillRect(x + 12, y + 18, 38, 10); ctx.fillRect(x + 20, y + 11, 22, 8); ctx.fillStyle = '#9ad0e8'; ctx.fillRect(x + 23, y + 13, 7, 5); ctx.fillRect(x + 32, y + 13, 7, 5); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(x + 20, y + 29, 4, 0, 7); ctx.arc(x + 42, y + 29, 4, 0, 7); ctx.fill(); smt('МУРЛЫКА-МОБИЛЬ', x + w / 2, y + h - 11, 6.5, '#2a1a0c'); smt('мчим с ветерком', x + w / 2, y + h - 4, 6, '#6a3a1a'); }
    smt('РЕКЛАМА', x + 18, y + 5, 5.5, 'rgba(0,0,0,.55)'); if(fl){ ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(x, y, w, h); }
  }else if(ch === 4){
    var wg = ctx.createLinearGradient(0, y, 0, y + h); wg.addColorStop(0, '#5aa8e8'); wg.addColorStop(1, '#bfe4f8'); ctx.fillStyle = wg; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#fff0a0'; ctx.beginPath(); ctx.arc(x + 14, y + 14, 6, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff0a0'; ctx.lineWidth = 1.5;
    for(i = 0; i < 8; i++){ var ra = i * Math.PI / 4 + t; ctx.beginPath(); ctx.moveTo(x + 14 + Math.cos(ra) * 8, y + 14 + Math.sin(ra) * 8); ctx.lineTo(x + 14 + Math.cos(ra) * 12, y + 14 + Math.sin(ra) * 12); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,.95)'; var cx2 = x + 30 + Math.sin(t * .8) * 6; ctx.beginPath(); ctx.arc(cx2, y + 12, 6, 0, 7); ctx.arc(cx2 + 7, y + 13, 5, 0, 7); ctx.arc(cx2 - 6, y + 14, 4.5, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(20,50,90,.55)'; ctx.fillRect(x, y + h - 20, w, 20);
    var tt = ['+3°', '+1°', '-2°'], dd = ['ПТ', 'СБ', 'ВС'];
    for(i = 0; i < 3; i++){ smt(dd[i], x + 11 + i * 20, y + h - 15, 6, '#cfe8ff'); smt(tt[i], x + 11 + i * 20, y + h - 7, 7, '#fff'); }
    smt('ПОГОДА', x + w - 16, y + 5, 6, '#12325a');
  }else{ ctx.fillStyle = '#0a0a0c'; ctx.fillRect(x, y, w, h); }
  if(ch){ ctx.fillStyle = 'rgba(255,255,255,.07)'; for(i = 0; i < h; i += 3) ctx.fillRect(x, y + i, w, 1); var sh = ctx.createLinearGradient(x, y, x + w, y + h); sh.addColorStop(0, 'rgba(255,255,255,.18)'); sh.addColorStop(.35, 'rgba(255,255,255,0)'); ctx.fillStyle = sh; ctx.fillRect(x, y, w, h); }
  ctx.restore();
}

function SHLF(x, y, w){ R('rgba(0,0,0,.3)', x + 2, y + 6, w, 5); R('#1a0f07', x - 1, y - 1, w + 2, 8); R('#a8763e', x, y, w, 5); R('rgba(255,235,190,.35)', x, y, w, 1); R('#1a0f07', x + 6, y + 6, 3, 9); R('#1a0f07', x + w - 9, y + 6, 3, 9); }
function DEC0(){
  ctx.save(); ctx.translate(34, 140); SHLF(176, 138, 58); OB(180, 118, 22, 20, '#f2ead8', 3); R('#4a8aa8', 180, 126, 22, 3); R('#4a8aa8', 180, 132, 22, 3); OB(208, 112, 8, 26, '#8ab8c8', 3); R('#1a0f07', 209, 108, 6, 4); OB(218, 120, 8, 18, '#e8b0b8', 3); OB(228, 126, 8, 12, '#f0e6d0', 2); R('#ffd060', 231, 121, 2, 5); GL(232, 122, 14, .35); ctx.restore();
  R('#1a0f07', 316, 118, 34, 5); R('#e0b060', 317, 119, 32, 3); ctx.fillStyle = '#1a0f07'; rr(318, 124, 28, 104, 9); ctx.fill(); ctx.fillStyle = lgr(318, 0, 346, 0, [0, '#e8d0b8', .5, '#d8bca0', 1, '#a88c70']); rr(320, 126, 24, 100, 8); ctx.fill(); R('#8a6a50', 320, 168, 24, 5); R('rgba(255,255,255,.3)', 323, 130, 2, 90); R('#b8a088', 336, 130, 8, 94);
  FS(144, FY + 4, 64, 10);
  OB(126, 450, 36, 50, '#f4f0e4', 5); R('rgba(0,0,0,.12)', 126, 492, 36, 8); R('#e8e0d0', 123, 445, 42, 8); R('#1a0f07', 123, 445, 42, 1); R('#d0d6dc', 160, 452, 8, 4); R('rgba(255,255,255,.5)', 129, 456, 3, 30);
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(119, 508); ctx.quadraticCurveTo(117, 542, 133, 548); ctx.lineTo(155, 548); ctx.quadraticCurveTo(171, 542, 169, 508); ctx.fill();
  ctx.fillStyle = '#f6f2e8'; ctx.beginPath(); ctx.moveTo(121, 508); ctx.quadraticCurveTo(119, 540, 134, 546); ctx.lineTo(154, 546); ctx.quadraticCurveTo(167, 540, 167, 508); ctx.fill(); R('rgba(0,0,0,.14)', 121, 536, 46, 10);
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(144, 507, 27, 9, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f6f2e8'; ctx.beginPath(); ctx.ellipse(144, 507, 25, 7.5, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b8d0d8'; ctx.beginPath(); ctx.ellipse(144, 508, 16, 4, 0, 0, 7); ctx.fill(); R('rgba(255,255,255,.5)', 127, 505, 8, 1);
  RUG(58, 596, 76, 16, '#2a4a52', '#6a9aa0', '#e8dcb8');
}
function DEC1(){
  FRM(276, 126, 30, 38, function(x, y, w, h){ ctx.fillStyle = lgr(0, y, 0, y + h, [0, '#e8c890', 1, '#c8683a']); ctx.fillRect(x, y, w, h); ctx.fillStyle = '#2a1a3a'; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + 12, y + 14); ctx.lineTo(x + w, y + h); ctx.fill(); });
  FRM(312, 148, 28, 34, function(x, y, w, h){ ctx.fillStyle = '#9ac8d8'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#ffb060'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * .6, 7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + w / 2 - 6, y + h * .5); ctx.lineTo(x + w / 2 - 5, y + h * .3); ctx.lineTo(x + w / 2 - 1, y + h * .42); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + w / 2 + 6, y + h * .5); ctx.lineTo(x + w / 2 + 5, y + h * .3); ctx.lineTo(x + w / 2 + 1, y + h * .42); ctx.fill(); });
  SHLF(272, 238, 72); OB(280, 214, 10, 24, '#e8dcc0', 2); R('#ffd060', 284, 208, 2, 6); GL(285, 210, 14, .3); BKS(296, 238, 3, 5); 
  R('#1a0f07', 281, 36, 1, 52);  R('#c8985a', 270, 92, 22, 2);
}
function DEC2(){
  SHLF(256, 262, 92); BKS(260, 262, 8, 1); PLT(334, 262, .65, '#8a4a2c', '#4a8a44'); SHLF(256, 330, 92); OB(262, 306, 24, 24, '#8a5a2c', 3); R('#e0b060', 270, 316, 8, 3); OB(292, 312, 18, 18, '#e8dcc0', 2); R('#c84a3a', 292, 312, 18, 4); OB(316, 304, 24, 26, '#c8782c', 3); ctx.strokeStyle = 'rgba(255,230,180,.35)'; for(var i = 322; i < 338; i += 5){ ctx.beginPath(); ctx.moveTo(i, 306); ctx.lineTo(i, 328); ctx.stroke(); }
  ctx.strokeStyle = '#1a110a'; ctx.lineWidth = 1; ctx.beginPath(); for(var x = 14; x <= 346; x += 6){ var gy = 44 + Math.sin((x - 14) / 332 * Math.PI * 3) * 4; if(x === 14) ctx.moveTo(x, gy); else ctx.lineTo(x, gy); } ctx.stroke();
  for(i = 0; i < 12; i++){ var gx = 24 + i * 28, gy2 = 44 + Math.sin((gx - 14) / 332 * Math.PI * 3) * 4; GL(gx, gy2 + 3, 9, .3); R(['#ffcf75', '#ff9e5e', '#ffe6a3'][i % 3], gx - 1.5, gy2 + 1, 3, 4); }
}
function DEC3(){
  OB(8, 100, 78, 112, '#6d4930', 4); R('#1a0f07', 6, 94, 82, 8); R('#a8763e', 7, 95, 80, 5); PNL(12, 108, 33, 96, '#8a5a2c'); PNL(49, 108, 33, 96, '#8a5a2c'); KN(41, 190); KN(53, 190); OB(12, 74, 30, 20, '#a8763e', 3); OB(48, 70, 22, 24, '#c8c0a8', 4); 
  R('#1a0f07', 176, 270, 90, 3); for(var i = 0; i < 4; i++){ R('#8a8478', 190 + i * 22, 273, 1, 8); ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(190 + i * 22, 288, 8, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = ['#c87838', '#9aa8b4', '#8c382c', '#e8dcc0'][i]; ctx.beginPath(); ctx.ellipse(190 + i * 22, 288, 6.5, 5.5, 0, 0, 7); ctx.fill(); R('rgba(255,255,255,.35)', 186 + i * 22, 285, 3, 1); }
  RUG(124, 598, 100, 20, '#6a2622', '#a8503a', '#e8c078');
}

