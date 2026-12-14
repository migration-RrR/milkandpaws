/* ===== Рыбалка: звуки, озеро, посадка Шефа прямо на дороге ===== */
function fishNoise(dur, freq, vol){
  if(!ac || game.snd.muted || game.snd.sfx <= .01) return;
  var b = ac.createBuffer(1, Math.ceil(ac.sampleRate*dur), ac.sampleRate), a = b.getChannelData(0), i;
  for(i = 0; i < a.length; i++) a[i] = (Math.random()*2-1) * Math.sin(Math.PI*i/a.length);
  var n = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
  n.buffer = b; fl.type = 'bandpass'; fl.frequency.value = freq; g.gain.value = vol*3*game.snd.sfx;
  n.connect(fl); fl.connect(g); g.connect(outBus || ac.destination); n.start();
}
function fishOval(x, y, rx, ry, c){ ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); }
function fishPoly(c, p){ ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(p[0], p[1]); for(var i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i+1]); ctx.fill(); }
function fishPine(x, y, s){ fishBox('#5a3a28', x-3*s, y-8*s, 6*s, 12*s); for(var j = 0; j < 3; j++){ var w = (24-j*5)*s, b = y-(6+j*15)*s; fishPoly(j%2 ? '#2c5a4c' : '#244e44', [x-w,b, x,b-25*s, x+w,b]); fishPoly('#eef6ff', [x-w*.45,b-14*s, x,b-25*s, x+w*.45,b-14*s, x,b-11*s]); } }
function fishLake(s, f, me){
  var i, t = game.time, eve = Math.max(0, Math.min(1, (game.clock/60 - 15)/5));
  var g = ctx.createLinearGradient(0,0,0,260); g.addColorStop(0, mixCol('#4a7ec0','#2a2a5a',eve)); g.addColorStop(1, mixCol('#ffe2c0','#f08a60',eve)); ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  fishOval(285, 165, 46, 46, 'rgba(255,230,170,.25)'); fishOval(285, 165, 22, 22, '#fff0c0');
  fishPoly('#8aa4c8', [0,250, 70,165, 140,235, 225,150, 360,245, 360,270, 0,270]);
  fishPoly('#eef4ff', [45,194, 70,165, 98,193, 72,186]); fishPoly('#eef4ff', [195,180, 225,150, 262,176, 228,170]);
  fishBox('#dce8f6', 0, 245, W, H-245);
  for(i = 0; i < 16; i++) fishPine(i*25 - 5, 262 + (i*7)%19, .55 + (i%3)*.12);
  fishPine(14, 340, 1.25); fishPine(348, 332, 1.4);
  fishOval(180, 436, 192, 122, '#f8fbff'); g = ctx.createLinearGradient(0,320,0,550); g.addColorStop(0,'#c4e0f2'); g.addColorStop(1,'#80acd0'); fishOval(180, 440, 180, 112, g);
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1; ctx.beginPath(); [[30,420,80,405,105,375],[240,520,270,490,330,480],[150,540,170,505,160,480]].forEach(function(c){ ctx.moveTo(c[0],c[1]); ctx.lineTo(c[2],c[3]); ctx.lineTo(c[4],c[5]); }); ctx.stroke();
  var walk = s.mode === 'walk', p = walk ? Math.min(1, s.t/6) : 1;
  if(f.car){ fishBox('#c8403a', 4, 556, 100, 30); fishBox('#c8403a', 22, 532, 58, 26); fishBox('#bfe0f0', 30, 537, 42, 18); fishOval(24,588,11,11,'#222'); fishOval(84,588,11,11,'#222'); }
  else{ fishBox('#5a4030', 30, 525, 5, 62); fishBox('#3a6a9a', 10, 505, 46, 24); TX('🚌', 33, 523, 16, '#fff', 'center'); }
  for(i = 0; i < 14*p; i++){ fishOval(98 - i*3 + (i%2)*9, 560 - i*9, 3, 2, 'rgba(80,100,140,.4)'); fishOval(120 + i*13, 565 - i*9 + (i%2)*6, 3, 2, 'rgba(80,100,140,.4)'); }
  [[110,f.holes>0],[255,f.holes>1]].forEach(function(h){ if(!h[1]) return; fishOval(h[0],440,28,11,'#fff'); fishOval(h[0],440,19,7,'#1c3a5a'); var r = (t*9 + h[0]) % 15; ctx.strokeStyle = 'rgba(200,230,255,'+(1-r/15)+')'; ctx.beginPath(); ctx.ellipse(h[0],440,r+3,r/3+1,0,0,7); ctx.stroke(); });
  fishOval(182,382,30,6,'rgba(0,0,0,.18)'); fishBox('#8a5a30', 158, 356, 48, 26); fishBox('#c89050', 155, 348, 54, 10); fishBox('#e8c060', 178, 356, 8, 8);
  ctx.strokeStyle = '#6a4424'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(214,380); ctx.lineTo(232,318); ctx.moveTo(220,380); ctx.lineTo(244,324); ctx.stroke();
  fishBox('#7a8a9a', 130, 362, 20, 20); if(f.me + f.ch) TX('🐟', 140, 364, 14, '#fff', 'center');
  var startled = s.mode === 'fail';
  fishCat(me, walk ? 75 - 13*p : 62, walk ? 575 - 150*p : 425 - (startled ? Math.sin(Math.min(1,s.t*2)*3.14)*14 : 0), 1.6, walk ? {} : s.mode === 'drill' ? {arm:-1 + Math.sin(s.t*20)*.3} : {sit:!startled, arm: startled ? -2.6 : null}, walk);
  fishCat(CHEF_CAT, walk ? 165 + 143*p : 308, walk ? 560 - 135*p : 425, 1.6, {sit: !walk && !(s.sayT > 0), arm: s.sayT > 0 && !walk ? -2.3 : null}, walk);
  if(!walk && f.holes >= 2){ ctx.strokeStyle = '#5a3a20'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(72,405); ctx.lineTo(110, startled ? 370 : 390 + (s.mode==='bite' ? 8+Math.sin(t*30)*4 : 0)); if(!startled) ctx.lineTo(110,440); ctx.moveTo(298,405); ctx.lineTo(255,390); ctx.lineTo(255,440); ctx.stroke(); }
  if(startled){ for(i = 0; i < 8; i++) fishOval(110 + Math.cos(i*.8)*s.t*34, 440 - Math.abs(Math.sin(i*.8))*Math.sin(Math.min(3.14,s.t*3))*40, 3, 3, '#e8f6ff'); fishOval(110 + s.t*30, 456, 12, 4, 'rgba(20,50,80,'+(1-s.t/1.4)+')'); TX('!', 62, 340, 28, '#d8402a', 'center'); }
  if(s.fx > 0) TX('🐟', 110, 440 - Math.sin((1.4-s.fx)*2.2)*90, 34, '#fff', 'center');
  for(i = 0; i < 45; i++) fishOval((i*83 + Math.sin(t+i)*14) % W, (i*137 + t*(18 + i%4*7)) % H, 1.6, 1.6, 'rgba(255,255,255,.8)');
  if(s.sayT > 0 && !walk){ fishBox('#fff8ea', 170, 300, 180, 24); TX(s.say, 260, 316, 12, '#3a2414', 'center'); }
  if(f.holes >= 2){ fishBox('rgba(10,20,40,.7)', 20, 90, 320, 24); TX('Ты: ' + f.me + '   Шеф: ' + f.ch, 180, 107, 14, '#fff', 'center'); }
  if(s.mode === 'bite') fishGame(s);
}
/* Шеф стоит у дома, игрок подъезжает, Шеф сам подходит и садится */
var _muF = manUpdate;
manUpdate = function(d, dt){
  var m = d.man;
  if(d.mode === 'chefup' && m.phase === 'park'){
    game.time += dt; d.bt = (d.bt || 0) + dt; m.v = 0;
    if(d.bt > 3 && !d.asked){ d.asked = true; fishNoise(.15, 300, .5); fishTalk('Шеф сел на пассажирское место.', [['🚗 Ехать к озеру', function(){ DRV = null; DRVHOLD = false; game.clock = Math.min(game.clock + 20, 1499); fishLeave('lake'); }]]); }
    return;
  }
  _muF(d, dt);
};
var _pcF2 = povCockpit;
povCockpit = function(d){
  if(d.mode !== 'chefup') return _pcF2.apply(this, arguments);
  var m = d.man, z = Math.max(5, (m ? m.L - m.s : 99) + 7), bt = d.bt || 0, p = Math.min(1, Math.max(0, bt - .4)/2.4);
  var a = pPt(-6, 0, z), k = 1.3*PV.F/z/60, x = a[0], y = Math.min(a[1], H - 250);
  if(!bt && z < 90) fishCat(CHEF_CAT, x, y, k, {arm: z < 25 ? -2.4 + Math.sin(game.time*8)*.3 : null});
  _pcF2.apply(this, arguments);
  if(bt && p < 1) fishCat(CHEF_CAT, x + (W - 50 - x)*p, y + (H - 100 - y)*p, k + (1.7 - k)*p, {}, true);
  else if(p >= 1) fishCat(CHEF_CAT, W - 48, H - 92, 1.7, {sit:true});
};

/* ---- мини-игра: имя, звёзды, ширина зоны, скорость, дрейф зоны, цвет, шанс ---- */
var FISH_KINDS = [['Плотва',1,.21,.95,0,'#b8c8d8',35],['Окунь',2,.19,1.1,.04,'#7ab060',27],['Карась',3,.17,1.2,.09,'#e0a850',20],['Щука',4,.145,1.4,.14,'#5a9a80',13],['Золотая рыбка',5,.12,1.6,.19,'#ffd030',5]];
function fishBite(){
  var s = FISHV, r = Math.random()*100, i = 0;
  while(r >= FISH_KINDS[i][6]) r -= FISH_KINDS[i++][6];
  s.mode = 'bite'; s.k = FISH_KINDS[i]; s.hits = 0; s.left = 9; s.zt = 0; s.flash = 0; s.word = ''; fishZone(s); s.x = 0; s.v = 1;
  $('evt').style.display = 'none'; tone(880,.12,'square',.05); fishNoise(.3, 900, .2);
  fishTalk('<b>Клюёт!</b> Нужно 3 попадания, пока не вышло время. Один промах, и рыба уйдёт.', [['🎣 ПОДСЕЧЬ!', fishHit]]);
  var bt = $('exui').querySelector('[data-f]'); bt.onclick = null; bt.onpointerdown = function(e){ e.preventDefault(); fishHit(); };
}
function fishZone(s){ var c; do{ c = .2 + Math.random()*.6; }while(s.c && Math.abs(c - s.c) < .18); s.c = c; s.w = s.k[2]*(1 - .14*s.hits); s.zc = c; }
function fishTick(s, dt){
  s.zt += dt; s.left -= dt; s.flash -= dt;
  s.x += s.v*dt*s.k[3]*(1 + .2*s.hits)*(1 + .25*Math.sin(s.zt*5)*(s.k[1] > 2));
  if(s.x > 1){ s.x = 1; s.v = -1; } if(s.x < 0){ s.x = 0; s.v = 1; }
  s.zc = Math.max(s.w/2, Math.min(1 - s.w/2, s.c + Math.sin(s.zt*2.3)*s.k[4]));
  if(s.left <= 0) fishFail();
}
function fishFail(){ var s = FISHV; s.mode = 'fail'; s.t = 0; exPanel(''); tone(140,.3,'sine',.07); fishNoise(.5, 900, .25); }
function fishHit(){
  var s = FISHV; if(!s || s.mode !== 'bite') return;
  var off = Math.abs(s.x - s.zc); if(off > s.w/2) return fishFail();
  s.word = off < s.w*.17 ? 'ИДЕАЛЬНО!' : 'ЕСТЬ!'; s.flash = .5;
  tone(520 + s.hits*160 + (off < s.w*.17 ? 200 : 0), .15, 'triangle', .07); fishNoise(.15, 2200, .15);
  if(++s.hits < 3) return fishZone(s);
  var f = fishS(); f.me++; game.clock = Math.min(game.clock + 15, 1499); s.fx = 1.4; topBar(); save();
  showEvent('🐟 Поймана рыба: ' + s.k[0] + '!'); fishNoise(.6, 1500, .25); fishIdle('Есть! ' + s.k[0] + '! Твой улов: ' + f.me + ', у Шефа: ' + f.ch);
}
function fishGame(s){
  var i, t = game.time, X = 40, BW = 280, Y = 192;
  ctx.fillStyle = 'rgba(30,18,10,.95)'; rr(18, 124, 324, 160, 14); ctx.fill(); ctx.strokeStyle = '#d8a85a'; ctx.lineWidth = 3; ctx.stroke();
  TX(s.k[0], X, 149, 17, s.k[5], 'left'); TX('★★★★★'.slice(0, s.k[1]) + '☆☆☆☆☆'.slice(0, 5 - s.k[1]), X + BW, 149, 14, '#ffd060', 'right');
  var g = ctx.createLinearGradient(0, Y-28, 0, Y+28); g.addColorStop(0,'#5ab0d8'); g.addColorStop(1,'#123a60'); ctx.fillStyle = g; rr(X, Y-28, BW, 56, 10); ctx.fill();
  for(i = 0; i < 9; i++) fishOval(X + 12 + i*32, Y + 24 - (t*(14 + i%3*9) + i*17) % 48, 2, 2, 'rgba(255,255,255,.45)');
  var zx = X + (s.zc - s.w/2)*BW, zw = s.w*BW;
  ctx.fillStyle = 'rgba(90,230,110,' + (.55 + .15*Math.sin(t*8)) + ')'; ctx.fillRect(zx, Y-28, zw, 56);
  fishBox('#ffe060', zx + zw*.33, Y-28, zw*.34, 56);
  var fx = X + s.x*BW; ctx.save(); ctx.translate(fx, Y+4); ctx.scale(s.v, 1);
  fishPoly(s.k[5], [-12,0, -28,-11, -23,0, -28,11]); fishOval(0, 0, 17, 10, s.k[5]); fishOval(9, -3, 3, 3, '#fff'); fishOval(10, -3, 1.6, 1.6, '#111'); ctx.restore();
  fishBox('#fff', fx - 1.5, Y - 34, 3, 30); fishOval(fx, Y - 35, 6, 6, '#e8403a');
  for(i = 0; i < 3; i++){ fishOval(150 + i*30, 240, 10, 10, i < s.hits ? '#6ce070' : '#5a4430'); if(i < s.hits) TX('✓', 150 + i*30, 245, 13, '#103018', 'center'); }
  var k = Math.max(0, s.left/9); fishBox('#3a2a1a', X, 262, BW, 10); fishBox(k > .5 ? '#6cc060' : k > .25 ? '#e8b040' : '#e05040', X, 262, BW*k, 10);
  if(s.flash > 0) TX(s.word, 180, Y - 2 - (.5 - s.flash)*30, 24, '#fff', 'center');
}
