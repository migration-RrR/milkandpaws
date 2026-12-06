/* ===================== СЦЕНА: ОТЕЦ ОТДАЁТ МАШИНУ (phase = 'cut') ===================== */
var CUT = null;
var DAD_K = {f: '#b87838', l: '#f2dcb4', d: '#7a4a1c', o: '#e0a050', p: 'striped', tt: null, cl: '#a8402c', cd: '#7a2c1c', eye: '#6a8a2a', a: 'cap', ac: '#2f5f7a'};
function carGiftWatch(){
  var l = LIC();
  if(PH || l.pend || !game.tutDone || game.phase !== 'home' || !game.homeReady || HM.act || HM.menu || HM.sitAt || HM.fadeCb || HM.fade > .1 || game.day < CAR_DAY) return;
  if(l.passed && !l.gift) startCut('gift');
  else if(!l.passed && !l.nolic) startCut('nolic');
}
function startCut(kind){
  HM.dir = 0; HM.menu = true;
  HM.fade = 0; HM.fadeTo = 1; HM.fadeCb = function(){ HM.menu = false; $('homeui').style.display = 'none'; enterCut(kind); };
}
function enterCut(kind){
  game.phase = 'cut'; game.pendingHome = false; exHideUI(); exPanel('');
  CUT = {kind: kind, t: 0, fade: 1, stage: 'walk', hx: -40, keys: 'dad', kt: 0, bow: kind === 'gift' ? false : false, honk: 0, parts: [], line: 0};
  topBar(); save();
}
function cutLines(kind){
  var girl = game.look && game.look.sex === 'girl', kid = girl ? 'дочка' : 'сынок';
  if(kind === 'gift') return [
    {w: 'ОТЕЦ', t: 'Привет, ' + kid + '! Слышал, права у тебя уже в кармане. Молодец, я тобой горжусь!'},
    {w: 'ОТЕЦ', t: 'Помнишь наш уговор? Эта красавица возила меня десять лет и ни разу не подвела. Теперь она <b>твоя</b>.', bow: true},
    {w: 'ОТЕЦ', t: 'Бак полный, зеркала настроены, в бардачке лежит запасное печенье. Только пристёгивайся и не гони.'},
    {w: 'ОТЕЦ', t: 'Ну что, держи ключи!', btn: '🔑 Взять ключи', act: 'keys'},
    {w: 'ТЫ', t: 'Спасибо, пап! Я тебя не подведу!', honk: true},
    {w: 'ОТЕЦ', t: 'На работу выезжай до <b>08:20</b>, чтобы не опаздывать. Удачи за рулём, водитель!', btn: '🚗 В путь!', end: true}
  ];
  return [
    {w: 'ОТЕЦ', t: 'Привет, ' + kid + '! Смотри, что я пригнал во двор — мою старушку. Она теперь будет твоей.'},
    {w: 'ОТЕЦ', t: 'Но есть одно «но»: ключи отдам только тому, у кого есть <b>права</b>. Таков уговор.', pocket: true},
    {w: 'ОТЕЦ', t: 'Автошкола уже тебе звонила. Сдай экзамен, и машина твоя. Я в тебя верю!', btn: '🪪 Я сдам!', end: true}
  ];
}
function cutSay(i){
  var c = CUT; if(!c) return; var L = cutLines(c.kind), line = L[i]; c.line = i;
  if(line.bow) c.bow = true; if(line.pocket){ c.keys = 'pocket'; c.kt = 0; tone(420, .1, 'triangle', .04); }
  if(line.honk){ c.honk = 1.1; tone(520, .18, 'square', .05); setTimeout(function(){ tone(520, .22, 'square', .05); }, 220); }
  exPanel(exHead(line.w) + '<div class="tx">' + line.t + '</div><button class="bt p" id="cutgo" style="display:block;width:100%">' + (line.btn || 'Дальше ▶') + '</button>');
  $('cutgo').onclick = function(){
    au(); sClick(); if(CUT !== c) return;
    if(line.act === 'keys'){ c.keys = 'fly'; c.kt = 0; exPanel(''); tone(1200, .08, 'triangle', .05); setTimeout(function(){ tone(1500, .08, 'triangle', .05); }, 110); setTimeout(function(){ if(CUT === c) cutSay(i + 1); }, 1500); return; }
    if(line.end){ cutFinish(); return; }
    cutSay(i + 1);
  };
}
function cutConfetti(x, y){ for(var i = 0; i < 46; i++){ var a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = 120 + Math.random() * 190; CUT.parts.push({x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: (Math.random() - .5) * 14, col: ['#e8503a', '#f0c030', '#3ac8a0', '#e87ab0', '#5aa0f0'][i % 5], t: 1.8 + Math.random() * .8}); } }
function cutFinish(){
  var c = CUT, l = LIC(); if(!c) return;
  if(c.kind === 'gift') l.gift = true; else l.nolic = true;
  exPanel(''); c.stage = 'out'; c.ot = 0;
}
function cutLeave(){
  var kind = CUT.kind; CUT = null; exAdd(kind === 'gift' ? 10 : 6); save(); enterHome(false);
  if(kind === 'gift') setTimeout(function(){ if(game.phase === 'home') showEvent('🚗 Машина теперь твоя! На работу — за рулём, выезжать нужно до 08:20.'); }, 500);
  else setTimeout(function(){ if(game.phase === 'home') showEvent('🪪 Сдай на права, и отец отдаст ключи от машины.'); }, 500);
}
function updateCut(dt){
  game.time += dt; if(evtT > 0){ evtT -= dt; if(evtT <= 0) $('evt').style.display = 'none'; }
  var c = CUT; if(!c) return;
  if(c.kind === 'interview'){ updateOffice(dt); return; }
  if(c.kind === 'family'){ updateFam(dt); return; }
  if(c.kind === 'parents'){ updateParents(dt); return; }
  c.t += dt; if(c.fade > 0) c.fade = Math.max(0, c.fade - 1.5 * dt);
  if(c.honk > 0) c.honk -= dt;
  if(c.stage === 'walk' && c.t >= 2.1){ c.stage = 'talk'; cutSay(0); }
  if(c.keys === 'fly'){ c.kt += dt / 1.1; if(c.kt >= 1){ c.keys = 'hero'; c.kt = 1; c.bow = false; cutConfetti(Math.max(70, Math.min(c.hx, 80)), 330); tone(1318, .12, 'triangle', .06); setTimeout(function(){ tone(1568, .16, 'triangle', .06); }, 120); setTimeout(function(){ tone(2093, .25, 'triangle', .06); }, 260); vib([40, 40, 80]); } }
  if(c.keys === 'pocket'){ c.kt += dt / .6; if(c.kt >= 1){ c.keys = 'none'; c.kt = 1; } }
  for(var i = c.parts.length - 1; i >= 0; i--){ var p = c.parts[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 360 * dt; p.vx *= .99; p.r += p.vr * dt; p.t -= dt; if(p.t <= 0) c.parts.splice(i, 1); }
  if(c.stage === 'walk'){ var k = Math.min(1, c.t / 2.0), ek = k * k * (3 - 2 * k); c.hx = -40 + 106 * ek; } else c.hx = 66;
  if(c.stage === 'out'){ c.ot += dt; if(c.ot > .9){ cutLeave(); } }
}
function cutDad(x, y, t, arm){
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 2, 48, 8, 0, 0, 7); ctx.fill(); ctx.scale(-1.9, 1.9);
  smCatFig(DAD_K, t, 2.2, false, {arm: arm, sleeve: '#7a2c1c',
    dress: function(by){ ctx.save(); rr(-10, by + 8, 20, 17, 7); ctx.clip(); ctx.strokeStyle = 'rgba(40,0,0,.3)'; ctx.lineWidth = 1.4; for(var i = -8; i <= 8; i += 5){ ctx.beginPath(); ctx.moveTo(i, by + 8); ctx.lineTo(i, by + 25); ctx.stroke(); } for(var j = 0; j < 4; j++){ ctx.beginPath(); ctx.moveTo(-10, by + 11 + j * 4.5); ctx.lineTo(10, by + 11 + j * 4.5); ctx.stroke(); } ctx.restore(); },
    after: function(hx, hy, by){ ctx.fillStyle = '#f6ecd8'; ctx.strokeStyle = 'rgba(90,60,30,.5)'; ctx.lineWidth = .7; [[-1, .35], [1, -.35]].forEach(function(m){ ctx.beginPath(); ctx.ellipse(hx + m[0] * 4, hy + 8.6, 4.4, 2.1, m[1], 0, 7); ctx.fill(); ctx.stroke(); }); }});
  ctx.restore();
}
function cutKey(x, y, rot, glow){
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if(glow) GL(0, 0, 36, glow, '255,230,140');
  ctx.strokeStyle = '#8a6a1c'; ctx.lineWidth = 1; ctx.fillStyle = '#f0c848'; ctx.beginPath(); ctx.arc(-8, 0, 6, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a2a10'; ctx.beginPath(); ctx.arc(-8, 0, 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#f0c848'; ctx.fillRect(-2, -2, 16, 4); ctx.strokeRect(-2, -2, 16, 4); ctx.fillRect(9, 2, 3, 5); ctx.fillRect(13, 2, 3, 4); ctx.strokeStyle = '#c8c8d0'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(-14, 4, 4, 0, 7); ctx.stroke();
  ctx.restore();
}
function cutBow(x, y, s){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#d8302a'; ctx.strokeStyle = '#7a1410'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-34, -30, -44, 6, -6, 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(34, -30, 44, 6, 6, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(-18, 30); ctx.lineTo(-8, 28); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(4, 4); ctx.lineTo(18, 30); ctx.lineTo(8, 28); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e84a40'; ctx.beginPath(); ctx.arc(0, 3, 7, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
}
function renderCut(){
  var c = CUT; if(!c){ ctx.fillStyle = '#0a0705'; ctx.fillRect(0, 0, W, H); return; }
  if(c.kind === 'interview'){ renderOffice(c); return; }
  if(c.kind === 'family'){ renderFam(c); return; }
  if(c.kind === 'parents'){ renderParents(c); return; }
  var t = game.time, i;
  exSky(300); GL(70, 60, 120, .45, '255,236,170'); ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.arc(70, 58, 18, 0, 7); ctx.fill();
  exCloud(((t * 4 + 120) % (W + 140)) - 70, 50, 1); exCloud(((t * 2.4 + 300) % (W + 140)) - 70, 92, .75);
  // дом
  var hg = ctx.createLinearGradient(0, 70, 0, 290); hg.addColorStop(0, '#c4725a'); hg.addColorStop(1, '#a85a44'); ctx.fillStyle = hg; ctx.fillRect(0, 70, W, 222);
  ctx.fillStyle = 'rgba(60,20,10,.22)'; for(i = 0; i < 18; i++){ ctx.fillRect(0, 76 + i * 12, W, 1.5); }
  R('#6a3a28', 0, 56, W, 16); R('#a8664a', 0, 56, W, 4); R('rgba(0,0,0,.25)', 0, 72, W, 6);
  for(var r = 0; r < 2; r++) for(var q = 0; q < 4; q++){
    if(r === 1 && q === 0) continue;
    var wx = 20 + q * 84, wy = 98 + r * 86, lit = (q + r) % 2 === 0;
    ctx.fillStyle = '#f0e4c8'; rr(wx - 4, wy - 4, 58, 62, 3); ctx.fill(); var wgr = ctx.createLinearGradient(0, wy, 0, wy + 54); wgr.addColorStop(0, lit ? '#ffe4a0' : '#9ac8e0'); wgr.addColorStop(1, lit ? '#f0b860' : '#d8ecf0'); ctx.fillStyle = wgr; ctx.fillRect(wx, wy, 50, 54);
    R('#f0e4c8', wx + 24, wy, 3, 54); R('#f0e4c8', wx, wy + 26, 50, 3); R('#8a6a50', wx - 6, wy + 56, 62, 5);
    if(lit) GL(wx + 25, wy + 28, 44, .22, '255,200,120');
    if((q + r) % 3 === 1){ ctx.fillStyle = '#3a8a44'; ctx.beginPath(); ctx.arc(wx + 12, wy + 56, 7, 0, 7); ctx.arc(wx + 26, wy + 55, 6, 0, 7); ctx.arc(wx + 39, wy + 56, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#e8506a'; ctx.beginPath(); ctx.arc(wx + 14, wy + 52, 2.4, 0, 7); ctx.arc(wx + 36, wy + 52, 2.4, 0, 7); ctx.fill(); }
  }
  // дверь
  var dx = 56; ctx.fillStyle = '#1a0f07'; rr(dx - 32, 192, 64, 100, 5); ctx.fill(); ctx.fillStyle = '#5a341c'; rr(dx - 28, 196, 56, 96, 3); ctx.fill(); R('#7a4a2a', dx - 22, 204, 18, 32); R('#7a4a2a', dx + 4, 204, 18, 32); R('#7a4a2a', dx - 22, 244, 18, 38); R('#7a4a2a', dx + 4, 244, 18, 38); R('#e0b060', dx + 20, 250, 4, 4);
  R('#3a2414', dx - 40, 184, 80, 8); R('#c84a3a', dx - 40, 184, 80, 3); ctx.fillStyle = '#16120e'; rr(dx + 26, 160, 44, 18, 3); ctx.fill(); TX('ДОМ 7', dx + 48, 169, 10, '#ffe8a0');
  // тротуар и дорога
  var pg = ctx.createLinearGradient(0, 292, 0, 348); pg.addColorStop(0, '#cbbfa6'); pg.addColorStop(1, '#b0a48c'); ctx.fillStyle = pg; ctx.fillRect(0, 292, W, 56);
  ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 1; for(i = 0; i < 10; i++){ ctx.beginPath(); ctx.moveTo(i * 40, 292); ctx.lineTo(i * 40, 348); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(0, 320); ctx.lineTo(W, 320); ctx.stroke();
  R('#8a7e68', 0, 346, W, 8); R('#d8ccb8', 0, 346, W, 2);
  var rg = ctx.createLinearGradient(0, 354, 0, 470); rg.addColorStop(0, '#54545e'); rg.addColorStop(1, '#3c3c46'); ctx.fillStyle = rg; ctx.fillRect(0, 354, W, 286);
  ctx.fillStyle = '#e8dcc0'; for(i = 0; i < 6; i++) ctx.fillRect(10 + i * 62, 424, 36, 4);
  exPlant(150, 296, .8); exPlant(300, 296, .8);
  // машина
  var cx = 262, gy = 448;
  ctx.save(); ctx.translate(cx, gy); ctx.scale(1.12, 1.12); dCar(0, 0, 0, c.honk > 0, false, c.honk > 0 ? c.honk : 0, .8); ctx.restore();
  if(c.bow){
    ctx.fillStyle = '#d8302a'; ctx.fillRect(cx - 6, gy - 70, 12, 70); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(cx - 6, gy - 70, 3, 70);
    ctx.fillStyle = '#d8302a'; ctx.fillRect(cx - 80, gy - 50, 160, 8); cutBow(cx, gy - 70 + Math.sin(t * 3) * 1, 1.15);
  }
  // отец и герой
  var armUp = (c.keys === 'dad' || c.keys === 'fly' || c.keys === 'pocket') ? -1.05 + Math.sin(t * 7) * (c.keys === 'dad' ? .05 : 0) : null;
  cutDad(176, 446, t, c.keys === 'pocket' ? -1.05 + c.kt * 1.0 : armUp);
  var hx = c.hx, heroKeys = c.keys === 'hero';
  drawHero(hx, 446, 1, 1, {t: t, walk: c.stage === 'walk', hold: heroKeys ? '🔑' : null});
  // ключи
  var tipx = 176 - 1.9 * 23, tipy = 446 - 1.9 * 16;
  if(c.keys === 'dad') cutKey(tipx - 3, tipy + 8 + Math.sin(t * 7) * 2, .5 + Math.sin(t * 7) * .15, .35);
  else if(c.keys === 'fly'){ var kk = c.kt, kx = tipx + (hx + 22 - tipx) * kk, ky = tipy + (446 - 62 - tipy) * kk - Math.sin(kk * Math.PI) * 46; cutKey(kx, ky, kk * 9, .5); }
  // конфетти
  c.parts.forEach(function(p){ ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.t); ctx.fillStyle = p.col; ctx.fillRect(-3, -2, 6, 4); ctx.restore(); });
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 430); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.3)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  var fa = c.fade; if(c.stage === 'out') fa = Math.max(fa, Math.min(1, c.ot / .8));
  if(fa > 0){ ctx.fillStyle = 'rgba(0,0,0,' + fa + ')'; ctx.fillRect(0, 0, W, H); }
}

