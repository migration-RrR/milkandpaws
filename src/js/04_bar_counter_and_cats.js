/* ===== БАР: стойка ===== */
function counterBar(){
  var g = ctx.createLinearGradient(0, 335, 0, 466);
  g.addColorStop(0, '#7a4e28'); g.addColorStop(.1, '#6a4222'); g.addColorStop(.9, '#7e5028'); g.addColorStop(1, '#5a3818');
  ctx.fillStyle = g; ctx.fillRect(0, 335, W, 131);
  var i, k;
  for(i = 0; i < 5; i++){
    var gy = 352 + i*24; R('rgba(40,22,8,.35)', 0, gy, W, 1); R('rgba(255,210,150,.07)', 0, gy + 1, W, 1);
    for(k = 0; k < 3; k++) R('rgba(40,22,8,.18)', ((i*97 + k*131) % 300) + 10, gy + 6, 26 + k*10, 1);
  }
  ctx.fillStyle = 'rgba(255,225,170,.07)'; ctx.beginPath(); ctx.moveTo(40, 335); ctx.lineTo(110, 335); ctx.lineTo(60, 466); ctx.lineTo(0, 466); ctx.fill();
  var sh = ctx.createLinearGradient(0, 335, 0, 350); sh.addColorStop(0, 'rgba(0,0,0,.4)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 335, W, 15);
  R('rgba(255,215,160,.35)', 0, 335, W, 2);
  var pu = .5 + .5*Math.sin(game.time*4);
  for(i = 0; i < SLOTS.length; i++){
    var sx = SLOTS[i], on = game.active && game.active.slot === i && game.active.state === 'active';
    ctx.fillStyle = 'rgba(34,20,10,.55)'; rr(sx - 24, 345, 48, 20, 4); ctx.fill();
    ctx.strokeStyle = on ? 'rgba(255,216,144,1)' : 'rgba(195,145,90,.3)'; ctx.lineWidth = on ? 1.6 : 1; rr(sx - 22, 347, 44, 16, 3); ctx.stroke();
  }
  var gg = game.glass;
  if(game.upg.snacks > 0){
    R('rgba(0,0,0,.3)', 42, 421, 52, 4);
    ctx.fillStyle = '#d8c8ae'; ctx.beginPath(); ctx.ellipse(68, 414, 26, 11, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#6e4a2a'; ctx.beginPath(); ctx.ellipse(68, 412, 22, 8, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#e5a460'; ctx.fillRect(62, 410, 6, 3); ctx.fillRect(72, 411, 5, 3);
    if(game.upg.snacks > 1){ R('#7aa0c0', 56, 408, 8, 3); R('#7aa0c0', 63, 407, 2, 5); }
    if(gg.needsSnack && !gg.snackGiven && game.active && game.active.state === 'active'){
      ctx.strokeStyle = 'rgba(255,216,144,' + (.5 + pu*.5) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(68, 413, 29, 14, 0, 0, 7); ctx.stroke();
    }
  }
  if(gg.needsDoc && !gg.docVerified && game.active && game.active.state === 'active'){
    var pl = Math.sin(game.time*6)*2;
    ctx.fillStyle = '#4a2620'; rr(116, 405 + pl, 42, 30, 3); ctx.fill();
    ctx.strokeStyle = '#d4a856'; ctx.lineWidth = 1.2; rr(118, 407 + pl, 38, 26, 2); ctx.stroke(); TX('ПАСПОРТ', 137, 420 + pl, 7, '#f0d890');
  }
  R('#a06a34', 0, 466, W, 4); R('#d09858', 0, 466, W, 1); R('#3a2410', 0, 470, W, 4);
  R('#c09050', 0, 335, 5, 139); R('#c09050', W - 5, 335, 5, 139); R('rgba(255,235,190,.4)', 0, 335, 1, 139);
  R('#150c06', 0, 474, W, 166); R('#0e0804', 6, 480, 348, 132); R('#2a1a0e', 8, 482, 344, 128);
  var lg = ctx.createLinearGradient(0, 484, 0, 560); lg.addColorStop(0, 'rgba(255,216,144,.28)'); lg.addColorStop(1, 'rgba(255,216,144,0)');
  ctx.fillStyle = lg; ctx.fillRect(10, 484, 214, 76);
  R('#ffd890', 12, 483, 210, 2);
  var vis = game.cleanGlasses - (game.drag.active && game.drag.type === 'clean_glass' ? 1 : 0); if(vis < 0) vis = 0;
  for(var row = 0; row < 2; row++){
    var sy = 546 + row*58;
    for(k = 0; k < 4; k++){ var idx = row*4 + k; cup(36 + k*50, sy - 22, 30, 42, idx < vis ? 'clean' : 'ghost'); }
    R('#8a5a2c', 14, sy, 206, 6); R('#c08848', 14, sy, 206, 1); R('#1a0f07', 14, sy + 6, 206, 2);
  }
  if(vis > 8) TX('+' + (vis - 8), 208, 500, 9, '#ffd890');
  R(game.cleanGlasses > 0 ? '#2d4a28' : '#5a2420', 14, 486, 84, 13); TX(game.cleanGlasses > 0 ? 'ЧИСТЫЕ ×' + game.cleanGlasses : 'ПУСТО!', 56, 492, 8, '#f0f4e8');
  if(game.cleanGlasses > 0 && game.active && game.active.state === 'active' && !gg.placed) TX('тащи стакан ↑', 168, 492, 8, 'rgba(255,216,144,' + (.5 + pu*.5) + ')');
  R('#2a2e34', 226, 482, 6, 128);
  var vd = game.dirtyGlasses;
  R('#2b2a2a', 236, 484, 112, 124);
  for(k = 0; k < Math.min(vd, 6); k++) cup(264 + (k % 3)*28, 566 - Math.floor(k / 3)*16, 22, 30, 'dirty');
  ctx.fillStyle = '#4a5a68'; ctx.beginPath(); ctx.moveTo(238, 560); ctx.lineTo(346, 560); ctx.lineTo(338, 606); ctx.lineTo(246, 606); ctx.closePath(); ctx.fill();
  R('#7a8a98', 236, 556, 112, 5); R('rgba(255,255,255,.12)', 244, 564, 4, 38);
  R('#5a2420', 238, 486, 100, 13); TX('ГРЯЗНЫЕ ×' + vd, 288, 492, 8, '#ffdcd6');
  if(vd > 0) TX('на кухню ▶', 292, 512, 8, 'rgba(255,170,140,.85)');
  R('#a8763e', 0, 612, W, 5); R('#d8a868', 0, 612, W, 1);
  R('#10090a', 0, 617, W, 23); for(i = 0; i < W; i += 40) R('#1c120a', i, 617, 1, 23);
}

function barrel(){
  var _bs = 1 + .1 * game.upg.barrel; ctx.save(); ctx.translate(338, 464); ctx.scale(_bs, _bs); ctx.translate(-338, -464);
  var bx = 276, by = 326, bw = 124, bh = 138;
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(bx+bw/2, by+bh+1, bw*.56, 9, 0, 0, 7); ctx.fill();
  var isPrem = game.upg.barrel > 0;
  var bgG = ctx.createLinearGradient(bx, by, bx+bw, by);
  bgG.addColorStop(0, isPrem ? '#3a210e' : '#2c1a0c');
  bgG.addColorStop(.35, isPrem ? '#643e1e' : '#4e3118');
  bgG.addColorStop(.7, isPrem ? '#4a2c14' : '#3d2511');
  bgG.addColorStop(1, '#1e1107');
  ctx.fillStyle = bgG;
  ctx.beginPath(); ctx.moveTo(bx+10, by); ctx.quadraticCurveTo(bx-14, by+bh/2, bx+10, by+bh); ctx.lineTo(bx+bw, by+bh); ctx.lineTo(bx+bw, by); ctx.fill();

  var hoopCol = isPrem ? '#9e763a' : '#4a443c';
  var hoops = [by+18, by+bh/2-4, by+bh-24];
  for(var i=0; i<hoops.length; i++){
    ctx.fillStyle = hoopCol; ctx.fillRect(bx+2, hoops[i], bw, 8);
  }

  ctx.fillStyle = '#5a381e'; ctx.beginPath(); ctx.ellipse(bx+bw/2, by+3, bw*.48, 6, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#2a1808'; ctx.lineWidth = 1.2; ctx.stroke();

  var gx = bx + 24, gy = by + 28, gw = 10, gh = 82;
  ctx.fillStyle = '#1a1008'; rr(gx-2, gy-2, gw+4, gh+4, 3); ctx.fill();
  ctx.fillStyle = 'rgba(200,220,230,.18)'; ctx.fillRect(gx, gy, gw, gh);
  var mH = Math.max(0, Math.min(1, game.milk)) * gh;
  if(mH > 0){
    ctx.fillStyle = game.milk < 0.2 ? '#e07060' : '#f5ecd8';
    ctx.fillRect(gx, gy + gh - mH, gw, mH);
  }
  ctx.strokeStyle = '#8a6838'; ctx.lineWidth = 1.2; ctx.strokeRect(gx, gy, gw, gh);

  ctx.restore();
  var nzCol = game.upg.nozzle > 0 ? '#c89850' : '#5a5448';
  ctx.fillStyle = nzCol; ctx.fillRect(NX-4, 372, bx-NX+10, 8); ctx.fillRect(NX-4, 372, 8, 30);
  ctx.fillStyle = '#8c382c'; ctx.fillRect(NX+22, 366, 12, 3.5); ctx.fillRect(NX+27, 366, 2.5, 7);
  ctx.fillStyle = '#3a3430'; ctx.fillRect(NX-6, 399, 12, 5);
}

function glass(x, y, w, h, lv, tilt, tg, foamLv, isSpecial, dec){
  if(foamLv == null) foamLv = 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  var hw = w/2, hh = h/2, ins = w*.08;
  var path = function(){
    ctx.beginPath(); ctx.moveTo(-hw, -hh); ctx.lineTo(hw, -hh); ctx.lineTo(hw-ins, hh); ctx.lineTo(-hw+ins, hh); ctx.closePath();
  };
  path(); ctx.fillStyle = 'rgba(140,160,170,.2)'; ctx.fill();
  if(lv > .002 || foamLv > .002){
    ctx.save(); path(); ctx.clip();
    var milkTop = hh - h*lv;
    if(lv > .002){
      ctx.fillStyle = isSpecial ? '#f5dfb4' : '#f5ecd8'; ctx.fillRect(-w, milkTop, w*2, h*2);
      ctx.fillStyle = isSpecial ? '#d8b478' : '#ddd0b0'; ctx.fillRect(-w, milkTop, w*2, Math.max(1, h*.04));
    }
    if(foamLv > .002){
      var foamH = h * foamLv;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(-w, milkTop - foamH, w*2, foamH + 1);
      ctx.fillStyle = 'rgba(220,210,195,.7)';
      for(var bx = -hw+4; bx < hw-2; bx += 5){
        ctx.beginPath(); ctx.arc(bx, milkTop - foamH + 2, 2, 0, 7); ctx.fill();
      }
    }
    if(dec){
      if(dec.temp > .6 && lv > .002){ ctx.fillStyle = 'rgba(255,170,90,' + Math.min(.2, (dec.temp - .6) * .5) + ')'; ctx.fillRect(-w, milkTop, w*2, h*2); }
      if(dec.honey > 0 && lv > .002){
        var hh2 = Math.min(h*.5, h*.07*dec.honey), hg = ctx.createLinearGradient(0, hh - hh2, 0, hh);
        hg.addColorStop(0, 'rgba(232,160,48,0)'); hg.addColorStop(1, 'rgba(214,140,30,.95)'); ctx.fillStyle = hg; ctx.fillRect(-w, hh - hh2, w*2, hh2 + 1);
      }
      if(dec.cin > 0){
        var ctop = milkTop - h * foamLv; ctx.fillStyle = '#8a4a1e';
        for(var ck = 0; ck < dec.cin * 4; ck++) ctx.fillRect(-hw + 3 + ((ck * 7) % Math.max(4, w - 6)), ctop + (ck % 2) * 1.5, 2, 1.5);
      }
      if(dec.temp < .4 && lv > .002){
        ctx.fillStyle = 'rgba(160,215,255,' + Math.min(.22, (.4 - dec.temp) * .6) + ')'; ctx.fillRect(-w, milkTop, w*2, h*2);
        for(var ik = 0; ik < 3; ik++){ ctx.fillStyle = 'rgba(210,240,255,.8)'; ctx.fillRect(-hw + 5 + ik * 8, milkTop - 3 - (ik & 1) * 2, 6, 6); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = .8; ctx.strokeRect(-hw + 5 + ik * 8, milkTop - 3 - (ik & 1) * 2, 6, 6); }
      }
    }
    ctx.restore();
  }
  path(); ctx.strokeStyle = '#d0c8b8'; ctx.lineWidth = Math.max(1, w*.06); ctx.stroke();
  if(tg != null){
    var ty = hh - h*tg;
    var curLv = lv + (foamLv*.5);
    var diff = Math.abs(curLv - tg);
    var zoneHalf = .055;
    var near = diff < zoneHalf;
    var bullseye = diff < .018;

    var zh = h * zoneHalf * 2;
    ctx.fillStyle = bullseye ? 'rgba(255,215,60,.35)' : (near ? 'rgba(120,220,120,.25)' : 'rgba(200,120,60,.12)');
    ctx.fillRect(-hw, ty - zh/2, w, zh);

    ctx.fillStyle = bullseye ? '#ffe860' : (near ? '#78c878' : '#c87838');
    ctx.fillRect(-hw-11, ty-2, 9, 4);
    ctx.strokeStyle = bullseye ? '#fff080' : (near ? 'rgba(120,230,120,.95)' : 'rgba(220,140,60,.9)');
    ctx.lineWidth = bullseye ? 2 : 1.2;
    ctx.setLineDash(bullseye ? [] : [2,2]);
    ctx.beginPath(); ctx.moveTo(-hw, ty); ctx.lineTo(hw, ty); ctx.stroke(); ctx.setLineDash([]);
  }
  ctx.restore();
}

function geo(c){
  var d = c.d, s = .76 * d.s, bw = 84 * s * (d.w || 1), bh = 108 * s, hw = 68 * s, hh = 58 * s;
  var bob = Math.sin(game.time * 2.4 + c.ph) * 1.2 + ((c.state === 'entering' || c.state === 'leaving') ? Math.sin(game.time * 14) * 2.5 : 0);
  var by = 345 - bh + bob;
  return {d: d, s: s, bw: bw, bh: bh, hw: hw, hh: hh, x: c.x, by: by, bx: c.x - bw/2, hx: c.x - hw/2, hy: by - hh + 12*s};
}

var SERIOUS = {martin:1, black:1, prof:1, charlie:1, cleo:1, felix:1, pirate:1, mao:1, timon:1};
function catLum(h){ return (parseInt(h.substr(1,2),16)*299 + parseInt(h.substr(3,2),16)*587 + parseInt(h.substr(5,2),16)*114) / 1000; }


/* ===== одежда для NPC-котов: полностью закрывает плечи и торс (у героя своя — heroDress) ===== */
/* пухлое тело: плечи у́же, живот выпирает (низ скрыт за стойкой) */
function fatPath(FW, B, y0, hh, r){
  hh = Math.max(hh, 42);
  ctx.beginPath(); ctx.moveTo(-FW + r, y0); ctx.lineTo(FW - r, y0); ctx.quadraticCurveTo(FW, y0, FW, y0 + r);
  ctx.bezierCurveTo(FW + B, y0 + 12, FW + B, y0 + 28, FW + B * .7, y0 + 38); ctx.lineTo(FW + B * .7, y0 + hh); ctx.lineTo(-FW - B * .7, y0 + hh); ctx.lineTo(-FW - B * .7, y0 + 38);
  ctx.bezierCurveTo(-FW - B, y0 + 28, -FW - B, y0 + 12, -FW, y0 + r); ctx.quadraticCurveTo(-FW, y0, -FW + r, y0); ctx.closePath();
}
function npcOutfit(k){
  var a = k.a, q = String(k.cl || '#777777'), h = (q.charCodeAt(1) * 7 + q.charCodeAt(3) * 3 + q.charCodeAt(5)) % 5;
  if(a === 'bow') return 5; if(a === 'tie') return 4; if(a === 'tophat' || a === 'patch') return 2; if(a === 'glasses') return 3;
  if(a === 'cap') return h % 2 ? 0 : 2; if(a === 'scarf') return h % 2 ? 1 : 2;
  return h;
}
function npcDress(k, by, ext, FW, B){
  ext = ext || 0; FW = FW || 12.5; B = B || 0;
  var c = k.cl || '#6a6a8a', d = k.cd || '#44445a', l = mixCol(c, '#ffffff', .32), ST = 'rgba(0,0,0,.4)', ty = npcOutfit(k);
  var hh = 26.5 + ext, wd = FW * 2, y0 = by + 1.5, yb = y0 + hh, u = FW / 12.5, i;
  ctx.lineJoin = 'round'; ctx.lineWidth = 1; ctx.strokeStyle = ST;
  // плечи и рукава: закрывают шерсть на плечах
  ctx.fillStyle = c;
  [-1, 1].forEach(function(m){ ctx.beginPath(); ctx.ellipse(m * (FW - 1.4), by + 9, 4.4 * Math.max(1, u * .9), 8.2, m * .14, 0, 7); ctx.fill(); ctx.stroke(); });
  ctx.fillStyle = c; if(B) fatPath(FW, B, y0, hh, 11); else rr(-FW, y0, wd, hh, FW * .78); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-FW + 3, by + 12, 2.5, 11);
  if(ty === 0){ // толстовка: капюшон, карман-кенгуру, шнурки
    ctx.fillStyle = d; ctx.beginPath(); ctx.ellipse(0, by + 6, 9.6 * u, 3.8, 0, 0, 7); ctx.fill();
    rr(-FW * .55, by + 16, FW * 1.1, 7.5, 3); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = l; ctx.beginPath(); ctx.moveTo(-3, by + 8); ctx.lineTo(-3.5, by + 14); ctx.moveTo(3, by + 8); ctx.lineTo(3.5, by + 14); ctx.stroke();
    ctx.fillStyle = l; ctx.fillRect(-FW + 1.5, yb - 3, wd - 3, 2.5);
  }else if(ty === 1){ // вязаный свитер: полоски, рубчатый воротник
    ctx.fillStyle = l; ctx.globalAlpha = .55; ctx.fillRect(-FW + 1.5, by + 12, wd - 3, 2); ctx.fillRect(-FW + 1.5, by + 17, wd - 3, 2); ctx.globalAlpha = 1;
    ctx.fillStyle = d; rr(-FW * .62, by + 4, FW * 1.24, 4.5, 2.2); ctx.fill(); rr(-FW + 1.5, yb - 4, wd - 3, 3.8, 1.8); ctx.fill();
  }else if(ty === 2){ // куртка: лацканы, молния, карман
    ctx.fillStyle = d; ctx.beginPath(); ctx.moveTo(-9 * u, by + 5); ctx.lineTo(-.6, by + 12); ctx.lineTo(-1.5, by + 4.5); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(9 * u, by + 5); ctx.lineTo(.6, by + 12); ctx.lineTo(1.5, by + 4.5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = l; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, by + 11); ctx.lineTo(0, yb - 1); ctx.stroke();
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(-1.6, by + 12, 3.2, 2);
    ctx.strokeStyle = ST; ctx.lineWidth = .9; ctx.strokeRect(FW * .3, by + 14, 5, 4);
    ctx.fillStyle = d; ctx.fillRect(-FW + 1, yb - 3, wd - 2, 2.5);
  }else if(ty === 3){ // жилетка поверх рубашки
    ctx.fillStyle = '#efe6d6'; ctx.beginPath(); ctx.moveTo(-5.5 * u, by + 2); ctx.lineTo(5.5 * u, by + 2); ctx.lineTo(0, by + 17); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = ST; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(-5.5 * u, by + 2); ctx.lineTo(0, by + 17); ctx.lineTo(5.5 * u, by + 2); ctx.moveTo(0, by + 17); ctx.lineTo(0, yb - 1); ctx.stroke();
    ctx.fillStyle = l; ctx.beginPath(); ctx.arc(0, by + 20, 1.1, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, by + 24, 1.1, 0, 7); ctx.fill();
    ctx.fillStyle = '#efe6d6'; ctx.beginPath(); ctx.moveTo(-6 * u, by + 4); ctx.lineTo(0, by + 10); ctx.lineTo(-1.5, by + 5); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(6 * u, by + 4); ctx.lineTo(0, by + 10); ctx.lineTo(1.5, by + 5); ctx.closePath(); ctx.fill();
  }else if(ty === 4){ // рубашка с воротничком и пуговицами
    ctx.fillStyle = '#f2f0ea'; ctx.beginPath(); ctx.moveTo(-7 * u, by + 2.5); ctx.lineTo(0, by + 10); ctx.lineTo(-1.5, by + 2.5); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(7 * u, by + 2.5); ctx.lineTo(0, by + 10); ctx.lineTo(1.5, by + 2.5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = ST; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(0, by + 10); ctx.lineTo(0, yb - 1); ctx.stroke(); ctx.strokeRect(FW * .35, by + 13, 5, 5);
    ctx.fillStyle = l; for(i = 0; i < 3; i++){ ctx.beginPath(); ctx.arc(0, by + 14 + i * 5, .9, 0, 7); ctx.fill(); }
  }else{ // платье/блузка: рюшевый воротничок, поясок, фестончатый подол
    ctx.fillStyle = d; ctx.fillRect(-FW + 1, by + 17, wd - 2, 2.2);
    ctx.fillStyle = '#fff4ea'; for(i = -2; i <= 2; i++){ ctx.beginPath(); ctx.arc(i * 4.2 * u, by + 5.2 + Math.abs(i) * .5, 2.6, 0, 7); ctx.fill(); }
    ctx.fillStyle = l; for(i = -3; i <= 3; i++){ ctx.beginPath(); ctx.arc(i * 5.2 * u, yb - 1.8, 2.6, 0, 7); ctx.fill(); }
  }
}

/* ===== коты в баре: внешность как у героя и котов магазина, эмоции сохранены ===== */
function barK(d, bad){
  var p = d.p, ep = EAR_N, es = EYE_N;
  if(p === 'mao') ep = {in: 4, tx: 27, h: 14, out: 23, r: 3};
  if(bad){
    ep = {in: ep.in, tx: ep.tx + 8, h: Math.max(9, ep.h - 12), out: ep.out, r: ep.r};
    es = {rx: es.rx, ry: es.ry, pw: es.rx - 1, ph: es.ry - 1.2, rot: 0, hs: 1, lid: 0, lash: 0};
  }
  return {f: d.f, l: d.l, d: d.d, o: '#e5a055', cl: d.c, cd: d.cd, eye: d.eye, a: d.a, ac: d.ac, vp: d.vip ? p : '',
    p: d.vip ? 'striped' : p, nocl: !!d.vip || !!d.boss, ep: ep, es: es,
    earc: p === 'points' ? [d.d, d.d] : (p === 'moly' ? [d.d, d.f] : null), tt: (p === 'points' || p === 'moly') ? d.d : null};
}
function barCatFig(k, t, ph, o){
  var OL = 'rgba(18,9,4,.75)', sw = Math.sin(t * 1.8 + ph) * 5, bob = Math.sin(t * 2.2 + ph) * .6, ext = o.ext || 0;
  var brc = catLum(k.f) < 80 ? k.l : k.d;
  ctx.lineJoin = 'round';
  // хвост
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 8.5; ctx.beginPath(); ctx.moveTo(-18, -12); ctx.bezierCurveTo(-36, -10, -40 + sw, -26, -32 + sw, -40); ctx.stroke();
  ctx.strokeStyle = k.f; ctx.lineWidth = 6; ctx.stroke(); if(k.p === 'calico'){ ctx.save(); ctx.strokeStyle = k.o; ctx.setLineDash([11, 80]); ctx.lineDashOffset = -12; ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = k.tt || ((k.p === 'solid' || k.p === 'spotted') ? k.l : k.d); ctx.beginPath(); ctx.arc(-32 + sw, -40, 3.6, 0, 7); ctx.fill(); ctx.lineCap = 'butt'; ctx.restore();
  // тело: средней упитанности, низ спрятан за стойкой
  var by = -38 - bob, FW = 15, FB = 3;
  ctx.fillStyle = k.f; fatPath(FW, FB, by, 28 + ext, 12); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1.5; ctx.stroke();
  if(k.p === 'calico'){ ctx.save(); fatPath(FW, FB, by, 28 + ext, 12); ctx.clip(); ctx.fillStyle = k.d; ctx.fillRect(-FW, by - 2, 18, 14); ctx.fillStyle = k.o; ctx.beginPath(); ctx.ellipse(11, by + 20 + ext * .5, 10, 8, 0, 0, 7); ctx.fill(); ctx.restore(); }
  if(k.p === 'tuxedo'){ ctx.fillStyle = k.l; rr(-8, by + 6, 16, 20 + ext, 8); ctx.fill(); }
  if(k.p === 'striped'){ ctx.fillStyle = k.d; ctx.globalAlpha = .7; for(var i = 0; i < 3 + (ext > 12 ? 2 : 0); i++){ ctx.fillRect(-FW, by + 6 + i * 7, 4, 2.2); ctx.fillRect(FW - 4, by + 6 + i * 7, 4, 2.2); } ctx.globalAlpha = 1; }
  if(k.p === 'moly'){ ctx.save(); fatPath(FW, FB, by, 28 + ext, 12); ctx.clip(); ctx.fillStyle = k.d; ctx.beginPath(); ctx.ellipse(-8, by + 9, 7, 6, -.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(10, by + 17 + ext * .4, 8, 7, .3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(-5, by + 25 + ext * .5, 6, 5, 0, 0, 7); ctx.fill(); ctx.restore(); }
  if(k.vp){ ctx.fillStyle = k.vp === 'mia' ? k.l : 'rgba(190,186,180,.4)'; ctx.beginPath(); ctx.ellipse(0, by + 14 + ext * .4, 11, 12 + ext * .4, 0, 0, 7); ctx.fill(); }
  if(!k.nocl) npcDress(k, by, ext, FW, FB);
  // шарф / галстук
  if(k.a === 'scarf'){ ctx.fillStyle = k.ac; rr(-13, by - 1, 26, 7, 3); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = k.ac; rr(5, by + 4, 6, 13, 2); ctx.fill(); ctx.stroke(); }
  if(k.a === 'tie'){ ctx.fillStyle = k.ac; ctx.beginPath(); ctx.moveTo(0, by + 3); ctx.lineTo(-3.6, by + 8); ctx.lineTo(0, by + 22); ctx.lineTo(3.6, by + 8); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.stroke(); }
  // голова
  var hx = 0, hy = by - 13, hw = 40, hh = 31, fx = hx;
  [-1, 1].forEach(function(m){ drawEar(ctx, hx, hy, m, k.ep, k.earc ? k.earc[m < 0 ? 0 : 1] : k.f, OL); });
  if(k.vp === 'mia') [-1, 1].forEach(function(m){ ctx.strokeStyle = '#1e1008'; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx + m * (k.ep.tx + .5), hy - k.ep.h + 1); ctx.lineTo(hx + m * (k.ep.tx + 1.5), hy - k.ep.h - 5); ctx.stroke(); ctx.lineCap = 'butt'; });
  ctx.fillStyle = k.f; rr(hx - hw / 2, hy - hh / 2, hw, hh, 15); ctx.fill();
  var g = ctx.createLinearGradient(0, hy - hh / 2, 0, hy + hh / 2); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.14)'); ctx.fillStyle = g; ctx.fill();
  ctx.save(); rr(hx - hw / 2, hy - hh / 2, hw, hh, 15); ctx.clip();
  if(k.p === 'points'){ ctx.globalAlpha = .8; ctx.fillStyle = k.d; ctx.beginPath(); ctx.ellipse(fx, hy + 3, 12, 10, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  if(k.p === 'moly'){ ctx.fillStyle = k.d; ctx.beginPath(); ctx.ellipse(hx - 12, hy - 7, 9, 8.5, -.35, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx + 15, hy + 5, 4.5, 4, 0, 0, 7); ctx.fill(); }
  if(k.p === 'tuxedo'){ ctx.fillStyle = k.l; ctx.beginPath(); ctx.ellipse(fx, hy + 8, 9, 6.5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx, hy - 8); ctx.lineTo(fx - 3, hy + 3); ctx.lineTo(fx + 3, hy + 3); ctx.fill(); }
  else{ ctx.globalAlpha = .6; ctx.fillStyle = k.l; ctx.beginPath(); ctx.ellipse(fx, hy + 8, 9, 6, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  if(k.p === 'striped'){ ctx.fillStyle = k.d; ctx.globalAlpha = .7; ctx.fillRect(hx - 1, hy - 15, 2, 6); ctx.fillRect(hx - 5, hy - 15, 2, 4); ctx.fillRect(hx + 3, hy - 15, 2, 4); ctx.fillRect(hx - 19, hy - 1, 5, 1.6); ctx.fillRect(hx + 14, hy - 1, 5, 1.6); ctx.globalAlpha = 1; }
  if(k.p === 'calico'){ ctx.fillStyle = k.d; ctx.beginPath(); ctx.ellipse(hx - 13, hy - 9, 11, 9, -.3, 0, 7); ctx.fill(); ctx.fillStyle = k.o; ctx.beginPath(); ctx.ellipse(hx + 13, hy - 8, 10, 8, .3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx + 2, hy - 14, 4, 3, 0, 0, 7); ctx.fill(); }
  if(k.p === 'spotted'){ ctx.fillStyle = k.d; ctx.globalAlpha = .55; ctx.beginPath(); ctx.ellipse(hx - 11, hy - 8, 5, 4, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx + 12, hy - 6, 4, 3.4, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore();
  rr(hx - hw / 2, hy - hh / 2, hw, hh, 15); ctx.strokeStyle = OL; ctx.lineWidth = 1.5; ctx.stroke();
  if(k.ep && k.ep.fold > .5) [-1, 1].forEach(function(m){ drawFoldFlap(ctx, hx, hy, m, k.earc ? k.earc[m < 0 ? 0 : 1] : k.f, OL); });
  // румянец (сильнее, когда мурлычет)
  ctx.fillStyle = 'rgba(255,120,145,' + (o.happy ? .58 : .4) + ')'; ctx.beginPath(); ctx.ellipse(fx - 13, hy + 5, 4, 2.6, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx + 13, hy + 5, 4, 2.6, 0, 0, 7); ctx.fill();
  // глаза: радость (∩), моргание/глоток (∪), испуг (огромные зрачки)
  var ey = hy - 1, shut = !o.bad && (o.shut || (!o.still && Math.sin(t * .8 + ph * 2) > .965));
  [fx - 8, fx + 8].forEach(function(e, ei){
    if(o.happy){ ctx.strokeStyle = brc; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(e - 4, ey + 1.5); ctx.quadraticCurveTo(e, ey - 4.5, e + 4, ey + 1.5); ctx.stroke(); ctx.lineCap = 'butt'; return; }
    drawEye(ctx, e, ey, ei ? 1 : -1, k.es, k.eye, shut, brc, k.f);
  });
  if(o.ser && !o.bad && !o.happy){ ctx.strokeStyle = brc; ctx.lineWidth = 1.5; ctx.lineCap = 'round'; [-1, 1].forEach(function(m){ var e = fx + m * 8; ctx.beginPath(); ctx.moveTo(e + m * 5.5, ey - 8); ctx.lineTo(e - m * 4.5, ey - 5.2); ctx.stroke(); }); ctx.lineCap = 'butt'; }
  if(o.bad){ ctx.fillStyle = 'rgba(140,200,255,.9)'; ctx.beginPath(); ctx.ellipse(hx + hw / 2 + 1, hy - 6, 1.4, 2.2, 0, 0, 7); ctx.fill(); }
  // нос, рот, усы
  ctx.fillStyle = '#d87888'; ctx.beginPath(); ctx.moveTo(fx - 2, hy + 4); ctx.lineTo(fx + 2, hy + 4); ctx.lineTo(fx, hy + 7); ctx.fill();
  ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 1; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(fx, hy + 7); ctx.lineTo(fx, hy + 8.5);
  if(o.ser){ ctx.moveTo(fx - 3, hy + 10); ctx.quadraticCurveTo(fx, hy + 8.4, fx + 3, hy + 10); }
  else{ ctx.moveTo(fx, hy + 8.5); ctx.quadraticCurveTo(fx - 2.2, hy + 11, fx - 4, hy + 8.5); ctx.moveTo(fx, hy + 8.5); ctx.quadraticCurveTo(fx + 2.2, hy + 11, fx + 4, hy + 8.5); }
  ctx.stroke();
  if(o.sip || o.bad){ ctx.fillStyle = '#7a2a30'; ctx.beginPath(); ctx.ellipse(fx, hy + 10.2, 1.8, 2.1, 0, 0, 7); ctx.fill(); }
  if(o.stache > 0){ ctx.globalAlpha = Math.min(1, o.stache); ctx.fillStyle = '#fffdf4'; ctx.beginPath(); ctx.ellipse(fx - 3.6, hy + 7.8, 3.4, 1.7, -.2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx + 3.6, hy + 7.8, 3.4, 1.7, .2, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.strokeStyle = catLum(k.f) < 90 ? 'rgba(240,236,226,.7)' : 'rgba(90,65,48,.55)'; ctx.lineWidth = .8;
  [-1, 1].forEach(function(m){ for(var q = 0; q < 2; q++){ ctx.beginPath(); ctx.moveTo(fx + m * 6, hy + 6 + q * 2); ctx.lineTo(fx + m * 17, hy + 4 + q * 4); ctx.stroke(); } }); ctx.lineCap = 'butt';
  // аксессуары на голове
  if(k.a === 'cap'){ ctx.fillStyle = k.ac; rr(hx - 15, hy - 20, 30, 11, 5); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1.2; ctx.stroke(); ctx.fillStyle = '#2a180c'; ctx.fillRect(hx - 18, hy - 11, 36, 2.6); }
  if(k.a === 'bow'){ ctx.fillStyle = k.ac; ctx.beginPath(); ctx.moveTo(hx + 12, hy - 15); ctx.lineTo(hx + 20, hy - 20); ctx.lineTo(hx + 20, hy - 10); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(hx + 12, hy - 15); ctx.lineTo(hx + 4, hy - 20); ctx.lineTo(hx + 4, hy - 10); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.stroke(); }
  if(k.a === 'glasses'){ ctx.strokeStyle = k.ac; ctx.lineWidth = 1.5; [hx - 8, hx + 8].forEach(function(e){ ctx.beginPath(); ctx.arc(e, ey, 6.4, 0, 7); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(hx - 1.6, ey); ctx.lineTo(hx + 1.6, ey); ctx.stroke(); }
  if(k.a === 'patch'){ ctx.fillStyle = '#111'; rr(fx + 2.5, ey - 6.5, 11, 13, 3); ctx.fill(); ctx.strokeStyle = '#666'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(fx + 13, ey - 4); ctx.lineTo(hx + 19, hy - 9); ctx.moveTo(fx + 3, ey - 5); ctx.lineTo(hx - 17, hy - 13); ctx.stroke(); }
  if(k.a === 'tophat'){ ctx.fillStyle = k.ac; ctx.strokeStyle = OL; ctx.lineWidth = 1.2; rr(hx - 18, hy - 17, 36, 5, 2); ctx.fill(); ctx.stroke(); rr(hx - 12, hy - 35, 24, 19, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8a830'; ctx.fillRect(hx - 12, hy - 22, 24, 3.2); }
}

function drawCat(c, overrideCtx, ox, oy, scMult){
  if(!overrideCtx) overrideCtx = ctx;
  if(!ox) ox = 0; if(!oy) oy = 0; if(!scMult) scMult = 1;
  var X = overrideCtx, q = geo(c), d = q.d, s = q.s * scMult, x = ox || c.x, T = game.time;
  var ser = !!SERIOUS[d.id], bh = 108 * s, hh = 54 * s;
  var by = oy ? (oy + bh*.35) : (345 - bh + (Math.sin(T*2.4 + c.ph)*1.4 + ((c.state === 'entering' || c.state === 'leaving') ? Math.sin(T*14)*2.5 : 0)));
  var hy = by - hh + 16*s;

  if(!ox && c === game.active && !game.glass.serving){
    X.fillStyle = 'rgba(255,220,160,.22)';
    X.beginPath(); X.ellipse(x, by + bh*.4, 82*s*(d.w || 1)*.98, bh*.88, 0, 0, 7); X.fill();
  }

  // эмоции: оценка (радость / испуг), мурлыканье, глоток, молочные усы
  var rc = !ox && c.react > 0, happyR = rc && c.rr === 0, bad = rc && c.rr > 2;
  var purr = !ox && (c.purr > 0 || happyR);
  // та же голова, что у героя и котов магазина (1.75 = ширина старой головы 70 / 40); низ тела уходит под стойку
  var K = 1.75 * s, hc = by - 11*s, feet = hc + 51*K, ext = Math.max(0, (by + bh - feet) / K + 14);
  var sv = ctx; ctx = X;
  try{
    X.save(); X.translate(x, feet); X.scale(K, K);
    barCatFig(barK(d, bad), T, c.ph, {ext: ext, ser: ser, bad: bad, happy: purr, shut: !ox && !bad && !!c.sip, still: !!ox || bad, sip: !ox && !!c.sip, stache: ox ? 0 : (c.stache || 0)});
    X.restore();
  }finally{ ctx = sv; }

  if(!ox && !c.boss && (c.state === 'waiting' || c.state === 'active')){
    var pw = 48, px = x - pw/2, py = hy - 32;
    X.fillStyle = 'rgba(10,7,5,.8)'; X.beginPath(); X.roundRect(px - 2, py - 2, pw + 4, 8, 3); X.fill();
    X.fillStyle = c.pat > .5 ? '#78c878' : (c.pat > .25 ? '#e0a040' : '#e06060');
    X.beginPath(); X.roundRect(px, py, pw * Math.max(0, c.pat), 4, 1.5); X.fill();
  }
  if(!ox && d.vip && c.state !== 'leaving'){
    X.font = 'bold 10px "Courier New",monospace'; X.textAlign = 'center'; X.textBaseline = 'middle';
    X.fillStyle = 'rgba(10,7,5,.8)'; X.fillRect(x - 32, hy + hh + 6, 64, 13);
    X.fillStyle = '#ffd870'; X.fillText('⭐ ' + d.n.toUpperCase(), x, hy + hh + 12.5);
  }
  if(!ox && (c.critic || c.tim) && c.state !== 'leaving'){
    X.font = 'bold 10px "Courier New",monospace'; X.textAlign = 'center'; X.textBaseline = 'middle';
    X.fillStyle = 'rgba(10,7,5,.8)'; X.fillRect(x - 32, hy + hh + 6, 64, 13);
    X.fillStyle = '#ffd870'; X.fillText('📝 КРИТИК', x, hy + hh + 12.5);
  }
  if(!ox && c.boss && c.state !== 'leaving'){
    X.font = 'bold 10px "Courier New",monospace'; X.textAlign = 'center'; X.textBaseline = 'middle';
    X.fillStyle = 'rgba(10,7,5,.8)'; X.fillRect(x - 40, hy + hh + 6, 80, 13);
    X.fillStyle = '#ffd870'; X.fillText('🌙 МОЛЬКА', x, hy + hh + 12.5);
  }
}

/* старая отрисовка кота (больше не используется, можно удалить целиком) */
function drawCatOld(c, overrideCtx, ox, oy, scMult){
  if(!overrideCtx) overrideCtx = ctx;
  if(!ox) ox = 0; if(!oy) oy = 0; if(!scMult) scMult = 1;
  var X = overrideCtx, q = geo(c), d = q.d, s = q.s * scMult, x = ox || c.x, T = game.time;
  var ser = !!SERIOUS[d.id], OL = 'rgba(18,9,4,.6)', pts = d.p === 'points';
  var bw = 82 * s * (d.w || 1), bh = 108 * s, hw = 70 * s, hh = 54 * s;
  var by = oy ? (oy + bh*.35) : (345 - bh + (Math.sin(T*2.4 + c.ph)*1.4 + ((c.state === 'entering' || c.state === 'leaving') ? Math.sin(T*14)*2.5 : 0)));
  var bx = x - bw/2, hx = x - hw/2, hy = by - hh + 16*s;
  function RR(a, b, w, h, r){ X.beginPath(); X.roundRect(a, b, w, h, r); }

  if(!ox && c === game.active && !game.glass.serving){
    X.fillStyle = 'rgba(255,220,160,.22)';
    X.beginPath(); X.ellipse(x, by + bh*.4, bw*.98, bh*.88, 0, 0, 7); X.fill();
  }

  // хвост (качается)
  var sw = Math.sin(T*1.8 + c.ph) * (ser ? 5 : 9) * s, tx = bx - 18*s + sw*1.4, ty = by + bh*.18;
  X.strokeStyle = d.f; X.lineCap = 'round'; X.lineWidth = 12*s;
  X.beginPath(); X.moveTo(bx + 6*s, by + bh*.82); X.bezierCurveTo(bx - 26*s, by + bh*.8, bx - 30*s + sw, by + bh*.4, tx, ty); X.stroke();
  X.fillStyle = (d.p === 'striped' || pts || ser || d.vip) ? d.d : d.l; X.beginPath(); X.arc(tx, ty, 6*s, 0, 7); X.fill();
  X.lineCap = 'butt';

  // тело
  RR(bx, by, bw, bh, 26*s); X.fillStyle = d.f; X.fill();
  var bgd = X.createLinearGradient(0, by, 0, by + bh); bgd.addColorStop(0, 'rgba(255,255,255,.1)'); bgd.addColorStop(1, 'rgba(0,0,0,.24)');
  X.fillStyle = bgd; X.fill();
  if(d.p === 'tuxedo'){ X.fillStyle = d.l; RR(bx + bw*.2, by + bh*.2, bw*.6, bh*.75, 18*s); X.fill(); }
  if(d.p === 'striped'){
    X.fillStyle = d.d; X.globalAlpha = .75;
    for(var i=0; i<4; i++){ X.fillRect(bx + bw*.08, by + bh*(.18 + i*.18), bw*.3, 4.5*s); X.fillRect(bx + bw*.62, by + bh*(.18 + i*.18), bw*.3, 4.5*s); }
    X.globalAlpha = 1;
  }
  if(d.vip){
    X.save(); RR(bx, by, bw, bh, 26*s); X.clip();
    X.fillStyle = d.d; X.globalAlpha = d.p === 'mao' ? .6 : .5;
    for(var vi=0; vi<6; vi++){ X.fillRect(bx, by + bh*(.1 + vi*.14), bw*.3, 4.2*s); X.fillRect(bx + bw*.7, by + bh*(.1 + vi*.14), bw*.3, 4.2*s); }
    X.globalAlpha = 1;
    if(d.p === 'mia'){
      X.fillStyle = d.l; X.beginPath(); X.ellipse(x, by + bh*.3, bw*.27, bh*.3, 0, 0, 7); X.fill();
      X.beginPath(); X.ellipse(x, by + bh*.78, bw*.2, bh*.17, 0, 0, 7); X.fill();
    }else{
      X.fillStyle = 'rgba(190,186,180,.35)'; X.beginPath(); X.ellipse(x, by + bh*.42, bw*.24, bh*.34, 0, 0, 7); X.fill();
      X.fillStyle = d.d; X.globalAlpha = .5;
      for(vi=0; vi<4; vi++) X.fillRect(x - bw*.16, by + bh*(.2 + vi*.13), bw*.32, 3*s);
      X.globalAlpha = 1;
    }
    X.restore();
  }
  if(d.p === 'calico'){
    X.fillStyle = '#e5a055'; X.beginPath(); X.ellipse(bx + bw*.3, by + bh*.38, 17*s, 21*s, 0, 0, 7); X.fill();
    X.fillStyle = '#3a2e2a'; X.beginPath(); X.ellipse(bx + bw*.72, by + bh*.58, 15*s, 19*s, 0, 0, 7); X.fill();
  }
  if(d.p === 'spotted'){ X.save(); RR(bx, by, bw, bh, 26*s); X.clip(); X.fillStyle = d.d; X.globalAlpha = .7;
    [[.25,.3],[.7,.25],[.5,.55],[.2,.75],[.78,.7]].forEach(function(o){ X.beginPath(); X.ellipse(bx + bw*o[0], by + bh*o[1], 7*s, 6*s, 0, 0, 7); X.fill(); });
    X.globalAlpha = 1; X.restore(); }
  // лапки и небольшие задние ступни — силуэт становится более живым
  X.fillStyle = d.f;
  [-1,1].forEach(function(m){
    var px = x + m*bw*.29, py = by + bh*.88;
    X.beginPath(); X.ellipse(px, py + 3*s, 10*s, 13*s, m*.08, 0, 7); X.fill();
    X.strokeStyle = 'rgba(20,10,5,.22)'; X.lineWidth = 1*s;
    X.beginPath(); X.moveTo(px - 3*s, py + 4*s); X.lineTo(px - 3*s, py + 9*s); X.moveTo(px + 3*s, py + 4*s); X.lineTo(px + 3*s, py + 9*s); X.stroke();
  });
  RR(bx, by, bw, bh, 26*s); X.strokeStyle = OL; X.lineWidth = 1.6*s; X.stroke();

  // одежда
  if(!d.vip){
  RR(bx + 8*s, by + bh*.2, bw - 16*s, bh*.52, 16*s); X.fillStyle = d.c; X.fill();
  X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 1.2*s; X.stroke();
  X.fillStyle = d.cd; X.fillRect(bx + 8*s, by + bh*.2, bw - 16*s, 4*s);
  }
  if(ser && !d.vip){ X.fillStyle = 'rgba(0,0,0,.4)'; for(var k=0; k<3; k++){ X.beginPath(); X.arc(x, by + bh*(.36 + k*.1), 1.8*s, 0, 7); X.fill(); } }

  // реакция на оценку: счастье (прищур + мурлыканье) / испуг (прижатые уши, большие зрачки)
  var rc = !ox && c.react > 0, happyR = rc && c.rr === 0, bad = rc && c.rr > 2;

  // уши (за головой)
  var ec = pts ? d.d : d.f, twk = (!ox && Math.sin(T*.9 + c.ph*3) > .94) ? 3*s : 0;
  if(d.p !== 'mao') [-1, 1].forEach(function(m){
    var tipY = hy - (ser ? 22 : 20)*s + (m === 1 ? twk : 0) + (bad ? 15*s : 0), tipX = x + m*(hw/2 + (ser ? 0 : 3)*s + (bad ? 10*s : 0));
    X.fillStyle = ec; X.beginPath(); X.moveTo(x + m*(hw/2 - 8*s), hy + 6*s); X.lineTo(tipX, tipY); X.lineTo(x + m*(hw/2 - (ser ? 24 : 28)*s), hy + 2*s); X.closePath(); X.fill();
    X.strokeStyle = OL; X.lineWidth = 1.3*s; X.stroke();
    X.fillStyle = d.e; X.beginPath(); X.moveTo(x + m*(hw/2 - 11*s), hy + 3*s); X.lineTo(tipX - m*2*s, tipY + 7*s); X.lineTo(x + m*(hw/2 - 22*s), hy + 1*s); X.closePath(); X.fill();
  });

  if(d.p === 'mia'){
    [-1, 1].forEach(function(m){
      var tY = hy - 20*s + (m === 1 ? twk : 0) + (bad ? 15*s : 0), tX = x + m*(hw/2 + 3*s + (bad ? 10*s : 0));
      X.strokeStyle = '#1e1008'; X.lineWidth = 2.6*s; X.lineCap = 'round';
      X.beginPath(); X.moveTo(tX, tY + 2*s); X.lineTo(tX + m*2.5*s, tY - 10*s); X.stroke(); X.lineCap = 'butt';
    });
  }
  if(d.p === 'mao'){
    [-1, 1].forEach(function(m){
      var ax = x + m*(hw/2 - 6*s), ay = hy + 4*s + (bad ? 4*s : 0);
      X.fillStyle = d.f; X.beginPath(); X.moveTo(ax - m*14*s, ay + 2*s); X.quadraticCurveTo(ax - m*8*s, ay - 15*s, ax + m*6*s, ay - 7*s);
      X.quadraticCurveTo(ax + m*12*s, ay + 1*s, ax + m*7*s, ay + 11*s); X.lineTo(ax - m*10*s, ay + 9*s); X.closePath(); X.fill();
      X.strokeStyle = OL; X.lineWidth = 1.3*s; X.stroke();
      X.fillStyle = d.d; X.globalAlpha = .55; X.beginPath(); X.moveTo(ax - m*8*s, ay + 1*s); X.quadraticCurveTo(ax - m*4*s, ay - 8*s, ax + m*3*s, ay - 3*s);
      X.lineTo(ax - m*3*s, ay + 5*s); X.closePath(); X.fill(); X.globalAlpha = 1;
    });
  }

  // голова
  var hr = ser ? 22*s : 30*s;
  if(!ser){
    X.fillStyle = d.f;
    X.beginPath(); X.ellipse(hx + 3*s, hy + hh*.7, 11*s, 9*s, 0, 0, 7); X.fill();
    X.beginPath(); X.ellipse(hx + hw - 3*s, hy + hh*.7, 11*s, 9*s, 0, 0, 7); X.fill();
  }
  RR(hx, hy, hw, hh, hr); X.fillStyle = d.f; X.fill();
  var hg = X.createLinearGradient(0, hy, 0, hy + hh); hg.addColorStop(0, 'rgba(255,255,255,.12)'); hg.addColorStop(1, 'rgba(0,0,0,.14)');
  X.fillStyle = hg; X.fill();
  X.save(); RR(hx, hy, hw, hh, hr); X.clip();
  var mzY = hy + hh*.72;
  if(pts){ X.globalAlpha = .8; X.fillStyle = d.d; X.beginPath(); X.ellipse(x, hy + hh*.6, 20*s, 17*s, 0, 0, 7); X.fill(); X.globalAlpha = 1; }
  else if(d.p === 'tuxedo'){
    X.fillStyle = d.l; X.beginPath(); X.ellipse(x, mzY, 16*s, 11*s, 0, 0, 7); X.fill();
    X.beginPath(); X.moveTo(x, hy + hh*.2); X.lineTo(x - 5*s, mzY - 4*s); X.lineTo(x + 5*s, mzY - 4*s); X.closePath(); X.fill();
  }else{ X.globalAlpha = .55; X.fillStyle = d.l; X.beginPath(); X.ellipse(x, mzY, 15*s, 10*s, 0, 0, 7); X.fill(); X.globalAlpha = 1; }
  if(d.p === 'striped'){
    X.globalAlpha = .7; X.fillStyle = d.d;
    X.fillRect(x - 1.2*s, hy + 2*s, 2.4*s, 10*s); X.fillRect(x - 7*s, hy + 2*s, 2.4*s, 7*s); X.fillRect(x + 4.6*s, hy + 2*s, 2.4*s, 7*s);
    X.fillRect(hx + 2*s, hy + hh*.5, 8*s, 2*s); X.fillRect(hx + 2*s, hy + hh*.58, 7*s, 2*s);
    X.fillRect(hx + hw - 10*s, hy + hh*.5, 8*s, 2*s); X.fillRect(hx + hw - 9*s, hy + hh*.58, 7*s, 2*s);
    X.globalAlpha = 1;
  }
  if(d.vip){
    X.globalAlpha = .8; X.fillStyle = d.d;
    X.fillRect(x - 1.4*s, hy + 1*s, 2.8*s, 13*s); X.fillRect(x - 8*s, hy + 1*s, 2.4*s, 10*s); X.fillRect(x + 5.6*s, hy + 1*s, 2.4*s, 10*s);
    X.fillRect(x - 14*s, hy + 3*s, 2*s, 7*s); X.fillRect(x + 12*s, hy + 3*s, 2*s, 7*s);
    X.fillRect(hx + 2*s, hy + hh*.5, 9*s, 2*s); X.fillRect(hx + 2*s, hy + hh*.58, 8*s, 2*s);
    X.fillRect(hx + hw - 11*s, hy + hh*.5, 9*s, 2*s); X.fillRect(hx + hw - 10*s, hy + hh*.58, 8*s, 2*s);
    X.globalAlpha = 1;
    if(d.p === 'mia'){
      X.fillStyle = '#f6eee2';
      X.beginPath(); X.ellipse(x, mzY + 3*s, 14*s, 10*s, 0, 0, 7); X.fill();
      X.beginPath(); X.ellipse(x - 9*s, mzY, 8*s, 7*s, 0, 0, 7); X.fill();
      X.beginPath(); X.ellipse(x + 9*s, mzY, 8*s, 7*s, 0, 0, 7); X.fill();
    }else{
      X.fillStyle = 'rgba(205,200,195,.6)';
      X.beginPath(); X.ellipse(x - 8*s, mzY, 8*s, 7*s, 0, 0, 7); X.fill();
      X.beginPath(); X.ellipse(x + 8*s, mzY, 8*s, 7*s, 0, 0, 7); X.fill();
    }
  }
  if(d.p === 'calico'){
    X.fillStyle = '#e5a055'; X.beginPath(); X.ellipse(hx + hw*.26, hy + hh*.28, 13*s, 11*s, 0, 0, 7); X.fill();
    X.fillStyle = '#3a2e2a'; X.beginPath(); X.ellipse(hx + hw*.78, hy + hh*.3, 11*s, 9*s, 0, 0, 7); X.fill();
  }
  X.restore();
  RR(hx, hy, hw, hh, hr); X.strokeStyle = OL; X.lineWidth = 1.4*s; X.stroke();

  // румянец (милые)
  var purr = !ox && (c.purr > 0 || happyR);
  if(!ser || happyR){
    X.fillStyle = 'rgba(255,120,145,' + (purr ? .55 : .38) + ')';
    X.beginPath(); X.ellipse(hx + hw*.2, hy + hh*.64, 7*s, 4.5*s, 0, 0, 7); X.fill();
    X.beginPath(); X.ellipse(hx + hw*.8, hy + hh*.64, 7*s, 4.5*s, 0, 0, 7); X.fill();
  }

  // глаза
  var ey = hy + hh*(ser ? .44 : .46), exl = hx + hw*.28, exr = hx + hw*.72;
  var blink = !bad && !ox && (c.sip || c.purr > 0 || happyR || Math.sin(T*.8 + c.ph) > .97);
  if(blink){
    X.strokeStyle = d.d; X.lineWidth = 2.5*s; X.lineCap = 'round'; X.beginPath();
    var cy = ey + (purr ? -5 : 4)*s;
    [exl, exr].forEach(function(e){ X.moveTo(e - 6*s, ey); X.quadraticCurveTo(e, cy, e + 6*s, ey); });
    X.stroke(); X.lineCap = 'butt';
  }else if(ser){
    var brc = catLum(d.f) < 80 ? d.l : d.d;
    [exl, exr].forEach(function(e, i){
      var m = i ? 1 : -1;
      X.save(); X.beginPath(); X.ellipse(e, ey, 7.5*s, 6*s, 0, 0, 7); X.clip();
      X.fillStyle = '#f2eee0'; X.fillRect(e - 9*s, ey - 7*s, 18*s, 14*s);
      X.fillStyle = d.eye; X.beginPath(); X.arc(e, ey, 5*s, 0, 7); X.fill();
      X.fillStyle = '#0a0705'; X.beginPath(); X.ellipse(e, ey, (bad ? 4.4 : 1.7)*s, 4.6*s, 0, 0, 7); X.fill();
      X.fillStyle = 'rgba(255,255,255,.9)'; X.fillRect(e - 3*s, ey - 3.5*s, 1.8*s, 1.8*s);
      X.fillStyle = d.f; X.fillRect(e - 9*s, ey - 7*s, 18*s, bad ? 2*s : 6*s);
      X.restore();
      X.strokeStyle = 'rgba(10,5,2,.85)'; X.lineWidth = 1.6*s; X.beginPath(); X.moveTo(e - 7.5*s, ey - 1*s); X.lineTo(e + 7.5*s, ey - 1*s); X.stroke();
      X.strokeStyle = brc; X.lineWidth = 2.2*s; X.lineCap = 'round'; X.beginPath(); X.moveTo(e + m*8*s, ey - (bad ? 12 : 10)*s); X.lineTo(e - m*7*s, ey - (bad ? 9 : 6.5)*s); X.stroke(); X.lineCap = 'butt';
    });
  }else{
    [exl, exr].forEach(function(e){
      X.fillStyle = '#1a0f0a'; X.beginPath(); X.ellipse(e, ey, 8*s, 10*s, 0, 0, 7); X.fill();
      X.fillStyle = d.eye; X.beginPath(); X.ellipse(e, ey + .5*s, 7*s, 9*s, 0, 0, 7); X.fill();
      X.fillStyle = '#0a0705'; X.beginPath(); X.ellipse(e, ey + 1*s, (bad ? 6.3 : 4.2)*s, (bad ? 8.3 : 6.4)*s, 0, 0, 7); X.fill();
      X.fillStyle = 'rgba(255,255,255,.22)'; X.beginPath(); X.ellipse(e, ey + 6*s, 4*s, 1.6*s, 0, 0, 7); X.fill();
      X.fillStyle = '#ffffff'; X.beginPath(); X.arc(e - 2.4*s, ey - 3.2*s, 2.6*s, 0, 7); X.arc(e + 2.4*s, ey + 3*s, 1.3*s, 0, 7); X.fill();
    });
  }
  if(bad){
    X.fillStyle = 'rgba(140,200,255,.9)'; X.beginPath(); X.ellipse(hx + hw + 2*s, hy + 8*s, 2.4*s, 3.6*s, 0, 0, 7); X.fill();
  }

  // нос, рот, усы
  X.fillStyle = d.nose; X.beginPath(); X.moveTo(x - 3*s, hy + hh*.6); X.lineTo(x + 3*s, hy + hh*.6); X.lineTo(x, hy + hh*.67); X.closePath(); X.fill();
  X.strokeStyle = '#3a2414'; X.lineWidth = 1.3*s; X.lineCap = 'round'; X.beginPath();
  X.moveTo(x, hy + hh*.67); X.lineTo(x, hy + hh*.71);
  if(ser){ X.moveTo(x - 5*s, hy + hh*.76); X.quadraticCurveTo(x, hy + hh*.72, x + 5*s, hy + hh*.76); }
  else{ X.moveTo(x, hy + hh*.71); X.quadraticCurveTo(x - 3.5*s, hy + hh*.8, x - 6*s, hy + hh*.71); X.moveTo(x, hy + hh*.71); X.quadraticCurveTo(x + 3.5*s, hy + hh*.8, x + 6*s, hy + hh*.71); }
  X.stroke(); X.lineCap = 'butt';
  // маленькие точки усов и мягкие брови добавляют мордочке выразительности
  X.fillStyle = 'rgba(35,20,15,.48)';
  [-1,1].forEach(function(m){
    X.beginPath(); X.arc(x + m*8*s, hy + hh*.65, 1.15*s, 0, 7); X.arc(x + m*12*s, hy + hh*.69, 1*s, 0, 7); X.fill();
  });
  if(!ser && !bad){
    X.strokeStyle = 'rgba(45,25,18,.38)'; X.lineWidth = 1.5*s; X.lineCap = 'round';
    X.beginPath(); X.moveTo(exl-6*s,ey-13*s); X.quadraticCurveTo(exl,ey-16*s,exl+5*s,ey-12*s); X.moveTo(exr-5*s,ey-12*s); X.quadraticCurveTo(exr,ey-16*s,exr+6*s,ey-13*s); X.stroke(); X.lineCap = 'butt';
  }
  if(!ox && (c.sip || bad)){ X.fillStyle = '#7a2a30'; X.beginPath(); X.ellipse(x, hy + hh*.77, 3*s, 3.4*s, 0, 0, 7); X.fill(); }
  if(!ox && c.stache > 0){
    X.globalAlpha = Math.min(1, c.stache); X.fillStyle = '#fffdf4';
    X.beginPath(); X.ellipse(x - 6*s, hy + hh*.7, 6*s, 3*s, -.2, 0, 7); X.fill();
    X.beginPath(); X.ellipse(x + 6*s, hy + hh*.7, 6*s, 3*s, .2, 0, 7); X.fill(); X.globalAlpha = 1;
  }
  X.strokeStyle = (catLum(d.f) < 90 || d.vip) ? 'rgba(240,236,226,.7)' : 'rgba(90,65,48,.55)'; X.lineWidth = 1*s;
  [-1, 1].forEach(function(m){
    for(var k=0; k<(ser ? 2 : 3); k++){ X.beginPath(); X.moveTo(x + m*9*s, hy + hh*(.66 + k*.05)); X.lineTo(x + m*(25 + k*1.5)*s, hy + hh*(.6 + k*.09)); X.stroke(); }
  });

  // аксессуары
  var a = d.a; X.fillStyle = d.ac;
  if(a === 'scarf'){
    X.beginPath(); X.roundRect(x - 24*s, by + 2*s, 48*s, 14*s, 6*s); X.fill();
    X.beginPath(); X.roundRect(x - 10*s, by + 14*s, 14*s, 28*s, 4*s); X.fill();
  }else if(a === 'cap'){
    X.beginPath(); X.roundRect(hx + 6*s, hy - 14*s, hw - 12*s, 16*s, 7*s); X.fill();
    X.fillStyle = '#2a180c'; X.fillRect(hx + 2*s, hy - 3.5*s, hw + 4*s, 4*s);
  }else if(a === 'tie'){
    X.beginPath(); X.moveTo(x, by + 6*s); X.lineTo(x - 7*s, by + 15*s); X.lineTo(x, by + 48*s); X.lineTo(x + 7*s, by + 15*s); X.fill();
  }else if(a === 'bow'){
    X.beginPath(); X.moveTo(x, by + 12*s); X.lineTo(x - 16*s, by + 3*s); X.lineTo(x - 16*s, by + 21*s);
    X.moveTo(x, by + 12*s); X.lineTo(x + 16*s, by + 3*s); X.lineTo(x + 16*s, by + 21*s); X.fill();
    X.beginPath(); X.arc(x, by + 12*s, 5*s, 0, 7); X.fill();
    X.fillStyle = 'rgba(255,255,255,.3)'; X.fillRect(x - 12*s, by + 7*s, 6*s, 2*s);
  }else if(a === 'glasses'){
    X.strokeStyle = '#3a2c20'; X.lineWidth = 2*s; X.beginPath();
    X.arc(exl, ey, 10*s, 0, 7); X.moveTo(exr + 10*s, ey); X.arc(exr, ey, 10*s, 0, 7);
    X.moveTo(exl + 10*s, ey); X.lineTo(exr - 10*s, ey); X.stroke();
    X.fillStyle = 'rgba(200,225,240,.18)'; X.beginPath(); X.arc(exl, ey, 10*s, 0, 7); X.arc(exr, ey, 10*s, 0, 7); X.fill();
  }else if(a === 'patch'){
    X.fillStyle = '#111'; X.fillRect(exr - 9*s, ey - 10*s, 18*s, 20*s);
    X.strokeStyle = '#666'; X.lineWidth = 1.5*s; X.beginPath(); X.moveTo(exr - 11*s, ey); X.lineTo(exr - 24*s, ey - 8*s); X.stroke();
  }else if(a === 'tophat'){
    X.fillStyle = d.ac; X.fillRect(hx + 5*s, hy - 12*s, hw - 10*s, 8*s); X.fillRect(hx + 14*s, hy - 36*s, hw - 28*s, 26*s);
    X.fillStyle = '#e8a830'; X.fillRect(hx + 14*s, hy - 15*s, hw - 28*s, 5*s);
  }

  if(!ox && (c.state === 'waiting' || c.state === 'active')){
    var pw = 48, px = x - pw/2, py = hy - 32;
    X.fillStyle = 'rgba(10,7,5,.8)'; X.beginPath(); X.roundRect(px - 2, py - 2, pw + 4, 8, 3); X.fill();
    X.fillStyle = c.pat > .5 ? '#78c878' : (c.pat > .25 ? '#e0a040' : '#e06060');
    X.beginPath(); X.roundRect(px, py, pw * Math.max(0, c.pat), 4, 1.5); X.fill();
  }
  if(!ox && d.vip && c.state !== 'leaving'){
    X.font = 'bold 10px "Courier New",monospace'; X.textAlign = 'center'; X.textBaseline = 'middle';
    X.fillStyle = 'rgba(10,7,5,.8)'; X.fillRect(x - 32, hy + hh + 6, 64, 13);
    X.fillStyle = '#ffd870'; X.fillText('⭐ ' + d.n.toUpperCase(), x, hy + hh + 12.5);
  }
  if(!ox && (c.critic || c.tim) && c.state !== 'leaving'){
    X.font = 'bold 10px "Courier New",monospace'; X.textAlign = 'center'; X.textBaseline = 'middle';
    X.fillStyle = 'rgba(10,7,5,.8)'; X.fillRect(x - 32, hy + hh + 6, 64, 13);
    X.fillStyle = '#ffd870'; X.fillText('📝 КРИТИК', x, hy + hh + 12.5);
  }
}

function hands(c){
  if(c.state === 'entering' || c.state === 'leaving') return;
  var q = geo(c), s = q.s, x = c.x, has = c.state === 'drinking' || c.state === 'sitting', d = q.d;
  var gx = x, gy = 348;
  if(has){ gx = x; gy = 348 + (q.hy + q.hh*.8 - 348)*c.lift; }
  var sy = q.by + 26*s, shx = 24*s, hxs = has ? [gx - 14, gx + 14] : [x - 26*s, x + 26*s], hy = has ? gy + 4 : 344;
  var pc = d.p === 'points' ? d.d : d.f, slc = (d.vip || d.boss) ? d.f : (d.c || d.f);
  ctx.lineCap = 'round';
  [-1, 1].forEach(function(m, i){
    var ax = x + m*shx, ex = ax + (hxs[i] - ax)*.5, ey2 = sy + (hy - sy)*.5;
    ctx.strokeStyle = 'rgba(18,9,4,.75)'; ctx.lineWidth = 10*s + 2.6; ctx.beginPath(); ctx.moveTo(ax, sy); ctx.lineTo(hxs[i], hy); ctx.stroke();
    ctx.strokeStyle = d.f; ctx.lineWidth = 10*s; ctx.beginPath(); ctx.moveTo(ax, sy); ctx.lineTo(hxs[i], hy); ctx.stroke();
    ctx.strokeStyle = slc; ctx.lineWidth = 10.6*s; ctx.beginPath(); ctx.moveTo(ax, sy); ctx.lineTo(ex, ey2); ctx.stroke();
  });
  ctx.lineCap = 'butt';
  if(has) glass(gx, gy, 26, 36, c.cup, 0, null, c.cupFoam || 0, c.isSpecial);
  if(has && c.gotSnack){
    ctx.fillStyle = '#d8c8ae'; ctx.beginPath(); ctx.ellipse(x + 26, 352, 12, 5, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#c47d44'; ctx.beginPath(); ctx.arc(x + 24, 350, 3, 0, 7); ctx.arc(x + 29, 351, 2.5, 0, 7); ctx.fill();
  }
  ctx.fillStyle = pc; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1;
  for(var i=0; i<hxs.length; i++){
    ctx.beginPath(); ctx.arc(hxs[i], hy, 6*s + 1, 0, 7); ctx.fill(); ctx.stroke();
  }
}

function bubble(c){
  if(!c.bub || c.talk) return;
  var q = geo(c), p = 7, lh = 13, bottom = q.hy - 30;
  var plates = tutEl.style.display === 'block' ? 172 : (evtT > 0 ? 130 : 78);
  var maxLines = Math.max(1, Math.floor((bottom - plates - p*2) / lh));
  ctx.font = 'bold 11px "Courier New",monospace';
  function wrap(mw){
    var ws = c.bub.split(' '), L = [], cur = '';
    for(var i = 0; i < ws.length; i++){
      var t = cur ? cur + ' ' + ws[i] : ws[i];
      if(ctx.measureText(t).width > mw && cur){ L.push(cur); cur = ws[i]; } else cur = t;
    }
    if(cur) L.push(cur);
    return L;
  }
  var maxW = 150, L = wrap(maxW);
  while(L.length > maxLines && maxW < 240){ maxW += 20; L = wrap(maxW); }
  if(L.length > maxLines){
    L = L.slice(0, maxLines); var last = L[maxLines - 1];
    while(last.length > 1 && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
    L[maxLines - 1] = last + '…';
  }
  var tw = 0; for(var i = 0; i < L.length; i++) tw = Math.max(tw, ctx.measureText(L[i]).width);
  var bw = Math.min(W - 8, tw + p*2), bh = L.length*lh + p*2;
  var bx = Math.max(4, Math.min(W - bw - 4, c.x - bw/2)), by = Math.max(4, bottom - bh);
  var tb = Math.max(bx + 10, Math.min(bx + bw - 10, c.x));
  ctx.fillStyle = 'rgba(0,0,0,.45)'; rr(bx+2, by+2, bw, bh, 7); ctx.fill();
  ctx.fillStyle = '#f0e8d0'; ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 2; rr(bx, by, bw, bh, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tb - 6, by + bh - 1); ctx.lineTo(c.x, by + bh + 9); ctx.lineTo(tb + 6, by + bh - 1); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f0e8d0'; ctx.fillRect(tb - 5, by + bh - 3, 10, 4);
  ctx.fillStyle = '#1a1410'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  for(var i = 0; i < L.length; i++) ctx.fillText(L[i], bx + p, by + p + i*lh);
}

function wrapT(txt, x, y, mw, lh, sz, col){
  ctx.font = 'bold ' + sz + 'px "Courier New",monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col;
  var words = String(txt).split(' '), line = '', lines = [], i;
  for(i = 0; i < words.length; i++){
    var test = line ? line + ' ' + words[i] : words[i];
    if(ctx.measureText(test).width > mw && line){ lines.push(line); line = words[i]; } else line = test;
  }
  if(line) lines.push(line);
  for(i = 0; i < lines.length; i++) ctx.fillText(lines[i], x, y + i*lh);
  return y + lines.length*lh;
}
function drawSheriff(x, y, s, t, walk, f){
  var bob = walk ? Math.abs(Math.sin(t*14))*3 : Math.sin(t*3)*1;
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, bob + 1, 34, 7, 0, 0, 7); ctx.fill();
  // хвост
  ctx.strokeStyle = '#8a909a'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(24, -26); ctx.quadraticCurveTo(52, -34 + Math.sin(t*5)*5, 44, -62); ctx.stroke();
  ctx.strokeStyle = '#5a606a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(46, -50); ctx.lineTo(51, -52); ctx.stroke(); ctx.lineCap = 'butt';
  // ноги и сапоги
  var lw = walk ? Math.sin(t*14)*3 : 0;
  R('#1a2a4a', -17 + lw, -24, 12, 20); R('#1a2a4a', 5 - lw, -24, 12, 20);
  R('#1a1208', -19 + lw, -6, 16, 7); R('#1a1208', 3 - lw, -6, 16, 7);
  // тело
  ctx.fillStyle = '#2f4f80'; rr(-26, -70, 52, 50, 8); ctx.fill();
  ctx.fillStyle = '#4a70a8'; rr(-26, -70, 14, 50, 6); ctx.fill();
  R('#1a1208', -26, -34, 52, 6); R('#ffd040', -5, -35, 10, 8); R('#a07818', -3, -33, 6, 4);
  for(var b = 0; b < 3; b++){ ctx.fillStyle = '#ffd040'; ctx.beginPath(); ctx.arc(0, -64 + b*9, 1.8, 0, 7); ctx.fill(); }
  // значок-звезда
  ctx.fillStyle = '#ffd040'; ctx.strokeStyle = '#6a4a08'; ctx.lineWidth = 1; ctx.beginPath();
  for(var p = 0; p < 10; p++){ var ar = (p & 1) ? 3.6 : 8, aa = -Math.PI/2 + p*Math.PI/5; ctx.lineTo(-13 + Math.cos(aa)*ar, -56 + Math.sin(aa)*ar); }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // лапы
  R('#2f4f80', -34, -66, 10, 28); R('#a8aeb8', -34, -40, 10, 8);
  ctx.save(); ctx.translate(26, -64); ctx.rotate(-.9 + Math.sin(t*6)*.08); R('#2f4f80', 0, -4, 30, 9); R('#a8aeb8', 28, -5, 9, 11); R('#ffd8d8', 33, -2, 2, 2); ctx.restore();
  // голова
  ctx.fillStyle = '#a8aeb8'; ctx.beginPath(); ctx.moveTo(-23, -100); ctx.lineTo(-20, -126); ctx.lineTo(-6, -110); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(23, -100); ctx.lineTo(20, -126); ctx.lineTo(6, -110); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8a8b0'; ctx.beginPath(); ctx.moveTo(-19, -105); ctx.lineTo(-18, -118); ctx.lineTo(-11, -109); ctx.fill(); ctx.beginPath(); ctx.moveTo(19, -105); ctx.lineTo(18, -118); ctx.lineTo(11, -109); ctx.fill();
  ctx.fillStyle = '#a8aeb8'; ctx.beginPath(); ctx.ellipse(0, -88, 26, 23, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#7a808a'; R('#7a808a', -2, -110, 4, 8); R('#7a808a', -10, -108, 3, 6); R('#7a808a', 7, -108, 3, 6);
  ctx.fillStyle = '#e8ecf0'; ctx.beginPath(); ctx.ellipse(0, -80, 14, 11, 0, 0, 7); ctx.fill();
  // глаза с суровыми бровями
  var bl = (Math.floor(t*1.3) % 5 === 0) && (t*1.3 % 1 < .1);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(-10, -92, 6, bl ? 1 : 6, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(10, -92, 6, bl ? 1 : 6, 0, 0, 7); ctx.fill();
  if(!bl){ ctx.fillStyle = '#3a9a50'; ctx.beginPath(); ctx.arc(-9, -91, 4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(11, -91, 4, 0, 7); ctx.fill(); R('#111', -10, -93, 3, 6); R('#111', 10, -93, 3, 6); R('#fff', -9, -94, 1.5, 1.5); R('#fff', 11, -94, 1.5, 1.5); }
  ctx.strokeStyle = '#3a4048'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-17, -101); ctx.lineTo(-4, -97); ctx.moveTo(17, -101); ctx.lineTo(4, -97); ctx.stroke();
  ctx.fillStyle = '#e07888'; ctx.beginPath(); ctx.moveTo(-3, -83); ctx.lineTo(3, -83); ctx.lineTo(0, -79); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a2a2a'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, -79); ctx.lineTo(0, -76); ctx.moveTo(-5, -73); ctx.quadraticCurveTo(0, -77, 5, -73); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-14, -80); ctx.lineTo(-30, -83); ctx.moveTo(-14, -77); ctx.lineTo(-30, -76); ctx.moveTo(14, -80); ctx.lineTo(30, -83); ctx.moveTo(14, -77); ctx.lineTo(30, -76); ctx.stroke();
  // шляпа шерифа
  ctx.fillStyle = '#6a4326'; ctx.beginPath(); ctx.ellipse(0, -108, 36, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#9a6a38'; ctx.beginPath(); ctx.moveTo(-20, -108); ctx.quadraticCurveTo(-22, -134, -10, -136); ctx.lineTo(10, -136); ctx.quadraticCurveTo(22, -134, 20, -108); ctx.closePath(); ctx.fill();
  R('#3a2410', -20, -116, 40, 6); R('#ffd040', -3, -117, 6, 7);
  ctx.strokeStyle = 'rgba(255,230,180,.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, -109, 35, 7, 0, Math.PI*1.05, Math.PI*1.95); ctx.stroke();
  // мигалка на шляпе
  ctx.fillStyle = f ? '#ff4040' : '#4070ff'; ctx.beginPath(); ctx.arc(0, -140, 4, 0, 7); ctx.fill();
  ctx.restore();
  GL(x, y - 140*s, 40, .35, f ? '255,60,60' : '60,100,255');
}
function drawPolice(){
  var p = game.police; if(!p) return;
  var dur = p.dur || 5, el = dur - p.t, f = Math.floor(game.time*6) % 2;
  var a = Math.min(1, el * 4, p.t * 2.5);
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(10,7,5,.5)'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = f ? 'rgba(220,40,40,.20)' : 'rgba(40,80,230,.20)'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = f ? '#e03030' : '#3050e8'; ctx.fillRect(0, 0, W/2, 9); ctx.fillRect(W/2, H - 9, W/2, 9);
  ctx.fillStyle = f ? '#3050e8' : '#e03030'; ctx.fillRect(W/2, 0, W/2, 9); ctx.fillRect(0, H - 9, W/2, 9);
  // шериф заходит слева, потом уходит
  var inT = Math.min(1, el / .8), outT = Math.max(0, (el - (dur - .7)) / .7);
  var ease = 1 - Math.pow(1 - inT, 3), sx = -70 + (118 + 70)*ease - outT*outT*260;
  var walking = inT < 1 || outT > 0;
  // табличка-штраф выезжает сверху
  var cT = Math.max(0, Math.min(1, (el - .55) / .45)), ce = 1 - Math.pow(1 - cT, 3), cOut = outT;
  var cy = 120 - (1 - ce)*260 - cOut*cOut*260, cx = 28, cw = 304, ch = 214;
  ctx.save(); ctx.translate(cx + cw/2, cy + ch/2); ctx.rotate(-.025 * ce); ctx.translate(-(cx + cw/2), -(cy + ch/2));
  R('rgba(0,0,0,.5)', cx + 5, cy + 7, cw, ch);
  R('#3a2410', cx - 2, cy - 2, cw + 4, ch + 4); R('#f2e6c8', cx, cy, cw, ch);
  ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 1; ctx.setLineDash([4, 3]); ctx.strokeRect(cx + 6, cy + 6, cw - 12, ch - 12); ctx.setLineDash([]);
  R('#b8342a', cx, cy, cw, 34); R('rgba(255,255,255,.25)', cx, cy, cw, 2); R('#6a1a14', cx, cy + 34, cw, 3);
  TX('ПОЛИЦЕЙСКИЙ ШТРАФ', W/2, cy + 18, 17, '#fff4e0');
  TX('Участок «Тёплое молочко»', W/2, cy + 50, 10, '#7a5a30');
  TX('НАРУШЕНИЕ:', W/2, cy + 70, 10, '#8a6a3a');
  var yy = wrapT('Одобрен фальшивый паспорт', W/2, cy + 88, 270, 15, 13, '#2a1a0c');
  wrapT(p.sub, W/2, yy + 6, 270, 14, 12, '#a02a20');
  R('#c8a870', cx + 24, cy + 150, cw - 48, 1);
  TX('СУММА:', cx + 60, cy + 172, 11, '#7a5a30', 'center');
  TX('−' + (p.fine || 0) + ' ◈', cx + 188, cy + 174, 28, '#b8342a');
  TX('Шериф Барсик', cx + 70, cy + 200, 10, '#5a3a20');
  // печать «ШТРАФ»
  var sT = Math.max(0, Math.min(1, (el - 1.5) / .25));
  if(sT > 0){
    var ss = 1 + (1 - sT)*1.6, shake = sT < 1 ? 0 : Math.max(0, 1 - (el - 1.75)*6)*3;
    ctx.save(); ctx.translate(cx + 232 + shake, cy + 196); ctx.rotate(-.28); ctx.scale(ss, ss); ctx.globalAlpha = a * (.4 + .5*sT);
    ctx.strokeStyle = '#c0301f'; ctx.lineWidth = 3; ctx.strokeRect(-42, -13, 84, 26); ctx.lineWidth = 1; ctx.strokeRect(-38, -9, 76, 18);
    TX('ОПЛАТИТЬ!', 0, 1, 12, '#c0301f'); ctx.restore();
  }
  ctx.restore();
  drawSheriff(sx, 575, 1.45, game.time, walking, f);
  // реплика шерифа
  if(el > .9 && outT === 0){
    var bx = 190, by = 420, bwid = 142, bh = 44, pop = Math.min(1, (el - .9) / .2);
    ctx.save(); ctx.translate(bx + bwid/2, by + bh/2); ctx.scale(pop, pop); ctx.translate(-(bx + bwid/2), -(by + bh/2));
    ctx.fillStyle = '#f8f0dc'; rr(bx, by, bwid, bh, 8); ctx.fill(); ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 2; rr(bx, by, bwid, bh, 8); ctx.stroke();
    ctx.fillStyle = '#f8f0dc'; ctx.beginPath(); ctx.moveTo(bx + 14, by + bh - 1); ctx.lineTo(bx - 14, by + bh + 22); ctx.lineTo(bx + 34, by + bh - 1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3a2410'; ctx.beginPath(); ctx.moveTo(bx + 14, by + bh); ctx.lineTo(bx - 14, by + bh + 22); ctx.lineTo(bx + 34, by + bh); ctx.stroke();
    R('#f8f0dc', bx + 16, by + bh - 3, 17, 4);
    TX('Именем закона!', bx + bwid/2, by + 16, 12, '#2a1a0c'); TX('Мяу-у-уважайте!', bx + bwid/2, by + 32, 11, '#8a4a20');
    ctx.restore();
  }
  ctx.restore();
}

var barLayer = null;
function mkLayer(){ var c = document.createElement('canvas'); c.width = W*DPR; c.height = H*DPR; return {cv: c, x: c.getContext('2d'), key: ''}; }
var VIG = (function(){
  var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
  var v = x.createRadialGradient(W/2, H/2, H*.36, W/2, H/2, H*.82);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.48)');
  x.fillStyle = v; x.fillRect(0, 0, W, H); return c;
})();
var CRT = (function(){
  var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
  x.fillStyle = 'rgba(15,10,5,.11)'; for(var y = 0; y < H; y += 3) x.fillRect(0, y, W, 1);
  return c;
})();
function drawCRT(){
  var t = game.time, by = ((t * 38) % (H + 90)) - 45;
  ctx.drawImage(CRT, 0, 0, W, H);
  ctx.fillStyle = 'rgba(255,238,205,.03)'; ctx.fillRect(0, by, W, 36);
  ctx.fillStyle = 'rgba(255,238,205,.025)'; ctx.fillRect(0, by + 36, W, 10);
  ctx.fillStyle = 'rgba(255,230,190,' + (.008 + .01 * Math.sin(t * 23)) + ')'; ctx.fillRect(0, 0, W, H);
}
function render(){
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);
  if(game.phase === 'home'){ renderHome(); return; }
  if(game.phase === 'drive'){ renderDrive(); return; }
  if(game.phase === 'exam'){ renderExam(); return; }
  if(game.phase === 'cut'){ renderCut(); return; }
  if(game.phase === 'cafe'){ renderCafe(); return; }
  if(game.phase === 'store'){ renderStore(); return; }
  if(game.view === 0){
    bgBar();
    for(var i=0; i<game.cats.length; i++) drawCat(game.cats[i]);
    counterBar(); barrel(); tapDeco(); tipJar(); if(game.closing) drawStains();
    for(var i=0; i<game.cats.length; i++) hands(game.cats[i]);
    for(var i=0; i<game.cats.length; i++) steam(game.cats[i]);

    var g = game.glass;
    if(g.placed && (!g.serving || g.sp < .9)){
      var showTg = (game.active && game.active.state === 'active') ? g.target : null;
      var shakeX = 0, shakeY = 0, tilt = 0;
      if(g.pouring){
        var prox = Math.max(0, 1 - Math.abs(g.level - g.target) * 4);
        var amp = .9 * (0.3 + prox);
        shakeX = 0; shakeY = 0; tilt = 0;
      }
      glass(g.x + shakeX, g.y + shakeY, 34*g.sc, 50*g.sc, g.level, tilt, showTg, g.foam, g.orderType === 'aged', {honey: (g.dose && g.dose.honey) || 0, cin: (g.dose && g.dose.cinnamon) || 0, temp: g.temp == null ? .5 : g.temp});
      if(game.boss) bossGlassFx(g);
    }
    if(g.placed && (g.pouring || g.inertia > 0)){
      var sy = g.y + 25*g.sc - 50*g.sc*(g.level + g.foam);
      if(game.boss && bossAway(g)) sy = 462;
      if(sy > NY + 3){
        var w = g.pouring ? 4 : 2;
        ctx.fillStyle = g.orderType === 'aged' ? '#f5dfb4' : '#f5ecd8'; ctx.fillRect(NX - w/2, NY + 3, w, sy - NY - 3);
      }
    }
    if(g.placed && !g.serving && g.dose) drawModFx(g);
    if(g.whipping){
      for(var i=0; i<4; i++){
        ctx.fillStyle = '#fff';
        ctx.fillRect(g.x + Math.sin(game.time*25 + i*1.5)*14, g.y - 20 + Math.cos(game.time*22 + i)*8, 3, 3);
      }
    }
    
    if(game.closing) drawRag();
  }else if(game.view === 1){
    bgKitchen();
    counterKitchen();
  }else{
    bgWarehouse();
    counterWarehouse();
  }

  if(game.drag.active){
    var zx = 0, zy = 0, zw = 0, zh = 0;
    if(game.drag.type === 'clean_glass'){ zx = GX - 90; zy = 330; zw = 180; zh = 150; }
    else if(game.drag.type === 'dirty_glass'){ zx = 100; zy = 355; zw = 160; zh = 95; }
    else if(game.drag.type === 'milk_can'){ zx = 210; zy = 310; zw = 130; zh = 135; }
    if(zw){
      ctx.save(); ctx.globalAlpha = .6 + .25 * Math.sin(game.time * 8);
      ctx.fillStyle = 'rgba(224,160,96,.16)'; ctx.fillRect(zx, zy, zw, zh);
      ctx.strokeStyle = '#e0a060'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.strokeRect(zx, zy, zw, zh);
      ctx.restore();
    }
  }
  if(game.drag.active){
    if(game.drag.type === 'milk_can'){
      drawMilkCan(game.drag.x, game.drag.y, true, 0.25);
    }else{
      glass(game.drag.x, game.drag.y, 34, 50, 0, 0, null, 0, false);
    }
  }

  drawTutHL();
  for(var i=0; i<game.particles.length; i++){
    var p = game.particles[i];
    var pt = p.sz * (.8 + Math.min(1, p.t) * .9), pk = pt * .28;
    ctx.globalAlpha = Math.max(0, Math.min(1, p.t * 1.6)); ctx.fillStyle = p.col;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - pt); ctx.lineTo(p.x + pk, p.y - pk); ctx.lineTo(p.x + pt, p.y); ctx.lineTo(p.x + pk, p.y + pk);
    ctx.lineTo(p.x, p.y + pt); ctx.lineTo(p.x - pk, p.y + pk); ctx.lineTo(p.x - pt, p.y); ctx.lineTo(p.x - pk, p.y - pk);
    ctx.closePath(); ctx.fill();  }
  ctx.globalAlpha = 1;
  // вечернее освещение бара следует за временем суток
  if(game.view === 0){
    var spp = skyP === null ? 0 : skyP, nv = Math.max(0, Math.min(1, (spp - .35) / .5));
    if(nv > 0){
      ctx.fillStyle = 'rgba(10,12,40,' + (.2*nv) + ')'; ctx.fillRect(0, 0, W, H);
      if(game.blackout <= 0) GL(250, 60, 170, .22*nv, '255,200,120');
    }
  }
  if(game.blackout > 0){ ctx.fillStyle = 'rgba(6,4,3,.58)'; ctx.fillRect(0, 0, W, H); }

  if(fadeT > 0){ ctx.fillStyle = 'rgba(10,6,3,' + (fadeT/.2*.55) + ')'; ctx.fillRect(0, 0, W, H); }
  ctx.drawImage(VIG, 0, 0, W, H);
  
  drawCRT();
  if(game.view === 0) for(var bi=0; bi<game.cats.length; bi++) bubble(game.cats[bi]);
  ctx.font = 'bold 13px "Courier New",monospace'; ctx.textAlign = 'center';
  for(var i=0; i<game.floats.length; i++){
    var f = game.floats[i];
    var fAge = Math.max(0, (f.t0 || 1.4) - f.t), fSc = fAge < .12 ? .6 + fAge/.12*.6 : (fAge < .26 ? 1.2 - (fAge-.12)/.14*.2 : 1);
    ctx.save(); ctx.globalAlpha = Math.min(1, f.t * 1.5); ctx.translate(f.x, f.y); ctx.scale(fSc, fSc);
    ctx.font = 'italic bold 14px "Palatino Linotype","Book Antiqua",Palatino,"Times New Roman",serif';
    var fW = ctx.measureText(f.txt).width, fDx = fW/2 + 10;
    ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = '#0a0705'; ctx.strokeText(f.txt, 0, 0);
    ctx.shadowColor = f.col; ctx.shadowBlur = 6; ctx.fillStyle = f.col; ctx.fillText(f.txt, 0, 0); ctx.shadowBlur = 0;
    if(f.x - fDx - 12 > 2 && f.x + fDx + 12 < W - 2){
      ctx.fillStyle = '#d8b068';
      for(var fS = -1; fS <= 1; fS += 2){
        ctx.save(); ctx.translate(fS*fDx, -4); ctx.rotate(Math.PI/4); ctx.fillRect(-2, -2, 4, 4); ctx.restore();
        ctx.fillRect(fS > 0 ? fDx + 4 : -fDx - 11, -4.5, 7, 1);
      }
    }
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  
  drawPolice();
}

var talkLock = 0, talkDn = false;
var modB = $('bmod'), trayEl = $('tray'), ingB = {}, trayKey = '';
var topEl = $('top'), holdB = $('hold'), talkB = $('talk'), docB = $('bdoc'), snackB = $('bsnack'), dlgEl = $('dlg'), passEl = $('pass'), sumEl = $('sum'), shopEl = $('shop'), bookEl = $('book'), optsEl = $('opts'), titleEl = $('title'), tutEl = $('tut');

function tapDeco(){
  var g = game.glass, a = game.active;
  R('#15110e', 184, 457, 56, 9); R('#3a3430', 185, 457, 54, 3); R('#8a8478', 185, 457, 54, 1);
  for(var i = 0; i < 9; i++) R('#0a0806', 189 + i*6, 461, 3, 4);
  R('rgba(0,0,0,.35)', 184, 466, 56, 3);
  if(a && a.state === 'active' && !g.placed && !g.serving && (!g.needsDoc || g.docVerified) && game.cleanGlasses > 0){
    var pu = .5 + .5*Math.sin(game.time*5);
    ctx.save(); ctx.globalAlpha = .4 + pu*.5; ctx.strokeStyle = '#ffd890'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]); ctx.strokeRect(GX - 90, 330, 180, 150); ctx.restore();
  }
  var led = game.milk <= .005 ? '#e05040' : (g.pouring ? '#ffb040' : (g.placed && !g.used ? '#60e060' : '#4a443c'));
  R('#1a1410', NX + 8, 384, 7, 7); R(led, NX + 9, 385, 5, 5); R('#e0b060', NX - 3, 400, 7, 3);
  
}

var WEEKDAYS = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
function weekdayName(day){ return WEEKDAYS[((Math.max(1, day || 1) - 1) % 7)]; }
function dayLabel(){ return weekdayName(game.day) + ' · ' + extDateStr(game.day); }

function washDur(){ return 1.0 / (1 + (game.upg.sink || 0) * .6); }
function startWash(){
  var w = game.wash; w.active = true; w.t = 0; w.dur = washDur(); game.kitchenStep = 1;
  tone(520, .08, 'sine', .05); addFloat(180, 380, 'Моем стакан...', '#9ad0f0', 1.0); tutAdv(3); refresh();
}
function finishWash(){
  var w = game.wash; w.active = false; w.t = 0; game.kitchenStep = 0;
  if(game.dirtyGlasses > 0){ game.dirtyGlasses--; game.cleanGlasses++; }
  tone(850, .12, 'triangle');
  if(game.view === 1){ addFloat(180, 380, 'Стакан чистый ✔', '#78c878', 1.1); addBurst(180, 400, '#9ad0f0', 5); addBurst(310, 400, '#ffffff', 3); }
  save(); refresh();
}

var lastMoney = null;
function topBar(){
  var cb = game.combo > 1 ? '<div class="bd cmb">КОМБО <b>x' + game.combo + '</b></div>' : '';
  var pop = (lastMoney !== null && lastMoney !== game.money) ? ' pop' : ''; lastMoney = game.money;
  topEl.innerHTML = (game.phase === 'play' ? '<canvas class="hpor" id="hpor" width="88" height="88"></canvas>' : '') + '<div class="bd dayb"><b>' + weekdayName(game.day) + '</b><span id="dspan">' + extDateStr(game.day) + ' · ' + fmtClock(game.clock == null ? 510 : game.clock) + '</span></div>' +
  '<div class="bd money' + pop + '"><span class="coin">◈</span> <b>' + game.money + '</b></div>' + cb +
  '<div style="display:flex;gap:.25em"><button class="ibtn" id="bcat" title="Состояние кота">🐾' + (function(){ var s = tamStage(); return s >= 1 ? '<i class="tdot' + (s >= 3 ? ' r' : '') + '"></i>' : ''; })() + '</button><button class="ibtn" id="bbook" title="Гости">📖</button><button class="ibtn" id="bopt" title="Настройки">⚙</button></div>';
  $('bcat').onclick = function(){ au(); sClick(); tamOpenPanel(); };
  $('bbook').onclick = function(){ au(); sClick(); openBook(); };
  $('bopt').onclick = function(){ au(); sClick(); openOpts(); };
  drawHeroPortrait();
}

function talkTarget(){
  var l = game.cats.filter(function(c){ return !c.d.npc && ['waiting', 'active', 'drinking', 'sitting'].indexOf(c.state) !== -1; });
  for(var i=0; i<l.length; i++){ if(unseen(l[i]).length > 0) return l[i]; }
  return l[0] || null;
}

var ROOMS = {'-1': 'СКЛАД', '0': 'БАР', '1': 'КУХНЯ'};
var hudKey = '';
function updateHud(){
  clsSync();
  var hudEl = $('hud'), hintEl = $('hint');
  if(game.phase !== 'play'){ hudEl.style.display = 'none'; hintEl.style.display = 'none'; hudKey = ''; return; }
  var v = game.view, milkP = Math.round(game.milk * 100), price = milkPrice(), hint = '', g = game.glass, a = game.active;
  if(v === 1){
    if(game.wash.active) hint = 'Моем стакан... Можно остаться или вернуться в бар';
    else hint = game.dirtyGlasses > 0 ? 'Перетащи грязный стакан в раковину' : 'Все стаканы чистые. Возвращайся в бар, когда будешь готов';
  }else if(v === -1){
    if(game.pouringCan > 0) hint = 'Молоко переливается в бочонок...';
    else if(game.warehouseCan) hint = 'Перетащи банку в бочонок справа';
    else if(game.money >= price) hint = 'Ящик внизу: банка молока за ' + price + ' ◈. Слева: стаканы +2 за ' + glassPrice() + ' ◈';
    else hint = 'Банка молока стоит ' + price + ' ◈ — не хватает денег';
  }else if(game.cleanGlasses <= 0){
    hint = game.dirtyGlasses > 0 ? 'Чистых стаканов нет — помой их на кухне ▶' : 'Стаканов не осталось — купи на складе ◀';
  }
  if(game.boss && v === 0 && g.boss && a && a.state === 'active' && !g.serving && g.placed) hint = (g.rs === 'warn' || g.rs === 'run') ? 'Стакан убегает! Тапни по нему, чтобы вернуть' : 'Молоко до черты (она прыгает!), температура строго в зелёную полоску';
  var ord = (a && a.state === 'active' && !g.serving) ?
    (g.orderType === 'aged' ? 'Выдержанное 18+' : (g.orderType === 'foam' ? 'Молоко с пенкой' : 'Молоко')) + ' до ' + Math.round(g.target*100) + '%' +
    (g.needsSnack ? ' + ' + (g.needsSnack === 'fish' ? 'рыбка' : 'печенье') : '') + (g.taste ? ' ♥' : '') + modTxt(g) : '';
  var key = [v, milkP, game.cleanGlasses, game.dirtyGlasses, hint, game.served, ord, game.st.bc, game.st.err, game.st.earn, game.st.happy, game.wash.active ? 1 : 0, NSHIFT, game.vip ? 1 : 0, game.crit ? 1 : 0, game.boss ? 1 : 0].join('|');
  if(key === hudKey) return;
  hudKey = key;
  hudEl.style.display = 'flex';
  var l = v > -1 ? ROOMS[v - 1] : '', r = v < 1 ? ROOMS[v + 1] : '';
  $('navL').textContent = l ? '◀ ' + l : ''; $('navL').style.visibility = l ? 'visible' : 'hidden';
  $('navR').textContent = r ? r + ' ▶' : ''; $('navR').style.visibility = r ? 'visible' : 'hidden';
  $('hroom').textContent = ROOMS[v];
  $('hchips').innerHTML =
    (ord ? '<div class="bd ord">Заказ: <b>' + ord + '</b></div>' : '') +
    ((game.goals && game.goals.length) ? '<div class="bd">🎯 ' + game.goals.map(function(g){ return (goalDone(g) ? '✔' : '◻') + g.t; }).join(' ') + '</div>' : '');
  hintEl.textContent = hint; hintEl.style.display = hint ? 'block' : 'none';
}

function drawIcon(cv, id, lv){
  var c = cv.getContext('2d'); c.clearRect(0, 0, 32, 32);
  function r(col, x, y, w, h){ c.fillStyle = col; c.fillRect(x, y, w, h); }
  var i;
  if(id === 'nozzle'){ var br = lv > 0 ? '#e0b060' : '#8a8478'; r('#3a3430', 3, 12, 22, 6); r(br, 3, 12, 22, 2); r(br, 21, 12, 5, 16); r('#2a2420', 20, 28, 7, 3); r('#8c382c', 8, 5, 12, 3); r('#8c382c', 12, 5, 3, 8); r('#f5ecd8', 22, 22, 3, 5); }
  else if(id === 'barrel'){ var hc = lv > 0 ? '#e0b060' : '#5a544a'; r('#4a2c14', 6, 4, 20, 24); r('#6a4222', 8, 4, 8, 24); r(hc, 5, 8, 22, 3); r(hc, 5, 21, 22, 3); r('#f0e4c8', 12, 13, 8, 6); r('#6a3a1a', 14, 15, 4, 2); }
  else if(id === 'jukebox'){ r('#3e1e10', 6, 6, 20, 24); r('#3e1e10', 8, 3, 16, 3); r('#d88840', 6, 6, 1, 24); r('#d88840', 25, 6, 1, 24); r('#ffc35f', 10, 8, 12, 10); r('#7a3a18', 12, 10, 8, 6); r('#c87838', 10, 21, 12, 2); r('#c87838', 10, 25, 12, 2); }
  else if(id === 'snacks'){ r('#d8c8ae', 3, 20, 26, 5); r('#b8a88e', 5, 25, 22, 2); r('#c47d44', 6, 13, 9, 7); r('#e5a460', 7, 14, 4, 2); r('#7aa0c0', 18, 14, 10, 5); r('#9ac0d8', 18, 14, 10, 1); r('#7aa0c0', 27, 12, 3, 9); r('#1a1a20', 20, 15, 1, 1); }
  else if(id === 'foam'){ r('#8a8478', 14, 15, 2, 8); r('#c8c0b0', 10, 4, 10, 2); r('#c8c0b0', 8, 6, 2, 8); r('#c8c0b0', 20, 6, 2, 8); r('#c8c0b0', 10, 14, 10, 2); r('#fff', 6, 24, 20, 5); r('#e8e0d0', 8, 22, 6, 3); r('#e8e0d0', 18, 22, 6, 3); r('#fff', 12, 20, 6, 3); }
  else if(id === 'decor'){ var bl = ['#ffcf75', '#ff9e5e', '#ffe6a3', '#ffb86c', '#ffcf75']; r('#1a110a', 2, 6, 28, 1); for(i = 0; i < 5; i++) r(bl[i], 3 + i*6, 8 + (i & 1)*2, 3, 4); r('#c8a060', 8, 16, 16, 13); r('#3a5a6a', 10, 18, 12, 9); r('#e8d8b8', 14, 21, 4, 4); }
  else if(id === 'temp'){ r('#c8d4d8', 8, 10, 16, 16); r('#e86a4a', 8, 10, 16, 5); r('#4aa8e8', 8, 21, 16, 5); r('#fff', 22, 13, 3, 8); }
  else if(id === 'spice'){ r('#8a5a2c', 6, 14, 10, 12); r('#d8a050', 18, 12, 8, 14); r('#c8782a', 8, 10, 6, 4); r('#ffd060', 20, 9, 4, 3); }
  else if(id === 'steamer'){ r('#8a9aa4', 6, 12, 18, 16); r('#c8d6de', 6, 12, 18, 3); r('#4a5a64', 9, 17, 12, 8); r('#e86a4a', 12, 19, 6, 4); r('#c8d6de', 22, 8, 7, 3); r('#c8d6de', 27, 8, 2, 8); r('rgba(255,255,255,.7)', 26, 3, 2, 4); r('rgba(255,255,255,.5)', 29, 1, 2, 4); }
  else if(id === 'dispenser'){ r('#8a5a2c', 7, 10, 14, 17); r('#e8a030', 9, 14, 10, 11); r('#f0d890', 9, 14, 3, 11); r('#c8985a', 6, 7, 16, 4); r('#c8985a', 21, 8, 7, 3); r('#e8a030', 26, 11, 2, 7); r('#9a5424', 23, 22, 4, 4); }
  else if(id === 'sink'){ r('#c8d4d8', 3, 17, 26, 10); r(lv > 1 ? '#e0b060' : '#8aa0aa', 3, 17, 26, 2); r('#2a5a78', 5, 19, 22, 6); r('#c8d6de', 14, 5, 3, 10); r('#c8d6de', 14, 5, 8, 2); r('#c8d6de', 20, 5, 2, 4); r('#6ab0e0', 21, 10, 1, 5); }
}


function refresh(){
  updateHud();
  var g = game.glass, play = game.phase === 'play' && !game.dlg && passEl.style.display !== 'block' && bookEl.classList.contains('hid') && optsEl.classList.contains('hid');
  var act = play && game.active && game.active.state === 'active' && !g.serving;

  if(game.view !== 0 || game.police){
    trayEl.style.display = 'none'; docB.style.display = 'none'; modB.style.display = 'none'; snackB.style.display = 'none'; talkB.style.display = 'none'; holdB.style.display = 'none';
    return;
  }

  var needDoc = act && g.needsDoc && !g.docVerified;
  docB.style.display = needDoc ? 'block' : 'none';

  var needSnack = act && !needDoc && g.needsSnack && !g.snackGiven;
  snackB.style.display = needSnack ? 'block' : 'none';
  modB.style.display = 'none'; updateTray(!!(act && !needDoc && g.placed));
  if(needSnack) snackB.textContent = g.needsSnack === 'fish' ? 'ВЫДАТЬ РЫБКУ' : 'ВЫДАТЬ ПЕЧЕНЬЕ';

  var canMilk = act && !needDoc && g.placed && !g.used && g.inertia <= 0;
  var canWhip = act && !needDoc && g.orderType === 'foam' && g.placed && g.used && g.foam < .22 && g.settle > 0;

  var busy = play && (g.placed || g.pouring || g.inertia > 0 || g.serving || g.whipping);
  holdB.style.display = (canMilk || canWhip || busy) ? 'block' : 'none';
  holdB.disabled = !(canMilk || canWhip);
  if(canWhip){
    holdB.textContent = 'ВЗБИТЬ ПЕНКУ';
  }else{
    holdB.textContent = 'НАЛИВАТЬ';
  }

  var t = play && !busy && performance.now() > talkLock ? talkTarget() : null;
  talkB.style.display = t ? 'block' : 'none'; talkB._c = t;
}

holdB.addEventListener('pointerdown', function(e){
  e.preventDefault(); au(); try{ holdB.setPointerCapture(e.pointerId); }catch(x){}
  holdB.classList.add('on');
  var g = game.glass;
  if(g.placed){
    if(g.orderType === 'foam' && g.used) startWhip();
    else if(game.milk <= 0.005){ tone(150, .1, 'sawtooth', .04); }
    else startPour();
  }
});
var up = function(){ holdB.classList.remove('on'); stopPour(); stopWhip(); talkLock = performance.now() + 700; };
holdB.addEventListener('pointerup', up); holdB.addEventListener('pointercancel', up);

talkB.addEventListener('pointerdown', function(){ talkDn = performance.now() > talkLock; });
talkB.addEventListener('pointerup', function(){
  if(talkDn && performance.now() > talkLock && talkB._c){ au(); sClick(); openDlg(talkB._c); }
  talkDn = false;
});
talkB.addEventListener('pointercancel', function(){ talkDn = false; });
talkB.addEventListener('pointerleave', function(){ talkDn = false; });
docB.addEventListener('click', function(){ au(); sClick(); openPassport(); });
modB.addEventListener('click', function(){
  var g = game.glass, m = modPending(g); if(!m || !game.active) return;
  au(); tone(m === 'cold' ? 980 : 620, .09, 'triangle'); vib(15);
  g.modDone[m] = 1; addFloat(game.active.x, 245, MODS[m].n + ' ✔', '#e5a460'); refresh();
});
snackB.addEventListener('click', function(){
  au(); tone(680, .08, 'triangle');
  game.glass.snackGiven = true;
  addFloat(game.active.x, 245, 'Закуска подана!', '#e5a460');
  refresh();
});

window.addEventListener('keydown', function(e){
  if(e.code === 'Space' && !e.repeat){
    e.preventDefault(); au();
    var g = game.glass;
    if(game.view === 0 && g.placed){
      if(g.orderType === 'foam' && g.used) startWhip();
      else startPour();
    }
  }
});
window.addEventListener('keyup', function(e){ if(e.code === 'Space'){ e.preventDefault(); stopPour(); stopWhip(); } });

// Свайпы между комнатами: Склад (-1) <-> Бар (0) <-> Кухня (1)
var touchX = 0, touchY = 0, swipeBlock = false;

function canSwitchView(){
  return game.phase === 'play' && !game.drag.active && !game.glass.pouring && !game.glass.whipping && !game.dlg &&
    passEl.style.display !== 'block' && bookEl.classList.contains('hid') && optsEl.classList.contains('hid') && !game.glass.heat && !game.glass.honeyHold;
}
function goView(nextV){
  if(nextV < -1 || nextV > 1 || nextV === game.view || !canSwitchView()) return false;
  if(!tutNavOK(nextV)){ tone(180, .1, 'sawtooth', .04); addFloat(W/2, 300, 'Сейчас по подсказке обучения', '#e0a060'); return false; }
  au(); sStep();
  game.view = nextV; fadeT = .2;
  refresh();
  return true;
}
$('navL').addEventListener('click', function(){ goView(game.view - 1); });
$('navR').addEventListener('click', function(){ goView(game.view + 1); });

window.addEventListener('touchstart', function(e){
  swipeBlock = false;
  if(!e.touches || !e.touches.length) return;
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
}, {passive: true});

window.addEventListener('touchend', function(e){
  var blocked = swipeBlock; swipeBlock = false;
  if(blocked || !e.changedTouches || !e.changedTouches.length) return;
  var dx = e.changedTouches[0].clientX - touchX;
  var dy = Math.abs(e.changedTouches[0].clientY - touchY);
  // В квартире используется буквально тот же жест, что и в баре:
  // свайп на 65 px по горизонтали, вертикальное отклонение меньше 75 px.
  if(Math.abs(dx) > 65 && dy < 75){
    if(game.phase === 'home'){ /* жест обрабатывает драг камеры */ }
    else if(game.phase === 'play') goView(game.view + (dx < 0 ? 1 : -1));
  }
}, {passive: true});

