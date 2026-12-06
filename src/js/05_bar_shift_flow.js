/* ===== ПАСПОРТ и ПОЛИЦИЯ ===== */
function makeDocData(c){
  var r = Math.random();
  if(r < .6){ return {valid: true, name: c.d.fn, by: c.d.by, exp: 2028, photoCat: c, reason: '', fine: 0}; }
  else if(r < .76){ return {valid: false, name: c.d.fn, by: 2011, exp: 2028, photoCat: c, reason: 'Несовершеннолетний (нет 18 лет)!', fine: 30}; }
  else if(r < .88){ return {valid: false, name: c.d.fn, by: c.d.by, exp: 2023, photoCat: c, reason: 'Паспорт просрочен!', fine: 25}; }
  else{
    var others = CATS.filter(function(x){ return x.id !== c.d.id; });
    var other = others[Math.floor(Math.random() * others.length)];
    return {valid: false, name: c.d.fn, by: c.d.by, exp: 2028, photoCat: {d: other, ph: 0, stache: 0, purr: 0, sip: false, state: 'idle', react: 0}, reason: 'Чужая фотография в паспорте!', fine: 40};
  }
}

function callPolice(c, dd){
  var fine = dd.fine + game.day * 2;
  game.money = Math.max(0, game.money - fine); game.st.fines += fine; game.st.err++; game.combo = 0;
  game.police = {t: 8, dur: 8, tick: 0, fine: fine, txt: 'Штраф −' + fine + ' ◈', sub: dd.reason};
  tone(700, .15, 'square', .06); tone(520, .2, 'sawtooth', .04);
  c.bub = 'Только не в участок!'; c.bt = 2.5;
  topBar(); save();
  leave(c, false);
}

function openPassport(){
  var g = game.glass, c = game.active; if(!c || !g.needsDoc || !g.docData) return;
  var dd = g.docData;
  passEl.innerHTML = '<div class="phd"><span>КОШАЧИЙ ПАСПОРТ · 18+</span><span>№' + (1000 + dd.by) + '</span></div>' +
  '<div class="pbody"><canvas id="pcv" width="76" height="76"></canvas>' +
  '<div class="pinfo"><b>Имя:</b> ' + dd.name + '<br><b>Год рожд.:</b> ' + dd.by + ' (сейчас 2026)<br><b>Годен до:</b> ' + dd.exp + ' г.</div></div>' +
  '<div class="phint">Проверь: 1) возраст от 18 лет (рожд. не позже 2008); 2) срок не истёк (не раньше 2026); 3) фото совпадает с котом у стойки. Одобришь фальшивку — приедет полиция и выпишет штраф!</div>' +
  '<div class="pbtns"><button class="bt ok" id="pok">ОДОБРИТЬ</button><button class="bt no" id="pno">ОТКАЗАТЬ</button></div>';
  passEl.style.display = 'block';
  var pcv = $('pcv').getContext('2d');
  drawCat(dd.photoCat, pcv, 38, 54, .62);
  refresh();

  $('pok').onclick = function(){
    au(); sClick(); passEl.style.display = 'none';
    if(dd.valid){
      g.docVerified = true;
      addFloat(c.x, 235, 'Документ в порядке!', '#78c878');
    }else{
      callPolice(c, dd);
    }
    refresh();
  };
  $('pno').onclick = function(){
    au(); sClick(); passEl.style.display = 'none';
    if(!dd.valid){
      var rew = 10; game.money += rew; game.st.earn += rew; game.st.happy++; game.st.serve++; game.total++; game.served++;
      addFloat(c.x, 235, 'Верный отказ! +' + rew + ' ◈', '#78c878');
      tone(880, .1, 'triangle'); topBar(); save();
      c.bub = 'Эх, раскусили... Ладно, пойду.'; c.bt = 2.2;
      setTimeout(function(){ leave(c, false); }, 900);
    }else{
      game.money = Math.max(0, game.money - 6); game.st.fines += 6; game.combo = 0; game.st.err++;
      addFloat(c.x, 235, 'Зря отказали (-6 ◈)', '#e06060');
      tone(200, .15, 'sawtooth'); topBar(); save();
      c.bub = 'Но у меня всё в порядке с документами!'; c.bt = 2.2;
      setTimeout(function(){ leave(c, false); }, 900);
    }
    refresh();
  };
}


/* ===== ЛОТОК ИНГРЕДИЕНТОВ: температура, корица, мёд ===== */
var HINTS = {
  warm: 'Подогрев: держи 🔥 и отпусти, когда столбик в зелёной зоне термометра.',
  cold: 'Охлаждение: держи ❄️ и отпусти, когда столбик в зелёной зоне термометра.',
  cinnamon: 'Корица: каждое нажатие — одна щепотка. Сыпь ровно столько, сколько просят.',
  honey: 'Мёд: держи 🍯, капли идут по одной. Отпусти, когда набралось нужное число.'
};
function zoneOf(m){ if(game.glass.boss && game.glass.bz) return game.glass.bz; var z = MODS[m].zone, w = .03 * game.upg.steamer; return [Math.max(.02, z[0] - w), Math.min(.98, z[1] + w)]; }
function fxDrop(x, y, col, n, vy){ for(var i = 0; i < n; i++) game.particles.push({x: x + (Math.random() - .5) * 8, y: y, vx: (Math.random() - .5) * 14, vy: vy, col: col, t: .5 + Math.random() * .3, sz: 1.5 + Math.random() * 1.5}); }
function ingAvail(){
  var g = game.glass;
  return game.phase === 'play' && game.active && game.active.state === 'active' && g.placed && !g.serving && (!g.needsDoc || g.docVerified) && !game.dlg && !game.police && passEl.style.display !== 'block' && game.view === 0;
}
function updateTray(show){
  var g = game.glass, key = [show ? 1 : 0, (g.mods || []).join(), Object.keys(g.modDone || {}).join(), game.stock.cinnamon, game.stock.honey, game.upg.temp, game.upg.spice, g.heat || '', g.honeyHold ? 1 : 0].join('|');
  if(key === trayKey) return; trayKey = key;
  var vis = show && g.mods && g.mods.length > 0;
  trayEl.style.display = vis ? 'grid' : 'none';
  if(!vis) return;
  for(var m in ingB){
    var M = MODS[m], b = ingB[m], av = M.kind === 'temp' ? (game.upg.temp > 0 || game.boss) : game.upg.spice > 0;
    b.style.display = av ? 'block' : 'none';
    var st = game.stock[m] || 0, want = g.mods.indexOf(m) >= 0;
    b.className = 'ing' + (want ? ' want' : '') + (want && g.modDone[m] ? ' done' : '') + (M.kind === 'dose' && st <= 0 ? ' empty' : '') + ((g.heat === m || (m === 'honey' && g.honeyHold)) ? ' on' : '');
    b.lastChild.textContent = M.kind === 'dose' ? st : '';
  }
}
function ingDown(m){
  if(!ingAvail()) return;
  var g = game.glass, M = MODS[m]; au();
  if(g.mods.indexOf(m) < 0 && !g.wrong[m] && !(g.boss && M.kind === 'temp')){ g.wrong[m] = 1; g.extra = true; addFloat(game.active.x, 245, 'Это не заказывали!', '#e06060'); }
  if(!game.ach['hint_' + m]){ game.ach['hint_' + m] = 1; showEvent(HINTS[m]); }
  if(M.kind === 'temp'){ g.heat = m; tone(m === 'cold' ? 520 : 380, .08, 'triangle', .04); }
  else{
    if(g.modDone[m]) return;
    if((game.stock[m] || 0) <= 0){ tone(150, .1, 'sawtooth', .04); addFloat(game.active.x, 245, 'Закончилось! Купи в лавке', '#e06060'); return; }
    if(m === 'cinnamon') doseAdd('cinnamon');
    else{ g.honeyHold = true; g.honeyT = .55 + .15 * game.upg.dispenser - .12; }
  }
  updateTray(true);
}
function ingUp(m){
  var g = game.glass; if(!g.mods) return;
  if(g.heat === m){
    g.heat = null; pourOff();
    var tm = null; g.mods.forEach(function(x){ if(MODS[x].kind === 'temp') tm = x; });
    if(tm){
      var z = zoneOf(tm), t = g.temp, q, msg, col = '#78c878';
      if(t >= z[0] && t <= z[1]){ q = 0; msg = MODS[tm].ic + ' Идеальная температура!'; }
      else{
        var d = t < z[0] ? z[0] - t : t - z[1];
        q = d <= .09 ? 1 : 2; col = q === 1 ? '#e5c070' : '#e06060';
        if(tm === 'warm') msg = t > z[1] ? (q === 1 ? 'Горячеватое...' : 'Обжёг язык!') : (q === 1 ? 'Тепловато-прохладно...' : 'Едва тёплое');
        else msg = t < z[0] ? (q === 1 ? 'Холодновато...' : 'Ледяная глыба!') : (q === 1 ? 'Прохладновато...' : 'Совсем не холодное');
      }
      g.modDone[tm] = 1; g.modQ[tm] = q; addFloat(game.active.x, 245, msg, col);
      tone(q === 0 ? 1100 : 300, .12, q === 0 ? 'triangle' : 'sawtooth', .05);
    }
  }
  if(m === 'honey' && g.honeyHold){ g.honeyHold = false; if((g.dose.honey || 0) > 0) g.modIdle = Math.max(g.modIdle, .8); }
  updateTray(true);
}
function doseAdd(m){
  var g = game.glass; if(g.modDone[m] || (game.stock[m] || 0) <= 0) return;
  if(g.doseM && g.doseM !== m && !g.modDone[g.doseM]) finalizeDose(g.doseM);
  game.stock[m]--; g.dose[m] = (g.dose[m] || 0) + 1; g.modIdle = 1.15; g.doseM = m;
  if(m === 'cinnamon'){ g.shakeT = .25; fxDrop(g.x, g.y - 50, '#9a5424', 8, 40); tone(900 + Math.random() * 200, .05, 'square', .03); }
  else{ fxDrop(g.x, g.y - 38, '#e8a030', 3, 50); tone(460 + g.dose[m] * 40, .07, 'sine', .05); }
  vib(8); updateTray(true);
}
function finalizeDose(m){
  var g = game.glass; if(!g.active && !game.active) return;
  g.modDone[m] = 1; g.modIdle = 0; g.honeyHold = false;
  var need = g.need[m] || 0, dose = g.dose[m] || 0, diff = Math.abs(dose - need), tol = game.upg.dispenser >= 2 ? 1 : 0;
  var q = need === 0 ? 2 : (diff <= tol ? 0 : (diff <= 1 ? 1 : 2)), msg, col;
  if(q === 0){ msg = 'Идеальная доза!'; col = '#78c878'; }
  else if(q === 1){ msg = dose > need ? 'Чуть многовато...' : 'Чуть маловато...'; col = '#e5c070'; }
  else{ msg = dose > need ? (m === 'cinnamon' ? 'Слишком много! Апчхи!' : 'Слишком сладко!') : 'Почти нет добавки...'; col = '#e06060'; }
  if(need > 0) g.modQ[m] = q; else g.modQ[m] = 2;
  if(game.active) addFloat(game.active.x, 245, msg, col);
  tone(q === 0 ? 1100 : 300, .12, q === 0 ? 'triangle' : 'sawtooth', .05); save(); updateTray(true);
}
function modBusy(g){ return !!(g.heat || g.honeyHold || g.modIdle > 0); }
function modUpdate(dt){
  var g = game.glass; if(!g.dose) return;
  if(game.phase !== 'play' || !game.active || g.serving){ g.heat = null; g.honeyHold = false; return; }
  if(g.shakeT > 0) g.shakeT -= dt;
  if(g.heat){
    var dir = g.heat === 'warm' ? 1 : -1;
    g.temp = Math.max(0, Math.min(1, g.temp + dir * (g.boss ? BOSS_CFG.heatSpeed : .22) * dt));
    if(Math.random() < .5) fxDrop(g.x + (Math.random() - .5) * 20, g.y - 28, g.heat === 'warm' ? 'rgba(255,255,255,.75)' : '#bfe8ff', 1, g.heat === 'warm' ? -40 : 8);
    if(g.temp >= 1 || g.temp <= 0) ingUp(g.heat);
  }
  if(g.honeyHold){
    var iv = .55 + .15 * game.upg.dispenser; g.honeyT += dt;
    if(g.honeyT >= iv){ g.honeyT -= iv; if((game.stock.honey || 0) > 0 && (g.dose.honey || 0) < 6) doseAdd('honey'); else ingUp('honey'); }
  }
  if(g.modIdle > 0 && !g.honeyHold){ g.modIdle -= dt; if(g.modIdle <= 0 && g.doseM && !g.modDone[g.doseM]) finalizeDose(g.doseM); }
}
function drawModFx(g){
  var t = game.time, tm = null, i, k;
  (g.mods || []).forEach(function(m){ if(MODS[m].kind === 'temp') tm = m; });
  if(tm || g.heat){
    var gx = (g.boss ? GX : g.x) - 42, gy = g.boss ? 352 : 392, gh = g.boss ? 104 : 56;
    ctx.fillStyle = 'rgba(20,12,6,.75)'; rr(gx - 7, gy - 6, 14, gh + 22, 6); ctx.fill();
    ctx.strokeStyle = '#8a6a34'; ctx.lineWidth = 1.5; rr(gx - 7, gy - 6, 14, gh + 22, 6); ctx.stroke();
    ctx.fillStyle = '#0e0804'; rr(gx - 3, gy, 6, gh, 3); ctx.fill();
    if(tm){
      var z = zoneOf(tm), zy0 = gy + gh * (1 - z[1]), zy1 = gy + gh * (1 - z[0]);
      ctx.fillStyle = 'rgba(120,230,120,' + (.45 + .2 * Math.sin(t * 6)) + ')'; ctx.fillRect(gx - 6, zy0, 12, zy1 - zy0);
      if(g.boss){ ctx.fillStyle = 'rgba(160,255,160,' + (.7 + .3 * Math.sin(t * 9)) + ')'; ctx.fillRect(gx - 9, (zy0 + zy1) / 2 - .75, 18, 1.5); }
      ctx.fillStyle = '#9be09b'; ctx.fillRect(gx - 8, zy0, 3, 1); ctx.fillRect(gx - 8, zy1, 3, 1); ctx.fillRect(gx + 5, zy0, 3, 1); ctx.fillRect(gx + 5, zy1, 3, 1);
    }
    var tp = Math.max(0, Math.min(1, g.temp)), col = tp > .5 ? 'rgb(' + Math.round(220 + 30*(tp-.5)*2) + ',' + Math.round(110 - 50*(tp-.5)*2) + ',60)' : 'rgb(' + Math.round(70 + 100*tp*2) + ',' + Math.round(160 + 20*tp*2) + ',232)';
    ctx.fillStyle = col; rr(gx - 2, gy + gh * (1 - tp), 4, gh * tp + 1, 2); ctx.fill();
    ctx.beginPath(); ctx.arc(gx, gy + gh + 6, 5, 0, 7); ctx.fillStyle = col; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(gx - 1, gy + gh + 5, 2, 0, 7); ctx.stroke();
    if(tm && !g.modDone[tm]) TX(MODS[tm].ic, gx, gy - 14, 12, '#fff');
  }
  var idx = 0;
  (g.mods || []).forEach(function(m){
    if(MODS[m].kind !== 'dose') return;
    var dn = g.dose[m] || 0, nd = g.need[m] || 0, done = g.modDone[m], ok = done ? (g.modQ[m] === 0 ? '#9be09b' : (g.modQ[m] === 1 ? '#e5c070' : '#ff9a88')) : '#ffe8b8';
    TX(MODS[m].ic + ' ' + dn + '/' + nd, g.x, g.y - 46 - idx * 13, 10, ok); idx++;
  });
  if(g.honeyHold){
    var top = g.y + 25*g.sc - 50*g.sc*(g.level + g.foam);
    ctx.strokeStyle = '#e8a030'; ctx.lineWidth = 2.2 + Math.sin(t * 20) * .5; ctx.beginPath(); ctx.moveTo(g.x, g.y - 70); ctx.lineTo(g.x, top); ctx.stroke();
    R('#8a5a1c', g.x - 7, g.y - 82, 14, 12); R('#e8a030', g.x - 6, g.y - 80, 12, 8); R('#c8985a', g.x - 8, g.y - 84, 16, 3);
  }
  if(g.shakeT > 0){
    ctx.save(); ctx.translate(g.x + 14, g.y - 66); ctx.rotate(.9 + Math.sin(t * 50) * .2);
    R('#1a0f07', -6, -9, 12, 18); R('#c8985a', -5, -8, 10, 4); R('#f0e4c8', -5, -4, 10, 11); R('#8a4a1e', -3, -1, 6, 4); ctx.restore();
  }
  if(g.temp > .62 && (tm === 'warm' || g.heat === 'warm')){
    for(i = 0; i < 4; i++){ ctx.fillStyle = 'rgba(255,255,255,' + (.22 - ((t * 18 + i * 9) % 26) / 150) + ')'; ctx.beginPath(); ctx.arc(g.x - 9 + i * 6 + Math.sin(t * 3 + i) * 2, g.y - 28 - ((t * 18 + i * 9) % 26), 3, 0, 7); ctx.fill(); }
  }
}
(function(){
  ['warm', 'cold', 'cinnamon', 'honey'].forEach(function(m){
    var b = document.createElement('button'); b.className = 'ing'; b.innerHTML = MODS[m].ic + '<small></small>'; b.style.display = 'none';
    trayEl.appendChild(b); ingB[m] = b;
    b.addEventListener('pointerdown', function(e){ e.preventDefault(); try{ b.setPointerCapture(e.pointerId); }catch(x){} ingDown(m); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function(ev){ b.addEventListener(ev, function(){ ingUp(m); }); });
  });
})();

function resetGlass(){
  var g = game.glass;
  g.placed = false; g.x = GX; g.y = GY; g.sc = 1; g.level = 0; g.pouring = false; g.inertia = 0; g.used = false;
  g.serving = false; g.settle = 0; g.sp = 0; g.orderType = 'normal'; g.foam = 0; g.whipping = false;
  g.needsDoc = false; g.docVerified = false; g.docData = null; g.needsSnack = null; g.snackGiven = false; g.pressure = 0; g.taste = null; g.mods = []; g.modDone = {}; g.modWait = 14; g.need = {}; g.dose = {}; g.modQ = {}; g.temp = .5; g.heat = null; g.honeyHold = false; g.honeyT = 0; g.modIdle = 0; g.doseM = null; g.extra = false; g.wrong = {}; g.mtaste = null; g.shakeT = 0;
  g.boss = false; g.bz = null; g.off = 0; g.rs = 'idle'; g.tgoal = null;
}

function showEvent(txt){
  var el = $('evt'); if(!el) return;
  el.textContent = txt; el.style.display = 'block'; evtT = Math.max(7, txt.length * .14);
}

/* ===== СОБЫТИЯ СМЕНЫ ===== */
function triggerRandomEvent(){
  game.evtKind = 'calm'; game.heavyRain = false; game.rush = false; game.priceMult = 1; game.blackout = 0; NSHIFT = 14;
  if(!game.tutDone) return;
  if((game.shiftNo || 0) === 0){ game.evtKind = 'calm'; return; }
  var r = Math.random(), k;
  if(r < .35) k = 'calm'; else if(r < .6) k = 'blackout'; else if(r < .85) k = 'rush'; else k = 'rain';
  game.evtKind = k;
  if(k === 'calm'){ showEvent('Тихая смена. Дождь стучит по стеклу, в баре тепло и уютно.'); }
  else if(k === 'blackout'){ game.blackout = 28; showEvent('Отключился свет! Гости терпеливее, но в темноте легко промахнуться.'); }
  else if(k === 'critic'){ showEvent('Сегодня заглянет кошачий критик: двойная оплата за хороший налив, но он строг!'); }
  else if(k === 'rush'){ game.rush = true; NSHIFT = 17; game.priceMult = 1.15; showEvent('Час пик! Гостей больше и они торопятся. Оплата +15%.'); }
  else{ game.heavyRain = true; game.priceMult = 1.1; showEvent('Ливень за окном! Мокрые гости ценят тепло: оплата +10%.'); }
}

function startShift(){
  var st = game.st;
  /* часы бара: смена идёт от прибытия на работу до 20:00 */
  (function(){ var c0 = (game.tutDone && game.clock != null) ? game.clock : (8 * 60 + 30); c0 = Math.max(8 * 60, Math.min(c0, 19 * 60)); game.clock = c0; game.shiftC0 = c0; BAR_CLK = ''; })();
  game.vip = !!game.tutDone && ((game.shiftNo || 0) + 1) % VIP_EVERY === 0; game.vipServed = 0; game.vipSpawned = false; game.vipSave = null;
  game.crit = false; game.critSpawned = false; game.critScores = []; game.critPlan = []; if(!game.vip && game.tutDone && critDue()) game.crit = true;
  game.boss = false; game.bossDone = false; game.bossStage = 0; game.bossSpawned = false; game.bossRes = null; game.bossRetry = 0;
  st.serve = 0; st.happy = 0; st.perf = 0; st.tips = 0; st.acc = 0; st.err = 0; st.m0 = game.money; st.earn = 0; st.spent = 0; st.fines = 0; st.bc = 0;
  game.cats = []; game.active = null; game.dlg = null; dlgEl.style.display = 'none'; passEl.style.display = 'none'; game.closing = null; game.closedOK = false;
  game.served = 0; game.spawned = 0; game.nextT = .5; game.spawnT = 1.0; game.priceMult = 1; game.canShift = 0; game.police = null;
  game.basket.taps = 0; game.basket.reward = 0; game.basket.t = 0;
  game.view = 0; game.drag.active = false; game.drag.type = null; game.wash.active = false; game.wash.t = 0; game.kitchenStep = 0;
  // стаканы, оставшиеся в руках у прошлых гостей, возвращаются на полку
  game.cleanGlasses = Math.max(game.cleanGlasses, game.glassTotal - game.dirtyGlasses);
  resetGlass(); game.phase = 'play'; sumEl.classList.add('hid'); shopEl.classList.add('hid'); bookEl.classList.add('hid'); optsEl.classList.add('hid');
  if(game.vip) vipStart(); else if(game.crit) critStart(); else triggerRandomEvent();
  game.goals = (game.vip || game.crit) ? [] : pickGoals();
  game.revApplied = false;
  if(!game.vip && !game.crit && game.review && game.review.left > 0){
    game.priceMult *= game.review.mult; game.revApplied = true;
    var rvTxt = '📝 Отзыв Тимона действует: ' + critEffTxt(game.review) + '.';
    setTimeout(function(){ if(game.phase === 'play' && game.revApplied) showEvent(rvTxt); }, 7600);
  }
  game.pendingHome = false; game.forceNight = false; homeInit();
  if(game.tutDone && (game.shiftNo || 0) > 0){
    var mood = needsMood();
    if(mood !== 1){ game.priceMult *= mood; if(game.evtKind === 'calm') showEvent(mood < 1 ? 'Ты голоден или устал: оплата ' + Math.round((mood - 1) * 100) + '%. Дома нужно поесть, попить и выспаться.' : 'Ты выспался и сыт: оплата +' + Math.round((mood - 1) * 100) + '%.'); }
  }
  if(!game.tutDone){ NSHIFT = 2; game.goals = []; game.tutStep = 0; game.tutAllow = 0; game.tutT = 0; tutEv = {}; tutLast = ''; game.spawnT = 99999; }
  // защита от тупика: пустой бочонок и нет денег на бидон
  if(!game.vip && game.milk < .12 && game.money < milkPrice() && !game.warehouseCan){
    game.milk = Math.min(1, game.milk + .4);
    showEvent('Поставщик в долг оставил немного молока. Береги запасы!');
  }
  topBar(); refresh();
}

function vipStart(){
  game.evtKind = 'calm'; game.heavyRain = false; game.rush = false; game.priceMult = 1; game.blackout = 0; NSHIFT = 8;
  game.vipSave = {c: game.cleanGlasses, d: game.dirtyGlasses, m: game.milk};
  game.spawnT = 1.2;
  showEvent('⭐ Пришли МИЯ и МАО! Молоко и стаканы бесконечные — наливай быстро и точно!');
}
function vipSpawn(){
  game.vipSpawned = true;
  VIPS.forEach(function(d, i){
    var slot = i ? 2 : 0;
    rel(d.id).visits++;
    game.cats.push({
      d: d, slot: slot, x: i ? W + 90 : -90, tx: i ? 240 : 84, state: 'entering',
      bub: '', bt: 0, cup: 0, cup0: 0, cupFoam: 0, cyc: 0, lift: 0, tilt: 0,
      sip: false, sit: 0, stache: 0, purr: 0, pat: 1, res: 0, talk: false, react: 0, rr: 0,
      ph: Math.random()*6, isSpecial: false, gotSnack: false, critic: false, vip: true
    });
  });
  sStep(); tone(660, .1, 'triangle'); tone(880, .14, 'triangle');
}
function spawn(){
  var used = game.cats.filter(function(c){ return c.state !== 'leaving'; }).map(function(c){ return c.slot; });
  var free = [0, 1, 2].filter(function(i){ return used.indexOf(i) === -1; });
  if(free.length === 0) return false;
  var slot = free[Math.floor(Math.random() * free.length)];
  var inBar = game.cats.map(function(c){ return c.d.id; });
  var pool = CATS.filter(function(c){ return inBar.indexOf(c.id) === -1 && c.id !== game.last; });
  var d = Math.random() < NPC_SHARE ? genNpc() : pool[Math.floor(Math.random() * pool.length)]; game.last = d.id;
  var left = Math.random() < .5;
  rel(d.id).visits++;
  game.cats.push({
    d: d, slot: slot, x: left ? -80 : W + 80, tx: SLOTS[slot], state: 'entering',
    bub: '', bt: 0, cup: 0, cup0: 0, cupFoam: 0, cyc: 0, lift: 0, tilt: 0,
    sip: false, sit: 0, stache: 0, purr: 0, pat: 1, res: 0, talk: false, react: 0, rr: 0,
    ph: Math.random()*6, isSpecial: false, gotSnack: false,
    critic: game.evtKind === 'critic' && game.spawned === 2
  });
  game.spawned++; sStep(); return true;
}

function activate(c){
  var g = game.glass; game.active = c; c.state = 'active'; resetGlass();
  if(c.tim){ critActivate(c); return; }
  var oType = 'normal';
  var r = Math.random();
  if(c.vip) oType = 'normal';
  else if((game.day > 1 || game.shift >= 1) && r < .26) oType = 'aged';
  else if(game.upg.foam > 0 && r > .68) oType = 'foam';

  if(!game.tutDone) oType = 'normal';
  g.orderType = oType;
  g.target = oType === 'foam' ? (.48 + Math.random()*.22) : (.52 + Math.random()*.32);

  if(!game.tutDone) g.target = .55 + Math.random() * .2;
  var intro = c.d.i;
  if(c.vip) intro = VIPSAY[Math.floor(Math.random() * VIPSAY.length)];
  if(c.critic) intro = 'Я кошачий критик. Оценю ваш налив. ' + intro;
  if(oType === 'aged'){
    g.needsDoc = true; g.docData = makeDocData(c);
    intro = 'Мне бы выдержанного сливкового (18+). Вот паспорт!';
  }else if(oType === 'foam'){
    intro += ' И с пышной пенкой!';
  }else{
    // любимый заказ: у каждого кота свой характер в наливании
    var tz = TASTE[c.d.id];
    if(tz && game.tutDone && Math.random() < .7){
      g.taste = tz;
      g.target = tz.k === 'prec' ? (.52 + Math.random()*.3) : (tz.lo + Math.random()*(tz.hi - tz.lo));
      intro += tz.say;
    }
  }

  if(!c.vip && game.upg.snacks > 0 && Math.random() < .45){
    g.needsSnack = Math.random() < .5 ? 'fish' : 'cookie';
    intro += g.needsSnack === 'fish' ? ' И рыбный снек!' : ' И печеньку!';
  }

  if(!c.vip && oType !== 'aged'){
    var mtz = MTASTE[c.d.id];
    if(mtz && modAvailable(mtz.m) && Math.random() < .6){ g.mtaste = mtz; intro += mtz.say + addMod(g, mtz.m); }
    var hasT = g.mods.some(function(x){ return MODS[x].kind === 'temp'; });
    if(!hasT && game.upg.temp > 0 && Math.random() < .4){ intro += addMod(g, Math.random() < .5 ? 'warm' : 'cold'); }
    var hasD = g.mods.some(function(x){ return MODS[x].kind === 'dose'; });
    if(!hasD && game.upg.spice > 0 && Math.random() < .35){
      var dl = ['cinnamon', 'honey'].filter(modAvailable);
      if(dl.length) intro += addMod(g, dl[Math.floor(Math.random() * dl.length)]);
    }
  }
  c.bub = intro; c.bt = Math.max(7, intro.length * .13); refresh();
}

function canPour(){
  var g = game.glass;
  return game.phase === 'play' && game.milk > 0.005 && game.active && game.active.state === 'active' && (!g.needsDoc || g.docVerified) && g.placed && !g.used && g.inertia <= 0 && !g.serving && !game.dlg && passEl.style.display !== 'block';
}
function startPour(){
  if(!canPour() || game.glass.pouring) return;
  game.glass.pouring = true; pourOn(140); game.active.bt = 0; game.active.bub = ''; refresh();
}
function stopPour(){
  var g = game.glass; if(!g.pouring) return;
  g.pouring = false;
  g.inertia = Math.max(0.18, 0.42 - game.upg.nozzle*0.08);
  pourOff(); refresh();
}
function startWhip(){
  var g = game.glass;
  if(g.orderType !== 'foam' || !g.placed || !g.used || g.serving || g.whipping) return;
  g.whipping = true; pourOn(260); refresh();
}
function stopWhip(){
  var g = game.glass; if(!g.whipping) return;
  g.whipping = false; g.settle = .35; pourOff(); refresh();
}

function serve(){
  var g = game.glass, c = game.active; if(!c || g.serving) return;
  if(c.boss){ bossJudge(c, g); return; }
  g.level = Math.max(g.level, .02); g.serving = true; g.sp = 0; c.state = 'reacting';
  var tolBonus = game.upg.nozzle * .014;
  var totalLv = g.level + (g.orderType === 'foam' ? g.foam*.5 : 0);
  var diff = Math.abs(totalLv - g.target);
  var bullseye = diff < .018 + tolBonus*.35;
  var r;
  if(diff < .055 + tolBonus) r = 0;
  else if(diff < .105 + tolBonus) r = 1;
  else if(diff < .18 + tolBonus) r = 2;
  else r = totalLv < g.target ? 3 : 4;
  if(g.orderType === 'foam' && g.foam < .06 && r < 2) r = 2;
  if(g.needsSnack && !g.snackGiven && r < 2) r = 2;
  if(modPending(g) && r < 2) r = 2;
  var qBad = (g.mods || []).some(function(m){ return g.modDone[m] && g.modQ[m] === 2; });
  if((qBad || g.extra) && r < 1) r = 1;

  if(c.tim) game.critScores.push(critScoreGlass(g, r));
  c.res = r; c.isSpecial = (g.orderType === 'aged'); c.gotSnack = g.snackGiven; c.temp = (g.mods || []).filter(function(m){ return (m === 'warm' || m === 'cold') && g.modDone[m]; })[0] || null;
  var st = game.st;
  var pre = PAY(c.d.b + game.upg.barrel*6)[r];
  if(g.orderType === 'aged' && r < 2) pre += 8;
  if(g.orderType === 'foam' && r < 2) pre += 8;
  if(g.needsSnack && g.snackGiven) pre += 8;
  if(r < 2) (g.mods || []).forEach(function(m){ if(g.modDone[m]){ var mq = g.modQ[m] || 0; pre += Math.round(MODS[m].b * (mq === 0 ? 1.4 : (mq === 1 ? .8 : 0))); } });
  if(g.extra) pre = Math.max(2, pre - 4);
  var tz = g.taste, sat = false;
  if(tz && r < 2){ sat = tz.k === 'prec' ? diff < .03 : true; }
  if(sat) pre += tz.bonus;
  var msat = !!(g.mtaste && g.modDone[g.mtaste.m] && (g.modQ[g.mtaste.m] || 0) <= 1 && r < 2);
  if(msat) pre += g.mtaste.bonus;
  var basePay = Math.round(pre * payScale() * game.priceMult);

  var critNote = '';
  if(c.critic){
    if(r < 2){ basePay *= 2; critNote = ' 📝x2'; unlock('critic'); }
    else{ basePay = Math.round(basePay * .5); critNote = ' 📝 разочарован'; }
  }

  if(bullseye && r === 0){
    basePay += 10; unlock('bull');
  }

  if(r === 0){
    game.combo++; game.bestCombo = Math.max(game.bestCombo, game.combo);
    if(game.combo > 1) basePay += Math.min(12, game.combo * 2);
  }else if(r > 1){
    game.combo = 0;
  }
  st.bc = Math.max(st.bc, game.combo);

  game.money = Math.max(0, game.money + basePay);
  st.serve++; game.total++; game.served++; if(game.vip) game.vipServed++; st.acc += Math.max(0, 1 - diff*4);
  if(r < 2) st.happy++;
  if(r === 0) st.perf++;
  if(r > 2) st.err++;

  var rl = rel(c.d.id);
  var decorBonus = game.upg.decor > 0 ? 1 : 0;
  if(r === 0){
    rl.aff += 1 + decorBonus + (bullseye ? 1 : 0);
    addBurst(c.x, 260, bullseye ? '#fff070' : '#ffd890', bullseye ? 10 : 6);
  }
  else if(r === 1 && decorBonus){ rl.aff += 1; }
  if(sat){ rl.aff += 1; unlock('taste1'); addFloat(c.x, 212, '♥ Любимый заказ! +' + tz.bonus, '#e08090'); }
  if(msat){ rl.aff += 1; unlock('taste1'); addFloat(c.x, 196, '♥ Любимая добавка! +' + g.mtaste.bonus, '#e08090'); }
  if(c.critic && r >= 2) rl.aff = Math.max(0, rl.aff - 1);

  var tip = 0;
  if(rl.aff >= 4 && r < 2){ tip += 2 + game.upg.jukebox + (bullseye ? 3 : 0); }
  if(tip > 0){ game.money += tip; st.tips += tip; game.jarT = .7; }
  st.earn += basePay + tip;

  var tag = bullseye ? '★ СВЕРХ-ИДЕАЛ! ' : (r === 0 ? 'ИДЕАЛЬНО! ' : '');
  var label = tag + (basePay >= 0 ? '+' : '') + basePay + ' ◈' + (tip ? ' (+' + tip + ' чаевые)' : '') + critNote;
  addFloat(c.x, 235, label, bullseye ? '#fff060' : (r === 0 ? '#ffd890' : (r > 2 ? '#e06060' : '#c8b898')), 1.5);

  sRes(r); if(basePay > 0){ setTimeout(function(){ tone(1568, .07, 'triangle', .05); setTimeout(function(){ tone(2093, .09, 'triangle', .05); }, 70); }, 160); }
  topBar(); save();
}

var BAR_END = 20 * 60, BAR_CLK = '';
function barClockTick(dt){
  var c0 = game.shiftC0 == null ? 8 * 60 + 30 : game.shiftC0;
  var tot = Math.max(1, game.vip ? VIP_TOTAL : NSHIFT);
  var busy = !!game.active || game.cats.some(function(c){ return c.state === 'waiting' || c.state === 'drinking' || c.state === 'reacting'; });
  var pr = game.closing ? 1 : Math.min(1, (game.served + (busy ? .45 : 0)) / tot);
  var tg = c0 + (BAR_END - c0) * pr;
  if(game.clock == null || game.clock < c0) game.clock = c0;
  if(tg > game.clock) game.clock += (tg - game.clock) * Math.min(1, dt * .9);
  var str = fmtClock(game.clock);
  if(str !== BAR_CLK){ BAR_CLK = str; var e = $('dspan'); if(e) e.textContent = extDateStr(game.day) + ' · ' + str; }
}

function afterServe(){
  var g = game.glass, c = game.active; if(!c) return;
  if(c.boss && !c.bossOK){ bossReject(c, g); return; }
  c.cup = c.cup0 = g.level; c.cupFoam = g.foam; c.state = 'drinking'; c.cyc = 0; c.lift = 0; c.tilt = 0; c.bub = c.d.r[c.res]; c.bt = 4.2;
  c.react = 2.6; c.rr = c.res;
  if(c.res === 0){ c.purr = 2; sPurr(); }
  game.shift = game.forceNight ? 3 : Math.min(3, Math.floor(game.served * 4 / Math.max(1, game.vip ? VIP_TOTAL : NSHIFT)));
  resetGlass(); game.active = null; game.nextT = game.vip ? .2 : (game.crit ? 1.2 : 2.2); refresh();
}

function leave(c, angry){
  if(angry){ game.combo = 0; addFloat(c.x, 230, 'Ушёл не дождавшись...', '#e06060'); topBar();  }
  c.state = 'leaving'; c.out = c.x < W/2 ? -1 : 1; c.bub = angry ? 'Слишком долго...' : (c.bub || ''); c.bt = angry ? 1.5 : (c.bt || 0);
  if(c.tim){ c.bub = angry ? 'Возмутительное обслуживание. Я напишу об этом.' : critFarewell(); c.bt = 5; }
  if(c.boss){ c.bub = 'Спасибо, бармен! Спокойной ночи! Мур!'; c.bt = 3.5; }
  if(game.active === c){
    if(game.glass.placed && !game.glass.serving) game.cleanGlasses++;
    pourOff(); game.active = null; resetGlass();
  }
  refresh();
}

function openDlg(c){ if(c.d.npc){ c.purr = 1.4; sPurr(); return; }
  if(game.dlg || game.glass.pouring || game.glass.whipping || passEl.style.display === 'block' || c.state === 'leaving' || c.state === 'entering' || c.state === 'reacting') return;
  var u = unseen(c); var rl0 = rel(c.d.id), sy = STORY[c.d.id], storyNow = !!(sy && !rl0.story && rl0.aff >= 5 && !c.d.npc);
  if(u.length === 0 && !storyNow){
    var cl = CHAT[c.d.id] || CHATTER, msg = cl[Math.floor(Math.random() * cl.length)];
    c.bub = msg; c.bt = 4.5;
    if(rel(c.d.id).aff >= 3){ c.purr = 1.5; sPurr(); addBurst(c.x, 250, '#e07080', 6); }
    return;
  }
  var idx = u[0], q = c.d.q[idx], qq = null; if(storyNow){ qq = sy; q = sy; idx = -1; } game.dlg = {c: c, idx: idx, qq: qq, stage: 0, t: 0}; c.talk = true; tutAdv(2);
  var hearts = ''; for(var i=0; i<Math.min(5, Math.max(0, rel(c.d.id).aff)); i++) hearts += '♥';
  var btnsHtml = '';
  for(var i=0; i<q[1].length; i++){
    btnsHtml += '<button class="bt" data-i="' + i + '">' + q[1][i][0] + '</button>';
  }
  dlgEl.innerHTML = '<div class="nm"><span>' + c.d.n.toUpperCase() + '</span><span class="hearts">' + hearts + '</span></div><div class="tx">' + q[0] + '</div>' + btnsHtml;
  dlgEl.style.display = 'block'; refresh();
}

dlgEl.addEventListener('click', function(e){
  var d = game.dlg; if(!d) return; au(); sClick();
  if(d.boss){ bossDlgClick(e); return; }
  if(d.stage === 1){ closeDlg(); return; }
  var b = e.target.closest('button'); if(!b) return;
  var ch = (d.qq || d.c.d.q[d.idx])[1][parseInt(b.dataset.i, 10)], rl = rel(d.c.d.id);
  var delta = ch[1] + (ch[1] > 0 && game.upg.decor > 1 ? 1 : 0);
  rl.aff = Math.max(0, rl.aff + delta); if(d.qq){ rl.story = 1; game.money += d.qq.rw; game.st.earn += d.qq.rw; addFloat(d.c.x, 205, '+' + d.qq.rw + ' ◈ сюжет', '#ffd870'); topBar(); } else rl.seen.push(d.idx);
  if(delta > 0){ addBurst(d.c.x, 250, '#e07080', 8); addFloat(d.c.x, 225, '+' + delta + ' ♥', '#e08090'); }
  d.stage = 1; d.t = 0;
  dlgEl.innerHTML = '<div class="nm">' + d.c.d.n.toUpperCase() + '</div><div class="tx">' + ch[2] + '</div><button class="bt">ОК</button>'; save();
});

function closeDlg(){
  var d = game.dlg; if(!d) return;
  d.c.talk = false; game.dlg = null; dlgEl.style.display = 'none'; refresh();
}

/* ===== ИТОГИ СМЕНЫ ===== */
function starsFor(s){
  if(!s.serve) return 0;
  var pts = (s.acc / s.serve) * 50 + (s.happy / s.serve) * 30 + Math.min(10, s.perf * 3) + Math.min(10, s.bc * 2.5) - s.err * 5;
  return pts >= 88 ? 5 : (pts >= 74 ? 4 : (pts >= 58 ? 3 : (pts >= 40 ? 2 : 1)));
}
var RATE = ['', 'Тяжёлая смена', 'Неплохо', 'Хорошая смена', 'Отличная смена!', 'Безупречно! Легенда бара!'];

function endShift(){
  game.phase = 'summary'; refresh();
  game.shiftNo = (game.shiftNo || 0) + 1;
  if((game.vip || game.crit || game.boss) && game.vipSave){ game.cleanGlasses = game.vipSave.c; game.dirtyGlasses = game.vipSave.d; game.milk = game.vipSave.m; game.vipSave = null; }
  var s = game.st, e = game.money - s.m0, acc = s.serve ? Math.round(s.acc / s.serve * 100) : 0;
  var gr = 0; (game.goals || []).forEach(function(g){ if(goalDone(g, true)) gr += g.r; });
  var nb = (game.shift >= 3 && !game.vip && !game.crit) ? 25 : 0; if(nb){ game.money += nb; s.earn += nb; e += nb; }
  if(gr){ game.money += gr; s.earn += gr; e += gr; }
  var cvt = game.crit ? critApply() : null; if(cvt){ e += cvt.cash; s.earn += cvt.cash; }
  var revTxt = ''; if(game.revApplied && game.review){ game.review.left--; if(game.review.left <= 0){ revTxt = 'отзыв закончился'; game.review = null; } else revTxt = critEffTxt(game.review); } game.revApplied = false;
  var stars = starsFor(s);
  if(stars >= 5) unlock('stars5');
  if(game.vip && s.serve >= 10){ unlock('vip'); if(!game.ach.vipframe){ game.ach.vipframe = 1; showEvent('Рамка с Мией и Мао теперь висит на стене бара!'); } game.money += 60; s.earn += 60; e += 60; }
  var latePen = 0; if(game.late){ latePen = Math.max(0, Math.round(s.earn * .1)); game.money -= latePen; s.earn -= latePen; e -= latePen; } game.late = false;
  sumEl.classList.remove('hid');
  var rows = [
    ['Смена', game.vip ? '⭐ Мия и Мао' : (game.crit ? '📝 Критик Тимон' : dayLabel() + ' · ' + fmtClock(game.shiftC0 == null ? BUS_ARR : game.shiftC0) + '–20:00')],
    ['Обслужено', s.serve + '/' + (game.vip ? VIP_TOTAL : NSHIFT)],
    ['Заработано', '+' + s.earn + ' ◈'],
    ['Закупки (молоко, стаканы)', '−' + s.spent + ' ◈'],
    ['Штрафы', '−' + s.fines + ' ◈'],
    ['Итого за смену', (e >= 0 ? '+' : '') + e + ' ◈'],
    ['Мечта: PS5 + GTA 6', dreamPct() + '%'],
    ['Средняя точность', acc + '%'],
    ['Довольных клиентов', s.happy + '/' + s.serve],
    ['Идеальных / лучшее комбо', s.perf + ' / x' + s.bc],
    ['Ошибок', s.err],
    ['Награда за цели', '+' + gr + ' ◈']
  ].concat(latePen ? [['Опоздание на работу (−10%)', '−' + latePen + ' ◈']] : []).concat(nb ? [['Ночная надбавка', '+' + nb + ' ◈']] : []).concat(game.closedOK ? [['Закрытие смены', '✔ стаканы · молоко · стойка']] : [])
    .concat(cvt ? [['Вердикт Тимона', '★'.repeat(cvt.stars) + '☆'.repeat(5 - cvt.stars)], ['Рецензия', cvt.fx.t + (game.review ? ': ' + critEffTxt(game.review) : '')], ['Бонус критика', '+' + cvt.cash + ' ◈']] : [])
    .concat(revTxt ? [['Отзыв Тимона', revTxt]] : [])
    .concat(game.bossRes ? [['🌙 Молька (ночной гость)', '+' + game.bossRes.pay + ' ◈ · попыток: ' + (game.bossRes.tries + 1)]] : []);
  var rowsHtml = '';
  for(var i=0; i<rows.length; i++){
    rowsHtml += '<div class="row"><span>' + rows[i][0] + '</span><b>' + rows[i][1] + '</b></div>';
  }
  var starsHtml = '<div class="stars">';
  for(var i=0; i<5; i++) starsHtml += '<i class="' + (i < stars ? 'on' : '') + '" style="animation-delay:' + (.2 + i*.25) + 's">★</i>';
  starsHtml += '</div><div class="rate">' + RATE[stars] + '</div>';
  var jar = '<div class="jarrow"><span>🫙 Банка чаевых</span><b>+' + s.tips + ' ◈</b></div>';
  sumEl.innerHTML = '<div class="box"><div class="st">КОНЕЦ СМЕНЫ</div>' + starsHtml + rowsHtml + jar +
  '<button class="bt" id="goshop" style="margin:.6em auto .5em;display:block">МАГАЗИН БАРА (' + game.money + ' ◈)</button>' +
  '<button class="bt p" id="nx" style="margin:0 auto;display:block">🚌 НА АВТОБУС</button></div>';
  $('goshop').onclick = function(){ au(); sClick(); openShop(); };
  $('nx').onclick = function(){ au(); sClick(); leaveBar(); };
  game.lastEarn = e; homeInit(); needsAfterShift(); game.clock = 20 * 60; game.homeReady = false; game.pendingHome = true;
  save();
}


/* ===== ЗАКРЫТИЕ СМЕНЫ: чистые стаканы, молоко от 50%, протереть стойку тряпкой ===== */
var CLS = {key: ''};
function closeOrEnd(){ if(game.boss){ if(game.bossDone) endShift(); return; } if(game.vip || game.crit || !game.tutDone){ endShift(); return; } if(!game.closing) startClosing(); }
function startClosing(){
  var st = [], n = 5 + Math.floor(Math.random() * 3), i;
  for(i = 0; i < n; i++) st.push({x: 34 + i * (280 / n) + Math.random() * 24, y: 378 + Math.random() * 74, r: 13 + Math.random() * 9, d: 1, k: Math.random()});
  game.closing = {stains: st, rag: false, rx: 128, ry: 452, lx: 0, ly: 0, down: false, loan: false, cleanMsg: false}; CLS.key = '';
  showEvent('Гости разошлись. Закрой смену: помой стаканы, залей молока до 50% и протри стойку тряпкой.'); tone(440, .1, 'sine', .05); refresh();
}
function clsStatus(){ var c = game.closing; return {g: game.dirtyGlasses === 0 && !game.wash.active, m: game.milk >= .5 && !(game.pouringCan > 0), t: c.stains.every(function(x){ return x.d <= .04; })}; }
function finishClosing(){
  if(!game.closing) return; var s = clsStatus(); if(!(s.g && s.m && s.t)) return; au();
  game.closing = null; game.closedOK = true; $('cls').style.display = 'none'; tone(660, .1, 'triangle'); setTimeout(function(){ tone(990, .14, 'triangle'); }, 110);
  if(bossDue()){ bossBegin(); return; }
  endShift();
}
function clsSync(){
  var p = $('cls'); if(!p) return; var c = game.closing;
  if(!c || game.phase !== 'play'){ if(p.style.display !== 'none') p.style.display = 'none'; return; }
  if(game.milk < .5 && game.money < milkPrice() && !game.warehouseCan && !(game.pouringCan > 0) && !c.loan){ c.loan = true; game.milk = .5; showEvent('Поставщик в долг оставил молока: в бочонке теперь половина.'); }
  var s = clsStatus(), left = c.stains.filter(function(x){ return x.d > .04; }).length, key = [s.g, s.m, s.t, game.dirtyGlasses, Math.round(game.milk * 100), left, c.rag ? 1 : 0].join('|');
  if(key === CLS.key && p.style.display === 'block') return; CLS.key = key;
  function row(ok, t, x){ return '<div class="clsr' + (ok ? ' ok' : '') + '">' + (ok ? '✔' : '◻') + ' ' + t + '<small>' + (x || '') + '</small></div>'; }
  p.innerHTML = '<b>🔒 ЗАКРЫТИЕ СМЕНЫ</b>' + row(s.g, 'Стаканы чистые', game.dirtyGlasses ? ' · грязных: ' + game.dirtyGlasses + ' (кухня ▶)' : '') +
    row(s.m, 'Молоко в бочонке от 50%', ' · сейчас ' + Math.round(game.milk * 100) + '%' + (s.m ? '' : ' (склад ◀)')) + row(s.t, 'Стойка протёрта', left ? ' · пятен: ' + left : '') +
    '<div class="clsb"><button class="bt" id="clsrag">' + (c.rag ? '🧽 ТРЯПКА В РУКЕ' : '🧽 ВЗЯТЬ ТРЯПКУ') + '</button><button class="bt p" id="clsok"' + ((s.g && s.m && s.t) ? '' : ' disabled') + '>🔒 ЗАКРЫТЬ СМЕНУ</button></div>';
  p.style.display = 'block';
  $('clsrag').onclick = function(){ au(); sClick(); c.rag = !c.rag; if(c.rag && game.view !== 0) goView(0); CLS.key = ''; };
  $('clsok').onclick = finishClosing;
}
function drawStains(){
  var c = game.closing; if(!c) return;
  c.stains.forEach(function(s){
    if(s.d <= .04) return; ctx.save(); ctx.globalAlpha = Math.min(1, .25 + s.d * .75);
    ctx.fillStyle = 'rgba(248,242,226,.92)'; ctx.beginPath(); ctx.ellipse(s.x, s.y, s.r, s.r * .55, s.k * 3, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(s.x - s.r * .25, s.y - s.r * .15, s.r * .4, s.r * .18, s.k * 3, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(248,242,226,.92)'; for(var i = 0; i < 3; i++){ ctx.beginPath(); ctx.arc(s.x + Math.cos(s.k * 9 + i * 2.1) * (s.r + 5), s.y + Math.sin(s.k * 9 + i * 2.1) * (s.r * .6 + 4), 1.8, 0, 7); ctx.fill(); }
    ctx.restore();
  });
}
function drawRag(){
  var c = game.closing; if(!c) return; ctx.save(); ctx.translate(c.rx, c.ry); ctx.rotate(c.rag ? -.25 + (c.down ? Math.sin(game.time * 16) * .09 : 0) : -.12);
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(3, 14, 24, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#6fa0c0'; ctx.strokeStyle = '#2a4a62'; ctx.lineWidth = 1.6; rr(-22, -13, 44, 26, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#5a88a8'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-14, -9); ctx.lineTo(-10, 9); ctx.moveTo(0, -11); ctx.lineTo(3, 10); ctx.moveTo(13, -9); ctx.lineTo(16, 8); ctx.stroke();
  ctx.restore(); if(!c.rag) TX('ТРЯПКА', c.rx, c.ry + 24, 7, 'rgba(255,216,144,' + (.55 + .45 * Math.sin(game.time * 5)) + ')');
}
(function(){
  var st = document.createElement('style');
  st.textContent = '#cls{position:absolute;left:.7em;right:.7em;top:9.6em;display:none;background:rgba(18,12,8,.93);border:1px solid #d8b068;border-radius:3px;padding:.5em .7em;color:#f0e6cc;font-size:.9em;line-height:1.5;z-index:9}#cls b{color:#ffd890;letter-spacing:1px}.clsr{color:#d8b898}.clsr.ok{color:#9ad88a}.clsr small{color:#a89878}.clsb{display:flex;gap:.5em;margin-top:.4em}.clsb .bt{flex:1;font-size:.95em;padding:.5em .3em}#clsok:disabled{opacity:.45}';
  document.head.appendChild(st); var d = document.createElement('div'); d.id = 'cls'; $('ui').appendChild(d);
  function pt(e){ var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
  function ragOn(){ return game.closing && game.phase === 'play' && game.view === 0 && !game.dlg && !game.drag.active; }
  function wipe(px, py, len){
    var c = game.closing, hit = false;
    c.stains.forEach(function(s){ if(s.d > .04 && Math.hypot(px - s.x, py - s.y) < s.r + 18){ s.d = Math.max(0, s.d - len / 150 - .012); hit = true; if(s.d <= .04){ s.d = 0; addBurst(s.x, s.y, '#ffffff', 5); } } });
    if(hit && Math.random() < .4) tone(300 + Math.random() * 120, .04, 'sine', .02);
    if(!c.cleanMsg && c.stains.every(function(x){ return x.d <= .04; })){ c.cleanMsg = true; addFloat(180, 400, 'Стойка чистая ✔', '#78c878', 1.2); tone(740, .1, 'triangle'); }
  }
  window.addEventListener('pointerdown', function(e){
    if(e.target !== cv || !ragOn()) return; var q = pt(e), c = game.closing;
    if(!c.rag){ if(Math.hypot(q[0] - c.rx, q[1] - c.ry) < 34){ c.rag = true; CLS.key = ''; e.stopImmediatePropagation(); au(); sClick(); } return; }
    c.down = true; c.rx = q[0]; c.ry = q[1]; c.lx = q[0]; c.ly = q[1]; wipe(q[0], q[1], 0); e.stopImmediatePropagation();
  }, true);
  window.addEventListener('pointermove', function(e){ var c = game.closing; if(!c || !c.down) return; var q = pt(e); wipe(q[0], q[1], Math.hypot(q[0] - c.lx, q[1] - c.ly)); c.lx = q[0]; c.ly = q[1]; c.rx = q[0]; c.ry = q[1]; e.stopImmediatePropagation(); }, true);
  function up(e){ var c = game.closing; if(!c || !c.down) return; c.down = false; swipeBlock = true; e.stopImmediatePropagation(); }
  window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', up, true);
})();

function nextShift(){
  game.shift = 0; save(); startShift();
}

var shopFlash = '';
function openShop(){
  sumEl.classList.add('hid'); shopEl.classList.remove('hid'); shopEl.classList.remove('loc');
  var html = '<div class="box shbox"><div class="awn"></div><div class="shhd"><div class="st">ЛАВКА БАРА</div><div class="shmon">◈ ' + game.money + '</div></div><div class="shgrid">';
  for(var i=0; i<UPGRADES.length; i++){
    var u = UPGRADES[i], lv = game.upg[u.id] || 0, isMax = lv >= u.max, price = isMax ? 0 : u.cost[lv], pips = '';
    for(var j=0; j<u.max; j++) pips += '<i class="' + (j < lv ? 'on' : '') + '"></i>';
    html += '<div class="scard' + (lv > 0 ? ' own' : '') + (isMax ? ' max' : '') + (shopFlash === u.id ? ' flash' : '') + '">' +
      (isMax ? '<div class="badge">МАКС</div>' : (lv > 0 ? '<div class="badge">✔ КУПЛЕНО</div>' : '')) +
      '<canvas class="sico" width="32" height="32" data-ic="' + u.id + '" data-lv="' + lv + '"></canvas>' +
      '<div class="sn">' + u.n + '</div><div class="pips">' + pips + '</div><div class="sd">' + u.d + '</div>' +
      (isMax ? '<button class="sbtn" disabled>УЛУЧШЕНО</button>' :
        '<button class="sbtn" data-id="' + u.id + '" ' + (game.money < price ? 'disabled' : '') + '>' + (lv > 0 ? 'УЛУЧШИТЬ · ' : 'КУПИТЬ · ') + price + ' ◈</button>' +
        (game.money < price ? '<div class="need">не хватает ' + (price - game.money) + ' ◈</div>' : '')) + '</div>';
  }
  if(game.upg.spice > 0){
    ['honey', 'cinnamon'].forEach(function(m){
      var pr = STOCKP[m], have = game.stock[m] || 0;
      html += '<div class="scard"><div class="sn">' + MODS[m].ic + ' ' + (m === 'honey' ? 'Мёд' : 'Корица') + ' ×10</div><div class="sd">В запасе: ' + have + ' порций. Одна капля или щепотка — одна порция.</div>' +
        '<button class="sbtn" data-stock="' + m + '" ' + (game.money < pr ? 'disabled' : '') + '>КУПИТЬ · ' + pr + ' ◈</button>' + (game.money < pr ? '<div class="need">не хватает ' + (pr - game.money) + ' ◈</div>' : '') + '</div>';
    });
  }
  var gMax = game.glassTotal >= 12, gp = glassPrice();
  html += '<div class="scard wide' + (shopFlash === 'glass' ? ' flash' : '') + '"><div class="sn">🥛 Набор стаканов (+2)</div><div class="sd">Всего стаканов: ' + game.glassTotal + '/13. Чем их больше, тем реже нужно бегать на кухню.</div>' +
    (gMax ? '<button class="sbtn" disabled>МАКСИМУМ</button>' : '<button class="sbtn" id="glbuy" ' + (game.money < gp ? 'disabled' : '') + '>КУПИТЬ · ' + gp + ' ◈</button>' + (game.money < gp ? '<div class="need">не хватает ' + (gp - game.money) + ' ◈</div>' : '')) + '</div>';
  html += '</div><div style="padding:0 .8em .8em"><button class="bt p" id="shdone" style="width:100%;margin:0;display:block">🚌 НА АВТОБУС</button></div></div>';
  shopEl.innerHTML = html; shopFlash = '';
  var cvs = shopEl.querySelectorAll('canvas.sico');
  for(var i=0; i<cvs.length; i++) drawIcon(cvs[i], cvs[i].getAttribute('data-ic'), parseInt(cvs[i].getAttribute('data-lv'), 10) || 0);
  var sbtns = shopEl.querySelectorAll('.sbtn');
  for(var i=0; i<sbtns.length; i++){
    (function(btn){
      var uid = btn.getAttribute('data-id'); if(!uid) return;
      btn.onclick = function(){
        var u = UPGRADES.filter(function(x){ return x.id === uid; })[0];
        var lv = game.upg[u.id] || 0, price = u.cost[lv];
        if(lv < u.max && game.money >= price){
          au(); tone(960, .12, 'triangle'); setTimeout(function(){ tone(1280, .12, 'triangle'); }, 90);
          game.money -= price; game.upg[u.id] = lv + 1; shopFlash = uid;
          if(u.id === 'spice' && lv === 0) game.stock = {cinnamon: 10, honey: 10};
          save(); topBar(); openShop();
        }
      };
    })(sbtns[i]);
  }
  var stb = shopEl.querySelectorAll('[data-stock]');
  for(var i=0; i<stb.length; i++){
    (function(b){
      b.onclick = function(){
        var m = b.getAttribute('data-stock'), pr = STOCKP[m];
        if(game.money >= pr){ au(); tone(960, .12, 'triangle'); game.money -= pr; game.stock[m] = (game.stock[m] || 0) + 10; save(); topBar(); openShop(); }
      };
    })(stb[i]);
  }
  var gb = $('glbuy');
  if(gb) gb.onclick = function(){ au(); if(buyGlass()){ shopFlash = 'glass'; openShop(); } };
  $('shdone').onclick = function(){ au(); sClick(); leaveBar(); };
}

var FOODS = [{id: 'fish', ic: '🐟', n: 'Рыбка', p: 18, d: 'Для жарки и рецептов.'}, {id: 'cheese', ic: '🧀', n: 'Сыр', p: 14, d: 'Для бутербродов и запеканки.'}, {id: 'yogurt', ic: '🥣', n: 'Йогурт', p: 10, d: 'Быстрый перекус.'}];
var RBP = 80;
function openStore(kind){
  kind = kind || game.store || 'food'; game.store = kind;
  sumEl.classList.add('hid'); shopEl.classList.remove('hid'); shopEl.classList.add('loc'); homeInit();
  var F = game.food, isF = kind === 'food';
  var h = '<div class="box shbox"><div class="awn" style="' + (isF ? 'background:repeating-linear-gradient(90deg,#3f9a4c 0 1.6em,#f0e4cc 1.6em 3.2em)' : 'background:repeating-linear-gradient(90deg,#b0508a 0 1.6em,#f0e4cc 1.6em 3.2em)') + '"></div><div class="shhd"><div class="st">' + (isF ? '🛒 МАГАЗИН ЕДЫ' : '👕 ТОРГОВЫЙ ЦЕНТР') + '</div><div class="shmon">◈ ' + game.money + '</div></div><div class="shgrid">';
  if(isF){
    FOODS.forEach(function(f){ h += '<div class="scard"><div class="sn">' + f.ic + ' ' + f.n + ' ×3</div><div class="sd">В запасе: ' + (F[f.id] || 0) + '. ' + f.d + '</div><button class="sbtn" data-f="' + f.id + '" ' + (game.money < f.p * 3 ? 'disabled' : '') + '>КУПИТЬ · ' + f.p * 3 + ' ◈</button></div>'; });
    var rb = !!game.owned.rbook;
    h += '<div class="scard wide' + (rb ? ' own max' : '') + '"><div class="sn">📖 Книга рецептов</div><div class="sd">Открывается в холодильнике: готовь сытные блюда из продуктов.</div>' + (rb ? '<button class="sbtn" disabled>КУПЛЕНО</button>' : '<button class="sbtn" data-r="1" ' + (game.money < RBP ? 'disabled' : '') + '>КУПИТЬ · ' + RBP + ' ◈</button>') + '</div>';
  }else{
    OUTFITS.forEach(function(o, i){ if(!o.p) return; var own = !!game.owned['o' + i];
      h += '<div class="scard' + (own ? ' own max' : '') + '">' + (own ? '<div class="badge">✔ КУПЛЕНО</div>' : '') + '<div style="height:30px;border-radius:6px;background:' + o.c + ';border-bottom:6px solid ' + o.d + '"></div><div class="sn">👕 ' + o.n + '</div>' + (own ? '<button class="sbtn" disabled>В ШКАФУ</button>' : '<button class="sbtn" data-o="' + i + '" ' + (game.money < o.p ? 'disabled' : '') + '>КУПИТЬ · ' + o.p + ' ◈</button>') + '</div>'; });
  }
  h += '</div><div style="padding:0 .8em .8em"><button class="bt p" id="shdone" style="width:100%;margin:0;display:block">🚌 НА АВТОБУС</button></div></div>';
  shopEl.innerHTML = h;
  function buy(price, fn){ if(game.money < price) return; au(); tone(960, .12, 'triangle'); game.money -= price; fn(); save(); topBar(); openStore(kind); }
  shopEl.querySelectorAll('[data-o]').forEach(function(b){ b.onclick = function(){ var i = +b.getAttribute('data-o'); buy(OUTFITS[i].p, function(){ game.owned['o' + i] = 1; game.outfit = i; }); }; });
  shopEl.querySelectorAll('[data-f]').forEach(function(b){ b.onclick = function(){ var id = b.getAttribute('data-f'), f = FOODS.filter(function(x){ return x.id === id; })[0]; buy(f.p * 3, function(){ F[id] = (F[id] || 0) + 3; }); }; });
  shopEl.querySelectorAll('[data-r]').forEach(function(b){ b.onclick = function(){ buy(RBP, function(){ game.owned.rbook = 1; }); }; });
  $('shdone').onclick = function(){ au(); sClick(); leaveStore(); };
}

/* ===== КНИГА ГОСТЕЙ: коты, описания, фото, достижения ===== */
var bookTab = 'cats', bookCat = null;
function drawPortrait(cvEl, d, sil){
  var x = cvEl.getContext('2d'), h = cvEl.height;
  x.clearRect(0, 0, cvEl.width, h);
  drawCat({d: d, ph: 1, state: 'idle', x: 0, purr: 0, sip: false, stache: 0, react: 0, pat: 1}, x, cvEl.width/2, h*.28, h/120*.85);
  if(sil){ x.globalCompositeOperation = 'source-atop'; x.fillStyle = '#120c08'; x.fillRect(0, 0, cvEl.width, h); x.globalCompositeOperation = 'source-over'; }
}
function heartsStr(a){
  var h = '', n = Math.min(5, a); for(var j=0; j<n; j++) h += '♥'; for(var j=n; j<5; j++) h += '♡'; return h;
}
function yrs(n){ var m = n % 100, k = n % 10; return n + (m > 10 && m < 15 ? ' лет' : k === 1 ? ' год' : (k > 1 && k < 5 ? ' года' : ' лет')); }
function openBook(){
  bookCat = null; bookEl.classList.remove('hid'); renderBook(); refresh();
}
function renderBook(){
  var got = 0; for(var i=0; i<ACH.length; i++) if(game.ach && game.ach[ACH[i].id]) got++;
  var html = '<div class="box"><div class="tabs"><button class="tb' + (bookTab === 'cats' ? ' on' : '') + '" data-t="cats">ГОСТИ</button>' +
    '<button class="tb' + (bookTab === 'vip' ? ' on' : '') + '" data-t="vip">ОСОБЫЕ</button>' + '<button class="tb' + (bookTab === 'ach' ? ' on' : '') + '" data-t="ach">ДОСТИЖЕНИЯ ' + got + '/' + ACH.length + '</button></div>';
  if(bookTab === 'vip'){
    VIPS.concat([TIMON, MOLKA]).forEach(function(d){
      var rl = rel(d.id), v = rl.visits > 0;
      html += '<div class="cdet" style="margin-bottom:.8em"><canvas class="vpc" width="110" height="120" data-id="' + d.id + '"></canvas><div class="cinfo"><b class="cn">' + (v ? d.n : '???') + '</b><br>' +
        (v ? 'Визитов: ' + rl.visits + '<br>Статус: встречен ✔' : 'Ещё не приходил<br>Статус: не встречен') +
        '<div style="font-size:.85em;margin-top:.4em">' + (v ? DESC[d.id] : (d.boss ? 'Приходит ночью, когда бар уже закрыт.' : (d.crit ? 'Заглядывает без предупреждения.' : 'Приходят раз в 5 смен.'))) + '</div></div></div>';
    });
    html += '<div class="cdesc">📝 Тимон оценивает каждый стакан. Хороший отзыв поднимает оплату на несколько смен, плохой снижает.' + (game.review ? ' Сейчас: ' + critEffTxt(game.review) + '.' : '') + '</div><div class="cdesc">🌙 Молька приходит после закрытия смены, торгуется и платит вдвое, но налить ей очень непросто. Пока не получит свой заказ, не уйдёт.</div><div class="cdesc">🎁 Награда за визит: +60 ◈ и рамка с фото Мии и Мао на стене бара' + (game.ach && game.ach.vipframe ? ' (получена)' : '') + '.</div>' +
      '<button class="bt p" data-act="close" style="margin:.6em auto 0;display:block">ЗАКРЫТЬ</button></div>';
    bookEl.innerHTML = html;
    var vc = bookEl.querySelectorAll('canvas.vpc');
    for(var vi = 0; vi < vc.length; vi++){
      var vd = VIPS.concat([TIMON, MOLKA]).filter(function(x){ return x.id === vc[vi].getAttribute('data-id'); })[0];
      drawPortrait(vc[vi], vd, !(rel(vd.id).visits > 0));
    }
    return;
  }
  if(bookTab === 'ach'){
    for(var i=0; i<ACH.length; i++){
      var a = ACH[i], has = game.ach && game.ach[a.id];
      html += '<div class="arow' + (has ? ' got' : '') + '"><div class="ai">' + a.i + '</div><div><b>' + a.n + '</b><small>' + a.d + '</small></div></div>';
    }
    html += '<button class="bt p" data-act="close" style="margin:.9em auto 0;display:block">ЗАКРЫТЬ</button></div>';
    bookEl.innerHTML = html; return;
  }
  if(bookCat){
    var d = CATS.filter(function(x){ return x.id === bookCat; })[0], rl = rel(d.id), vis = rl.visits > 0, tz = TASTE[d.id];
    html += '<div class="cdet"><canvas id="bpc" width="110" height="120"></canvas><div class="cinfo"><b class="cn">' + (vis ? d.fn : '???') + '</b><br>' +
      (vis ? 'Возраст: ' + yrs(2026 - d.by) + '<br>Любимый заказ: ' + (tz ? tz.like : (MTASTE[d.id] ? MTASTE[d.id].like : 'классический налив')) + '<br>' : 'Ещё не встречен<br>') +
      'Дружба: <span class="hearts">' + heartsStr(rl.aff) + '</span><br>Визитов: ' + rl.visits + '<br>' +
      (vis ? 'Истории: ' + Math.min(rl.seen.length, d.q.length) + '/' + d.q.length : '') + '</div></div>' +
      '<div class="cdesc">' + (vis ? DESC[d.id] : 'Этот кот ещё не заходил в бар. Дождись его в одну из смен, чтобы узнать больше.') + '</div>' +
      '<button class="bt p" data-act="back" style="margin:.6em auto 0;display:block">НАЗАД</button></div>';
    bookEl.innerHTML = html;
    drawPortrait($('bpc'), d, !vis);
    return;
  }
  html += '<div class="cgrid">';
  for(var i=0; i<CATS.length; i++){
    var c = CATS[i], rl2 = rel(c.id), vs = rl2.visits > 0;
    html += '<div class="ccard" data-c="' + c.id + '"><canvas class="pcv" width="56" height="64" data-id="' + c.id + '"></canvas><b style="color:' + (vs ? '#f0e0c0' : '#6a5a4a') + '">' + (vs ? c.n : '???') + '</b><div class="hearts">' + heartsStr(rl2.aff) + '</div><div style="font-size:.85em;color:#8a7860">Визитов: ' + rl2.visits + '</div></div>';
  }
  html += '</div><div style="font-size:.85em;color:#8a7860;margin-top:.6em;text-align:center">Нажми на кота, чтобы открыть карточку</div>' +
    '<button class="bt p" data-act="close" style="margin:.7em auto 0;display:block">ЗАКРЫТЬ</button></div>';
  bookEl.innerHTML = html;
  var pcs = bookEl.querySelectorAll('canvas.pcv');
  for(var i=0; i<pcs.length; i++){
    var cd = CATS.filter(function(x){ return x.id === pcs[i].getAttribute('data-id'); })[0];
    drawPortrait(pcs[i], cd, !(rel(cd.id).visits > 0));
  }
}
bookEl.addEventListener('click', function(e){
  var t = e.target.closest('[data-t],[data-c],[data-act]'); if(!t) return;
  au(); sClick();
  if(t.dataset.t){ bookTab = t.dataset.t; bookCat = null; renderBook(); }
  else if(t.dataset.c){ bookCat = t.dataset.c; renderBook(); }
  else if(t.dataset.act === 'back'){ bookCat = null; renderBook(); }
  else if(t.dataset.act === 'close'){ bookEl.classList.add('hid'); refresh(); }
});
