/* ===================== СУПЕРМАРКЕТ MILK & PAWS (локация + тележка + касса) ===================== */
var SM = null, SMW = 1500, SMY0 = 362, SMY1 = 560, SMCAP = 8, SMP = [], SMPB = {};
(function(){
  [
  ['cola','Coca-Cola',7,'Классическая газировка. Лучше всего — ледяная.','#c8281e','#f4ecd8','can',0,28],
  ['pepsi','Pepsi',7,'Сладкая кола в синей банке.','#1f4f9a','#e04040','can',0,28],
  ['sprite','Sprite',7,'Лимонно-лаймовая газировка без цвета, но со вкусом.','#2f9a4a','#e8f4a0','can',0,28],
  ['fanta','Fanta',7,'Апельсиновая газировка для хорошего настроения.','#f08a1c','#ffd060','can',0,28],
  ['lemonade','Лимонад',6,'Домашний лимонад с кислинкой.','#f0d040','#7ac040','bot',0,30],
  ['energy','Энергетик',9,'Бодрит, но не злоупотребляй.','#22262e','#40e0a0','can',0,18],
  ['icetea','Холодный чай',6,'Чёрный чай со льдом и лимоном.','#c8802a','#f4e0a0','bot',0,30],
  ['water','Вода',3,'Обычная питьевая вода.','#bfe4f4','#3a8ac8','bot',0,30],
  ['mineral','Минеральная вода',4,'Слегка газированная, с минералами.','#8ac8a8','#2a7a58','bot',0,32],
  ['orange_j','Апельсиновый сок',8,'Яркий сок из спелых апельсинов.','#f0902a','#fff0c0','carton',3,32],
  ['apple_j','Яблочный сок',8,'Лёгкий яблочный сок.','#a8c840','#f4f0c0','carton',3,32],
  ['cherry_j','Вишнёвый сок',9,'Насыщенный сок с кислинкой.','#8a1830','#f0b0c0','carton',3,32],
  ['cocoa','Какао',7,'Тёплый вкус детства.','#6a3a1e','#f0d0a0','carton',5,25],
  ['milk','Молоко',6,'Любимое молоко всех котов.','#f4f6f8','#4a8ad0','carton',3,38],
  ['kefir','Кефир',5,'Полезный кисломолочный напиток.','#e8f0f4','#3a9a58','carton',4,28],
  ['yogurt','Йогурт',10,'Быстрый перекус. Нужен для рецептов.','#f4e0e8','#d84a78','jar',10,6],
  ['cheese','Сыр',14,'Для бутербродов и запеканки.','#f0c850','#e8a020','pack',14,0],
  ['butter','Сливочное масло',11,'Настоящее, 82%.','#f6e48a','#d8b030','pack',0,0],
  ['sour','Сметана',7,'Густая сметана.','#f8f6ee','#5a9ad0','jar',8,0],
  ['eggs','Яйца',9,'Десяток свежих яиц.','#f4e8d0','#c8b890','tray',0,0],
  ['fish','Рыбка',18,'Для жарки и рецептов.','#7aa8c8','#d8e4ea','tray',0,0],
  ['apple','Яблоки',5,'Сочные красные яблоки.','#d83a2a','#4a8a3a','fruit',12,3],
  ['banana','Бананы',6,'Сладкие бананы.','#f0d040','#8a6a20','long',16,0],
  ['orange','Апельсины',6,'Сочные апельсины.','#f08a1c','#4a8a3a','fruit',10,6],
  ['pear','Груши',6,'Мягкие ароматные груши.','#b8c850','#6a8a2a','fruit',11,4],
  ['grape','Виноград',9,'Сладкий тёмный виноград.','#6a3a8a','#4a8a3a','fruit',12,4],
  ['strawb','Клубника',12,'Ароматная клубника.','#d82a3a','#3a8a3a','fruit',10,4],
  ['potato','Картофель',4,'Для жарки, пюре и супа.','#c8a060','#8a6a30','fruit',0,0],
  ['carrot','Морковь',3,'Хрустящая морковка.','#f08a28','#4a9a3a','long',8,0],
  ['tomato','Помидоры',6,'Спелые помидоры.','#d8382a','#3a8a3a','fruit',8,3],
  ['cucumber','Огурцы',5,'Свежие хрустящие огурцы.','#4a9a3a','#8aca5a','long',8,3],
  ['onion','Лук',3,'Репчатый лук.','#d8a85a','#a87a30','fruit',0,0],
  ['cabbage','Капуста',5,'Белокочанная капуста.','#9ac870','#5a9a40','fruit',0,0],
  ['bread','Хлеб',4,'Свежий ржаной хлеб в пакете.','#c88a48','#e8b868','loaf',25,0],
  ['baton','Батон',4,'Мягкий нарезной батон.','#d8a050','#f0c880','loaf',25,0],
  ['croissant','Круассаны',5,'Хрустящие, слоёные.','#d89a44','#f0c070','loaf',18,0],
  ['donut','Пончики',4,'С розовой глазурью.','#d8a058','#e86a9a','donut',14,0],
  ['muffin','Кексы',5,'Кекс с изюмом.','#a86a3a','#f0d8b0','cake',14,0],
  ['cake','Пирожные',8,'Нежное кремовое пирожное.','#f0e0c0','#e87a9a','cake',16,0],
  ['chips1','Чипсы: сыр',8,'Хрустящие чипсы со вкусом сыра.','#f0b030','#f8e070','bag',14,-4],
  ['chips2','Чипсы: паприка',8,'С паприкой, чуть остренькие.','#c83a2a','#f0a030','bag',14,-4],
  ['chips3','Чипсы: сметана и лук',8,'Классика вечера.','#3a9a58','#f4f0d0','bag',14,-4],
  ['chips4','Чипсы: бекон',8,'Со вкусом копчёного бекона.','#8a4a2a','#e0a060','bag',14,-4],
  ['crouton','Сухарики',4,'Ржаные сухарики с чесноком.','#b8782a','#e8c070','bag',12,-3],
  ['popcorn','Попкорн',5,'Солёный попкорн для кино.','#e8483a','#fff4c0','box',12,-2],
  ['nuts','Солёные орешки',7,'Ореховое ассорти.','#b87a3a','#f0d090','bag',14,-3],
  ['peanut','Арахис',6,'Жареный арахис.','#c8a060','#8a5a2a','bag',14,-2],
  ['cheesesn','Сырные снеки',6,'Хрустящие сырные палочки.','#f0a020','#fff0a0','bag',12,-3],
  ['cracker','Крекеры',5,'Лёгкие солёные крекеры.','#d8b068','#8a5a2a','box',12,-2],
  ['choco','Шоколад',8,'Молочный шоколад.','#5a3220','#d8a840','bar',12,0],
  ['bars','Шоколадные батончики',4,'Батончик с карамелью.','#8a4a2a','#3a6ab0','bar',10,0],
  ['cookie','Печенье',6,'Песочное печенье.','#c8903a','#f4e8c0','box',12,0],
  ['wafer','Вафли',5,'Хрустящие вафли.','#d8a85a','#a02030','box',10,0],
  ['candy','Конфеты',7,'Ассорти в обёртках.','#d83a8a','#f0e0a0','candy',8,0],
  ['marm','Мармелад',6,'Фруктовые мармеладки.','#e84a8a','#f0d040','jar',8,0],
  ['gum','Жевательная резинка',3,'Мятная свежесть.','#3ac0a8','#f4f4f4','pack',0,0],
  ['pasta','Макароны',6,'Твёрдые сорта.','#f0d060','#d84a3a','box',0,0],
  ['rice','Рис',8,'Длиннозёрный рис.','#f4f0e0','#d8a040','sack',0,0],
  ['buck','Гречка',8,'Ядрица, 1 кг.','#8a5a2a','#d8a040','sack',0,0],
  ['flour','Мука',6,'Пшеничная мука.','#f4f0e8','#4a7ac0','sack',0,0],
  ['sugar','Сахар',6,'Белый сахар.','#fcfaf4','#d84a5a','sack',0,0],
  ['salt','Соль',3,'Крупная морская соль.','#e8eef4','#4a6aa8','pack',0,0],
  ['chicken','Курица',22,'Охлаждённая курица.','#f0c8a0','#d8e4ea','tray',0,0],
  ['sausage','Сосиски',12,'Молочные сосиски.','#e07a6a','#f4e0d0','long',18,0],
  ['salami','Колбаса',15,'Варёная колбаса.','#a82a3a','#f0c0b0','long',20,0],
  ['rbook','Книга рецептов',80,'Открывается в холодильнике: готовь сытные блюда.','#8a3a2a','#e0b060','book',0,0],
  ['tea','Чай',6,'Чёрный чай в пакетиках.','#8a3a2a','#e8c070','box',0,6],
  ['coffee','Кофе',12,'Молотый кофе для бодрого утра.','#4a2a16','#d8a840','sack',0,0],
  ['honey','Мёд',14,'Липовый мёд.','#e8a020','#fff0b0','jar',6,0],
  ['jam','Варенье',9,'Малиновое варенье.','#a82a3a','#f4e0d0','jar',8,0],
  ['cereal','Хлопья',8,'Хрустящие хлопья на завтрак.','#e8b040','#c8281e','box',14,0],
  ['oats','Овсянка',5,'Овсяные хлопья.','#e8dcc0','#8a6a3a','sack',0,0],
  ['icecream','Мороженое',9,'Пломбир в стаканчике.','#f4e0e8','#e86a9a','tub',12,0],
  ['popsicle','Эскимо',6,'Сливочное эскимо в шоколаде.','#5a3220','#f4e8d0','ice',8,0],
  ['dumplings','Пельмени',14,'Домашние пельмени.','#f4ecd8','#4a7ac0','pack',0,0],
  ['fries','Картофель фри',10,'Замороженный картофель фри.','#f0c030','#c8281e','bag',0,0],
  ['berries','Замороженные ягоды',12,'Ягодная смесь.','#6a2a5a','#d83a5a','pack',6,2],
  ['catfood','Корм для кота',8,'Паштет с курицей для настоящего кота.','#e87a2a','#f4ecd8','can',30,0],
  ['cattreat','Рыбные лакомства',7,'Хрустящие рыбки-подушечки.','#3a8aa8','#f0d060','pack',12,0],
  ['litter','Наполнитель',11,'Комкующийся наполнитель.','#c8b890','#4a7ac0','sack',0,0],
  ['mouse','Игрушка-мышка',6,'Мышка с погремушкой внутри.','#a8a8b0','#f0a0b0','mouse',0,0],
  ['catnip','Кошачья мята',5,'Баночка свежей кошачьей мяты.','#5aa84a','#f4f4e0','jar',0,0]
  ].forEach(function(r){ var p = {id: r[0], n: r[1], p: r[2], d: r[3], c1: r[4], c2: r[5], sh: r[6], h: r[7], t: r[8]}; SMP.push(p); SMPB[p.id] = p; });
})();
var SMU = [
  {n: 'ГАЗИРОВКА', st: 'fridge', wall: 1, cx: 300, w: 140, it: ['cola','pepsi','sprite','fanta','lemonade','energy','icetea']},
  {n: 'ВОДА И СОКИ', st: 'fridge', wall: 1, cx: 470, w: 140, it: ['water','mineral','orange_j','apple_j','cherry_j','cocoa']},
  {n: 'МОЛОЧНЫЙ ОТДЕЛ', st: 'fridge', wall: 1, cx: 660, w: 172, it: ['milk','kefir','yogurt','cheese','butter','sour','eggs','fish']},
  {n: 'ФРУКТЫ', st: 'crate', wall: 1, cx: 860, w: 140, it: ['apple','banana','orange','pear','grape','strawb']},
  {n: 'ОВОЩИ', st: 'crate', wall: 1, cx: 1020, w: 140, it: ['potato','carrot','tomato','cucumber','onion','cabbage']},
  {n: 'ХЛЕБОБУЛОЧНЫЙ ОТДЕЛ', st: 'shelf', wall: 1, cx: 1190, w: 140, it: ['bread','baton','croissant','donut','muffin','cake']},
  {n: 'ЧИПСЫ', st: 'shelf', cx: 300, w: 76, it: ['chips1','chips2','chips3','chips4']},
  {n: 'СНЕКИ', st: 'shelf', cx: 440, w: 108, it: ['crouton','popcorn','nuts','peanut','cheesesn','cracker']},
  {n: 'СЛАДОСТИ', st: 'shelf', cx: 620, w: 140, it: ['choco','bars','cookie','wafer','candy','marm','gum']},
  {n: 'БАКАЛЕЯ', st: 'shelf', cx: 800, w: 108, it: ['pasta','rice','buck','flour','sugar','salt']},
  {n: 'МЯСО И КНИГИ', st: 'shelf', cx: 930, w: 76, it: ['chicken','sausage','salami','rbook']},
  {n: 'ЧАЙ И ЗАВТРАК', st: 'shelf', cx: 1050, w: 108, it: ['tea','coffee','honey','jam','cereal','oats']},
  {n: 'ЗАМОРОЗКА', st: 'fridge', cx: 1200, w: 108, it: ['icecream','popsicle','dumplings','fries','berries']},
  {n: 'ДЛЯ ПИТОМЦЕВ', st: 'shelf', wall: 1, cx: 1385, w: 140, it: ['catfood','cattreat','litter','mouse','catnip']}
];
var SMOB = [[158, 424, 228, 444], [246, 424, 286, 444], [1340, 464, 1494, 502], [10, 372, 30, 392], [492, 504, 548, 522], [852, 504, 908, 522]];
SMU.forEach(function(u){
  u.pr = Math.max(1, Math.floor((u.w - 12) / 32)); u.rows = Math.ceil(u.it.length / u.pr);
  u.base = u.wall ? 352 : 456; u.k = u.wall ? 1 : .78; u.rh = u.wall ? 50 : 38; u.hdr = u.wall ? 22 : 10; u.h = u.hdr + u.rows * u.rh;
  SMOB.push(u.wall ? [u.cx - u.w / 2 - 4, 340, u.cx + u.w / 2 + 4, 362] : [u.cx - u.w / 2 - 3, 440, u.cx + u.w / 2 + 3, 458]);
});
function drawProd(c, sh, x, by, s, c1, c2){
  c.save(); c.translate(x, by); c.scale(s, s); c.lineWidth = 1.2; c.strokeStyle = '#1a0f07';
  function B(a, b, w, h, col, r){ c.fillStyle = col; c.beginPath(); if(r && c.roundRect) c.roundRect(a, b, w, h, r); else c.rect(a, b, w, h); c.fill(); c.stroke(); }
  function E(cx, cy, rx, ry, col, rot){ c.fillStyle = col; c.beginPath(); c.ellipse(cx, cy, rx, ry, rot || 0, 0, 7); c.fill(); c.stroke(); }
  function Hi(a, b, w, h){ c.fillStyle = 'rgba(255,255,255,.38)'; c.fillRect(a, b, w, h); }
  var p;
  switch(sh){
  case 'can': B(-9, -30, 18, 30, c1, 3); B(-9, -30, 18, 3, '#c8ccd0'); B(-9, -3, 18, 3, '#9aa0a8'); c.fillStyle = c2; c.beginPath(); c.moveTo(-9, -12); c.quadraticCurveTo(0, -20, 9, -13); c.lineTo(9, -7); c.quadraticCurveTo(0, -14, -9, -7); c.fill(); Hi(-6, -26, 2.5, 20); break;
  case 'bot': B(-7, -26, 14, 26, c1, 4); B(-3.5, -33, 7, 8, c1, 2); B(-4, -36, 8, 4, c2); B(-7, -17, 14, 10, c2); Hi(-5, -24, 2, 20); break;
  case 'carton': B(-9, -30, 18, 30, c1); c.fillStyle = c2; c.beginPath(); c.moveTo(-9, -30); c.lineTo(0, -38); c.lineTo(9, -30); c.closePath(); c.fill(); c.stroke(); E(0, -15, 5.5, 5.5, c2); Hi(-7, -28, 2.5, 26); break;
  case 'bag': c.fillStyle = c1; c.beginPath(); c.moveTo(-11, 0); c.lineTo(11, 0); c.lineTo(10, -34); c.lineTo(-10, -34); c.closePath(); c.fill(); c.stroke(); B(-11, -38, 22, 5, c2); E(0, -17, 6.5, 7, c2); Hi(-8, -31, 2.5, 28); break;
  case 'sack': B(-11, -30, 22, 30, c1, 3); B(-11, -34, 22, 6, c2, 2); B(-6, -22, 12, 12, '#f4ecd8'); break;
  case 'bar': B(-13, -12, 26, 12, c1, 2); B(-13, -12, 5, 12, c2); B(8, -12, 5, 12, c2); B(-5, -8, 10, 4, '#f4ecd8'); break;
  case 'box': B(-10, -30, 20, 30, c1); B(-10, -30, 20, 6, c2); B(-6, -20, 12, 12, '#f4ecd8'); E(0, -14, 3, 3, c2); break;
  case 'loaf': E(0, -9, 15, 9, c1); E(-3, -12, 9, 4.5, c2); B(-16, -15, 32, 15, 'rgba(255,255,255,.26)', 6); B(13, -9, 5, 5, c2); break;
  case 'fruit': [[-7, -7], [7, -7], [0, -17]].forEach(function(q){ E(q[0], q[1], 7, 7, c1); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(q[0] - 4, q[1] - 4, 2.5, 2.5); }); c.fillStyle = c2; c.fillRect(-1, -25, 2, 3); break;
  case 'long': E(-6, -13, 4.5, 13, c1, -.35); E(7, -12, 4.5, 13, c1, .3); c.fillStyle = c2; c.fillRect(-12, -27, 5, 4); c.fillRect(8, -26, 5, 4); break;
  case 'jar': B(-8, -20, 16, 20, c1, 3); B(-9, -25, 18, 5, c2); B(-8, -14, 16, 8, '#f4ecd8'); Hi(-6, -18, 2, 14); break;
  case 'pack': B(-12, -12, 24, 12, c1, 2); c.fillStyle = c2; c.beginPath(); c.moveTo(-8, -12); c.lineTo(0, -17); c.lineTo(8, -12); c.fill(); Hi(-10, -10, 20, 2); break;
  case 'tray': B(-14, -7, 28, 7, c2, 2); E(-7, -10, 5, 4, c1); E(2, -10, 5, 4, c1); E(10, -10, 5, 4, c1); break;
  case 'book': B(-10, -30, 20, 30, c1); B(-10, -30, 4, 30, c2); B(-3, -24, 10, 6, '#f4ecd8'); break;
  case 'cake': B(-11, -14, 22, 14, c1, 2); E(0, -14, 11, 4, c2); E(0, -18, 2.5, 2.5, '#c82020'); break;
  case 'donut': E(0, -9, 12, 9, c1); E(0, -11, 12, 8, c2); E(0, -10, 4, 3, '#2a1a10'); c.fillStyle = '#fff'; c.fillRect(-7, -14, 2, 1.5); c.fillRect(5, -12, 2, 1.5); c.fillRect(-2, -17, 2, 1.5); break;
  case 'tub': B(-10, -16, 20, 16, c1, 3); B(-11, -20, 22, 5, c2, 2); E(0, -9, 4, 3, c2); break;
  case 'ice': B(-5, -26, 10, 20, c1, 5); B(-6, -26, 12, 6, c2, 3); B(-1.5, -6, 3, 6, '#d8b878'); break;
  case 'mouse': E(0, -6, 10, 6, c1); E(8, -10, 3, 3, c2); E(-3, -11, 3, 3, c2); c.beginPath(); c.moveTo(-10, -5); c.quadraticCurveTo(-18, -2, -16, -10); c.stroke(); break;
  case 'candy': E(0, -9, 7, 5, c1); [-1, 1].forEach(function(d){ c.fillStyle = c2; c.beginPath(); c.moveTo(d * 6, -9); c.lineTo(d * 13, -14); c.lineTo(d * 13, -4); c.closePath(); c.fill(); c.stroke(); }); break;
  }
  c.restore();
}
function smTot(it){ var s = 0; for(var k in it) s += (SMPB[k] ? SMPB[k].p : 0) * it[k]; return s; }
function smCnt(it){ var s = 0; for(var k in it) s += it[k]; return s; }
function smCt(){ return SM && SM.has ? SM.cn[SM.has] : null; }
function smSay(t, s){ if(SM){ SM.say = t; SM.sayT = s || 3; } }
function smEnter(){
  homeInit(); shopEl.classList.add('hid');
  SM = {hx: 108, hy: 470, face: 1, cam: 0, oy: 0, oyT: 0, k: {}, joy: null, tg: null, walk: false, has: null, rack: 4, near: null, pan: null, pay: null, say: '', sayT: 0, cx: 90, cy: 470, cf: 1, stuck: 0, lastMin: -1, hint: 1,
    npc: smNpcInit(), cn: {cart: {items: {}, park: null, own: false}, bask: {items: {}, park: null, own: false}}};
  $('smui').style.display = 'block'; smClose(); smSync(true);
  setTimeout(function(){ if(SM) smSay('Какой большой магазин! Возьму тележку у входа.', 4); }, 700);
}
function smHide(){ SM = null; var u = $('smui'); if(u) u.style.display = 'none'; }
function smBlocked(x, y, m){
  if(x < 22 || x > SMW - 22 || y < SMY0 || y > SMY1) return true; m = m == null ? 8 : m;
  for(var i = 0; i < SMOB.length; i++){ var r = SMOB[i]; if(x > r[0] - m && x < r[2] + m && y > r[1] - 4 && y < r[3] + 3) return true; }
  return false;
}
function smNearest(S){
  var hx = S.hx, hy = S.hy, best = null, bd = 1e9;
  function c(o, d){ if(d < bd){ best = o; bd = d; } }
  SMU.forEach(function(u){ var dx = Math.abs(hx - u.cx); if(dx <= u.w / 2 + 16 && hy >= u.base + 8 && hy <= u.base + 82) c({k: 'unit', u: u}, dx); });
  if(Math.abs(hx - 215) < 95 && hy >= 446 && hy <= 545) c({k: 'rack'}, Math.abs(hx - 215) - 30);
  if(hx > 1215 && hx < 1338 && hy > 466) c({k: 'pay'}, Math.abs(hx - 1290) - 40);
  if(hx < 150 && hy < 424) c({k: 'exit'}, Math.abs(hx - 85) - 30);
  ['cart', 'bask'].forEach(function(t){ var P = S.cn[t].park; if(!S.has && P){ var d = Math.hypot(hx - P.x, hy - P.y); if(d < 75) c({k: 'park', t: t}, d - 40); } });
  return best;
}
function smActs(S){
  var n = S.near, a = []; if(S.pan || S.pay || !n) n = (S.pan || S.pay) ? null : n;
  if(n){
    if(n.k === 'unit') a.push({t: '🔍 ОСМОТРЕТЬ: ' + n.u.n, f: function(){ smShelf(n.u); }});
    else if(n.k === 'rack' && !S.has){ a.push({t: '🛒 ВЗЯТЬ ТЕЛЕЖКУ', f: function(){ smTake('cart'); }}); a.push({t: '🧺 ВЗЯТЬ КОРЗИНКУ', f: function(){ smTake('bask'); }}); }
    else if(n.k === 'park') a.push({t: n.t === 'cart' ? '🛒 ВЗЯТЬ ТЕЛЕЖКУ' : '🧺 ВЗЯТЬ КОРЗИНКУ', f: function(){ S.has = n.t; S.cn[n.t].park = null; S.cx = S.hx - S.face * 30; S.cy = S.hy; tone(600, .08, 'triangle', .05); }});
    else if(n.k === 'pay') a.push({t: '💳 ОПЛАТИТЬ ПОКУПКИ', f: function(){ smCartView(true); }});
    else if(n.k === 'exit') a.push({t: '🚪 ВЫЙТИ ИЗ МАГАЗИНА', f: smExit});
  }
  if(S.has && !S.pan && !S.pay && a.length < 2) a.push({t: S.has === 'cart' ? 'ОСТАВИТЬ ТЕЛЕЖКУ' : 'ПОСТАВИТЬ КОРЗИНКУ', f: function(){ var C = S.cn[S.has]; C.park = S.has === 'cart' ? {x: S.cx, y: S.cy} : {x: S.hx + S.face * 22, y: S.hy}; S.has = null; tone(300, .08, 'triangle', .05); smSay('Оставил. Можно взять снова.', 2); }});
  return a;
}
function smTake(t){
  var S = SM, C = S.cn[t];
  if(C.own){ smSay(t === 'cart' ? 'Твоя тележка уже где-то в магазине.' : 'Твоя корзинка уже где-то в магазине.', 3); return; }
  C.own = true; S.has = t; if(t === 'cart'){ S.rack--; S.cx = S.hx - S.face * 30; S.cy = S.hy; } tone(560, .08, 'triangle', .05); tone(840, .1, 'triangle', .04);
  smSay(t === 'cart' ? 'Тележка со мной! Поехали за продуктами.' : 'Корзинка (до ' + SMCAP + ' шт.). Для большой закупки лучше тележка.', 3.4);
}
function smExit(){
  var S = SM, n = smCnt(S.cn.cart.items) + smCnt(S.cn.bask.items);
  if(!n){ smHide(); leaveStore(); return; }
  smOpen('<div class="smh"><b>ВЫХОД</b></div><div class="smt">В тележке остались неоплаченные товары (' + n + ' шт.). Выйти без покупок?</div><button class="bt p" id="smy">ВЫЙТИ</button><button class="bt" id="smn">ОСТАТЬСЯ</button>');
  $('smy').onclick = function(){ au(); smHide(); leaveStore(); }; $('smn').onclick = function(){ au(); smClose(); };
}
/* --- панели --- */
function smOpen(html, big){
  var p = big ? $('smcp') : $('smp'); $('smp').style.display = 'none'; $('smcp').style.display = 'none';
  p.innerHTML = html; p.style.display = 'block'; SM.pan = big ? 'cart' : 'shelf'; SM.oyT = big ? 0 : -96; SM.joy = null; SM.tg = null; SM.k = {};
  var cs = p.querySelectorAll('canvas[data-pid]'); for(var i = 0; i < cs.length; i++){ var cc = cs[i], P = SMPB[cc.getAttribute('data-pid')]; drawProd(cc.getContext('2d'), P.sh, cc.width / 2, cc.height - 5, cc.width / 40, P.c1, P.c2); }
}
function smClose(){ $('smp').style.display = 'none'; $('smcp').style.display = 'none'; if(SM){ SM.pan = null; SM.oyT = 0; } }
function smShelf(u){
  var h = '<div class="smh"><b>' + u.n + '</b><span>◈ ' + game.money + '</span><button class="smx" id="smb">✕</button></div><div class="smrow">';
  u.it.forEach(function(id){ var P = SMPB[id]; h += '<div class="smc" data-i="' + id + '"><canvas data-pid="' + id + '" width="48" height="52"></canvas><div>' + P.n + '</div><b>' + P.p + ' ◈</b></div>'; });
  smOpen(h + '</div>'); $('smb').onclick = function(){ au(); smClose(); };
  $('smp').querySelectorAll('.smc').forEach(function(c){ c.onclick = function(){ au(); sClick(); smItem(c.getAttribute('data-i'), u); }; });
}
function smItem(pid, u){
  var P = SMPB[pid], S = SM, q = 1, ct = smCt(), own = pid === 'rbook' && game.owned && game.owned.rbook, mx = pid === 'rbook' ? 1 : 20;
  var inC = ct ? (ct.items[pid] || 0) : 0;
  smOpen('<div class="smh"><b>' + P.n + '</b><span>◈ ' + game.money + '</span><button class="smx" id="smb">◀</button></div><div class="smd"><canvas data-pid="' + pid + '" width="84" height="96"></canvas><div class="smdr"><div class="smn">' + P.p + ' ◈ <small>за шт.</small></div><div class="smt">' + P.d + (inC ? '<br><i>Уже в ' + (S.has === 'cart' ? 'тележке' : 'корзинке') + ': ' + inC + '</i>' : '') + '</div><div class="smq"><button id="qm">−</button><b id="qn">' + q + '</b><button id="qp">＋</button></div></div></div><button class="bt p" id="smadd"></button>');
  function lab(){ var b = $('smadd'); $('qn').textContent = q; b.disabled = !ct || own; b.textContent = own ? 'КНИГА УЖЕ КУПЛЕНА' : (!ct ? 'СНАЧАЛА ВОЗЬМИ ТЕЛЕЖКУ ИЛИ КОРЗИНКУ' : (S.has === 'cart' ? 'ПОЛОЖИТЬ В ТЕЛЕЖКУ' : 'ПОЛОЖИТЬ В КОРЗИНКУ') + ' · ' + P.p * q + ' ◈'); }
  lab();
  $('qm').onclick = function(){ au(); if(q > 1) q--; lab(); }; $('qp').onclick = function(){ au(); if(q < mx) q++; lab(); };
  $('smb').onclick = function(){ au(); smShelf(u); };
  $('smadd').onclick = function(){
    if(!ct) return; au();
    if(S.has === 'bask' && smCnt(ct.items) + q > SMCAP){ tone(220, .15, 'sawtooth', .05); smSay('Корзинка полная! Нужна тележка.', 3); smClose(); return; }
    ct.items[pid] = (ct.items[pid] || 0) + q; tone(700, .07, 'triangle', .06); tone(980, .09, 'triangle', .05); smSay('В ' + (S.has === 'cart' ? 'тележке' : 'корзинке') + ': ' + P.n.toLowerCase() + ' ×' + q, 2.2); smClose(); smSync(true);
  };
}
function smCartView(pay){
  var S = SM, ct = smCt();
  if(!ct){ smSay(pay ? 'Сначала возьми тележку или корзинку.' : 'У меня нет тележки.', 3); return; }
  var ids = Object.keys(ct.items).filter(function(k){ return ct.items[k] > 0; }), tot = smTot(ct.items), isC = S.has === 'cart';
  var h = '<div class="smh"><b>' + (isC ? '🛒 ТЕЛЕЖКА' : '🧺 КОРЗИНКА') + (pay ? ' · КАССА' : '') + '</b><span>◈ ' + game.money + '</span><button class="smx" id="smb">✕</button></div>';
  if(!ids.length) h += '<div class="smt" style="padding:1em 0">Пока пусто. Подойди к стеллажам и выбери продукты.</div>';
  ids.forEach(function(id){ var P = SMPB[id], q = ct.items[id];
    h += '<div class="smr"><canvas data-pid="' + id + '" width="30" height="36"></canvas><div class="smrn">' + P.n + '<small>' + P.p + ' ◈ / шт.</small></div><div class="smrq"><button data-m="' + id + '">−</button><b>' + q + '</b><button data-p="' + id + '">＋</button></div><div class="smrs">' + P.p * q + '</div><button class="smrx" data-x="' + id + '">✕</button></div>'; });
  h += '<div class="smtot">ИТОГО: ' + tot + ' ◈</div>';
  if(pay && ids.length){
    var lack = tot - game.money;
    h += (lack > 0 ? '<div class="smwarn">Не хватает ' + lack + ' ◈. Убери часть товаров из тележки.</div>' : '') + '<button class="bt p" id="smpay"' + (lack > 0 ? ' disabled' : '') + '>ПОДТВЕРДИТЬ ОПЛАТУ · ' + tot + ' ◈</button>';
  }
  smOpen(h, true);
  $('smb').onclick = function(){ au(); smClose(); };
  var p = $('smcp');
  p.querySelectorAll('[data-m]').forEach(function(b){ b.onclick = function(){ au(); var k = b.getAttribute('data-m'); ct.items[k]--; if(ct.items[k] <= 0) delete ct.items[k]; smCartView(pay); smSync(true); }; });
  p.querySelectorAll('[data-p]').forEach(function(b){ b.onclick = function(){ au(); var k = b.getAttribute('data-p'); if(k === 'rbook') return; if(S.has === 'bask' && smCnt(ct.items) >= SMCAP){ smSay('Корзинка полная.', 2); return; } ct.items[k]++; smCartView(pay); smSync(true); }; });
  p.querySelectorAll('[data-x]').forEach(function(b){ b.onclick = function(){ au(); delete ct.items[b.getAttribute('data-x')]; smCartView(pay); smSync(true); }; });
  if($('smpay')) $('smpay').onclick = function(){
    if(smTot(ct.items) > game.money) return; au(); var list = []; Object.keys(ct.items).forEach(function(k){ for(var j = 0; j < Math.min(ct.items[k], 3); j++) list.push(k); });
    list = list.slice(0, 14); smClose(); S.pay = {t: 0, list: list, tot: smTot(ct.items), n: smCnt(ct.items), dur: Math.min(5.5, 1.4 + .32 * list.length), beep: 0, ct: ct};
    S.hx = Math.min(S.hx, 1316); S.hy = Math.max(S.hy, 478); S.face = 1; S.tg = null; S.pan = 'pay';
  };
}
function smPayDone(){
  var S = SM, P = S.pay, ct = P.ct, snap = Object.keys(ct.items).map(function(k){ return [SMPB[k], ct.items[k]]; }); homeInit();
  game.money -= P.tot;
  Object.keys(ct.items).forEach(function(k){ var q = ct.items[k];
    if(k === 'rbook') game.owned.rbook = 1; else if(k === 'fish' || k === 'cheese' || k === 'yogurt') game.food[k] = (game.food[k] || 0) + q; else game.pantry[k] = (game.pantry[k] || 0) + q; });
  ct.items = {}; S.pay = null; game.clock = Math.min(game.clock + 6, 1499);
  topBar(); save(); tone(880, .12, 'triangle'); setTimeout(function(){ tone(1180, .2, 'triangle'); }, 120); smSync(true);
  var m = Math.floor(game.clock), hh = Math.floor(m / 60) % 24, mm = m % 60, h = '<div class="smh"><b>🧾 ЧЕК</b><span>◈ ' + game.money + '</span></div><div class="smrc"><div style="justify-content:center"><b>MILK &amp; PAWS МАРКЕТ</b></div><div style="justify-content:center">КАССА 1 · ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ' · № ' + (1000 + (P.tot * 37 + P.n * 11) % 9000) + '</div><div>--------------------------</div>';
  snap.forEach(function(r){ h += '<div><span>' + r[0].n + ' ' + r[1] + '×' + r[0].p + '</span><span>' + r[0].p * r[1] + '</span></div>'; });
  h += '<div>--------------------------</div><div><b>ТОВАРОВ: ' + P.n + '</b><b>ИТОГО: ' + P.tot + ' ◈</b></div><div><span>ОПЛАТА КАРТОЙ</span><span>ОК</span></div><div><span>БАЛАНС</span><span>' + game.money + ' ◈</span></div><div style="justify-content:center">*** СПАСИБО, МУР! ***</div></div><div class="smt">Продукты уже едут домой: смотри холодильник и кладовую. Тележка свободна.</div><button class="bt p" id="smok">ЗАБРАТЬ ПОКУПКИ</button>';
  smOpen(h); $('smok').onclick = function(){ au(); smClose(); smSay('Покупки оплачены. Мур!', 3); };
}
var SM_LOOK = [
  {f:'#c07030', l:'#f0c890', d:'#8a4a18', p:'striped', cl:'#3a5a3a', cd:'#1e301e', eye:'#3a9a50', a:'cap',    ac:'#c8281e'},
  {f:'#7a8290', l:'#b8c0cc', d:'#4a5260', p:'solid',   cl:'#5a3a4a', cd:'#2a1822', eye:'#4a6a8a', a:'scarf',  ac:'#d8a030'},
  {f:'#f2ead8', l:'#fffaf0', d:'#c4b898', p:'spotted', cl:'#3a4a6a', cd:'#1e2a40', eye:'#c08030', a:'bow',    ac:'#d86088'},
  {f:'#34343c', l:'#f4f0e8', d:'#16161c', p:'tuxedo',  cl:'#8a5a3a', cd:'#4a2e1a', eye:'#8a5a8a', a:'glasses',ac:'#2a2a2a'}
];
var SM_CASH = {f:'#f4f1ea', l:'#ffffff', d:'#aab0bc', p:'spotted', cl:'#3a4a6a', cd:'#1e2a40', eye:'#4a8ad0', a:'none', ac:'#000'};
function smNpcInit(){ var a = []; for(var i = 0; i < 4; i++){ a.push({x: 380 + i * 230, y: 484 + (i % 2) * 44, f: 1, tx: null, ty: 0, w: i * .8, say: '', st: 0, m: false, ph: i * 1.7, k: SM_LOOK[i]}); } return a; }
function smNpcUpd(S, dt){
  S.npc.forEach(function(n){
    if(n.st > 0) n.st -= dt;
    if(n.w > 0){ n.w -= dt; n.m = false; return; }
    if(n.tx == null){ n.tx = 300 + Math.random() * 900; n.ty = 476 + Math.random() * 80; if(smBlocked(n.tx, n.ty, 12)) n.tx = null; return; }
    var dx = n.tx - n.x, dy = n.ty - n.y, d = Math.hypot(dx, dy);
    if(d < 4){ n.tx = null; n.w = 1.5 + Math.random() * 3; n.m = false; if(Math.random() < .55){ n.say = ['Мур, молоко по акции!', 'Где тут рыбка?', 'Так много вкусного…', 'Хочу мороженое!', 'Кассы тут быстрые.'][Math.floor(Math.random() * 5)]; n.st = 2.6; } return; }
    var nx = n.x + dx / d * 38 * dt, ny = n.y + dy / d * 38 * dt;
    if(smBlocked(nx, ny, 6)) n.tx = null; else { n.x = nx; n.y = ny; n.f = dx > 0 ? 1 : -1; n.m = true; }
  });
}
/* общий «барный» кот для магазина: нос смотрит вправо, ноги на y=0, рост ~66 */
/* ---- части кота, которые настраиваются в редакторе внешности ---- */
function smTail(k, sw){
  var OL = 'rgba(18,9,4,.75)', ty = k.tail || 'normal', pts = k.p === 'points', tc = pts ? k.d : k.f;
  var tip = pts ? k.d : (k.tt || ((k.p === 'solid' || k.p === 'spotted') ? k.l : k.d)), ex, ey;
  var P = {
    normal: function(){ ctx.beginPath(); ctx.moveTo(-9, -12); ctx.bezierCurveTo(-26, -10, -30 + sw, -26, -22 + sw, -40); ex = -22 + sw; ey = -40; },
    long: function(){ ctx.beginPath(); ctx.moveTo(-9, -12); ctx.bezierCurveTo(-30, -8, -40 + sw, -28, -26 + sw, -56); ex = -26 + sw; ey = -56; },
    curl: function(){ ctx.beginPath(); ctx.moveTo(-9, -12); ctx.bezierCurveTo(-30, -10, -36, -30, -26 + sw * .4, -40); ctx.bezierCurveTo(-20 + sw * .4, -47, -11 + sw * .4, -42, -15 + sw * .4, -35); ex = -15 + sw * .4; ey = -35; }
  };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if(ty === 'bob'){
    ctx.fillStyle = tc; ctx.strokeStyle = OL; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(-15, -15, 5.4, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = tip; ctx.globalAlpha = .75; ctx.beginPath(); ctx.arc(-17, -16, 2.4, 0, 7); ctx.fill(); ctx.globalAlpha = 1; ctx.lineCap = 'butt'; return;
  }
  if(ty === 'fluffy'){
    /* пышный хвост-плюмаж: сужается к основанию и к кончику, край в виде шерсти */
    var p0 = [-9, -12], p1 = [-27, -8], p2 = [-32 + sw, -28], p3 = [-21 + sw, -49], N = 16, L = [], R = [], i, t, u, x, y, dx, dy, d, wd, nz;
    for(i = 0; i <= N; i++){
      t = i / N; u = 1 - t;
      x = u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0]; y = u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1];
      dx = 3*u*u*(p1[0]-p0[0]) + 6*u*t*(p2[0]-p1[0]) + 3*t*t*(p3[0]-p2[0]); dy = 3*u*u*(p1[1]-p0[1]) + 6*u*t*(p2[1]-p1[1]) + 3*t*t*(p3[1]-p2[1]);
      d = Math.sqrt(dx*dx + dy*dy) || 1; nz = i % 2 ? .9 : 0;
      wd = (3.2 + 3.6 * Math.pow(Math.sin(Math.PI * Math.min(1, t * .9 + .05)), .7)) * (i === N ? .35 : 1) + nz;
      L.push([x - dy / d * wd, y + dx / d * wd]); R.push([x + dy / d * wd, y - dx / d * wd]);
    }
    ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]);
    for(i = 1; i <= N; i++) ctx.lineTo(L[i][0], L[i][1]);
    for(i = N; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]);
    ctx.closePath();
    var tg = ctx.createLinearGradient(p0[0], p0[1], p3[0], p3[1]); tg.addColorStop(0, tc); tg.addColorStop(.62, tc); tg.addColorStop(1, tip);
    ctx.fillStyle = tg; ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.globalAlpha = .22; ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.beginPath(); for(i = 2; i < N - 1; i++){ if(i === 2) ctx.moveTo((L[i][0] + R[i][0]) / 2, (L[i][1] + R[i][1]) / 2); else ctx.lineTo((L[i][0] + R[i][0]) / 2, (L[i][1] + R[i][1]) / 2); } ctx.stroke(); ctx.globalAlpha = 1; ctx.lineCap = 'butt'; return;
  }
  var f = P[ty === 'fluffy' || ty === 'ringed' ? 'normal' : ty] || P.normal, w = ty === 'fluffy' ? 10.5 : ty === 'long' ? 5 : 6;
  f(); ctx.strokeStyle = OL; ctx.lineWidth = w + 2.6; ctx.stroke();
  f(); ctx.strokeStyle = tc; ctx.lineWidth = w; ctx.stroke();
  if(k.p === 'calico'){ ctx.save(); f(); ctx.strokeStyle = k.o; ctx.lineWidth = w; ctx.setLineDash([11, 80]); ctx.lineDashOffset = -12; ctx.stroke(); ctx.restore(); }
  if(ty === 'fluffy'){ f(); ctx.strokeStyle = tip; ctx.globalAlpha = .35; ctx.lineWidth = 4; ctx.stroke(); ctx.globalAlpha = 1; for(var q = 0; q < 5; q++){ var tt = q / 4, fx2 = -9 + (ex + 9) * tt * 1.08 - 3.5 * Math.sin(tt * 3.14), fy2 = -12 + (ey + 12) * tt; ctx.fillStyle = tc; ctx.beginPath(); ctx.arc(fx2 - 3, fy2, 2.6, 0, 7); ctx.fill(); } }
  if(ty === 'ringed'){ ctx.save(); f(); ctx.strokeStyle = (catLum(k.f) < 80) ? k.l : k.d; ctx.lineWidth = w; ctx.setLineDash([3.4, 6]); ctx.globalAlpha = .85; ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = (ty === 'ringed') ? ((catLum(k.f) < 80) ? k.l : k.d) : tip; ctx.beginPath(); ctx.arc(ex, ey, ty === 'fluffy' ? 5.6 : ty === 'long' ? 3 : 3.6, 0, 7); ctx.fill(); ctx.lineCap = 'butt';
}
function smNeck(k, by, OL){
  var a = k.a, c = k.ac || '#e8789a';
  if(a === 'bell'){ ctx.fillStyle = c; rr(-9.5, by + 1.6, 19, 4, 2); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = '#f0c030'; ctx.beginPath(); ctx.arc(0, by + 8, 3, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a6a10'; ctx.fillRect(-.7, by + 8.2, 1.4, 2); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(-.9, by + 7, .8, 0, 7); ctx.fill(); }
  else if(a === 'bandana'){ ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-11.5, by + 1.5); ctx.lineTo(11.5, by + 1.5); ctx.lineTo(0, by + 14.5); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.75)'; [[-5, 4.5], [4, 5], [0, 9]].forEach(function(d){ ctx.beginPath(); ctx.arc(d[0], by + d[1], 1, 0, 7); ctx.fill(); }); }
  else if(a === 'bowtie'){ ctx.fillStyle = c; ctx.strokeStyle = OL; ctx.lineWidth = 1; [-1, 1].forEach(function(m){ ctx.beginPath(); ctx.moveTo(0, by + 5); ctx.lineTo(m * 8, by + 1.2); ctx.lineTo(m * 8, by + 8.8); ctx.closePath(); ctx.fill(); ctx.stroke(); }); ctx.beginPath(); ctx.arc(0, by + 5, 2.1, 0, 7); ctx.fill(); ctx.stroke(); }
}
function smHeadAcc(k, hx, hy, OL){
  var a = k.a, c = k.ac || '#e8789a'; ctx.lineJoin = 'round';
  if(a === 'flower'){
    var fx = hx + 12.5, fy = hy - 13; ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.fillStyle = c;
    for(var i = 0; i < 5; i++){ var an = i / 5 * 6.2832 - 1.57; ctx.beginPath(); ctx.arc(fx + Math.cos(an) * 3.6, fy + Math.sin(an) * 3.6, 3, 0, 7); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(fx, fy, 2.3, 0, 7); ctx.fill(); ctx.stroke();
  } else if(a === 'crown'){
    ctx.fillStyle = '#f0c030'; ctx.strokeStyle = OL; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(hx - 10, hy - 14); ctx.lineTo(hx - 11, hy - 25); ctx.lineTo(hx - 5, hy - 19.5); ctx.lineTo(hx, hy - 27); ctx.lineTo(hx + 5, hy - 19.5); ctx.lineTo(hx + 11, hy - 25); ctx.lineTo(hx + 10, hy - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c; [[-5.5, -17], [0, -17.5], [5.5, -17]].forEach(function(d){ ctx.beginPath(); ctx.arc(hx + d[0], hy + d[1], 1.5, 0, 7); ctx.fill(); });
  } else if(a === 'hairpin'){
    ctx.fillStyle = c; ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.beginPath(); for(var j = 0; j < 10; j++){ var ar = j * Math.PI / 5 - 1.57, rr2 = j % 2 ? 2.2 : 5; ctx.lineTo(hx + 11 + Math.cos(ar) * rr2, hy - 11 + Math.sin(ar) * rr2); } ctx.closePath(); ctx.fill(); ctx.stroke();
  }
}
function smMarks(k, hx, hy, fx){
  var m = k.mk, W = '#fbf8f2'; if(!m || m === 'none') return;
  if(m === 'blaze'){ ctx.fillStyle = W; ctx.beginPath(); ctx.moveTo(fx - 2.4, hy - 16); ctx.lineTo(fx + 2.4, hy - 16); ctx.lineTo(fx + 3.6, hy + 2); ctx.lineTo(fx + 5, hy + 8); ctx.lineTo(fx - 5, hy + 8); ctx.lineTo(fx - 3.6, hy + 2); ctx.closePath(); ctx.fill(); }
  else if(m === 'mask'){ ctx.globalAlpha = .78; ctx.fillStyle = k.d; ctx.beginPath(); ctx.ellipse(fx, hy + 5.5, 11, 8.5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx, hy - 3, 6.5, 8, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  else if(m === 'patch'){ ctx.fillStyle = k.d; ctx.globalAlpha = .88; ctx.beginPath(); ctx.ellipse(fx + 9, hy - 3, 9.5, 9, .2, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  else if(m === 'muzzle'){ ctx.fillStyle = W; ctx.beginPath(); ctx.ellipse(fx, hy + 9.5, 12, 7, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx - 5, hy + 5.5, 6, 4.8, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx + 5, hy + 5.5, 6, 4.8, 0, 0, 7); ctx.fill(); }
  else if(m === 'star'){ ctx.fillStyle = W; ctx.beginPath(); for(var i = 0; i < 10; i++){ var an = i * Math.PI / 5 - 1.57, r = i % 2 ? 1.8 : 4.4; ctx.lineTo(fx + Math.cos(an) * r, hy - 10 + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); }
  else if(m === 'freckles'){ ctx.fillStyle = k.d; ctx.globalAlpha = .65; [[-14, 3], [-11, 6], [-16, 6.4], [14, 3], [11, 6], [16, 6.4], [-4, -1.2], [4, -1.2]].forEach(function(d, q){ if(q > 5) return; ctx.beginPath(); ctx.arc(fx + d[0], hy + d[1], 1, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1; }
}
function smMuzzle(k, fx, hy){
  var nc = k.nose || '#d87888', mo = k.mouth || 'normal', wh = k.wh || 'normal';
  ctx.fillStyle = nc; ctx.beginPath(); ctx.moveTo(fx - 2.1, hy + 3.9); ctx.quadraticCurveTo(fx, hy + 3.2, fx + 2.1, hy + 3.9); ctx.quadraticCurveTo(fx + 1.8, hy + 6, fx, hy + 7.2); ctx.quadraticCurveTo(fx - 1.8, hy + 6, fx - 2.1, hy + 3.9); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(fx - .7, hy + 4.4, .8, .45, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 1; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(fx, hy + 7); ctx.lineTo(fx, hy + 8.5);
  if(mo === 'smile'){ ctx.moveTo(fx - 5.2, hy + 8.2); ctx.quadraticCurveTo(fx, hy + 14, fx + 5.2, hy + 8.2); }
  else if(mo === 'tiny'){ ctx.moveTo(fx - 1.6, hy + 9.6); ctx.quadraticCurveTo(fx, hy + 10.8, fx + 1.6, hy + 9.6); }
  else { ctx.moveTo(fx, hy + 8.5); ctx.quadraticCurveTo(fx - 2.2, hy + 11, fx - 4, hy + 8.5); ctx.moveTo(fx, hy + 8.5); ctx.quadraticCurveTo(fx + 2.2, hy + 11, fx + 4, hy + 8.5); }
  ctx.stroke();
  if(mo === 'tongue'){ ctx.fillStyle = '#ee7a90'; ctx.strokeStyle = 'rgba(80,20,30,.6)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(fx - 1.6, hy + 10.3); ctx.lineTo(fx + 1.6, hy + 10.3); ctx.quadraticCurveTo(fx + 2, hy + 13.6, fx, hy + 13.6); ctx.quadraticCurveTo(fx - 2, hy + 13.6, fx - 1.6, hy + 10.3); ctx.fill(); ctx.stroke(); }
  if(wh === 'none'){ ctx.lineCap = 'butt'; return; }
  ctx.strokeStyle = (wh === 'white' || catLum(k.f) < 90) ? 'rgba(244,240,230,.85)' : 'rgba(90,65,48,.55)'; ctx.lineWidth = .8;
  var n = wh === 'long' ? 3 : 2, len = wh === 'long' ? 24 : 17;
  [-1, 1].forEach(function(m){ for(var q = 0; q < n; q++){ ctx.beginPath(); var y0 = hy + 5.6 + q * (n > 2 ? 1.8 : 2), y1 = hy + 3 + q * (n > 2 ? 4 : 4) - (n > 2 ? 1 : 0); ctx.moveTo(fx + m * 6, y0); if(wh === 'curly') ctx.quadraticCurveTo(fx + m * 12, y0 - 4 + q * 3, fx + m * 18, y1 + 3 + q * 2); else ctx.lineTo(fx + m * len, y1); ctx.stroke(); } });
  ctx.lineCap = 'butt';
}
function smCatFig(k, t, ph, walk, o){
  o = o || {}; var OL = 'rgba(18,9,4,.75)', sw = Math.sin(t * 1.8 + ph) * 5, wk = walk ? Math.sin(t * 10 + ph) * 3 : 0, bob = walk ? Math.abs(Math.sin(t * 10 + ph)) * 1.5 : Math.sin(t * 2.2 + ph) * .6;
  ctx.lineJoin = 'round';
  // хвост
  ctx.save(); ctx.translate(0, o.sit ? 11 : 0); smTail(k, sw); ctx.restore();
  var lgc = k.lg === 'socks' ? '#fbf8f2' : (k.lg === 'dark' || k.p === 'points') ? k.d : null;
  // задние лапки
  if(o.sit){
    ctx.strokeStyle = OL; ctx.lineWidth = 1.3;
    ctx.fillStyle = k.f; rr(-6, -9, 26, 8, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = lgc || k.l; rr(13, -9, 8, 8, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = k.f; rr(-2, -4, 26, 7, 3.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = lgc || k.l; rr(17, -4, 8, 7, 3.5); ctx.fill(); ctx.stroke();
  }else [-1, 1].forEach(function(m){ var lx = m * 7 - 5 + (m > 0 ? wk : -wk) * .6; ctx.fillStyle = k.f; ctx.strokeStyle = OL; ctx.lineWidth = 1.3; rr(lx - 3.5, -13, 9, 13, 4); ctx.fill(); ctx.stroke(); if(lgc){ ctx.fillStyle = lgc; rr(lx - 3.5, -6.5, 9, 6.5, 3.2); ctx.fill(); } ctx.fillStyle = lgc || k.l; ctx.beginPath(); ctx.ellipse(lx + 1, -1.5, 5.4, 2.6, 0, 0, 7); ctx.fill(); });
  // тело + одежда
  var by = -38 - bob + (o.sit ? 11 : 0);
  ctx.fillStyle = k.f; rr(-12, by, 24, 28, 10); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1.5; ctx.stroke();
  if(k.p === 'calico'){ ctx.save(); rr(-12, by, 24, 28, 10); ctx.clip(); ctx.fillStyle = k.d; ctx.fillRect(-12, by - 2, 13, 14); ctx.fillStyle = k.o; ctx.beginPath(); ctx.ellipse(8, by + 20, 9, 8, 0, 0, 7); ctx.fill(); ctx.restore(); }
  if(k.p === 'tuxedo'){ ctx.fillStyle = k.l; rr(-6, by + 6, 12, 20, 6); ctx.fill(); }
  if(k.p === 'striped'){ ctx.fillStyle = k.d; ctx.globalAlpha = .7; for(var i = 0; i < 3; i++){ ctx.fillRect(-12, by + 6 + i * 7, 4, 2.2); ctx.fillRect(8, by + 6 + i * 7, 4, 2.2); } ctx.globalAlpha = 1; }
  if(o.dress){
    ctx.fillStyle = k.cl; rr(-10, by + 8, 20, 17, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = k.cd; ctx.fillRect(-10, by + 8, 20, 2.4);
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-8, by + 11, 2.5, 11);
    o.dress(by);
  }else npcDress(k, by, 0, 12.5);
  // передние лапки
  [-1, 1].forEach(function(m){ var lx = m * 9;
    if(o.arm != null && m > 0){
      ctx.save(); ctx.translate(9, by + 13); ctx.rotate(o.arm);
      ctx.fillStyle = k.cl; ctx.strokeStyle = OL; ctx.lineWidth = 1.2; rr(-3.4, 0, 6.8, 11, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = k.f; rr(-3.4, 9, 6.8, 8, 3.4); ctx.fill(); ctx.stroke(); if(lgc){ ctx.fillStyle = lgc; rr(-3.4, 12.8, 6.8, 4.2, 2); ctx.fill(); ctx.stroke(); } ctx.fillStyle = lgc || k.l; ctx.beginPath(); ctx.ellipse(0, 14.5, 2.4, 1.6, 0, 0, 7); ctx.fill();
      if(o.armItem === 'drink'){ ctx.fillStyle = 'rgba(235,245,255,.85)'; ctx.fillRect(-5, 15, 8, 9); ctx.fillStyle = '#f8f8f4'; ctx.fillRect(-4.5, 17, 7, 6); }
      if(o.armItem === 'eat'){ ctx.fillStyle = '#c8c8c8'; ctx.fillRect(1, 15, 1.2, 8); ctx.fillRect(0, 14, 3.4, 1.2); }
      if(o.armItem === 'cup'){ ctx.fillStyle = '#f4ecd8'; ctx.beginPath(); ctx.moveTo(-5.5, 15); ctx.lineTo(4.5, 15); ctx.lineTo(3.2, 25); ctx.lineTo(-4.2, 25); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(18,9,4,.75)'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = o.cupCol || '#8a5a30'; ctx.fillRect(-4.6, 18.5, 8.6, 3.6); ctx.fillStyle = '#3a2414'; ctx.fillRect(-6, 13.6, 11.4, 2.6);
        ctx.save(); ctx.translate(-.5, 12.5); ctx.rotate(-o.arm); ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 1; for(var sq = -1; sq <= 1; sq += 2){ ctx.beginPath(); ctx.moveTo(sq * 2, 0); ctx.quadraticCurveTo(sq * 2 + Math.sin(t * 3 + sq) * 2.5, -4, sq * 2, -8 - Math.abs(Math.sin(t * 2)) * 2); ctx.stroke(); } ctx.restore(); }
      ctx.restore(); return;
    }
    ctx.fillStyle = k.f; ctx.strokeStyle = OL; ctx.lineWidth = 1.2; rr(lx - 3.2, by + 22 + (m > 0 ? -wk : wk) * .3, 6.4, 8, 3); ctx.fill(); ctx.stroke(); if(lgc){ ctx.fillStyle = lgc; rr(lx - 3.2, by + 26 + (m > 0 ? -wk : wk) * .3, 6.4, 4, 2); ctx.fill(); ctx.stroke(); }
    var slv = o.sleeve || (o.dress ? null : k.cl); if(slv){ ctx.fillStyle = slv; rr(lx - 3.5, by + 21.5 + (m > 0 ? -wk : wk) * .3, 7, 4.2, 2); ctx.fill(); ctx.stroke(); } });
  // шарф
  if(k.a === 'scarf'){ ctx.fillStyle = k.ac; rr(-11, by - 1, 22, 7, 3); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = k.ac; rr(2, by + 4, 6, 13, 2); ctx.fill(); ctx.stroke(); }
  smNeck(k, by, OL);
  // голова
  var hx = 1, hy = by - 13 + (o.headDy || 0), hw = 40, hh = 31, fx = hx + (k.yaw || 0) * 5;
  [-1, 1].forEach(function(m){ drawEar(ctx, hx, hy, m, k.ep || EAR_N, k.earc ? k.earc[m < 0 ? 0 : 1] : k.f, OL); });
  ctx.fillStyle = k.f; rr(hx - hw / 2, hy - hh / 2, hw, hh, 15); ctx.fill();
  var g = ctx.createLinearGradient(0, hy - hh / 2, 0, hy + hh / 2); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.14)'); ctx.fillStyle = g; ctx.fill();
  ctx.save(); rr(hx - hw / 2, hy - hh / 2, hw, hh, 15); ctx.clip();
  if(k.p === 'tuxedo'){ ctx.fillStyle = k.l; ctx.beginPath(); ctx.ellipse(fx, hy + 8, 9, 6.5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx, hy - 8); ctx.lineTo(fx - 3, hy + 3); ctx.lineTo(fx + 3, hy + 3); ctx.fill(); }
  else{ ctx.globalAlpha = .6; ctx.fillStyle = k.l; ctx.beginPath(); ctx.ellipse(fx, hy + 8, 9, 6, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  if(k.p === 'striped'){ ctx.fillStyle = k.d; ctx.globalAlpha = .7; ctx.fillRect(hx - 1, hy - 15, 2, 6); ctx.fillRect(hx - 5, hy - 15, 2, 4); ctx.fillRect(hx + 3, hy - 15, 2, 4); ctx.fillRect(hx - 19, hy - 1, 5, 1.6); ctx.fillRect(hx + 14, hy - 1, 5, 1.6); ctx.globalAlpha = 1; }
  if(k.p === 'calico'){ ctx.fillStyle = k.d; ctx.beginPath(); ctx.ellipse(hx - 13, hy - 9, 11, 9, -.3, 0, 7); ctx.fill(); ctx.fillStyle = k.o; ctx.beginPath(); ctx.ellipse(hx + 13, hy - 8, 10, 8, .3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx + 2, hy - 14, 4, 3, 0, 0, 7); ctx.fill(); }
  if(k.p === 'spotted'){ ctx.fillStyle = k.d; ctx.globalAlpha = .55; ctx.beginPath(); ctx.ellipse(hx - 11, hy - 8, 5, 4, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx + 12, hy - 6, 4, 3.4, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  if(k.p === 'points'){ ctx.globalAlpha = .85; ctx.fillStyle = k.d; ctx.beginPath(); ctx.ellipse(fx, hy + 4, 12.5, 10, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  smMarks(k, hx, hy, fx);
  ctx.restore();
  rr(hx - hw / 2, hy - hh / 2, hw, hh, 15); ctx.strokeStyle = OL; ctx.lineWidth = 1.5; ctx.stroke();
  if((k.ep || EAR_N).fold > .5) [-1, 1].forEach(function(m){ drawFoldFlap(ctx, hx, hy, m, k.earc ? k.earc[m < 0 ? 0 : 1] : k.f, OL); });
  // румянец
  var bl = k.blush === 'none' ? 0 : k.blush === 'strong' ? .68 : .4; if(bl){ ctx.fillStyle = 'rgba(255,120,145,' + bl + ')'; ctx.beginPath(); ctx.ellipse(fx - 13, hy + 5, 4 + (bl > .5 ? 1.2 : 0), 2.6 + (bl > .5 ? .6 : 0), 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx + 13, hy + 5, 4 + (bl > .5 ? 1.2 : 0), 2.6 + (bl > .5 ? .6 : 0), 0, 0, 7); ctx.fill(); }
  // глаза
  var ey = hy - 1, blink = Math.sin(t * .8 + ph * 2) > .965 || !!o.eyesClosed;
  [fx - 8, fx + 8].forEach(function(e, ei){ drawEye(ctx, e, ey, ei ? 1 : -1, k.es || EYE_N, ei ? (k.eye2 || k.eye) : k.eye, blink, k.d, k.f); });
  // нос, рот, усы
  smMuzzle(k, fx, hy);
  if(o.chew){ /* жуёт: рот открывается и закрывается, щёчки надуваются */
    var cp = .5 + .5 * Math.sin(t * o.chew);
    ctx.fillStyle = '#8a2a38'; ctx.beginPath(); ctx.ellipse(fx, hy + 10.4, 2.6 + cp * 1.4, .6 + cp * 2.6, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#3a2414'; ctx.lineWidth = .7; ctx.stroke();
    ctx.fillStyle = 'rgba(255,130,150,' + (.2 + .3 * cp) + ')'; ctx.beginPath(); ctx.ellipse(fx - 13, hy + 6, 4.5 + cp * 2, 3.2 + cp * 1.4, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx + 13, hy + 6, 4.5 + cp * 2, 3.2 + cp * 1.4, 0, 0, 7); ctx.fill();
  }
  // аксессуары
  if(k.a === 'cap'){ ctx.fillStyle = k.ac; rr(hx - 15, hy - 20, 30, 11, 5); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1.2; ctx.stroke(); ctx.fillStyle = '#2a180c'; ctx.fillRect(hx - 18, hy - 11, 36, 2.6); }
  if(k.a === 'bow'){ ctx.fillStyle = k.ac; ctx.beginPath(); ctx.moveTo(hx + 12, hy - 15); ctx.lineTo(hx + 20, hy - 20); ctx.lineTo(hx + 20, hy - 10); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(hx + 12, hy - 15); ctx.lineTo(hx + 4, hy - 20); ctx.lineTo(hx + 4, hy - 10); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.stroke(); }
  if(k.a === 'glasses'){ ctx.strokeStyle = k.ac; ctx.lineWidth = 1.5; [hx - 8, hx + 8].forEach(function(e){ ctx.beginPath(); ctx.arc(e, ey, 6.4, 0, 7); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(hx - 1.6, ey); ctx.lineTo(hx + 1.6, ey); ctx.stroke(); }
  smHeadAcc(k, hx, hy, OL);
  if(o.after) o.after(hx, hy, by);
}
function smCatDraw(n, t){
  FS(n.x, n.y + 2, 36, 7); ctx.save(); ctx.translate(n.x, n.y); ctx.scale(n.f, 1);
  smCatFig(n.k, t, n.ph, n.m); ctx.restore();
}
/* --- обновление --- */
function smSync(force){
  var S = SM; if(!S) return; var ct = smCt(), key = (S.has || '-') + '|' + (ct ? smCnt(ct.items) : 0) + '|' + game.money;
  if(force || key !== S.cbKey){ S.cbKey = key; $('smcb').innerHTML = (S.has === 'bask' ? '🧺' : '🛒') + ' <b>' + (ct ? smCnt(ct.items) : 0) + '</b>'; }
}
function smUpdate(dt){
  var S = SM; if(!S) return; homeInit();
  if(S.sayT > 0) S.sayT -= dt;
  S.oy += (S.oyT - S.oy) * Math.min(1, dt * 9); smNpcUpd(S, dt);
  if(S.pay){
    var P = S.pay; P.t += dt; var idx = Math.floor(P.t / .32); if(idx > P.beep && idx <= P.list.length){ P.beep = idx; tone(1000 + (idx % 3) * 120, .06, 'square', .04); }
    if(P.t >= P.dur) smPayDone();
  }
  if(S.sit && (S.joy || S.k.l || S.k.r || S.k.u || S.k.d || S.tg)) mlStand(S);
  var busy = !!S.pan || !!S.pay || !!S.sit, vx = 0, vy = 0;
  if(!busy){
    if(S.joy){ vx = S.joy.x; vy = S.joy.y; }
    else if(S.k.l || S.k.r || S.k.u || S.k.d){ vx = (S.k.r ? 1 : 0) - (S.k.l ? 1 : 0); vy = (S.k.d ? 1 : 0) - (S.k.u ? 1 : 0); S.tg = null; }
    else if(S.tg){ var dx = S.tg.x - S.hx, dy = S.tg.y - S.hy, d = Math.hypot(dx, dy); if(d < 5 || S.stuck > .45){ S.tg = null; S.stuck = 0; } else { vx = dx / d; vy = dy / d; } }
  }
  var sp = 125 * tamSpd(), mv = false;
  if(vx || vy){
    var nx = S.hx + vx * sp * dt, ny = S.hy + vy * sp * .75 * dt, ox = S.hx, oy2 = S.hy;
    if(!smBlocked(nx, S.hy)) S.hx = nx; if(!smBlocked(S.hx, ny)) S.hy = ny;
    mv = Math.abs(S.hx - ox) + Math.abs(S.hy - oy2) > .05; if(!mv && S.tg) S.stuck += dt; else S.stuck = 0;
    if(vx > .15) S.face = 1; else if(vx < -.15) S.face = -1; if(mv) S.hint = 0;
  }
  S.walk = mv;
  S.cf += (S.face - S.cf) * Math.min(1, dt * 7);
  if(S.has === 'cart'){
    var tx = S.hx - S.face * 32, ty = S.hy + 1, cd = Math.hypot(tx - S.cx, ty - S.cy);
    if(cd > 1){ var st = Math.min(cd, 300 * dt), px = S.cx + (tx - S.cx) / cd * st, py = S.cy + (ty - S.cy) / cd * st; if(!smBlocked(px, py, 3)){ S.cx = px; S.cy = py; } else if(!smBlocked(px, S.cy, 3)) S.cx = px; else if(!smBlocked(S.cx, py, 3)) S.cy = py; }
  }
  var ct = SMW - 360, cg = Math.max(0, Math.min(ct, S.hx - 180 + S.face * 24)); S.cam += (cg - S.cam) * Math.min(1, dt * 6);
  game.clock = Math.min(1499, game.clock + dt * .3); var mk = Math.floor(game.clock); if(mk !== S.lastMin){ S.lastMin = mk; topBar(); }
  S.near = smNearest(S); var a = smActs(S), key = a.map(function(x){ return x.t; }).join('|') + (S.hint ? 'h' : '');
  if(key !== S.aKey){ S.aKey = key; S.acts = a; var box = $('smacts'); box.innerHTML = ''; a.forEach(function(x, i){ var b = document.createElement('button'); b.className = 'bt' + (i ? '' : ' p'); b.textContent = x.t; b.onclick = function(){ au(); sClick(); x.f(); }; box.appendChild(b); });
    $('smhint').style.display = (S.hint && !a.length) ? 'block' : 'none'; }
  S.acts = a; smSync(false);
}
/* --- отрисовка --- */
function smCartDraw(x, y, f, items){
  ctx.save(); ctx.translate(x, y); ctx.scale(f >= 0 ? 1 : -1, 1); FS(0, 2, 54, 9);
  ctx.strokeStyle = '#1a0f07'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-18, -12); ctx.lineTo(16, -12); ctx.lineTo(24, -44); ctx.lineTo(31, -44); ctx.stroke(); R('#e0b060', 22, -46, 11, 3);
  [[-14, -5], [11, -5]].forEach(function(w){ ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(w[0], w[1], 4.2, 0, 7); ctx.fill(); ctx.fillStyle = '#9aa0a8'; ctx.beginPath(); ctx.arc(w[0], w[1], 1.6, 0, 7); ctx.fill(); });
  if(items){ var n = 0; for(var k in items){ for(var q = 0; q < Math.min(items[k], 3) && n < 14; q++, n++){ var P = SMPB[k]; drawProd(ctx, P.sh, -17 + (n % 6) * 7.2, -14 - Math.floor(n / 6) * 7, .5, P.c1, P.c2); } } }
  ctx.fillStyle = 'rgba(210,225,235,.35)'; ctx.beginPath(); ctx.moveTo(-23, -36); ctx.lineTo(24, -36); ctx.lineTo(17, -13); ctx.lineTo(-18, -13); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a5058'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.lineWidth = .8; ctx.beginPath(); for(var g = -14; g < 20; g += 6){ ctx.moveTo(g, -36); ctx.lineTo(g * .8, -13); } ctx.moveTo(-21, -25); ctx.lineTo(21, -25); ctx.stroke();
  R('#c8281e', -23, -38, 47, 3); ctx.restore();
}
function smDrawUnit(u, S){
  var x0 = u.cx - u.w / 2, top = u.base - u.h, base = u.base, r, c, g;
  FS(u.cx, base + 3, u.w + 14, 10);
  if(u.st === 'fridge'){
    OB(x0 - 5, top - 5, u.w + 10, u.h + 5, '#c8d4d8', 3); g = ctx.createLinearGradient(0, top, 0, base); g.addColorStop(0, '#eaf8fc'); g.addColorStop(1, '#9cc8d6'); ctx.fillStyle = g; ctx.fillRect(x0, top, u.w, u.h - 2);
    R('#fffbe0', x0, top, u.w, 4); GL(u.cx, top + 8, u.w * .75, .3, '190,240,255');
  }else if(u.st === 'crate'){ OB(x0 - 4, top, u.w + 8, u.h, '#8a6a48', 3); R('#6a4a2a', x0, top + 4, u.w, u.h - 8); }
  else{ OB(x0 - 4, top - 4, u.w + 8, u.h + 4, '#7a5230', 3); R(u.wall ? '#d8bd8a' : '#c8a878', x0, top, u.w, u.h - 2); }
  for(r = 0; r < u.rows; r++){
    var n0 = r * u.pr, cnt = Math.min(u.pr, u.it.length - n0), by = top + u.hdr + (r + 1) * u.rh - 6;
    if(u.st === 'crate'){ R('#a8783e', x0 - 2, by, u.w + 4, 6); R('#7a5230', x0 - 2, by + 3, u.w + 4, 1); } else { R('#4a2c14', x0 - 2, by, u.w + 4, 5); R('rgba(255,255,255,.2)', x0 - 2, by, u.w + 4, 1); }
    for(c = 0; c < cnt; c++){
      var P = SMPB[u.it[n0 + c]], px = u.cx - cnt * 16 + 16 + c * 32;
      drawProd(ctx, P.sh, px + 4, by - 2, u.k * .9, P.c1, P.c2); drawProd(ctx, P.sh, px - 2, by, u.k, P.c1, P.c2);
      R('#fff4c0', px - 8, by + 1, 16, 3); R('#a02020', px - 6, by + 2, 5, 1); R('#1a0f07', px + 1, by + 2, 5, 1);
    }
  }
  if(u.st === 'fridge'){ ctx.fillStyle = 'rgba(210,240,250,.2)'; ctx.fillRect(x0, top, u.w, u.h - 2); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.moveTo(x0 + 8, top); ctx.lineTo(x0 + 28, top); ctx.lineTo(x0 + 6, top + u.h * .7); ctx.fill(); ctx.strokeStyle = '#7a8890'; ctx.lineWidth = 2; for(c = 1; c < Math.round(u.w / 70); c++){ ctx.beginPath(); ctx.moveTo(x0 + c * u.w / Math.round(u.w / 70), top); ctx.lineTo(x0 + c * u.w / Math.round(u.w / 70), base - 2); ctx.stroke(); } }
  var sw = u.n.length * 5.6 + 18, sy = u.wall ? top - 30 : top - 15;
  R('#1a0f07', u.cx - sw / 2, sy, sw, 15); R(u.st === 'fridge' ? '#2a5a7a' : (u.st === 'crate' ? '#3a7a3c' : '#7a4a1e'), u.cx - sw / 2 + 2, sy + 2, sw - 4, 11); smt(u.n, u.cx, sy + 8, 9, '#ffe9a8');
  if(u.wall){ R('#1a0f07', u.cx - sw / 2 + 6, sy - 22, 1, 22); R('#1a0f07', u.cx + sw / 2 - 7, sy - 22, 1, 22); }
  if(S.near && S.near.u === u && !S.pan){ var pu = .5 + .5 * Math.sin(game.time * 6); ctx.save(); ctx.globalAlpha = .5 + .45 * pu; ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(x0 - 8, top - 32, u.w + 16, u.h + 36, 8); ctx.stroke(); ctx.restore(); }
}
function smRender(){
  var S = SM, cam = Math.round(S.cam), t = game.time, nf = nightF(game.clock / 60), i, j, D = [];
  ctx.fillStyle = '#1a100a'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(-cam, Math.round(S.oy));
  var X0 = cam - 10, XW = 380, g = ctx.createLinearGradient(0, -120, 0, 62); g.addColorStop(0, '#2a190d'); g.addColorStop(1, '#4a2e18'); ctx.fillStyle = g; ctx.fillRect(X0, -120, XW, 182);
  g = ctx.createLinearGradient(0, 60, 0, 352); g.addColorStop(0, '#f0e0b8'); g.addColorStop(1, '#d4be8e'); ctx.fillStyle = g; ctx.fillRect(X0, 60, XW, 292);
  for(i = Math.floor(X0 / 40) * 40; i < X0 + XW; i += 40) R('rgba(120,80,40,.07)', i, 62, 2, 238);
  R('#6a4326', X0, 296, XW, 5); R('#5d8a72', X0, 301, XW, 51); for(i = Math.floor(X0 / 30) * 30; i < X0 + XW; i += 30) R('rgba(255,255,255,.14)', i, 301, 1, 51); R('#2a1a10', X0, 350, XW, 4);
  for(j = 0, i = 352; i < 820; j++){ var rh = 13 + j * 2.6; for(var cx = Math.floor(X0 / 48) * 48, ci = Math.floor(X0 / 48); cx < X0 + XW + 48; cx += 48, ci++){ R(((ci + j) & 1) ? '#d6c49c' : '#c4ae82', cx, i, 48, rh + 1); } i += rh; }
  R('rgba(240,190,60,.5)', 280, 556, 1220, 6); R('rgba(240,190,60,.5)', 1210, 520, 6, 40);
  for(i = Math.floor((X0 - 40) / 150) * 150 + 40; i < X0 + XW + 60; i += 150){ R('#1a0f07', i - 30, 42, 60, 9); R('#fffbe0', i - 28, 44, 56, 5); GL(i, 52, 80, .2 + .08 * nf, '255,235,170'); ctx.fillStyle = 'rgba(255,240,180,.07)'; ctx.beginPath(); ctx.ellipse(i, 430, 70, 22, 0, 0, 7); ctx.fill(); }
  // вход
  var sk = mixCol('#bfe4f4', '#1a2448', nf); R('#1a0f07', 36, 188, 100, 164); R(sk, 42, 194, 88, 158); R('rgba(255,255,255,.3)', 42, 194, 88, 12); ctx.strokeStyle = '#1a0f07'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(86, 194); ctx.lineTo(86, 352); ctx.stroke(); R('#e0b060', 80, 270, 3, 22); R('#e0b060', 89, 270, 3, 22);
  R('#1a0f07', 54, 164, 64, 18); R('#2e9a4c', 56, 166, 60, 14); smt('ВЫХОД', 86, 173, 10, '#f4fff0'); R('#4a3a2a', 40, 352, 92, 6);
  R('#1a0f07', 150, 108, 130, 44); R('#7a4a1e', 153, 111, 124, 38); smt('MILK & PAWS', 215, 125, 13, '#ffe9a8'); smt('М А Р К Е Т  🐾', 215, 141, 9, '#f4d89a'); GL(215, 130, 90, .16, '255,200,100');
  R('#1a0f07', 1340, 120, 120, 20); R('#c8281e', 1342, 122, 116, 16); smt('КАССА · ОПЛАТА', 1400, 131, 10, '#fff0d0');
  [[395, 'СКИДКИ −20%', '#c8281e', '🏷️'], [570, 'СВЕЖАЯ ВЫПЕЧКА', '#b87a30', '🥐'], [790, 'ФЕРМЕРСКОЕ', '#3a7a3c', '🍎'], [1000, 'ХИТ СЕЗОНА', '#7a3a8a', '⭐'], [1240, 'ХОЛОДНОЕ ЛЕТО', '#2a6a9a', '🍦']].forEach(function(b){ R('#1a0f07', b[0] - 44, 58, 1, 44); R('#1a0f07', b[0] + 44, 58, 1, 44); R('#1a0f07', b[0] - 52, 98, 104, 50); R(b[2], b[0] - 49, 101, 98, 44); smt(b[3], b[0], 115, 16, '#fff'); smt(b[1], b[0], 136, 9, '#fff6d8'); });
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(318, 124, 21, 0, 7); ctx.fill(); ctx.fillStyle = '#f8f0dc'; ctx.beginPath(); ctx.arc(318, 124, 18, 0, 7); ctx.fill(); ctx.strokeStyle = '#1a0f07'; ctx.lineWidth = 2.2; var ga = (game.clock / 60) % 12 / 12 * 6.283 - 1.5708, gm = (game.clock % 60) / 60 * 6.283 - 1.5708; ctx.beginPath(); ctx.moveTo(318, 124); ctx.lineTo(318 + Math.cos(ga) * 10, 124 + Math.sin(ga) * 10); ctx.stroke(); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(318, 124); ctx.lineTo(318 + Math.cos(gm) * 15, 124 + Math.sin(gm) * 15); ctx.stroke();
  R('#6a2a2a', 50, 358, 72, 16); R('#1a0f07', 50, 358, 72, 2); smt('MEOW', 86, 367, 8, '#ffe9a8');
  // y-сортировка
  SMU.forEach(function(u){ D.push({y: u.base, f: function(){ smDrawUnit(u, S); }}); });
  D.push({y: 442, f: function(){ for(var q = 0; q < S.rack; q++) smCartDraw(172 + q * 9, 440 - q * 0, 1, null); R('#1a0f07', 150, 396, 84, 12); R('#7a4a1e', 152, 398, 80, 8); smt('ТЕЛЕЖКИ', 192, 402, 8, '#ffe9a8'); if(S.near && S.near.k === 'rack' && !S.pan){ ctx.save(); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); rr(146, 390, 94, 60, 8); ctx.stroke(); ctx.restore(); } }});
  D.push({y: 442, f: function(){ FS(266, 446, 52, 8); R('#6a4326', 248, 424, 36, 5); R('#1a0f07', 250, 429, 3, 14); R('#1a0f07', 279, 429, 3, 14); for(var q = 0; q < 4; q++){ OB(252 + q * 2, 414 - q * 4, 26, 10, '#c8281e', 3); } smt('КОРЗИНКИ', 266, 398, 8, '#ffe9a8'); }});
  ['cart', 'bask'].forEach(function(tp){ var P = S.cn[tp].park; if(P) D.push({y: P.y, f: function(){ if(tp === 'cart') smCartDraw(P.x, P.y, 1, S.cn.cart.items); else { OB(P.x - 11, P.y - 12, 22, 12, '#c8281e', 3); R('#1a0f07', P.x - 8, P.y - 18, 16, 2); } }}); });

  [[520, 'АКЦИЯ', '#c8281e', ['cola', 'pepsi', 'fanta']], [880, 'СКИДКА', '#2e7a4c', ['milk', 'kefir', 'cocoa']]].forEach(function(pl){ D.push({y: 521, f: function(){
    var x = pl[0], b = 521; FS(x, b + 2, 74, 9); OB(x - 28, b - 7, 56, 7, '#a8783e', 1); for(var r = 0; r < 2; r++) for(var c = 0; c < 3; c++){ var P = SMPB[pl[3][c]]; drawProd(ctx, P.sh, x - 18 + c * 18, b - 7 - r * 34, 1.0, P.c1, P.c2); }
    R('#1a0f07', x - 1, b - 82, 2, 40); R('#1a0f07', x - 24, b - 98, 48, 16); R(pl[2], x - 22, b - 96, 44, 12); smt(pl[1], x, b - 90, 9, '#fff6d8'); }}); });
  D.push({y: 470, f: function(){ var cx = 1462, cy = 462, k = SM_CASH, pay = !!S.pay;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(-1.08, 1.08);
    smCatFig(k, t * (pay ? 1.8 : 1), 3.3, false, {after: function(hx, hy, by){
      ctx.fillStyle = '#c8281e'; rr(hx - 16, hy - 21, 32, 11, 5); ctx.fill(); ctx.strokeStyle = 'rgba(18,9,4,.75)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#9a1c14'; ctx.fillRect(hx - 19, hy - 11, 38, 2.8); ctx.fillStyle = '#fff4d8'; ctx.beginPath(); ctx.arc(hx, hy - 16, 2.4, 0, 7); ctx.fill();
      ctx.fillStyle = '#3e9a5a'; rr(-8, by + 12, 16, 15, 4); ctx.fill(); ctx.strokeStyle = 'rgba(18,9,4,.6)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#fff4d8'; ctx.fillRect(3, by + 14, 6, 3.4); ctx.fillStyle = '#c8281e'; ctx.fillRect(4, by + 15, 3, 1);
      if(pay){ ctx.save(); ctx.translate(-14, by + 14); ctx.rotate(-1.2 + Math.sin(t * 12) * .35); ctx.fillStyle = k.f; rr(-3, -8, 6, 11, 3); ctx.fill(); ctx.strokeStyle = 'rgba(18,9,4,.75)'; ctx.stroke(); ctx.restore(); }
    }});
    ctx.restore(); }});
  D.push({y: 502, f: function(){
    var P = S.pay, nsc = P ? Math.min(P.list.length, Math.floor(P.t / .32)) : 0, q; FS(1420, 506, 170, 10);
    R('#1a0f07', 1346, 458, 150, 48); R('#7a4a1e', 1348, 478, 146, 26); R('#e0b060', 1348, 478, 146, 2); for(q = 0; q < 4; q++) R('rgba(255,255,255,.12)', 1356 + q * 34, 484, 28, 14);
    R('#d8cdb0', 1348, 460, 146, 18); R('#2a2a30', 1350, 463, 94, 11); for(q = 0; q < 12; q++) R('rgba(255,255,255,.2)', 1354 + ((q * 8 + (P ? t * 26 : 0)) % 90), 464, 3, 9); R('#8a8a92', 1392, 462, 2, 13);
    R('#c8c8d0', 1444, 458, 10, 10); R(P && Math.sin(t * 22) > 0 ? '#ff4040' : '#802020', 1445, 466, 8, 2);
    R('#2a2a30', 1458, 465, 14, 10); R('#7ad8a0', 1460, 466, 10, 4); R('#e8e8e0', 1482, 452, 7, 12); R('#c8c8c0', 1483, 448, 5, 6);
    R('#2a2a30', 1456, 440, 28, 20); R('#7ad8a0', 1459, 443, 22, 11); smt(P ? Math.round(P.tot * nsc / Math.max(1, P.list.length)) + '' : '0', 1470, 449, 9, '#0a2a1a'); R('#c87838', 1462, 456, 14, 2);
    R('#1a0f07', 1342, 374, 5, 88); R('#1a0f07', 1332, 358, 26, 17); R(P ? '#e8a020' : '#2e9a4c', 1334, 360, 22, 13); smt('1', 1345, 367, 10, '#fff'); GL(1345, 367, 30, .35, P ? '255,190,60' : '80,255,120');
    if(P){ P.list.forEach(function(id, q){ var tt = P.t - q * .32; if(tt < 0 || tt > 1.1) return; var Pr = SMPB[id], bx = 1360 + Math.min(1, tt / .8) * 84; drawProd(ctx, Pr.sh, bx, 474, .52, Pr.c1, Pr.c2); if(tt > .78 && tt < .95){ R('rgba(255,60,60,.9)', 1446, 456, 3, 20); GL(1448, 466, 24, .5, '255,80,80'); } });
      speechBubble(1462 - cam, 384 + S.oy, nsc >= P.list.length ? 'Готово! Прикладывайте карту.' : 'Пик… ' + nsc + ' из ' + P.list.length, 1); }
    if(P || S.hint === 0){ R('#c8a068', 1480, 458 - Math.min(nsc, 6), 15, 8 + Math.min(nsc, 6)); R('#a88048', 1480, 458 - Math.min(nsc, 6), 15, 2); }
    if(S.near && S.near.k === 'pay' && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(1224, 456, 120, 90, 8); ctx.stroke(); ctx.restore(); } }});
  S.npc.forEach(function(n){ D.push({y: n.y, f: function(){ smCatDraw(n, t); }}); });
  [[24, 392], [1488, 392]].forEach(function(p){ D.push({y: p[1], f: function(){ FS(p[0], p[1] + 2, 30, 8); OB(p[0] - 9, p[1] - 14, 18, 14, '#a8683a', 3); ctx.fillStyle = '#3c7c40'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 30, 11, 18, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#4f9250'; ctx.beginPath(); ctx.ellipse(p[0] + 5, p[1] - 26, 7, 14, .4, 0, 7); ctx.fill(); }}); });
  D.push({y: S.hy, f: function(){
    var sc = 1 / HK;
    if(S.has === 'cart') smCartDraw(S.cx, S.cy, S.cf, S.cn.cart.items);
    FS(S.hx, S.hy + 2, 38, 8); drawHero(S.hx, S.hy, sc, S.face, {mode: 'stand', walk: S.walk, hold: S.has === 'bask' ? '🧺' : null}); }});
  D.sort(function(a, b){ return a.y - b.y; }); D.forEach(function(d){ d.f(); });
  if(S.tg){ ctx.save(); ctx.strokeStyle = 'rgba(255,230,160,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(S.tg.x, S.tg.y, 9 + Math.sin(t * 8) * 1.5, 4, 0, 0, 7); ctx.stroke(); ctx.restore(); }
  if(S.near && S.near.k === 'exit' && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(36, 160, 100, 192, 8); ctx.stroke(); ctx.restore(); }
  var vg = ctx.createRadialGradient(S.hx, 440, 160, S.hx, 440, 520); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.28)'); ctx.fillStyle = vg; ctx.fillRect(X0, -120, XW, 940);
  ctx.restore();
  if(S.pd && S.pd.moved && S.joy){ ctx.save(); ctx.strokeStyle = 'rgba(255,230,160,.55)'; ctx.fillStyle = 'rgba(255,230,160,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(S.pd.sx, S.pd.sy, 34, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(S.pd.sx + S.joy.x * 30, S.pd.sy + S.joy.y * 30, 14, 0, 7); ctx.fill(); ctx.restore(); }
  S.npc.forEach(function(n){ if(n.st > 0 && Math.abs(n.x - S.hx) < 230) speechBubble(n.x - cam, n.y - 64 + S.oy, n.say, Math.min(1, n.st * 2)); });
  if(S.sayT > 0 && S.say && !S.pay){ var sc2 = .5 + (S.hy - SMY0) / (SMY1 - SMY0) * .16; speechBubble(S.hx - cam, S.hy - 152 * sc2 + S.oy - (S.has === 'bask' ? 22 : 0), S.say, Math.min(1, S.sayT * 2)); }
  var vg2 = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 430); vg2.addColorStop(0, 'rgba(0,0,0,0)'); vg2.addColorStop(1, 'rgba(0,0,0,.22)'); ctx.fillStyle = vg2; ctx.fillRect(0, 0, W, H);
  if(STO && STO.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + STO.fade + ')'; ctx.fillRect(0, 0, W, H); }
}
/* --- ввод --- */
(function(){
  var st = document.createElement('style');
  st.textContent = '#smui{position:absolute;inset:0;display:none;pointer-events:none;z-index:15}#smui>*{pointer-events:auto}' +
  '#smcb{position:absolute;right:.7em;top:5.6em;font-size:1.25em;padding:.4em .7em;z-index:6}#smcb b{color:#ffd870}' +
  '#smacts{position:absolute;left:0;right:0;bottom:1.1em;display:flex;flex-direction:column;align-items:center;gap:.45em;pointer-events:none;z-index:4}#smacts .bt{pointer-events:auto;min-width:15em;font-size:1.05em;padding:.6em 1em}' +
  '#smhint{position:absolute;left:50%;bottom:1.4em;transform:translateX(-50%);padding:.5em .9em;border-radius:1em;background:rgba(20,13,8,.62);color:#e8d8b8;font-size:.78em;white-space:nowrap;pointer-events:none}' +
  '#smp,#smcp{position:absolute;left:0;right:0;bottom:0;display:none;background:linear-gradient(#251b12,#150f0b);border-top:3px solid #c87838;padding:.8em;box-sizing:border-box;color:#f0e8d0;z-index:8;overflow-y:auto}#smp{max-height:44%}#smcp{top:16%}' +
  '.smh{display:flex;align-items:center;gap:.6em;margin-bottom:.5em}.smh b{flex:1;color:#ffd890;font-size:1.15em;letter-spacing:1px}.smh span{color:#ffd870}.smx{background:#3a2414;color:#ffd890;border:2px solid #7a5530;font:bold 1.1em "Courier New",monospace;padding:.2em .6em;cursor:pointer}' +
  '.smrow{display:flex;gap:.5em;overflow-x:auto;padding-bottom:.4em}.smc{flex:0 0 7em;background:#2a1c10;border:2px solid #5a3a22;padding:.4em;text-align:center;font-size:.82em;cursor:pointer}.smc canvas{width:4.6em;height:5em;display:block;margin:0 auto .2em}.smc b{color:#ffd870}' +
  '.smd{display:flex;gap:.8em;margin-bottom:.6em}.smd canvas{width:8em;height:9.2em;background:#2a1c10;border:2px solid #5a3a22}.smdr{flex:1}.smn{font-size:1.4em;color:#ffd870;font-weight:bold}.smn small{font-size:.55em;color:#c8b898}.smt{font-size:.95em;line-height:1.35;color:#e8dcc0;margin:.3em 0}' +
  '.smq{display:flex;align-items:center;gap:.7em;margin-top:.4em}.smq button,.smrq button{width:2.2em;height:2.2em;background:#7a4a1e;border:2px solid #c87838;color:#fff0d0;font:bold 1.1em "Courier New",monospace;cursor:pointer}.smq b{font-size:1.4em;min-width:1.6em;text-align:center}' +
  '#smadd{width:100%;font-size:1.05em}#smadd:disabled,#smpay:disabled{opacity:.5}.smp .bt,#smp .bt,#smcp .bt{width:100%;margin-top:.5em;font-size:1.05em}' +
  '.smr{display:flex;align-items:center;gap:.5em;padding:.35em 0;border-bottom:1px solid #3a2a1a;font-size:.9em}.smr canvas{width:2.6em;height:3.1em;flex:none}.smrn{flex:1}.smrn small{display:block;color:#c8b898;font-size:.8em}.smrq{display:flex;align-items:center;gap:.3em}.smrq button{width:1.9em;height:1.9em}.smrs{min-width:2.4em;text-align:right;color:#ffd870;font-weight:bold}.smrx{background:none;border:0;color:#d85a48;font:bold 1.2em monospace;cursor:pointer}' +
  '.smtot{font-size:1.45em;color:#ffd870;font-weight:bold;text-align:right;margin:.5em 0 .2em;letter-spacing:1px}.smwarn{color:#ff8a70;font-size:.95em;margin:.3em 0}.smrc{background:#f6f0dc;color:#2a1a10;padding:.6em;font-size:.8em;line-height:1.5;margin-bottom:.4em}.smrc div{display:flex;justify-content:space-between;gap:.5em}';
  document.head.appendChild(st);
  var d = document.createElement('div'); d.id = 'smui'; d.innerHTML = '<button class="bt" id="smcb"></button><div id="smhint">Тяни по экрану — идти · тап — идти к точке</div><div id="smacts"></div><div id="smp"></div><div id="smcp"></div>';
  $('ui').appendChild(d); $('smcb').onclick = function(){ if(!SM || SM.pay) return; au(); sClick(); if(SM.pan === 'cart') smClose(); else smCartView(false); };
  function ok(){ return SM && game.phase === 'store' && !SM.pan && !SM.pay; }
  cv.addEventListener('pointerdown', function(e){ if(!ok()) return; var r = cv.getBoundingClientRect(); SM.pd = {x: e.clientX, y: e.clientY, moved: false, sx: (e.clientX - r.left) * W / r.width, sy: (e.clientY - r.top) * H / r.height}; });
  cv.addEventListener('pointermove', function(e){ if(!SM || !SM.pd || !ok()) return; var p = SM.pd, dx = e.clientX - p.x, dy = e.clientY - p.y, r = cv.getBoundingClientRect(), k = W / r.width;
    if(!p.moved && Math.hypot(dx, dy) > 10) p.moved = true; if(p.moved){ var L = Math.hypot(dx, dy) * k, m = Math.min(1, L / 34); SM.joy = {x: dx / (Math.hypot(dx, dy) || 1) * m, y: dy / (Math.hypot(dx, dy) || 1) * m}; SM.tg = null; } });
  function up(e, cancel){ if(!SM || !SM.pd) return; var p = SM.pd; SM.pd = null; SM.joy = null;
    if(!p.moved && !cancel && ok()){ var wx = SM.cam + p.sx, wy = p.sy - SM.oy, hit = null;
      SMU.forEach(function(u){ if(wx >= u.cx - u.w / 2 - 6 && wx <= u.cx + u.w / 2 + 6 && wy >= u.base - u.h - 30 && wy <= u.base + 4) hit = u; });
      SM.tg = hit ? {x: hit.cx, y: hit.base + (hit.wall ? 36 : 44)} : {x: wx, y: Math.max(SMY0, Math.min(SMY1, wy))}; SM.stuck = 0; } }
  cv.addEventListener('pointerup', function(e){ up(e, false); }); cv.addEventListener('pointercancel', function(e){ up(e, true); });
  function kk(e, v){ if(!SM || game.phase !== 'store') return; var m = {ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd'}[e.code]; if(m){ SM.k[m] = v; e.preventDefault(); }
    else if(v && (e.code === 'KeyE' || e.code === 'Enter') && SM.acts && SM.acts[0] && !SM.pan && !SM.pay){ SM.acts[0].f(); SM.aKey = null; } else if(v && e.code === 'Escape' && SM.pan === 'cart' || v && e.code === 'Escape' && SM.pan === 'shelf') smClose(); }
  window.addEventListener('keydown', function(e){ kk(e, true); }); window.addEventListener('keyup', function(e){ kk(e, false); });
})();
