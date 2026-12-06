/* ===================== ВТОРОЙ ЭТАЖ ТЦ: эскалатор, кинотеатр, магазины ===================== */
var ESCX = 1730;
var SHOPS2 = [
  {id: 'cinema', f2: true, n: 'МУРВИ-ПЛЕКС', ic: '🎬', bg: '#1b1034', fg: '#ffd870', glow: '200,160,255', wall: '#e4dcee', floor: '#b0a4c4'},
  {id: 'books', f2: true, n: 'МУР·КНИГА', ic: '📚', bg: '#2c5a3a', fg: '#fff6dc', glow: '190,255,205', wall: '#ece6d4', floor: '#c4bca0'},
  {id: 'toys', f2: true, n: 'ПУШИСТИК', ic: '🧸', bg: '#e0508a', fg: '#ffffff', glow: '255,170,210', wall: '#f4e4ea', floor: '#d8b8c4'},
  {id: 'sushi', f2: true, n: 'РЫБА-СЭН', ic: '🍣', bg: '#c8281e', fg: '#fff6dc', glow: '255,140,120', wall: '#efe2d6', floor: '#c8b4a0'},
  {id: 'spa', f2: true, n: 'МУР·СПА', ic: '🧖', bg: '#2a7a8a', fg: '#f0ffff', glow: '160,240,255', wall: '#e2eef0', floor: '#a8c4cc'}
];
var SHOP2D = {
  books: {t: '📚 МУР·КНИГА', say: 'Добро пожаловать в «МУР·КНИГУ»! Тут пахнет бумагой и уютом.', items: [
    {n: 'Сказки Мурлыки', ic: '📖', d: 'добрые сказки на ночь', p: 25, mood: 12, min: 25, say: 'Прочёл на одном дыхании. Мур!'},
    {n: 'Как поймать лазерную точку', ic: '📘', d: 'пособие для охотников', p: 40, mood: 18, min: 30, say: 'Теперь я знаю все секреты точки!'},
    {n: 'Комикс «Паук-Кот»', ic: '🕷️', d: 'тот самый герой в картинках', p: 30, mood: 16, min: 20, say: 'Круто! В кино было не хуже.'},
    {n: 'Детектив «Пропавший клубок»', ic: '🕵️', d: 'кто же украл клубок?', p: 35, mood: 15, min: 40, say: 'Это был дворецкий-пёс! Так и знал.'},
    {n: '100 рыбных блюд', ic: '🍳', d: 'картинки такие вкусные', p: 55, mood: 10, hunger: 4, min: 25, say: 'Слюнки текут... Мур!'}
  ]},
  toys: {t: '🧸 ПУШИСТИК', say: 'Игрушки для котиков! Выбирай, поиграем прямо здесь.', items: [
    {n: 'Мячик', ic: '⚽', d: 'прыгучий — гоняй по ТЦ', p: 15, mood: 8, fatigue: 3, ball: 1, min: 10, say: 'Мячик! Пинаем его по залу!'},
    {n: 'Мышка на верёвочке', ic: '🐭', d: 'шуршит и убегает', p: 20, mood: 10, fatigue: 3, min: 12, say: 'Поймал! Не убежишь, мышка.'},
    {n: 'Плюшевая рыбка', ic: '🐟', d: 'мягкая, как облако', p: 28, mood: 12, min: 10, say: 'Какая мягкая! Мур-р-р.'},
    {n: 'Лазерная указка', ic: '🔴', d: 'красная точка — бежим!', p: 35, mood: 16, fatigue: 5, min: 15, say: 'Точка! Где точка?! Лови-лови!'},
    {n: 'Шуршащий туннель', ic: '🌀', d: 'ползай и прячься', p: 45, mood: 20, fatigue: 6, min: 20, say: 'Ура, туннель! Я невидимка!'}
  ]},
  sushi: {t: '🍣 РЫБА-СЭН', say: 'Свежайшая рыба! Садись, перекуси, мур.', items: [
    {n: 'Нигири с тунцом', ic: '🍣', d: 'лёгкий перекус', p: 22, hunger: -20, min: 8, say: 'Вкусно! Тунец — моя любовь.'},
    {n: 'Ролл с лососем', ic: '🍙', d: 'сытный и нежный', p: 30, hunger: -30, thirst: 3, min: 10, say: 'Ролл — просто сказка!'},
    {n: 'Рыбные шарики', ic: '🥟', d: 'горячие, с соусом', p: 25, hunger: -25, min: 10, say: 'Ням-ням! Ещё бы пару штук.'},
    {n: 'Мисо-суп', ic: '🍲', d: 'согреет и напоит', p: 15, hunger: -10, thirst: -12, min: 8, say: 'Тёплый супчик. Мур.'},
    {n: 'Зелёный чай', ic: '🍵', d: 'утоляет жажду', p: 10, thirst: -15, min: 6, say: 'Аромат — прелесть.'},
    {n: 'Сет «Рыбный пир»', ic: '🍱', d: 'много всего сразу', p: 70, hunger: -60, thirst: -10, mood: 8, min: 25, say: 'Пир горой! Я наелся, мур.'}
  ]},
  spa: {t: '🧖 МУР·СПА', say: 'Добро пожаловать в «МУР·СПА». Расслабься, мур-р.', items: [
    {n: 'Ванночка для лапок', ic: '🛁', d: 'тёплая водичка и пена', p: 25, dirt: -30, mood: 6, min: 20, say: 'Лапки чистые и мягкие!'},
    {n: 'Груминг и расчёска', ic: '🪮', d: 'шёрстка заблестит', p: 35, dirt: -35, mood: 10, min: 25, say: 'Я самый красивый кот в ТЦ!'},
    {n: 'Массаж', ic: '💆', d: 'снимает усталость', p: 45, fatigue: -25, mood: 10, min: 30, say: 'Мурр... как хорошо.'},
    {n: 'Валериановая сауна', ic: '🌿', d: 'жарко и весело', p: 60, fatigue: -20, dirt: -15, mood: 18, min: 40, say: 'Валерьянка! Хи-хи-мур!'},
    {n: 'Полный СПА-день', ic: '✨', d: 'ванна, массаж, груминг', p: 110, dirt: -60, fatigue: -40, mood: 20, min: 90, say: 'Я как новенький! Мур-р-р.'}
  ]},
  pop: {t: '🍿 ПОПКОРН-ТЕЛЕЖКА', say: 'Свежий попкорн! Тёплый, хрустящий.', items: [
    {n: 'Маленький попкорн', ic: '🍿', d: 'хрум-хрум', p: 12, hunger: -8, thirst: 2, min: 4, say: 'Хрустит! Мур.'},
    {n: 'Большое ведро', ic: '🍿', d: 'на целый сеанс', p: 20, hunger: -16, thirst: 4, min: 6, say: 'Целое ведро! Вот это да.'},
    {n: 'Лимонад', ic: '🥤', d: 'пузырьки в носу', p: 10, thirst: -14, min: 3, say: 'Пузырьки щекочут нос!'},
    {n: 'Сладкая вата', ic: '🍭', d: 'облако на палочке', p: 14, hunger: -6, mood: 4, min: 4, say: 'Сладкая-пресладкая!'}
  ]}
};
var FILMS = [
  {n: 'ПАУК-КОТ', ic: '🕷️', d: 'супергеройский боевик · ~2 мин', p: 40, len: 134, k: 'spider', mood: 28},
  {n: 'КОСМО-МУР', ic: '🚀', d: 'космическое приключение · ~1 мин', p: 35, len: 52, k: 'space', mood: 22}
];
function mlFxText(it){
  var a = [];
  if(it.mood) a.push('настроение'); if(it.hunger < 0) a.push('сытость'); if(it.thirst < 0) a.push('жажда'); if(it.dirt < 0) a.push('чистота'); if(it.fatigue < 0) a.push('бодрость');
  return a.length ? ' · +' + a.join(', +') : '';
}
function mlGoShop2(b){
  var S = ML; if(b.id === 'cinema'){ mlCinemaMenu(); return; }
  mlSay(SHOP2D[b.id].say, 3.4); mlShop2View(b.id);
}
function mlPopMenu(){ mlSay(SHOP2D.pop.say, 3); mlShop2View('pop'); }
function mlShop2View(key, note){
  var D = SHOP2D[key], h = '<div class="smh"><b>' + D.t + '</b><span>◈ ' + game.money + '</span><button class="smx" id="mlb">✕</button></div>';
  if(note) h += '<div class="smt" style="color:#ffd870">' + note + '</div>';
  D.items.forEach(function(it, i){
    var no = game.money < it.p;
    h += '<div class="smr"><div class="smrn">' + it.ic + ' ' + it.n + '<small>' + it.d + mlFxText(it) + '</small></div><button class="bt p" style="width:auto;margin:0;font-size:.85em;padding:.4em .7em"' + (no ? ' disabled' : '') + ' data-d="' + i + '">' + it.p + ' ◈</button></div>';
  });
  mlOpen(h); $('mlb').onclick = function(){ au(); mlClose(); };
  $('mlp').querySelectorAll('[data-d]').forEach(function(bt){ bt.onclick = function(){ mlShop2Buy(key, +bt.getAttribute('data-d')); }; });
}
function mlShop2Buy(key, i){
  var S = ML, it = SHOP2D[key].items[i]; if(!it || game.money < it.p) return; au(); homeInit();
  game.money -= it.p; var n = game.needs, tm = TAM(), q;
  ['hunger', 'thirst', 'fatigue', 'dirt'].forEach(function(k){ if(it[k]) n[k] = cl01(n[k] + it[k]); });
  if(it.mood){ tm.mood = cl01(tm.mood + it.mood); tm.lastCare = tamT(); }
  if(it.min) game.clock = Math.min(1499, game.clock + it.min);
  if(it.ball && S.balls) S.balls.push({x: Math.min(MLW - 60, S.hx + 36), y: Math.max(MLY0 + 10, Math.min(MLY1 - 10, S.hy + 8)), vx: 70, vy: -20, c: ['#e8506a', '#4a9ae8', '#f0c030', '#58c878'][Math.floor(Math.random() * 4)]});
  if(it.mood) for(q = 0; q < 3; q++) S.fx2.push({x: S.hx + (q - 1) * 14, y: S.hy - 70 - q * 8, t: 1.6, ph: q * 2});
  topBar(); save(); tone(880, .1, 'triangle', .05); setTimeout(function(){ tone(1180, .14, 'triangle', .04); }, 100);
  mlSay(it.say || 'Спасибо за покупку!', 3.4); mlShop2View(key, it.n + ' — куплено!');
}
/* --- кинотеатр --- */
function mlCinemaMenu(){
  var S = ML, pp = 18, h = '<div class="smh"><b>🎬 МУРВИ-ПЛЕКС</b><span>◈ ' + game.money + '</span><button class="smx" id="mlb">✕</button></div>';
  mlSay('Добро пожаловать в «МУРВИ-ПЛЕКС»! Выбирай сеанс.', 3.4);
  FILMS.forEach(function(f, i){
    var no = game.money < f.p + (S.cinPop ? pp : 0);
    h += '<div class="smr"><div class="smrn">' + f.ic + ' ' + f.n + '<small>' + f.d + ' · +настроение</small></div><button class="bt p" style="width:auto;margin:0;font-size:.85em;padding:.4em .7em"' + (no ? ' disabled' : '') + ' data-f="' + i + '">БИЛЕТ ' + f.p + ' ◈</button></div>';
  });
  h += '<button class="bt" id="mlpop">🍿 Попкорн к сеансу (+' + pp + ' ◈): ' + (S.cinPop ? 'ДА ✔' : 'нет') + '</button><div class="smt">Из зала можно выйти в любой момент. Время идёт, пока смотришь.</div>';
  mlOpen(h); $('mlb').onclick = function(){ au(); mlClose(); };
  $('mlpop').onclick = function(){ au(); S.cinPop = !S.cinPop; mlCinemaMenu(); };
  $('mlp').querySelectorAll('[data-f]').forEach(function(bt){ bt.onclick = function(){ var f = FILMS[+bt.getAttribute('data-f')], cost = f.p + (S.cinPop ? pp : 0); if(game.money < cost) return; au(); game.money -= cost; topBar(); save(); mlCinemaGo(f, !!S.cinPop); }; });
}
function mlCinemaGo(f, pop){
  var S = ML; S.cin = {f: f, t: 0, pop: pop, eatT: 3, done: false, ph: 0}; S.kitS = []; mlClose(); mlGo('cinema', 180, 560, 1);
  tone(330, .15, 'triangle', .05); setTimeout(function(){ tone(494, .2, 'triangle', .04); }, 140);
  mlSay('Свет гаснет... Начинается «' + f.n + '»!', 3.6);
}
function mlLeaveCinema(){
  var S = ML; if(!S || S.sc !== 'cinema') return; var d = S.cin && S.cin.done; S.cin = null;
  mlGo('hall', mlHallX(SHOPS2[0]), 424, 1); mlSay(d ? 'Отличное кино! Хочу ещё.' : 'Вышел до конца сеанса... ну ладно.', 3.2);
}
function mlCinemaUpd(S, dt){
  var C = S.cin; if(!C) return; homeInit(); var tm = TAM(), n = game.needs;
  if(C.t < C.f.len){
    C.t += dt; tm.mood = cl01(tm.mood + C.f.mood / C.f.len * dt); tm.lastCare = tamT(); n.fatigue = cl01(n.fatigue - .15 * dt);
    if(C.pop && C.t < C.f.len * .85){ C.eatT -= dt; if(C.eatT <= 0){ C.eatT = 3 + Math.random() * 2; n.hunger = cl01(n.hunger - 2.2); n.thirst = cl01(n.thirst + .7); tone(700 + Math.random() * 300, .03, 'square', .02); } }
  } else if(!C.done){ C.done = true; mlSay('Титры! Вот это было кино, мур.', 4); tone(660, .12, 'triangle', .05); setTimeout(function(){ tone(880, .2, 'triangle', .04); }, 120); }
}
var CIN_COL = ['#2a2a34', '#b87a34', '#7a7a88', '#3a3248', '#d8c8a8', '#5a3a2a'];
function mlRenderCinema(S){
  var C = S.cin, t = game.time, i, j, g, ry = [418, 466, 518, 574], sc = [.78, .88, 1, 1.12], rem;
  g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120c1c'); g.addColorStop(1, '#241630'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for(i = 0; i < 2; i++){ var cxs = i ? W - 22 : 0; ctx.fillStyle = '#7a1424'; ctx.fillRect(cxs, 0, 22, 420); for(j = 0; j < 4; j++){ R('rgba(0,0,0,.28)', cxs + 3 + j * 5, 0, 2, 420); R('rgba(255,255,255,.07)', cxs + 5 + j * 5, 0, 1, 420); } }
  R('#08060c', 30, 44, 300, 322); R('#1c1424', 33, 47, 294, 316);
  var Td = C ? Math.min(C.t, C.f.len - .02) : 0;
  ctx.save(); ctx.beginPath(); ctx.rect(38, 52, 284, 302); ctx.clip(); ctx.translate(38, 52); ctx.scale(284 / 49, 302 / 52);
  if(C && C.f.k === 'space') drawSpace(0, 0, 49, 52, Td); else drawMovie(0, 0, 49, 52, true, Td);
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.beginPath(); ctx.moveTo(150, 640); ctx.lineTo(210, 640); ctx.lineTo(300, 366); ctx.lineTo(60, 366); ctx.closePath(); ctx.fill();
  smt(C ? C.f.n : '', 180, 28, 13, '#ffd870');
  if(C){ rem = Math.max(0, Math.ceil(C.f.len - C.t)); smt(C.done ? 'СЕАНС ОКОНЧЕН' : 'осталось ' + Math.floor(rem / 60) + ':' + (rem % 60 < 10 ? '0' : '') + (rem % 60), 180, 380, 8, '#b8a8d8'); }
  for(i = 0; i < 4; i++){
    var s = sc[i], y = ry[i];
    for(j = 0; j < 7; j++){
      var sx = 180 + (j - 3) * 46 * s, hero = (i === 2 && j === 3), occ = ((i * 7 + j * 13 + 3) % 5) < 2;
      if(hero || occ){
        var col = hero ? '#e8964a' : CIN_COL[(i * 5 + j * 3) % CIN_COL.length], bob = hero ? 0 : Math.sin(t * .8 + i + j * 1.7) * .8, hy = y - 36 * s + bob;
        ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(sx, y - 12 * s, 14 * s, 14 * s, 0, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(sx, hy, 11 * s, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(sx - 10 * s, hy - 4 * s); ctx.lineTo(sx - 8 * s, hy - 17 * s); ctx.lineTo(sx - 1 * s, hy - 9 * s); ctx.fill();
        ctx.beginPath(); ctx.moveTo(sx + 10 * s, hy - 4 * s); ctx.lineTo(sx + 8 * s, hy - 17 * s); ctx.lineTo(sx + 1 * s, hy - 9 * s); ctx.fill();
        if(hero){ ctx.fillStyle = '#c8783a'; ctx.beginPath(); ctx.moveTo(sx - 8 * s, hy - 6 * s); ctx.lineTo(sx - 7 * s, hy - 13 * s); ctx.lineTo(sx - 3 * s, hy - 8 * s); ctx.fill(); ctx.beginPath(); ctx.moveTo(sx + 8 * s, hy - 6 * s); ctx.lineTo(sx + 7 * s, hy - 13 * s); ctx.lineTo(sx + 3 * s, hy - 8 * s); ctx.fill(); }
        ctx.fillStyle = 'rgba(130,170,255,' + (.12 + .05 * Math.sin(t * 7 + j)) + ')'; ctx.beginPath(); ctx.arc(sx, hy, 11 * s, 0, 7); ctx.fill();
      }
      OB(sx - 19 * s, y - 28 * s, 38 * s, 32 * s, '#5a1a2a', 5 * s); R('rgba(255,255,255,.10)', sx - 17 * s, y - 26 * s, 34 * s, 3 * s); R('#3a0e18', sx - 24 * s, y - 14 * s, 5 * s, 18 * s); R('#3a0e18', sx + 19 * s, y - 14 * s, 5 * s, 18 * s);
    }
  }
  g = ctx.createLinearGradient(0, 366, 0, 640); g.addColorStop(0, 'rgba(140,170,255,' + (.10 + .04 * Math.sin(t * 9)) + ')'); g.addColorStop(1, 'rgba(140,170,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 366, W, 274);
  if(C && C.pop){ smt('🍿', 40, 612, 24, '#fff'); }
  if(S.sayT > 0 && S.say) speechBubble(180, 452, S.say, Math.min(1, S.sayT * 2));
}
/* --- эскалатор --- */
function mlRide(){
  var S = ML; if(!S || S.ride) return; mlClose(); S.sit = null; S.tg = null; S.joy = null; var up = S.fl !== 2;
  S.ride = {t: 0, up: up, ox: S.hx, oy: S.hy, a: 1}; tone(440, .1, 'triangle', .04); mlSay(up ? 'Едем на второй этаж!' : 'Едем вниз!', 2);
}
function mlRideUpd(S, dt){
  var Rd = S.ride, x0 = ESCX - 70, y0 = 346, dx = 140, dy = -150, u, p0, p1, up;
  Rd.t += dt;
  if(Rd.t < .3){ Rd.a = 1 - Rd.t / .3; S.hx = Rd.ox; S.hy = Rd.oy; }
  else{
    p0 = Rd.up ? {x: x0, y: y0} : {x: x0 + dx, y: y0 + dy}; p1 = Rd.up ? {x: x0 + dx, y: y0 + dy} : {x: x0, y: y0};
    Rd.a = Math.min(1, (Rd.t - .3) / .3); u = Math.max(0, Math.min(1, (Rd.t - .6) / 1.8));
    S.hx = p0.x + (p1.x - p0.x) * u; S.hy = p0.y + (p1.y - p0.y) * u - 3; S.face = 1;
  }
  S.walk = false; S.cam += (Math.max(0, Math.min(mlW() - 360, ESCX - 180)) - S.cam) * Math.min(1, dt * 5);
  if(Rd.t >= 2.4){ up = Rd.up; S.ride = null; S.fl = up ? 2 : 1; mlGo('hall', ESCX - 20, 472, -1); mlSay(up ? 'Второй этаж! Тут кино, книги, игрушки и суши.' : 'Первый этаж. Снова внизу!', 3.6); }
}
function mlEscalator(x, t, S){
  var f2 = S.fl === 2, k, N = 14, x0 = x - 70, y0 = 346, dx = 140, dy = -150, ph = (f2 ? -1 : 1) * t * 3.2, near = S.near && S.near.k === 'esc', u, sx, sy;
  R('#14101a', x - 92, 120, 184, 232); R('#1e1828', x - 88, 124, 176, 228); R('rgba(255,240,200,.08)', x - 88, 124, 176, 40);
  ctx.fillStyle = '#2c2838'; ctx.beginPath(); ctx.moveTo(x0 - 8, y0 + 6); ctx.lineTo(x0 + dx + 8, y0 + dy + 6); ctx.lineTo(x0 + dx + 8, 352); ctx.lineTo(x0 - 8, 352); ctx.closePath(); ctx.fill();
  for(k = 0; k < N; k++){ u = (((k + ph) / N) % 1 + 1) % 1; sx = x0 + u * dx; sy = y0 + u * dy; R('#d4d4e0', sx - 7, sy - 3, 14, 3); R('#8a8aa0', sx - 7, sy, 14, 3); R('#5a5670', sx - 7, sy + 3, 14, 3); }
  ctx.strokeStyle = '#14101a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 - 6, y0 - 46); ctx.lineTo(x0 + dx + 6, y0 + dy - 46); ctx.stroke();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2; ctx.setLineDash([5, 9]); ctx.lineDashOffset = -(f2 ? -1 : 1) * t * 22; ctx.beginPath(); ctx.moveTo(x0 - 6, y0 - 46); ctx.lineTo(x0 + dx + 6, y0 + dy - 46); ctx.stroke(); ctx.restore();
  ctx.fillStyle = 'rgba(170,215,240,.14)'; ctx.beginPath(); ctx.moveTo(x0 - 6, y0 - 44); ctx.lineTo(x0 + dx + 6, y0 + dy - 44); ctx.lineTo(x0 + dx + 6, y0 + dy + 4); ctx.lineTo(x0 - 6, y0 + 4); ctx.closePath(); ctx.fill();
  R('#4a4660', x0 - 10, y0 - 50, 6, 58); R('#4a4660', x0 + dx + 4, y0 + dy - 50, 6, 58);
  R('#9a96ac', x0 - 28, y0 + 2, 32, 6); R('#9a96ac', x0 + dx - 4, y0 + dy + 2, 32, 6);
  R('#14101a', x - 62, 90, 124, 26); R('#1e8a4a', x - 60, 92, 120, 22); smt('ЭСКАЛАТОР ' + (f2 ? '▼ 1' : '▲ 2'), x, 103, 9, '#f4fff0'); GL(x, 103, 70, .12, '120,255,170');
  if(near && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(x - 92, 86, 184, 270, 8); ctx.stroke(); ctx.restore(); }
}
/* --- витрины и декор второго этажа --- */
function mlWin2(b, cx, t){
  [cx - 72, cx + 72].forEach(function(wx, side){
    var y = 160, k, r, cols = ['#c8281e', '#e8c050', '#3a6ab0', '#34a060', '#e0508a', '#f4ecd8'];
    if(b.id === 'cinema'){
      R(side ? '#1a5a8a' : '#c8202a', wx - 22, y + 14, 44, 122); R('rgba(255,255,255,.2)', wx - 22, y + 14, 44, 6);
      smt(side ? 'КОСМО' : 'ПАУК', wx, y + 34, 11, '#fff'); smt(side ? 'МУР' : 'КОТ', wx, y + 49, 11, '#ffe070');
      if(side){ ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(wx, y + 64); ctx.lineTo(wx - 8, y + 102); ctx.lineTo(wx + 8, y + 102); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#e8503a'; ctx.beginPath(); ctx.moveTo(wx, y + 56); ctx.lineTo(wx - 5, y + 68); ctx.lineTo(wx + 5, y + 68); ctx.fill(); ctx.fillStyle = 'rgba(255,200,80,.8)'; ctx.beginPath(); ctx.moveTo(wx - 3, y + 102); ctx.lineTo(wx, y + 112 + Math.sin(t * 20) * 3); ctx.lineTo(wx + 3, y + 102); ctx.fill(); }
      else mvCat(wx, y + 92, 3, 0, true);
      smt('СЕГОДНЯ', wx, y + 126, 7, '#ffd870');
    }else if(b.id === 'books'){
      for(r = 0; r < 4; r++){ R('#5a3a22', wx - 27, y + 52 + r * 42, 54, 4); for(k = 0; k < 7; k++){ var bh = 14 + (k * 5 + r * 3) % 8; R(cols[(k + r * 2) % 6], wx - 25 + k * 7.4, y + 52 + r * 42 - bh, 6, bh); } }
    }else if(b.id === 'toys'){
      if(side){ ctx.fillStyle = '#c8884a'; ctx.beginPath(); ctx.ellipse(wx, y + 122, 20, 24, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(wx, y + 82, 17, 0, 7); ctx.arc(wx - 14, y + 68, 7, 0, 7); ctx.arc(wx + 14, y + 68, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#e8c090'; ctx.beginPath(); ctx.ellipse(wx, y + 88, 8, 6, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#222'; ctx.fillRect(wx - 7, y + 78, 3, 3); ctx.fillRect(wx + 4, y + 78, 3, 3); ctx.fillRect(wx - 2, y + 85, 4, 3); R('#e0508a', wx - 10, y + 100, 20, 5); }
      else for(k = 0; k < 4; k++){ var bx = wx - 18 + k * 12, by = y + 60 + Math.sin(t * 1.5 + k) * 4; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx, by + 16); ctx.lineTo(wx, y + 150); ctx.stroke(); ctx.fillStyle = cols[(k + 1) % 5]; ctx.beginPath(); ctx.ellipse(bx, by, 10, 13, 0, 0, 7); ctx.fill(); R('rgba(255,255,255,.35)', bx - 4, by - 8, 3, 6); }
    }else if(b.id === 'sushi'){
      if(side){ for(k = 0; k < 6; k++) R(k % 2 ? '#f4ecd8' : '#c8281e', wx - 26 + k * 9, y + 30, 8, 70); ctx.fillStyle = '#c8281e'; ctx.beginPath(); ctx.arc(wx, y + 118, 15, 0, 7); ctx.fill(); R('#e0b060', wx - 15, y + 112, 30, 3); GL(wx, y + 118, 36, .2, '255,120,90'); }
      else{ R('#2a2230', wx - 28, y + 100, 56, 16); for(k = 0; k < 3; k++){ var px = wx - 28 + (((t * 14 + k * 20) % 60)); ctx.fillStyle = '#f4f4f0'; ctx.beginPath(); ctx.ellipse(px, y + 106, 10, 3, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f4ecd8'; ctx.fillRect(px - 5, y + 99, 10, 5); ctx.fillStyle = k % 2 ? '#f08a4a' : '#e84a4a'; ctx.fillRect(px - 5, y + 97, 10, 3); } }
    }else{
      if(side){ for(k = 0; k < 5; k++){ ctx.fillStyle = k % 2 ? '#2f7a3a' : '#4f9a50'; ctx.beginPath(); ctx.ellipse(wx - 14 + k * 7, y + 100 - (k % 3) * 8, 5, 24, -.5 + k * .25, 0, 7); ctx.fill(); } R('#f4ecd8', wx - 20, y + 120, 40, 8); R('#e8dcc8', wx - 20, y + 128, 40, 8); }
      else{ ctx.fillStyle = '#8a8a96'; for(k = 0; k < 3; k++){ ctx.beginPath(); ctx.ellipse(wx, y + 126 - k * 11, 20 - k * 5, 6, 0, 0, 7); ctx.fill(); } R('#f4ecd8', wx - 4, y + 78, 8, 20); ctx.fillStyle = 'rgba(255,200,80,' + (.7 + .3 * Math.sin(t * 9)) + ')'; ctx.beginPath(); ctx.ellipse(wx, y + 72, 3, 6, 0, 0, 7); ctx.fill(); GL(wx, y + 74, 30, .2, '255,190,90'); }
    }
  });
}
function mlVitrine2(b, x, base, t, nf, side){
  var ic = {cinema: ['🍿', '🎟️'], books: ['📕', '📗'], toys: ['🧸', '🎈'], sushi: ['🍣', '🍵'], spa: ['🕯️', '🧴']}[b.id][side];
  FS(x, base + 2, 70, 11); R('#14101a', x - 24, base - 22, 48, 22); R(b.bg, x - 22, base - 20, 44, 17); R('rgba(255,255,255,.2)', x - 22, base - 20, 44, 1.5);
  smt(ic, x, base - 50 + Math.sin(t * 2 + side) * 2.5, 30, '#fff'); GL(x, base - 50, 40, .10 + .05 * nf, b.glow);
}
function mlStatue(x, y, t){
  var k;
  FS(x, y + 16, 124, 18); ctx.fillStyle = '#7a6a8a'; ctx.beginPath(); ctx.ellipse(x, y + 8, 56, 16, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#3c7c40'; ctx.beginPath(); ctx.ellipse(x, y, 56, 16, 0, 0, 7); ctx.fill();
  for(k = 0; k < 16; k++){ ctx.fillStyle = ['#e8506a', '#f0c030', '#f4f4f4', '#c070e0'][k % 4]; ctx.beginPath(); ctx.arc(x + Math.cos(k * .8) * (30 + (k % 3) * 8), y + Math.sin(k * .8) * (7 + (k % 3) * 2), 2.4, 0, 7); ctx.fill(); }
  R('#c8c0d8', x - 18, y - 24, 36, 24); R('#e8e0f4', x - 18, y - 24, 4, 24); R('#a8a0b8', x - 22, y - 28, 44, 6);
  ctx.fillStyle = '#e8c050'; ctx.beginPath(); ctx.ellipse(x, y - 48, 13, 18, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x, y - 72, 10, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 10, y - 76); ctx.lineTo(x - 8, y - 89); ctx.lineTo(x - 1, y - 80); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 10, y - 76); ctx.lineTo(x + 8, y - 89); ctx.lineTo(x + 1, y - 80); ctx.fill();
  ctx.strokeStyle = '#e8c050'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 11, y - 34); ctx.quadraticCurveTo(x + 32, y - 40, x + 24, y - 62 + Math.sin(t * 2) * 3); ctx.stroke();
  ctx.fillStyle = '#7a5a10'; ctx.fillRect(x - 5, y - 74, 3, 3); ctx.fillRect(x + 3, y - 74, 3, 3);
  for(k = 0; k < 4; k++){ ctx.globalAlpha = .4 + .5 * Math.max(0, Math.sin(t * 3 + k * 1.7)); smt('✦', x + [-26, 24, -16, 30][k], y - 90 + [6, -4, 22, 14][k], 9, '#fff2a0'); } ctx.globalAlpha = 1;
  GL(x, y - 56, 70, .10, '255,220,120');
}
function mlPopCart(x, y, t){
  var k;
  FS(x, y + 4, 100, 12); R('#2a1a10', x - 40, y - 96, 4, 70); R('#2a1a10', x + 36, y - 96, 4, 70);
  for(k = 0; k < 8; k++){ R(k & 1 ? '#f4eadc' : '#c8281e', x - 44 + k * 11, y - 98, 11, 14); ctx.fillStyle = k & 1 ? '#f4eadc' : '#c8281e'; ctx.beginPath(); ctx.arc(x - 38.5 + k * 11, y - 84, 5.5, 0, 3.2); ctx.fill(); }
  R('#14101a', x - 32, y - 120, 64, 20); R('#c8281e', x - 30, y - 118, 60, 16); smt('ПОПКОРН', x, y - 110, 9, '#fff6dc'); GL(x, y - 108, 60, .14, '255,210,120');
  R('#8a5a2c', x - 40, y - 34, 80, 34); R('#a87a42', x - 40, y - 34, 80, 4); R('rgba(190,230,255,.35)', x - 34, y - 80, 68, 44); R('#e8d890', x - 34, y - 56, 68, 20);
  for(k = 0; k < 16; k++){ var ph = (t * 1.3 + k * .37) % 1; ctx.fillStyle = k % 3 ? '#fff6dc' : '#f4d880'; ctx.beginPath(); ctx.arc(x - 30 + (k * 11) % 60, y - 58 - Math.sin(ph * 3.14) * (8 + (k % 4) * 3), 2.6, 0, 7); ctx.fill(); }
  R('#2a2a2a', x + 8, y - 28, 24, 18); smt('МЕНЮ', x + 20, y - 19, 5, '#f0e8d0');
  ctx.fillStyle = '#14101a'; ctx.beginPath(); ctx.arc(x - 30, y + 2, 7, 0, 7); ctx.arc(x + 30, y + 2, 7, 0, 7); ctx.fill();
}
function mlPanorama(nf, t){
  var sk = mixCol('#bfe4f4', '#1a2448', nf), k;
  R('#14101a', 30, 188, 112, 164); R(sk, 36, 194, 100, 158); R('rgba(255,255,255,.3)', 36, 194, 100, 12);
  for(k = 0; k < 8; k++){ var bh = 34 + (k * 37) % 60; R(mixCol('#6a7a9a', '#0a0e1c', nf), 38 + k * 12, 352 - bh, 11, bh); if(nf > .3 && k % 2) R('#ffe090', 41 + k * 12, 352 - bh + 8, 3, 3); }
  ctx.strokeStyle = '#14101a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(70, 194); ctx.lineTo(70, 352); ctx.moveTo(102, 194); ctx.lineTo(102, 352); ctx.moveTo(36, 270); ctx.lineTo(136, 270); ctx.stroke();
  R('#14101a', 40, 160, 92, 20); R('#2a56a8', 42, 162, 88, 16); smt('ПАНОРАМА ТЦ', 86, 170, 8, '#e8f4ff'); R('#4a3a2a', 36, 352, 104, 6);
}
function mlRail2(X0, XW, t){
  var i, y = 584;
  var g = ctx.createLinearGradient(0, y, 0, 640); g.addColorStop(0, '#10162a'); g.addColorStop(1, '#050810'); ctx.fillStyle = g; ctx.fillRect(X0, y, XW, 64);
  for(i = 0; i < 14; i++){ ctx.globalAlpha = .3 + .4 * Math.abs(Math.sin(t * 1.2 + i)); R('#ffe8a0', X0 + (i * 53 + 11) % XW, y + 8 + (i * 17) % 40, 2, 2); } ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(160,210,240,.12)'; ctx.fillRect(X0, y - 36, XW, 36);
  for(i = Math.floor(X0 / 90) * 90; i < X0 + XW + 90; i += 90) R('#8a8aa0', i - 3, y - 40, 6, 44);
  R('#c8c8d8', X0, y - 42, XW, 4); R('#6a6a80', X0, y - 38, XW, 2); R('#3a3a4a', X0, y, XW, 4);
}
/* --- космический фильм --- */
var SPACE = [[4, 'title'], [8, 'launch'], [10, 'flight'], [12, 'moon'], [8, 'milk'], [7, 'back'], [3, 'end']], SPACE_LEN = 52;
var SPACE_SUB = {
  launch: ['Космодром «Мурзвезда»', 'Мурзик летит за молоком', 'Три... два... один...', 'ПУСК!'],
  flight: ['Звёзды совсем рядом', 'Астероиды! Уворот!', 'Луна уже близко'],
  moon: ['Лунная станция', 'Робот-мышь: «Стой!»', 'Мурзик: «Я с миром»', 'Робот пропускает кота'],
  milk: ['Молочное море!', 'Мур-р-р... вкусно', 'Полную бочку — домой!'],
  back: ['Домой, на Землю', 'Дома ждут котята', 'Все пьют лунное молоко']
};
function mvRocket(cx, cy, s, fl){
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  if(fl){ ctx.fillStyle = '#ff9a2a'; ctx.beginPath(); ctx.moveTo(-3, 9); ctx.lineTo(0, 16 + Math.sin(game.time * 40) * 3); ctx.lineTo(3, 9); ctx.fill(); ctx.fillStyle = '#fff2a0'; ctx.beginPath(); ctx.moveTo(-1.5, 9); ctx.lineTo(0, 12 + Math.sin(game.time * 50) * 2); ctx.lineTo(1.5, 9); ctx.fill(); }
  ctx.fillStyle = '#c8202a'; ctx.beginPath(); ctx.moveTo(-4, 6); ctx.lineTo(-8, 12); ctx.lineTo(-3, 9); ctx.fill(); ctx.beginPath(); ctx.moveTo(4, 6); ctx.lineTo(8, 12); ctx.lineTo(3, 9); ctx.fill();
  ctx.fillStyle = '#f0f0f6'; ctx.beginPath(); ctx.ellipse(0, 0, 4.2, 9.5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#c8202a'; ctx.beginPath(); ctx.moveTo(-3.6, -6); ctx.lineTo(0, -14); ctx.lineTo(3.6, -6); ctx.fill();
  ctx.fillStyle = '#4a9ae8'; ctx.beginPath(); ctx.arc(0, -1, 2.3, 0, 7); ctx.fill(); ctx.fillStyle = '#e8964a'; ctx.beginPath(); ctx.arc(0, -.6, 1.2, 0, 7); ctx.fill();
  ctx.restore();
}
function mvAstro(cx, cy, s, ang){
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang || 0); ctx.scale(s, s);
  ctx.fillStyle = '#8a8a96'; ctx.fillRect(-6, -1, 3, 8);
  ctx.fillStyle = '#f0f0f6'; ctx.beginPath(); ctx.ellipse(0, 3, 4.4, 5.4, 0, 0, 7); ctx.fill(); ctx.fillRect(-3.4, 7.5, 2.6, 2.4); ctx.fillRect(.8, 7.5, 2.6, 2.4);
  ctx.fillStyle = '#e8964a'; ctx.beginPath(); ctx.arc(0, -4, 3.6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-3.4, -6); ctx.lineTo(-2.8, -10); ctx.lineTo(-.6, -7.4); ctx.fill(); ctx.beginPath(); ctx.moveTo(3.4, -6); ctx.lineTo(2.8, -10); ctx.lineTo(.6, -7.4); ctx.fill();
  ctx.fillStyle = '#222'; ctx.fillRect(-2, -4.8, 1.2, 1.6); ctx.fillRect(.8, -4.8, 1.2, 1.6);
  ctx.fillStyle = 'rgba(160,225,255,.28)'; ctx.beginPath(); ctx.arc(0, -4, 5.4, 0, 7); ctx.fill(); ctx.strokeStyle = '#f0f0f6'; ctx.lineWidth = .9; ctx.stroke();
  ctx.restore();
}
function mvRobot(cx, cy, s, eye){
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = '#9aa0ae'; ctx.fillRect(-5, -2, 10, 10); ctx.fillStyle = '#6a7080'; ctx.fillRect(-5, 6, 10, 2); ctx.fillRect(-4, 8, 3, 3); ctx.fillRect(1, 8, 3, 3);
  ctx.fillStyle = '#b8bece'; ctx.fillRect(-5, -10, 10, 8); ctx.beginPath(); ctx.arc(-5, -10, 3, 0, 7); ctx.arc(5, -10, 3, 0, 7); ctx.fill();
  ctx.fillStyle = eye; ctx.fillRect(-3.4, -8, 2.4, 2.4); ctx.fillRect(1, -8, 2.4, 2.4);
  ctx.strokeStyle = '#6a7080'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, -14); ctx.stroke(); ctx.fillStyle = eye; ctx.beginPath(); ctx.arc(0, -14.4, 1, 0, 7); ctx.fill();
  ctx.restore();
}
function drawSpace(x, y, w, h, Tin){
  var T = Tin % SPACE_LEN, acc = 0, sc = SPACE[0], lt = T, i, t = game.time, k, dur, p, cx = x + w / 2, g;
  for(i = 0; i < SPACE.length; i++){ if(T < acc + SPACE[i][0]){ sc = SPACE[i]; lt = T - acc; break; } acc += SPACE[i][0]; }
  k = sc[1]; dur = sc[0]; p = Math.max(0, Math.min(1, lt / dur));
  var X = function(f){ return x + w * f; }, Y = function(f){ return y + h * f; }, cl = function(v){ return Math.max(0, Math.min(1, v)); };
  var stars = function(spd){ for(var q = 0; q < 24; q++){ ctx.fillStyle = 'rgba(255,255,255,' + (.4 + .5 * Math.abs(Math.sin(t * 2 + q))) + ')'; ctx.fillRect(x + (q * 37) % w, y + ((q * 23 + t * spd * (1 + q % 3)) % h), 1, 1); } };
  var ground = function(top){ g = ctx.createLinearGradient(0, top, 0, y + h); g.addColorStop(0, '#9a9aa8'); g.addColorStop(1, '#5a5a68'); ctx.fillStyle = g; ctx.fillRect(x, top, w, y + h - top); ctx.fillStyle = 'rgba(0,0,0,.18)'; for(var q = 0; q < 4; q++){ ctx.beginPath(); ctx.ellipse(X(.15 + q * .25), top + 7 + (q % 2) * 10, 5, 1.8, 0, 0, 7); ctx.fill(); } };
  var earth = function(ex, ey, r){ ctx.fillStyle = '#2a6ac8'; ctx.beginPath(); ctx.arc(ex, ey, r, 0, 7); ctx.fill(); ctx.fillStyle = '#4aa860'; ctx.beginPath(); ctx.ellipse(ex - r * .3, ey - r * .2, r * .4, r * .3, .5, 0, 7); ctx.ellipse(ex + r * .35, ey + r * .3, r * .3, r * .22, -.4, 0, 7); ctx.fill(); };
  if(k === 'title'){
    ctx.fillStyle = '#05060f'; ctx.fillRect(x, y, w, h); stars(8);
    mvRocket(X(.2) + p * w * .6, Y(.76) - p * 8, .8, true);
    smt('КОСМО-МУР', cx, Y(.32), 8.5, '#6ad0ff'); smt('ПРИКЛЮЧЕНИЕ', cx, Y(.48), 4.4, '#ffe070');
  }else if(k === 'launch'){
    g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#e08a4a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#3a3040'; ctx.fillRect(x, Y(.84), w, h); R('#6a6a78', X(.22), Y(.34), 4, Y(.84) - Y(.34)); R('#6a6a78', X(.22), Y(.5), 9, 2); R('#6a6a78', X(.22), Y(.66), 9, 2);
    var lift = p > .55 ? Math.pow((p - .55) / .45, 2) * h * 1.1 : 0, shk = p > .4 ? Math.sin(t * 60) * .5 : 0;
    if(p > .55) for(i = 0; i < 6; i++){ ctx.fillStyle = 'rgba(220,220,230,' + (.6 - i * .08) + ')'; ctx.beginPath(); ctx.arc(X(.55) + (i - 2.5) * 4, Y(.84) - 2 - i * 1.2, 4 + i * .8, 0, 7); ctx.fill(); }
    mvRocket(X(.55) + shk, Y(.68) - lift, 1.1, p > .5);
    if(p < .5) smt(String(3 - Math.floor(p / .5 * 3)), cx, Y(.2), 14, '#ffe070'); else if(p < .65) smt('ПУСК!', cx, Y(.2), 9, '#ff4040');
  }else if(k === 'flight'){
    ctx.fillStyle = '#04050c'; ctx.fillRect(x, y, w, h); stars(40);
    ctx.fillStyle = '#d8d8e0'; ctx.beginPath(); ctx.arc(X(.5), Y(.12), 4 + p * 16, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.beginPath(); ctx.arc(X(.5) - 3, Y(.12) + 2, 2 + p * 3, 0, 7); ctx.arc(X(.5) + 4, Y(.12) - 2, 1.5 + p * 2, 0, 7); ctx.fill();
    for(i = 0; i < 3; i++){ var ax = X(.18 + i * .3 + Math.sin(i * 2) * .06), ay = y + ((p * 2.4 + i * .4) % 1.4 - .2) * h; ctx.fillStyle = '#7a7a88'; ctx.beginPath(); ctx.arc(ax, ay, 3 + i, 0, 7); ctx.fill(); ctx.fillStyle = '#5a5a68'; ctx.fillRect(ax - 1, ay - 1, 1.6, 1.6); }
    mvRocket(X(.5) + Math.sin(p * 11) * 7, Y(.76) + Math.sin(t * 8) * .6, 1.1, true);
  }else if(k === 'moon'){
    ctx.fillStyle = '#05060f'; ctx.fillRect(x, y, w, h); stars(0); earth(X(.16), Y(.2), 6);
    ground(Y(.66));
    ctx.fillStyle = 'rgba(170,190,215,.9)'; ctx.beginPath(); ctx.arc(X(.9), Y(.66), 11, 3.14, 6.28); ctx.fill(); smt('МОЛОКО', X(.9), Y(.6), 3.4, '#2a4a8a');
    var ax2 = X(.1) + cl(p / .3) * w * .3 + (p > .7 ? (p - .7) / .3 * w * .42 : 0), rx = X(.62) + cl((p - .7) / .1) * 11;
    mvRobot(rx, Y(.62), 1, p > .62 ? '#40ff70' : '#ff4040');
    if(p < .7){ R('#e0302a', X(.62) - 8, Y(.58), 1.4, 12); R('#f4f4f4', X(.62) - 12, Y(.56), 6, 2); }
    mvAstro(ax2, Y(.62), 1.05, 0);
    if(p > .3 && p < .45) smt('!', rx, Y(.4), 9, '#ff4040');
    if(p > .45 && p < .7) mvFish(ax2 + 8, Y(.58) + Math.sin(t * 6) * 1, .8, 0, '#6ab0e0');
  }else if(k === 'milk'){
    ctx.fillStyle = '#05060f'; ctx.fillRect(x, y, w, h); stars(0); earth(X(.84), Y(.18), 5);
    ground(Y(.62));
    ctx.fillStyle = '#fdfdf8'; ctx.beginPath(); ctx.ellipse(X(.42), Y(.76), 17, 5, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(200,220,255,.5)'; for(i = 0; i < 5; i++){ ctx.beginPath(); ctx.arc(X(.3) + ((t * 6 + i * 7) % 24), Y(.76) + Math.sin(t * 3 + i), 1.2, 0, 7); ctx.fill(); }
    R('#2a56a8', X(.78), Y(.58), 9, 14); R('#fdfdf8', X(.78), Y(.58) + 14 - p * 14, 9, p * 14); R('rgba(255,255,255,.3)', X(.78) + 1, Y(.58), 1.4, 14);
    mvAstro(X(.2) + cl(p / .3) * w * .1, Y(.66), 1.05, 0);
    var dz = Math.sin(t * 7) * 2; ctx.strokeStyle = '#f0f0f6'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X(.3) + cl(p / .3) * w * .1 + 3, Y(.66)); ctx.lineTo(X(.42) + dz, Y(.73)); ctx.stroke();
  }else if(k === 'back'){
    ctx.fillStyle = '#05060f'; ctx.fillRect(x, y, w, h); stars(10);
    earth(cx, Y(1.25), 34);
    var ry = Y(.04) + cl(p / .8) * (Y(.34) - Y(.04));
    mvRocket(cx, ry, 1.1, p < .8);
    if(p > .8){ for(i = 0; i < 3; i++){ mvKit(X(.3 + i * .2), Y(.56) + (i === 1 ? -2 : 0), .9, ['#9aa0aa', '#f4ecd8', '#c89a6a'][i], i * 1.7); var u = (t * .7 + i * .3) % 1; mvHeart(X(.3 + i * .2), Y(.5) - u * 8, .7, 'rgba(255,90,130,' + (1 - u) + ')'); } }
  }else{
    ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h); stars(5);
    smt('КОНЕЦ', cx, Y(.42), 9, '#6ad0ff'); smt('ДО ВСТРЕЧИ НА ЛУНЕ', cx, Y(.6), 3.4, '#e8e8f0');
  }
  if(lt < .35 && k !== 'title'){ ctx.fillStyle = 'rgba(0,0,0,' + (1 - lt / .35) + ')'; ctx.fillRect(x, y, w, h); }
  var bb = Math.max(5, h * .12);
  ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, bb * .7); ctx.fillRect(x, y + h - bb - 2, w, bb + 2);
  var subs = SPACE_SUB[k];
  if(subs){
    var si = Math.min(subs.length - 1, Math.floor(p * subs.length)), sf = p * subs.length - si;
    if(sf < .9){ var st = subs[si], fz = 3.8; ctx.font = 'bold ' + fz + 'px "Courier New",monospace'; var mw = ctx.measureText(st).width; if(mw > w - 3) fz *= (w - 3) / mw; smt(st, cx, y + h - bb / 2 - 1, fz, '#fff'); }
  }
  ctx.fillStyle = '#6ad0ff'; ctx.fillRect(x, y + h - 2, w * (T / SPACE_LEN), 2);
}

/* ===================== ЭСКАЛАТОР: подъём по стене, спуск через шахту в полу ===================== */
ESCX = 1700; var ESCD = 1900, SW2 = 860;
function mlLerp(a, b, u){ return a + (b - a) * Math.max(0, Math.min(1, u)); }
function mlRide(){
  var S = ML; if(!S || S.ride) return; mlClose(); S.sit = null; S.tg = null; S.joy = null; S.near = null; S.sink = 0;
  S.ride = {k: S.fl === 2 ? 'down' : 'up', t: 0, ox: S.hx, oy: S.hy}; tone(440, .1, 'triangle', .04);
  mlSay(S.fl === 2 ? 'Спускаюсь на первый этаж!' : 'Едем на второй этаж!', 2.4);
}
function mlRideUpd(S, dt){
  var Rd = S.ride, t, u, x0, y0 = 346, dy = -150, dx = 140;
  Rd.t += dt; t = Rd.t; S.walk = false; S.sink = 0; S.face = 1;
  if(Rd.k === 'up'){
    x0 = ESCX - 70;
    if(t < .5){ u = t / .5; S.hx = mlLerp(Rd.ox, x0, u); S.hy = mlLerp(Rd.oy, y0 - 3, u); S.walk = true; S.face = x0 > Rd.ox ? 1 : -1; }
    else if(t < 2.3){ u = (t - .5) / 1.8; S.hx = x0 + dx * u; S.hy = y0 - 3 + dy * u; }
    else if(t < 2.8){ u = (t - 2.3) / .5; S.hx = x0 + dx + 14 * u; S.hy = y0 + dy - 3 - 40 * u; }
    else{ S.fl = 2; S.fade = .9; S.ride = {k: 'upArr', t: 0}; S.hx = ESCX; S.hy = 456; S.sink = 120; tone(660, .1, 'triangle', .04); }
  }else if(Rd.k === 'upArr'){
    S.hx = ESCX;
    if(t < 1.7){ u = t / 1.7; S.sink = 120 * (1 - u); S.hy = mlLerp(456, 468, u); }
    else if(t < 2.3){ u = (t - 1.7) / .6; S.hy = mlLerp(468, 506, u); S.walk = true; }
    else{ S.ride = null; S.hx = ESCX; S.hy = 506; S.aKey = null; mlSay('Второй этаж! Тут кино, книги, игрушки, суши и спа.', 3.8); }
  }else if(Rd.k === 'down'){
    if(t < .6){ u = t / .6; S.hx = mlLerp(Rd.ox, ESCD, u); S.hy = mlLerp(Rd.oy, 490, u); S.walk = true; S.face = ESCD > Rd.ox ? 1 : -1; }
    else if(t < .95){ u = (t - .6) / .35; S.hx = ESCD; S.hy = mlLerp(490, 468, u); S.walk = true; }
    else if(t < 2.6){ u = (t - .95) / 1.65; S.hx = ESCD; S.hy = mlLerp(468, 456, u); S.sink = 120 * u; }
    else{ S.fl = 1; S.fade = .9; S.ride = {k: 'downArr', t: 0}; S.hx = ESCD + 84; S.hy = 150; tone(520, .1, 'triangle', .04); }
  }else{
    x0 = ESCD - 70;
    if(t < .5){ u = t / .5; S.hx = mlLerp(ESCD + 84, ESCD + 70, u); S.hy = mlLerp(150, y0 + dy - 3, u); }
    else if(t < 2.3){ u = (t - .5) / 1.8; S.hx = ESCD + 70 - dx * u; S.hy = y0 + dy - 3 - dy * u; }
    else if(t < 2.9){ u = (t - 2.3) / .6; S.hx = mlLerp(x0, ESCD - 40, u); S.hy = mlLerp(y0 - 3, 474, u); S.walk = true; S.face = -1; }
    else{ S.ride = null; S.hx = ESCD - 40; S.hy = 474; S.face = -1; S.aKey = null; mlSay('Первый этаж. Снова внизу!', 3); }
  }
  S.cam += (Math.max(0, Math.min(mlW() - 360, S.hx - 180)) - S.cam) * Math.min(1, dt * 4);
}
function mlEscalator(x, t, S, dir){
  var up = dir > 0, k, N = 14, x0 = x - 70, y0 = 346, dx = 140, dy = -150, ph = dir * t * 3.2, near = up && S.near && S.near.k === 'esc', u, sx, sy;
  R('#14101a', x - 92, 118, 184, 234); R('#1e1828', x - 88, 122, 176, 230); R('rgba(255,240,200,.08)', x - 88, 122, 176, 40);
  ctx.fillStyle = '#2c2838'; ctx.beginPath(); ctx.moveTo(x0 - 8, y0 + 6); ctx.lineTo(x0 + dx + 8, y0 + dy + 6); ctx.lineTo(x0 + dx + 8, 352); ctx.lineTo(x0 - 8, 352); ctx.closePath(); ctx.fill();
  for(k = 0; k < N; k++){ u = (((k + ph) / N) % 1 + 1) % 1; sx = x0 + u * dx; sy = y0 + u * dy; R('#d4d4e0', sx - 7, sy - 3, 14, 3); R('#8a8aa0', sx - 7, sy, 14, 3); R('#5a5670', sx - 7, sy + 3, 14, 3); }
  ctx.strokeStyle = '#14101a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 - 6, y0 - 46); ctx.lineTo(x0 + dx + 6, y0 + dy - 46); ctx.stroke();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2; ctx.setLineDash([5, 9]); ctx.lineDashOffset = -dir * t * 22; ctx.beginPath(); ctx.moveTo(x0 - 6, y0 - 46); ctx.lineTo(x0 + dx + 6, y0 + dy - 46); ctx.stroke(); ctx.restore();
  ctx.fillStyle = 'rgba(170,215,240,.14)'; ctx.beginPath(); ctx.moveTo(x0 - 6, y0 - 44); ctx.lineTo(x0 + dx + 6, y0 + dy - 44); ctx.lineTo(x0 + dx + 6, y0 + dy + 4); ctx.lineTo(x0 - 6, y0 + 4); ctx.closePath(); ctx.fill();
  R('#4a4660', x0 - 10, y0 - 50, 6, 58); R('#4a4660', x0 + dx + 4, y0 + dy - 50, 6, 58);
  R('#9a96ac', x0 - 28, y0 + 2, 32, 6); R('#9a96ac', x0 + dx - 4, y0 + dy + 2, 32, 6);
  R('#14101a', x - 62, 92, 124, 24); R(up ? '#1e8a4a' : '#a8661e', x - 60, 94, 120, 20); smt(up ? 'ВВЕРХ ▲ 2 ЭТАЖ' : 'С 2 ЭТАЖА ▼', x, 104, 8.5, '#f4fff0'); GL(x, 104, 70, .12, up ? '120,255,170' : '255,190,110');
  if(near && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(x - 92, 88, 184, 268, 8); ctx.stroke(); ctx.restore(); }
}
function mlWell(x, t, S, dir){
  var up = dir > 0, k, N = 9, near = !up && S.near && S.near.k === 'esc', v, yy, ww, g, col = up ? '#2a56a8' : '#1e8a4a';
  R('#14101a', x - 62, 92, 124, 24); R(col, x - 60, 94, 120, 20); smt(up ? '▲ С 1 ЭТАЖА' : '▼ НА 1 ЭТАЖ', x, 104, 9, '#f4fff0'); GL(x, 104, 70, .12, up ? '120,170,255' : '120,255,170');
  R('#9a96ac', x - 72, 380, 144, 108); R('#b8b4c8', x - 72, 380, 144, 3);
  g = ctx.createLinearGradient(0, 390, 0, 478); g.addColorStop(0, '#05060c'); g.addColorStop(1, '#2a2638'); ctx.fillStyle = g; ctx.fillRect(x - 62, 390, 124, 88);
  for(k = 0; k < N; k++){ v = (((k / N) + (up ? -1 : 1) * t * .32) % 1 + 1) % 1; yy = 478 - v * 84; ww = 118 - v * 36; ctx.globalAlpha = 1 - v * .72; R(k & 1 ? '#c8c8d8' : '#8a8aa4', x - ww / 2, yy - 5, ww, 4); R('#4a4660', x - ww / 2, yy - 1, ww, 3); } ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(170,215,240,.16)'; ctx.fillRect(x - 66, 384, 4, 98); ctx.fillRect(x + 62, 384, 4, 98); ctx.fillRect(x - 66, 380, 132, 10);
  R('#c8c8d8', x - 70, 372, 5, 112); R('#c8c8d8', x + 65, 372, 5, 112); R('#c8c8d8', x - 70, 372, 140, 4);
  R('#5a5670', x - 72, 478, 144, 8); R('#e8c050', x - 72, 486, 144, 2); R('#c8c4d8', x - 44, 490, 88, 14);
  for(k = 0; k < 4; k++) smt(up ? '▲' : '▼', x - 30 + k * 20, 497, 8, col);
  if(near && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(x - 76, 372, 152, 140, 8); ctx.stroke(); ctx.restore(); }
}

/* ===================== ВНУТРИ МАГАЗИНОВ 2 ЭТАЖА ===================== */
SHOP2D.books.mode = 'books'; SHOP2D.toys.mode = 'toys'; SHOP2D.sushi.mode = 'tray'; SHOP2D.spa.mode = 'pass'; SHOP2D.pop.mode = 'inst';
SHOP2D.books.items.push({n: 'Атлас молочных рек', ic: '🗺️', d: 'карты самых вкусных рек', p: 45, mood: 14, min: 30, say: 'Теперь знаю, где течёт молоко!'});
SHOP2D.toys.items[0].dur = 5;
[['bath', 7], ['groom', 7], ['massage', 8], ['sauna', 8], ['full', 12]].forEach(function(q, i){ SHOP2D.spa.items[i].sp = q[0]; SHOP2D.spa.items[i].dur = q[1]; });
SHOP2D.snack = {t: '🍿 СНЭК-БАР', mode: 'tray', items: [
  {n: 'Маленький попкорн', ic: '🍿', d: 'хрум-хрум', p: 12, hunger: -8, thirst: 2, min: 4, say: 'Хрустит! Мур.'},
  {n: 'Большое ведро', ic: '🍿', d: 'взять с собой в зал', p: 20, hunger: -16, thirst: 4, min: 6, bucket: 1, say: 'Целое ведро! Вот это да.'},
  {n: 'Лимонад', ic: '🥤', d: 'пузырьки в носу', p: 10, thirst: -14, min: 3, say: 'Пузырьки щекочут нос!'},
  {n: 'Сладкая вата', ic: '🍭', d: 'облако на палочке', p: 14, hunger: -6, mood: 4, min: 4, say: 'Сладкая-пресладкая!'}
]};
var BOOK_SH = [[0, 2], [1, 3], [4, 5]], TOY_SH = [[0, 1], [2], [3, 4]], MLTB = [[470, 490], [600, 540], [740, 490]], MLCT = [[500, 505], [600, 530]];
function mlSt(k, x, hw, y1, y2, hl, acts){ return {k: k, x: x, hw: hw, y1: y1, y2: y2, hl: hl, acts: acts}; }
function mlSellSay(S, txt){ S.sellSay = txt; S.sellT = 2.8; }
function mlGoShop2(b){ var S = ML; S.in = b; S.act = null; S.sellT = 0; mlGo('shop2', 110, 470, 1); mlSay(SH2[b.id].hello, 3.8); }
function mlOut2Go(){ var S = ML; mlGo('hall', mlHallX(S.in), 424, 1); }
function mlOut2(){
  var S = ML, left = S.inv.tray.length || (S.in.id === 'cinema' && S.inv.ticket != null);
  if(left){
    mlOpen('<div class="smh"><b>ВЫХОД</b></div><div class="smt">У тебя остался неиспользованный заказ или билет. Выйти без них?</div><button class="bt p" id="mly">ВЫЙТИ</button><button class="bt" id="mln">ОСТАТЬСЯ</button>');
    $('mly').onclick = function(){ au(); S.inv.tray = []; S.inv.ticket = null; mlClose(); mlOut2Go(); }; $('mln').onclick = function(){ au(); mlClose(); }; return;
  }
  mlOut2Go();
}
function mlShop2View(key, note, idxs){
  var S = ML, D = SHOP2D[key], h = '<div class="smh"><b>' + D.t + '</b><span>◈ ' + game.money + '</span><button class="smx" id="mlb">✕</button></div>';
  S.p2 = {key: key, idxs: idxs || null};
  if(note) h += '<div class="smt" style="color:#ffd870">' + note + '</div>';
  D.items.forEach(function(it, i){
    if(idxs && idxs.indexOf(i) < 0) return;
    var no = game.money < it.p;
    h += '<div class="smr"><div class="smrn">' + it.ic + ' ' + it.n + '<small>' + it.d + mlFxText(it) + '</small></div><button class="bt p" style="width:auto;margin:0;font-size:.85em;padding:.4em .7em"' + (no ? ' disabled' : '') + ' data-d="' + i + '">' + it.p + ' ◈</button></div>';
  });
  mlOpen(h); $('mlb').onclick = function(){ au(); mlClose(); };
  $('mlp').querySelectorAll('[data-d]').forEach(function(bt){ bt.onclick = function(){ mlShop2Buy(key, +bt.getAttribute('data-d')); }; });
}
function mlShop2Buy(key, i){
  var S = ML, D = SHOP2D[key], it = D.items[i], inv = S.inv, note, q, en;
  if(!it || game.money < it.p) return; au(); homeInit();
  if(D.mode === 'tray' && inv.tray.length >= 3){ mlShop2View(key, 'Поднос полный — сначала поешь за столиком!', S.p2 && S.p2.idxs); return; }
  game.money -= it.p; en = {it: it, left: 1};
  if(D.mode === 'inst'){
    var n = game.needs, tm = TAM();
    ['hunger', 'thirst', 'fatigue', 'dirt'].forEach(function(k){ if(it[k]) n[k] = cl01(n[k] + it[k]); });
    if(it.mood){ tm.mood = cl01(tm.mood + it.mood); tm.lastCare = tamT(); }
    if(it.min) game.clock = Math.min(1499, game.clock + it.min);
    if(it.mood) for(q = 0; q < 3; q++) S.fx2.push({x: S.hx + (q - 1) * 14, y: S.hy - 70 - q * 8, t: 1.6, ph: q * 2});
    note = it.n + ' — куплено!'; mlSay(it.say || 'Спасибо!', 3.2);
  }else if(D.mode === 'books'){ inv.books.push(en); note = it.n + ' — в сумке. Почитай в кресле!'; mlSellSay(S, 'Отличный выбор! Кресла — справа.'); }
  else if(D.mode === 'toys'){ inv.toys.push(en); note = it.n + ' — в сумке. Поиграй на ковре!'; mlSellSay(S, 'Играйте на ковре, мур!'); }
  else if(D.mode === 'tray'){ inv.tray.push(en); note = it.n + ' — на подносе. Садись за столик!'; mlSellSay(S, key === 'sushi' ? 'Готово! Садитесь за столик.' : 'Держите! Приятного аппетита.'); }
  else if(D.mode === 'pass'){ inv.passes.push(en); note = 'Абонемент: ' + it.n + '. Иди в нужную зону!'; mlSellSay(S, 'Проходите, мур-р. Процедуры — справа.'); }
  topBar(); save(); mlSync(true); tone(880, .1, 'triangle', .05); setTimeout(function(){ tone(1180, .14, 'triangle', .04); }, 100);
  mlShop2View(key, note, S.p2 && S.p2.idxs);
}
/* --- действия: чтение, еда, игра, процедуры --- */
function mlActStart(S, a){
  S.act = a; S.tg = null; S.joy = null; S.sit = null; S.near = null; S.aKey = null; mlClose();
  if(a.sx != null){ S.hx = a.sx; S.hy = a.sy; } S.face = a.face; S.walk = false;
}
function mlActStop(S){
  var a = S.act; if(!a) return; S.act = null; S.walk = false; S.hx = a.ex; S.hy = a.ey; S.aKey = null; save(); topBar();
}
function mlActUpd(S, dt){
  var a = S.act, en = a.en, it = en.it, dd = Math.min(dt, en.left * a.dur), f = dd / a.dur, n, tm = TAM(), w;
  homeInit(); n = game.needs; a.t += dt;
  ['hunger', 'thirst', 'fatigue', 'dirt'].forEach(function(k){ if(it[k]) n[k] = cl01(n[k] + it[k] * f); });
  if(it.mood){ tm.mood = cl01(tm.mood + it.mood * f); tm.lastCare = tamT(); }
  if(it.min) game.clock = Math.min(1499, game.clock + it.min * f);
  en.left -= f;
  if(a.k === 'eat' && Math.random() < dt * 2.5) tone(480 + Math.random() * 240, .03, 'square', .015);
  if(a.k === 'play'){ w = a.t * 2.4; S.hx = a.cx + Math.cos(w) * 54; S.hy = a.cy + Math.sin(w) * 17; S.face = Math.sin(w) > 0 ? -1 : 1; S.walk = true; }
  if(en.left <= .0001) mlActDone(S, a);
}
function mlActDone(S, a){
  var arr = a.arr, i = arr.indexOf(a.en);
  if(i >= 0) arr.splice(i, 1);
  mlSay(a.en.it.say || 'Готово!', 3.2); tone(880, .1, 'triangle', .04); setTimeout(function(){ tone(1180, .14, 'triangle', .04); }, 100);
  if(a.k === 'play' && a.en.it.ball && S.balls) S.balls.push({x: 700, y: 520, vx: 0, vy: 0, c: '#e8506a'});
  if(a.k === 'eat' && arr.length){ a.en = arr[0]; a.t = 0; return; }
  mlSync(true); mlActStop(S);
}
function mlStartRead(S){
  var seats = [[700, 524], [790, 524]], q = S.hx < 745 ? seats[0] : seats[1];
  mlActStart(S, {k: 'read', en: S.inv.books[0], arr: S.inv.books, dur: 9, t: 0, sx: q[0], sy: q[1], ex: 745, ey: 554, face: q[0] < 745 ? 1 : -1});
}
function mlStartEat(S, tb, lst){
  var tx = tb[0], ty = tb[1], left = S.hx < tx;
  mlActStart(S, {k: 'eat', en: S.inv.tray[0], arr: S.inv.tray, dur: 4.5, t: 0, sx: tx + (left ? -36 : 36), sy: ty + 14, ex: tx, ey: ty + 48, face: left ? 1 : -1, tb: tb});
}
function mlStartPlay(S, en){ mlActStart(S, {k: 'play', en: en, arr: S.inv.toys, dur: 5, t: 0, cx: 720, cy: 518, sx: 774, sy: 518, ex: 720, ey: 554, face: -1}); }
function mlStartSpa(S, en, st, sx, sy, ex, ey){ mlActStart(S, {k: 'spa', en: en, arr: S.inv.passes, dur: en.it.dur, t: 0, st: st, sx: sx, sy: sy, ex: ex, ey: ey, face: 1}); }
function mlToyView(){
  var S = ML, h = '<div class="smh"><b>🎾 ИГРОВАЯ ЗОНА</b><button class="smx" id="mlb">✕</button></div>';
  S.inv.toys.forEach(function(en, i){ h += '<div class="smr"><div class="smrn">' + en.it.ic + ' ' + en.it.n + '<small>' + (en.left < 1 ? 'осталось ' + Math.round(en.left * 100) + '%' : 'новая') + mlFxText(en.it) + '</small></div><button class="bt p" style="width:auto;margin:0;font-size:.85em;padding:.4em .7em" data-t="' + i + '">ИГРАТЬ</button></div>'; });
  mlOpen(h); $('mlb').onclick = function(){ au(); mlClose(); };
  $('mlp').querySelectorAll('[data-t]').forEach(function(bt){ bt.onclick = function(){ au(); var en = S.inv.toys[+bt.getAttribute('data-t')]; if(en) mlStartPlay(S, en); }; });
}
/* --- кинотеатр: касса, снэк-бар, вход в зал --- */
function mlCinemaMenu(){
  var S = ML, h = '<div class="smh"><b>🎟️ КАССА · МУРВИ-ПЛЕКС</b><span>◈ ' + game.money + '</span><button class="smx" id="mlb">✕</button></div>';
  if(S.inv.ticket != null) h += '<div class="smt" style="color:#ffd870">Билет на «' + FILMS[S.inv.ticket].n + '» уже есть. Зал — справа.</div>';
  FILMS.forEach(function(f, i){ var no = game.money < f.p || S.inv.ticket != null; h += '<div class="smr"><div class="smrn">' + f.ic + ' ' + f.n + '<small>' + f.d + ' · +настроение</small></div><button class="bt p" style="width:auto;margin:0;font-size:.85em;padding:.4em .7em"' + (no ? ' disabled' : '') + ' data-f="' + i + '">БИЛЕТ ' + f.p + ' ◈</button></div>'; });
  h += '<div class="smt">Попкорн — в снэк-баре. Большое ведро можно взять с собой в зал.</div>';
  mlOpen(h); $('mlb').onclick = function(){ au(); mlClose(); };
  $('mlp').querySelectorAll('[data-f]').forEach(function(bt){ bt.onclick = function(){ var i = +bt.getAttribute('data-f'), f = FILMS[i]; if(game.money < f.p || S.inv.ticket != null) return; au(); game.money -= f.p; S.inv.ticket = i; topBar(); save(); tone(880, .1, 'triangle', .05); mlSellSay(S, 'Ваш билет! Зал справа.'); mlSay('Билет на «' + f.n + '». Иду в зал!', 3.2); mlClose(); }; });
}
function mlEnterHall(S){
  if(S.inv.ticket == null){ mlSay('Сначала купи билет в кассе!', 3); tone(220, .12, 'square', .05); return; }
  var f = FILMS[S.inv.ticket], bi = -1, i;
  for(i = 0; i < S.inv.tray.length; i++) if(S.inv.tray[i].it.bucket){ bi = i; break; }
  S.inv.ticket = null; if(bi >= 0) S.inv.tray.splice(bi, 1);
  mlCinemaGo(f, bi >= 0);
}
function mlLeaveCinema(){
  var S = ML; if(!S || S.sc !== 'cinema') return; var d = S.cin && S.cin.done; S.cin = null; S.in = SHOPS2[0];
  mlGo('shop2', 740, 470, -1); mlSay(d ? 'Отличное кино! Хочу ещё.' : 'Вышел до конца сеанса... ну ладно.', 3.2);
}
/* --- общая отрисовка --- */
function mlCounter(x, y, w, c1, c2, top){
  FS(x, y + 3, w + 20, 11); OB(x - w / 2, y - 36, w, 36, c1, 3); R(c2, x - w / 2 + 4, y - 30, w - 8, 3); R(c2, x - w / 2 + 4, y - 8, w - 8, 3);
  R('#14101a', x - w / 2 - 4, y - 42, w + 8, 8); R(top, x - w / 2 - 3, y - 41, w + 6, 5); R('rgba(255,255,255,.3)', x - w / 2 - 3, y - 41, w + 6, 1.5);
}
function mlSeller(x, y, t){ smCatDraw({x: x, y: y, f: -1, k: SM_CASH, ph: 1, m: false}, t); }
function mlShade(c, t, to){ var a = hex2rgb(c), b = hex2rgb(to); return '#' + [0, 1, 2].map(function(i){ return ('0' + Math.round(a[i] + (b[i] - a[i]) * t).toString(16)).slice(-2); }).join(''); }
function mlArmchair(x, y, col){
  FS(x, y + 3, 54, 9); OB(x - 18, y - 40, 36, 34, col, 6); OB(x - 22, y - 26, 10, 26, mlShade(col, .15, '#000000'), 4); OB(x + 12, y - 26, 10, 26, mlShade(col, .15, '#000000'), 4); OB(x - 14, y - 16, 28, 14, mlShade(col, .12, '#ffffff'), 4);
}
function mlTable(x, y, top, stool, act){
  FS(x, y + 4, 100, 12); R('#3a2a1a', x - 3, y - 14, 6, 14); ctx.fillStyle = '#14101a'; ctx.beginPath(); ctx.ellipse(x, y - 17, 31, 11, 0, 0, 7); ctx.fill(); ctx.fillStyle = top; ctx.beginPath(); ctx.ellipse(x, y - 18, 29, 9.5, 0, 0, 7); ctx.fill();
  [-36, 36].forEach(function(dx){ R('#14101a', x + dx - 7, y - 3, 14, 4); R(stool, x + dx - 6, y - 15, 12, 13); R('rgba(255,255,255,.25)', x + dx - 6, y - 15, 12, 2); });
  if(act){ ctx.fillStyle = '#f4f4f0'; ctx.beginPath(); ctx.ellipse(x, y - 19, 14, 4.5, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f4ecd8'; ctx.fillRect(x - 6, y - 25, 12, 6); ctx.fillStyle = (act % 2) ? '#f08a4a' : '#e84a4a'; ctx.fillRect(x - 6, y - 28, 12, 3); }
}
function mlHero2(S, t){
  var a = S.act, yo = 0, mode = 'stand';
  if(a){ if(a.k === 'eat'){ mode = 'eat'; yo = -16; } else if(a.k === 'read' || (a.k === 'spa')){ mode = 'sit'; yo = -16; } }
  FS(S.hx, S.hy + 2, 38, 8); drawHero(S.hx, S.hy + yo, 1 / HK, S.face, {mode: mode, walk: S.walk && !(a && a.k !== 'play'), cup: S.cup});
  if(a && a.k === 'read'){ var bx = S.hx + S.face * 6, by = S.hy - 36; ctx.fillStyle = '#14101a'; ctx.fillRect(bx - 13, by - 2, 26, 15); ctx.fillStyle = '#f6ecd0'; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 12, by - 2); ctx.lineTo(bx - 12, by + 11); ctx.lineTo(bx, by + 13); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 12, by - 2); ctx.lineTo(bx + 12, by + 11); ctx.lineTo(bx, by + 13); ctx.closePath(); ctx.fill(); ctx.fillStyle = a.en.it.ic === '📘' ? '#3a6ab0' : '#c8781e'; ctx.fillRect(bx - 1, by, 2, 13); }
  if(a && a.k === 'play'){ var w2 = a.t * 2.4 + .9, tx = a.cx + Math.cos(w2) * 54, ty = a.cy + Math.sin(w2) * 17 - 8; smt(a.en.it.ic, tx, ty, 16, '#fff'); if(a.en.it.ic === '🔴'){ GL(tx, ty, 18, .5, '255,60,60'); } }
}
/* --- интерьеры --- */
var SH2 = {};
function mlWallBooks(S, t, X0, XW, nf){
  var nm = ['СКАЗКИ', 'ПРИКЛЮЧЕНИЯ', 'КУХНЯ'], cols = ['#c8281e', '#e8c050', '#3a6ab0', '#34a060', '#e0508a', '#f4ecd8', '#8a4ab0'];
  [190, 320, 450].forEach(function(cx, i){
    var r, k, near = S.near && S.near.q && S.near.q.k === 'shelf' && S.near.q.i === i;
    if(cx + 70 < X0 || cx - 70 > X0 + XW) return;
    R('#14101a', cx - 58, 104, 116, 240); R('#6a4424', cx - 55, 107, 110, 234); R('#8a5a30', cx - 55, 107, 110, 5);
    for(r = 0; r < 5; r++){ var sy = 120 + r * 44; R('#3a2410', cx - 52, sy + 36, 104, 5); for(k = 0; k < 11; k++){ var bh = 24 + ((k * 7 + r * 5 + i * 3) % 12); R(cols[(k + r * 2 + i) % 7], cx - 50 + k * 9.2, sy + 36 - bh, 8, bh); R('rgba(255,255,255,.25)', cx - 50 + k * 9.2, sy + 36 - bh, 1.5, bh); } }
    R('#14101a', cx - 46, 90, 92, 14); smt(nm[i], cx, 97, 8, '#ffd870');
    if(near && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(cx - 60, 88, 120, 258, 6); ctx.stroke(); ctx.restore(); }
  });
  R('#14101a', 642, 130, 70, 70); R('#f4ecd8', 646, 134, 62, 62); ctx.strokeStyle = '#14101a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(677, 165, 22, 0, 7); ctx.stroke(); R('#14101a', 676, 150, 2, 16); R('#14101a', 677, 164, 12, 2);
  smt('ЧИТАЕМ ВМЕСТЕ', 677, 215, 7, '#2c5a3a');
}
function mlPropsBooks(S, t, D){
  D.push({y: 414, f: function(){ mlSeller(590, 414, t); }});
  D.push({y: 436, f: function(){ mlCounter(590, 436, 130, '#5a3a22', '#8a5a30', '#c8a060'); R('#c8281e', 556, 389, 22, 5); R('#3a6ab0', 558, 384, 20, 5); R('#e8c050', 561, 379, 16, 5); R('#fff6dc', 612, 399, 24, 3); }});
  D.push({y: 498, f: function(){ ctx.fillStyle = '#a83a4a'; ctx.beginPath(); ctx.ellipse(745, 534, 96, 24, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#e8c050'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(745, 534, 84, 19, 0, 0, 7); ctx.stroke(); }});
  D.push({y: 524, f: function(){ mlArmchair(700, 524, '#3a6a8a'); }}); D.push({y: 524, f: function(){ mlArmchair(790, 524, '#8a3a4a'); }});
  D.push({y: 505, f: function(){ FS(745, 507, 30, 8); R('#3a3a46', 743, 440, 4, 66); R('#14101a', 730, 424, 30, 22); R('#f0c878', 732, 426, 26, 18); GL(745, 436, 60, .22, '255,220,150'); }});
}
function mlWallToys(S, t, X0, XW, nf){
  var nm = ['МЯЧИ·МЫШКИ', 'ПЛЮШ', 'ИГРЫ'], cols = ['#e8506a', '#4a9ae8', '#f0c030', '#58c878', '#c070e0'], i, k;
  for(k = 0; k < 14; k++){ ctx.fillStyle = cols[k % 5]; ctx.beginPath(); ctx.moveTo(40 + k * 60, 96); ctx.lineTo(70 + k * 60, 96); ctx.lineTo(55 + k * 60, 112); ctx.fill(); }
  [190, 320, 450].forEach(function(cx, i){
    var r, k2, near = S.near && S.near.q && S.near.q.k === 'shelf' && S.near.q.i === i;
    if(cx + 70 < X0 || cx - 70 > X0 + XW) return;
    R('#14101a', cx - 58, 116, 116, 228); R('#f6dce8', cx - 55, 119, 110, 222); R('#e0508a', cx - 55, 119, 110, 5);
    for(r = 0; r < 4; r++){
      var sy = 134 + r * 52, ty = sy + 44; R('#c898b0', cx - 52, ty, 104, 5);
      for(k2 = 0; k2 < 4; k2++){
        var tx = cx - 38 + k2 * 25, c = cols[(k2 + r + i) % 5];
        if(i === 0){ if((k2 + r) % 2){ ctx.fillStyle = '#9a9aa6'; ctx.beginPath(); ctx.ellipse(tx, ty - 6, 11, 6, 0, 0, 7); ctx.arc(tx - 6, ty - 12, 3.5, 0, 7); ctx.arc(tx + 2, ty - 12, 3.5, 0, 7); ctx.fill(); ctx.strokeStyle = '#d86a7a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tx + 10, ty - 6); ctx.quadraticCurveTo(tx + 18, ty - 12, tx + 14, ty - 18); ctx.stroke(); } else { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(tx, ty - 10, 10, 0, 7); ctx.fill(); R('rgba(255,255,255,.4)', tx - 5, ty - 16, 4, 4); } }
        else if(i === 1){ if((k2 + r) % 2){ ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(tx, ty - 8, 11, 7, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(tx - 9, ty - 8); ctx.lineTo(tx - 17, ty - 14); ctx.lineTo(tx - 17, ty - 2); ctx.fill(); R('#111', tx + 5, ty - 11, 2, 2); } else { ctx.fillStyle = '#c8884a'; ctx.beginPath(); ctx.arc(tx, ty - 11, 9, 0, 7); ctx.arc(tx - 7, ty - 18, 4, 0, 7); ctx.arc(tx + 7, ty - 18, 4, 0, 7); ctx.fill(); ctx.fillStyle = '#e8c090'; ctx.beginPath(); ctx.ellipse(tx, ty - 8, 4.5, 3.5, 0, 0, 7); ctx.fill(); R('#111', tx - 4, ty - 13, 2, 2); R('#111', tx + 2, ty - 13, 2, 2); } }
        else { if((k2 + r) % 2){ R(c, tx - 12, ty - 15, 24, 15); for(var q = 0; q < 3; q++) R('rgba(0,0,0,.18)', tx - 9 + q * 8, ty - 15, 2, 15); } else { R('#c8c8d0', tx - 2, ty - 24, 4, 24); ctx.fillStyle = 'rgba(255,60,60,.9)'; ctx.beginPath(); ctx.arc(tx, ty - 26, 3, 0, 7); ctx.fill(); } }
      }
    }
    R('#14101a', cx - 46, 100, 92, 14); smt(nm[i], cx, 107, 8, '#ffd0e4');
    if(near && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(cx - 60, 98, 120, 250, 6); ctx.stroke(); ctx.restore(); }
  });
}
function mlPropsToys(S, t, D){
  D.push({y: 414, f: function(){ mlSeller(590, 414, t); }});
  D.push({y: 436, f: function(){ mlCounter(590, 436, 130, '#e0508a', '#f4a8c8', '#f6dce8'); smt('🧸', 566, 390, 16, '#fff'); smt('🎈', 620, 388, 16, '#fff'); }});
  D.push({y: 498, f: function(){ ctx.fillStyle = '#4a9ae8'; ctx.beginPath(); ctx.ellipse(720, 524, 100, 30, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#6ab8f8'; ctx.beginPath(); ctx.ellipse(720, 524, 88, 24, 0, 0, 7); ctx.fill(); for(var k = 0; k < 6; k++) smt('★', 664 + k * 22, 520 + Math.sin(k * 2) * 8, 12, k % 2 ? '#ffe070' : '#fff'); }});
  D.push({y: 506, f: function(){ mlCatTree(812, 506, t); }});
}
function mlWallSushi(S, t, X0, XW, nf){
  var i, k;
  for(i = 0; i < 12; i++) for(k = 0; k < 4; k++){ ctx.strokeStyle = 'rgba(160,40,30,.22)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(60 + i * 80 + (k % 2) * 40, 150 + k * 24, 30, 3.2, 6.3); ctx.stroke(); }
  [130, 260, 560, 690].forEach(function(lx, j){ var sw = Math.sin(t * 1.2 + j) * 2; R('#14101a', lx - 1, 90, 2, 28 + j % 2 * 10); ctx.fillStyle = '#c8281e'; ctx.beginPath(); ctx.ellipse(lx + sw, 140 + j % 2 * 10, 15, 19, 0, 0, 7); ctx.fill(); R('#e0b060', lx - 11 + sw, 126 + j % 2 * 10, 22, 3); R('#e0b060', lx - 11 + sw, 152 + j % 2 * 10, 22, 3); GL(lx + sw, 140, 44, .2, '255,140,100'); });
  R('#14101a', 330, 110, 150, 120); R('#6a4424', 334, 114, 142, 112); smt('МЕНЮ', 405, 126, 10, '#ffd870'); ['НИГИРИ 22', 'РОЛЛ 30', 'ШАРИКИ 25', 'МИСО 15', 'ЧАЙ 10'].forEach(function(s2, q){ smt(s2, 405, 146 + q * 15, 8, '#fff6dc'); });
  for(k = 0; k < 9; k++){ R(k & 1 ? '#f4ecd8' : '#c8281e', 596 + k * 3, 0, 0, 0); }
}
function mlPropsSushi(S, t, D){
  D.push({y: 414, f: function(){ mlSeller(200, 414, t); }});
  D.push({y: 436, f: function(){ mlCounter(235, 436, 210, '#3a2a30', '#c8281e', '#8a5a30'); var k; R('#14101a', 130, 388, 210, 10); for(k = 0; k < 5; k++){ var px = 134 + (((t * 20 + k * 42) % 200)); ctx.fillStyle = '#f4f4f0'; ctx.beginPath(); ctx.ellipse(px, 392, 11, 3.5, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f4ecd8'; ctx.fillRect(px - 5, 384, 10, 6); ctx.fillStyle = k % 2 ? '#f08a4a' : '#e84a4a'; ctx.fillRect(px - 5, 381, 10, 3); } }});
  MLTB.forEach(function(tb, i){ D.push({y: tb[1], f: function(){ mlTable(tb[0], tb[1], '#8a5a30', '#c8281e', S.act && S.act.tb === tb ? 1 + i : 0); }}); });
}
function mlWallSpa(S, t, X0, XW, nf){
  var i, k, nm = [['ВАННА', 340], ['МАССАЖ', 480], ['ГРУМИНГ', 610]];
  for(i = 0; i < 16; i++) for(k = 0; k < 8; k++) R(((i + k) & 1) ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.05)', 24 + i * 50, 92 + k * 31, 49, 30);
  nm.forEach(function(q){ R('#14101a', q[1] - 36, 118, 72, 16); R('#2a7a8a', q[1] - 34, 120, 68, 12); smt(q[0], q[1], 126, 8, '#f0ffff'); });
  ctx.fillStyle = '#14101a'; ctx.beginPath(); ctx.ellipse(610, 220, 30, 44, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#bfe4f4'; ctx.beginPath(); ctx.ellipse(610, 220, 26, 40, 0, 0, 7); ctx.fill(); R('rgba(255,255,255,.4)', 596, 190, 6, 30);
  R('#14101a', 702, 148, 126, 244); R('#a8743a', 706, 152, 118, 236); for(k = 0; k < 8; k++) R('rgba(0,0,0,.18)', 706, 156 + k * 29, 118, 2);
  R('#7a4a22', 712, 290, 106, 10); R('#7a4a22', 712, 330, 106, 10); R('#14101a', 702, 130, 126, 20); smt('САУНА', 765, 140, 9, '#ffd870');
  [[160, 120], [740, 110]].forEach(function(p){ ctx.fillStyle = '#2f7a3a'; for(var q = 0; q < 5; q++){ ctx.beginPath(); ctx.ellipse(p[0] - 14 + q * 7, p[1] + 30 - (q % 3) * 6, 5, 24, -.5 + q * .25, 0, 7); ctx.fill(); } });
}
function mlPropsSpa(S, t, D){
  D.push({y: 414, f: function(){ mlSeller(190, 414, t); }});
  D.push({y: 436, f: function(){ mlCounter(190, 436, 120, '#2a7a8a', '#8ad0d8', '#e8f4f4'); smt('🪷', 164, 392, 16, '#fff'); smt('🧴', 206, 392, 14, '#fff'); }});
  D.push({y: 497, f: function(){ ctx.fillStyle = '#e8f4f4'; ctx.beginPath(); ctx.ellipse(340, 508, 46, 17, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#7ad4e8'; ctx.beginPath(); ctx.ellipse(340, 506, 38, 12, 0, 0, 7); ctx.fill(); }});
  D.push({y: 512, f: function(){ ctx.fillStyle = '#e8f4f4'; ctx.fillRect(294, 500, 92, 12); ctx.fillStyle = '#c8dcdc'; ctx.fillRect(294, 509, 92, 4); ctx.fillStyle = '#d8e8e8'; ctx.beginPath(); ctx.ellipse(340, 513, 46, 9, 0, 0, 7); ctx.fill(); if(S.act && S.act.st === 'bath'){ for(var k = 0; k < 8; k++){ ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(306 + k * 10, 498 - Math.abs(Math.sin(t * 2 + k)) * 8, 4 + k % 3, 0, 7); ctx.fill(); } } }});
  D.push({y: 492, f: function(){ FS(480, 504, 100, 12); OB(440, 484, 80, 22, '#e8dcc8', 6); R('#3a8a9a', 444, 478, 72, 8); OB(440, 474, 22, 12, '#f4ecd8', 4); }});
  D.push({y: 488, f: function(){ FS(610, 498, 56, 10); OB(594, 470, 32, 30, '#3a3a46', 5); OB(590, 480, 8, 22, '#5a5a66', 3); OB(622, 480, 8, 22, '#5a5a66', 3); R('#aab', 608, 498, 4, 8); R('#5a5a66', 600, 504, 20, 4); }});
  D.push({y: 404, f: function(){ if(S.act && S.act.st === 'sauna') for(var k = 0; k < 6; k++){ ctx.fillStyle = 'rgba(255,255,255,' + (.35 - ((t * .6 + k * .17) % 1) * .3) + ')'; ctx.beginPath(); ctx.arc(735 + k * 10 + Math.sin(t * 2 + k) * 4, 380 - ((t * 30 + k * 20) % 90), 8 + k % 3 * 2, 0, 7); ctx.fill(); } }});
  D.push({y: 402, f: function(){ ctx.fillStyle = 'rgba(190,225,240,.28)'; ctx.fillRect(710, 160, 102, 226); R('rgba(255,255,255,.4)', 714, 164, 6, 200); R('#14101a', 702, 386, 126, 8); }});
}
function mlWallCinema(S, t, X0, XW, nf){
  var i, k, ps = [['#c8202a', 'ПАУК', 'КОТ'], ['#1a5a8a', 'КОСМО', 'МУР'], ['#2a2a34', 'СКОРО', '???'], ['#6a2a8a', 'СКОРО', '???']];
  for(i = 0; i < 18; i++) smt('✦', 30 + i * 48, 100 + (i * 37) % 200, 9, 'rgba(255,215,120,.18)');
  ps.forEach(function(p, j){ var px = 420 + j * 66; R('#14101a', px - 30, 112, 60, 100); R(p[0], px - 27, 115, 54, 94); smt(p[1], px, 142, 9, '#fff'); smt(p[2], px, 156, 9, '#ffe070'); GL(px, 160, 50, .12, '255,220,160'); });
  R('#14101a', 150, 96, 100, 20); R('#c8202a', 153, 99, 94, 14); smt('КАССА', 200, 106, 11, '#fff6dc'); GL(200, 106, 60, .2, '255,100,100');
  R('#14101a', 320, 96, 100, 20); R('#e0a020', 323, 99, 94, 14); smt('СНЭК-БАР', 370, 106, 9, '#2a1a08');
  var near = S.near && S.near.q && S.near.q.k === 'hall';
  R('#14101a', 690, 120, 110, 232); R('#3a1a4a', 694, 124, 102, 228); R('#1a0e24', 700, 132, 42, 220); R('#1a0e24', 748, 132, 42, 220); R('#e0b060', 738, 240, 3, 24); R('#e0b060', 749, 240, 3, 24);
  R('#14101a', 700, 96, 90, 20); R('#2a56a8', 703, 99, 84, 14); smt('ЗАЛ 1 · ВХОД', 745, 106, 8, '#fff');
  if(near && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(688, 92, 114, 262, 6); ctx.stroke(); ctx.restore(); }
}
function mlPropsCinema(S, t, D){
  D.push({y: 414, f: function(){ mlSeller(200, 414, t); }});
  D.push({y: 436, f: function(){ mlCounter(200, 436, 120, '#4a1a2a', '#c8202a', '#e0b060'); R('rgba(190,225,255,.35)', 156, 380, 88, 34); R('#14101a', 156, 378, 88, 3); }});
  D.push({y: 414, f: function(){ mlSeller(360, 414, t); }});
  D.push({y: 436, f: function(){ mlCounter(360, 436, 120, '#8a5a30', '#e0a020', '#f4d890'); R('#c8202a', 336, 362, 48, 34); R('rgba(190,230,255,.4)', 339, 366, 42, 26); for(var k = 0; k < 9; k++){ var ph = (t * 1.3 + k * .37) % 1; ctx.fillStyle = k % 3 ? '#fff6dc' : '#f4d880'; ctx.beginPath(); ctx.arc(342 + (k * 5) % 36, 386 - Math.sin(ph * 3.14) * (5 + (k % 3) * 3), 2.4, 0, 7); ctx.fill(); } }});
  MLCT.forEach(function(tb){ D.push({y: tb[1], f: function(){ mlTable(tb[0], tb[1], '#4a1a2a', '#e0a020', 0); }}); });
  [660, 820].forEach(function(px){ D.push({y: 470, f: function(){ FS(px, 472, 26, 7); R('#e0b060', px - 2, 440, 4, 32); ctx.fillStyle = '#e0b060'; ctx.beginPath(); ctx.arc(px, 438, 5, 0, 7); ctx.fill(); }}); });
  D.push({y: 468, f: function(){ ctx.strokeStyle = '#c8202a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(662, 442); ctx.quadraticCurveTo(740, 462, 818, 442); ctx.stroke(); }});
}
SH2.books = {hello: 'Добро пожаловать в «МУР·КНИГУ»! Тут пахнет бумагой и уютом.', sell: [590, 414], blocks: [[525, 392, 655, 440]], wall: mlWallBooks, props: mlPropsBooks, st: []};
SH2.toys = {hello: 'Игрушки для котиков! Выбирай, а поиграть можно на ковре.', sell: [590, 414], blocks: [[525, 392, 655, 440], [785, 484, 845, 510]], wall: mlWallToys, props: mlPropsToys, st: []};
SH2.sushi = {hello: 'Свежайшая рыба! Закажи на стойке и садись за столик.', sell: [200, 414], blocks: [[125, 388, 345, 440]].concat(MLTB.map(function(tb){ return [tb[0] - 26, tb[1] - 24, tb[0] + 26, tb[1] - 6]; })), wall: mlWallSushi, props: mlPropsSushi, st: []};
SH2.spa = {hello: 'Добро пожаловать в «МУР·СПА». Купи абонемент и расслабься, мур-р.', sell: [190, 414], blocks: [[128, 392, 252, 440], [296, 484, 384, 512], [440, 476, 520, 508]], wall: mlWallSpa, props: mlPropsSpa, st: []};
SH2.cinema = {hello: 'Добро пожаловать в «МУРВИ-ПЛЕКС»! Билет — в кассе, попкорн — в снэк-баре.', sell: [200, 414], blocks: [[138, 388, 262, 440], [298, 388, 422, 440]], wall: mlWallCinema, props: mlPropsCinema, st: []};
(function(){
  var EX = mlSt('exit', 60, 75, 0, 600, [20, 190, 90, 170], function(S){ return [{t: '🚪 ВЫЙТИ В ТЦ', f: mlOut2}]; });
  function shelf(i, x, key, idx, nm){ var q = mlSt('shelf', x, 58, 0, 470, null, function(S){ return [{t: '📚 ПОЛКА «' + nm + '» — СМОТРЕТЬ', f: function(){ mlShop2View(key, null, idx[i]); }}]; }); q.i = i; return q; }
  var nmB = ['СКАЗКИ', 'ПРИКЛЮЧЕНИЯ', 'КУХНЯ'], nmT = ['МЯЧИ И МЫШКИ', 'ПЛЮШ', 'ИГРЫ'], tips = ['Берите «Сказки Мурлыки» — всем нравятся!', 'Новая книга про молочные реки — просто бомба.', 'Читать удобнее всего в креслах справа.'], tt = ['Мячик — самый популярный!', 'Лазерная указка сводит всех с ума, мур.', 'На ковре можно играть без ограничений.'];
  SH2.books.st = [EX, shelf(0, 190, 'books', BOOK_SH, nmB[0]), shelf(1, 320, 'books', BOOK_SH, nmB[1]), shelf(2, 450, 'books', BOOK_SH, nmB[2]),
    mlSt('talk', 590, 80, 446, 565, null, function(S){ return [{t: '💬 ПОГОВОРИТЬ С ПРОДАВЦОМ', f: function(){ mlSellSay(S, tips[Math.floor(Math.random() * tips.length)]); }}]; }),
    mlSt('nook', 745, 80, 480, 568, null, function(S){ return S.inv.books.length ? [{t: '📖 СЕСТЬ ПОЧИТАТЬ: ' + S.inv.books[0].it.n, f: function(){ mlStartRead(S); }}] : [{t: '📖 УЮТНЫЕ КРЕСЛА', f: function(){ mlSay('Купи книгу на полках — и приходи читать сюда.', 3.4); }}]; })];
  SH2.toys.st = [EX, shelf(0, 190, 'toys', TOY_SH, nmT[0]), shelf(1, 320, 'toys', TOY_SH, nmT[1]), shelf(2, 450, 'toys', TOY_SH, nmT[2]),
    mlSt('talk', 590, 80, 446, 565, null, function(S){ return [{t: '💬 ПОГОВОРИТЬ С ПРОДАВЦОМ', f: function(){ mlSellSay(S, tt[Math.floor(Math.random() * tt.length)]); }}]; }),
    mlSt('play', 715, 95, 470, 568, null, function(S){ return S.inv.toys.length ? [{t: '🎾 ИГРАТЬ НА КОВРЕ (' + S.inv.toys.length + ')', f: mlToyView}] : [{t: '🎾 ИГРОВОЙ КОВЁР', f: function(){ mlSay('Купи игрушку на полках — и поиграем здесь.', 3.4); }}]; })];
  SH2.sushi.st = [EX, mlSt('order', 235, 110, 446, 565, null, function(S){ return [{t: '🍣 ЗАКАЗАТЬ НА СТОЙКЕ', f: function(){ mlSellSay(S, 'Что будете заказывать, мур?'); mlShop2View('sushi'); }}]; })]
    .concat(MLTB.map(function(tb){ return mlSt('table', tb[0], 62, tb[1] - 34, tb[1] + 46, null, function(S){ return S.inv.tray.length ? [{t: '🪑 СЕСТЬ И ПОЕСТЬ (' + S.inv.tray.length + ' на подносе)', f: function(){ mlStartEat(S, tb); }}] : [{t: '🪑 СТОЛИК · сначала закажи на стойке', f: function(){ mlSay('Сначала закажи что-нибудь на стойке.', 3); }}]; }); }));
  function spaSt(key, x, hw, sx, sy, ex, ey, lbl, ok){ return mlSt('spa', x, hw, 450, 568, null, function(S){ var en = S.inv.passes.filter(function(e){ return ok.indexOf(e.it.sp) >= 0; })[0]; return en ? [{t: lbl, f: function(){ mlStartSpa(S, en, key, sx, sy, ex, ey); }}] : [{t: lbl.split(' ')[0] + ' ЗОНА ПРОЦЕДУР', f: function(){ mlSay('Нужен абонемент — купи его на ресепшене.', 3.4); }}]; }); }
  SH2.spa.st = [EX, mlSt('reception', 190, 85, 446, 565, null, function(S){ return [{t: '💆 РЕСЕПШЕН: КУПИТЬ АБОНЕМЕНТ', f: function(){ mlSellSay(S, 'Выбирайте процедуру, мур-р.'); mlShop2View('spa'); }}]; }),
    spaSt('bath', 340, 62, 340, 508, 340, 552, '🛁 ПРИНЯТЬ ВАННУ', ['bath']), spaSt('massage', 480, 62, 480, 500, 480, 548, '💆 ЛЕЧЬ НА МАССАЖ', ['massage', 'full']),
    spaSt('groom', 610, 52, 610, 494, 610, 548, '✂️ СЕСТЬ НА ГРУМИНГ', ['groom']), spaSt('sauna', 765, 70, 765, 392, 765, 500, '🔥 В САУНУ', ['sauna'])];
  SH2.cinema.st = [EX, mlSt('box', 200, 85, 446, 565, null, function(S){ return [{t: '🎟️ КАССА: КУПИТЬ БИЛЕТ', f: function(){ mlCinemaMenu(); }}]; }),
    mlSt('snack', 360, 85, 446, 565, null, function(S){ return [{t: '🍿 СНЭК-БАР: ПОПКОРН И НАПИТКИ', f: function(){ mlSellSay(S, 'Свежий попкорн, мур!'); mlShop2View('snack'); }}]; })]
    .concat(MLCT.map(function(tb){ return mlSt('table', tb[0], 56, tb[1] - 34, tb[1] + 46, null, function(S){ return S.inv.tray.length ? [{t: '🪑 СЕСТЬ И ПОЕСТЬ (' + S.inv.tray.length + ' на подносе)', f: function(){ mlStartEat(S, tb); }}] : [{t: '🪑 СТОЛИК · закажи в снэк-баре', f: function(){ mlSay('Сначала купи что-нибудь в снэк-баре.', 3); }}]; }); }))
    .concat([mlSt('hall', 745, 85, 0, 500, null, function(S){ return [{t: '🎬 ПРОЙТИ В ЗАЛ' + (S.inv.ticket != null ? ' · «' + FILMS[S.inv.ticket].n + '»' : ''), f: function(){ mlEnterHall(S); }}]; })]);
})();
function mlRenderShop2(S){
  var b = S.in, Dn = SH2[b.id], cam = Math.round(S.cam), t = game.time, nf = nightF(game.clock / 60), i, j, D = [], X0 = cam - 10, XW = 380, g, a = S.act, near = S.near && S.near.k === 'st' ? S.near.q : null;
  ctx.fillStyle = '#15111b'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(-cam, 0);
  g = ctx.createLinearGradient(0, -20, 0, 92); g.addColorStop(0, mixCol(b.bg, '#000000', .6)); g.addColorStop(1, mixCol(b.bg, '#000000', .3)); ctx.fillStyle = g; ctx.fillRect(X0, -20, XW, 112);
  for(i = Math.floor((X0 - 65) / 130) * 130 + 65; i < X0 + XW + 130; i += 130){ R('#14101a', i - 34, 40, 68, 8); R('#fff6dc', i - 32, 42, 64, 4); GL(i, 50, 90, .22, '255,240,190'); }
  g = ctx.createLinearGradient(0, 90, 0, 352); g.addColorStop(0, mixCol(b.wall, '#ffffff', .12)); g.addColorStop(1, mixCol(b.wall, '#8a8a9a', .2)); ctx.fillStyle = g; ctx.fillRect(X0, 90, XW, 262);
  R(b.bg, X0, 338, XW, 14); R('rgba(255,255,255,.25)', X0, 338, XW, 2);
  Dn.wall(S, t, X0, XW, nf);
  for(j = 0, i = 352; i < 820; j++){ var rh = 13 + j * 2.6; for(var cx2 = Math.floor(X0 / 48) * 48, ci = Math.floor(X0 / 48); cx2 < X0 + XW + 48; cx2 += 48, ci++){ R(((ci + j) & 1) ? mixCol(b.floor, '#ffffff', .22) : b.floor, cx2, i, 48, rh + 1); } i += rh; }
  R('rgba(255,255,255,.18)', X0, 372, XW, 3);
  var sk = mixCol('#ffe9c0', '#2a2448', nf); R('#14101a', 22, 188, 84, 164); R(sk, 28, 194, 72, 158); R('rgba(255,255,255,.3)', 28, 194, 72, 12); ctx.strokeStyle = '#14101a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(64, 194); ctx.lineTo(64, 352); ctx.stroke(); R('#e0b060', 58, 270, 3, 22); R('#e0b060', 67, 270, 3, 22);
  R('#14101a', 30, 160, 68, 20); R('#2e9a4c', 32, 162, 64, 16); smt('ВЫХОД В ТЦ', 64, 170, 8, '#f4fff0');
  if(near && near.k === 'exit' && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(18, 156, 92, 198, 8); ctx.stroke(); ctx.restore(); }
  Dn.props(S, t, D, X0, XW, nf);
  D.push({y: S.hy, f: function(){ mlHero2(S, t); }});
  D.sort(function(p, q){ return p.y - q.y; }); D.forEach(function(d){ d.f(); });
  mlHearts(S);
  ctx.restore();
  if(S.sellT > 0 && S.sellSay) speechBubble(Dn.sell[0] - cam, Dn.sell[1] - 96, S.sellSay, Math.min(1, S.sellT * 2));
  mlSpeech(S, cam, S.hx - cam, S.hy);
  if(a){ var pc = Math.max(0, Math.min(1, 1 - a.en.left)), lb = {read: '📖 Читаю…', eat: '🍽 Ем…', play: '🎾 Играю…', spa: '✨ Расслабляюсь…'}[a.k]; R('rgba(0,0,0,.55)', 60, 54, 240, 22); R('#34c27a', 62, 56, 236 * pc, 6); smt(lb + ' ' + a.en.it.n, 180, 68, 7, '#fff'); }
}

/* --- кладовая дома --- */
function pantryCount(){ var s = 0, p = game.pantry || {}; for(var k in p) s += p[k]; return s; }
function openPantry(pg){
  homeInit(); var P = game.pantry, ed = SMP.filter(function(p){ return (P[p.id] || 0) > 0 && (p.h || p.t); }), raw = SMP.filter(function(p){ return (P[p.id] || 0) > 0 && !(p.h || p.t); }), per = 5, pages = Math.max(1, Math.ceil(ed.length / per)); pg = Math.max(0, Math.min(pages - 1, pg || 0));
  var items = ed.slice(pg * per, pg * per + per).map(function(p){
    return {t: p.n + ' ×' + P[p.id] + (p.h ? ' · сытость' : '') + (p.t > 0 ? ' · жажда' : ''), f: function(){ if((P[p.id] || 0) <= 0) return; P[p.id]--; if(P[p.id] <= 0) delete P[p.id];
      startAct(p.t > p.h ? 'drink' : 'eat', 2.6, function(){ game.needs.hunger = cl01(game.needs.hunger - p.h); game.needs.thirst = cl01(game.needs.thirst - Math.max(0, p.t)); if(p.t < 0) game.needs.thirst = cl01(game.needs.thirst - p.t * .2); addMin(6); save(); sayHm(p.n + ' — вкусно! Мур.'); }, 1); }}; });
  if(pg < pages - 1) items.push({t: 'Дальше ▶', f: function(){ openPantry(pg + 1); }}); if(pg > 0) items.push({t: '◀ Назад', f: function(){ openPantry(pg - 1); }});
  items.push({t: 'Закрыть кладовую', f: null});
  homeMenu('📦 КЛАДОВАЯ' + (ed.length ? ' (' + (pg + 1) + '/' + pages + ')' : '') + (raw.length ? '. Для готовки: ' + raw.map(function(p){ return p.n.toLowerCase() + '×' + P[p.id]; }).join(', ') : '') + (!ed.length && !raw.length ? ': пусто. Закупись в супермаркете!' : ''), items);
}

function drvFront(kind, x, nf, open){
  if(kind === 'bar') dBarFront(x, nf, open); else if(kind === 'home') dApartFront(x, nf); else if(kind === 'gas') dGasFront(x, nf); else dShopFront(x, nf, kind);
}
function dShopFront(dx, nf, kind){
  var food = kind === 'food', x = dx - 110, y = 150, w = 220, i;
  var c1 = food ? '#4a7a50' : '#7a4a7a', c2 = food ? '#35603c' : '#5a3460', aw = food ? '#3f9a4c' : '#b0508a';
  R('rgba(0,0,0,.3)', x + 6, 470, w, 8); R('#1a0f07', x - 4, y - 8, w + 8, 330);
  var g = ctx.createLinearGradient(0, y, 0, 470); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(x, y, w, 320);
  for(var by = y + 4; by < 470; by += 12) R('rgba(0,0,0,.16)', x, by, w, 1);
  R('#2a1a10', x - 8, y - 10, w + 16, 14); R('rgba(255,255,255,.18)', x - 8, y - 10, w + 16, 3);
  R('#1a0f07', x + 30, y + 14, 160, 40); R('#2a190d', x + 34, y + 18, 152, 32);
  smt(food ? 'ПРОДУКТЫ' : 'ОДЕЖДА', dx, y + 34, 16, nf > .2 ? '#ffe090' : '#e0c080'); if(nf > .2) GL(dx, y + 34, 100, .22, '255,200,100');
  // окна-витрины
  var wg = ctx.createLinearGradient(0, 246, 0, 346); wg.addColorStop(0, '#ffe0a0'); wg.addColorStop(1, '#e0a860');
  [x + 8, x + 148].forEach(function(wx, k){
    R('#1a0f07', wx - 3, 243, 70, 106); ctx.fillStyle = wg; ctx.fillRect(wx, 246, 64, 100); R('rgba(255,255,255,.2)', wx, 246, 64, 12);
    if(food){
      R('#6a4326', wx, 300, 64, 4);
      if(k === 0){ ctx.fillStyle = '#7aa8c8'; ctx.beginPath(); ctx.ellipse(wx + 24, 290, 14, 7, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(wx + 37, 290); ctx.lineTo(wx + 48, 281); ctx.lineTo(wx + 48, 299); ctx.fill(); R('#1a2a3a', wx + 14, 287, 3, 3); }
      else{ ctx.fillStyle = '#f0c850'; ctx.beginPath(); ctx.moveTo(wx + 12, 300); ctx.lineTo(wx + 52, 300); ctx.lineTo(wx + 52, 276); ctx.closePath(); ctx.fill(); R('#c89a28', wx + 30, 290, 5, 5); }
      R('#f4ecd8', wx + 8, 318, 18, 24); R('#c84a3a', wx + 8, 318, 18, 6); R('#f4ecd8', wx + 34, 322, 20, 20); R('#4a8ad0', wx + 34, 322, 20, 6);
    }else{
      var oc = OUTFITS[k ? 4 : 3].c; R('#3a2414', wx + 31, 262, 2, 56); R('#3a2414', wx + 20, 316, 24, 4);
      ctx.fillStyle = '#e8d0b0'; ctx.beginPath(); ctx.arc(wx + 32, 268, 7, 0, 7); ctx.fill();
      R(oc, wx + 20, 276, 24, 34); R(oc, wx + 14, 278, 8, 16); R(oc, wx + 42, 278, 8, 16); R('rgba(255,255,255,.2)', wx + 20, 276, 24, 4);
    }
  });
  R('#1a0f07', dx - 28, 238, 56, 232); R('#5a3418', dx - 25, 241, 50, 229); R('#ffd890', dx - 18, 252, 36, 62); R('#3a2414', dx - 1, 252, 2, 62); R('#e0b060', dx + 15, 372, 5, 5);
  if(nf > .15) GL(dx, 330, 110, .3, '255,200,120');
  for(i = 0; i < 8; i++) R(i & 1 ? aw : '#f4ecd8', dx - 56 + i * 14, 202, 14, 34); ctx.fillStyle = aw; for(i = 0; i < 8; i += 2){ ctx.beginPath(); ctx.arc(dx - 49 + i * 14, 236, 7, 0, Math.PI); ctx.fill(); }
  R('rgba(0,0,0,.25)', dx - 56, 236, 112, 4);
  R('#ffd870', dx + 40, 336, 38, 16); smt('OPEN', dx + 59, 344, 8, '#3a2414');
}
function stItem(k, x, y){
  if(k === 0){ R('#c84a3a', x, y - 24, 18, 24); R('#f4ecd8', x, y - 16, 18, 8); R('#8a2a20', x, y - 24, 18, 3); }
  else if(k === 1){ R('rgba(255,255,255,.55)', x, y - 26, 18, 26); R('#e8a840', x + 2, y - 18, 14, 16); R('#8a6a30', x, y - 28, 18, 3); }
  else if(k === 2){ ctx.fillStyle = '#7aa8c8'; ctx.beginPath(); ctx.ellipse(x + 10, y - 12, 11, 6, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 20, y - 12); ctx.lineTo(x + 28, y - 19); ctx.lineTo(x + 28, y - 5); ctx.fill(); R('#1a2a3a', x + 4, y - 14, 2, 2); }
  else{ ctx.fillStyle = '#f0c850'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26, y); ctx.lineTo(x + 26, y - 16); ctx.closePath(); ctx.fill(); R('#c89a28', x + 8, y - 6, 4, 4); }
}
function renderStore(){
  if(SM){ smRender(); return; } if(ML){ mlRender(); return; }
  var kind = game.store || 'food', food = kind === 'food', i, j, k;
  var wg = ctx.createLinearGradient(0, 0, 0, 410); wg.addColorStop(0, food ? '#e2d4ac' : '#d6bcd2'); wg.addColorStop(1, food ? '#bba878' : '#ab8caa'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 410);
  for(i = 0; i < W; i += 36) R('rgba(0,0,0,.05)', i, 0, 18, 410);
  R(food ? '#8a6a48' : '#5a4660', 0, 410, W, H - 410);
  for(j = 0; j < 8; j++) for(i = 0; i < 9; i++) if((i + j) & 1) R('rgba(0,0,0,.12)', i * 44, 414 + j * 30, 44, 30);
  R('#2a1a10', 0, 408, W, 6);
  R('#1a0f07', 70, 46, 220, 46); R('#2a190d', 74, 50, 212, 38);
  smt(food ? 'ПРОДУКТЫ' : 'ОДЕЖДА', 180, 69, 20, '#ffe090'); GL(180, 69, 120, .2, '255,200,100');
  if(food){
    for(j = 0; j < 2; j++){ var sy = 176 + j * 66; R('#5a3a1e', 14, sy, 332, 7); R('rgba(0,0,0,.25)', 14, sy + 7, 332, 4); for(i = 0; i < 8; i++) stItem((i + j * 2) % 4, 26 + i * 40, sy); }
  }else{
    R('#3a2a1a', 16, 134, 328, 4); R('#3a2a1a', 16, 134, 4, 40); R('#3a2a1a', 340, 134, 4, 40);
    for(i = 0; i < 7; i++){ var hx = 40 + i * 44, oc = OUTFITS[i % OUTFITS.length]; R('#2a1a10', hx - 1, 138, 2, 6); R(oc.c, hx - 13, 144, 26, 34); R(oc.c, hx - 20, 146, 9, 16); R(oc.c, hx + 11, 146, 9, 16); R(oc.l, hx - 13, 144, 26, 4); R(oc.d, hx - 13, 174, 26, 4); }
    R('#5a3a1e', 14, 242, 332, 7); R('rgba(0,0,0,.25)', 14, 249, 332, 4);
    for(i = 0; i < 6; i++){ var fc = OUTFITS[i]; for(k = 0; k < 3; k++){ R(fc.c, 24 + i * 52, 242 - 9 * (k + 1), 44, 9); R(fc.l, 24 + i * 52, 242 - 9 * (k + 1), 44, 2); } }
  }
  R('#4a2e18', 196, 392, 150, 72); R('#6a4326', 190, 386, 162, 10); R('#2a2a30', 284, 364, 36, 22); R('#7ad8a0', 289, 368, 26, 8);
  drawHero(100, 486, .66, 1, {});
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 420); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if(STO && STO.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + STO.fade + ')'; ctx.fillRect(0, 0, W, H); }
}
/* --- декорации --- */
function dsky(hh, nf){
  var sk = skyAt(hh), g = ctx.createLinearGradient(0, 0, 0, 470); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 470);
  if(nf > .15){ for(var i = 0; i < 44; i++){ ctx.globalAlpha = nf * (.35 + .5 * (.5 + .5 * Math.sin(game.time * 1.7 + i))); ctx.fillStyle = '#fff'; ctx.fillRect((i * 83) % W, (i * 47) % 280, i % 4 ? 1.5 : 2.4, i % 4 ? 1.5 : 2.4); } ctx.globalAlpha = 1; }
  if(nf > .3){ ctx.fillStyle = '#f4ecc8'; ctx.beginPath(); ctx.arc(268, 96, 20, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.beginPath(); ctx.arc(274, 92, 17, 0, 7); ctx.fill(); GL(268, 96, 80, .22 * nf, '240,240,200'); }
  else if(hh > 6.5 && hh < 19){ ctx.fillStyle = '#fff2a8'; ctx.beginPath(); ctx.arc(80, 110, 22, 0, 7); ctx.fill(); GL(80, 110, 110, .3, '255,240,160'); }
  if(nf < .8){ ctx.fillStyle = 'rgba(255,255,255,' + (.55 * (1 - nf)) + ')'; for(var c = 0; c < 3; c++){ var cx = ((c * 170 + game.time * 5) % (W + 160)) - 80; ctx.beginPath(); ctx.arc(cx, 150 + c * 28, 18, 0, 7); ctx.arc(cx + 20, 154 + c * 28, 14, 0, 7); ctx.arc(cx - 18, 156 + c * 28, 12, 0, 7); ctx.fill(); } }
}
function dcity(D, par, base, minH, varH, wmin, wvar, col, nf, lit){
  var cell = 70, off = D * par, k0 = Math.floor(off / cell) - 1;
  for(var k = k0; k < k0 + Math.ceil(W / cell) + 3; k++){
    var hsh = Math.abs((k * 2654435761) | 0), bw = wmin + (hsh % wvar), bh = minH + ((hsh >> 3) % varH), bx = k * cell - off;
    ctx.fillStyle = col; ctx.fillRect(bx, base - bh, bw, bh);
    if(lit && nf > .25){ ctx.fillStyle = 'rgba(255,214,130,' + (.85 * nf) + ')'; for(var wy = base - bh + 6; wy < base - 8; wy += 11) for(var wx = bx + 5; wx < bx + bw - 6; wx += 9) if(((wx * 31 + wy * 17 + k) | 0) % 5 < 2) ctx.fillRect(wx, wy, 4, 6); }
  }
}
