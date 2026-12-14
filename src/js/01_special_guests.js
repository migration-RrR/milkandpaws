/* ===== ОСОБАЯ СМЕНА: МИЯ И МАО ===== */
var VIP_EVERY = 5;      // каждая 5-я смена (день)
var VIP_TOTAL = 20;     // сколько стаканов выпьют Мия и Мао за визит
var VIP_PAT = 1/13;      // терпение: ~9 сек на стакан
var VIP_DRINK = 7;      // во сколько раз быстрее пьют
var VIPS = [
  {id: 'mia', n: 'Мия', fn: 'Мия', by: 2022, f: '#c87a30', l: '#f5ecdd', d: '#5e3012', e: '#e4a090', eye: '#7a9a3a', nose: '#9a5a48',
   p: 'mia', c: '#000', cd: '#000', a: 'none', ac: '#000', s: 1.2, w: 1.18, vip: 1, i: 'Мяу!', q: [],
   r: ['Мур! Идеально!', 'Ням-ням!', 'Сойдёт!', 'Маловато!', 'Через край!'], b: 13},
  {id: 'mao', n: 'Мао', fn: 'Мао', by: 2021, f: '#7a7a80', l: '#c4c0ba', d: '#24242a', e: '#c89090', eye: '#d9a521', nose: '#b87c7c',
   p: 'mao', c: '#000', cd: '#000', a: 'none', ac: '#000', s: 1.2, w: 1.18, vip: 1, i: 'Мр-р!', q: [],
   r: ['Мр-р, супер!', 'Вкусно.', 'Ладно.', 'Маловато...', 'Многовато...'], b: 13}
];
var VIPSAY = ['Мяу! Ещё!', 'Быстрее, быстрее!', 'Налей, налей!', 'Я хочу ещё!', 'Молока!', 'Мяу-мяу! Скорее!'];
/* ===== КРИТИК ТИМОН: редкий визит, он один, несколько стаканов, отзыв влияет на оплату ===== */
var TIMON = {id: 'timon', n: 'Тимон', fn: 'Тимон Грей', by: 2018, f: '#a3a5ad', l: '#d9dbe1', d: '#45474f', e: '#cfa2a8', eye: '#e0a232', nose: '#c4848e',
  p: 'striped', c: '#2b2e38', cd: '#14161c', a: 'tie', ac: '#7a2430', s: 1.08, w: 1.2, crit: 1, i: 'Тимон. Кошачий критик.', q: [],
  r: ['Приемлемо. Весьма.', 'Сносно.', 'Посредственно.', 'Недолив. Позор.', 'Перелив. Недопустимо.'], b: 14};
DESC['timon'] = 'Серебристый британец с вечно недовольным взглядом. Кошачий критик: заходит без предупреждения, один, и оценивает каждый стакан. Его отзыв решает, как будут платить гости в ближайшие смены.';
CHAT['timon'] = ['Не отвлекайте. Я работаю.', 'Хм. Запишу.', 'Тишина помогает пробовать молоко.', 'Атмосфера... терпимая.'];
var CRIT_FX = [null,
  {cash: 0,   mult: .85, left: 3, t: 'Разгромная рецензия'},
  {cash: 0,   mult: .93, left: 2, t: 'Прохладный отзыв'},
  {cash: 30,  mult: 1,   left: 0, t: 'Сдержанный отзыв'},
  {cash: 70,  mult: 1.10, left: 3, t: 'Хвалебный отзыв'},
  {cash: 120, mult: 1.18, left: 4, t: 'Восторженная рецензия'}];
var CRIT_NEXT = ['Следующий стакан.', 'Продолжим. Я записываю.', 'Посмотрим, не случайность ли это.', 'Ещё один. Не подведите.'];
function critEffTxt(rv){ return (rv.mult > 1 ? '+' : '−') + Math.round(Math.abs(rv.mult - 1) * 100) + '% к оплате, смен: ' + rv.left; }
function critDue(){
  var n = game.shiftNo || 0; if(n < 3) return false;
  var since = n - (game.critLast != null ? game.critLast : 0);
  if(since < 4) return false; if(since >= 9) return true;
  return Math.random() < .25;
}
function critStart(){
  game.evtKind = 'calm'; game.heavyRain = false; game.rush = false; game.priceMult = 1; game.blackout = 0;
  var plan = ['plain', 'plain', 'plain'], extra = [];
  if(game.upg.temp > 0){ plan.push('warm', 'cold'); extra.push('тёплое и холодное'); }
  if(game.upg.spice > 0){
    if((game.stock.cinnamon || 0) > 0){ plan.push('cinnamon'); extra.push('корица'); }
    if((game.stock.honey || 0) > 0){ plan.push('honey'); extra.push('мёд'); }
  }
  for(var i = plan.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = plan[i]; plan[i] = plan[j]; plan[j] = t; }
  var pi = plan.indexOf('plain'); if(pi > 0){ var t2 = plan[0]; plan[0] = plan[pi]; plan[pi] = t2; }
  game.critPlan = plan; game.critTotal = plan.length; NSHIFT = plan.length; game.critScores = []; game.critSpawned = false;
  game.critLast = game.shiftNo || 0;
  game.vipSave = {c: game.cleanGlasses, d: game.dirtyGlasses, m: game.milk};
  game.spawnT = 1.2;
  showEvent('📝 В бар идёт кошачий критик Тимон. Он один и закажет ' + plan.length + ' стаканов' + (extra.length ? ' (в том числе: ' + extra.join(', ') + ')' : '') + '. От его отзыва зависит оплата в ближайшие смены!');
}
function critSpawn(){
  game.critSpawned = true; rel(TIMON.id).visits++;
  game.cats.push({
    d: TIMON, slot: 1, x: W + 90, tx: SLOTS[1], state: 'entering',
    bub: '', bt: 0, cup: 0, cup0: 0, cupFoam: 0, cyc: 0, lift: 0, tilt: 0,
    sip: false, sit: 0, stache: 0, purr: 0, pat: 1, res: 0, talk: false, react: 0, rr: 0,
    ph: Math.random() * 6, isSpecial: false, gotSnack: false, critic: false, tim: true
  });
  sStep(); tone(520, .1, 'triangle'); tone(392, .16, 'triangle');
}
function critActivate(c){
  var g = game.glass, k = game.critScores.length, m = game.critPlan[k] || 'plain';
  g.orderType = 'normal'; g.target = .52 + Math.random() * .32;
  var intro = k === 0 ? 'Тимон. Кошачий критик. Начнём с простого молока.' : CRIT_NEXT[Math.floor(Math.random() * CRIT_NEXT.length)];
  if(m !== 'plain' && modAvailable(m)) intro += addMod(g, m);
  c.bub = intro; c.bt = Math.max(7, intro.length * .13); refresh();
}
function critScoreGlass(g, r){
  var s = [1, .72, .38, 0, 0][r], ms = g.mods || [];
  if(ms.length){
    var q = 0; ms.forEach(function(m){ q += g.modDone[m] ? [1, .6, 0][g.modQ[m] || 0] : 0; });
    s = s * .55 + (q / ms.length) * .45;
  }
  if(g.extra) s = Math.max(0, s - .15);
  return s;
}
function critVerdict(){
  var sum = 0; game.critScores.forEach(function(v){ sum += v; });
  var avg = sum / Math.max(1, game.critTotal);
  return {avg: avg, stars: avg >= .88 ? 5 : (avg >= .72 ? 4 : (avg >= .52 ? 3 : (avg >= .32 ? 2 : 1)))};
}
function critFarewell(){
  return ['', 'Ужасно. Рецензия вас не обрадует.', 'Разочарован. Отзыв будет прохладным.', 'Терпимо. Напишу нейтрально.', 'Достойно. Отзыв будет хвалебным.', 'Безупречно. Мой отзыв будет восторженным.'][critVerdict().stars];
}
function critApply(){
  var v = critVerdict(), fx = CRIT_FX[v.stars];
  game.money += fx.cash;
  game.review = fx.left > 0 ? {stars: v.stars, mult: fx.mult, left: fx.left} : null;
  if(v.stars >= 4){ rel(TIMON.id).aff += 2; unlock('critic'); }
  if(v.stars === 5) unlock('timon');
  return {stars: v.stars, cash: fx.cash, fx: fx};
}

var KEY = 'milkpaws_v10', OLDKEY = 'milkpaws_v9';
var TASTE = {
  prof: {k: 'prec', bonus: 8, say: ' Строго до отметки, пожалуйста.', like: 'строго до метки'},
  charlie: {k: 'prec', bonus: 8, say: ' И без лишних миллиметров.', like: 'строго до метки'},
  bun: {k: 'big', bonus: 5, lo: .8, hi: .92, say: ' Побольше!', like: 'побольше'},
  barny: {k: 'big', bonus: 5, lo: .8, hi: .92, say: ' Налей полнее!', like: 'побольше'},
  snow: {k: 'small', bonus: 4, lo: .4, hi: .5, say: ' Чуть-чуть, на донышке.', like: 'на донышке'},
  ellie: {k: 'small', bonus: 4, lo: .4, hi: .5, say: ' Не много, пожалуйста.', like: 'на донышке'}
};
var MTASTE = {
  martin: {m: 'warm', bonus: 5, say: ' Как обычно, потеплее.', like: 'тёплое молоко'},
  black: {m: 'warm', bonus: 5, say: ' Что-то зябко сегодня.', like: 'тёплое молоко'},
  cleo: {m: 'warm', bonus: 5, say: ' Согрей меня.', like: 'тёплое молоко'},
  ryzhik: {m: 'cold', bonus: 5, say: ' Жарко! Мне похолоднее.', like: 'холодное молоко'},
  felix: {m: 'cold', bonus: 5, say: ' Ледяное, пожалуйста.', like: 'холодное молоко'},
  sima: {m: 'honey', bonus: 5, say: ' Люблю послаще.', like: 'молоко с мёдом'},
  murka: {m: 'honey', bonus: 5, say: ' Что-нибудь сладенькое.', like: 'молоко с мёдом'},
  oliver: {m: 'honey', bonus: 5, say: ' Сладкого мне!', like: 'молоко с мёдом'},
  luna: {m: 'cinnamon', bonus: 5, say: ' Люблю пряный аромат.', like: 'молоко с корицей'},
  pirate: {m: 'cinnamon', bonus: 5, say: ' Щепотку специй, юнга!', like: 'молоко с корицей'}
};
var STOCKP = {honey: 26, cinnamon: 20};
function modAvailable(m){ var M = MODS[m]; return M.kind === 'temp' ? (game.upg.temp > 0 || game.boss) : (game.upg.spice > 0 && (game.stock[m] || 0) >= 1); }
function addMod(g, m){
  if(g.mods.indexOf(m) >= 0) return '';
  var M = MODS[m], say = M.say;
  if(M.kind === 'dose'){
    var n = Math.min(1 + Math.floor(Math.random() * 3), game.stock[m] || 1);
    g.need[m] = n; say = ' ' + (m === 'honey' ? 'Мёда' : 'Корицы') + ': ' + n + ' ' + dWord(m, n) + '.';
  }
  g.mods.push(m); return say;
}
var ACH = [
  {id: 'bull', n: 'Снайпер', d: 'Сверх-идеальный налив', i: '🎯'},
  {id: 'combo5', n: 'Набираю обороты', d: '5 идеальных подряд', i: '🔥'},
  {id: 'combo10', n: 'Золотая рука', d: '10 идеальных подряд', i: '🏅'},
  {id: 'serve25', n: 'Постоянный бармен', d: 'Обслужить 25 гостей', i: '🥛'},
  {id: 'serve100', n: 'Легенда бара', d: 'Обслужить 100 гостей', i: '👑'},
  {id: 'taste1', n: 'Знаток вкусов', d: 'Угадать любимый заказ кота', i: '♥'},
  {id: 'critic', n: 'Критик доволен', d: 'Получить от критика Тимона 4★ и выше', i: '📝'},
  {id: 'timon', n: 'Строгий, но справедливый', d: 'Получить от Тимона 5★', i: '🏆'},
  {id: 'stars5', n: 'Пять звёзд', d: 'Закончить смену на 5 звёзд', i: '★'},
  {id: 'meetall', n: 'Все свои', d: 'Познакомиться со всеми котами', i: '🐱'},
  {id: 'petall', n: 'Гладильщик', d: 'Погладить каждого кота', i: '🐾'},
  {id: 'rich', n: 'Копилка', d: 'Накопить 300 ◈', i: '◈'},
  {id: 'vip', n: 'Друзья Мии и Мао', d: 'Напоить Мию и Мао (10+ стаканов)', i: '⭐'},
  {id: 'molka', n: 'Ночная клиентка', d: 'Налить заказ Мольке, которая пришла после закрытия', i: '🌙'},
  {id: 'molka1', n: 'С первого раза', d: 'Угодить Мольке с первой попытки', i: '🥛'}
];
function unlock(id){
  if(!game.ach) game.ach = {};
  if(game.ach[id]) return;
  game.ach[id] = 1;
  var a = ACH.filter(function(x){ return x.id === id; })[0];
  if(a){ showEvent('🏆 Достижение: ' + a.n); tone(1040, .12, 'triangle'); }
}
function chkAch(){
  if(!game.ach) game.ach = {};
  if(game.bestCombo >= 5) unlock('combo5');
  if(game.bestCombo >= 10) unlock('combo10');
  if(game.total >= 25) unlock('serve25');
  if(game.total >= 100) unlock('serve100');
  if(game.money >= 300) unlock('rich');
  var meet = true, pet = true;
  for(var i=0; i<CATS.length; i++){ var rl = game.rel[CATS[i].id]; if(!rl || !(rl.visits > 0)) meet = false; if(!rl || !rl.pet) pet = false; }
  if(meet) unlock('meetall');
  if(pet) unlock('petall');
}
function tipJar(){
  var tips = game.st.tips, n = Math.min(12, Math.ceil(tips / 4)), jt = game.jarT > 0 ? game.jarT : 0;
  var bob = jt > 0 ? -Math.sin(jt / .7 * Math.PI) * 3 : 0, x = 10, y = 392 + bob, i;
  R('rgba(0,0,0,.35)', x + 1, 436, 26, 4);
  ctx.fillStyle = 'rgba(190,225,235,.22)'; rr(x, y, 24, 44, 4); ctx.fill();
  for(i = 0; i < n; i++){
    var cx = x + 4 + (i % 3)*7, cy = y + 38 - Math.floor(i / 3)*5;
    R(i % 2 ? '#e0b050' : '#f0c868', cx, cy, 6, 3); R('#9a7020', cx, cy + 3, 6, 1);
  }
  ctx.strokeStyle = '#e4ece8'; ctx.lineWidth = 1.5; rr(x, y, 24, 44, 4); ctx.stroke();
  R('rgba(255,255,255,.4)', x + 3, y + 5, 2, 24);
  R('#8a5a2c', x - 1, y - 4, 26, 5); R('#1a0f07', x + 8, y - 3, 8, 1);
  R('#f0e4c8', x - 2, y + 46, 28, 10); TX(tips + ' ◈', x + 12, y + 51, 7, '#6a3a1a');
  if(jt > 0){ GL(x + 12, y + 20, 26, .35 * jt / .7, '255,216,112'); }
}
function steam(c){
  if((c.state !== 'drinking' && c.state !== 'sitting') || !(c.cup >= .03)) return;
  var q = geo(c), gy = 348 + (q.hy + q.hh*.8 - 348) * c.lift, a = Math.min(1, c.cup * 3);
  for(var k = 0; k < 3; k++){
    var ph = (game.time * .55 + k*.33 + c.ph) % 1;
    ctx.fillStyle = (c.temp === 'cold' ? 'rgba(160,215,255,' : (c.temp === 'warm' ? 'rgba(255,225,190,' : 'rgba(255,255,255,')) + ((1 - ph) * .32 * a) + ')';
    ctx.beginPath(); ctx.arc(c.x + (k - 1)*7 + Math.sin(game.time*2 + k*2 + c.ph)*2.5, gy - 24 - ph*22, 2 + ph*2.2, 0, 7); ctx.fill();
  }
}

function buildSave(){
  var vs = ((game.vip || game.crit || game.boss) && game.phase === 'play') ? game.vipSave : null;
  return {
      shiftNo: game.shiftNo,
      day: game.day, shift: game.shift, money: game.money, total: game.total,
      rel: game.rel, upg: game.upg, snd: game.snd, bestCombo: game.bestCombo,
      cleanGlasses: vs ? vs.c : game.cleanGlasses, dirtyGlasses: vs ? vs.d : game.dirtyGlasses, glassTotal: game.glassTotal,
      milk: vs ? vs.m : game.milk, milkBought: game.milkBought, ach: game.ach, tutDone: game.tutDone, stock: game.stock,
      lights: game.lights, needs: game.needs, clock: game.clock, outfit: game.outfit, acc: game.acc, owned: game.owned, decor: game.decor, food: game.food, pantry: game.pantry, subUntil: game.subUntil, homeReady: game.homeReady, pendingHome: game.pendingHome, atHome: game.phase === 'home' || game.phase === 'exam' || game.phase === 'cut' || game.phase === 'cafe', lastEarn: game.lastEarn, movieT: game.movieT || 0, critLast: game.critLast, bossLast: game.bossLast, review: game.review, look: game.look, cat: game.cat, late: !!game.late, lic: game.lic, cafe: game.cafe, phone: kpSave(), fam: game.fam || null, ext: game.ext || null
  };
}
function save(){
  if(typeof CLOUD !== 'undefined' && CLOUD.frozen) return;   /* идёт замена сохранения из облака */
  try{ chkAch(); }catch(e){}
  var o, raw;
  try{ o = buildSave(); raw = JSON.stringify(o); }catch(e){ return; }
  try{
    localStorage.setItem(KEY, raw);
    saveWarned = false;
  }catch(e){
    /* память браузера заполнена или запись запрещена: прогресс не сохранён, говорим об этом (не чаще раза в минуту) */
    if(!saveWarned || Date.now() - saveWarned > 60000){
      saveWarned = Date.now();
      try{ showEvent('⚠ Не удалось сохранить игру: память заполнена. Освободи место на устройстве.'); }catch(e2){}
    }
    return;
  }
  try{ cloudOnSave(o, raw); }catch(e){}
}
var saveWarned = false;
function load(){
  try{
    var r = localStorage.getItem(KEY) || localStorage.getItem(OLDKEY);
    if(!r) return false;
    var d = JSON.parse(r);
    if(!d || typeof d !== 'object') return false;
    ['day', 'shift', 'money', 'total', 'clock', 'bestCombo', 'glassTotal', 'cleanGlasses', 'dirtyGlasses', 'milk', 'milkBought', 'shiftNo', 'outfit', 'subUntil', 'lastEarn', 'movieT'].forEach(function(k){
      if(d[k] != null && (typeof d[k] !== 'number' || !isFinite(d[k]))){ var n = parseFloat(d[k]); if(isFinite(n)) d[k] = n; else delete d[k]; }
    });
    game.day = Math.max(1, d.day || 1);
    game.shift = d.shift || 0;
    game.money = d.money != null ? d.money : 50;
    game.total = d.total || 0;
    game.rel = d.rel || {};
    game.upg = Object.assign({nozzle:0, barrel:0, jukebox:0, snacks:0, foam:0, decor:0, sink:0, temp:0, spice:0, steamer:0, dispenser:0}, d.upg || {});
    game.stock = Object.assign({cinnamon: 0, honey: 0}, d.stock || {}); if(!d.stock && game.upg.spice > 0) game.stock = {cinnamon: 10, honey: 10};
    game.lights = d.lights || null; game.needs = Object.assign({hunger: 20, thirst: 20, fatigue: 15, dirt: 10}, d.needs || {}); game.clock = d.clock != null ? d.clock : 10 * 60; game.outfit = d.outfit || 0; game.acc = d.acc || {}; game.owned = d.owned || {}; game.decor = d.decor || {}; game.food = d.food || {fish: 2, cheese: 2, yogurt: 2}; game.pantry = d.pantry || {}; game.subUntil = d.subUntil || 0;
    game.homeReady = d.homeReady != null ? d.homeReady : true; game.pendingHome = !!d.pendingHome; game.atHomeSaved = !!d.atHome; game.lastEarn = d.lastEarn || 0; game.movieT = d.movieT || 0;
    game.snd = Object.assign({sfx:.7, bgm:.45, muted:false}, d.snd || {});
    game.look = cleanLook(d.look); applyLook(); game.cat = tamClean(d.cat); game.late = !!d.late; game.lic = licClean(d.lic); game.cafe = cafeClean(d.cafe); game.fam = famClean(d.fam); game.ext = extClean(d.ext); kpLoad(d.phone);
    game.bestCombo = d.bestCombo || 0; game.critLast = d.critLast != null ? d.critLast : null; game.bossLast = d.bossLast != null ? d.bossLast : null; game.review = d.review || null;
    game.cleanGlasses = d.cleanGlasses != null ? d.cleanGlasses : 3;
    game.dirtyGlasses = d.dirtyGlasses || 0;
    game.glassTotal = Math.max(d.glassTotal || 3, game.cleanGlasses + game.dirtyGlasses);
    game.milk = d.milk != null ? d.milk : 1.0;
    game.milkBought = d.milkBought || 0; game.ach = d.ach || {};
    game.shiftNo = d.shiftNo != null ? d.shiftNo : Math.max(0, (d.day || 1) - 1);
    game.tutDone = d.tutDone != null ? !!d.tutDone : ((d.total || 0) > 0 || (d.day || 1) > 1);
    return true;
  }catch(e){ return false; }
}
function hasSave(){
  try{ return !!(localStorage.getItem(KEY) || localStorage.getItem(OLDKEY)); }catch(e){ return false; }
}
function rel(id){
  if(id.indexOf('npc') === 0) return {aff: 0, seen: [], visits: 0};
  return game.rel[id] || (game.rel[id] = {aff: 0, seen: [], visits: 0});
}
function unseen(c){
  return c.d.q.map(function(_, i){ return i; }).filter(function(i){ return rel(c.d.id).seen.indexOf(i) === -1; });
}

function rr(x, y, w, h, r){
  ctx.beginPath();
  ctx.moveTo(x+r, y);
  ctx.lineTo(x+w-r, y);
  ctx.quadraticCurveTo(x+w, y, x+w, y+r);
  ctx.lineTo(x+w, y+h-r);
  ctx.quadraticCurveTo(x+w, y+h, x+w-r, y+h);
  ctx.lineTo(x+r, y+h);
  ctx.quadraticCurveTo(x, y+h, x, y+h-r);
  ctx.lineTo(x, y+r);
  ctx.quadraticCurveTo(x, y, x+r, y);
  ctx.closePath();
}

function bgBarBase(){
  var p = skyP === null ? 0 : skyP;
  var r1, g1, b1, r2, g2, b2, k;
  if(p < 0.35){
    k = p / 0.35;
    r1 = Math.round(38 + k*(46-38)); g1 = Math.round(27 + k*(34-27)); b1 = Math.round(19 + k*(24-19));
    r2 = Math.round(53 + k*(61-53)); g2 = Math.round(37 + k*(44-37)); b2 = Math.round(26 + k*(30-26));
  }else if(p < 0.7){
    k = (p - 0.35) / 0.35;
    r1 = Math.round(46 + k*(28-46)); g1 = Math.round(34 + k*(20-34)); b1 = Math.round(24 + k*(14-24));
    r2 = Math.round(61 + k*(39-61)); g2 = Math.round(44 + k*(28-44)); b2 = Math.round(30 + k*(19-30));
  }else{
    k = (p - 0.7) / 0.3;
    r1 = Math.round(28 + k*(19-28)); g1 = Math.round(20 + k*(13-20)); b1 = Math.round(14 + k*(19-14));
    r2 = Math.round(39 + k*(28-39)); g2 = Math.round(28 + k*(19-28)); b2 = Math.round(19 + k*(26-19));
  }

  var wg = ctx.createLinearGradient(0, 0, 0, 260);
  wg.addColorStop(0, 'rgb(' + r1 + ',' + g1 + ',' + b1 + ')');
  wg.addColorStop(1, 'rgb(' + r2 + ',' + g2 + ',' + b2 + ')');
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 260);

  for(var x=0; x<W; x+=36){
    ctx.fillStyle = (x/36)%2 === 0 ? 'rgba(0,0,0,.09)' : 'rgba(255,210,160,.025)';
    ctx.fillRect(x, 0, 36, 250);
    ctx.strokeStyle = 'rgba(10,6,3,.38)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 250); ctx.stroke();
  }
  ctx.fillStyle = '#1f140c'; ctx.fillRect(0, 188, W, 7);
  ctx.fillStyle = '#4a311e'; ctx.fillRect(0, 187, W, 2);

  // плавная гирлянда
  var gA = game.garl;
  if(gA > .01){
    ctx.globalAlpha = gA; ctx.strokeStyle = '#1a110a'; ctx.lineWidth = 1.5; ctx.beginPath();
    for(var x=0; x<=W; x+=12){
      var y = 14 + Math.sin(x*.052)*7;
      if(x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.globalAlpha = 1;
    var bulbCols = ['#ffcf75', '#ff9e5e', '#ffe6a3', '#ffb86c'];
    for(var i=0; i<14; i++){
      var bx = 14 + i*25, by = 14 + Math.sin(bx*.052)*7;
      var tw = .65 + .35*Math.sin(game.time*3.2 + i*1.7);
      ctx.fillStyle = 'rgba(255,205,110,' + (.15*tw*gA) + ')'; ctx.beginPath(); ctx.arc(bx, by+3, 9, 0, 7); ctx.fill();
      ctx.fillStyle = bulbCols[i%4]; ctx.globalAlpha = (.65 + .35*tw) * gA;
      ctx.beginPath(); ctx.arc(bx, by+3, 2.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    }
  }

  ctx.fillStyle = '#1b1009'; rr(12, 48, 126, 126, 6); ctx.fill();
  ctx.fillStyle = '#3b2414'; rr(14, 50, 122, 122, 5); ctx.fill();

  var sr1, sg1, sb1, sr2, sg2, sb2;
  if(p < 0.35){
    k = p / 0.35;
    sr1 = Math.round(40 + k*(68-40)); sg1 = Math.round(58 + k*(96-58)); sb1 = Math.round(82 + k*(122-82));
    sr2 = Math.round(66 + k*(116-66)); sg2 = Math.round(84 + k*(132-84)); sb2 = Math.round(106 + k*(146-106));
  }else if(p < 0.7){
    k = (p - 0.35) / 0.35;
    sr1 = Math.round(68 + k*(45-68)); sg1 = Math.round(96 + k*(31-96)); sb1 = Math.round(122 + k*(56-122));
    sr2 = Math.round(116 + k*(88-116)); sg2 = Math.round(132 + k*(56-132)); sb2 = Math.round(146 + k*(74-146));
  }else{
    k = (p - 0.7) / 0.3;
    sr1 = Math.round(45 + k*(7-45)); sg1 = Math.round(31 + k*(11-31)); sb1 = Math.round(56 + k*(20-56));
    sr2 = Math.round(88 + k*(19-88)); sg2 = Math.round(56 + k*(26-56)); sb2 = Math.round(74 + k*(42-74));
  }

  var skyG = ctx.createLinearGradient(0, 56, 0, 166);
  skyG.addColorStop(0, 'rgb(' + sr1 + ',' + sg1 + ',' + sb1 + ')');
  skyG.addColorStop(1, 'rgb(' + sr2 + ',' + sg2 + ',' + sb2 + ')');
  ctx.fillStyle = skyG; ctx.fillRect(20, 56, 110, 110);

  var nA = Math.max(0, Math.min(1, (p - .55) / .3)), ssA = Math.max(0, 1 - Math.abs(p - .55) / .25);
  if(nA > 0){
    ctx.globalAlpha = nA;
    ctx.fillStyle = '#fff6dc'; ctx.beginPath();
    ctx.arc(106, 77 + (1 - nA)*14, 10, 0, Math.PI*2); ctx.moveTo(101 + 8.5, 74 + (1 - nA)*14); ctx.arc(101, 74 + (1 - nA)*14, 8.5, 0, Math.PI*2, true);
    ctx.fill('evenodd');
    ctx.fillStyle = 'rgba(255,245,210,.75)';
    var stars = [[32,68],[48,63],[65,72],[84,64],[40,82]];
    for(var i=0; i<stars.length; i++){
      ctx.globalAlpha = nA * (.6 + .4*Math.sin(game.time*2 + i*2));
      ctx.fillRect(stars[i][0], stars[i][1], 1.5, 1.5);
    }
    ctx.globalAlpha = 1;
  }
  if(ssA > 0){
    var sg = ctx.createRadialGradient(95, 125, 2, 95, 125, 45);
    sg.addColorStop(0, 'rgba(255,150,80,' + (.45*ssA) + ')'); sg.addColorStop(1, 'rgba(255,150,80,0)');
    ctx.fillStyle = sg; ctx.fillRect(20, 56, 110, 110);
  }

  var sp = p, twT = game.time;
  var farC = pal(['#7a8ea0', '#8aa0b4', '#4a3a52', '#151b2b'], sp);
  var midC = pal(['#56687c', '#60758a', '#2e2a3e', '#0f1420'], sp);
  var nearC = pal(['#2e3a4a', '#34425a', '#1c1c2a', '#0a0d14'], sp);
  var edgeC = pal(['#7a8ea4', '#8aa0b8', '#5a4a66', '#242c40'], sp);
  var winOff = 'rgba(' + Math.round(40 - 20*nA) + ',' + Math.round(56 - 30*nA) + ',' + Math.round(76 - 36*nA) + ',' + (.55 + .35*nA) + ')';
  var farB = [[20,30,14],[32,44,12],[44,26,16],[58,50,13],[70,34,15],[84,46,12],[96,28,16],[110,40,20]];
  for(var fi = 0; fi < farB.length; fi++){
    R(farC, farB[fi][0], 166 - farB[fi][1], farB[fi][2], farB[fi][1]);
    if(fi % 2 === 0 && nA > 0) R('rgba(255,205,110,' + (.35*nA) + ')', farB[fi][0] + 3, 166 - farB[fi][1] + 6, 2, 2);
  }
  var midB = [[20,52,22,0],[40,70,18,1],[56,46,20,2],[74,62,22,3],[94,50,18,4],[110,66,20,5]];
  for(var mi = 0; mi < midB.length; mi++){
    var mx = midB[mi][0], mh = midB[mi][1], mw = midB[mi][2], mt = midB[mi][3], my = 166 - mh;
    R(midC, mx, my, mw, mh); R(edgeC, mx, my, mw, 2); R('rgba(0,0,0,.25)', mx + mw - 3, my, 3, mh);
    if(mt === 1){ R(nearC, mx + 5, my - 9, 8, 7); R(nearC, mx + 4, my - 11, 10, 2); R(nearC, mx + 6, my - 2, 1, 2); R(nearC, mx + 11, my - 2, 1, 2); }
    else if(mt === 2){ R(nearC, mx + 9, my - 14, 1, 14); R(nearC, mx + 6, my - 10, 7, 1); R(pal(['#8a5a5a', '#ff6a5a'], nA), mx + 9, my - 15, 1, 1); }
    else if(mt === 3){ ctx.fillStyle = nearC; ctx.beginPath(); ctx.moveTo(mx - 1, my); ctx.lineTo(mx + mw / 2, my - 8); ctx.lineTo(mx + mw + 1, my); ctx.fill(); }
    else if(mt === 4){
      R(nearC, mx + 12, my - 8, 4, 8); R(edgeC, mx + 11, my - 9, 6, 2);
      for(var sk = 0; sk < 3; sk++){
        var spk = (twT * 6 + sk * 9) % 27;
        ctx.fillStyle = 'rgba(200,205,215,' + (.35 - spk / 90) + ')';
        ctx.beginPath(); ctx.arc(mx + 14 + Math.sin(twT + sk) * 2 + spk * .15, my - 11 - spk, 2 + spk * .08, 0, 7); ctx.fill();
      }
    }
    for(var wy = my + 6; wy < 156; wy += 8){
      for(var wx = mx + 3; wx < mx + mw - 4; wx += 6){
        var wv = ((wx * 7 + wy * 13 + mi * 5 + Math.floor(twT / 7)) % 5) / 5;
        var la = wv < .4 ? 1 : (wv < .6 ? nA : 0);
        R(winOff, wx, wy, 3, 4);
        if(la > 0){
          R('rgba(255,' + Math.round(236 - 26*nA) + ',' + Math.round(180 - 58*nA) + ',' + ((.4 + .5*nA) * la) + ')', wx, wy, 3, 4);
          if(nA > 0) R('rgba(255,236,190,' + (.5*nA*la) + ')', wx, wy, 3, 1);
        }
      }
    }
  }
  R(nearC, 20, 128, 26, 38); R('#000', 20, 128, 26, 1); R(edgeC, 20, 128, 26, 2);
  R('#8c382c', 22, 140, 22, 5); for(var aw = 0; aw < 5; aw++) R('#f0e4cc', 22 + aw * 5, 140, 2, 5);
  R('rgba(255,' + Math.round(236 - 36*nA) + ',' + Math.round(180 - 60*nA) + ',' + (.4 + .45*nA) + ')', 25, 148, 16, 14); R('#2a180c', 32, 148, 1, 14);
  R(nearC, 96, 122, 34, 44); R(edgeC, 96, 122, 34, 2);
  R(pal(['#8a5a70', '#ff7aa8'], nA), 100, 128, 26, 4); if(nA > .05) GL(113, 130, 22, .25*nA, '255,120,170');
  for(var nw = 0; nw < 2; nw++){ R('rgba(255,' + Math.round(236 - 31*nA) + ',' + Math.round(180 - 70*nA) + ',' + (.4 + .4*nA) + ')', 101 + nw * 14, 138, 10, 8); }
  R(nA > .5 ? 'rgba(120,200,255,.7)' : 'rgba(150,190,220,.4)', 101, 150, 24, 12); R('#10141c', 112, 150, 2, 12);
  R('#0a0d14', 20, 162, 110, 4); R('rgba(255,255,255,.08)', 20, 162, 110, 1);
  R('#10141c', 69, 138, 2, 26); R('#10141c', 69, 138, 8, 2);
  R(pal(['#8a8f9a', '#ffe8a8'], nA), 75, 140, 4, 3);
  GL(77, 142, 14 + 12*nA, .12 + .28*nA);
  if(nA > .02){ ctx.fillStyle = 'rgba(255,220,140,' + (.12*nA) + ')'; ctx.beginPath(); ctx.moveTo(73, 143); ctx.lineTo(81, 143); ctx.lineTo(92, 164); ctx.lineTo(62, 164); ctx.fill(); }

  ctx.save();
  ctx.beginPath(); ctx.rect(20, 56, 110, 110); ctx.clip();
  for(var i=0; i<game.rain.length; i++){
    var d = game.rain[i];
    var sx = 20 + d.x + Math.sin(game.time*.9 + d.s*25 + i)*(2 + d.s*3);
    var sy = 56 + d.y;
    var sz = d.s < .45 ? 1 : (d.s < .8 ? 2 : 3);
    var fade = Math.min(1, d.y / 10, (112 - d.y) / 10);
    ctx.globalAlpha = Math.max(0, fade) * (.45 + d.s*.45);
    ctx.fillStyle = '#f2f6ff';
    ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
    if(sz === 3){
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      ctx.fillRect(Math.round(sx) - 1, Math.round(sy) + 1, 1, 1); ctx.fillRect(Math.round(sx) + 3, Math.round(sy) + 1, 1, 1);
      ctx.fillRect(Math.round(sx) + 1, Math.round(sy) - 1, 1, 1); ctx.fillRect(Math.round(sx) + 1, Math.round(sy) + 3, 1, 1);
    }
  }
  // капли, стекающие по стеклу
  for(var di = 0; di < 7; di++){
    var dx2 = 28 + di*14 + ((di*37) % 9), dy2 = 56 + ((game.time*(4 + (di % 3)*2) + di*23) % 118) - 4;
    ctx.globalAlpha = .55; ctx.fillStyle = 'rgba(220,235,255,.85)';
    ctx.beginPath(); ctx.ellipse(dx2, dy2, 1.2, 2.2, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(220,235,255,.25)'; ctx.fillRect(dx2 - .4, dy2 - 9, .8, 9);
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  ctx.fillStyle = '#2a190e'; ctx.fillRect(73, 56, 4, 110); ctx.fillRect(20, 108, 110, 4);
  ctx.fillStyle = '#4e321e'; rr(10, 166, 130, 8, 2); ctx.fill();
  ctx.fillStyle = '#5c8a52'; ctx.beginPath(); ctx.arc(33, 155, 5, 0, 7); ctx.fill();

  var shelves = [];
  for(var i=0; i<shelves.length; i++){
    var sy = shelves[i];
    ctx.fillStyle = '#24140a'; ctx.fillRect(174, sy+5, 6, 10); ctx.fillRect(332, sy+5, 6, 10);
    ctx.fillStyle = '#4a2e1a'; rr(168, sy, 178, 6, 2); ctx.fill();
  }
  if(game.upg.jukebox > 0){
    ctx.fillStyle = '#3e1e10'; rr(138, 154, 36, 92, 16); ctx.fill();
    ctx.strokeStyle = '#d88840'; ctx.lineWidth = 2; rr(138, 154, 36, 92, 16); ctx.stroke();
    var pulse = .5 + .5*Math.sin(game.time*5);
    ctx.fillStyle = 'rgba(255,195,95,' + (.35+pulse*.45) + ')'; rr(144, 162, 24, 24, 10); ctx.fill();
  }

  ctx.fillStyle = '#181008'; ctx.fillRect(249, 0, 2, 28);
  if(game.blackout <= 0){
    var pn2 = Math.max(0, Math.min(1, (p - .3) / .4));
    var cone = ctx.createLinearGradient(250, 44, 250, 245);
    cone.addColorStop(0, 'rgba(255,205,120,' + (.14 + .24*pn2) + ')'); cone.addColorStop(1, 'rgba(255,180,90,0)');
    ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(234, 44); ctx.lineTo(266, 44); ctx.lineTo(345, 245); ctx.lineTo(155, 245); ctx.fill();
  }
  ctx.fillStyle = '#4a2e16'; ctx.beginPath(); ctx.moveTo(232, 44); ctx.lineTo(268, 44); ctx.lineTo(258, 26); ctx.lineTo(242, 26); ctx.fill();
  ctx.fillStyle = game.blackout > 0 ? '#4a4030' : '#ffe8a8'; ctx.beginPath(); ctx.arc(250, 45, 5, 0, Math.PI); ctx.fill();

  ctx.fillStyle = '#26180e'; ctx.fillRect(0, 250, W, 90);
  ctx.fillStyle = '#4e3320'; ctx.fillRect(0, 246, W, 5);
}

