/* ===== ПАНЕЛЬ РАЗРАБОТЧИКА (скрытая) ===== */
var DEV_HASH = -1212925576, devOn = false, devTaps = 0, devTapT = 0;
function devHash(s){ var h = 5381; for(var i=0; i<s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return h; }
function devSummon(){
  if(game.phase !== 'play'){ showEvent('Мию и Мао можно вызвать только во время смены'); return false; }
  if(game.vip){ showEvent('Мия и Мао уже в баре'); return false; }
  game.cats.forEach(function(c){ if(c.state !== 'leaving') leave(c, false); });
  game.active = null; resetGlass(); pourOff();
  game.vip = true; game.vipServed = 0; game.vipSpawned = false;
  vipStart(); game.spawnT = .6; game.nextT = .5;
  return true;
}
/* ===== ПЕРЕМОТКА ИГРОВЫХ ДНЕЙ (панель разработчика) ===== */
var devDayTarget = null;
function devParseDay(v){ var n = Math.floor(Number(v)); return (isFinite(n) && n >= 1) ? Math.min(9999, n) : null; }
function devRewindDays(day){
  if(!game.tutDone){ showEvent('Сначала заверши обучение'); return false; }
  var old = game.day || 1;
  // временное состояние смены: вернуть настоящие запасы, если шла особая смена
  if((game.vip || game.crit || game.boss) && game.vipSave){ game.cleanGlasses = game.vipSave.c; game.dirtyGlasses = game.vipSave.d; game.milk = game.vipSave.m; }
  game.vipSave = null; pourOff(); resetGlass();
  game.cats = []; game.active = null; if(game.dlg) closeDlg(); dlgEl.style.display = 'none'; passEl.style.display = 'none';
  game.closing = null; game.closedOK = false;
  game.vip = false; game.vipServed = 0; game.vipSpawned = false;
  game.crit = false; game.critSpawned = false; game.critScores = []; game.critPlan = []; game.critTotal = 0;
  game.boss = false; game.bossDone = false; game.bossStage = 0; game.bossSpawned = false; game.bossRes = null; game.bossRetry = 0;
  game.served = 0; game.spawned = 0; game.nextT = .5; game.spawnT = 1.0; game.priceMult = 1; game.canShift = 0; game.police = null;
  game.basket.taps = 0; game.basket.reward = 0; game.basket.t = 0;
  game.drag.active = false; game.drag.type = null; game.wash.active = false; game.wash.t = 0; game.kitchenStep = 0; game.view = 0;
  game.evtKind = 'calm'; game.heavyRain = false; game.rush = false; game.blackout = 0; game.forceNight = false; game.revApplied = false; game.goals = [];
  game.cleanGlasses = Math.max(game.cleanGlasses, game.glassTotal - game.dirtyGlasses);
  // календарь: тот же game.day, день недели считается от него; счётчик смен сдвигается на ту же разницу
  game.day = day; game.shift = 0; game.clock = 7 * 60;
  game.shiftNo = Math.max(0, (game.shiftNo || 0) + (day - old));
  if(game.critLast != null && game.critLast > game.shiftNo) game.critLast = game.shiftNo;
  tamDevJump(old, day);
  game.homeReady = true; game.pendingHome = false;
  // закрыть всё, что осталось от прошлой локации
  try{ smClose(); }catch(e){}
  try{ smHide(); mlHide(); }catch(e){}
  STO = null; DRV = null; DRVHOLD = false;
  ['sum', 'shop', 'book', 'opts'].forEach(function(id){ var el = $(id); if(el) el.classList.add('hid'); });
  shopEl.classList.remove('loc'); tutEl.style.display = 'none';
  enterHome(false);
  var bed = HOME_OBJS.filter(function(o){ return o.id === 'bed'; })[0];
  HM.x = bed.cx - 110; HM.roomPage = 1; HM.face = -1; HM.camX = camFor(HM.roomPage);
  topBar(); save(); homeSyncUI();
  showEvent('Доброе утро! ' + weekdayName(game.day) + ', ' + extDateStr(game.day) + ' (день ' + game.day + '). Перекуси, посмотри новости и выходи на работу.' + extMorning());
  return true;
}
function devDayConfirm(day){
  var old = document.getElementById('dvdconf'); if(old) old.remove();
  var d = document.createElement('div'); d.id = 'dvdconf';
  d.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:1.2em';
  d.innerHTML = '<div class="box" style="max-width:420px;text-align:center"><div style="margin-bottom:.9em;line-height:1.4">Перемотать игру на День ' + day + '? Текущий день и незавершённая смена будут пропущены.</div>' +
    '<div style="opacity:.75;margin-bottom:.9em">' + weekdayName(day) + ' · ' + extDateFull(day) + '</div>' +
    '<button class="bt p" id="dvdyes" style="margin:.3em auto;display:block">ПОДТВЕРДИТЬ</button>' +
    '<button class="bt no" id="dvdno" style="margin:.3em auto;display:block">ОТМЕНА</button></div>';
  document.body.appendChild(d);
  document.getElementById('dvdno').onclick = function(){ au(); d.remove(); };
  document.getElementById('dvdyes').onclick = function(){ au(); sClick(); d.remove(); devRewindDays(day); };
}
/* ===== ПРИГЛАСИТЬ КРИТИКА В ТЕКУЩУЮ СМЕНУ (панель разработчика) ===== */
function devSummonCritic(){
  if(game.phase !== 'play'){ showEvent('Критика можно пригласить только во время смены'); return false; }
  if(!game.tutDone){ showEvent('Сначала заверши обучение'); return false; }
  if(game.vip){ showEvent('⭐ В особую смену критик не придёт'); return false; }
  if(game.crit){ showEvent('📝 Тимон уже в баре'); return false; }
  if(game.closing){ showEvent('Смена уже закрывается'); return false; }
  game.cats.forEach(function(c){ if(c.state !== 'leaving') leave(c, false); });
  game.active = null; resetGlass(); pourOff();
  if(game.dlg) closeDlg();
  passEl.style.display = 'none';
  game.drag.active = false; game.drag.type = null; game.view = 0;
  game.crit = true; game.critSpawned = false; game.critScores = []; game.critPlan = [];
  game.revApplied = false;
  game.served = 0; game.spawned = 0;
  critStart(); game.spawnT = .6; game.nextT = .5;
  return true;
}
/* ===== ПРОПУСК СМЕНЫ → НОЧЬ + ПОСЛЕДНИЙ ГОСТЬ (панель разработчика) ===== */
function skipShift(){
  if(game.phase !== 'play'){ showEvent('Сначала начни смену'); return; }
  if(!game.tutDone){ showEvent('Сначала заверши обучение'); return; }
  if(game.vip){ showEvent('🌙 Особую смену пропустить нельзя'); return; }
  if(game.boss){ showEvent('🌙 Молька ещё в баре'); return; }
  if(game.shift >= 3 && game.spawned >= NSHIFT - 1){ showEvent('Смена уже заканчивается…'); return; }
  game.forceNight = true;
  game.shift = 3;
  game.spawned = Math.max(game.spawned, NSHIFT - 1);
  game.nextT = 0.4;
  game.spawnT = 0;
  game.rush = false;
  skyP = 1; game.clock = Math.max(game.clock || 0, 19 * 60 + 15);
  if(game.st) game.st.m0 = game.money;
  ['sum', 'shop', 'book', 'opts'].forEach(function(id){ var el = $(id); if(el) el.classList.add('hid'); });
  if(game.dlg) closeDlg();
  passEl.style.display = 'none';
  refresh();
  showEvent('🌙 Ночь. Последний гость!');
  tone(660, .15, 'triangle');
  vib(20);
}
/* перемотка на ближайшее воскресенье с приглашением к родителям (панель разработчика) */
function devGoParents(){
  if(!game.tutDone){ showEvent('Сначала заверши обучение'); return false; }
  var f = FAMS(), target = Math.max(7, Math.ceil((game.day || 1) / 7) * 7);
  f.inv = target; f.acc = 1; f.off = 0; f.last = 0; f.rem = 0; f.sent = 0;
  if(!devRewindDays(target)) return false;
  try{ famMorning(); }catch(e){}
  showEvent('🥧 Воскресенье. Мама ждёт на пирог: отпроситься можно у входной двери.');
  return true;
}
function devMount(){
  var box = optsEl.querySelector('.box'), at = $('optcl'), ttl = optsEl.querySelector('.st');
  if(!box || !at) return;
  if(ttl) ttl.onclick = function(){
    var now = Date.now(); devTaps = (now - devTapT < 900) ? devTaps + 1 : 1; devTapT = now;
    if(devTaps >= 7){
      devTaps = 0;
      var v = window.prompt('Код:');
      if(v !== null && devHash(v) === DEV_HASH){ devOn = true; openOpts(); }
      else if(v !== null){ tone(180, .15, 'sawtooth'); }
    }
  };
  if(!devOn) return;
  var d = document.createElement('div');
  d.style.cssText = 'margin:.6em 0;padding:.6em;border:1px dashed #8a7860;border-radius:6px;text-align:center';
  d.innerHTML = '<div style="color:#e0b060;margin-bottom:.4em">🛠 РАЗРАБОТЧИК</div>' +
    '<button class="bt" id="dv1" style="margin:.2em;display:inline-block">+100 ◈</button>' +
    '<button class="bt" id="dv2" style="margin:.2em;display:inline-block">+1000 ◈</button>' +
    '<button class="bt p" id="dv3" style="margin:.3em auto;display:block">⭐ ВЫЗВАТЬ МИЮ И МАО</button>' +
    '<button class="bt p" id="dv6" style="margin:.3em auto;display:block">📝 ПРИГЛАСИТЬ КРИТИКА</button>' +
    '<button class="bt p" id="dv9" style="margin:.3em auto;display:block">🌙 ВЫЗВАТЬ МОЛЬКУ (БОСС)</button>' +
    '<button class="bt no" id="dv5" style="margin:.2em auto;display:block">🌙 ПРОПУСТИТЬ СМЕНУ (НОЧЬ)</button>' +
    '<button class="bt p" id="dv7" style="margin:.3em auto;display:block">🥧 РОДИТЕЛИ (ВОСКРЕСЕНЬЕ)</button>' +
    '<button class=\"bt p\" id=\"dv8\" style=\"margin:.3em auto;display:block\">🪪 СДАТЬ НА ПРАВА</button>' +
    '<div style="margin:.6em 0 .3em;padding-top:.5em;border-top:1px dashed #8a7860">' +
    '<div style="color:#e0b060;margin-bottom:.4em">📅 ПЕРЕМОТКА ДНЕЙ</div>' +
    '<div id="dvdcur" style="margin-bottom:.4em"></div>' +
    '<div style="margin:.3em 0"><button class="bt" id="dvdm" style="width:auto;min-width:3em;display:inline-block;margin:.2em">−</button>' +
    '<input id="dvdin" type="number" min="1" max="9999" step="1" inputmode="numeric" style="width:5.5em;text-align:center;font:inherit;padding:.4em;margin:.2em;background:#0f0b08;color:inherit;border:1px solid #8a7860">' +
    '<button class="bt" id="dvdp" style="width:auto;min-width:3em;display:inline-block;margin:.2em">+</button></div>' +
    '<div id="dvdsel" style="margin-bottom:.4em"></div>' +
    '<div style="margin:.3em 0"><button class="bt" id="dvq1" style="width:auto;display:inline-block;margin:.15em">+1 день</button><button class="bt" id="dvq7" style="width:auto;display:inline-block;margin:.15em">+7 дней</button>' +
    '<button class="bt" id="dvq14" style="width:auto;display:inline-block;margin:.15em">+14 дней</button><button class="bt" id="dvq30" style="width:auto;display:inline-block;margin:.15em">+30 дней</button></div>' +
    '<div id="dvhol"></div>' +
    '<button class="bt p" id="dvdgo" style="margin:.4em auto;display:block">ПЕРЕМОТАТЬ ВЫБРАННЫЙ ДЕНЬ</button></div>' +
    tamDevHtml() + '<button class="bt" id="dv4" style="margin:.2em auto;display:block">СКРЫТЬ ПАНЕЛЬ</button>';
  box.insertBefore(d, at); try{ extDevDates(); }catch(e){}
  $('dv1').onclick = function(){ au(); game.money += 100; tone(900, .1, 'triangle'); topBar(); save(); };
  $('dv2').onclick = function(){ au(); game.money += 1000; tone(900, .1, 'triangle'); topBar(); save(); };
  $('dv3').onclick = function(){ au(); if(devSummon()){ optsEl.classList.add('hid'); refresh(); } };
  $('dv6').onclick = function(){ au(); if(devSummonCritic()){ optsEl.classList.add('hid'); refresh(); } };
  $('dv9').onclick = function(){ au(); if(devSummonMolka()){ optsEl.classList.add('hid'); refresh(); } };
  $('dv5').onclick = function(){ au(); sClick(); skipShift(); };
  $('dv7').onclick = function(){ au(); sClick(); if(devGoParents()) optsEl.classList.add('hid'); };
  $('dv8').onclick = function(){ au(); sClick();
    if(!game.tutDone){ showEvent('Сначала заверши обучение'); return; }
    var l = LIC(); l.passed = false; l.called = true; l.calledDay = game.day; l.pend = false; l.lastTry = 0; save();
    optsEl.classList.add('hid'); refresh();
    showEvent('🪪 Автошкола ждёт. Выходи через входную дверь: там кнопка «Ехать сдавать на права».'); };
  if(devDayTarget == null) devDayTarget = game.day;
  var dIn = $('dvdin');
  function dShow(){ var t = devParseDay(dIn.value); $('dvdcur').textContent = 'Сейчас: ' + weekdayName(game.day) + ' · ' + extDateFull(game.day) + ' · День ' + game.day; $('dvdsel').textContent = t ? 'Выбрано: ' + weekdayName(t) + ' · ' + extDateFull(t) + ' · День ' + t : 'Введи номер дня от 1 до 9999'; }
  dIn.value = devDayTarget; dShow();
  dIn.addEventListener('keydown', function(e){ e.stopPropagation(); });
  dIn.oninput = function(){ var t = devParseDay(dIn.value); if(t) devDayTarget = t; dShow(); };
  function dStep(n){ au(); var t = (devParseDay(dIn.value) || game.day) + n; t = Math.max(1, Math.min(9999, t)); dIn.value = t; devDayTarget = t; dShow(); }
  $('dvdm').onclick = function(){ dStep(-1); };
  $('dvdp').onclick = function(){ dStep(1); };
  [['dvq1', 1], ['dvq7', 7], ['dvq14', 14], ['dvq30', 30]].forEach(function(q){ $(q[0]).onclick = function(){ au(); var t = Math.min(9999, game.day + q[1]); dIn.value = t; devDayTarget = t; dShow(); devDayConfirm(t); }; });
  $('dvdgo').onclick = function(){ au(); var t = devParseDay(dIn.value); if(!t){ dShow(); tone(180, .15, 'sawtooth'); return; } devDayTarget = t; devDayConfirm(t); };
  $('dv4').onclick = function(){ au(); devOn = false; openOpts(); };
  tamDevMount();
}
function openOpts(){
  optsEl.classList.remove('hid');
  optsEl.innerHTML = '<div class="box"><div class="st">НАСТРОЙКИ</div>' +
  '<div class="srow">Громкость музыки: <b id="vbgm">' + Math.round(game.snd.bgm*100) + '%</b><input type="range" id="rbgm" min="0" max="100" value="' + Math.round(game.snd.bgm*100) + '"></div>' +
  '<div class="srow">Громкость звуков: <b id="vsfx">' + Math.round(game.snd.sfx*100) + '%</b><input type="range" id="rsfx" min="0" max="100" value="' + Math.round(game.snd.sfx*100) + '"></div>' +
  '<div class="srow">Размер текста: <b>' + (TS >= 1.35 ? 'очень крупный' : TS >= 1.1 ? 'крупный' : 'обычный') + '</b></div><div style="display:flex;gap:.4em;margin:.2em 0 .6em"><button class="bt ' + (TS < 1.1 ? 'p' : '') + '" data-ts="1" style="flex:1">Обычный</button><button class="bt ' + (TS >= 1.1 && TS < 1.35 ? 'p' : '') + '" data-ts="1.2" style="flex:1">Крупный</button><button class="bt ' + (TS >= 1.35 ? 'p' : '') + '" data-ts="1.4" style="flex:1">Очень</button></div>' +
  cloudSettingsHtml() +
  '<button class="bt" id="bmute" style="margin:.8em auto;display:block">' + (game.snd.muted ? 'ВКЛЮЧИТЬ ЗВУК' : 'ВЫКЛЮЧИТЬ ЗВУК') + '</button>' +
  '<button class="bt" id="bcc" style="margin:0 auto .8em;display:block">ИЗМЕНИТЬ ВНЕШНОСТЬ</button>' +
  '<button class="bt p" id="optcl" style="margin:0 auto;display:block">ГОТОВО</button></div>';
  $('rbgm').oninput = function(e){ game.snd.bgm = e.target.value / 100; $('vbgm').textContent = e.target.value + '%'; save(); };
  $('rsfx').oninput = function(e){ game.snd.sfx = e.target.value / 100; $('vsfx').textContent = e.target.value + '%'; save(); };
  Array.prototype.forEach.call(optsEl.querySelectorAll('[data-ts]'), function(b){ b.onclick = function(){ au(); sClick(); setTS(parseFloat(b.getAttribute('data-ts'))); openOpts(); refresh(); }; });
  $('bmute').onclick = function(){ game.snd.muted = !game.snd.muted; if(game.snd.muted) pourOff(); save(); openOpts(); };
  $('bcc').onclick = function(){ au(); sClick(); openCreator('edit'); };
  $('optcl').onclick = function(){ au(); sClick(); optsEl.classList.add('hid'); refresh(); };
    try{ cloudSettingsMount(); }catch(e){}
    devMount();
}

