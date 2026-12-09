/* ===== ОБУЧЕНИЕ ===== */
var tutLast = '', tutEv = {};
function tutAdv(n){ if(n === 2) tutEv.pet = true; }
var TUT = [
  {t: 'info', m: '<b>Добро пожаловать в «Milk & Paws»!</b> Ты бармен уютного бара, где молоко пьют коты. Сейчас я покажу всё по шагам. Обучение нельзя пропустить: пока ты не выполнишь шаг, игра дальше не пойдёт.', btn: 'НАЧАТЬ'},
  {t: 'info', m: 'Сверху видны твои деньги ◈, день и <b>заказ гостя</b>. Кнопки по бокам переключают комнаты: слева Склад, в центре Бар, справа Кухня. В обучении придёт только два гостя.'},
  {t: 'act', m: 'Первый гость уже идёт к стойке. Подожди секунду...', ok: function(){ return game.active && game.active.state === 'active'; }},
  {t: 'info', m: 'Гость сделал заказ. В облачке и сверху написано, <b>до скольких процентов</b> налить молока. На стакане эту отметку показывает оранжевая метка.'},
  {t: 'act', hl: 'cabinet', m: '<b>Действие:</b> возьми чистый стакан из шкафа внизу и перетащи его на стойку под кран.', ok: function(){ return game.glass.placed; }},
  {t: 'act', hl: 'hold', m: '<b>Действие:</b> зажми кнопку НАЛИВАТЬ и держи, пока молоко не дойдёт до оранжевой метки. Отпусти — стакан уйдёт гостю. Чем точнее, тем больше ◈.', ok: function(){ return game.st.serve >= 1; }},
  {t: 'info', m: 'Отлично! За налив ты получаешь ◈: чем точнее, тем выше оплата. Идеальные наливы подряд дают серию (комбо) и бонусы.'},
  {t: 'act', hl: 'pet', m: '<b>Действие:</b> пока гость пьёт, погладь его: тапни по коту. Симпатия ♥ приносит чаевые. Кнопка ПОГОВОРИТЬ открывает истории котов.', ok: function(){ return !!tutEv.pet; }},
  {t: 'act', m: 'Гость допивает молоко... Подожди, пока он поставит пустой стакан.', ok: function(){ return game.dirtyGlasses > 0; }},
  {t: 'act', nav: 1, m: 'Пустой стакан стал <b>грязным</b>, а чистые стаканы кончаются. <b>Действие:</b> нажми КУХНЯ ▶ (или свайпни влево).', ok: function(){ return game.view === 1; }},
  {t: 'act', hl: 'dirty', m: '<b>Действие:</b> перетащи грязный стакан из лотка слева в раковину.', ok: function(){ return game.wash.active; }},
  {t: 'act', m: 'Стакан моется... Подожди, пока он станет чистым. Раковину можно улучшить в лавке.', ok: function(){ return !game.wash.active && game.dirtyGlasses === 0; }},
  {t: 'act', nav: 0, m: '<b>Действие:</b> вернись в бар: нажми ◀ БАР.', ok: function(){ return game.view === 0; }},
  {t: 'act', nav: -1, m: 'Молоко в бочонке не бесконечное. <b>Действие:</b> сходи на склад: нажми ◀ СКЛАД.', ok: function(){ return game.view === -1; }},
  {t: 'info', m: 'Это склад. Слева шкала молока в бочонке, она подсвечена в стакане справа. Бидон добавляет +60% молока, а слева на полке можно купить новые стаканы.'},
  {t: 'act', hl: 'crate', m: '<b>Действие:</b> нажми на ящик внизу, чтобы купить бидон молока.', ok: function(){ return game.warehouseCan || game.pouringCan > 0; }},
  {t: 'act', hl: 'can', m: '<b>Действие:</b> перетащи бидон в бочонок справа.', ok: function(){ return game.pouringCan > 0; }},
  {t: 'act', m: 'Молоко переливается в бочонок...', ok: function(){ return game.pouringCan <= 0 && !game.warehouseCan; }},
  {t: 'act', nav: 0, m: '<b>Действие:</b> вернись в бар: нажми БАР ▶.', ok: function(){ return game.view === 0; }},
  {t: 'act', m: 'К стойке идёт второй гость. Подожди секунду...', ok: function(){ return game.active && game.active.state === 'active'; }},
  {t: 'act', hl: 'cabinet2', m: '<b>Теперь сам:</b> поставь стакан на стойку и налей до метки. Постарайся попасть точнее!', ok: function(){ return game.st.serve >= 2; }},
  {t: 'info', m: '<b>Обучение пройдено!</b> Сейчас начнётся твоя первая рабочая смена в MILK & PAWS. Когда она закончится, ты получишь деньги и поедешь домой отдыхать. Новые улучшения ждут в лавке бара.', btn: 'НАЧАТЬ СМЕНУ'}
];
function tutEnter(i){
  if(i === 2){ game.tutAllow = 1; game.spawnT = .3; }
  else if(i === 13){ game.milk = Math.min(game.milk, .4); game.money = Math.max(game.money, 40); topBar(); }
  else if(i === 19){ game.tutAllow = 2; game.spawnT = .3; }
}
function tutNavOK(v){ if(game.tutDone || game.phase !== 'play') return true; var s = TUT[game.tutStep]; return !!(s && s.nav === v); }
function tutNext(){
  if(game.tutDone) return;
  game.tutStep++; game.tutT = 0; tutLast = '';
  if(game.tutStep >= TUT.length){ tutFinish(); return; }
  tutEnter(game.tutStep);
}
function tutFinish(skipped){
  if(game.tutDone) return;
  tutAsk = false;
  if(skipped === true){ game.warehouseCan = false; game.pouringCan = 0; }
  game.tutDone = true; tutLast = ''; tutEl.style.display = 'none'; save(); tutUI(null);
  game.shiftNo = 0; game.shift = 0; startShift();
  showEvent(skipped === true ? 'Обучение пропущено. Начинается первая рабочая смена. Удачи!' : 'Обучение пройдено! Начинается первая рабочая смена. Удачи!');
}
var tutAsk = false;
function tutSet(msg, key){
  if(!msg){ if(tutLast !== ''){ tutLast = ''; } tutEl.style.display = 'none'; return; }
  if(key === tutLast && tutEl.style.display === 'block') return;
  tutLast = key;
  var s = TUT[game.tutStep];
  if(tutAsk){
    tutEl.innerHTML = '<div><b>Пропустить обучение?</b><br>Ты не увидишь, как наливать молоко, мыть стаканы и пополнять склад. Сразу начнётся первая рабочая смена.</div><div style="display:flex;justify-content:space-between;gap:.5em;margin-top:.3em"><button class="sbtn" id="tutno" style="pointer-events:auto">НЕТ, ПРОДОЛЖИТЬ</button><button class="sbtn" id="tutyes" style="pointer-events:auto">ДА, ПРОПУСТИТЬ</button></div>';
  } else {
    tutEl.innerHTML = '<div><b>ОБУЧЕНИЕ ' + (game.tutStep + 1) + '/' + TUT.length + '</b><br>' + msg + '</div><div style="display:flex;justify-content:space-between;align-items:center;gap:.5em;margin-top:.3em"><button class="sbtn" id="tutskip" style="pointer-events:auto;opacity:.75">ПРОПУСТИТЬ ОБУЧЕНИЕ</button>' + (s && s.t === 'info' ? '<button class="sbtn" id="tutok" style="pointer-events:auto">' + (s.btn || 'ДАЛЕЕ') + '</button>' : '') + '</div>';
  }
  tutEl.style.display = 'block';
}
tutEl.addEventListener('click', function(e){
  var id = e.target && e.target.id; if(!id) return;
  if(id === 'tutok'){ au(); sClick(); tutNext(); }
  else if(id === 'tutskip'){ au(); sClick(); tutAsk = true; tutLast = ''; }
  else if(id === 'tutno'){ au(); sClick(); tutAsk = false; tutLast = ''; }
  else if(id === 'tutyes'){ au(); sClick(); tutFinish(true); }
});
function tutUI(s){
  ['navL', 'navR'].forEach(function(id){
    var el = $(id), tgt = id === 'navL' ? game.view - 1 : game.view + 1, on = !!s && s.nav === tgt;
    el.classList.toggle('tutoff', !!s && !on); el.classList.toggle('tuthl', on);
  });
  holdB.classList.toggle('tuthl', !!s && s.hl === 'hold');
}
function tutUpdate(dt){
  if(game.tutDone){ tutUI(null); return; }
  if(game.phase !== 'play'){ tutSet(''); return; }
  var s = TUT[game.tutStep]; if(!s){ tutFinish(); return; }
  game.tutT += dt; tutUI(s);
  if(s.t === 'act' && s.ok && s.ok()){ tutNext(); return; }
  if(game.dlg || passEl.style.display === 'block' || !bookEl.classList.contains('hid') || !optsEl.classList.contains('hid') || game.police){ tutSet(''); return; }
  tutSet(s.m, game.tutStep + '');
}
function tutBox(x, y, w, h, label, ly){
  var pu = .5 + .5 * Math.sin(game.time * 6); ctx.save(); ctx.globalAlpha = .55 + .4 * pu; ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.5; ctx.setLineDash([7, 5]); ctx.strokeRect(x, y, w, h); ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255,216,112,.10)'; ctx.fillRect(x, y, w, h); ctx.restore();
  if(label) TX(label, x + w/2, ly, 9, '#ffd870');
}
function tutArrow(x, y, label){
  var b = Math.sin(game.time * 6) * 4; ctx.fillStyle = '#ffd870'; ctx.strokeStyle = '#1a0f07'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 9, y + b - 14); ctx.lineTo(x + 9, y + b - 14); ctx.lineTo(x, y + b); ctx.closePath(); ctx.fill(); ctx.stroke();
  if(label) TX(label, x, y + b - 24, 9, '#ffd870');
}
function drawTutHL(){
  if(game.tutDone || game.phase !== 'play' || game.dlg || passEl.style.display === 'block') return;
  var s = TUT[game.tutStep]; if(!s || !s.hl) return;
  var hl = s.hl, v = game.view, i;
  if((hl === 'cabinet' || hl === 'cabinet2') && v === 0 && !game.drag.active && !game.glass.placed){ tutBox(10, 478, 216, 134, 'СТАКАН ОТСЮДА', 468); tutBox(GX - 90, 330, 180, 150, null); tutArrow(GX, 326, 'СЮДА'); }
  else if(hl === 'pet' && v === 0){
    for(i = 0; i < game.cats.length; i++){ var c = game.cats[i]; if(c.state === 'drinking' || c.state === 'sitting'){ tutArrow(c.x, 178, 'ПОГЛАДЬ'); break; } }
  }else if(hl === 'dirty' && v === 1 && !game.drag.active){ tutBox(14, 360, 92, 90, 'СТАКАН', 350); tutBox(118, 355, 148, 95, 'РАКОВИНА', 346); }
  else if(hl === 'crate' && v === -1 && !game.warehouseCan){ tutBox(50, 500, W - 100, 88, 'ЯЩИК: НАЖМИ', 492); }
  else if(hl === 'can' && v === -1 && !game.drag.active){ if(game.warehouseCan) tutBox(73, 347, 84, 96, 'БИДОН', 339); tutBox(210, 310, 130, 135, 'БОЧОНОК', 302); }
}

/* ====================================================================
   ЖИЗНЬ ПОСЛЕ РАБОТЫ: квартира котика, поездка домой, нужды, время
   ==================================================================== */
var RW = 360, NRM = 4, FY = 548, WORLD = RW * NRM, KX = 360 / 460;
var HV_T = 96, HV_H = 410, HV_Y0 = 60, HV_SC = HV_H / (584 - 60), HV_VW = W / HV_SC, HV_OFS = (HV_VW - RW) / 2;
function camFor(p){ return Math.max(0, Math.min(WORLD - HV_VW, p * RW - HV_OFS)); }
var RNAME = ['ВАННАЯ', 'СПАЛЬНЯ', 'ГОСТИНАЯ', 'КУХНЯ'];
/* мечта: накопить на PS5 и GTA 6 (покупки добавятся позже через owned) */
var DREAM = {title: 'PlayStation 5 + GTA 6', items: [{id: 'ps5', n: 'PlayStation 5', cost: 8000}, {id: 'gta6', n: 'GTA 6', cost: 2000}]};
function dreamCost(){ var s = 0; DREAM.items.forEach(function(i){ if(!(game.owned && game.owned[i.id])) s += i.cost; }); return s; }
function dreamPct(){ var c = dreamCost(); return c <= 0 ? 100 : Math.min(100, Math.floor(game.money / c * 100)); }
/* места работы и расписание: сюда добавится кофейня */
var WORKPLACES = {
  milk: {id: 'milk', n: 'MILK & PAWS', kind: 'bar', start: 10 * 60, end: 20 * 60}
  /* cafe: {id: 'cafe', n: 'Кофейня', kind: 'cafe', start: 16 * 60, end: 22 * 60} — вторая работа */
};
function scheduleFor(day){ return [WORKPLACES.milk]; }
var OUTFITS = [
  {n: 'Зелёная толстовка', c: '#3f7a4c', d: '#2c5a38', l: '#5a9a68'},
  {n: 'Синяя куртка', c: '#3a6aa0', d: '#284a78', l: '#5a8ac0'},
  {n: 'Красный свитер', c: '#b8403a', d: '#8c2c28', l: '#d86a5a'},
  {n: 'Жёлтый дождевик', c: '#d8b030', d: '#a88820', l: '#f0d060', p: 70},
  {n: 'Фиолетовая жилетка', c: '#7a4aa8', d: '#563478', l: '#9a6ac8', p: 90},
  {n: 'Чёрный смокинг', c: '#2a2a32', d: '#141418', l: '#4a4a58', p: 150}
];
function fmtClock(m){ m = ((Math.floor(m) % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm; }
function cl01(v){ return Math.max(0, Math.min(100, v)); }
function homeInit(){
  if(!game.needs) game.needs = {hunger: 20, thirst: 20, fatigue: 15, dirt: 10};
  if(game.clock == null) game.clock = 10 * 60;
  if(game.outfit == null) game.outfit = 0; if(!game.acc) game.acc = {};
  if(!game.lights) game.lights = {bath: 1, bed: 1, liv: 1, kit: 1, bedside: 0, desk: 0, floor: 0};
  if(game.needs.dirt == null) game.needs.dirt = 10;
  if(!game.food) game.food = {fish: 2, cheese: 2, yogurt: 2};
  if(!game.pantry) game.pantry = {};
  if(game.subUntil == null) game.subUntil = 0;
  if(!game.owned) game.owned = {};
  if(!game.decor) game.decor = {};
  if(game.homeReady == null) game.homeReady = true;
}
function needsAfterShift(){
  homeInit(); /* рабочая смена пересчитывается через tamSync() как время вне дома */
}
function needsMood(){
  homeInit(); var n = game.needs, worst = Math.max(n.hunger, n.thirst, n.fatigue, n.dirt || 0), stg = tamStage();
  if(stg >= 3) return .85; if(stg >= 2) return .9;
  if(worst >= 80) return .93; if(worst >= 65) return .97;
  if(worst <= 35) return 1.04; return 1;
}

/* ---- состояние дома ---- */
var HM = {x: 1000, face: 1, dir: 0, target: null, pend: null, camX: 0, roomPage: 2, walking: false, mode: 'stand', act: null, tv: 0, tvNoise: 0,
  hold: null, say: '', sayT: 0, sitAt: null, menu: false, menuKind: '', particles: [], fade: 0, fadeTo: 0, fadeCb: null,
  clockAcc: 0, saveT: 0, needKey: '', lblKey: '', near: null, btnL: false, btnR: false, keyL: false, keyR: false, wake: 0, bedLie: false, mirrorT: 0};

/* ---- интерактивные предметы (глобальные координаты по X) ---- */
function sayHm(txt, sec){ HM.say = txt; HM.sayT = sec || 3.2; }
function startAct(kind, dur, done, face){
  var done0 = done; done = function(){ if(done0) done0(); tamActDone(kind); };
  HM.act = {k: kind, t: 0, dur: dur, done: done}; HM.dir = 0; HM.target = null; HM.pend = null; if(face) HM.face = face;
}
function addMin(m){ game.clock += m; tamAdvance(m, 'home'); TAM().lastT = tamT(); topBar(); }
function tvNextLabel(){
  var L = ['Включить телевизор', 'Канал: НОВОСТИ ▶', 'Канал: ШОУ ▶', 'Канал: РЕКЛАМА ▶', 'Канал: ПОГОДА ▶', 'Канал: МЕТФЛИКС ▶', '🎮 Играть: GTA 6 (PS5)'];
  return HM.tv >= tvMax() ? 'Выключить телевизор' : L[HM.tv + 1];
}
var TVNAMES = ['', 'Новости', 'Развлекательное шоу', 'Реклама', 'Погода', 'Метфликс'];
var SUBP = 60;
function tvMax(){ return dreamCost() <= 0 ? 6 : 5; }
function subOn(){ return (game.subUntil || 0) >= game.day; }
var HOME_OBJS = [
  {id: 'sink', cx: 75, r: 52, hl: [30, 330, 92, 240], label: function(){ return 'Умыться'; }, act: function(){
    startAct('wash', 2.4, function(){ game.needs.fatigue = cl01(game.needs.fatigue - 3); game.needs.dirt = cl01((game.needs.dirt || 0) - 15); addMin(5); sayHm('Свежо! Усы как новые.'); }, 1); }},
  {id: 'mirror', cx: 182, r: 46, hl: [150, 100, 66, 230], label: function(){ return 'Посмотреть в зеркало'; }, act: function(){
    var L = ['Какой красавчик! Усы на месте.', 'Мордочка бодрая. Можно на работу!', 'Шерсть сегодня особенно пушистая.', 'Надо чаще улыбаться. Мур!'];
    HM.mirrorT = 2.6; sayHm(L[Math.floor(Math.random() * L.length)], 3); tone(880, .08, 'triangle', .04); tamCare('mirror', 3); }},
  {id: 'tub', cx: 345, r: 95, hl: [250, 330, 190, 135], label: function(){ return 'Принять ванну'; }, act: function(){
    startAct('bath', 5.2, function(){ game.needs.fatigue = cl01(game.needs.fatigue - 24); game.needs.dirt = 0; game.needs.thirst = cl01(game.needs.thirst + 6); addMin(40); sayHm('Чистый и довольный! Мур-р.'); }, 1); }},
  {id: 'wardrobe', cx: 527, r: 56, hl: [484, 298, 86, 262], label: function(){ return 'Открыть шкаф'; }, act: function(){
    openWardrobe(); }},
  {id: 'poster', cx: 618, r: 42, hl: [586, 126, 64, 128], label: function(){ var c0 = dreamCost(); return c0 <= 0 ? 'Постер с мечтой ✔' : (game.money >= c0 ? '🎮 Купить PS5 и GTA 6' : 'Постер с мечтой'); }, act: function(){
    var c = dreamCost(), p = dreamPct();
    if(c <= 0){ sayHm('Мечта сбылась: PS5 и GTA 6 теперь твои! Мур-р!', 4.5); return; }
    if(game.money >= c){ homeMenu('Купить PS5 + GTA 6 за ' + c + ' ◈?', [{t: '🎮 Купить за ' + c + ' ◈', cls: 'p', f: function(){ if(game.money < c) return; game.money -= c; DREAM.items.forEach(function(it){ game.owned[it.id] = 1; }); topBar(); save(); tone(880, .12, 'triangle'); setTimeout(function(){ tone(1180, .2, 'triangle'); }, 120); showEvent('МЕЧТА СБЫЛАСЬ! PS5 и GTA 6 куплены!'); sayHm('Ура! Теперь можно играть ночами напролёт!', 4.5); }}, {t: 'Ещё копим', f: null}]); return; }
    sayHm('Мечта: PS5 и GTA 6. Накоплено ' + Math.min(game.money, c) + ' из ' + c + ' ◈ (' + p + '%).', 4.5); }},
  {id: 'bed', cx: 762, r: 92, hl: [665, 410, 205, 150], label: function(){ return 'Лечь спать'; }, act: function(){
    homeMenu('Лечь спать до утра?', [{t: '😴 Спать', cls: 'p', f: doSleep}, {t: 'Ещё не хочу', f: null}]); }},
  {id: 'alarm', cx: 890, r: 38, hl: [866, 400, 50, 155], label: function(){ return 'Посмотреть будильник'; }, act: function(){
    sayHm('Сейчас ' + fmtClock(game.clock) + '. Будильник заведён на 07:00.', 3.5); tone(1200, .05, 'square', .03); }},
  {id: 'door', cx: 972, r: 46, hl: [940, 150, 72, 410], label: function(){ return !game.homeReady ? 'Входная дверь' : (jobFor(game.day) === 'off' ? 'Выйти из дома' : 'Выйти на работу'); }, act: function(){ doorMenu(); }},
  {id: 'window', cx: 1077, r: 58, hl: [1030, 110, 100, 190], label: function(){ return 'Выглянуть в окно'; }, act: function(){
    var h = (game.clock / 60) % 24, L;
    if(h >= 21 || h < 5) L = 'Ночной город мерцает огоньками.'; else if(h < 9) L = 'Утро! Город просыпается.'; else if(h < 18) L = 'Хороший день за окном.'; else L = 'Закат окрасил крыши в оранжевый.';
    sayHm(L, 3.2); }},
  {id: 'sofa', cx: 1122, r: 88, hl: [1030, 430, 190, 130], label: function(){ return HM.sitAt === 'sofa' ? 'Встать с дивана' : 'Сесть на диван'; }, act: function(){ toggleSit('sofa', 1122 * KX); }},
  {id: 'clock', cx: 1182, r: 30, hl: [1160, 118, 44, 44], label: function(){ return 'Посмотреть на часы'; }, act: function(){ sayHm('Время: ' + fmtClock(game.clock) + '. День ' + game.day + '.', 3); tone(1000, .05, 'square', .03); }},
  {id: 'coffee', cx: 1259, r: 40, hl: [1226, 480, 70, 80], label: function(){ return 'Полистать журнал'; }, act: function(){
    var L = ['«Мур-Таймс»: молоко снова в моде!', '«Рыбный вестник»: 10 способов жарить рыбку.', '«Кот и Ко»: как выбрать идеальный плед.'];
    game.needs.fatigue = cl01(game.needs.fatigue - 2); addMin(8); sayHm(L[Math.floor(Math.random() * L.length)], 3.4); }},
  {id: 'tv', cx: 1339, r: 52, hl: [1302, 440, 80, 125], label: function(){ return tvNextLabel(); }, act: function(){
    if(!HM.sitAt){ HM.x = Math.min(HM.x, 1282 * KX); HM.face = 1; }
    var nx = HM.tv >= tvMax() ? 0 : HM.tv + 1;
    if(nx === 5 && !subOn()){ homeMenu('МЕТФЛИКС: подписка на 7 дней — ' + SUBP + ' ◈', [{t: 'Оформить за ' + SUBP + ' ◈', cls: 'p', f: function(){ if(game.money >= SUBP){ game.money -= SUBP; game.subUntil = game.day + 7; HM.tv = 5; HM.tvNoise = .45; topBar(); save(); tone(960, .12, 'triangle'); sayHm('Подписка до дня ' + game.subUntil + '! Идёт «Паук-Кот» — садись на диван.', 4); }else sayHm('Не хватает ◈ на подписку.', 3); }}, {t: 'Не сейчас', f: function(){ if(tvMax() >= 6){ HM.tv = 6; HM.tvNoise = .45; openTvGame(); }else HM.tv = 0; }}]); return; }
    if(nx === 6){ HM.tv = 6; HM.tvNoise = .45; sayHm('Включаем PS5. GTA 6!', 2); openTvGame(); return; }
    HM.tv = nx; HM.tvNoise = .45; tone(HM.tv ? 520 : 200, .1, 'square', .04);
    if(HM.tv) sayHm(HM.tv === 5 ? ((game.movieT || 0) < 5 ? 'Метфликс: «Паук-Кот». Начинаем кино!' : 'Метфликс: «Паук-Кот». Фильм идёт дальше с того места, где ты остановился.') : 'На экране: ' + TVNAMES[HM.tv] + '.', HM.tv === 5 ? 3.5 : 2); }},
  {id: 'fridge', cx: 1435, r: 52, hl: [1400, 300, 82, 260], label: function(){ return 'Открыть холодильник'; }, act: function(){ openFridge(); }},
  {id: 'stove', cx: 1530, r: 56, hl: [1490, 340, 84, 220], label: function(){ return HM.hold && HM.hold.id === 'fish' && HM.hold.stage === 'raw' ? 'Приготовить рыбку' : 'Плита'; }, act: function(){
    var h = HM.hold;
    if(h && h.id === 'fish' && h.stage === 'raw'){
      startAct('cook', 4.2, function(){ h.stage = 'cooked'; h.ic = '🍽'; h.n = 'Жареная рыбка'; sayHm('Готово! Теперь за стол.'); }, 1);
    }else if(h && h.id === 'cheese'){ sayHm('Сыр лучше сделать бутербродом на столе для готовки.', 3.4); }
    else if(h && h.stage === 'cooked'){ sayHm('Уже готово! Неси на кухонный стол.', 3); }
    else sayHm('Нужны продукты. Загляни в холодильник.', 3); }},
  {id: 'prep', cx: 1615, r: 46, hl: [1584, 440, 74, 120], label: function(){ return HM.hold && HM.hold.id === 'cheese' && HM.hold.stage === 'raw' ? 'Сделать бутерброд' : 'Место для готовки'; }, act: function(){
    var h = HM.hold;
    if(h && h.id === 'cheese' && h.stage === 'raw'){
      startAct('prep', 2.8, function(){ h.stage = 'cooked'; h.ic = '🥪'; h.n = 'Бутерброд'; sayHm('Бутерброд готов! Можно за стол.'); }, 1);
    }else if(h && h.id === 'fish' && h.stage === 'raw'){ sayHm('Рыбку нужно пожарить на плите.', 3.2); }
    else if(h && h.stage === 'cooked'){ sayHm('Готово! Неси на кухонный стол.', 3); }
    else sayHm('Здесь удобно готовить. Возьми продукты из холодильника.', 3.4); }},
  {id: 'chair', cx: 1687, r: 28, hl: [1666, 470, 44, 90], label: function(){ return HM.sitAt === 'chair' ? 'Встать со стула' : 'Присесть на стул'; }, act: function(){ toggleSit('chair', CHAIR_CX); }},
  {id: 'ktable', cx: 1750, r: 52, hl: [1710, 480, 92, 82], label: function(){ return HM.hold && HM.hold.stage === 'cooked' ? 'Поесть: ' + HM.hold.n.toLowerCase() : 'Кухонный стол'; }, act: function(){
    var h = HM.hold;
    if(h && h.stage === 'cooked'){
      var hg = h.id === 'fish' ? 62 : 46; HM.x = CHAIR_CX; HM.face = 1; HM.sitAt = null;
      startAct('eat', 4.4, function(){ game.needs.hunger = cl01(game.needs.hunger - hg); game.needs.fatigue = cl01(game.needs.fatigue - 4); HM.hold = null; addMin(25); sayHm('Вкуснотища! Сытый котик — счастливый котик.'); }, 1);
    }else if(h){ sayHm('Сначала приготовь: ' + h.n.toLowerCase() + ' ещё сырая.', 3.2); }
    else sayHm('Стол пустой. В холодильнике найдётся что-нибудь вкусное.', 3.4); }}
];
HOME_OBJS.forEach(function(o){ o.cx *= KX; o.r *= KX; o.hl[0] *= KX; o.hl[2] *= KX; });
var CHAIR_CX = 1687 * KX;
function toggleSit(kind, cx){
  if(HM.sitAt === kind){ HM.sitAt = null; HM.mode = 'stand'; return; }
  HM.sitAt = kind; HM.x = cx; HM.mode = 'sit'; HM.dir = 0; HM.target = null; HM.face = 1;
  sayHm(kind === 'sofa' ? (HM.tv ? 'Уютно. Смотрим телевизор.' : 'Уютно... Можно включить телевизор.') : 'Посидим немного.', 2.8);
}

/* ---- меню (холодильник, шкаф, кровать, дверь) ---- */
function homeMenu(title, items){
  var m = $('hmenu'); HM.menu = true; HM.dir = 0;
  var html = '<div class="box"><div class="nm"><span>КОТИК</span></div><div class="tx">' + title + '</div>';
  for(var i = 0; i < items.length; i++) html += '<button class="bt ' + (items[i].cls || '') + '" data-i="' + i + '">' + items[i].t + '</button>';
  html += '</div>'; m.innerHTML = html; m.style.display = 'flex'; HM.menuAt = Date.now();
  var bs = m.querySelectorAll('button');
  for(var j = 0; j < bs.length; j++){ (function(b){ b.onclick = function(){
    if(Date.now() - (HM.menuAt || 0) < 420) return; /* тот же тап, что открыл меню, не должен нажать пункт */
    au(); sClick(); var it = items[parseInt(b.getAttribute('data-i'), 10)]; m.style.display = 'none'; HM.menu = false; HM.menuKind = ''; if(it && it.f) it.f(); }; })(bs[j]); }
}
var RECIPES = [
  {n: '🍲 Рыбный суп на молоке', need: {fish: 1}, hg: 75, th: 15, ft: 0},
  {n: '🧀 Сырная запеканка', need: {cheese: 2}, hg: 70, th: 0, ft: 0},
  {n: '🥪 Рыбный бутерброд с сыром', need: {fish: 1, cheese: 1}, hg: 85, th: 0, ft: 6},
  {n: '🥣 Молочная каша с йогуртом', need: {yogurt: 2}, hg: 50, th: 25, ft: 4}
];
var FNAME = {fish: 'рыба', cheese: 'сыр', yogurt: 'йогурт'};
function openRecipes(){
  var items = RECIPES.map(function(r){
    var miss = Object.keys(r.need).filter(function(k){ return (game.food[k] || 0) < r.need[k]; }), txt = Object.keys(r.need).map(function(k){ return FNAME[k] + '×' + r.need[k]; }).join(' + ');
    return {t: r.n + ' (' + txt + ')' + (miss.length ? ' — нет: ' + miss.map(function(k){ return FNAME[k]; }).join(', ') : ''), cls: miss.length ? '' : 'p', f: miss.length ? null : function(){
      Object.keys(r.need).forEach(function(k){ game.food[k] -= r.need[k]; });
      startAct('cook', 4.2, function(){ game.needs.hunger = cl01(game.needs.hunger - r.hg); game.needs.thirst = cl01(game.needs.thirst - r.th); game.needs.fatigue = cl01(game.needs.fatigue - r.ft); addMin(30); save(); sayHm('Рецепт удался! Пальчики оближешь.'); }, 1); }};
  });
  homeMenu('📖 КНИГА РЕЦЕПТОВ', items.concat([{t: 'Закрыть книгу', f: null}]));
}
function openFridge(){
  HM.menuKind = 'fridge'; tone(300, .1, 'triangle', .04); homeInit();
  var busy = !!HM.hold, F = game.food;
  function use(k, no){ if((F[k] || 0) <= 0){ sayHm('Пусто! ' + no + ' — в магазине еды.', 3.4); return false; } F[k]--; return true; }
  var items = [
    {t: '🥛 Выпить молока', f: function(){ startAct('drink', 2.6, function(){ game.needs.thirst = cl01(game.needs.thirst - 55); addMin(5); sayHm('Ммм, молочко! Лучшее на свете.'); }, 1); }},
    {t: '💧 Холодная вода', f: function(){ startAct('drink', 2.2, function(){ game.needs.thirst = cl01(game.needs.thirst - 35); addMin(3); sayHm('Освежает!'); }, 1); }},
    {t: '🥣 Йогурт (' + (F.yogurt || 0) + ')', f: function(){ if(!use('yogurt', 'Йогурта нет')) return; startAct('eat', 2.8, function(){ game.needs.hunger = cl01(game.needs.hunger - 20); game.needs.thirst = cl01(game.needs.thirst - 10); addMin(8); save(); sayHm('Лёгкий перекус. Неплохо!'); }, 1); }},
    {t: busy ? '🐟 Руки заняты' : '🐟 Взять рыбку (' + (F.fish || 0) + ')', f: busy ? null : function(){ if(!use('fish', 'Рыбки нет')) return; HM.hold = {id: 'fish', stage: 'raw', ic: '🐟', n: 'Сырая рыбка'}; sayHm('Рыбка! Отнеси её на плиту.'); }},
    {t: busy ? '🧀 Руки заняты' : '🧀 Взять сыр (' + (F.cheese || 0) + ')', f: busy ? null : function(){ if(!use('cheese', 'Сыра нет')) return; HM.hold = {id: 'cheese', stage: 'raw', ic: '🧀', n: 'Сыр'}; sayHm('Сыр! Сделаем бутерброд на столе для готовки.'); }}
  ];
  if(game.owned && game.owned.rbook) items.push({t: '📖 Книга рецептов', cls: 'p', f: openRecipes});
  items.push({t: '📦 Кладовая (' + pantryCount() + ' шт.)', f: function(){ openPantry(0); }});
  items.push({t: 'Закрыть холодильник', f: null});
  homeMenu('ХОЛОДИЛЬНИК', items);
}

/* ---- сон и новый день ---- */
function doSleep(){
  var bed = HOME_OBJS.filter(function(o){ return o.id === 'bed'; })[0];
  HM.x = bed.cx - 20; HM.roomPage = 1; HM.face = 1; HM.sitAt = null; HM.mode = 'stand';
  HM.bedLie = true;
  startAct('sleep', 4.6, function(){ wakeUp(); }, 1);
}
function wakeUp(){
  game.day++; game.shift = 0; game.clock = 7 * 60;
  var n = game.needs; tamSleepSync();
  game.homeReady = true; game.pendingHome = false; HM.bedLie = false; HM.mode = 'stand'; HM.hold = null;
  var bed = HOME_OBJS.filter(function(o){ return o.id === 'bed'; })[0]; HM.x = bed.cx - 110; HM.roomPage = 1; HM.face = -1;
  topBar(); save(); homeSyncUI();
  showEvent('Доброе утро! ' + weekdayName(game.day) + ', ' + extDateStr(game.day) + ' (день ' + game.day + '). Перекуси, посмотри новости и выходи на работу.' + licMorning() + jobMorning() + extMorning());
  save();
  HM.fade = 1; HM.fadeTo = 0; HM.fadeCb = null;
}

/* ===================== ТАМАГОЧИ: ПОЛНОЦЕННЫЙ УХОД ЗА КОТОМ =====================
   Потребности живут в game.needs как «насколько плохо» (0 = отлично, 100 = предел) — на них уже завязаны еда, душ, кровать, оплата смены.
   Игроку они показываются по шкале «100 = отлично». Здоровье, настроение, миски, стадия и флаг гибели — в game.cat (сохраняется вместе с игрой).
   Время считается централизованно: tamAdvance() для дома, tamSync() для дороги/магазина/смены/сна, tamDevJump() для перемотки из админ-панели. */
var TAM_STAGES = ['Нормальное', 'Усталость', 'Слабость', 'Истощение', 'Критическое', 'Потеря сознания'];
var TAM_SPD = [1, .88, .7, .5, .3, 0];
var TAM_FOODS = [
  {id: 'catfood', src: 'pantry', n: 'Корм для кота', ic: '🥫', amt: 60},
  {id: 'cattreat', src: 'pantry', n: 'Рыбные лакомства', ic: '🐟', amt: 30},
  {id: 'fish', src: 'food', n: 'Рыбка', ic: '🐠', amt: 50},
  {id: 'yogurt', src: 'food', n: 'Йогурт', ic: '🥣', amt: 25},
  {id: 'cheese', src: 'food', n: 'Сыр', ic: '🧀', amt: 30}
];
var TAMRT = {inBar: false, sleeping: false, faintReq: false, faintT: 0, over: false, fromOver: false, panel: false, bT: 10, yawn: 0, lastStage: 0, warnT: 25, vig: false};
function tamDef(){ return {hp: 100, mood: 75, bowlF: 0, bowlW: 0, lastT: null, lastCare: null, warned: false, faints: 0, faintCd: 0, grace: 0, dead: false, deadDay: 0, deadWhy: '', rate: 1}; }
function TAM(){ if(!game.cat) game.cat = tamDef(); return game.cat; }
function tamClean(o){
  var d = tamDef();
  if(o && typeof o === 'object'){
    for(var k in d){ if(k === 'lastT' || k === 'lastCare'){ if(typeof o[k] === 'number' && isFinite(o[k])) d[k] = o[k]; } else if(o[k] != null && typeof o[k] === typeof d[k]) d[k] = o[k]; }
  }
  d.hp = cl01(d.hp); d.mood = cl01(d.mood); d.bowlF = cl01(d.bowlF); d.bowlW = cl01(d.bowlW); d.rate = Math.max(0, Math.min(5, d.rate));
  if(d.dead) d.hp = 0;
  return d;
}
function tamT(){ return (Math.max(1, game.day || 1) - 1) * 1440 + (game.clock == null ? 600 : game.clock); }
function tamVals(){
  homeInit(); var n = game.needs, c = TAM();
  return {food: cl01(100 - n.hunger), water: cl01(100 - n.thirst), energy: cl01(100 - n.fatigue), clean: cl01(100 - (n.dirt || 0)), mood: cl01(c.mood), hp: cl01(c.hp)};
}
function tamStage(){
  var c = TAM(); if(c.dead || TAMRT.faintT > 0) return 5;
  var v = tamVals(), mn = Math.min(v.food, v.water, v.energy);
  if(c.hp < 20) return 4; if(c.hp < 45) return 3; if(c.hp < 70) return 2; if(mn < 25) return 1; return 0;
}
function tamBand(v){ v = Math.round(v); return v >= 100 ? 'отличное' : (v >= 70 ? 'хорошее' : (v >= 40 ? 'среднее' : (v >= 20 ? 'плохое' : (v >= 1 ? 'критическое' : 'опасное')))); }
function tamCol(v){ v = Math.round(v); return v >= 70 ? '#6ca05e' : (v >= 40 ? '#e0c050' : (v >= 20 ? '#e0803c' : '#d85a48')); }
function tamSpd(){ var m = TAM().mood; return Math.max(.2, TAM_SPD[tamStage()] * (m < 30 ? .88 : (m > 80 ? 1.06 : 1))); }
function tamRate(){ return Math.max(0, TAM().rate == null ? 1 : TAM().rate); }
function tamCare(kind, bump){ var c = TAM(); c.lastCare = tamT(); c.mood = cl01(c.mood + (bump || 0)); }
function tamActDone(kind){ var B = {eat: 7, bowl: 6, drink: 4, wash: 4, bath: 12, cook: 2, prep: 1}; tamCare(kind, B[kind] || 0); }

/* ---- главное: течение времени ---- */
function tamAdvance(mins, mode, safe){
  var c = TAM(), n; if(c.dead || !(mins > 0)) return;
  homeInit(); n = game.needs;
  var R = tamRate(), left = mins, big = mins > 40, frozen = false, hp0 = c.hp, o = {h: n.hunger, t: n.thirst, f: n.fatigue, d: n.dirt || 0}, now = tamT();
  var mul = mode === 'sleep' ? .45 : (mode === 'work' ? 1.15 : (mode === 'rest' ? .6 : 1));
  while(left > 1e-6){
    var m = big ? Math.min(left, 10) : left; left -= m;
    var hr = ((((now - left) % 1440) + 1440) % 1440) / 60;
    n.hunger = cl01(n.hunger + .05 * R * mul * m);
    n.thirst = cl01(n.thirst + .065 * R * mul * m);
    n.dirt = cl01((n.dirt || 0) + .03 * R * m * (mode === 'sleep' ? .3 : (mode === 'work' ? 1.15 : 1)));
    if(mode === 'sleep') n.fatigue = cl01(n.fatigue - .21 * m);
    else if(mode === 'awake') n.fatigue = cl01(n.fatigue + .045 * R * m * ((hr >= 22 || hr < 5) ? 1.6 : 1));
    var fd = 100 - n.hunger, wt = 100 - n.thirst, en = 100 - n.fatigue, cl = 100 - (n.dirt || 0);
    if(!frozen){
      var dh = 0;
      if(wt <= 0) dh -= .10; else if(wt < 10) dh -= .035; else if(wt < 20) dh -= .012;
      if(fd <= 0) dh -= .055; else if(fd < 10) dh -= .02; else if(fd < 20) dh -= .006;
      if(en <= 0) dh -= .04; else if(en < 10) dh -= .012;
      if(cl <= 0) dh -= .006;
      if(dh < 0){ dh *= R; if(c.grace > 0) dh *= .4; }
      else if(c.hp < 100 && fd >= 40 && wt >= 40 && en >= 20) dh = (mode === 'sleep' ? .075 : .035);
      if(c.grace > 0) c.grace = Math.max(0, c.grace - m);
      if(c.faintCd > 0) c.faintCd = Math.max(0, c.faintCd - m);
      c.hp = Math.min(100, c.hp + dh * m);
      if(safe){ var fl = Math.min(hp0, 40); if(c.hp < fl) c.hp = fl; }
      else if(c.hp <= 0){
        if(c.warned){ tamDie(); return; }
        c.hp = 4; c.warned = true; c.faints++; c.faintCd = 240; TAMRT.faintReq = true; frozen = true;
      }else if(c.hp <= 8 && c.faintCd <= 0){ c.warned = true; c.faints++; c.faintCd = 240; TAMRT.faintReq = true; frozen = true; }
      if(c.hp >= 60) c.warned = false;
    }
    var idle = c.lastCare == null ? 0 : (now - left) - c.lastCare, pen = Math.max(0, Math.min(18, (idle - 480) / 40));
    var tg = .26 * fd + .26 * wt + .18 * en + .12 * cl + .18 * c.hp - pen;
    c.mood = cl01(c.mood + (tg - c.mood) * Math.min(1, m * .02));
  }
  if(safe){ n.hunger = Math.min(n.hunger, Math.max(80, o.h)); n.thirst = Math.min(n.thirst, Math.max(80, o.t)); n.fatigue = Math.min(n.fatigue, Math.max(80, o.f)); n.dirt = Math.min(n.dirt || 0, Math.max(80, o.d)); }
}
function tamDie(){
  var c = TAM(), v = tamVals(); c.dead = true; c.hp = 0; c.deadDay = game.day;
  c.deadWhy = v.water <= 0 ? 'обезвоживания' : (v.food <= 0 ? 'голода' : 'полного истощения');
  TAMRT.faintReq = false; TAMRT.faintT = 0; save();
}
/* время, которое прошло вне дома (дорога, магазин, смена, сон) — по разнице игрового времени */
function tamSync(force){
  var c = TAM(), T = tamT();
  if(c.dead) return;
  if((!game.tutDone && !force) || c.lastT == null){ c.lastT = T; return; }
  var d = T - c.lastT; c.lastT = T;
  if(d <= 0) return;
  var safe = d > 1500; if(d > 2880) d = 2880;
  var mode = TAMRT.sleeping ? 'sleep' : (TAMRT.inBar ? 'work' : 'awake');
  TAMRT.inBar = false;
  tamAdvance(d, mode, safe);
}
function tamSleepSync(){
  var c = TAM(), v0 = tamVals(), bad = v0.food < 20 || v0.water < 20;
  TAMRT.sleeping = true; tamSync(true); TAMRT.sleeping = false;
  if(c.dead) return;
  var n = game.needs;
  if(bad){ n.fatigue = Math.max(n.fatigue, 35); c.mood = cl01(c.mood - 6); }
  else tamCare('sleep', 8);
}
/* перемотка дней из админ-панели: время пересчитывается, но без голодной смерти от «технической» перемотки */
function tamDevJump(oldDay, newDay){
  var c = TAM(); homeInit();
  if(!c.dead && newDay > oldDay){ var days = Math.min(30, newDay - oldDay); tamAdvance(days * 480, 'sleep', true); tamAdvance(days * 600, 'awake', true); }
  game.needs.fatigue = 0; c.lastT = tamT(); c.lastCare = tamT(); TAMRT.faintReq = false; TAMRT.faintT = 0; TAMRT.inBar = false;
  var f = $('tamfaint'); if(f) f.style.display = 'none';
}

/* ---- каждый кадр: паузы, обморок, смерть, предупреждения ---- */
function tamGate(dt){
  var c = TAM();
  if(game.phase === 'title') return false;
  if(c.dead){ if(!TAMRT.over && !TAMRT.fromOver) tamShowOver(); return true; }
  if(TAMRT.panel){ game.time += dt; return true; }
  if(TAMRT.faintReq && TAMRT.faintT <= 0) tamFaintStart();
  if(TAMRT.faintT > 0){ TAMRT.faintT -= dt; game.time += dt; if(TAMRT.faintT <= 0) tamWake(); return true; }
  if(game.phase === 'play' || game.phase === 'cafe') TAMRT.inBar = true;
  tamWarn(dt);
  return false;
}
function tamHint(v){
  if(v.water < 25) return '💧 Кот хочет пить: налей воды в миску на кухне.';
  if(v.food < 25) return '🍗 Кот проголодался: насыпь корм в миску на кухне.';
  if(v.energy < 22) return '😴 Кот устал: пора лечь спать.';
  if(v.clean < 22) return '🛁 Кот выглядит неопрятно: прими ванну.';
  return '';
}
function tamWarn(dt){
  if(!game.tutDone) return;
  var st = tamStage(), v = tamVals();
  if(st > TAMRT.lastStage && st >= 1 && st <= 4){
    showEvent(['', 'Кот чувствует себя неважно. Загляни в 🐾 «Состояние кота».', '⚠ СЛАБОСТЬ: коту нужен уход!', '⚠ ИСТОЩЕНИЕ! Срочно накорми и напои кота.', '🆘 КРИТИЧЕСКОЕ СОСТОЯНИЕ! Кот вот-вот потеряет сознание.'][st]);
    tone(300, .25, 'sawtooth', .05); vib([60, 40, 60]); TAMRT.warnT = 40;
  }
  TAMRT.lastStage = st;
  var vg = st >= 3; if(vg !== TAMRT.vig){ TAMRT.vig = vg; $('tamvig').style.display = vg ? 'block' : 'none'; }
  TAMRT.warnT -= dt;
  if(TAMRT.warnT <= 0){ TAMRT.warnT = 50; var h = tamHint(v); if(h && st < 3) showEvent(h); }
}
function tamFaintStart(){
  TAMRT.faintReq = false; TAMRT.faintT = 5.5; TAMRT.panel = false; $('tampanel').style.display = 'none';
  HM.act = null; HM.menu = false; HM.dir = 0; HM.sitAt = null; var hm = $('hmenu'); if(hm) hm.style.display = 'none';
  $('tamfaint').style.display = 'flex'; tone(160, .5, 'sine', .08); vib([200, 80, 200]);
  if(game.phase === 'home') HM.say = '';
}
function tamHasFood(){
  var c = TAM(), F = game.food || {}, P = game.pantry || {};
  if(c.bowlF > 0) return true;
  for(var i = 0; i < TAM_FOODS.length; i++){ var f = TAM_FOODS[i]; if(((f.src === 'food' ? F : P)[f.id] || 0) > 0) return true; }
  return false;
}
function tamWake(){
  var c = TAM(); TAMRT.faintT = 0; $('tamfaint').style.display = 'none';
  c.hp = Math.max(c.hp, 14); c.grace = 90; c.mood = Math.min(c.mood, 30); c.lastCare = tamT();
  var msg = 'Кот очнулся, но очень слаб. Срочно накорми и напои его!';
  if(!tamHasFood() && game.money < 15){ c.bowlF = Math.max(c.bowlF, 40); msg = 'Кот очнулся. Соседка заглянула и оставила корм в миске. Срочно накорми и напои кота!'; }
  c.bowlW = Math.max(c.bowlW, 0);
  showEvent(msg); if(game.phase === 'home') sayHm('Ох… голова кружится…', 3.5);
  tamSyncLast(); save();
}
function tamSyncLast(){ TAM().lastT = tamT(); }

/* ---- миски ---- */
var TAM_BOWL_Y = 549;
function tamBowl(cx, y, kind, lv){
  var f = lv / 100, body = kind === 'w' ? '#4f9ec4' : '#d8734a', t = game.time;
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(cx, y + 5, 16, 3.8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(cx - 15, y - 8); ctx.lineTo(cx + 15, y - 8); ctx.lineTo(cx + 10.5, y + 4); ctx.lineTo(cx - 10.5, y + 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(cx - 13.5, y - 7); ctx.lineTo(cx + 13.5, y - 7); ctx.lineTo(cx + 9.4, y + 2.8); ctx.lineTo(cx - 9.4, y + 2.8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(cx - 11, y - 5.5, 2.4, 6);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(cx, y - 1, 1.6, 0, 7); ctx.arc(cx - 3.2, y - 3.4, 1, 0, 7); ctx.arc(cx + 3.2, y - 3.4, 1, 0, 7); ctx.fill();
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(cx, y - 8, 15.5, 4.4, 0, 0, 7); ctx.fill();
  if(kind === 'w'){
    ctx.fillStyle = f > 0 ? '#9fdcf4' : '#2a2018'; ctx.beginPath(); ctx.ellipse(cx, y - 8 + (1 - f) * 1.6, 13.4, 3.4, 0, 0, 7); ctx.fill();
    if(f > 0){ ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fillRect(cx - 7 + Math.sin(t * 2) * 2, y - 9.5, 5, 1); }
  }else{
    ctx.fillStyle = '#2a2018'; ctx.beginPath(); ctx.ellipse(cx, y - 8, 13.4, 3.4, 0, 0, 7); ctx.fill();
    if(f > 0){
      ctx.fillStyle = '#8a5a32'; ctx.beginPath(); ctx.ellipse(cx, y - 8.6 - f * 1.2, 12.6, 3, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#c88a4a'; for(var i = 0, nn = 3 + Math.round(f * 7); i < nn; i++){ ctx.beginPath(); ctx.arc(cx - 9 + (i * 5.3) % 18, y - 9.5 - f * 1.2 + ((i * 7) % 3) * .9 - 1, 1.5, 0, 7); ctx.fill(); }
    }
  }
}
function tamDrawBowls(){
  var c = TAM(), A = HM.act, fw = c.bowlW, ff = c.bowlF;
  if(A && A.k === 'bowl' && A.bk){ var pr = Math.min(1, A.t / A.dur); if(A.bk === 'f') ff = Math.max(0, c.bowlF - A.amt * pr); else fw = Math.max(0, c.bowlW - A.amt * pr); }
  tamBowl(1160, TAM_BOWL_Y, 'w', fw); tamBowl(1190, TAM_BOWL_Y, 'f', ff);
}
function tamFillWater(){
  startAct('wash', 1.7, function(){ TAM().bowlW = 100; save(); sayHm('Свежая вода налита в миску!', 3); tone(700, .08, 'sine', .05); }, 1);
}
function tamDrinkBowl(){
  var c = TAM();
  if(c.bowlW <= 0){ sayHm('Миска пуста! Налей свежей воды.', 3.2); return; }
  if(game.needs.thirst < 8){ sayHm('Пить не хочется: уже напился.', 2.8); return; }
  startAct('bowl', 2.8, function(){ var a = Math.min(c.bowlW, 45); c.bowlW -= a; game.needs.thirst = cl01(game.needs.thirst - a * 1.1); addMin(5); save(); sayHm('Лак-лак… Свежая водичка!', 3); sGulp(); }, 1);
  if(HM.act){ HM.act.bk = 'w'; HM.act.amt = Math.min(c.bowlW, 45); }
}
function tamEatBowl(){
  var c = TAM();
  if(c.bowlF <= 0){ sayHm('Миска пуста! Насыпь корм.', 3.2); return; }
  if(game.needs.hunger < 8){ sayHm('Не голоден: поесть можно позже.', 2.8); return; }
  startAct('bowl', 3.4, function(){ var a = Math.min(c.bowlF, 50); c.bowlF -= a; game.needs.hunger = cl01(game.needs.hunger - a); addMin(12); save(); sayHm('Ням-ням! Вкусный обед.', 3); }, 1);
  if(HM.act){ HM.act.bk = 'f'; HM.act.amt = Math.min(c.bowlF, 50); }
}
function tamFeedBowl(f){
  var c = TAM(), S = f.src === 'food' ? game.food : game.pantry;
  if((S[f.id] || 0) <= 0) return;
  if(c.bowlF + f.amt > 100){ sayHm('В миске уже слишком много еды. Сначала поешь.', 3.2); return; }
  S[f.id]--; if(S[f.id] <= 0 && f.src === 'pantry') delete S[f.id];
  startAct('wash', 1.5, function(){ c.bowlF = cl01(c.bowlF + f.amt); save(); sayHm(f.n + ' — в миске!', 3); tone(520, .06, 'triangle', .05); }, 1);
}
function tamWaterMenu(){
  var c = TAM(), it = [];
  if(c.bowlW > 0) it.push({t: '💧 Попить из миски (' + Math.round(c.bowlW) + '%)', cls: 'p', f: tamDrinkBowl});
  it.push({t: '🚰 Налить свежей воды (100%)', cls: c.bowlW > 0 ? '' : 'p', f: tamFillWater});
  it.push({t: 'Закрыть', f: null});
  homeMenu('🥣 МИСКА С ВОДОЙ: ' + Math.round(c.bowlW) + '%', it);
}
function tamFoodMenu(){
  var c = TAM(), it = [];
  if(c.bowlF > 0) it.push({t: '🍽 Поесть из миски (' + Math.round(c.bowlF) + '%)', cls: 'p', f: tamEatBowl});
  var any = false;
  TAM_FOODS.forEach(function(f){ var q = ((f.src === 'food' ? game.food : game.pantry)[f.id] || 0); if(q > 0){ any = true; it.push({t: f.ic + ' Положить: ' + f.n + ' ×' + q + ' (+' + f.amt + '%)', f: function(){ tamFeedBowl(f); }}); } });
  it.push({t: 'Закрыть', f: null});
  homeMenu('🍗 МИСКА С ЕДОЙ: ' + Math.round(c.bowlF) + '%' + (any ? '' : (c.bowlF > 0 ? '' : '. Нет подходящей еды: купи корм для кота, рыбку, сыр или йогурт в супермаркете.')), it);
}
(function(){
  HOME_OBJS.push(
    {id: 'bowlW', cx: 1160, r: 13, hl: [1143, 531, 34, 26], label: function(){ return TAM().bowlW > 0 ? 'Миска с водой' : 'Налить воды в миску'; }, act: function(){ tamWaterMenu(); }},
    {id: 'bowlF', cx: 1190, r: 13, hl: [1173, 531, 34, 26], label: function(){ return TAM().bowlF > 0 ? 'Миска с едой' : 'Насыпать корм в миску'; }, act: function(){ tamFoodMenu(); }}
  );
})();
function busWatch(){
  if(jobFor(game.day) === 'off') return;
  if(!game.homeReady || game.clock < 400 || game.clock > 560) return;
  var k = game.day * 10, c = game.clock, car = hasCar(), dep = car ? CAR_DEP : BUS_DEP;
  if(c >= dep - 20 && c < dep && BUSRT.k < k + 1){ BUSRT.k = k + 1; showEvent(car ? '🚗 Пора выезжать! Нужно выехать до 08:20.' : '🚌 Автобус в 08:05! Пора собираться на работу.'); tone(660, .12, 'triangle', .05); }
  else if(c >= dep && BUSRT.k < k + 2){ BUSRT.k = k + 2; showEvent(car ? '🚗 Ты уже опаздываешь на работу… −10% заработка.' : '🚌 Автобус уехал… Придётся бежать пешком: усталость и −10% заработка.'); tone(260, .3, 'sawtooth', .05); }
}
function tamObj(id){ for(var i = 0; i < HOME_OBJS.length; i++) if(HOME_OBJS[i].id === id) return HOME_OBJS[i]; return null; }

/* ---- живое поведение кота дома ---- */
function tamMeow(){ tone(560, .12, 'triangle', .05); setTimeout(function(){ tone(420, .2, 'triangle', .05); }, 120); }
function tamBehave(dt){
  if(TAMRT.yawn > 0) TAMRT.yawn -= dt;
  TAMRT.bT -= dt; if(TAMRT.bT > 0) return;
  TAMRT.bT = 9 + Math.random() * 8;
  if(HM.act || HM.menu || HM.fadeCb || HM.sitAt || HM.fade > .1) return;
  var v = tamVals(), c = TAM(), hx = HM.hx == null ? HM.x : HM.hx, kind = '', inKit = HM.roomPage === 3, b;
  if(v.water < 32) kind = 'thirst'; else if(v.food < 32) kind = 'hunger'; else if(v.energy < 28) kind = 'tired'; else if(v.mood < 35) kind = 'sad'; else if(v.mood > 82 && v.hp >= 70) kind = 'happy';
  if(!kind) return;
  if(kind === 'thirst'){
    hpart(hx, FY - 74, 0, -14, 2.4, '#9fdcf4', 18, '💧'); tamMeow();
    if(inKit){ b = tamObj('bowlW'); HM.x = b.cx; sayHm(c.bowlW > 0 ? 'Пить хочется… вот и водичка!' : 'Пить хочется, а миска пуста…', 3.6); } else sayHm('Пить хочется… Миска с водой — на кухне.', 3.6);
  }else if(kind === 'hunger'){
    hpart(hx, FY - 74, 0, -14, 2.4, '#ffd890', 18, '🍗'); tamMeow();
    if(inKit){ b = tamObj('bowlF'); HM.x = b.cx; sayHm(c.bowlF > 0 ? 'Урчит живот… еда в миске!' : 'Живот урчит, а миска пуста…', 3.6); } else sayHm('Живот урчит… Миска с едой — на кухне.', 3.6);
  }else if(kind === 'tired'){
    TAMRT.yawn = 1.7; hpart(hx + 14, FY - 80, 6, -12, 2.2, '#cfd8ff', 16, '💤'); sayHm('Ааа-ф… зевает. Пора бы поспать.', 3.2);
  }else if(kind === 'sad'){
    hpart(hx, FY - 78, 0, -9, 2.4, '#a8b4c8', 17, '☁'); sayHm('Скучно… Хочется заботы и внимания.', 3.2);
  }else{
    for(var i = 0; i < 3; i++) hpart(hx - 14 + i * 14, FY - 76 - i * 5, (i - 1) * 4, -16, 2, '#ff8aa8', 15, '💖'); sayHm('Мур-р-р! Отличное настроение!', 2.8); tone(880, .08, 'triangle', .04);
  }
}
/* визуальные эффекты на самом коте (вызывается из drawHero) */
function tamFx(hx, hy, by, t, st, o){
  if(o.clean) return;
  var dirt = game.needs ? (game.needs.dirt || 0) : 0;
  if(dirt >= 45){ ctx.strokeStyle = 'rgba(40,26,14,.55)'; ctx.lineWidth = 1.2; for(var i = -2; i <= 2; i++){ ctx.beginPath(); ctx.moveTo(hx + i * 6, hy - 14); ctx.lineTo(hx + i * 7 + (i % 2 ? 2 : -2), hy - 20 - (i & 1) * 2); ctx.stroke(); } }
  if(st >= 3){ ctx.fillStyle = 'rgba(90,110,60,.26)'; ctx.beginPath(); ctx.ellipse(hx, hy + 2, 19, 14, 0, 0, 7); ctx.fill(); }
  if(st >= 2 && st <= 4){ var sy = (t * 14) % 12; ctx.fillStyle = 'rgba(150,210,245,.9)'; ctx.beginPath(); ctx.moveTo(hx + 19, hy - 12 + sy * .5); ctx.quadraticCurveTo(hx + 22.5, hy - 7 + sy * .5, hx + 19, hy - 4.5 + sy * .5); ctx.quadraticCurveTo(hx + 15.5, hy - 7 + sy * .5, hx + 19, hy - 12 + sy * .5); ctx.fill(); }
  if(st === 0 && TAM().mood > 85){ var a = .55 + .45 * Math.sin(t * 5); ctx.fillStyle = 'rgba(255,230,120,' + a + ')'; ctx.fillRect(hx + 17, hy - 18, 2, 6); ctx.fillRect(hx + 15, hy - 16, 6, 2); }
}
function tamEyes(t, st, o){ return !o.clean && (TAMRT.yawn > 0 || (st >= 1 && (t % 6) < .5) || (st >= 3 && (t % 2.4) < 1)); }

/* ---- интерфейс: окно «СОСТОЯНИЕ КОТА», обморок, GAME OVER ---- */
function tamTips(v){
  var t = [];
  if(v.water < 40) t.push('💧 Налей воды в миску на кухне и дай коту попить.');
  if(v.food < 40) t.push('🍗 Положи в миску корм, рыбку, сыр или йогурт — и дай коту поесть.');
  if(v.energy < 35) t.push('😴 Пора спать: ляг на кровать в спальне.');
  if(v.clean < 35) t.push('🛁 Шерсть неопрятная: прими ванну или умойся.');
  if(v.mood < 40) t.push('😺 Настроение плохое: покорми, умой, посмотри телевизор на диване.');
  if(!t.length) t.push('Всё в порядке. Заглядывай к коту несколько раз в день.');
  return t;
}
function tamPanelHtml(){
  var v = tamVals(), c = TAM(), st = tamStage();
  var rows = [['🍗', 'Голод', v.food], ['💧', 'Жажда', v.water], ['😴', 'Энергия', v.energy], ['🧼', 'Гигиена', v.clean], ['😺', 'Настроение', v.mood], ['❤', 'Здоровье', v.hp]];
  var h = '<div class="tpb"><div class="tpt">СОСТОЯНИЕ КОТА</div><div class="tps s' + st + '">' + TAM_STAGES[st] + '</div>';
  rows.forEach(function(r){ var x = Math.round(r[2]); h += '<div class="tpr"><span class="tpi">' + r[0] + '</span><div class="tpm"><div class="tpl"><b>' + r[1] + '</b><em>' + x + ' / 100 · ' + tamBand(x) + '</em></div><div class="tpbar"><i style="width:' + x + '%;background:' + tamCol(x) + '"></i></div></div></div>'; });
  h += '<div class="tpx"><div>🥣 Миска с едой: <b>' + Math.round(c.bowlF) + '%</b> &nbsp;·&nbsp; 💧 Миска с водой: <b>' + Math.round(c.bowlW) + '%</b></div>' + tamTips(v).map(function(s){ return '<div>' + s + '</div>'; }).join('') + '</div>';
  h += '<div class="tpx" style="opacity:.8"><div>100 — отлично, 0 — опасно. Если долго не ухаживать, кот слабеет, теряет сознание и может погибнуть.' + (tamRate() !== 1 ? ' Скорость потребностей: ' + (tamRate() === 0 ? 'пауза' : '×' + tamRate()) + '.' : '') + '</div></div>';
  return h + '<button class="bt p" id="tampx">ЗАКРЫТЬ</button></div>';
}
function tamOpenPanel(){
  if(game.phase === 'title' || TAM().dead || TAMRT.faintT > 0) return;
  TAMRT.panel = true; var el = $('tampanel'); el.innerHTML = tamPanelHtml(); el.style.display = 'flex';
  $('tampx').onclick = function(){ au(); sClick(); tamClosePanel(); };
}
function tamClosePanel(){ TAMRT.panel = false; $('tampanel').style.display = 'none'; if(game.phase === 'home') HM.needKey = ''; topBar(); }
function tamShowOver(){
  var c = TAM(), el = $('tamover'); TAMRT.over = true; TAMRT.fromOver = false; TAMRT.panel = false; TAMRT.faintT = 0; TAMRT.faintReq = false;
  $('tampanel').style.display = 'none'; $('tamfaint').style.display = 'none'; $('tamvig').style.display = 'none'; TAMRT.vig = false;
  var hm = $('hmenu'); if(hm) hm.style.display = 'none';
  el.innerHTML = '<div class="toi">💀</div><div class="tog">GAME OVER</div><div class="tos">Кот погиб из-за отсутствия ухода</div><div class="tod">Причина: смерть от ' + (c.deadWhy || 'истощения') + '.<br>Прожито дней: ' + (c.deadDay || game.day) + ' · накоплено ◈ ' + game.money + '</div><button class="bt p" id="tamnew">НАЧАТЬ НОВУЮ ИГРУ</button>';
  el.style.display = 'flex'; save();
  $('tamnew').onclick = function(){ au(); sClick(); el.style.display = 'none'; TAMRT.over = false; TAMRT.fromOver = true; openCreator('new'); };
}
function tamArchiveSave(){
  try{
    var r = localStorage.getItem(KEY) || localStorage.getItem(OLDKEY); if(!r) return;
    localStorage.setItem('milkpaws_archive_' + Date.now(), r);
    var ks = []; for(var i = 0; i < localStorage.length; i++){ var k = localStorage.key(i); if(k && k.indexOf('milkpaws_archive_') === 0) ks.push(k); }
    ks.sort(); while(ks.length > 5){ localStorage.removeItem(ks.shift()); }
  }catch(e){}
}
function tamSaveDead(){ try{ var r = localStorage.getItem(KEY) || localStorage.getItem(OLDKEY); if(!r) return false; var d = JSON.parse(r); return !!(d && d.cat && d.cat.dead); }catch(e){ return false; } }
function tamReset(){
  game.late = false; TAMRT.faintReq = false; TAMRT.faintT = 0; TAMRT.over = false; TAMRT.fromOver = false; TAMRT.panel = false; TAMRT.inBar = false; TAMRT.sleeping = false; TAMRT.lastStage = 0; TAMRT.yawn = 0; TAMRT.vig = false; TAMRT.warnT = 25;
  ['tampanel', 'tamover', 'tamfaint', 'tamvig'].forEach(function(id){ var e = $(id); if(e) e.style.display = 'none'; });
  try{ smClose(); }catch(e){} try{ smHide(); mlHide(); }catch(e){}
  STO = null; DRV = null; DRVHOLD = false;
  var hu = $('homeui'); if(hu) hu.style.display = 'none'; var hm = $('hmenu'); if(hm) hm.style.display = 'none'; var cm = $('carmenu'); if(cm) cm.style.display = 'none';
  HM.act = null; HM.menu = false; HM.sitAt = null; HM.bedLie = false; HM.fadeCb = null; HM.fade = 0; HM.fadeTo = 0;
  ['sum', 'shop', 'book', 'opts'].forEach(function(id){ var e = $(id); if(e) e.classList.add('hid'); });
}
function tamDevHtml(){
  return '<div style="margin:.6em 0 .3em;padding-top:.5em;border-top:1px dashed #8a7860"><div style="color:#e0b060;margin-bottom:.4em">🐾 ПОТРЕБНОСТИ КОТА</div><div id="dvcr" style="margin-bottom:.4em"></div><div>' +
    [[0, 'пауза'], [.5, '×0.5'], [1, '×1'], [2, '×2'], [3, '×3']].map(function(r){ return '<button class="bt" data-tr="' + r[0] + '" style="width:auto;display:inline-block;margin:.15em">' + r[1] + '</button>'; }).join('') +
    '</div><button class="bt" id="dvcfix" style="margin:.3em auto;display:block">ВОССТАНОВИТЬ ПОКАЗАТЕЛИ</button></div>';
}
function tamDevMount(){
  var lab = $('dvcr'); if(!lab) return;
  function show(){ var r = tamRate(); lab.textContent = 'Скорость снижения: ' + (r === 0 ? 'пауза' : '×' + r); }
  show();
  var bs = document.querySelectorAll('[data-tr]');
  for(var i = 0; i < bs.length; i++){ (function(b){ b.onclick = function(){ au(); sClick(); TAM().rate = parseFloat(b.getAttribute('data-tr')); show(); save(); }; })(bs[i]); }
  $('dvcfix').onclick = function(){ au(); sClick(); homeInit(); var c = TAM(); game.needs.hunger = 5; game.needs.thirst = 5; game.needs.fatigue = 5; game.needs.dirt = 5; c.hp = 100; c.mood = 90; c.warned = false; c.grace = 0; save(); showEvent('Показатели кота восстановлены'); };
}
(function(){
  var u = $('ui'), d;
  d = document.createElement('div'); d.id = 'tamvig'; u.appendChild(d);
  d = document.createElement('div'); d.id = 'tampanel'; u.appendChild(d);
  d = document.createElement('div'); d.id = 'tamfaint'; d.innerHTML = '<div class="tfb"><div class="tfi">💫</div><div class="tft">КОТ ПОТЕРЯЛ СОЗНАНИЕ</div><div class="tfs">Он совсем ослаб. Нужна помощь…</div></div>'; u.appendChild(d);
  d = document.createElement('div'); d.id = 'tamover'; u.appendChild(d);
  u.addEventListener('click', function(e){ if(e.target && e.target.closest && e.target.closest('#hneeds')){ au(); sClick(); tamOpenPanel(); } });
})();

/* ---- вход и выход ---- */
function enterHome(fresh){
  homeInit(); game.phase = 'home'; game.pendingHome = false;
  sumEl.classList.add('hid'); shopEl.classList.add('hid'); shopEl.classList.remove('loc'); titleEl.classList.add('hid'); $('carmenu').style.display = 'none';
  HM.x = 1010 * KX; HM.hx = null; HM.face = 1; HM.dir = 0; HM.target = null; HM.pend = null; HM.roomPage = 2; HM.mode = 'stand'; HM.sitAt = null; HM.act = null; HM.menu = false;
  HM.hold = null; HM.say = ''; HM.sayT = 0; HM.bedLie = false; HM.tv = 0; HM.near = null; HM.needKey = ''; HM.lblKey = '';
  HM.camX = camFor(HM.roomPage); HM.fade = 1; HM.fadeTo = 0; HM.fadeCb = null;
  game.homeReady = !!game.homeReady;
  $('homeui').style.display = 'block'; $('hmenu').style.display = 'none'; $('hpanel').style.visibility = 'visible';
  $('hud').style.display = 'none'; $('hint').style.display = 'none';
  ['talk', 'hold', 'bdoc', 'bsnack', 'bmod'].forEach(function(id){ var e = $(id); if(e) e.style.display = 'none'; });
  trayEl.style.display = 'none';
  topBar(); homeSyncUI(); save();
  if(fresh) setTimeout(function(){ if(game.phase === 'home') showEvent('Ты дома! Походи по квартире: подойди к предмету и нажми кнопку действия.'); }, 400);
}
function leaveHome(bus){
  game.useBus = bus === true;
  HM.fade = 0; HM.fadeTo = 1;
  HM.fadeCb = function(){ $('homeui').style.display = 'none'; startDrive(!byCar() && game.clock > BUS_DEP ? 'walk' : 'work'); };
}
function leaveBar(){
  sumEl.classList.add('hid'); shopEl.classList.add('hid');
  homeInit(); game.pendingHome = true; save();
  startDrive('car', 'bar');
}

