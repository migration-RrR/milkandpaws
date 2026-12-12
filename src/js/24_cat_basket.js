/* ===== КОТИК В КОРЗИНКЕ ===== */
function tapBasket(){
  var b = game.basket; b.t = .9; b.taps++;
  sPurr(); addBurst(334, 300, '#e07080', 8); addFloat(334, 288, 'Мурр ♥', '#e08090'); tutAdv(2);
  if(b.taps % 5 === 0 && b.reward < 3){
    b.reward++; game.money += 3; game.st.earn += 3; addFloat(334, 268, '+3 ◈ от котика', '#ffd870'); topBar(); save();
  }
}

var dragStartX = 0, dragStartY = 0;

cv.addEventListener('pointerdown', function(e){
  au();
  if(game.phase !== 'play' || game.dlg || passEl.style.display === 'block' || game.glass.pouring || game.glass.whipping || !bookEl.classList.contains('hid') || !optsEl.classList.contains('hid')) return;
  var r = cv.getBoundingClientRect(), px = (e.clientX - r.left)*W/r.width, py = (e.clientY - r.top)*H/r.height;
  dragStartX = px; dragStartY = py;
  

  if(game.view === 0){
    if(px > 10 && px < 226 && py > 478 && py < 612){
      var gq = game.glass;
      if(game.active && game.active.state === 'active' && (!gq.needsDoc || gq.docVerified) && !gq.placed && game.cleanGlasses > 0){
        game.drag.active = true; game.drag.type = 'clean_glass'; game.drag.x = px; game.drag.y = py;
      }else if(game.cleanGlasses <= 0){
        tone(180, .15, 'sawtooth'); addFloat(110, 470, 'Нет чистых — на кухню!', '#e0a060');
      }
      return;
    }
    if(px >= 230 && py > 478 && py < 612){ addFloat(px, 470, 'Грязные — на кухню ▶', '#e0a060'); return; }

    // белый котик в корзинке
    if(px > 314 && py > 290 && py < 340){ tapBasket(); e.preventDefault(); return; }

    for(var i=0; i<game.cats.length; i++){
      var c = game.cats[i];
      if(c.state === 'leaving' || c.state === 'entering') continue;
      var hw = 45 * .76 * c.d.s * (c.d.w || 1) + 14;
      if(Math.abs(px - c.x) < hw && py > 175 && py < 345){
        if(c.state === 'waiting' && (!game.active || (!game.glass.placed && game.glass.level === 0 && game.glass.inertia <= 0 && !game.glass.serving))){
          if(game.active && game.active !== c){ game.active.state = 'waiting'; game.active.bub = ''; }
          activate(c); sClick();
        }else if(c.state === 'drinking' || c.state === 'sitting'){
          c.purr = 1.4; sPurr(); addBurst(c.x, 245, '#e07080', 6); tutAdv(2);
          if(!c.petted && !c.d.npc){ c.petted = true; rel(c.d.id).aff++; rel(c.d.id).pet = true; addFloat(c.x, 225, 'Мррр +1 ♥', '#e08090'); save(); }
        }else{
          openDlg(c);
        }
        e.preventDefault(); return;
      }
    }
  }else if(game.view === 1){
    if(game.dirtyGlasses - (game.wash.active ? 1 : 0) > 0 && px > 14 && px < 112 && py > 360 && py < 450){
      game.drag.active = true;
      game.drag.type = 'dirty_glass';
      game.drag.x = px; game.drag.y = py;
    }
  }else if(game.view === -1){
    if(px < 68 && py > 364 && py < 444){ buyGlass(); return; }
    if(px > 50 && px < W - 50 && py > 500 && py < 596){
      var price = milkPrice();
      if(!game.warehouseCan && game.pouringCan <= 0 && game.money >= price){
        game.money -= price;
        game.st.spent += price;
        game.canShift++;
        game.milkBought++;
        game.warehouseCan = true;
        tone(620, .09, 'triangle');
        addFloat(W/2, 490, '-' + price + ' ◈', '#e0a060');
        topBar(); save();
      }else if(game.money < price){
        tone(180, .15, 'sawtooth');
      }
      return;
    }
    if(game.warehouseCan && game.pouringCan <= 0 && Math.abs(px - 115) < 42 && Math.abs(py - 395) < 48){
      game.drag.active = true;
      game.drag.type = 'milk_can';
      game.drag.x = px; game.drag.y = py;
    }
  }
}, {passive: false});

cv.addEventListener('pointermove', function(e){
  if(!game.drag.active) return;
  var r = cv.getBoundingClientRect(), px = (e.clientX - r.left)*W/r.width, py = (e.clientY - r.top)*H/r.height;
  game.drag.x = px; game.drag.y = py;
  refresh();
});

cv.addEventListener('pointerup', function(e){
  if(!game.drag.active) return;
  var r = cv.getBoundingClientRect(), px = (e.clientX - r.left)*W/r.width, py = (e.clientY - r.top)*H/r.height;
  game.drag.active = false;
  swipeBlock = true;

  if(game.view === 0 && game.drag.type === 'clean_glass'){
    if(py < 480 && py > 330 && Math.abs(px - GX) < 90){
      game.cleanGlasses--;
      var g = game.glass;
      g.placed = true;
      tone(480, .08, 'sine', .05);
    }
  }else if(game.view === 1 && game.drag.type === 'dirty_glass'){
    if(px > 100 && px < 260 && py > 355 && py < 450){
      if(game.wash.active){ addFloat(180, 400, 'Раковина занята', '#e0a060'); tone(180, .12, 'sawtooth'); }
      else if(game.dirtyGlasses > 0){ startWash(); }
    }else{
      addFloat(180, 400, 'Брось в раковину', '#e0a060');
    }
  }else if(game.view === -1 && game.drag.type === 'milk_can'){
    if(Math.abs(px - 275) < 65 && py > 310 && py < 445){
      game.warehouseCan = false;
      game.pouringCan = 1.1;
      pourOn(120);
    }
  }
  game.drag.type = null;
  refresh();
});

cv.addEventListener('pointercancel', function(){
  if(game.drag.active){ game.drag.active = false; game.drag.type = null; swipeBlock = true; refresh(); }
});

function update(dt){
  if(tamGate(dt)) return;
  clsSync();
  if(game.phase === 'home'){ updateHome(dt); return; }
  if(game.phase === 'drive'){ tamSync(); updateDrive(dt); return; }
  if(game.phase === 'exam'){ tamSync(); updateExam(dt); return; }
  if(game.phase === 'cut'){ tamSync(); updateCut(dt); return; }
  if(game.phase === 'cafe'){ updateCafe(dt); return; }
  if(game.phase === 'store'){ tamSync(); game.time += dt; if(evtT > 0){ evtT -= dt; if(evtT <= 0) $('evt').style.display = 'none'; } if(STO && STO.fade > 0) STO.fade = Math.max(0, STO.fade - 1.5 * dt); if(SM) smUpdate(dt); if(ML) mlUpdate(dt); return; }
  game.time += dt;
  if((game.vip || game.crit || game.boss) && game.phase === 'play'){ game.milk = 1; game.cleanGlasses = game.glassTotal; game.dirtyGlasses = 0; }
  if(evtT > 0){ evtT -= dt; if(evtT <= 0) $('evt').style.display = 'none'; }
  if(game.blackout > 0) game.blackout -= dt;
  if(game.jarT > 0) game.jarT -= dt;
  if(game.basket.t > 0) game.basket.t -= dt;
  if(game.police){
    game.police.t -= dt; game.police.tick -= dt;
    if(game.police.tick <= 0){ game.police.tick = .32; tone(Math.floor(game.time*3) % 2 ? 760 : 960, .16, 'square', .035); }
    if(game.police.t <= 0) game.police = null;
  }

  var rainSp = game.heavyRain ? 1.7 : 1;
  for(var i=0; i<game.rain.length; i++){
    var d = game.rain[i];
    d.y += (7 + d.s*11) * rainSp * dt;
    if(d.y > 112){ d.y = 0; d.x = Math.random()*110; }
  }
  for(var i=0; i<game.particles.length; i++){
    var p = game.particles[i];
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 90 * dt; p.t -= dt;
  }
  game.particles = game.particles.filter(function(p){ return p.t > 0; });
  for(var i=0; i<game.floats.length; i++){
    var f = game.floats[i];
    f.y -= 13 * dt; f.t -= dt;
  }
  game.floats = game.floats.filter(function(f){ return f.t > 0; });

  if(fadeT > 0) fadeT -= dt;
  var skT = (game.phase === 'play' && game.clock != null) ? Math.max(0, Math.min(1, (game.clock / 60 - 8) / 14)) : (game.vip ? Math.min(1, game.vipServed / VIP_TOTAL) : game.crit ? Math.min(1, game.critScores.length / Math.max(1, game.critTotal)) : Math.min(1, Math.max(0, (game.spawned - 1 + (game.active ? 0.5 : 0)) / NSHIFT)));
  if(skyP === null) skyP = skT; else skyP += (skT - skyP) * Math.min(1, dt * 0.4);
  // плавная гирлянда: включается по вечернему небу, с декором горит всегда
  var garT = game.upg.decor > 0 ? 1 : Math.max(0, Math.min(1, ((skyP || 0) - .3) / .25));
  game.garl += (garT - game.garl) * Math.min(1, dt * 1.5);

  if(game.wash.active){
    game.wash.t += dt;
    if(game.view === 1 && Math.random() < .25) addBurst(150 + Math.random()*60, 400, '#cfeaff', 1);
    if(game.view === 1 && Math.random() < .1) tone(700 + Math.random()*300, .04, 'sine', .02);
    if(game.wash.t >= game.wash.dur) finishWash();
  }
  var g = game.glass;
  var patDrain = (1 / (55 + game.upg.jukebox * 14)) * (game.rush ? 1.15 : 1) * (game.blackout > 0 ? .6 : 1) * (game.tutDone ? 1 : 0);
  var cx0 = 1 + .3 * ((g.mods || []).length) + (g.needsSnack ? .15 : 0) + (g.needsDoc ? .3 : 0) + (g.orderType === 'foam' ? .15 : 0); if(modBusy(g)) cx0 = 99;

  for(var i=0; i<game.cats.length; i++){
    var c = game.cats[i];
    if(c.vip && c.state === 'waiting' && game.vipServed >= VIP_TOTAL) leave(c, false);
    if(c.tim && c.state === 'waiting' && game.critScores.length >= game.critTotal) leave(c, false);
    if(c.purr > 0) c.purr -= dt;
    if(c.react > 0) c.react -= dt;
    if(c.state === 'entering'){
      var dir = Math.sign(c.tx - c.x); c.x += dir * 150 * dt;
      if((c.tx - c.x)*dir <= 0){ c.x = c.tx; c.state = c.boss ? 'bossidle' : 'waiting'; }
    }else if(c.state === 'leaving'){
      c.x += c.out * 115 * dt;
    }else if((c.state === 'waiting' || c.state === 'active') && !c.talk && !g.serving && passEl.style.display !== 'block'){
      c.pat -= (c.boss ? 0 : (c.vip ? VIP_PAT : patDrain / (c.state === 'active' ? cx0 : 1))) * dt;
      if(c.pat <= 0) leave(c, true);
    }else if((c.state === 'drinking' || c.state === 'sitting') && !c.talk){
      if(c.state === 'drinking'){
        var vk = c.vip ? VIP_DRINK : 1;
        c.cyc += dt * vk; var sip = c.cyc > .35 && c.cyc < 1.15;
        if(sip){
          c.cup = Math.max(0, c.cup - c.cup0 / 2.2 * dt * vk);
          c.cupFoam = Math.max(0, (c.cupFoam || 0) - .12 * dt);
          if(!c.sip) c.sip = true;
        }else if(c.sip){
          c.sip = false; c.stache = 1.8; sGulp();
        }
        var tl = c.cyc < 1.5 ? 1 : 0;
        c.lift += (tl - c.lift) * Math.min(1, dt*6);
        c.tilt += ((sip ? 1 : 0) - c.tilt) * Math.min(1, dt*8);
        if(c.cyc >= 1.9){
          c.cyc = 0;
          if(c.cup <= .005){
            c.cup = 0; c.cupFoam = 0;
            if((c.vip && game.vipServed < VIP_TOTAL) || (c.tim && game.critScores.length < game.critTotal)){ c.state = 'waiting'; c.pat = 1; c.sip = false; c.lift = 0; c.tilt = 0; c.bub = ''; c.bt = 0; }
            else{ c.state = 'sitting'; c.sit = c.vip ? 1.0 : (c.tim ? 2.2 : (c.boss ? 3.5 : 6 + Math.random()*6)); if(!c.vip && !c.tim && !c.boss) game.dirtyGlasses++; }
          }
        }
      }else{
        c.sip = false;
        c.lift += (0 - c.lift) * Math.min(1, dt*6);
        c.tilt += (0 - c.tilt) * Math.min(1, dt*8);
        if(game.tutDone || !(game.tutStep < 12 || game.tutStep >= 19)) c.sit -= dt;
        if(c.sit <= 0) leave(c, false);
      }
    }
    if(c.bt > 0){ c.bt -= dt; if(c.bt <= 0) c.bub = ''; }
    if(c.stache > 0) c.stache -= dt;
  }
  game.cats = game.cats.filter(function(c){ return !(c.state === 'leaving' && (c.x < -90 || c.x > W + 90)); });

  if(game.phase === 'play'){
    barClockTick(dt);
    game.nextT -= dt;
    if(!game.active && !g.serving && game.nextT <= 0){
      var ws = game.cats.filter(function(c){ return c.state === 'waiting'; }), w = ws[0];
      if(game.vip){ for(var wi=1; wi<ws.length; wi++){ if(ws[wi].pat < w.pat) w = ws[wi]; } }
      if(w) activate(w);
    }
    game.spawnT -= dt;
    if(game.vip){ if(!game.vipSpawned && game.spawnT <= 0) vipSpawn(); }
    else if(game.crit){ if(!game.critSpawned && game.spawnT <= 0) critSpawn(); }
    else if(game.boss){ if(!game.bossSpawned && game.spawnT <= 0) bossSpawn(); }
    else if(game.spawned < NSHIFT && game.spawnT <= 0 && (game.tutDone || game.spawned < game.tutAllow)){
      game.spawnT = spawn() ? (game.rush ? 8.0 + Math.random()*3.0 : 13.0 + Math.random()*4.0) : 4.0;
    }
    if((game.vip ? game.vipSpawned : (game.crit ? game.critSpawned : game.spawned >= NSHIFT)) && game.cats.length === 0 && !game.active && !game.dlg && !game.wash.active && !game.drag.active) closeOrEnd();
  }

  /* Усталость на смене растёт по ИГРОВОМУ времени (а не по секундам): за день (8:30–17:00) ≈ +28, вечером (17:00–20:00) ≈ +23,
     поэтому кот не клюёт носом в 17 часов, а устаёт только к концу смены. */
  if(game.phase === 'play' && game.tutDone && !game.vip && !game.crit && game.needs){
    var fck = game.clock || 0, fdc = (barFatClk == null) ? 0 : Math.max(0, Math.min(6, fck - barFatClk)); barFatClk = fck;
    game.needs.fatigue = cl01(game.needs.fatigue + fdc * (game.shift >= 3 ? .13 : .055) * tamRate());
  }else barFatClk = null;
  var ex = (game.needs && game.needs.fatigue >= 95) ? 1 + .4 * Math.sin(game.time * 11) : 1;
  var baseSpeed = .62 * (1 - game.upg.nozzle * .08);
  var pourSpeed = baseSpeed * (0.85 + g.level * 0.55) * ex;
  if(game.pouringCan > 0){
    game.pouringCan -= dt;
    game.milk = Math.min(1, game.milk + 0.55 * dt);
    if(game.pouringCan <= 0){
      game.pouringCan = 0;
      pourOff();
      tone(880, .1, 'triangle');
      save();
    }
  }

  if(g.pouring){
    var dm = Math.min(game.milk, pourSpeed * dt); if(game.boss && bossAway(g)) dm = 0;
    g.level = Math.min(1, g.level + dm);
    game.milk = Math.max(0, game.milk - dm * 0.24 / (1 + game.upg.barrel * .3));
    if(pn && ac){ pn.frequency.setValueAtTime(135 + g.level * 190, ac.currentTime); }
    if(Math.random() < .35) addBurst(NX, g.y + 25*g.sc - 50*g.sc*g.level, '#ffffff', 1);
    if(g.level >= 1 || game.milk <= 0.002) stopPour();
  }
  if(g.inertia > 0){
    g.inertia -= dt;
    g.level = Math.min(1, g.level + ((game.boss && bossAway(g)) ? 0 : pourSpeed * .62 * dt));
    if(g.inertia <= 0){ g.inertia = 0; g.used = true; g.settle = g.orderType === 'foam' ? 1.6 : .42; }
  }
  if(g.whipping){ g.foam = Math.min(.25, g.foam + .22 * dt); if(g.foam >= .25) stopWhip(); }
  bossTick(dt);
  modUpdate(dt);
  if(g.used && !g.serving && !g.whipping){
    if(g.settle > 0) g.settle -= dt;
    if(g.settle <= 0 && !modBusy(g) && (!modPending(g) || (g.modWait -= dt) <= 0)) serve();
  }
  if(g.serving){
    g.sp += dt * 3.0; var c = game.active;
    if(g.sp >= 1) afterServe();
    else if(c){
      var e = g.sp * g.sp * (3 - 2 * g.sp);
      g.x = GX + (c.x - GX) * e; g.y = GY + (348 - GY) * e; g.sc = 1 - .35 * e;
    }
  }
  if(game.dlg && game.dlg.stage === 1){ game.dlg.t += dt; if(game.dlg.t > 3.5) closeDlg(); }
  tutUpdate(dt);
  refresh();
}

var last = 0;
function fxFatigue(){
  if(game.phase !== 'play' || !game.needs || !game.tutDone) return;
  var f = game.needs.fatigue, nt = game.shift >= 3, T = game.time;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if(nt){ ctx.fillStyle = 'rgba(10,14,48,.22)'; ctx.fillRect(0, 0, W, H); }
  if(f > 60){ var a = Math.min(.55, (f - 60) / 40 * .55) * (.75 + .25 * Math.sin(T * 2)), gr = ctx.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(5,5,20,' + a + ')'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); }
  if(f >= 99){ var lid = (Math.sin(T * 1.3) + 1) / 2, hh = H * .12 * lid; ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(0, 0, W, hh); ctx.fillRect(0, H - hh, W, hh); smt('Z z z... засыпаю на смене', W / 2, 138, 10, '#cfd8ff'); }
}
var barFatClk = null;
function loop(now){
  var dt = Math.min(.05, (now - last) / 1000) || .016;
  last = now; update(dt); render(); fxFatigue();
  requestAnimationFrame(loop);
}


