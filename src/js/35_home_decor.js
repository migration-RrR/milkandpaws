/* ---------- ремонт дома: выбор цветов мебели, стен, пола за деньги ---------- */
/* Цвета рисуются в кэш комнат (roomImg), поэтому после покупки кэш нужной комнаты сбрасывается.
   game.decor = {id предмета: номер варианта}; 0 — исходный цвет (как было в игре). */
function hexMix(a, b, t){ var x = hex2rgb(a), y = hex2rgb(b); return '#' + [0, 1, 2].map(function(k){ return ('0' + Math.round(x[k] + (y[k] - x[k]) * t).toString(16)).slice(-2); }).join(''); }
function dcWall(c){ return [c, hexMix(c, '#ffffff', .1), hexMix(c, '#000000', .06), hexMix(c, '#ffffff', .04), hexMix(c, '#ffffff', .22), hexMix(c, '#ffffff', .32)]; }
function dcWood(c){ return [c, hexMix(c, '#ffffff', .18), hexMix(c, '#ffffff', .3), hexMix(c, '#ffffff', .08)]; }
function dcSofa(c){ return [c, hexMix(c, '#ffffff', .12), hexMix(c, '#000000', .12), hexMix(c, '#000000', .32)]; }
function dcRug(c, d){ return [hexMix(c, '#000000', .55), c, d || '#e8c078']; }
function dcBlank(c){ return [hexMix(c, '#ffffff', .25), hexMix(c, '#000000', .35), c]; }
function dcOpts(list, f, swi){ return list.map(function(p, i){ var c = i === 0 && p.c ? p.c : f(p.c); return {n: p.n, c: c, sw: c[swi || 0]}; }); }
function dcBathWall(c){ return [c, hexMix(c, '#ffffff', .25), hexMix(c, '#000000', .2)]; }
function dcTile(c){ return [c, hexMix(c, '#ffffff', .08)]; }
function dcTub(b){ return [hexMix(b, '#000000', .16), b, hexMix(b, '#000000', .05), hexMix(b, '#000000', .25), hexMix(b, '#ffffff', .1)]; }
function dcFloorB(c){ return [c[0], c[1], hexMix(c[0], '#ffffff', .1)]; }
function dcFlat(list){ return list.map(function(p){ return {n: p[0], c: [p[1]], sw: p[1]}; }); }

var DECOR = [
  /* спальня (комната 1) */
  {id: 'bwall', room: 1, ic: '🧱', n: 'Стены', price: 600, opts: dcOpts([
    {n: 'Морской серо-синий (как было)', c: ['#2f4048', '#3d525c', '#2c3d47', '#33454f', '#4a5e6a', '#5a6a74']},
    {n: 'Лесной зелёный', c: '#2f4a3a'}, {n: 'Сливовый', c: '#4a2f48'}, {n: 'Тёплый песочный', c: '#6a5638'}, {n: 'Графитовый', c: '#363a40'}, {n: 'Бордовый', c: '#51282c'}], dcWall)},
  {id: 'bfloor', room: 1, ic: '🪵', n: 'Пол', price: 800, opts: dcOpts([
    {n: 'Тёплый орех (как было)', c: ['#8a5a34', '#5a3a1e']}, {n: 'Светлый дуб', c: ['#b89060', '#8a6a40']}, {n: 'Тёмный венге', c: ['#4a3022', '#2a1a10']},
    {n: 'Серый ламинат', c: ['#7a7a80', '#56565c']}, {n: 'Белёный дуб', c: ['#c8b898', '#a89878']}], function(c){ return c; })},
  {id: 'bbed', room: 1, ic: '🛏', n: 'Кровать (каркас)', price: 500, opts: dcOpts([
    {n: 'Орех (как было)', c: ['#5a381e', '#7a5030', '#8a5a2c', '#6a4326']}, {n: 'Светлое дерево', c: '#b08a58'}, {n: 'Чёрная', c: '#2a2a30'}, {n: 'Белая', c: '#c8c4b8'}, {n: 'Красное дерево', c: '#7a2e20'}], dcWood)},
  {id: 'blanket', room: 1, ic: '🧣', n: 'Покрывало', price: 250, opts: dcOpts([
    {n: 'Бирюзовое (как было)', c: ['#6a9a92', '#2f5c58', '#4a8680']}, {n: 'Бордо', c: '#9a4038'}, {n: 'Горчичное', c: '#c8982c'}, {n: 'Лавандовое', c: '#8a78b8'}, {n: 'Графитовое', c: '#4a4e58'}, {n: 'Розовое', c: '#d0708a'}], dcBlank)},
  {id: 'bward', room: 1, ic: '🚪', n: 'Шкаф', price: 450, opts: dcOpts([
    {n: 'Орех (как было)', c: ['#7a5030', '#9a6a3c', '#8a5a2c']}, {n: 'Светлое дерево', c: '#b08a58'}, {n: 'Чёрный', c: '#2a2a30'}, {n: 'Белый', c: '#c8c4b8'}, {n: 'Мятный', c: '#6a9a88'}], function(c){ return [c, hexMix(c, '#ffffff', .2), hexMix(c, '#ffffff', .1)]; })},
  {id: 'bnight', room: 1, ic: '🗄', n: 'Тумбочка', price: 300, opts: dcOpts([
    {n: 'Орех (как было)', c: ['#6a4326', '#a8763e', '#8a5a2c']}, {n: 'Светлое дерево', c: '#a88458'}, {n: 'Чёрная', c: '#34343a'}, {n: 'Белая', c: '#bcb8ac'}, {n: 'Бирюзовая', c: '#4a8680'}], function(c){ return [c, hexMix(c, '#ffffff', .25), hexMix(c, '#ffffff', .12)]; })},
  {id: 'brug', room: 1, ic: '🟫', n: 'Ковёр', price: 250, opts: dcOpts([
    {n: 'Сине-зелёный (как было)', c: ['#2a3a40', '#3a5a60', '#e8c078']}, {n: 'Бордовый', c: '#8a3a38'}, {n: 'Горчичный', c: '#b8882c'}, {n: 'Фиолетовый', c: '#6a4a8a'}, {n: 'Серый', c: '#6a6a72'}], dcRug, 1)},
  {id: 'bcurt', room: 1, ic: '🪟', n: 'Шторы', price: 200, opts: dcFlat([['Бордо (как было)', '#7a3030'], ['Синие', '#30487a'], ['Зелёные', '#306a48'], ['Горчичные', '#a8802c'], ['Кремовые', '#d8d0b8'], ['Серые', '#5a5a64']])},
  /* гостиная (комната 2) */
  {id: 'lwall', room: 2, ic: '🧱', n: 'Стены', price: 600, opts: dcOpts([
    {n: 'Шоколадный (как было)', c: ['#4a3022', '#5a3c28', '#3c2514', '#44291a', '#6a4326', '#6a4326']}, {n: 'Бордовый', c: '#51282c'}, {n: 'Морской', c: '#2f4048'}, {n: 'Оливковый', c: '#4a4a2c'}, {n: 'Графитовый', c: '#363a40'}, {n: 'Кремовый', c: '#8a7a5c'}], dcWall)},
  {id: 'lfloor', room: 2, ic: '🪵', n: 'Пол', price: 800, opts: dcOpts([
    {n: 'Тёплый дуб (как было)', c: ['#9a6a3a', '#5a3818']}, {n: 'Светлый дуб', c: ['#b89060', '#8a6a40']}, {n: 'Тёмный венге', c: ['#4a3022', '#2a1a10']},
    {n: 'Серый ламинат', c: ['#7a7a80', '#56565c']}, {n: 'Белёный дуб', c: ['#c8b898', '#a89878']}], function(c){ return c; })},
  {id: 'lsofa', room: 2, ic: '🛋', n: 'Диван', price: 700, opts: dcOpts([
    {n: 'Бордо (как было)', c: ['#9a4038', '#b0524a', '#8a3430', '#6a2824']}, {n: 'Синий', c: '#3a5a8a'}, {n: 'Изумрудный', c: '#2f7a5a'}, {n: 'Горчичный', c: '#b8882c'}, {n: 'Графитовый', c: '#4a4e58'}, {n: 'Сливочный', c: '#c8b898'}, {n: 'Розовый', c: '#c0607a'}], dcSofa)},
  {id: 'lrug', room: 2, ic: '🟫', n: 'Ковёр', price: 250, opts: dcOpts([
    {n: 'Красный (как было)', c: ['#3a1a14', '#7a2a2a', '#e8c078']}, {n: 'Синий', c: '#2a4a7a'}, {n: 'Зелёный', c: '#2a6a4a'}, {n: 'Горчичный', c: '#b8882c'}, {n: 'Серый', c: '#6a6a72'}], dcRug, 1)},
  {id: 'lcurt', room: 2, ic: '🪟', n: 'Шторы', price: 200, opts: dcFlat([['Бордо (как было)', '#7a3030'], ['Синие', '#30487a'], ['Зелёные', '#306a48'], ['Горчичные', '#a8802c'], ['Кремовые', '#d8d0b8'], ['Серые', '#5a5a64']])},
  {id: 'ny', room: 2, ic: '🎄', n: 'Новогоднее оформление', price: 350, opts: [{n: 'Без украшений (как было)', c: [0], sw: '#6a5a48'}, {n: 'ёлка, гирлянда, венок, носки', c: [1], sw: '#2f7a3a'}], deco: true},
  /* ванная (комната 0) */
  {id: 'hwall', room: 0, ic: '🧱', n: 'Стены', price: 500, opts: dcOpts([
    {n: 'Морская бирюза (как было)', c: ['#3f6c76', '#6f9ea6', '#2a5a64']}, {n: 'Мятный', c: '#4a7a62'}, {n: 'Лавандовый', c: '#6a5a8a'}, {n: 'Песочный', c: '#8a7452'}, {n: 'Нежно-розовый', c: '#a8607a'}, {n: 'Графитовый', c: '#4a4e58'}], dcBathWall)},
  {id: 'htile', room: 0, ic: '🔲', n: 'Плитка', price: 500, opts: dcOpts([
    {n: 'Бирюзовая (как было)', c: ['#9cc6ca', '#a9d0d2']}, {n: 'Белая', c: '#e4e8e6'}, {n: 'Бежевая', c: '#d8c8a0'}, {n: 'Розовая', c: '#e0b0bc'}, {n: 'Графитовая', c: '#6a7078'}, {n: 'Зелёная', c: '#9ac8a4'}], dcTile)},
  {id: 'hfloor', room: 0, ic: '🧩', n: 'Пол', price: 600, opts: dcOpts([
    {n: 'Песочная шахматка (как было)', c: ['#d8caa8', '#aa9b79', '#d8ceb4']}, {n: 'Бело-серый', c: ['#e0e2e0', '#a8acb0']}, {n: 'Чёрно-белый', c: ['#e8e8e8', '#3a3a40']}, {n: 'Терракотовый', c: ['#c88058', '#9a5a3a']}, {n: 'Голубой', c: ['#a8c8d8', '#7a9cb0']}], dcFloorB)},
  {id: 'hvan', room: 0, ic: '🗄', n: 'Тумба с раковиной', price: 300, opts: dcOpts([
    {n: 'Серо-зелёная (как было)', c: ['#6f8f8a', '#7da09a']}, {n: 'Белая', c: '#c8c8c0'}, {n: 'Тёмное дерево', c: '#5a3a26'}, {n: 'Синяя', c: '#3a5a7a'}, {n: 'Розовая', c: '#b0687a'}], function(c){ return [c, hexMix(c, '#ffffff', .1)]; })},
  {id: 'htub', room: 0, ic: '🛁', n: 'Ванна', price: 700, opts: dcOpts([
    {n: 'Белая (как было)', c: ['#cfc7b2', '#f8f2e2', '#ece4d0', '#b5ab92', '#f6f0e0']}, {n: 'Розовая', c: '#f0c8d4'}, {n: 'Голубая', c: '#bcdcec'}, {n: 'Мятная', c: '#c0e4cc'}, {n: 'Чёрная', c: '#4a4a54'}], dcTub, 1)},
  {id: 'hrug', room: 0, ic: '🟫', n: 'Коврик', price: 150, opts: dcOpts([
    {n: 'Бирюзовый (как было)', c: ['#3a2a1a', '#a8c8c4', '#e8dcb8']}, {n: 'Розовый', c: '#d0809a'}, {n: 'Жёлтый', c: '#d8b848'}, {n: 'Синий', c: '#4a6aa8'}, {n: 'Серый', c: '#8a8a92'}], dcRug, 1)},
  /* кухня (комната 3) */
  {id: 'kwall', room: 3, ic: '🧱', n: 'Стены', price: 500, opts: dcOpts([
    {n: 'Тёплый беж (как было)', c: ['#d9c9a6', '#e6d8b8']}, {n: 'Лимонный', c: '#d8cc80'}, {n: 'Мятный', c: '#b0ccb4'}, {n: 'Нежно-розовый', c: '#dcb8b8'}, {n: 'Голубой', c: '#a8c4d4'}, {n: 'Белый', c: '#dcdcd4'}], function(c){ return [c, hexMix(c, '#ffffff', .12)]; })},
  {id: 'ktile', room: 3, ic: '🔲', n: 'Плитка', price: 450, opts: dcOpts([
    {n: 'Зелёная (как было)', c: ['#9ab8a2', '#a8c4ae']}, {n: 'Белая', c: '#e4e8e6'}, {n: 'Синяя', c: '#7a9cc0'}, {n: 'Терракотовая', c: '#c88860'}, {n: 'Жёлтая', c: '#d8c470'}, {n: 'Графитовая', c: '#6a7078'}], dcTile)},
  {id: 'kfloor', room: 3, ic: '🪵', n: 'Пол', price: 700, opts: dcOpts([
    {n: 'Тёплое дерево (как было)', c: ['#b88a56', '#7a5430']}, {n: 'Светлый дуб', c: ['#d0b078', '#a88a58']}, {n: 'Тёмный венге', c: ['#4a3022', '#2a1a10']}, {n: 'Серый ламинат', c: ['#7a7a80', '#56565c']}, {n: 'Терракота', c: ['#b8684a', '#8a4830']}], function(c){ return c; })},
  {id: 'kfridge', room: 3, ic: '🧊', n: 'Холодильник', price: 600, opts: dcFlat([['Мятный (как было)', '#7aa88a'], ['Белый', '#e8e8e0'], ['Красный', '#b0443a'], ['Голубой', '#5a8ab0'], ['Чёрный', '#34343a'], ['Жёлтый', '#d8b038']])},
  {id: 'kstove', room: 3, ic: '🍳', n: 'Плита', price: 500, opts: dcOpts([
    {n: 'Кремовая (как было)', c: ['#efe7d3', '#cfc6b0']}, {n: 'Чёрная', c: '#3a3a42'}, {n: 'Красная', c: '#b0443a'}, {n: 'Мятная', c: '#a8d0b8'}, {n: 'Стальная', c: '#b8bcc0'}], function(c){ return [c, hexMix(c, '#000000', .1)]; })},
  {id: 'kcab', room: 3, ic: '🗄', n: 'Шкафчики', price: 400, opts: dcOpts([
    {n: 'Орех (как было)', c: ['#6d4930', '#8a5a2c', '#e4d8bc']}, {n: 'Белые', c: '#c8c4b8'}, {n: 'Зелёные', c: '#4a7a5a'}, {n: 'Синие', c: '#3a5a7a'}, {n: 'Красные', c: '#9a3a30'}], function(c){ return [c, hexMix(c, '#ffffff', .2), '#e4d8bc']; })},
  {id: 'kchair', room: 3, ic: '🪑', n: 'Подушка на стуле', price: 150, opts: dcFlat([['Красная (как было)', '#c84a3a'], ['Синяя', '#3a6aa8'], ['Зелёная', '#4a8a50'], ['Жёлтая', '#d8b038'], ['Серая', '#6a6a72']])},
  {id: 'ktable', room: 3, ic: '🍽', n: 'Скатерть на столе', price: 200, opts: dcOpts([
    {n: 'Красная (как было)', c: ['#c84a3a', '#f0e4c8']}, {n: 'Синяя', c: '#3a6aa8'}, {n: 'Зелёная', c: '#4a8a50'}, {n: 'Жёлтая', c: '#d8b038'}, {n: 'Лиловая', c: '#8a6aa8'}], function(c){ return [c, '#f0e4c8']; })},
  {id: 'kcurt', room: 3, ic: '🪟', n: 'Занавески', price: 200, opts: dcOpts([
    {n: 'Красные (как было)', c: ['#c84a3a', '#f4ecd8']}, {n: 'Синие', c: '#3a6aa8'}, {n: 'Зелёные', c: '#4a8a50'}, {n: 'Жёлтые', c: '#d8b038'}, {n: 'Розовые', c: '#d0708a'}], function(c){ return [c, '#f4ecd8']; })}
];
var DECOR_BY = {}; DECOR.forEach(function(it){ DECOR_BY[it.id] = it; });
var REN = {pre: null}; /* примерка: {id, i} — цвет показывается, но ещё не куплен */

function decorIdx(id){ var d = game.decor || {}; return d[id] || 0; }
/* цвета предмета (с учётом примерки) — вызывается из рисовалки комнат */
function DC(id){
  var it = DECOR_BY[id], i = (REN.pre && REN.pre.id === id) ? REN.pre.i : decorIdx(id);
  return (it.opts[i] || it.opts[0]).c;
}
function decorRefresh(room){ roomLayer[room] = null; }
function decorPrice(it, i){ return (it.deco && i === 0) ? 0 : it.price; }

function decorSwatch(col){ return '<span style="display:inline-block;width:1.05em;height:1.05em;border-radius:3px;background:' + col + ';border:1px solid #f0e0c0;vertical-align:-.18em;margin-right:.5em"></span>'; }
function decorEnd(){ if(REN.pre){ var it = DECOR_BY[REN.pre.id]; REN.pre = null; decorRefresh(it.room); } }

function openDecor(){
  homeInit(); if(!game.decor) game.decor = {};
  var room = Math.max(0, Math.min(NRM - 1, HM.roomPage));
  var list = DECOR.filter(function(it){ return it.room === room; });
  if(!list.length){ sayHm('Тут перекрашивать нечего. Загляни в спальню или гостиную.', 3.6); return; }
  var items = list.map(function(it){
    var cur = it.opts[decorIdx(it.id)] || it.opts[0];
    return {t: decorSwatch(cur.sw) + it.ic + ' ' + it.n + ' — ' + cur.n.replace(' (как было)', ''), f: function(){ openDecorItem(it); }};
  });
  items.push({t: 'Закрыть', f: null});
  homeMenu('🎨 РЕМОНТ: ' + RNAME[room] + '. Выбери, что перекрасить. У тебя ' + game.money + ' ◈', items);
}
function openDecorItem(it){
  var cur = decorIdx(it.id), items = it.opts.map(function(o, i){
    var here = i === cur;
    return {t: decorSwatch(o.sw) + o.n + (here ? ' ✔ сейчас' : ''), cls: (REN.pre && REN.pre.i === i) ? 'p' : '', f: function(){
      if(here){ decorEnd(); openDecorItem(it); return; }
      REN.pre = {id: it.id, i: i}; decorRefresh(it.room); decorPreview(it); }};
  });
  items.push({t: '← Назад', f: function(){ decorEnd(); openDecor(); }});
  homeMenu(it.ic + ' ' + it.n.toUpperCase() + (it.deco ? ': выбери, как оформить, это сразу видно в комнате. Стоит ' : ': выбери цвет, он сразу виден в комнате. Перекраска ') + it.price + ' ◈', items);
}
function decorPreview(it){
  var i = REN.pre.i, o = it.opts[i], pr = decorPrice(it, i), can = game.money >= pr;
  homeMenu('Примерка: ' + it.n.toLowerCase() + ' — ' + o.n + '. Цена ' + pr + ' ◈, у тебя ' + game.money + ' ◈', [
    can ? {t: pr ? '✔ Купить за ' + pr + ' ◈' : '✔ Убрать украшения (бесплатно)', cls: 'p', f: function(){ decorBuy(it, i); }} : {t: 'Не хватает ' + (pr - game.money) + ' ◈', f: function(){ decorEnd(); openDecor(); }},
    {t: 'Выбрать другой цвет', f: function(){ openDecorItem(it); }},
    {t: 'Отмена (оставить как было)', f: function(){ decorEnd(); openDecor(); }}
  ]);
}
function decorBuy(it, i){
  var pr = decorPrice(it, i); if(game.money < pr){ decorEnd(); return; }
  game.money -= pr; if(!game.decor) game.decor = {}; game.decor[it.id] = i;
  REN.pre = null; decorRefresh(it.room); topBar(); save(); tone(660, .1, 'triangle', .05); tone(990, .14, 'triangle', .04);
  sayHm('Готово! ' + it.n + ' теперь: ' + it.opts[i].n.toLowerCase() + '. Уютненько!', 3.6);
}
