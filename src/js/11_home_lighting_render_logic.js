/* ===================== ДОМ: СИСТЕМА ОСВЕЩЕНИЯ ===================== */
var LIGHTS = [
  {id: 'bath', n: 'свет в ванной', x: 200, y: 92, cy: 290, rx: 250, ry: 330, s: 1, c: '255,240,215', g: .3, main: 1},
  {id: 'bed', n: 'свет в спальне', x: RW + 112, y: 92, cy: 290, rx: 250, ry: 330, s: 1, c: '255,214,150', g: .32, main: 1},
  {id: 'liv', n: 'люстру в гостиной', x: 2 * RW + 180, y: 92, cy: 290, rx: 255, ry: 330, s: 1, c: '255,196,120', g: .34, main: 1},
  {id: 'kit', n: 'свет на кухне', x: 3 * RW + 258, y: 92, cy: 290, rx: 255, ry: 330, s: 1, c: '255,236,190', g: .3, main: 1},
  {id: 'bedside', n: 'прикроватную лампу', x: RW + 325, y: 446, cy: 446, rx: 170, ry: 190, s: .95, c: '255,176,96', g: .36},
  {id: 'floor', n: 'торшер', x: 2 * RW + 172, y: 335, cy: 335, rx: 170, ry: 210, s: .95, c: '255,188,110', g: .34},
  {id: 'tv', n: 'телевизор', tv: 1, x: 2 * RW + 322, y: 443, cy: 443, rx: 230, ry: 190, s: .8, c: '130,170,255', g: .34},
  {id: 'desk', n: 'настольную лампу', x: 2 * RW + 268, y: 460, cy: 470, rx: 150, ry: 150, s: .95, c: '255,214,140', g: .34}
];
var SWL = [{id: 'bath', x: 336, y: 262}, {id: 'bed', x: RW + 298, y: 360}, {id: 'liv', x: 2 * RW + 140, y: 397}, {id: 'kit', x: 3 * RW + 112, y: 330}];
var LGO = {};
function lightToggle(id){
  homeInit(); var L = LIGHTS.filter(function(l){ return l.id === id; })[0]; game.lights[id] = game.lights[id] ? 0 : 1;
  tone(game.lights[id] ? 1700 : 1300, .03, 'square', .04); setTimeout(function(){ tone(game.lights[id] ? 900 : 700, .05, 'triangle', .03); }, 40);
  sayHm(game.lights[id] ? 'Включил ' + L.n + '.' : 'Выключил ' + L.n + '.', 1.8); save();
}
function lightGo(id){ var o = LGO[id], hx = HM.hx == null ? HM.x : HM.hx; HM.sitAt = null; HM.mode = 'stand'; if(Math.abs(hx - o.cx) < 8){ lightToggle(id); return; } HM.x = o.cx; HM.swPend = id; }
(function(){
  var objs = [];
  SWL.forEach(function(s){ var id = s.id, L = LIGHTS.filter(function(l){ return l.id === id; })[0];
    objs.push({id: 'sw_' + id, cx: s.x, r: 30, hl: [s.x - 18, s.y - 28, 36, 56], label: function(){ return '💡 ' + (game.lights[id] ? 'Выключить' : 'Включить') + ' ' + L.n; }, act: function(){ lightGo(id); }}); LGO[id] = objs[objs.length - 1]; });
  [['bedside', RW + 325, [RW + 306, 400, 36, 50]], ['floor', 2 * RW + 172, [2 * RW + 154, 296, 36, 70]], ['desk', 2 * RW + 268, [2 * RW + 252, 436, 32, 62]]].forEach(function(q){ var id = q[0], L = LIGHTS.filter(function(l){ return l.id === id; })[0];
    objs.push({id: 'lp_' + id, cx: q[1], r: 34, hl: q[2], label: function(){ return '💡 ' + (game.lights[id] ? 'Выключить' : 'Включить') + ' ' + L.n; }, act: function(){ lightGo(id); }}); LGO[id] = objs[objs.length - 1]; });
  objs.forEach(function(o){ HOME_OBJS.unshift(o); });
})();
function lightTick(dt){
  homeInit(); HM.lv = HM.lv || {};
  LIGHTS.forEach(function(L){ var tg = (L.tv ? HM.tv : game.lights[L.id]) ? 1 : 0, v = HM.lv[L.id]; if(v == null) v = tg; HM.lv[L.id] = v < tg ? Math.min(tg, v + dt * 3.2) : Math.max(tg, v - dt * 3.2); });
  if(HM.swPend){ var o = LGO[HM.swPend]; if(!o || Math.abs(HM.x - o.cx) > 2 || HM.act || HM.menu) HM.swPend = null; else if(!HM.hwalk && Math.abs((HM.hx == null ? HM.x : HM.hx) - o.cx) < 3){ var id = HM.swPend; HM.swPend = null; lightToggle(id); } }
}
function lightCloud(){ try{ var e = kpWx(game.day).e || ''; return ['☁', '🌧', '⛈', '🌫', '🌨', '❄'].some(function(c){ return e.indexOf(c) >= 0; }) ? .6 : 0; }catch(er){ return 0; } }
var LCV = null;
function homeLight(cam){
  var hh = (game.clock / 60) % 24, nf = nightF(game.clock / 60), day = 1 - nf, cl = lightCloud(), i, w, L, e, x, g, A = .58 * nf + .06 * cl * day, wm = hh > 12 && hh < 22 ? 1 : .3, tw = Math.min(1, Math.max(0, (nf - .1) / .6));
  var VW = Math.ceil(HV_VW) + 4, VH = 600; HM.lv = HM.lv || {};
  var TVC = ['130,170,255', '140,180,255', '255,150,220', '255,215,120', '130,210,255', '255,130,120', '120,255,190'];
  LIGHTS.forEach(function(q){ if(q.tv){ q.c = TVC[HM.tv || 0]; q.fl = .8 + .2 * Math.sin(game.time * 7.3) * Math.sin(game.time * 2.9 + 1) + (HM.tvNoise > 0 ? .15 : 0); } });
  function lv(id){ var v = HM.lv[id]; if(v == null) v = (id === 'tv' ? HM.tv : game.lights[id]) ? 1 : 0; var q = v * v * (3 - 2 * v); for(var k = 0; k < LIGHTS.length; k++) if(LIGHTS[k].id === id && LIGHTS[k].tv) q *= LIGHTS[k].fl; return q; }
  // выключатели и настольная лампа
  SWL.forEach(function(s){ var on = game.lights[s.id]; ctx.fillStyle = '#e6dcc6'; ctx.strokeStyle = '#7a6a52'; ctx.lineWidth = 1; rr(s.x - 7, s.y - 12, 14, 24, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a7a62'; ctx.fillRect(s.x - 3, on ? s.y - 8 : s.y + 1, 6, 7); });
  (function(){ var dx = 2 * RW + 268, dy = 496, on = game.lights.desk; ctx.fillStyle = '#3a2a1c'; ctx.fillRect(dx - 7, dy - 2, 14, 3); ctx.fillStyle = '#7a5a3a'; ctx.fillRect(dx - 1, dy - 24, 2, 22); ctx.fillStyle = on ? '#f4d890' : '#a88a5a'; ctx.beginPath(); ctx.moveTo(dx - 9, dy - 24); ctx.lineTo(dx + 9, dy - 24); ctx.lineTo(dx + 5, dy - 36); ctx.lineTo(dx - 5, dy - 36); ctx.closePath(); ctx.fill(); })();
  // затемнение с вырезами света (не плоский фильтр: каждая лампа вырезает своё пятно)
  if(A > .01){
    if(!LCV){ var cv2 = document.createElement('canvas'); LCV = {cv: cv2, x: cv2.getContext('2d')}; }
    if(LCV.cv.width !== VW){ LCV.cv.width = VW; LCV.cv.height = VH; }
    x = LCV.x; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, VW, VH);
    var cr = Math.round(16 + (wm * 44 - 16) * (1 - tw)), cg = Math.round(20 + (22 - 20) * (1 - tw)), cb = Math.round(44 + (30 - 44) * (1 - tw));
    x.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + A + ')'; x.fillRect(0, 0, VW, VH);
    x.globalCompositeOperation = 'destination-out';
    for(i = 0; i < LIGHTS.length; i++){ L = LIGHTS[i]; e = lv(L.id); if(e < .01) continue; x.save(); x.translate(L.x - cam, L.cy); x.scale(1, L.ry / L.rx); g = x.createRadialGradient(0, 0, 2, 0, 0, L.rx); g.addColorStop(0, 'rgba(0,0,0,' + (L.s * e) + ')'); g.addColorStop(.6, 'rgba(0,0,0,' + (L.s * e * .85) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(-L.rx, -L.rx, 2 * L.rx, 2 * L.rx); x.restore(); }
    for(i = 0; i < WINDOWS.length; i++){ w = WINDOWS[i]; x.fillStyle = 'rgba(0,0,0,' + (.55 * nf) + ')'; x.fillRect(w.r * RW + w.x - cam, w.y, w.w, w.h); }
    ctx.drawImage(LCV.cv, cam, 0);
  }
  // тёплое свечение ламп и их отражение на полу
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for(i = 0; i < LIGHTS.length; i++){ L = LIGHTS[i]; e = lv(L.id); if(e < .01) continue; var ga = L.g * e * (.3 + .7 * Math.max(nf, .2));
    ctx.save(); ctx.translate(L.x, L.cy); ctx.scale(1, L.ry / L.rx); g = ctx.createRadialGradient(0, 0, 2, 0, 0, L.rx); g.addColorStop(0, 'rgba(' + L.c + ',' + ga + ')'); g.addColorStop(1, 'rgba(' + L.c + ',0)'); ctx.fillStyle = g; ctx.fillRect(-L.rx, -L.rx, 2 * L.rx, 2 * L.rx); ctx.restore();
    if(!L.tv) GL(L.x, L.y, L.main ? 34 : 22, Math.min(.9, .55 * e), L.c);
    ctx.save(); ctx.translate(L.x, 540); ctx.scale(1, .14); g = ctx.createRadialGradient(0, 0, 2, 0, 0, L.rx * .8); g.addColorStop(0, 'rgba(' + L.c + ',' + (.2 * e) + ')'); g.addColorStop(1, 'rgba(' + L.c + ',0)'); ctx.fillStyle = g; ctx.fillRect(-L.rx, -L.rx, 2 * L.rx, 2 * L.rx); ctx.restore(); }
  // солнечный свет из окон
  var sun = day * (1 - .65 * cl), sc = hh < 9 ? '255,206,140' : hh > 16 ? '255,184,112' : '255,234,176';
  if(sun > .04){ for(i = 0; i < WINDOWS.length; i++){ w = WINDOWS[i]; var wx = w.r * RW + w.x; ctx.save(); ctx.beginPath(); ctx.rect(w.r * RW, 36, RW, 502); ctx.clip();
      g = ctx.createLinearGradient(0, w.y, 0, 540); g.addColorStop(0, 'rgba(' + sc + ',' + (.17 * sun) + ')'); g.addColorStop(1, 'rgba(' + sc + ',' + (.05 * sun) + ')'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(wx, w.y + 4); ctx.lineTo(wx + w.w, w.y + 4); ctx.lineTo(wx + w.w + 70, 540); ctx.lineTo(wx + 20, 540); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  // огоньки на выключателях в тёмной комнате
  if(A > .25){ SWL.forEach(function(s){ if(!game.lights[s.id]) GL(s.x, s.y, 12, .22 * A, '255,170,80'); }); }
  ctx.restore();
}
/* ===================== ДОМ: отрисовка ===================== */
function speechBubble(x, y, txt, alpha){
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = 'bold 11px "Courier New",monospace';
  var p = 7, lh = 13, maxW = 170, ws = String(txt).split(' '), L = [], cur = '', i;
  for(i = 0; i < ws.length; i++){ var t = cur ? cur + ' ' + ws[i] : ws[i]; if(ctx.measureText(t).width > maxW && cur){ L.push(cur); cur = ws[i]; } else cur = t; }
  if(cur) L.push(cur);
  var tw = 0; for(i = 0; i < L.length; i++) tw = Math.max(tw, ctx.measureText(L[i]).width);
  var bw = Math.min(W - 8, tw + p * 2), bh = L.length * lh + p * 2, bx = Math.max(4, Math.min(W - bw - 4, x - bw / 2)), by = Math.max(96, y - bh - 10), tb = Math.max(bx + 10, Math.min(bx + bw - 10, x));
  ctx.fillStyle = 'rgba(0,0,0,.45)'; rr(bx + 2, by + 2, bw, bh, 7); ctx.fill();
  ctx.fillStyle = '#f0e8d0'; ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 2; rr(bx, by, bw, bh, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tb - 6, by + bh - 1); ctx.lineTo(x, by + bh + 9); ctx.lineTo(tb + 6, by + bh - 1); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f0e8d0'; ctx.fillRect(tb - 5, by + bh - 3, 10, 4);
  ctx.fillStyle = '#1a1410'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  for(i = 0; i < L.length; i++) ctx.fillText(L[i], bx + p, by + p + i * lh);
  ctx.restore();
}
function renderHome(){
  var W = HV_VW, sbq = null;
  var cam = HM.camX, t = game.time, r, i, nf = nightF(game.clock / 60), B1 = RW, B2 = 2 * RW, B3 = 3 * RW;
  ctx.fillStyle = '#0a0705'; ctx.fillRect(0, 0, 360, H);
  var pg0 = ctx.createLinearGradient(0, HV_T + HV_H, 0, H); pg0.addColorStop(0, '#4a2f1a'); pg0.addColorStop(.5, '#33200f'); pg0.addColorStop(1, '#22150b'); ctx.fillStyle = pg0; ctx.fillRect(0, HV_T + HV_H, 360, H - HV_T - HV_H); for(var pl = 0; pl < 6; pl++){ ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(0, HV_T + HV_H + 20 + pl * 24, 360, 1); } var pg1 = ctx.createLinearGradient(0, 0, 0, HV_T); pg1.addColorStop(0, '#2e1d10'); pg1.addColorStop(1, '#1a100a'); ctx.fillStyle = pg1; ctx.fillRect(0, 0, 360, HV_T);
  ctx.save(); ctx.beginPath(); ctx.rect(0, HV_T, 360, HV_H); ctx.clip(); ctx.translate(0, HV_T - HV_Y0 * HV_SC); ctx.scale(HV_SC, HV_SC); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.save();
  for(i = 0; i < WINDOWS.length; i++){ var w = WINDOWS[i], wx = w.r * RW + w.x - cam; if(wx + w.w > 0 && wx < W) drawSkyIn(wx, w.y, w.w, w.h); }
  for(r = 0; r < NRM; r++){ var ox = r * RW - cam; if(ox + RW > 0 && ox < W) ctx.drawImage(roomImg(r), Math.round(ox * DPR) / DPR, 0, RW, H); }
  ctx.save(); ctx.translate(-cam, 0);
  var inV = function(x0, x1){ return x1 - cam > 0 && x0 - cam < W; };
  if(inV(80, 200)){
    ctx.save(); ctx.beginPath(); ctx.ellipse(143, 322, 27, 41, 0, 0, 7); ctx.clip();
    var mg = ctx.createLinearGradient(116, 281, 170, 363); mg.addColorStop(0, '#dcf0f2'); mg.addColorStop(1, '#a8c8d0'); ctx.fillStyle = mg; ctx.fillRect(116, 281, 54, 82);
    ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.moveTo(121, 283); ctx.lineTo(140, 283); ctx.lineTo(121, 330); ctx.fill();
    if(HM.mirrorT > 0){ ctx.fillStyle = 'rgba(255,255,220,' + (.5 * Math.sin(HM.mirrorT * 8)) + ')'; ctx.fillRect(116, 281, 54, 82); }
    ctx.restore();
  }
  if(HM.act && HM.act.k === 'bath'){
    ctx.save(); GTR('tub', 0);
    ctx.save(); ctx.beginPath(); ctx.rect(199, 300, 144, 138); ctx.clip(); sleepHead(271, 428, .85); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.95)'; for(i = 0; i < 16; i++){ var bx = 206 + ((i * 41) % 130), by = 438 + Math.sin(t * 2 + i) * 2; ctx.beginPath(); ctx.arc(bx, by, 6 + (i % 3) * 2, 0, 7); ctx.fill(); }
    ctx.fillStyle = 'rgba(190,230,245,.55)'; ctx.fillRect(199, 442, 144, 4); ctx.restore();
  }
  if(inV(B2 + 160, B2 + 360)){
    ctx.save(); GTR('clock', B2); var cx0 = 205, cy0 = 140, hh2 = (game.clock / 60) % 12, mm2 = game.clock % 60;
    ctx.strokeStyle = '#2a190d'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0 + Math.sin(hh2 / 12 * 6.2832) * 9, cy0 - Math.cos(hh2 / 12 * 6.2832) * 9); ctx.stroke();
    ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0 + Math.sin(mm2 / 60 * 6.2832) * 14, cy0 - Math.cos(mm2 / 60 * 6.2832) * 14); ctx.stroke();
    ctx.restore(); ctx.save(); GTR('tv', B2); drawTVScreen(304, 427, 49, 52);
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.moveTo(305, 428); ctx.lineTo(332, 428); ctx.lineTo(305, 456); ctx.fill(); ctx.restore();
  }
  if(inV(B2, B2 + RW) && DC('ny')[0]) nyTwinkle(B2, t);
  if(inV(B1 + 160, B1 + 360)){
    ctx.save(); GTR('night', B1); R('#0e0e0e', 322, 454, 15, 8); smt(fmtClock(game.clock), 329.5, 458.4, 5, '#ff9a40'); ctx.restore();
    if(HM.bedLie || (HM.act && HM.act.k === 'sleep')){
      ctx.save(); GTR('bed', B1); var br = Math.sin(t * 2) * 1.5;
      ctx.fillStyle = DC('blanket')[2]; ctx.beginPath(); ctx.moveTo(174, 526); ctx.lineTo(174, 512); ctx.quadraticCurveTo(230, 462 + br, 298, 482 + br); ctx.lineTo(298, 526); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1; for(i = 0; i < 6; i++){ ctx.beginPath(); ctx.moveTo(186 + i * 18, 526); ctx.lineTo(190 + i * 18, 488 + br + i * 2); ctx.stroke(); }
      ctx.fillStyle = '#f4ecd8'; ctx.fillRect(174, 508, 124, 4); ctx.restore();
    }
  }
  if(inV(B3, B3 + RW)){
    var ko = B3;
    if(HM.menuKind === 'fridge'){ctx.save(); GTR('fridge', B3); 
      R('#f4f6ee', 20, 306, 50, 242); ctx.fillStyle = 'rgba(255,250,220,.5)'; ctx.fillRect(20, 306, 50, 242);
      for(i = 0; i < 4; i++) R('#cfd8d8', 20, 362 + i * 46, 50, 3);
      R('#fff', 26, 330, 10, 30); R('#4a8aa8', 26, 340, 10, 8); R('#e8c070', 42, 342, 12, 18); R('#c8683a', 56, 346, 8, 14); R('#ffb060', 28, 392, 18, 10); R('#f0e4a0', 50, 394, 14, 8); R('#e8e0c8', 26, 440, 12, 20); R('#8ab868', 42, 442, 16, 18);
      ctx.fillStyle = DC('kfridge')[0]; ctx.beginPath(); ctx.moveTo(16, 302); ctx.lineTo(ko - 10, 316); ctx.lineTo(ko - 10, 538); ctx.lineTo(16, 552); ctx.closePath(); ctx.fill(); R('#e0b060', ko - 7, 400, 3, 36);
      GL(44, 430, 80, .25, '255,250,220'); ctx.restore();
    }
    if(HM.act && HM.act.k === 'cook'){ctx.save(); GTR('stove', B3); 
      ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(120, 438, 18, 5, 0, 0, 7); ctx.fill(); R('#2a2a30', 103, 428, 34, 9); R('#1a0f07', 137, 430, 14, 3); ctx.fillStyle = '#ffb060'; ctx.beginPath(); ctx.ellipse(120, 428, 9, 3, .1, 0, 7); ctx.fill();
      ctx.fillStyle = '#ff8a30'; for(i = 0; i < 5; i++){ var fh = 5 + Math.random() * 5; ctx.beginPath(); ctx.moveTo(108 + i * 6, 441); ctx.lineTo(111 + i * 6, 441 - fh); ctx.lineTo(114 + i * 6, 441); ctx.fill(); }
      GL(120, 436, 44, .3, '255,150,60'); ctx.restore();
    }
    if(HM.act && HM.act.k === 'prep'){ctx.save(); GTR('prep', B3);  R('#c8985a', 164, 460, 30, 6); R('#f0d890', 169 + Math.sin(t * 14) * 3, 452, 10, 8); R('#d8d8d8', 178 + Math.sin(t * 14) * 7, 440, 3, 18); R('#f4e0b8', 182, 450, 12, 10); ctx.restore(); }
    if(HM.act && HM.act.k === 'eat' && HM.x > ko + 220){ ctx.save(); GTR('ktable', B3); eatPlate(); ctx.restore(); }
  }
  if(inV(B3 + 60, B3 + 140)) tamDrawBowls();
  if((KD.o > .001 || KD.bub > 0) && inV(B2 + 20, B2 + 200)) kdDraw();
  if(HM.hx == null) HM.hx = HM.x;
  var ak = HM.act ? HM.act.k : '';
  if(!HM.bedLie && ak !== 'sleep' && ak !== 'bath' && inV(HM.hx - 60, HM.hx + 60)){
    var hm = (ak === 'wash' || ak === 'drink' || ak === 'eat' || ak === 'cook' || ak === 'prep' || ak === 'bowl') ? ak : (HM.sitAt ? 'sit' : 'stand');
    var atChair = (hm === 'sit' && HM.sitAt === 'chair') || (hm === 'eat' && Math.abs(HM.hx - CHAIR_CX) < 30), sitUp = (hm === 'sit' && HM.sitAt === 'sofa') ? 33 : (atChair ? 35 : 0);
    FS(HM.hx, FY + 10 - sitUp, 70, 14);
    if(TAMRT.faintT > 0 || TAM().dead){
      ctx.save(); ctx.translate(HM.hx, FY + 10); ctx.rotate(-HM.face * 1.4); ctx.translate(-HM.hx, -(FY + 10));
      drawHero(HM.hx, FY + 8, HOME_HS, HM.face, {mode: 'stand', eyesClosed: true}); ctx.restore();
      ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('💫', HM.hx + Math.sin(t * 4) * 6, FY - 28 + Math.sin(t * 3) * 3);
    }else drawHero(HM.hx, FY + 8 - sitUp, HOME_HS, HM.face, {mode: hm, walk: HM.hwalk && !HM.act, hold: (HM.hold && ak !== 'eat') ? HM.hold.ic : null});
    if(atChair){ ctx.drawImage(roomImg(3), 272 * DPR, 497 * DPR, 76 * DPR, 15 * DPR, 3 * RW + 272, 497, 76, 15); }
  }
  for(i = 0; i < HM.particles.length; i++){
    var p = HM.particles[i];
    if(p.txt){ ctx.globalAlpha = Math.min(1, p.t); ctx.font = 'bold ' + p.sz + 'px "Courier New",monospace'; ctx.textAlign = 'center'; ctx.fillStyle = p.col; ctx.fillText(p.txt, p.x, p.y); ctx.globalAlpha = 1; }
    else{ ctx.globalAlpha = Math.max(0, Math.min(1, p.t * 1.6)); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  }
  if(HM.near && !HM.act && !HM.menu && !HM.drag){
    var hl = HM.near.hl, pu = .5 + .5 * Math.sin(t * 6);
    ctx.save(); ctx.globalAlpha = .5 + .45 * pu; ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(hl[0], hl[1], hl[2], hl[3], 8); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,216,112,.07)'; rr(hl[0], hl[1], hl[2], hl[3], 8); ctx.fill(); ctx.restore();
  }
  var a = HM.act;
  if(false){
    var eatX = 292, cycle = (t * 1.15) % 2.8, lift = cycle > 1.35 && cycle < 2.15 ? Math.sin((cycle - 1.35) / .8 * Math.PI) : 0, pawBob = Math.sin(t * 5) * 1.8;
    ctx.save(); GTR('ktable', B3); ctx.translate(eatX, 0);
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(0, 491, 40, 7, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#d7c5a5'; ctx.beginPath(); ctx.ellipse(0, 474, 34, 12, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#8c6544'; ctx.beginPath(); ctx.ellipse(0, 471, 28, 8, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#c88a45'; ctx.beginPath(); ctx.ellipse(-6, 469, 10, 4.5, 0, 0, 7); ctx.ellipse(8, 472, 9, 3.6, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#e8c58b'; ctx.beginPath(); ctx.ellipse(0, 476, 33, 9, 0, 0, 7); ctx.fill();
    var paw = function(px, py, rot){ ctx.save(); ctx.translate(px, py); ctx.rotate(rot); ctx.fillStyle = '#a95f2b'; ctx.beginPath(); ctx.ellipse(0, 0, 13, 18, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#d58a4d'; ctx.beginPath(); ctx.ellipse(0, -2, 11, 15, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f1d3ad'; for(var j = -1; j <= 1; j++){ ctx.beginPath(); ctx.ellipse(j * 5.5, -12, 3, 4, 0, 0, 7); ctx.fill(); } ctx.restore(); };
    paw(-35, 477 + pawBob, -.12); paw(34 - lift * 12, 477 - lift * 30 - pawBob, .18 - lift * .5);
    if(lift > .08){ ctx.save(); ctx.translate(27 - lift * 14, 454 - lift * 31); ctx.rotate(-.48 - lift * .3); ctx.strokeStyle = '#b9b8b0'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -27); ctx.stroke(); ctx.fillStyle = '#d8d6cf'; ctx.beginPath(); ctx.ellipse(0, -31, 5, 7, 0, 0, 7); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  homeLight(cam);
  ctx.restore();
  if(HM.sayT > 0 && HM.say) sbq = [HM.hx - cam, FY + 8 - 152 * .85 + (HM.sitAt || ak === 'eat' ? 19 : 0) - (HM.sitAt === 'sofa' ? 33 : (HM.sitAt === 'chair' ? 35 : 0)) - (HM.hold && ak !== 'eat' ? 24 : 0), HM.say, Math.min(1, HM.sayT * 2)];
  if(HM.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + HM.fade + ')'; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
  ctx.restore();
  ctx.lineWidth = 7; ctx.strokeStyle = '#1a0f07'; ctx.strokeRect(-3, HV_T - 3, 366, HV_H + 6); ctx.lineWidth = 2; ctx.strokeStyle = '#a8763e'; ctx.strokeRect(1, HV_T + 1, 358, HV_H - 2); ctx.fillStyle = '#e0b060'; ctx.fillRect(0, HV_T + HV_H + 4, 360, 2); ctx.fillStyle = '#7a5530'; ctx.fillRect(0, HV_T + HV_H + 6, 360, 2); [[4, HV_T + 4], [356, HV_T + 4], [4, HV_T + HV_H - 4], [356, HV_T + HV_H - 4]].forEach(function(c){ ctx.fillStyle = '#e0b060'; ctx.beginPath(); ctx.arc(c[0], c[1], 3, 0, 7); ctx.fill(); ctx.fillStyle = '#7a5530'; ctx.beginPath(); ctx.arc(c[0] + .6, c[1] + .6, 1.4, 0, 7); ctx.fill(); });
  if(sbq) speechBubble(sbq[0] * HV_SC, HV_T + (sbq[1] - HV_Y0) * HV_SC, sbq[2], sbq[3]);
}
/* тарелка на кухонном столе: еда убывает кусочками, пока котёнок ест */
function eatPlate(){
  var a = HM.act, pr = a ? Math.min(1, a.t / a.dur) : 0, st = Math.floor(pr * 5), f = pr * 5 - st, rem = 1 - .92 * (Math.min(5, st + Math.min(1, f * 3))) / 5;
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(292, 487, 22, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#f4efe4'; ctx.beginPath(); ctx.ellipse(292, 484, 20, 5.5, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#b8a888'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#e4dccb'; ctx.beginPath(); ctx.ellipse(292, 484, 13, 3.4, 0, 0, 7); ctx.fill();
  if(rem > .1){ ctx.font = Math.max(6, Math.round(24 * Math.sqrt(rem))) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(HM.hold ? HM.hold.ic : '🍽', 292, 482 - 12 * Math.sqrt(rem)); }
}
/* ===================== ДОМ: логика ===================== */
function hpart(x, y, vx, vy, t, col, sz, txt){ HM.particles.push({x: x, y: y, vx: vx, vy: vy, t: t, col: col, sz: sz, txt: txt}); }
function actFX(dt){
  var a = HM.act, k = a.k;
  if(k === 'cook' && Math.random() < .5) hpart(3 * RW + 105 + Math.random() * 30, 430, (Math.random() - .5) * 8, -30, 1.1, 'rgba(255,255,255,.7)', 3 + Math.random() * 3);
  if(k === 'wash' && Math.random() < .6) hpart(58, FY - 140, (Math.random() - .5) * 10, 40, .5, '#9ad8f0', 2);
  if(k === 'bath' && Math.random() < .5) hpart(206 + Math.random() * 130, 432, (Math.random() - .5) * 6, -26, 1.2, 'rgba(255,255,255,.85)', 3 + Math.random() * 3);
  if(k === 'sleep' && Math.random() < .035) hpart(RW + 285, 440, 6, -18, 1.8, '#cfe0ff', 0, 'z'), HM.particles[HM.particles.length - 1].sz = 14 + Math.random() * 6;
  if(k === 'drink' && Math.random() < .05) tone(500 + Math.random() * 150, .04, 'sine', .03);
  if(k === 'eat' || k === 'bowl'){
    var hx0 = HM.hx == null ? HM.x : HM.hx, ph = (game.time * .9) % 1, chewing = ph >= .3;
    a.sn = (a.sn || 0) - dt;
    if(chewing && a.sn <= 0){ a.sn = .17; tone(130 + Math.random() * 60, .04, 'square', .03); } else if(!chewing && a.sn <= 0){ a.sn = .12; tone(260, .03, 'triangle', .03); }
    if(chewing && Math.random() < 6 * dt){
      if(k === 'bowl' && a.bk === 'f') hpart(1190 + (Math.random() - .5) * 18, 536, (Math.random() - .5) * 26, -26 - Math.random() * 14, .6, '#c88a4a', 1.5);
      else if(k === 'bowl') hpart(1160 + (Math.random() - .5) * 16, 536, (Math.random() - .5) * 22, -26 - Math.random() * 12, .5, '#9ad8f0', 1.6);
      else hpart(hx0 + HM.face * (14 + Math.random() * 8), FY - 52 + Math.random() * 6, HM.face * (6 + Math.random() * 14), -8 - Math.random() * 12, .6, ['#d8a860', '#f0d890', '#b8783a'][Math.floor(Math.random() * 3)], 1.4);
    }
    if(k === 'eat' && !chewing && Math.random() < 1.2 * dt && a.t > a.dur * .6) hpart(hx0 - HM.face * 6, FY - 96, 0, -14, 1.1, '#ff7a90', 11, '♥');
  }
}
function homeCapture(){ return HM.menu || HM.act || KP.open || (HM.fadeCb && HM.fade > .3); }
function updateHome(dt){
  game.time += dt; homeInit();
  if(evtT > 0){ evtT -= dt; if(evtT <= 0) $('evt').style.display = 'none'; }
  if(HM.fade !== HM.fadeTo){
    var sp = 1.8 * dt; HM.fade = HM.fade < HM.fadeTo ? Math.min(HM.fadeTo, HM.fade + sp) : Math.max(HM.fadeTo, HM.fade - sp);
    if(HM.fade === HM.fadeTo && HM.fadeCb){ var cb = HM.fadeCb; HM.fadeCb = null; cb(); if(game.phase !== 'home') return; }
  }
  if(HM.tv === 5) game.movieT = (game.movieT || 0) + dt; if(HM.sayT > 0) HM.sayT -= dt; if(HM.tvNoise > 0) HM.tvNoise -= dt; if(HM.mirrorT > 0) HM.mirrorT -= dt;
  for(var i = HM.particles.length - 1; i >= 0; i--){ var p = HM.particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; if(p.t <= 0) HM.particles.splice(i, 1); }
  if(HM.act){
    HM.act.t += dt; actFX(dt);
    if(HM.act.k === 'sleep' && HM.act.t > 3.2) HM.fadeTo = 1;
    if(HM.act.t >= HM.act.dur){ var ac = HM.act; HM.act = null; if(ac.done) ac.done(); if(game.phase !== 'home') return; save(); }
  }
  var busy = homeCapture();
  // Дом работает как комнаты бара: один горизонтальный свайп = одна соседняя комната.
  // Герой не бегает по длинной сцене; камера плавно фиксируется на выбранной комнате.
  HM.walking = false; HM.dir = 0;
  if(HM.hx == null || HM.act || HM.sitAt){ HM.hx = HM.x; HM.hwalk = false; } else { var hd = HM.x - HM.hx, hst = 270 * dt * tamSpd(); if(Math.abs(hd) <= hst){ HM.hx = HM.x; HM.hwalk = false; } else { HM.hx += (hd > 0 ? 1 : -1) * hst; HM.hwalk = true; HM.face = hd > 0 ? 1 : -1; } }
  var tg = camFor(HM.roomPage);
  var ctg = (HM.hwalk && !HM.act) ? Math.max(0, Math.min(WORLD - HV_VW, HM.hx - HV_VW / 2)) : tg; if(!HM.drag) HM.camX += (ctg - HM.camX) * Math.min(1, dt * (HM.hwalk ? 7 : 9));
  // время и потребности
  if(!(HM.act && HM.act.k === 'sleep')){
    var rate = HM.sitAt ? 1 : (HM.act ? 0 : .25), mins = rate * dt, n = game.needs, TR = tamRate();
    game.clock += mins; tamAdvance(mins, HM.sitAt ? 'rest' : 'home'); TAM().lastT = tamT();
    if(HM.tv && HM.sitAt) n.thirst = cl01(n.thirst + .02 * dt * TR);
    if(HM.sitAt){ n.fatigue = cl01(n.fatigue - (1.0 + (HM.tv && HM.sitAt === 'sofa' ? (HM.tv === 5 ? 1.5 : (HM.tv === 6 ? 0 : .6)) : 0)) * dt); } else n.fatigue = cl01(n.fatigue + .04 * mins * TR * (((game.clock / 60) % 24 >= 22) ? 1.6 : 1));
    if(HM.tv && HM.sitAt){ TAM().mood = cl01(TAM().mood + .1 * dt); TAM().lastCare = tamT(); }
  }
  if(!HM.act && !HM.menu) tamBehave(dt);
  lightTick(dt); busWatch(); licPhoneWatch(); cafePhoneWatch(); carGiftWatch();
  var mk = Math.floor(game.clock); if(mk !== HM.lastMin){ HM.lastMin = mk; topBar(); }
  if(game.clock >= 1500 && !HM.act && !HM.menu && !HM.fadeCb){ sayHm('Глаза слипаются... пора спать.', 2.5); doSleep(); }
  // ближайший предмет
  var near = null, bd = 1e9;
  if(!HM.act && !HM.menu && !HM.hwalk){ for(var j = 0; j < HOME_OBJS.length; j++){ var o = HOME_OBJS[j], d = Math.abs(HM.x - o.cx); if(d <= o.r && d < bd){ near = o; bd = d; } } }
  HM.near = HM.drag ? null : near;
  HM.saveT += dt; if(HM.saveT > 15){ HM.saveT = 0; save(); }
  homeSyncUI();
}
function homeSyncUI(){
  var n = game.needs, room = Math.max(0, Math.min(NRM - 1, HM.roomPage));
  var key = room + '|' + Math.floor(game.clock) + '|' + Math.round(n.hunger) + '|' + Math.round(n.thirst) + '|' + Math.round(n.fatigue) + '|' + Math.round(n.dirt || 0) + '|' + Math.round(TAM().mood) + '|' + Math.round(TAM().hp) + '|' + game.money;
  if(key !== HM.needKey){
    HM.needKey = key;
    var tv = tamVals(), rows = [['🍗', 'ГОЛОД', tv.food], ['💧', 'ЖАЖДА', tv.water], ['😴', 'ЭНЕРГИЯ', tv.energy], ['🧼', 'ГИГИЕНА', tv.clean], ['😺', 'НАСТР.', tv.mood], ['❤', 'ЗДОРОВЬЕ', tv.hp]], html = '';
    rows.forEach(function(r){ var vv = Math.round(r[2]); html += '<div class="nrow' + (vv < 20 ? ' crit' : '') + '"><span>' + r[0] + '</span><b>' + r[1] + '</b><div class="nbar"><i style="width:' + vv + '%;background:' + tamCol(vv) + '"></i></div></div>'; });
    $('hneeds').innerHTML = html;
    var dh = ''; for(var q = 0; q < NRM; q++) dh += '<i class="' + (q === room ? 'on' : '') + '"></i>'; $('hdots').innerHTML = dh; $('hnl').style.opacity = room > 0 ? 1 : .35; $('hnr').style.opacity = room < NRM - 1 ? 1 : .35;
    $('hroomlbl').textContent = RNAME[room];
    var dc = dreamCost(), pc = dreamPct();
    $('hdream').innerHTML = '<div style="font-size:.8em;color:#c8b898">🎮 МЕЧТА</div><div style="font-size:.78em;color:#ffd890">PS5 + GTA 6</div><div class="nbar" style="margin:.2em 0"><i style="width:' + pc + '%;background:#c87838"></i></div><div style="font-size:.78em;color:#f0e4c8">' + Math.min(game.money, dc) + '/' + dc + ' ◈</div>';
  }
  $('hren').style.display = 'block'; dbSync();
  var o2 = HM.near, lab = o2 ? o2.label() : '', lk = o2 ? o2.id + lab : '';
  if(lk !== HM.lblKey){ HM.lblKey = lk; var hb = $('hact'); hb.textContent = lab; hb.style.display = lab ? 'block' : 'none'; }
}
function homeTap(e){
  if(game.phase !== 'home' || homeCapture()) return;
  var r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width, sy = (e.clientY - r.top) * H / r.height, wx = HM.camX + px / HV_SC, py = (sy - HV_T) / HV_SC + HV_Y0;
  if(sy < HV_T || sy > HV_T + HV_H) return;
  // Тап по предмету сразу запускает его действие — как нажатие на объект в баре.
  for(var i = 0; i < HOME_OBJS.length; i++){
    var o = HOME_OBJS[i], hl = o.hl;
    if(wx >= hl[0] - 6 && wx <= hl[0] + hl[2] + 6 && py >= hl[1] - 6 && py <= hl[1] + hl[3] + 6){
      HM.x = o.cx; HM.near = o; HM.sitAt = null; HM.mode = 'stand';
      o.act(); homeSyncUI(); return;
    }
  }
}
function homeSetRoom(next){
  next = Math.max(0, Math.min(NRM - 1, next));
  if(next === HM.roomPage) return false;
  HM.roomPage = next; HM.x = next * RW + RW * .5;
  HM.sitAt = null; HM.mode = 'stand'; HM.near = null; HM.needKey = ''; HM.say = ''; HM.sayT = 0;
  tone(420 + next * 65, .045, 'triangle', .025); homeSyncUI();
  return true;
}
function homeChangeRoom(dir){
  if(game.phase !== 'home' || homeCapture()) return false;
  return homeSetRoom(HM.roomPage + dir);
}
(function(){
  var u = $('ui'), d = document.createElement('div'); d.id = 'homeui';
  d.innerHTML = '<div id="hneeds"></div><div id="hroomlbl"></div><div id="hdream"></div><button id="hren">🎨 Ремонт</button><div id="hpanel"><div id="hactw"><button class="bt p" id="hact"></button></div><div id="hnav"><button id="hnl" class="hnb">◀</button><div id="hdots"></div><button id="hnr" class="hnb">▶</button></div><div id="hmovehint">Свайпай по комнате или жми стрелки</div></div><div id="hmenu"></div>';
  u.appendChild(d);
  $('hren').addEventListener('click', function(){ if(game.phase === 'home' && !homeCapture()){ au(); sClick(); openDecor(); } });
  $('hnl').addEventListener('click', function(){ au(); homeChangeRoom(-1); });
  $('hnr').addEventListener('click', function(){ au(); homeChangeRoom(1); });
  $('hact').addEventListener('click', function(){ if(game.phase === 'home' && HM.near && !homeCapture()){ au(); sClick(); HM.near.act(); homeSyncUI(); } });
  var hs = null;
  function endDrag(e, cancel){
    if(!hs) return; var s = hs; hs = null;
    if(s.drag){
      HM.drag = false; var k = HV_VW / cv.getBoundingClientRect().width, proj = HM.camX - s.v * 180 * k;
      var pg = s.page, bd = 1e9; for(var pp = Math.max(0, s.page - 1); pp <= Math.min(NRM - 1, s.page + 1); pp++){ var dd = Math.abs(camFor(pp) - proj); if(dd < bd){ bd = dd; pg = pp; } }
      HM.roomPage = s.page; homeSetRoom(pg); if(pg === s.page) HM.needKey = '';
    }else if(!cancel && game.phase === 'home' && Math.abs(e.clientX - s.x) < 18 && Math.abs(e.clientY - s.y) < 18){
      homeTap({clientX: e.clientX, clientY: e.clientY});
    }
  }
  cv.addEventListener('pointerdown', function(e){
    if(game.phase === 'home'){
      if(homeCapture()) return;
      hs = {x: e.clientX, y: e.clientY, cam: HM.camX, page: HM.roomPage, lx: e.clientX, lt: performance.now(), v: 0, drag: false};
    }else if(game.phase === 'drive') driveTap(e, true);
    else if(game.phase === 'exam') examTap(e);
  });
  cv.addEventListener('pointermove', function(e){
    if(game.phase !== 'home' || !hs || homeCapture()) return;
    var dx = e.clientX - hs.x, dy = e.clientY - hs.y;
    if(!hs.drag && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)){ hs.drag = true; HM.drag = true; HM.near = null; }
    if(hs.drag){
      var k = HV_VW / cv.getBoundingClientRect().width, now = performance.now(), mx = WORLD - HV_VW, nc = hs.cam - dx * k;
      if(nc < 0) nc *= .35; else if(nc > mx) nc = mx + (nc - mx) * .35;
      HM.camX = nc; var dt = now - hs.lt; if(dt > 0) hs.v = hs.v * .6 + ((e.clientX - hs.lx) / dt) * .4; hs.lx = e.clientX; hs.lt = now;
    }
  });
  cv.addEventListener('pointerup', function(e){ endDrag(e, false); if(game.phase === 'drive') driveTap(null, false); });
  cv.addEventListener('pointercancel', function(e){ endDrag(e, true); if(game.phase === 'drive') driveTap(null, false); });
  window.addEventListener('keydown', function(e){
    if(game.phase !== 'home') return;
    if(e.code === 'ArrowLeft' || e.code === 'KeyA') homeChangeRoom(-1);
    else if(e.code === 'ArrowRight' || e.code === 'KeyD') homeChangeRoom(1);
    else if((e.code === 'KeyE' || e.code === 'Enter') && HM.near && !homeCapture()){ HM.near.act(); homeSyncUI(); }
  });
})();

