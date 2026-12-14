/* ===================== РАБОТА: БАР / КОФЕЙНЯ «МУРЛАБ» / ВЫХОДНОЙ ===================== */
/* Суббота и воскресенье — выходные. После собеседования (приглашение звонком на 8-й день) расписание на каждую неделю
   строится заново: часть дней кот работает в баре, часть — в кофейне. Зарплата кофейни выплачивается раз в 7 дней (по воскресеньям). */
var CAFE_NAME = 'Кофейня «МУРЛАБ»', CAFE_CALL_DAY = 8, CF_WAGE_DAY = 0;
function cafeDef(){ return {pend: false, nextRing: 0, invite: false, hired: false, hireDay: 0, shifts: 0, wage: 0, lastPay: 0, lastPayDay: 0}; }
function cafeClean(o){ var d = cafeDef(); if(o && typeof o === 'object'){ d.pend = !!o.pend; d.invite = !!o.invite; d.hired = !!o.hired; d.hireDay = o.hireDay | 0; d.shifts = o.shifts | 0; d.wage = o.wage | 0; d.lastPay = o.lastPay | 0; d.lastPayDay = o.lastPayDay | 0; } return d; }
function CF(){ if(!game.cafe) game.cafe = cafeDef(); return game.cafe; }
function mulb(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function weekOf(day){ return Math.floor((day - 1) / 7); }
function jobFor(day){
  if(day % 7 === 6 || day % 7 === 0) return 'off';
  if(game.fam && game.fam.off === day) return 'off';
  var c = CF(); if(!c.hired || day <= c.hireDay) return 'bar';
  var r = mulb(weekOf(day) * 7919 + 17), days = [1, 2, 3, 4, 5], n = 2 + Math.floor(r() * 3), i, j, t;
  for(i = days.length - 1; i > 0; i--){ j = Math.floor(r() * (i + 1)); t = days[i]; days[i] = days[j]; days[j] = t; }
  return days.slice(0, n).indexOf(day % 7) >= 0 ? 'cafe' : 'bar';
}
function jobIcon(j){ return j === 'cafe' ? '☕ Кофейня «МУРЛАБ»' : (j === 'off' ? '🏖 Выходной' : 'Бар MILK & PAWS'); }
function workName(){ return jobFor(game.day) === 'cafe' ? 'кофейню МУРЛАБ' : 'MILK & PAWS'; }
function nextPayDay(){ return Math.ceil(game.day / 7) * 7 + (game.day % 7 === 0 ? 7 : 0); }
function jobMorning(){
  var c = CF(), m = '';
  if(!game.tutDone) return '';
  game.useBus = false;
  try{ m += famMorning(); }catch(e){}
  if(!c.hired && !c.pend && !c.invite && game.day >= CAFE_CALL_DAY){ c.pend = true; c.nextRing = 0; }
  if(c.hired && game.day % 7 === 0 && c.wage > 0 && c.lastPayDay !== game.day){
    var w = c.wage; game.money += w; c.lastPay = w; c.lastPayDay = game.day; c.wage = 0; topBar(); save();
    m += ' 💰 Зарплата кофейни за неделю: +' + w + ' ◈.';
  }
  if(c.hired) m += ' Сегодня: ' + jobIcon(jobFor(game.day)) + '.';
  else if(jobFor(game.day) === 'off') m += ' Сегодня выходной!';
  return m;
}
function cafePhoneWatch(){
  var c = CF(); if(!phCanRing(c.pend, c.nextRing)) return;
  phoneRing({name: 'Кофейня «МУРЛАБ»', em: '🐱', badge: '☕', talk: cafeTalk,
    miss: function(){ CF().nextRing = game.clock + 45; },
    end: function(){ var c = CF(); c.pend = false; c.invite = true; save(); sayHm('Собеседование в «МУРЛАБ». Выходи через входную дверь.', 4.5); showEvent('💼 Тебя ждут на собеседование в «МУРЛАБ». Выходи через входную дверь.'); }});
}
function cafeTalk(){
  function bye(t){ phNode(t, [{t: '✖ Положить трубку', cls: 'no', f: phEnd}]); }
  phNode('Алло! Это Луна, ассистент кофейни «МУРЛАБ». Вы оставляли резюме на должность бариста — помните?', [
    {t: 'Да, конечно!', f: n2}, {t: 'Э-э… я что-то оставлял?', f: n2}]);
  function n2(){
    phNode('Отлично! Мы ждём вас на собеседование сегодня в нашем офисе. Это недолго: несколько вопросов о вас. Сможете приехать?', [
      {t: 'Приеду обязательно!', f: function(){ bye('Прекрасно! Мистер Бит уже ждёт. Мы работаем с технологиями, так что вам у нас понравится.'); }},
      {t: 'А что нужно взять с собой?', f: function(){ bye('Только хорошее настроение и лапы для подписи. Ждём вас сегодня!'); }}]);
  }
}
/* расписание недели */
function openSchedule(){
  var c = CF(), w0 = weekOf(game.day) * 7 + 1, h = '<div style="line-height:1.5">', i;
  var NM = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  for(i = 0; i < 7; i++){
    var d = w0 + i, j = jobFor(d), now = d === game.day;
    h += '<div style="display:flex;justify-content:space-between;gap:.6em;padding:.18em .5em;margin:.12em 0;border-radius:6px;' + (now ? 'background:rgba(216,176,104,.22);border:1px solid #d8b068;' : 'border:1px solid transparent;') + (d < game.day ? 'opacity:.5;' : '') + '"><b>' + NM[i] + ' · ' + d + '</b><span>' + jobIcon(j) + '</span></div>';
  }
  h += '</div>';
  if(c.hired) h += '<div style="margin-top:.5em;font-size:.9em;opacity:.9">💰 К выплате: <b>' + c.wage + ' ◈</b> · зарплата кофейни по воскресеньям (день ' + nextPayDay() + '). График меняется каждую неделю.</div>';
  else h += '<div style="margin-top:.5em;font-size:.9em;opacity:.9">Суббота и воскресенье — выходные: можно съездить в магазин одежды или в супермаркет.</div>';
  homeMenu('📅 <b>ГРАФИК РАБОТЫ</b> · неделя ' + (weekOf(game.day) + 1) + h, [{t: 'Закрыть', cls: 'p', f: null}]);
}
function leaveTo(kind){ game.useBus = false; HM.fade = 0; HM.fadeTo = 1; HM.fadeCb = function(){ $('homeui').style.display = 'none'; startDrive(kind, 'home'); }; }
function doorMenu(){
  if(!game.homeReady){ sayHm('Рабочий день окончен. Сначала нужно выспаться.', 3.5); return; }
  var job = jobFor(game.day), c = CF(), car = hasCar() && EXT().fuel > 0, lateBus = game.clock > (car ? CAR_DEP : BUS_DEP), go = [];
  if(tamStage() >= 3){ homeMenu('Кот еле держится на лапах! Всё равно выходить из дома?', [{t: 'Остаться и позаботиться о коте', cls: 'p', f: null}, {t: 'Всё равно идти', f: function(){ HM.menu = false; doorGo(job, car, lateBus, true); }}]); return; }
  doorGo(job, car, lateBus, false);
}
function doorGo(job, car, lateBus, skipWarn){
  var c = CF(), go = [];
  if(c.hired || c.invite || c.pend) go.push({t: '📅 График работы', f: function(){ setTimeout(openSchedule, 30); }});
  if(c.invite && !c.hired && job !== 'off') go.unshift({t: '💼 Ехать на собеседование в «МУРЛАБ»', cls: 'p', f: interviewStart});
  extDoor(go);
  if(licNeeded()) go.unshift({t: '🪪 Ехать сдавать на права' + (licFee() ? ' (' + LIC_FEE + ' ◈)' : ''), cls: 'p', f: licStart});
  if(job === 'off'){
    go.unshift({t: '👕 В торговый центр', f: function(){ leaveTo('cloth'); }}); go.unshift({t: '🛒 В супермаркет', cls: 'p', f: function(){ leaveTo('food'); }});
    var fo = FAMS(), famDay = fo.off === game.day;
    if(fo.inv === game.day && fo.last !== game.day && game.day % 7 === 0) go.unshift({t: '🥧 К маме и папе на пирог', cls: 'p', f: famStart});
    fishDoor(go);
    go.push({t: 'Остаться дома', f: null});
    homeMenu(famDay ? (fo.last === game.day ? '🥧 <b>Ты уже побывал у родителей.</b> Сегодня работать не нужно: можно съездить в магазин или отдохнуть дома.' : '🥧 <b>Отгул взят!</b> Работать сегодня не нужно. Можно поехать к родителям на пирог.') : '🏖 <b>' + weekdayName(game.day) + ' — выходной!</b> Работать не нужно. Можно съездить в супермаркет или в магазин одежды.', go); return;
  }
  var wn = job === 'cafe' ? 'в кофейню' : 'на работу';
  var tr = [{t: car ? (lateBus ? '🚗 Ехать ' + wn + ' (опоздаю)' : '🚗 Поехать ' + wn + ' на машине') : (lateBus ? '🏃 Бежать пешком ' + wn : '🚌 На автобус ' + wn), cls: 'p', f: function(){ leaveHome(false); }}];
  if(car && game.clock <= BUS_DEP) tr.push({t: '🚌 На автобусе ' + wn + ' (уходит в 08:05)', f: function(){ leaveHome(true); }});
  if(FAMS().inv === game.day && FAMS().last !== game.day) go.unshift({t: '🥧 Отпроситься и поехать к родителям', cls: 'p', f: famCall});
  go = tr.concat(go);
  fishDoor(go);
  go.push({t: lateBus ? 'Остаться дома' : 'Ещё минутку', f: null});
  homeMenu((job === 'cafe' ? '☕ <b>Сегодня смена в «МУРЛАБ».</b> ' : '') + (car ? (lateBus ? '🚗 Выезжать нужно было до 08:20. Опоздание: −10% заработка.' : '🚗 Выехать нужно до 08:20, сейчас ' + fmtClock(game.clock) + '. Работа начнётся в 08:30.')
    : (lateBus ? '🚌 Автобус в 08:05 уже ушёл. Придётся бежать пешком: усталость и −10% заработка за опоздание.' : '🚌 Автобус уходит в 08:05, сейчас ' + fmtClock(game.clock) + '. Работа начнётся в 08:30.')), go);
}

/* ===================== СОБЕСЕДОВАНИЕ В «МУРЛАБ» (phase = 'cut', kind = 'interview') ===================== */
var INT = null;
var BOSS_K = {f: '#2a2a32', l: '#4a4a56', d: '#16161c', o: '#3a3a44', p: 'solid', tt: null, cl: '#3a4a5a', cd: '#2a3846', eye: '#4ae0e8', a: 'glasses', ac: '#4ae0e8'};
var INT_Q = [
  {q: 'Добро пожаловать в «МУРЛАБ». Расскажите, почему вы хотите работать у нас?', o: [
    {t: 'Люблю кофе и технологии.', a: 'Я обожаю кофе и умные машины. У вас всё как раз про это.', m: 'conf', p: 2, r: 'Хороший ответ. Люблю, когда мотивация не из воздуха.', be: '😊'},
    {t: 'Мне нужны деньги на PS5.', a: 'Если честно, коплю на PS5 и GTA 6. Зато стараться буду!', m: 'joke', p: 1, r: 'Хм, честно. Игровая консоль — тоже мотивация. Запишу.', be: '😄'},
    {t: 'Я просто проходил мимо…', a: 'Ну… я просто проходил мимо и увидел вывеску. Мур.', m: 'nerv', p: 0, r: 'Проходили мимо… Что ж, судьба иногда выбирает странные маршруты.', be: '🤨'}]},
  {q: 'Какой у вас опыт работы?', o: [
    {t: 'Работаю барменом в MILK & PAWS.', a: 'Я работаю барменом в баре MILK & PAWS. Молоко, стаканы, гости — всё знакомо.', m: 'conf', p: 2, r: 'Бар для котов? Слышал, у них уютно. Опыт с клиентами нам подходит.', be: '😊'},
    {t: 'Я очень быстро учусь.', a: 'Опыта тут немного, зато очень быстро учусь. Покажите кнопку, и я нажму!', m: 'nerv', p: 1, r: 'Быстро учитесь — это ценно. Кнопок у нас много, не перепутайте.', be: '😐'},
    {t: 'У меня девять жизней опыта!', a: 'У меня девять жизней опыта! Минимум в восьми я варил кофе.', m: 'joke', p: 1, r: 'Ха! Девять жизней. Надеюсь, нам хватит одной смены.', be: '😂'}]},
  {q: 'Гость недоволен латте и ругается. Ваши действия?', o: [
    {t: 'Извинюсь и сделаю новый.', a: 'Вежливо извинюсь и сразу сделаю новый латте. Клиент всегда прав.', m: 'conf', p: 2, r: 'Именно так. Спокойствие и новый стакан решают девять проблем из десяти.', be: '😊'},
    {t: 'Предложу ему рыбку.', a: 'Предложу ему рыбку. Голодный кот — злой кот.', m: 'joke', p: 1, r: 'Рыбка в кофейне… Необычно, но, возможно, это сработает.', be: '😅'},
    {t: 'Скажу, что он неправ.', a: 'Скажу, что латте идеальный, а он просто не понимает.', m: 'nerv', p: -1, r: 'Кхм. У нас так лучше не делать. Но принцип «стоять на своём» я уловил.', be: '😑'}]},
  {q: 'Что для бариста важнее: скорость или качество?', o: [
    {t: 'Качество.', a: 'Качество. Быстрый, но невкусный кофе — это не кофе.', m: 'conf', p: 2, r: 'Согласен. Но очередь тоже не ждёт, помните об этом.', be: '😊'},
    {t: 'Скорость.', a: 'Скорость! Пусть кошки не ждут, а остальное приложится.', m: 'nerv', p: 0, r: 'Скорость важна, но без качества мы просто быстро делаем ошибки.', be: '🤨'},
    {t: 'И то и другое, мур.', a: 'И то и другое. Мур. Я умею делать всё сразу.', m: 'joke', p: 1, r: 'Амбициозно. Посмотрим, как вы справитесь на практике.', be: '😄'}]},
  {q: 'Последний вопрос: где вы видите себя через пять лет?', o: [
    {t: 'Старшим бариста.', a: 'Старшим бариста, который учит новичков и знает каждую кнопку.', m: 'conf', p: 2, r: 'Скромно и по делу. Мне нравится.', be: '😊'},
    {t: 'Владельцем сети кофеен.', a: 'Владельцем собственной сети кофеен. Без обид, мистер Бит.', m: 'joke', p: 1, r: 'Ха-ха! Без обид. Только не открывайте её на нашей улице.', be: '😂'},
    {t: 'Спящим на тёплой батарее.', a: 'Спящим на тёплой батарее. Это мечта.', m: 'nerv', p: 0, r: 'Честность — редкая черта. Батареи у нас, кстати, есть.', be: '😅'}]}
];
function interviewStart(){
  HM.dir = 0; HM.menu = true; HM.fade = 0; HM.fadeTo = 1;
  HM.fadeCb = function(){ HM.menu = false; $('homeui').style.display = 'none'; enterInterview(); };
}
function enterInterview(){
  game.phase = 'cut'; game.pendingHome = false; exHideUI(); exPanel('');
  CUT = {kind: 'interview', t: 0, fade: 1, stage: 'walk', parts: [], keys: 'none', kt: 0, hx: -40}; INT = {q: 0, score: 0, bossE: '', heroE: '', mood: 'calm', et: 0, ans: []};
  topBar(); save();
}
function intSay(){
  var q = INT_Q[INT.q]; INT.stage = 'ask'; INT.mood = 'calm'; INT.heroE = ''; INT.bossE = '';
  var h = exHead('МИСТЕР БИТ') + '<div class="tx">' + q.q + '</div>';
  exPanel(h + q.o.map(function(o, k){ return '<button class="bt opt" data-k="' + k + '"><em>' + 'АБВ'.charAt(k) + '</em><span>' + o.t + '</span></button>'; }).join(''));
  var bs = $('exui').querySelectorAll('[data-k]');
  for(var j = 0; j < bs.length; j++){ (function(b){ b.onclick = function(){
    au(); sClick(); var o = q.o[parseInt(b.getAttribute('data-k'), 10)]; INT.score += o.p; INT.mood = o.m; INT.et = 0; INT.heroE = o.m === 'conf' ? '✨' : (o.m === 'joke' ? '😜' : '😅'); INT.bossE = o.be;
    tone(o.p > 0 ? 880 : 300, .1, 'triangle', .05); INT.stage = 'react';
    var last = INT.q >= INT_Q.length - 1;
    exPanel(exHead('ТЫ') + '<div class="tx">«' + o.a + '»</div><div style="height:1px;background:rgba(216,176,104,.3);margin:.2em 0 .6em"></div>' + '<div class="tx" style="color:#cfe8f0"><b style="color:#4ae0e8">МИСТЕР БИТ:</b> ' + o.r + '</div><button class="bt p" id="intgo" style="display:block;width:100%">' + (last ? 'ЖДАТЬ РЕШЕНИЯ ▶' : 'Дальше ▶') + '</button>');
    $('intgo').onclick = function(){ au(); sClick(); INT.q++; if(INT.q >= INT_Q.length) intVerdict(); else intSay(); };
  }; })(bs[j]); }
}
function intVerdict(){
  var s = INT.score, tier = s >= 8 ? 2 : (s >= 4 ? 1 : 0), girl = game.look && game.look.sex === 'girl';
  INT.stage = 'verdict'; INT.mood = tier === 2 ? 'conf' : (tier === 1 ? 'joke' : 'nerv'); INT.bossE = tier === 2 ? '😃' : (tier === 1 ? '🙂' : '😮‍💨'); INT.heroE = tier === 0 ? '😰' : '🤞';
  var T = [
    'Честно говоря, ожидал большего… Но у нас катастрофически не хватает бариста, а вы хотя бы честны. Вы <b>приняты</b>!',
    'Ответы были… необычными, но в вас что-то есть. Решено: вы <b>приняты</b> в «МУРЛАБ»!',
    'Вы нас впечатлили! Редко встречаю кандидата с таким спокойствием. Конечно, вы <b>приняты</b>!'][tier];
  exPanel(exHead('МИСТЕР БИТ') + '<div class="tx">' + T + '</div><button class="bt p" id="intgo" style="display:block;width:100%">Спасибо! 🐾</button>');
  tone(1046, .12, 'triangle', .06); setTimeout(function(){ tone(1318, .14, 'triangle', .06); }, 130); setTimeout(function(){ tone(1568, .25, 'triangle', .06); }, 270);
  cutConfetti(180, 300);
  $('intgo').onclick = function(){ au(); sClick(); intContract(); };
}
function intContract(){
  INT.stage = 'contract';
  exPanel(exHead('ТРУДОВОЙ ДОГОВОР') + '<div class="tx"><b>☕ Бариста, «МУРЛАБ».</b> Работа в кофейне чередуется с баром: график <b>меняется каждую неделю</b>. Суббота и воскресенье — выходные. Зарплата кофейни — <b>раз в неделю</b>, по воскресеньям. Рецепты кофе подскажут наставники в первые смены.<small>Расписание всегда можно посмотреть у входной двери дома.</small></div><button class="bt p" id="intgo" style="display:block;width:100%">✍ Подписать лапкой</button>');
  $('intgo').onclick = function(){ au(); sClick(); tone(700, .08, 'square', .04); intFinish(); };
}
function intFinish(){
  var c = CF(); c.hired = true; c.hireDay = game.day; c.invite = false; c.pend = false;
  exPanel(''); CUT.stage = 'out'; CUT.ot = 0; INT.stage = 'out'; save();
}
function intLeave(){
  CUT = null; INT = null; exAdd(120); save(); enterHome(false);
  setTimeout(function(){ if(game.phase === 'home'){ showEvent('💼 Ты принят в «МУРЛАБ»! График работы — у входной двери.'); openScheduleSoon(); } }, 600);
}
function openScheduleSoon(){ setTimeout(function(){ if(game.phase === 'home' && !HM.menu && !HM.act) openSchedule(); }, 1800); }
function updateOffice(dt){
  var c = CUT; c.t += dt; if(c.fade > 0) c.fade = Math.max(0, c.fade - 1.5 * dt); INT.et += dt;
  if(c.stage === 'walk' && c.t >= 1.6){ c.stage = 'talk'; intSay(); }
  for(var i = c.parts.length - 1; i >= 0; i--){ var p = c.parts[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 360 * dt; p.vx *= .99; p.r += p.vr * dt; p.t -= dt; if(p.t <= 0) c.parts.splice(i, 1); }
  if(c.stage === 'out'){ c.ot += dt; if(c.ot > .9) intLeave(); }
}
function renderOffice(c){
  var t = game.time, i, j;
  var g = ctx.createLinearGradient(0, 0, 0, 340); g.addColorStop(0, '#16222e'); g.addColorStop(1, '#25384a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 340);
  ctx.strokeStyle = 'rgba(74,224,232,.10)'; ctx.lineWidth = 1; for(i = 0; i < 12; i++) for(j = 0; j < 8; j++){ var hx = i * 34 + (j % 2) * 17, hy = j * 30 + 30; ctx.beginPath(); for(var k = 0; k < 6; k++){ var a = k * Math.PI / 3 + Math.PI / 6; ctx.lineTo(hx + Math.cos(a) * 16, hy + Math.sin(a) * 16); } ctx.closePath(); ctx.stroke(); }
  // окно с городом
  ctx.fillStyle = '#0c1620'; rr(14, 44, 98, 150, 6); ctx.fill(); var wg = ctx.createLinearGradient(0, 50, 0, 190); wg.addColorStop(0, '#1a2a52'); wg.addColorStop(1, '#e88a5a'); ctx.fillStyle = wg; ctx.fillRect(19, 49, 88, 140);
  ctx.fillStyle = '#0e1626'; [[19, 40, 80], [38, 26, 110], [62, 30, 90], [84, 24, 120]].forEach(function(b){ ctx.fillRect(b[0], 189 - b[2], b[1], b[2]); }); ctx.fillStyle = '#ffd890'; for(i = 0; i < 14; i++) ctx.fillRect(24 + (i * 23) % 80, 100 + ((i * 37) % 80), 3, 3);
  R('#0c1620', 62, 49, 3, 140); R('#0c1620', 19, 118, 88, 3);
  // логотип
  var pulse = .75 + .25 * Math.sin(t * 2); ctx.save(); ctx.shadowColor = '#4ae0e8'; ctx.shadowBlur = 14 * pulse; TX('МУРЛАБ', 232, 74, 30, '#4ae0e8'); ctx.restore(); TX('кофе-лаборатория', 232, 98, 11, '#ffb040');
  ctx.strokeStyle = '#4ae0e8'; ctx.lineWidth = 2; ctx.globalAlpha = pulse; ctx.beginPath(); ctx.arc(146, 82, 16, 0, 7); ctx.moveTo(138, 74); ctx.lineTo(146, 90); ctx.lineTo(154, 74); ctx.stroke(); ctx.globalAlpha = 1;
  R('#4ae0e8', 0, 0, W, 3); R('rgba(74,224,232,.35)', 0, 3, W, 8);
  // экран-доска
  ctx.fillStyle = '#0c1620'; rr(136, 118, 214, 96, 8); ctx.fill(); ctx.strokeStyle = '#4ae0e8'; ctx.lineWidth = 1.5; rr(136, 118, 214, 96, 8); ctx.stroke();
  TX('ВАКАНСИЯ', 243, 134, 11, '#ffb040'); TX('БАРИСТА · ТЕХНО-КОФЕ', 243, 152, 11, '#cfe8f0'); TX('☕ обучение · график · бонусы', 243, 170, 10, '#8fb8c8'); for(i = 0; i < 8; i++){ R('rgba(74,224,232,' + (.25 + .35 * Math.abs(Math.sin(t * 2 + i))) + ')', 150 + i * 24, 188, 18, 5); }
  // пол
  var fg = ctx.createLinearGradient(0, 340, 0, H); fg.addColorStop(0, '#2c3c4c'); fg.addColorStop(1, '#141e28'); ctx.fillStyle = fg; ctx.fillRect(0, 340, W, H - 340); R('#4ae0e8', 0, 338, W, 3);
  ctx.strokeStyle = 'rgba(74,224,232,.12)'; ctx.lineWidth = 1; for(i = 0; i < 9; i++){ ctx.beginPath(); ctx.moveTo(0, 350 + i * 28); ctx.lineTo(W, 350 + i * 28); ctx.stroke(); } for(i = 0; i < 10; i++){ ctx.beginPath(); ctx.moveTo(i * 40, 340); ctx.lineTo(i * 40 - 60 + i * 6, H); ctx.stroke(); }
  exPlant(330, 346, 1.0);
  // начальник за столом
  var bm = INT.mood; ctx.save(); ctx.translate(268, 366); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 2, 46, 8, 0, 0, 7); ctx.fill(); ctx.scale(-1.55, 1.55); smCatFig(BOSS_K, t, 1.1, false, {arm: bm === 'conf' ? -2.3 : (bm === 'joke' ? -2.6 + Math.sin(t * 9) * .15 : null), sleeve: '#2a3846'}); ctx.restore();
  // стол
  var dg = ctx.createLinearGradient(0, 360, 0, 410); dg.addColorStop(0, '#e8f0f4'); dg.addColorStop(1, '#a8b8c4'); ctx.fillStyle = dg; rr(184, 362, 170, 14, 5); ctx.fill(); ctx.fillStyle = '#26384a'; rr(192, 376, 154, 46, 4); ctx.fill(); R('#4ae0e8', 192, 376, 154, 2); GL(268, 400, 90, .12, '74,224,232');
  ctx.fillStyle = '#0c1620'; rr(214, 322, 42, 34, 4); ctx.fill(); R('#2a2a32', 232, 356, 6, 8); R('#4ae0e8', 218, 326, 34, 22); R('#0c1620', 222, 330, 26, 3); R('#0c1620', 222, 336, 20, 3); R('#0c1620', 222, 342, 24, 3);
  ctx.fillStyle = '#c8503a'; rr(316, 350, 14, 13, 3); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,' + (.3 + .2 * Math.sin(t * 3)) + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(320, 346); ctx.quadraticCurveTo(316, 340, 321, 334); ctx.stroke();
  TX('МИСТЕР БИТ', 268, 394, 10, '#4ae0e8');
  // герой
  var mood = INT.mood, hx = c.stage === 'walk' ? -40 + 130 * Math.min(1, c.t / 1.5) : 92, hy = 438, wob = 0, hop = 0, sc = 1;
  if(mood === 'nerv') wob = Math.sin(t * 30) * 1.4; else if(mood === 'joke') hop = Math.abs(Math.sin(t * 8)) * 7; else if(mood === 'conf'){ sc = 1.03 + Math.sin(t * 3) * .01; GL(hx, hy - 60, 80, .16, '255,230,150'); }
  var chx = 92, seated = c.stage !== 'walk';
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(chx, hy + 3, 32, 6, 0, 0, 7); ctx.fill();
  R('#1a2a38', chx - 3, hy - 16, 6, 16); R('#1a2a38', chx - 26, hy - 3, 52, 4); [-24, -9, 9, 24].forEach(function(x){ ctx.fillStyle = '#0c1620'; ctx.beginPath(); ctx.arc(chx + x, hy + 3, 3.3, 0, 7); ctx.fill(); });
  ctx.fillStyle = '#26384a'; rr(chx - 40, hy - 72, 14, 58, 6); ctx.fill(); ctx.strokeStyle = '#4ae0e8'; ctx.lineWidth = 1.5; rr(chx - 40, hy - 72, 14, 58, 6); ctx.stroke();
  ctx.fillStyle = '#2f4a60'; rr(chx - 32, hy - 24, 68, 12, 5); ctx.fill(); ctx.strokeStyle = '#4ae0e8'; ctx.lineWidth = 1.5; rr(chx - 32, hy - 24, 68, 12, 5); ctx.stroke(); R('rgba(74,224,232,.5)', chx - 28, hy - 22, 60, 2);
  drawHero(hx + wob, hy - hop - (seated ? 20 : 0), .95 * sc, 1, {t: t, walk: c.stage === 'walk', mode: c.stage === 'walk' ? 'stand' : 'sit'});
  // эмодзи эмоций
  ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if(INT.heroE){ var ea = Math.min(1, INT.et / .2); ctx.globalAlpha = ea; ctx.fillText(INT.heroE, hx + 26, hy - 112 - Math.min(10, INT.et * 30) + Math.sin(t * 5) * 2); ctx.globalAlpha = 1; }
  if(INT.bossE){ var eb = Math.min(1, INT.et / .2); ctx.globalAlpha = eb; ctx.fillText(INT.bossE, 232, 262 - Math.min(10, INT.et * 30)); ctx.globalAlpha = 1; }
  // капли пота при нервозности
  if(mood === 'nerv'){ ctx.fillStyle = '#7ad8f8'; var dp = (t * 40) % 30; ctx.beginPath(); ctx.ellipse(hx - 22, hy - 100 + dp, 3, 5, 0, 0, 7); ctx.fill(); }
  c.parts.forEach(function(p){ ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.t); ctx.fillStyle = p.col; ctx.fillRect(-3, -2, 6, 4); ctx.restore(); });
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 430); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  var fa = c.fade; if(c.stage === 'out') fa = Math.max(fa, Math.min(1, c.ot / .8)); if(fa > 0){ ctx.fillStyle = 'rgba(0,0,0,' + fa + ')'; ctx.fillRect(0, 0, W, H); }
}

/* ===================== ВОСКРЕСНЫЙ ПИРОГ У РОДИТЕЛЕЙ (phase = 'cut', kind = 'family') ===================== */
/* Цепочка: в четверг мама приглашает в чате → в воскресенье у двери можно позвонить на работу и взять отгул →
   сцена за семейным столом с выбором реплик → награда (еда, деньги, сытость) → мама пишет в чат. */
function famDef(){ return {inv: 0, acc: 0, off: 0, last: 0, n: 0, miss: 0, warm: 0, rem: 0, sent: 0}; }
function famClean(o){ var d = famDef(); if(o && typeof o === 'object'){ Object.keys(d).forEach(function(k){ if(typeof o[k] === 'number' && isFinite(o[k])) d[k] = o[k] | 0; }); } return d; }
function FAMS(){ if(!game.fam) game.fam = famDef(); return game.fam; }
function famG(m, f){ return game.look && game.look.sex === 'girl' ? f : m; }
function famInvAnswer(k){ var f = FAMS(); if(!f.inv) return; f.acc = (k === 2) ? -1 : 1; }
function famMomSay(txt, p, ask){
  try{
    var ch = kpChat('mom'), c = KC[0], m = kmS(ch);
    ch.h.push([0, txt]); kmTrim(ch); ch.p = p == null ? -1 : p; m.ask = ask || '';
    if(kmView()){ kmRender(); } else{ ch.u++; kpNote(c.n, txt, c.e, 'msg'); }
  }catch(e){}
}
function famMorning(){
  var f = FAMS(), d = game.day, wd = d % 7, sun = Math.ceil(d / 7) * 7, m = '';
  if(f.sent === d) return ''; f.sent = d;
  if(f.inv && d > f.inv){
    if(f.last !== f.inv){ f.miss++; famMomSay('Котёнок, мы вчера тебя ждали... Пирог остался на столе, а папа делал вид, что не расстроен 🥺 Ничего. Только позвони как-нибудь, ладно?', -1, 'sorry'); }
    f.inv = 0; f.acc = 0;
  }
  if((wd === 4 || wd === 5 || wd === 6) && d >= 4 && f.inv !== sun){
    f.inv = sun; f.acc = 0; famMomSay(KE[15][1], 15, 'sunday');
    m += ' 🥧 Мама написала: в воскресенье ждёт на пирог.';
  }else if(wd === 6 && f.inv === d + 1 && f.acc === 0 && f.rem !== d){
    f.rem = d; famMomSay(KE[16][1], 16, '');
  }else if(wd === 0 && f.inv === d && f.last !== d){
    famMomSay(f.acc === -1 ? 'Доброе утро, солнышко! Вдруг передумал? Пирог всё равно в духовке, двери открыты 😽' : 'Доброе утро, солнышко! Пирог уже в духовке. Жду к обеду, не забудь отпроситься 🥧', -1, '');
    m += ' 🥧 Сегодня мама ждёт на пирог: отпроситься можно у входной двери.';
  }
  return m;
}
/* звонок на работу */
function famCall(){
  var cafe = jobFor(game.day) === 'cafe', who = cafe ? 'кофейню «МУРЛАБ»' : 'бар MILK & PAWS';
  homeMenu('📞 <b>Звонок на работу</b><br>Ты набираешь ' + who + '. «Алло? Слушаю тебя.»', [
    {t: 'Честно: «Мама зовёт на воскресный пирог. Можно отгул?»', cls: 'p', f: famBoss},
    {t: 'Положить трубку', f: null}]);
}
function famBoss(){
  var cafe = jobFor(game.day) === 'cafe';
  homeMenu('📞 ' + (cafe ? '«Пирог? Мамин? Ну, раз такое дело, отдыхайте. Передавайте привет маме. Смену я перекрою.»' : '«Пирог? Мамин?! Конечно, езжай. Семья — это святое. Смену я перекрою.»') + '<br><small>За этот день зарплата не начисляется.</small>', [
    {t: 'Спасибо! Еду к родителям', cls: 'p', f: function(){ FAMS().off = game.day; try{ save(); }catch(e){} famStart(); }},
    {t: famG('Передумал, поеду на работу', 'Передумала, поеду на работу'), f: null}]);
}
var FAM = null;
var MOM_K = {f: '#efc27e', l: '#fff3da', d: '#b8803c', o: '#e4a85a', p: 'striped', tt: null, cl: '#d4607a', cd: '#a24560', eye: '#4a9a6a', a: 'bow', ac: '#e8406a'};
function famStart(){
  function go(bus){ game.useBus = bus; HM.dir = 0; HM.menu = true; HM.fade = 0; HM.fadeTo = 1; HM.fadeCb = function(){ HM.menu = false; $('homeui').style.display = 'none'; startCountry(false); }; }
  if(hasCar()){
    homeMenu('🥧 <b>Родители живут далеко за городом</b>, в посёлке Мурлыково. Дорога неблизкая. Как поедем?', [
      {t: '🚗 На машине<br><small>быстрее: около 55 минут в одну сторону · ' + gasTripNote() + '</small>', cls: 'p', f: function(){ go(false); }},
      {t: '🚌 На автобусе<br><small>около 1 ч 35 мин в одну сторону</small>', f: function(){ go(true); }},
      {t: 'Не сейчас', f: null}]);
  }else go(true);
}
/* ===================== ДОМ РОДИТЕЛЕЙ: ПРОГУЛКА ПО КОМНАТАМ (phase = 'cut', kind = 'parents') ===================== */
/* Двор → прихожая → гостиная → кухня → мастерская папы → твоя детская. Тап по полу: идти, тап по предмету: подойти и взаимодействовать.
   Обед с родителями (диалог пирога) запускается у стола на кухне. Уехать можно только после обеда: через входную дверь в прихожей. */
var PRW = 360, PRN = 6, PRWORLD = PRW * PRN, PRFY = 478, PRFT = 360;
function parFx(mood, fat, thr, hun){ var n = game.needs, tm = TAM(); if(mood) tm.mood = cl01(tm.mood + mood); if(fat) n.fatigue = cl01(n.fatigue + fat); if(thr) n.thirst = cl01(n.thirst + thr); if(hun) n.hunger = cl01(n.hunger + hun); }
function parOnce(id, pts){ var c = CUT; if(c && !c.used[id]){ c.used[id] = 1; if(FAM) FAM.score += pts; return true; } return false; }
function parSay(who, lines, done){
  var c = CUT, i = 0; if(!c) return; c.busy = true; c.tx = null; c.pend = null;
  function step(){
    if(CUT !== c) return;
    if(i >= lines.length){ exPanel(''); c.busy = false; if(done) done(); return; }
    var ln = lines[i++], w = Array.isArray(ln) ? ln[0] : who, tx = Array.isArray(ln) ? ln[1] : ln;
    exPanel(exHead(w) + '<div class="tx">' + tx + '</div><button class="bt p" id="pgo" style="display:block;width:100%">' + (i >= lines.length ? 'Ладно ▶' : 'Дальше ▶') + '</button>');
    $('pgo').onclick = function(){ au(); sClick(); step(); };
  }
  step();
}
function parAsk(who, txt, opts){
  var c = CUT; if(!c) return; c.busy = true; c.tx = null; c.pend = null;
  exPanel(exHead(who) + '<div class="tx">' + txt + '</div>' + opts.map(function(o, k){ return '<button class="bt opt" data-k="' + k + '"><em>' + 'АБВ'.charAt(k) + '</em><span>' + o.t + '</span></button>'; }).join(''));
  var bs = $('exui').querySelectorAll('[data-k]');
  for(var j = 0; j < bs.length; j++){ (function(b){ b.onclick = function(){ au(); sClick(); if(CUT !== c) return; exPanel(''); c.busy = false; var o = opts[parseInt(b.getAttribute('data-k'), 10)]; if(o.f) o.f(); }; })(bs[j]); }
}
function parTimer(sec, fn){ CUT.tm = {t: sec, fn: fn}; }
function parSit(sec, eyes, fn){ var c = CUT; c.busy = true; c.mode = 'sit'; c.eyes = !!eyes; parTimer(sec, function(){ c.mode = 'stand'; c.eyes = false; c.busy = false; if(fn) fn(); }); }
function parRand(a){ return a[Math.floor(Math.random() * a.length)]; }
function parBye(){
  var c = CUT;
  parSay('МАМА', [['МАМА', 'Приезжай в следующее воскресенье, котёнок. Целую в носик 😽'], ['ОТЕЦ', 'Контейнер не забудь. И... это. Береги себя. Всё.'], ['МАМА', 'Он репетировал! Ладно, беги, пока не расплакались оба 🥹']], function(){ c.busy = true; c.out = true; c.ot = 0; tone(660, .1, 'triangle', .05); });
}
function parDinner(){
  var p = CUT; if(!p) return;
  p.tx = null; p.pend = null; exPanel(''); $('homeui').style.display = 'none'; $('hact').style.display = 'none'; p.lab = null; p.uiKey = null;
  CUT = {kind: 'family', t: 2, fade: 0, stage: 'talk', parts: [], keys: 'none', kt: 0, hx: 86, par: p};
  FAM.i = 0; FAM.hE = ''; FAM.mE = ''; FAM.dE = ''; FAM.et = 0; famShow(0);
}
function parResume(c){
  var p = c.par; CUT = p; p.fade = 1; p.dined = true; p.busy = false; p.hx = 3 * PRW + 176; p.face = 1; p.mode = 'stand'; p.tx = null; p.pend = null;
  exPanel(''); parSay('МАМА', ['Ну вот, теперь можно и по дому погулять. Только шерсть не растеряй 😽']);
}
function parObjs(){
  var R0 = 0, R1 = PRW, R2 = 2 * PRW, R3 = 3 * PRW, R4 = 4 * PRW, R5 = 5 * PRW;
  return [
    {id: 'snow', cx: R0 + 92, hit: [R0 + 56, 250, R0 + 130, 400], act: function(){ parAsk('ТЫ', 'Снеговик с морковкой вместо носа и рыбкой вместо шарфа. Папина работа.', [{t: 'Поправить морковку', f: function(){ parFx(4); parSay('ТЫ', ['Теперь нос прямой. Снеговик стал выглядеть уверенней.']); }}, {t: 'Просто полюбоваться'}]); }},
    {id: 'feed', cx: R0 + 196, hit: [R0 + 170, 190, R0 + 224, 400], act: function(){ var c = CUT; c.birds = 7; parFx(5); tone(1100, .06, 'triangle', .04); parSay('ТЫ', ['Ты насыпал семечек в кормушку. Тут же слетелись снегири и синицы. Красота!']); }},
    {id: 'sled', cx: R0 + 262, hit: [R0 + 236, 320, R0 + 292, 420], act: function(){ var c = CUT; c.busy = true; c.tw = {x0: c.hx, x1: c.hx - 150, t: 0, dur: 1.2, mode: 'sit', done: function(){ c.mode = 'stand'; c.busy = false; parFx(6, 2); parSay('ТЫ', ['Ух ты! Как в детстве! Ветер в усах, снег в ушах.']); }}; tone(500, .3, 'sine', .04); }},
    {id: 'coat', cx: R1 + 130, hit: [R1 + 100, 150, R1 + 160, 470], act: function(){ parSay('ТЫ', ['Твоя старая курточка всё ещё висит на своём крючке. Мама говорит: вдруг понадобится.']); }},
    {id: 'mirror', cx: R1 + 190, hit: [R1 + 166, 140, R1 + 216, 270], act: function(){ parFx(3); parSay('ТЫ', ['Ты пригладил усы и поправил хвост. Теперь выглядишь солидно. Почти.']); }},
    {id: 'photo', cx: R1 + 290, hit: [R1 + 238, 100, R1 + 340, 270], act: function(){ var pts = parOnce('photo', 1); parSay('ФОТО', ['Тебе три месяца. Ты спишь в корзинке с носками, и вид у тебя очень важный.', 'Первый день в школе. Бантик больше головы, а лицо серьёзное, как у министра.', 'Папа держит тебя на плечах, мама смеётся. Все трое мокрые от дождя и счастливые.', 'На последнем фото вы втроём за столом. Мама подписала: «Наш любимый воскресный пирог».'], function(){ parFx(6); }); }},
    {id: 'door', cx: R1 + 38, hit: [R1 + 0, 100, R1 + 66, 480], act: function(){ var c = CUT; if(!c.dined){ parSay('МАМА', [['МАМА', 'Куда это?! Без пирога не пущу! Иди на кухню, остынет!']]); return; } parAsk('ТЫ', 'Попрощаться с родителями и поехать домой?', [{t: 'Да, пора', f: parBye}, {t: 'Ещё немного погуляю'}]); }},
    {id: 'fire', cx: R2 + 140, hit: [R2 + 96, 240, R2 + 190, 478], act: function(){ parFx(8, -10); parSit(3.6, false, function(){ parSay('ТЫ', ['Дрова потрескивают, лапы согрелись. Так бы и сидел весь вечер.']); }); }},
    {id: 'sofa', cx: R2 + 246, hit: [R2 + 196, 330, R2 + 300, 478], act: function(){ var c = CUT; parFx(4, -14); parSit(3.6, false, function(){ parSay('ТЫ', [c.dined ? 'После пирога диван кажется особенно мягким. Глаза сами закрываются.' : 'Диван помнит каждый твой прыжок. Пружины скрипят по-родному.']); }); }},
    {id: 'tv', cx: R2 + 326, hit: [R2 + 304, 290, R2 + 356, 440], act: function(){ parFx(3); parSay('ТВ', [parRand(['Идут «Новости из мира котов»: рыбный рынок вырос в цене на три процента. Где-то вздохнул папа.', 'Показывают передачу про море. Диктор шепчет: «А вот и косяк сельди». Хочется на рыбалку.', 'Идёт старый фильм про кота-сыщика. Сыщик опять упустил мышь. Классика.', 'Мультик про лазерную точку: она бегает, а коты думают. Очень реалистично.'])]); }},
    {id: 'books', cx: R2 + 40, hit: [R2 + 12, 120, R2 + 76, 470], act: function(){ parFx(3); parSay('ТЫ', [parRand(['Ты вытащил «Сказки про мышей». Первая страница: «Жила-была мышь, которая ничего не боялась. Недолго».', 'Это папин справочник «Как починить всё». Закладка стоит на странице про кран, который капает уже год.', 'Толстый альбом с рецептами. На полях мамина приписка: «Рыбы побольше, соли поменьше!»'])]); }},
    {id: 'fridge', cx: R3 + 40, hit: [R3 + 12, 180, R3 + 70, 470], act: function(){ var c = CUT; parAsk('ТЫ', 'Заглянуть в холодильник?', [{t: 'Налить молока', f: function(){ parFx(2, 0, -25); tone(700, .08, 'triangle', .04); parSay('ТЫ', ['Холодное молоко с пенкой. Как будто тебе снова шесть.']); }}, {t: 'Пока не надо'}]); }},
    {id: 'mom', cx: R3 + 128, hit: [R3 + 96, 310, R3 + 164, 470], act: function(){ if(!parOnce('hug', 1)){ parSay('МАМА', [parRand(['Ты у меня самый красивый кот в посёлке. Не спорь, я мать.', 'Шапку тёплую носишь? Нет? Я так и знала. В прихожей лежит запасная.', 'Папа в мастерской. Заглянешь к нему? Он делает вид, что занят, а сам ждёт.', 'Рыбу я брала на рынке у Мурки, сейчас такая редкость. Только для тебя!'])]); return; } parAsk('МАМА', 'Иди-ка сюда, дай обниму! Ну хоть на секундочку!', [{t: 'Обнять маму', f: function(){ parFx(10); tone(880, .1, 'triangle', .05); parSay('МАМА', ['Ох, мой хороший... Вот так бы всегда. Мурр-мурр 🥹']); }}, {t: 'Мам, я уже взрослый', f: function(){ parSay('МАМА', ['Для мамы ты всегда котёнок. Иди сюда, всё равно обниму!']); parFx(6); }}]); }},
    {id: 'table', cx: R3 + 240, hit: [R3 + 188, 320, R3 + 352, 470], act: function(){ var c = CUT; if(!c.dined){ parDinner(); return; } parFx(2, 0, 0, -6); parSay('МАМА', ['Ты же только что ел! Хотя ладно, вот тебе кусочек на дорожку. Только никому не говори.']); }},
    {id: 'kwin', cx: R3 + 190, hit: [R3 + 176, 80, R3 + 280, 200], act: function(){ parSay('ТЫ', ['За окном падает снег. На кормушке сидят снегири и ссорятся за семечки.']); }},
    {id: 'dad', cx: R4 + 94, hit: [R4 + 56, 300, R4 + 126, 470], act: function(){ if(!CUT.used.help){ parAsk('ОТЕЦ', 'А, явился. Подержи-ка вот эту штуку. Нет, другую.', [{t: 'Помочь с ремонтом', f: function(){ parOnce('help', 1); parFx(6, 3); tone(300, .1, 'square', .03); setTimeout(function(){ tone(360, .1, 'square', .03); }, 160); parSay('ОТЕЦ', ['Так. Теперь стукни по этой. Не по пальцу... по гвоздю.', ['ТЫ', 'Через десять минут табуретка перестала шататься.'], ['ОТЕЦ', 'Ну вот. Руки золотые. Не то что мои, хоть и мои. В общем, молодец.']]); }}, {t: 'Не мешать, просто посмотреть', f: function(){ parSay('ОТЕЦ', ['Правильно. Мастера нельзя торопить.']); }}]); return; } parSay('ОТЕЦ', [parRand(['Табуретка стоит ровно. Это главное достижение недели.', 'Я тут подумал: надо бы и тебе мастерскую. Маленькую. Ну, когда вырастешь.', 'Мама говорит, я слишком много шумлю. А я не шумлю, я творю.'])]); }},
    {id: 'guitar', cx: R4 + 186, hit: [R4 + 160, 110, R4 + 214, 280], act: function(){ parFx(6); [392, 440, 494, 440, 392].forEach(function(f, i){ setTimeout(function(){ tone(f, .3, 'triangle', .05); }, i * 260); }); parSay('ТЫ', ['Папина старая гитара. Три струны целы, остальные просто настроены на характер. Получилась почти мелодия.']); }},
    {id: 'tools', cx: R4 + 274, hit: [R4 + 226, 110, R4 + 330, 290], act: function(){ parSay('ТЫ', ['Инструменты висят по размеру и по настроению. У папы строгий порядок, лапой не трогай!']); }},
    {id: 'bed', cx: R5 + 84, hit: [R5 + 20, 330, R5 + 152, 478], act: function(){ parAsk('ТЫ', 'Прилечь на свою старую кроватку?', [{t: 'Подремать', f: function(){ parFx(8, -25); parSit(4.2, true, function(){ parSay('ТЫ', ['Пахнет детством: мамиными пирогами и тёплым пледом. Хорошо вздремнулось.']); }); }}, {t: 'Не сейчас'}]); }},
    {id: 'trophy', cx: R5 + 100, hit: [R5 + 40, 100, R5 + 150, 220], act: function(){ parSay('ТЫ', ['Кубок «Лучший усач двора». Грамота «Самый быстрый хвост района». Ты до сих пор не знаешь, кто их придумал.']); }},
    {id: 'toys', cx: R5 + 204, hit: [R5 + 176, 400, R5 + 236, 478], act: function(){ parFx(6); tone(1400, .06, 'triangle', .04); setTimeout(function(){ tone(1700, .06, 'triangle', .04); }, 90); parSay('ТЫ', ['Игрушечная мышка с бубенчиком. Ты поиграл с ней пять минут и почувствовал себя котёнком.']); }},
    {id: 'desk', cx: R5 + 292, hit: [R5 + 250, 280, R5 + 346, 470], act: function(){ parFx(4); parSay('ТЫ', ['На столе твои рисунки: мама, папа и рыжий кот в короне. Подпись корявая: «Я король двора».']); }}
  ];
}
function updateParents(dt){
  var c = CUT, d, st;
  c.t += dt; FAM.et += dt;
  if(c.fade > 0 && !c.out) c.fade = Math.max(0, c.fade - 1.5 * dt);
  if(c.birds > 0) c.birds -= dt;
  if(c.out){ c.ot += dt; if(c.ot > .9) famLeave(); return; }
  if(!c.greet && c.t > .9){ c.greet = true; parSay('МАМА', ['Котёнок пришёл! Заходи, мой лапки, и за стол: пирог ещё горячий 🥧']); }
  if(c.tm){ c.tm.t -= dt; if(c.tm.t <= 0){ var f = c.tm.fn; c.tm = null; f(); } }
  if(c.tw){
    c.tw.t += dt; var u = Math.min(1, c.tw.t / c.tw.dur); u = u * u * (3 - 2 * u); c.hx = c.tw.x0 + (c.tw.x1 - c.tw.x0) * u; c.mode = c.tw.mode || 'stand'; c.walk = false;
    if(c.tw.t >= c.tw.dur){ var tw = c.tw; c.tw = null; c.mode = 'stand'; if(tw.done) tw.done(); }
  }else if(!c.busy && c.tx != null){
    d = c.tx - c.hx; st = 170 * dt; c.mode = 'stand'; c.eyes = false;
    if(Math.abs(d) <= st){ c.hx = c.tx; c.tx = null; c.walk = false; if(c.pend){ var o = c.pend; c.pend = null; o.act(); } }
    else{ c.hx += (d > 0 ? 1 : -1) * st; c.face = d > 0 ? 1 : -1; c.walk = true; }
  }else c.walk = false;
  c.cam += (Math.max(0, Math.min(PRWORLD - PRVW, c.hx - PRVW / 2)) - c.cam) * Math.min(1, dt * 7);
}
function parNpc(kind, x, y, face, arm, s){
  ctx.save(); ctx.translate(x, y); ctx.scale(face > 0 ? -s : s, s);
  if(kind === 'mom') famMom(0, 0, game.time, arm); else famDad(0, 0, game.time, arm);
  ctx.restore();
}
var PR_NAMES = ['ДВОР', 'ПРИХОЖАЯ', 'ГОСТИНАЯ', 'КУХНЯ', 'МАСТЕРСКАЯ ПАПЫ', 'ТВОЯ ДЕТСКАЯ'];
var PR_LAB = {snow: '⛄ Снеговик', feed: '🐦 Кормушка', sled: '🛷 Покататься на санках', coat: '🧥 Вешалка', mirror: '🪞 Зеркало', photo: '🖼 Семейные фото', door: '🚪 Попрощаться и уехать', fire: '🔥 Погреться у камина', sofa: '🛋 Отдохнуть на диване', tv: '📺 Телевизор', books: '📚 Книжный шкаф', fridge: '🧊 Холодильник', mom: '💛 Поговорить с мамой', table: '🥧 Сесть за стол', kwin: '🪟 Выглянуть в окно', dad: '🔨 Поговорить с папой', guitar: '🎸 Старая гитара', tools: '🧰 Инструменты', bed: '🛏 Старая кроватка', trophy: '🏆 Кубки и грамоты', toys: '🐭 Игрушки', desk: '✏ Детские рисунки'};
var PRY0 = 40, PRVW = 460;
function parOK(){ return game.phase === 'cut' && CUT && CUT.kind === 'parents' && !CUT.busy && !CUT.out && !CUT.tw && CUT.fade < .5 && !KP.open; }
function parRoom(){ return Math.max(0, Math.min(PRN - 1, Math.floor(CUT.hx / PRW))); }
function parRoomGo(d){ if(!parOK()) return; var r = Math.max(0, Math.min(PRN - 1, parRoom() + d)); CUT.tx = r * PRW + (r === 0 ? 120 : 180); CUT.pend = null; }
function parNear(){
  var c = CUT, os = parObjs(), best = null, bd = 1e9, i;
  for(i = 0; i < os.length; i++){ var d = Math.abs(c.hx - os[i].cx); if(d < 62 && d < bd){ bd = d; best = os[i]; } }
  return best;
}
function parSyncUI(){
  var c = CUT, n = game.needs, room = parRoom(), key = room + '|' + Math.round(n.hunger) + '|' + Math.round(n.thirst) + '|' + Math.round(n.fatigue) + '|' + Math.round(TAM().mood) + '|' + game.money + '|' + (c.busy ? 1 : 0), i;
  $('homeui').style.display = (c.out || c.kind !== 'parents') ? 'none' : 'block'; $('hren').style.display = 'none'; if($('hpl')) $('hpl').style.display = 'none'; if($('hbon')) $('hbon').style.display = 'none';
  $('hpanel').style.visibility = (c.busy || c.tw) ? 'hidden' : 'visible';
  if(key !== c.uiKey){
    c.uiKey = key;
    var tv = tamVals(), rows = [['🍗', 'ГОЛОД', tv.food], ['💧', 'ЖАЖДА', tv.water], ['😴', 'ЭНЕРГИЯ', tv.energy], ['🧼', 'ГИГИЕНА', tv.clean], ['😺', 'НАСТР.', tv.mood], ['❤', 'ЗДОРОВЬЕ', tv.hp]], html = '';
    rows.forEach(function(r){ var vv = Math.round(r[2]); html += '<div class="nrow' + (vv < 20 ? ' crit' : '') + '"><span>' + r[0] + '</span><b>' + r[1] + '</b><div class="nbar"><i style="width:' + vv + '%;background:' + tamCol(vv) + '"></i></div></div>'; });
    $('hneeds').innerHTML = html;
    var dh = ''; for(i = 0; i < PRN; i++) dh += '<i class="' + (i === room ? 'on' : '') + '"></i>'; $('hdots').innerHTML = dh; $('hnl').style.opacity = room > 0 ? 1 : .35; $('hnr').style.opacity = room < PRN - 1 ? 1 : .35;
    $('hroomlbl').textContent = PR_NAMES[room];
    var dc = dreamCost(), pc = dreamPct();
    $('hdream').innerHTML = '<div style="font-size:.8em;color:#c8b898">🎮 МЕЧТА</div><div style="font-size:.78em;color:#ffd890">PS5 + GTA 6</div><div class="nbar" style="margin:.2em 0"><i style="width:' + pc + '%;background:#c87838"></i></div><div style="font-size:.78em;color:#f0e4c8">' + Math.min(game.money, dc) + '/' + dc + ' ◈</div>';
  }
  var o = c.busy ? null : parNear(), lab = o ? (o.id === 'table' && c.dined ? '🥧 Ещё кусочек' : PR_LAB[o.id] || '') : '', hb = $('hact');
  if(lab !== c.lab){ c.lab = lab; hb.textContent = lab; hb.style.display = lab ? 'block' : 'none'; }
  c.nearO = o;
}
(function(){
  var pd = null;
  function inView(e){ var r = cv.getBoundingClientRect(), sy = (e.clientY - r.top) * H / r.height; return sy >= HV_T && sy <= HV_T + HV_H; }
  cv.addEventListener('pointerdown', function(e){ if(!parOK() || !inView(e)) return; pd = {x: e.clientX, y: e.clientY}; });
  cv.addEventListener('pointerup', function(e){
    if(!pd) return; var s = pd; pd = null; if(!parOK()) return;
    var dx = e.clientX - s.x, dy = e.clientY - s.y;
    if(Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4){ parRoomGo(dx < 0 ? 1 : -1); return; }
    if(Math.abs(dx) > 16 || Math.abs(dy) > 16) return;
    var c = CUT, r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width, sy = (e.clientY - r.top) * H / r.height, wx = c.cam + px / HV_SC, py = (sy - HV_T) / HV_SC + PRY0, os = parObjs(), i;
    for(i = 0; i < os.length; i++){ var h = os[i].hit; if(wx >= h[0] - 8 && wx <= h[2] + 8 && py >= h[1] - 8 && py <= h[3] + 8){ c.tx = os[i].cx; c.pend = os[i]; if(Math.abs(c.hx - os[i].cx) < 4){ c.tx = null; c.pend = null; os[i].act(); } return; } }
    c.tx = Math.max(30, Math.min(PRWORLD - 30, wx)); c.pend = null;
  });
  try{
    $('hnl').addEventListener('click', function(){ if(parOK()){ au(); parRoomGo(-1); } });
    $('hnr').addEventListener('click', function(){ if(parOK()){ au(); parRoomGo(1); } });
    $('hact').addEventListener('click', function(){ if(parOK() && CUT.nearO){ au(); sClick(); var o = CUT.nearO; CUT.tx = null; CUT.pend = null; o.act(); } });
  }catch(e){}
})();
