/* ===== БОСС: МОЛЬКА — ночная гостья =====
   Приходит после закрытия смены. Торгуется, обещает двойную плату и не уходит, пока не получит заказ.
   Сложность налива:
     1) чёрточка уровня молока резко прыгает вверх и вниз;
     2) температура: зелёная зона термометра совсем тонкая, попасть нужно идеально;
     3) стакан убегает со стойки (тапни по нему, чтобы вернуть); молоко мимо стакана = штраф.
   Настройки сложности собраны в BOSS_CFG. */
var BOSS_CFG = {
  zone: .055,          // ширина зелёной зоны температуры (у обычных гостей ~.18)
  heatSpeed: .17,      // скорость нагрева/охлаждения (у обычных .22)
  jumpMin: .55, jumpMax: 1.35,   // как часто прыгает чёрточка, сек
  jumpMinDist: .14,    // минимальная длина прыжка
  runEveryMin: 2.2, runEveryMax: 4.2, // как часто стакан пытается убежать, сек
  runAway: .6,         // сколько сек стакан сидит вдали
  spillFine: 3,        // штраф за молоко мимо стакана
  payMult: 2,          // двойная оплата
  firstTryBonus: 30, perfectBonus: 15, retryPenalty: .15, minPayMult: .5,
  needGap: 4, chance: .25, guaranteeGap: 10 // не чаще раза в 4 смены, обязательно за 10
};
var MOLKA = {id: 'molka', n: 'Молька', fn: 'Молька Пятнышко', by: 2023, f: '#f7f3ec', l: '#ffffff', d: '#1c1c22', e: '#f2b4bc', eye: '#7cc46e', nose: '#e48a9a',
  p: 'moly', c: '#e2709a', cd: '#a84672', a: 'bow', ac: '#e8405c', s: 1.02, w: 1.08, boss: 1, i: 'Мяу!', q: [],
  r: ['Идеально! Ты настоящий волшебник!', 'Ну... сойдёт!', 'Так себе...', 'Маловато!', 'Перелив!'], b: 20};
DESC['molka'] = 'Белая кошка с чёрными пятнами и железным упрямством. Приходит, когда бар уже закрыт, торгуется до последнего и платит двойную цену. Пока не получит свой заказ, не уйдёт.';
CHAT['molka'] = ['Я не уйду, пока не получу свой заказ!', 'Мурр. Налей как надо.', 'Не зевай, бармен!', 'Температура должна быть идеальной!'];
SERIOUS.molka = 1;

var BOSS_DLG = [
  {t: 'Мяу-мяу! Стой, не закрывайся! Я бежала через весь город! Налей мне стаканчик молока!',
   b: [['Мы уже закрыты. Приходи завтра.', 1], ['Один стакан? Ну ладно...', 4]]},
  {t: 'Ну пожалуйста, пожалуйста! Я заплачу ДВОЙНУЮ цену!',
   b: [['Нет. Бар закрыт. Спокойной ночи!', 2], ['Двойную? Хм... Ладно, слушаю.', 4]]},
  {t: 'Тогда я не уйду, пока не получу свой заказ! Сяду здесь и буду мурлыкать до самого утра!',
   b: [['Ты серьёзно?..', 3]]},
  {t: '(Молька сворачивается клубочком прямо на стуле и громко мурлычет.)',
   b: [['Ладно-ладно. Один стакан. Но только один!', 4]]},
  {t: 'Ура! Но предупреждаю: я привередливая. Температура ровно в зелёную полоску, а молоко строго до черты. Черта у меня шаловливая, а стаканы любят побегать. Не угодишь — переделаешь!',
   b: [['Хорошо. Начинаем.', -1]]}
];

/* --- когда приходит --- */
function bossDue(){
  if(!game.tutDone) return false;
  var n = game.shiftNo || 0; if(n < BOSS_CFG.needGap) return false;
  var since = n - (game.bossLast != null ? game.bossLast : 0);
  if(since < BOSS_CFG.needGap) return false; if(since >= BOSS_CFG.guaranteeGap) return true;
  return Math.random() < BOSS_CFG.chance;
}
function bossBegin(){
  game.boss = true; game.bossDone = false; game.bossTries = 0; game.bossStage = 0; game.bossSpawned = false; game.bossRes = null; game.bossRetry = 0;
  game.bossLast = game.shiftNo || 0;
  game.vipSave = {c: game.cleanGlasses, d: game.dirtyGlasses, m: game.milk};
  game.spawnT = 2.4; game.nextT = .5; game.view = 0;
  showEvent('🌙 Смена закрыта. Но в дверь кто-то настойчиво скребётся...');
  tone(150, .09, 'triangle', .06); setTimeout(function(){ tone(150, .09, 'triangle', .06); }, 220); setTimeout(function(){ tone(150, .09, 'triangle', .06); }, 440);
}
function bossSpawn(){
  game.bossSpawned = true; rel(MOLKA.id).visits++; game.view = 0;
  game.cats.push({
    d: MOLKA, slot: 1, x: W + 90, tx: SLOTS[1], state: 'entering',
    bub: '', bt: 0, cup: 0, cup0: 0, cupFoam: 0, cyc: 0, lift: 0, tilt: 0,
    sip: false, sit: 0, stache: 0, purr: 0, pat: 1, res: 0, talk: false, react: 0, rr: 0,
    ph: Math.random() * 6, isSpecial: false, gotSnack: false, critic: false, boss: true
  });
  sStep(); tone(523, .1, 'triangle'); tone(784, .14, 'triangle');
}

/* --- торг --- */
function bossOpenDlg(c, i){
  var s = BOSS_DLG[i], html = '<div class="nm"><span>МОЛЬКА</span><span class="hearts">🌙</span></div><div class="tx">' + s.t + '</div>';
  s.b.forEach(function(b){ html += '<button class="bt" data-n="' + b[1] + '">' + b[0] + '</button>'; });
  game.dlg = {boss: true, c: c, idx: i, stage: 0, t: 0}; c.talk = true;
  dlgEl.innerHTML = html; dlgEl.style.display = 'block';
  tone(880, .07, 'triangle', .05); setTimeout(function(){ tone(700, .09, 'triangle', .05); }, 80);
  refresh();
}
function bossDlgClick(e){
  var d = game.dlg, b = e.target.closest('button'); if(!d || !b) return;
  var n = parseInt(b.getAttribute('data-n'), 10), c = d.c;
  if(n >= 0){ bossOpenDlg(c, n); return; }
  c.talk = false; game.dlg = null; dlgEl.style.display = 'none';
  game.bossStage = 2; bossActivate(c);
}

/* --- заказ --- */
function bossActivate(c){
  var g = game.glass; game.active = c; c.state = 'active'; resetGlass();
  var m = Math.random() < .5 ? 'warm' : 'cold', Z = BOSS_CFG.zone;
  var ctr = m === 'warm' ? .76 + Math.random() * .15 : .09 + Math.random() * .15;
  g.boss = true; g.mods = [m]; g.bz = [ctr - Z / 2, ctr + Z / 2]; g.modWait = 18;
  g.target = g.tgoal = .45 + Math.random() * .35; g.jt = 1.6; g.jf = 0;
  g.rs = 'idle'; g.rt = 2.2 + Math.random() * 1.5; g.off = 0; g.spilled = false;
  var first = game.bossTries === 0;
  c.bub = (first ? 'Хочу ' : 'Ещё раз! Хочу ') + (m === 'warm' ? 'ГОРЯЧЕЕ' : 'ХОЛОДНОЕ') + ' молоко. Температура ровно в зелёную полоску, молоко до черты!';
  c.bt = 8; refresh();
}
/* стакан убежал от струи */
function bossAway(g){ return !!(g.boss && !g.serving && Math.abs(g.x - NX) > 14); }
function bossTick(dt){
  if(!game.boss || game.phase !== 'play') return;
  var g = game.glass, c = null, i;
  for(i = 0; i < game.cats.length; i++) if(game.cats[i].boss) c = game.cats[i];
  if(!c) return;
  if(c.state === 'bossidle'){
    if(game.bossStage === 0){
      if(!game.dlg && !game.police && passEl.style.display !== 'block' && game.view === 0){ game.bossStage = 1; bossOpenDlg(c, 0); }
    }else if(game.bossStage === 2 && game.bossRetry > 0 && !game.dlg){
      game.bossRetry -= dt; if(game.bossRetry <= 0) bossActivate(c);
    }
    return;
  }
  if(!g.boss || game.active !== c) return;
  // прыгающая чёрточка
  if(g.jf > 0) g.jf -= dt;
  if(g.tgoal != null && g.target !== g.tgoal){
    var dd = g.tgoal - g.target, stp = 4.2 * dt;
    g.target = Math.abs(dd) <= stp ? g.tgoal : g.target + (dd > 0 ? stp : -stp);
  }
  if(g.placed && !g.used && !g.serving && g.inertia <= 0){
    g.jt -= dt;
    if(g.jt <= 0){
      var ng, k = 0;
      do{ ng = .32 + Math.random() * .58; k++; }while(Math.abs(ng - g.tgoal) < BOSS_CFG.jumpMinDist && k < 10);
      if(Math.abs(ng - g.level) < .1 && Math.random() < .35){ ng = g.level + (Math.random() < .5 ? 1 : -1) * (.15 + Math.random() * .2); ng = Math.max(.3, Math.min(.92, ng)); }
      g.tgoal = ng; g.jf = .35; g.jt = BOSS_CFG.jumpMin + Math.random() * (BOSS_CFG.jumpMax - BOSS_CFG.jumpMin);
      tone(260 + Math.random() * 380, .05, 'square', .03);
    }
  }
  // бегущий стакан
  if(g.placed && !g.serving){
    if(g.rs === 'idle'){
      g.off = 0;
      if(!g.used){ g.rt -= dt; if(g.rt <= 0){ g.rs = 'warn'; g.rt = .45; g.rdir = Math.random() < .5 ? -1 : 1; g.rto = g.rdir * (78 + Math.random() * 36); tone(980, .08, 'triangle', .05); } }
    }else if(g.rs === 'warn'){
      g.off = Math.sin(game.time * 60) * 1.8; g.rt -= dt;
      if(g.rt <= 0){ g.rs = 'run'; g.rt = BOSS_CFG.runAway * (.8 + Math.random() * .6); sStep(); }
    }else if(g.rs === 'run'){
      var sp = 620 * dt, df = g.rto - g.off; g.off += Math.abs(df) <= sp ? df : (df > 0 ? sp : -sp);
      g.rt -= dt; if(g.rt <= 0) g.rs = 'back';
    }else if(g.rs === 'back'){
      var sb = 440 * dt; if(Math.abs(g.off) <= sb){ g.off = 0; g.rs = 'idle'; g.rt = BOSS_CFG.runEveryMin + Math.random() * (BOSS_CFG.runEveryMax - BOSS_CFG.runEveryMin); }
      else g.off += g.off > 0 ? -sb : sb;
    }
    g.x = GX + g.off;
  }
  // молоко мимо стакана
  if(bossAway(g) && (g.pouring || g.inertia > 0)){
    if(!g.spilled){
      g.spilled = true; game.money = Math.max(0, game.money - BOSS_CFG.spillFine); game.st.fines += BOSS_CFG.spillFine;
      addFloat(NX, 300, 'Мимо! −' + BOSS_CFG.spillFine + ' ◈', '#e06060'); tone(180, .15, 'sawtooth', .05); vib(30); topBar();
    }
    if(Math.random() < .5) addBurst(NX, 462, '#ffffff', 1);
  }else if(!bossAway(g)){ g.spilled = false; }
}
/* тап по бегущему стакану возвращает его (работает и при зажатой кнопке налива) */
cv.addEventListener('pointerdown', function(e){
  if(!game.boss || game.phase !== 'play' || game.view !== 0) return;
  var g = game.glass; if(!g.boss || !g.placed || g.serving || g.rs === 'idle' || g.rs === 'back') return;
  var r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width, py = (e.clientY - r.top) * H / r.height;
  if(Math.abs(px - g.x) < 38 && Math.abs(py - g.y) < 46){
    if(g.rs === 'warn'){ g.rs = 'idle'; g.off = 0; g.rt = BOSS_CFG.runEveryMin + Math.random() * 1.5; addFloat(g.x, 380, 'Стоять!', '#78c878'); }
    else{ g.rs = 'back'; addFloat(g.x, 380, 'Поймал!', '#78c878'); }
    tone(640, .07, 'triangle', .05); vib(12);
  }
});

/* --- оценка --- */
function bossJudge(c, g){
  if(bossAway(g)) return;                       // подождать, пока стакан вернётся
  g.level = Math.max(g.level, .02); g.serving = true; g.sp = 0; c.state = 'reacting'; g.rs = 'idle'; g.off = 0;
  var tol = game.upg.nozzle * .014, diff = Math.abs(g.level - g.target), r;
  if(diff < .055 + tol) r = 0; else if(diff < .105 + tol) r = 1; else if(diff < .18 + tol) r = 2; else r = g.level < g.target ? 3 : 4;
  var tm = g.mods[0], tq = g.modDone[tm] ? (g.modQ[tm] || 0) : 2;
  var okMilk = r <= 1, okTemp = tq === 0;
  c.bossOK = okMilk && okTemp; c.res = c.bossOK ? r : (r >= 3 ? r : 3);
  c.temp = tm;
  if(!c.bossOK){
    c.bossWhy = (!okMilk && !okTemp) ? 'Всё не так! И температура, и молоко! Переделывай!' :
      (!okTemp ? 'Это не та температура! Ровно в зелёную полоску, я же сказала!' :
        (r >= 3 ? (r === 3 ? 'Маловато! Я просила до черты!' : 'Перелив! Переделывай!') : 'Почти, но нет! Черта была не здесь!'));
    sRes(3); return;
  }
  var tries = game.bossTries;
  var pre = PAY(c.d.b + game.upg.barrel * 6)[r] + Math.round(MODS[tm].b * 1.4);
  var mult = Math.max(BOSS_CFG.minPayMult, 1 - BOSS_CFG.retryPenalty * tries);
  var pay = Math.round(pre * payScale() * game.priceMult * BOSS_CFG.payMult * mult);
  var bonus = (tries === 0 ? BOSS_CFG.firstTryBonus : 0) + (r === 0 ? BOSS_CFG.perfectBonus : 0);
  pay += bonus;
  game.money += pay; game.st.earn += pay; game.bossDone = true; game.bossRes = {pay: pay, tries: tries};
  var rl = rel(c.d.id); rl.aff += 2 + (tries === 0 ? 1 : 0);
  unlock('molka'); if(tries === 0) unlock('molka1');
  addFloat(c.x, 235, (r === 0 ? 'ИДЕАЛЬНО! ' : '') + '+' + pay + ' ◈ x2' + (bonus ? ' (бонус +' + bonus + ')' : ''), r === 0 ? '#fff060' : '#ffd890', 2.2);
  addBurst(c.x, 260, '#ffd890', 10); sRes(r);
  setTimeout(function(){ tone(1568, .07, 'triangle', .05); setTimeout(function(){ tone(2093, .09, 'triangle', .05); }, 70); }, 160);
  topBar(); save();
}
function bossReject(c, g){
  game.bossTries++; game.combo = 0; game.st.err++;
  resetGlass(); game.active = null;
  c.state = 'bossidle'; c.bub = c.bossWhy || 'Не то! Ещё раз!'; c.bt = 3.4; c.react = 2; c.rr = 3;
  game.bossRetry = 2.6; addFloat(c.x, 235, 'Не принято! Переделывай', '#e06060', 1.6);
  refresh();
}

/* --- отрисовка: ножки и «!» у убегающего стакана, вспышка при прыжке чёрточки --- */
function bossGlassFx(g){
  if(!g.boss || g.serving) return;
  var base = g.y + 25 * g.sc, t = game.time;
  if(g.rs !== 'idle'){
    var run = g.rs === 'run' || g.rs === 'back', ph = t * (run ? 34 : 14);
    ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    [-1, 1].forEach(function(m, i){
      var sw = Math.sin(ph + i * Math.PI) * (run ? 6 : 1.4), fx = g.x + m * 6 + sw;
      ctx.beginPath(); ctx.moveTo(g.x + m * 6, base - 1); ctx.lineTo(fx, base + 8); ctx.lineTo(fx + 3 * (g.rdir || 1), base + 8); ctx.stroke();
    });
    ctx.lineCap = 'butt';
    R('#2a1a10', g.x - 7, g.y - 8, 3, 4); R('#2a1a10', g.x + 4, g.y - 8, 3, 4);
    if(g.rs === 'warn'){ var pu = .6 + .4 * Math.sin(t * 25); TX('!', g.x, g.y - 38, 18, 'rgba(255,110,90,' + pu + ')'); }
  }
  if(g.placed && !g.used){
    var ty = g.y + 25 * g.sc - 50 * g.sc * g.target, a = g.jf > 0 ? .55 + Math.min(.45, g.jf * 2) : .55;
    ctx.fillStyle = 'rgba(255,224,120,' + a + ')'; ctx.beginPath();
    ctx.moveTo(g.x + 22 * g.sc, ty); ctx.lineTo(g.x + 30 * g.sc, ty - 5); ctx.lineTo(g.x + 30 * g.sc, ty + 5); ctx.closePath(); ctx.fill();
    if(g.jf > 0) GL(g.x, ty, 30, Math.min(.35, g.jf), '255,224,120');
  }
}

/* --- вызов из панели разработчика --- */
function devSummonMolka(){
  if(game.phase !== 'play'){ showEvent('Мольку можно вызвать только во время смены'); return false; }
  if(!game.tutDone){ showEvent('Сначала заверши обучение'); return false; }
  if(game.vip || game.crit){ showEvent('В особую смену Молька не придёт'); return false; }
  if(game.boss){ showEvent('🌙 Молька уже здесь'); return false; }
  game.cats.forEach(function(c){ if(c.state !== 'leaving') leave(c, false); });
  game.active = null; resetGlass(); pourOff(); if(game.dlg) closeDlg();
  passEl.style.display = 'none'; game.closing = null; $('cls').style.display = 'none';
  game.drag.active = false; game.drag.type = null; game.view = 0;
  game.spawned = Math.max(game.spawned, NSHIFT); game.closedOK = true;
  bossBegin(); game.spawnT = .6;
  return true;
}
