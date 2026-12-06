/* ===================== ТЦ MILK & PAWS MALL: бутики, примерочная, касса ===================== */
var PREV = null, ML = null, MLW = 2040, SHW = 1320, DX = 470, MLY0 = 372, MLY1 = 560, MLCAP = 6, MLRX = [260, 395, 530, 665, 800, 935], CLI = {}, CL = [], ACC = {};
var BRANDS = [
  {id: 'adidas', n: 'ADIDAS', bg: '#12151b', fg: '#ffffff', glow: '255,255,255', wall: '#dfe2ea', floor: '#aab2c0'},
  {id: 'puma', n: 'PUMA', bg: '#d4202a', fg: '#ffffff', glow: '255,120,120', wall: '#ead9d2', floor: '#bba9a0'},
  {id: 'nike', n: 'NIKE', bg: '#f07a18', fg: '#1a120a', glow: '255,170,90', wall: '#e4e4e4', floor: '#b4b4b8'},
  {id: 'zara', n: 'ZARA', bg: '#efe8dc', fg: '#2a2218', glow: '255,240,210', wall: '#f1ebe0', floor: '#c8bca8'},
  {id: 'uniqlo', n: 'UNIQLO', bg: '#f4f4f4', fg: '#d4202a', glow: '255,200,200', wall: '#efe4d8', floor: '#c4b8a8'}
];
(function(){
  /* [название, слот (top/hat/neck/eyes), цена, цвет, тёмный, светлый, база одежды (0-5) | тип аксессуара, декор] */
  [
    [['Худи ADIDAS','top',120,'#2a2a34','#14141a','#f4f4f4',0,'stripes'],['Олимпийка ADIDAS','top',95,'#f2f2f2','#c8c8cc','#2a2a34',1,'stripes'],['Свитшот ADIDAS','top',80,'#3a6ab0','#284a78','#f4f4f4',2,'logo'],['Кепка ADIDAS','hat',40,'#2a2a34','#14141a','#f4f4f4','cap'],['Шарф болельщика','neck',35,'#3a6ab0','#284a78','#f4f4f4','scarf'],['Спорт-очки ADIDAS','eyes',55,'#1a1a1a','#1a1a1a','#8ad0f0','shades']],
    [['Худи PUMA','top',110,'#c8281e','#8c1a14','#f4ecd8',0,'logo'],['Куртка PUMA','top',140,'#f4ecd8','#c8bca0','#c8281e',1,'stripes'],['Свитшот PUMA','top',85,'#2a2a32','#141418','#c8281e',2,'logo'],['Бини PUMA','hat',30,'#c8281e','#8c1a14','#f4ecd8','beanie'],['Бандана PUMA','neck',28,'#c8281e','#8c1a14','#f4ecd8','scarf'],['Очки PUMA','eyes',50,'#c8281e','#8c1a14','#ffd0d0','round']],
    [['Худи NIKE','top',130,'#f08a1c','#b8640c','#fff0c0',0,'logo'],['Ветровка NIKE','top',150,'#3a9a58','#26703c','#e0f8e8',3,'logo'],['Жилет NIKE','top',90,'#2a2a32','#141418','#f08a1c',4,'logo'],['Кепка NIKE','hat',45,'#f08a1c','#b8640c','#ffffff','cap'],['Шарф NIKE','neck',32,'#2a2a32','#141418','#f08a1c','scarf'],['Очки NIKE','eyes',60,'#1a1a1a','#1a1a1a','#f0a050','shades']],
    [['Смокинг ZARA','top',260,'#1e4a32','#0e2a1c','#e0b060',5,'logo'],['Пальто ZARA','top',220,'#7a1e3a','#4e1224','#e0b060',1,'logo'],['Жилет ZARA','top',170,'#1e4a32','#0e2a1c','#e0b060',4,'logo'],['Цилиндр ZARA','hat',140,'#1a1a20','#0a0a0e','#e0b060','tophat'],['Бабочка ZARA','neck',90,'#7a1e3a','#4e1224','#e0b060','bow'],['Очки ZARA','eyes',110,'#e0b060','#e0b060','#d8f0f8','round']],
    [['Свитер UNIQLO','top',45,'#8a6a4a','#664c32','#d8c0a0',2,'logo'],['Куртка UNIQLO','top',60,'#3a4a6a','#26324a','#8aa0c8',1,'logo'],['Худи UNIQLO','top',50,'#d8c8a8','#b0a080','#8a6a4a',0,'logo'],['Бини UNIQLO','hat',20,'#3a4a6a','#26324a','#8aa0c8','beanie'],['Шарф UNIQLO','neck',18,'#8a6a4a','#664c32','#d8c0a0','scarf'],['Очки UNIQLO','eyes',25,'#3a3a3a','#3a3a3a','#d8f0f8','round']]
  ].forEach(function(items, bi){
    BRANDS[bi].it = [];
    items.forEach(function(r){
      var it = {id: 'c' + CL.length, br: bi, n: r[0], slot: r[1], p: r[2], c: r[3], d: r[4], l: r[5]};
      if(r[1] === 'top'){ it.oi = OUTFITS.length; OUTFITS.push({n: r[0], c: r[3], d: r[4], l: r[5], p: r[2], b: r[6], dec: r[7], br: bi}); }
      else{ it.t = r[6]; ACC[it.id] = it; }
      CL.push(it); CLI[it.id] = it; BRANDS[bi].it.push(it);
    });
  });
})();

/* ===== ДОПОЛНЕНИЕ: больше одежды и отделы бутиков (старые вещи и сохранения не тронуты) ===== */
(function(){
  var N = [
   [['Худи Originals','top',125,'#f2f2f2','#c8c8cc','#2a2a34',0,'stripes'],['Ветровка ADIDAS','top',130,'#3a6ab0','#284a78','#f4f4f4',3,'stripes'],['Куртка Trefoil','top',150,'#2a2a34','#14141a','#f4f4f4',1,'logo'],['Жилет ADIDAS','top',90,'#2a2a34','#14141a','#f4f4f4',4,'logo'],['Жилет Terrex','top',95,'#3a9a58','#26703c','#e0f8e8',4,'stripes'],['Костюм Sport','top',170,'#1e2230','#0e1018','#f4f4f4',5,'stripes'],['Бини ADIDAS','hat',28,'#f2f2f2','#c8c8cc','#2a2a34','beanie'],['Кепка Trefoil','hat',42,'#3a6ab0','#284a78','#f4f4f4','cap'],['Шарф Originals','neck',33,'#f2f2f2','#c8c8cc','#2a2a34','scarf'],['Бабочка Sport','neck',60,'#2a2a34','#14141a','#f4f4f4','bow'],['Очки Originals','eyes',48,'#f2f2f2','#f2f2f2','#8ad0f0','round'],['Очки Sport Pro','eyes',65,'#3a6ab0','#3a6ab0','#8ad0f0','shades']],
   [['Худи Classics','top',115,'#2a2a32','#141418','#f4ecd8',0,'logo'],['Ветровка PUMA','top',125,'#3a6ab0','#284a78','#f4ecd8',3,'logo'],['Бомбер PUMA','top',145,'#c8281e','#8c1a14','#f4ecd8',1,'stripes'],['Жилет PUMA','top',85,'#c8281e','#8c1a14','#f4ecd8',4,'logo'],['Жилет Essentials','top',80,'#2a2a32','#141418','#c8281e',4,'logo'],['Костюм PUMA','top',165,'#14141a','#0a0a0e','#c8281e',5,'stripes'],['Кепка PUMA','hat',38,'#2a2a32','#141418','#c8281e','cap'],['Бини Classics','hat',26,'#f4ecd8','#c8bca0','#c8281e','beanie'],['Шарф PUMA','neck',30,'#2a2a32','#141418','#c8281e','scarf'],['Бабочка PUMA','neck',55,'#c8281e','#8c1a14','#f4ecd8','bow'],['Очки Classics','eyes',45,'#2a2a32','#2a2a32','#ffd0d0','round'],['Очки Racing','eyes',58,'#c8281e','#c8281e','#ffd0d0','shades']],
   [['Свитшот NIKE','top',85,'#2a2a32','#141418','#f08a1c',2,'logo'],['Худи NIKE Tech','top',140,'#7a8290','#4a5260','#f0f0f0',0,'logo'],['Куртка NIKE','top',155,'#2a2a32','#141418','#f08a1c',1,'logo'],['Дождевик NIKE','top',120,'#f0d030','#b89a10','#2a2a32',3,'logo'],['Жилет NIKE Run','top',88,'#f08a1c','#b8640c','#fff0c0',4,'logo'],['Костюм NIKE Club','top',175,'#1e2230','#0e1018','#f08a1c',5,'logo'],['Бини NIKE','hat',32,'#f08a1c','#b8640c','#ffffff','beanie'],['Кепка NIKE Air','hat',48,'#2a2a32','#141418','#f08a1c','cap'],['Бандана NIKE','neck',26,'#f08a1c','#b8640c','#ffffff','scarf'],['Бабочка NIKE','neck',58,'#2a2a32','#141418','#f08a1c','bow'],['Очки NIKE Run','eyes',62,'#f08a1c','#f08a1c','#f0a050','shades'],['Очки NIKE Club','eyes',50,'#2a2a32','#2a2a32','#d8f0f8','round']],
   [['Свитер ZARA','top',120,'#8a6a4a','#664c32','#e0b060',2,'logo'],['Худи ZARA Basic','top',95,'#d8cfc0','#b0a690','#7a1e3a',0,'logo'],['Кардиган ZARA','top',130,'#1e4a32','#0e2a1c','#e0b060',2,'logo'],['Тренч ZARA','top',230,'#c8a070','#9a7448','#f4ecd8',1,'logo'],['Плащ ZARA','top',210,'#2a2a32','#141418','#e0b060',3,'logo'],['Пиджак ZARA','top',240,'#3a4a6a','#26324a','#e0b060',5,'logo'],['Кепка ZARA','hat',80,'#8a6a4a','#664c32','#e0b060','cap'],['Бини ZARA','hat',60,'#7a1e3a','#4e1224','#e0b060','beanie'],['Шарф ZARA','neck',75,'#7a1e3a','#4e1224','#e0b060','scarf'],['Бабочка Gold','neck',120,'#1a1a20','#0a0a0e','#e0b060','bow'],['Очки Aviator','eyes',130,'#e0b060','#e0b060','#f0e0b0','shades'],['Очки Vintage','eyes',95,'#7a1e3a','#7a1e3a','#d8f0f8','round']],
   [['Флис UNIQLO','top',55,'#d8c8a8','#b0a080','#8a6a4a',0,'logo'],['Пуховик UNIQLO','top',90,'#3a4a6a','#26324a','#8aa0c8',1,'stripes'],['Парка UNIQLO','top',85,'#4a6a3a','#2e4a24','#d8e8c0',3,'logo'],['Жилет Ultra Light','top',50,'#8a6a4a','#664c32','#d8c0a0',4,'logo'],['Жилет Флис','top',45,'#d8c8a8','#b0a080','#8a6a4a',4,'logo'],['Пиджак UNIQLO','top',100,'#3a3a46','#22222c','#8aa0c8',5,'logo'],['Кепка UNIQLO','hat',22,'#8a6a4a','#664c32','#d8c0a0','cap'],['Бини Rib','hat',18,'#d8c8a8','#b0a080','#8a6a4a','beanie'],['Шарф Cashmere','neck',40,'#d8c8a8','#b0a080','#8a6a4a','scarf'],['Бабочка UNIQLO','neck',35,'#3a4a6a','#26324a','#8aa0c8','bow'],['Очки UNIQLO Round','eyes',28,'#8a6a4a','#8a6a4a','#d8f0f8','round'],['Очки UNIQLO Sun','eyes',32,'#3a3a3a','#3a3a3a','#8ad0f0','shades']]
  ];
  N.forEach(function(items, bi){ items.forEach(function(r){
    var it = {id: 'c' + CL.length, br: bi, n: r[0], slot: r[1], p: r[2], c: r[3], d: r[4], l: r[5]};
    if(r[1] === 'top'){ it.oi = OUTFITS.length; OUTFITS.push({n: r[0], c: r[3], d: r[4], l: r[5], p: r[2], b: r[6], dec: r[7], br: bi}); }
    else{ it.t = r[6]; ACC[it.id] = it; }
    CL.push(it); CLI[it.id] = it; BRANDS[bi].it.push(it);
  }); });
  var G = function(b){ return b === 0 || b === 2 ? 0 : b === 1 || b === 3 ? 1 : 2; };
  BRANDS.forEach(function(B){
    var tp = function(g){ return B.it.filter(function(i){ return i.slot === 'top' && G(OUTFITS[i.oi].b) === g; }); }, sl = function(s){ return B.it.filter(function(i){ return i.slot === s; }); };
    B.sec = [{t: 'ХУДИ И СВИТШОТЫ', it: tp(0)}, {t: 'КУРТКИ И ВЕТРОВКИ', it: tp(1)}, {t: 'ЖИЛЕТЫ И КЛАССИКА', it: tp(2)}, {t: 'ГОЛОВНЫЕ УБОРЫ', it: sl('hat')}, {t: 'ШАРФЫ И ГАЛСТУКИ', it: sl('neck')}, {t: 'ОЧКИ', it: sl('eyes')}];
  });
})();
/* --- как вещи выглядят на герое --- */
function heroDress(of, i, by){
  heroDress0(of, of.b != null ? of.b : i, by);
  if(of.dec){
    ctx.fillStyle = of.l;
    if(of.dec === 'stripes'){ ctx.fillRect(-12, by + 9, 1.8, 17); ctx.fillRect(-9.6, by + 9, 1.8, 17); ctx.fillRect(10.2, by + 9, 1.8, 17); ctx.fillRect(7.8, by + 9, 1.8, 17); }
    ctx.beginPath(); ctx.arc(6, by + 10, 2.1, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = .7; ctx.stroke();
  }
}
function heroAcc(hx, hy, by){
  var A = PREV ? PREV.a : game.acc; if(!A) return; var OL = 'rgba(18,9,4,.75)', it;
  if((it = A.neck && ACC[A.neck])){
    ctx.fillStyle = it.c; ctx.strokeStyle = OL; ctx.lineWidth = 1;
    if(it.t === 'bow'){ [-1, 1].forEach(function(m){ ctx.beginPath(); ctx.moveTo(0, by + 4); ctx.lineTo(m * 8, by); ctx.lineTo(m * 8, by + 8); ctx.closePath(); ctx.fill(); ctx.stroke(); }); ctx.fillStyle = it.l; ctx.beginPath(); ctx.arc(0, by + 4, 1.8, 0, 7); ctx.fill(); }
    else{ rr(-11, by + 1, 22, 6, 3); ctx.fill(); ctx.stroke(); rr(2, by + 5, 6, 13, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = it.l; ctx.fillRect(2, by + 12, 6, 1.6); }
  }
  if((it = A.eyes && ACC[A.eyes])){
    var ey = hy - 1;
    if(it.t === 'shades'){ ctx.fillStyle = it.c; rr(hx - 16, ey - 5, 15, 9, 3.5); ctx.fill(); rr(hx + 1, ey - 5, 15, 9, 3.5); ctx.fill(); ctx.fillRect(hx - 2, ey - 3, 4, 1.8); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(hx - 13, ey - 3.5, 5, 1.6); ctx.fillRect(hx + 4, ey - 3.5, 5, 1.6); }
    else{ ctx.strokeStyle = it.c; ctx.lineWidth = 1.6; [hx - 8, hx + 8].forEach(function(e){ ctx.beginPath(); ctx.arc(e, ey, 6.6, 0, 7); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(hx - 1.6, ey); ctx.lineTo(hx + 1.6, ey); ctx.stroke(); }
  }
  if((it = A.hat && ACC[A.hat])){
    ctx.strokeStyle = OL; ctx.lineWidth = 1.2; ctx.fillStyle = it.c;
    if(it.t === 'cap'){ rr(hx - 15, hy - 22, 30, 12, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = it.d; rr(hx + 4, hy - 13, 18, 3.4, 1.7); ctx.fill(); ctx.stroke(); ctx.fillStyle = it.l; ctx.beginPath(); ctx.arc(hx, hy - 18, 2, 0, 7); ctx.fill(); }
    else if(it.t === 'beanie'){ ctx.beginPath(); ctx.ellipse(hx, hy - 13, 17, 12, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = it.d; rr(hx - 18, hy - 15, 36, 6, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = it.l; ctx.beginPath(); ctx.arc(hx, hy - 26, 4, 0, 7); ctx.fill(); ctx.stroke(); }
    else{ ctx.beginPath(); ctx.ellipse(hx, hy - 14, 21, 4.5, 0, 0, 7); ctx.fill(); ctx.stroke(); rr(hx - 12, hy - 37, 24, 24, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = it.l; ctx.fillRect(hx - 12, hy - 21, 24, 4); }
  }
}
/* --- шкаф дома: одежда и аксессуары по слотам --- */
function openWardrobe(slot, pg){
  homeInit(); if(!game.acc) game.acc = {};
  if(!slot){ homeMenu('ШКАФ: что надеть?', [{t: '👕 Одежда', f: function(){ openWardrobe('top', 0); }}, {t: '🧢 Головные уборы', f: function(){ openWardrobe('hat', 0); }}, {t: '🧣 Шарфы и бабочки', f: function(){ openWardrobe('neck', 0); }}, {t: '🕶 Очки', f: function(){ openWardrobe('eyes', 0); }}, {t: 'Закрыть', f: null}]); return; }
  var all = slot === 'top' ? OUTFITS.map(function(o, i){ return (o.p && !game.owned['o' + i]) ? null : {n: o.n, on: game.outfit === i, set: function(){ game.outfit = i; }}; }).filter(Boolean)
    : CL.filter(function(c){ return c.slot === slot && game.owned['a_' + c.id]; }).map(function(c){ return {n: c.n, on: game.acc[slot] === c.id, set: function(){ game.acc[slot] = c.id; }}; });
  var per = 5, pages = Math.max(1, Math.ceil(all.length / per)); pg = Math.max(0, Math.min(pages - 1, pg || 0));
  var items = all.slice(pg * per, pg * per + per).map(function(a){ return {t: (a.on ? '✔ ' : '') + a.n, cls: a.on ? 'ok' : '', f: function(){ a.set(); save(); sayHm('Отличный выбор: ' + a.n.toLowerCase() + '!'); tone(740, .08, 'triangle', .04); }}; });
  if(!all.length) items.push({t: 'Пока пусто — загляни в торговый центр', f: function(){ openWardrobe(); }});
  if(pg < pages - 1) items.push({t: 'Дальше ▶', f: function(){ openWardrobe(slot, pg + 1); }});
  if(pg > 0) items.push({t: '◀ Назад', f: function(){ openWardrobe(slot, pg - 1); }});
  if(slot !== 'top' && game.acc[slot]) items.push({t: '❌ Снять', f: function(){ game.acc[slot] = null; save(); sayHm('Снял. Налегке!'); }});
  items.push({t: '⬅ В шкаф', f: function(){ openWardrobe(); }});
  homeMenu('ШКАФ · стр. ' + (pg + 1) + '/' + pages, items);
}
function mlList(S){ return S && S.fl === 2 ? SHOPS2 : BRANDS; }
function mlHallX(b){ return 320 + (b.f2 ? SHOPS2 : BRANDS).indexOf(b) * 250; }
function mlW(){ return ML && ML.sc === 'shop' ? SHW : (ML && ML.sc === 'shop2' ? SW2 : MLW); }
function mlSay(t, s){ if(ML){ ML.say = t; ML.sayT = s || 3; } }
function mlTot(list){ var s = 0; list.forEach(function(id){ s += CLI[id].p; }); return s; }
function mlOwn(it){ return !!(game.owned && game.owned[it.slot === 'top' ? 'o' + it.oi : 'a_' + it.id]); }
function mlTopObj(it){ var o = OUTFITS[it.oi]; return {c: it.c, d: it.d, l: it.l, s: o.b != null ? o.b : 0}; }
function mlSlotIc(sl){ return sl === 'hat' ? '🧢' : sl === 'neck' ? '🧣' : sl === 'eyes' ? '🕶' : ''; }
function mlTrAny(S){ return !!(S.tr.top || S.tr.hat || S.tr.neck || S.tr.eyes); }
function mlTrUnpaid(S){ var u = 0; ['top', 'hat', 'neck', 'eyes'].forEach(function(s){ if(S.tr[s] && !mlOwn(CLI[S.tr[s]])) u += CLI[S.tr[s]].p; }); return u; }
function mlSetPrev(S){ var a = Object.assign({}, game.acc || {}); ['hat', 'neck', 'eyes'].forEach(function(s){ if(S.tr[s]) a[s] = S.tr[s]; }); PREV = {o: S.tr.top ? CLI[S.tr.top].oi : (game.outfit || 0), a: a}; }
function mlSw(it){ return '<div style="width:2.4em;height:2.4em;flex:none;border-radius:.4em;background:' + it.c + ';border-bottom:.35em solid ' + it.d + ';box-shadow:inset 0 .3em 0 ' + it.l + ';display:flex;align-items:center;justify-content:center;font-size:1em">' + mlSlotIc(it.slot) + '</div>'; }
/* ===== ТЦ ОЖИВЛЁН: котята, клубочки, котопарк, флаги, шарики, покупатели с пакетами ===== */
var KIT_LOOK = [
  {f:'#c07030', l:'#f0c890', d:'#8a4a18', p:'striped', eye:'#3a9a50', a:'none', ac:'#c8281e'},
  {f:'#7a8290', l:'#b8c0cc', d:'#4a5260', p:'striped', eye:'#d8a838', a:'bow', ac:'#d86088'},
  {f:'#f2ead8', l:'#fffaf0', d:'#c4b898', p:'spotted', eye:'#4a8ad0', a:'none', ac:'#000'},
  {f:'#34343c', l:'#f4f0e8', d:'#16161c', p:'tuxedo', eye:'#c8a030', a:'bow', ac:'#3a6ae8'},
  {f:'#f4f4f6', l:'#ffffff', d:'#c8ccd4', p:'solid', eye:'#4a9ad8', a:'none', ac:'#000'},
  {f:'#e8e0d0', l:'#fffaf0', d:'#6a4a3a', p:'calico', o:'#d88a3a', eye:'#58a068', a:'none', ac:'#000'},
  {f:'#5a4636', l:'#a88a6a', d:'#3a2a1c', p:'striped', eye:'#d8a030', a:'none', ac:'#000'},
  {f:'#22222a', l:'#4a4a56', d:'#0e0e14', p:'solid', eye:'#d8c030', a:'bow', ac:'#f07a18'},
  {f:'#d8a868', l:'#f4dcb0', d:'#a8742e', p:'solid', eye:'#58a868', a:'none', ac:'#000'},
  {f:'#a8a4b4', l:'#d8d4e0', d:'#6a6678', p:'spotted', eye:'#e0a040', a:'none', ac:'#000'}
].map(function(k){ k.cl = '#3a4a6a'; k.cd = '#1e2a40'; return k; });
var ML_LOOK = SM_LOOK.concat([
  {f:'#d8a868', l:'#f4dcb0', d:'#a8742e', p:'solid', cl:'#8a3a4a', cd:'#4a1a26', eye:'#58a868', a:'cap', ac:'#3a6ae8'},
  {f:'#e8e0d0', l:'#fffaf0', d:'#6a4a3a', p:'calico', o:'#d88a3a', cl:'#2a5a6a', cd:'#143440', eye:'#58a068', a:'scarf', ac:'#c8281e'},
  {f:'#5a4636', l:'#a88a6a', d:'#3a2a1c', p:'striped', cl:'#6a6a2a', cd:'#3a3a14', eye:'#d8a030', a:'glasses', ac:'#2a2a2a'},
  {f:'#a8a4b4', l:'#d8d4e0', d:'#6a6678', p:'spotted', cl:'#a83a6a', cd:'#5a1a38', eye:'#e0a040', a:'bow', ac:'#3a9a58'},
  {f:'#f4f4f6', l:'#ffffff', d:'#c8ccd4', p:'solid', cl:'#2a4a8a', cd:'#142850', eye:'#4a9ad8', a:'scarf', ac:'#f0c030'},
  {f:'#22222a', l:'#4a4a56', d:'#0e0e14', p:'solid', cl:'#7a2a2a', cd:'#401414', eye:'#d8c030', a:'cap', ac:'#f07a18'},
  {f:'#c07030', l:'#f0c890', d:'#8a4a18', p:'solid', cl:'#4a6a3a', cd:'#243a1c', eye:'#3a9a50', a:'glasses', ac:'#3a2a1a'},
  {f:'#e8e0d0', l:'#fffaf0', d:'#c4b898', p:'tuxedo', cl:'#5a3a7a', cd:'#2e1c42', eye:'#58a068', a:'bow', ac:'#c8281e'},
  {f:'#7a8290', l:'#b8c0cc', d:'#4a5260', p:'spotted', cl:'#8a6a2a', cd:'#483814', eye:'#d8a838', a:'none', ac:'#000'}
]);
function mlNpcInit(){ var a = [], i; for(i = 0; i < 13; i++) a.push({x: 130 + i * 112, y: 450 + (i % 4) * 30, f: i % 2 ? -1 : 1, tx: null, ty: 0, w: i * .6, say: '', st: 0, m: false, ph: i * 1.7, k: ML_LOOK[i], bag: i % 3 === 2 ? null : BRANDS[i % 5].bg}); return a; }
/* ===== МУР·КОФЕ в ТЦ: заказ и стаканчик в лапе ===== */
var COFFEES = [
  {n: 'Эспрессо', ic: '☕', p: 12, th: 4, ft: 10, sips: 5, col: '#3a2414', d: 'крепкий и маленький'},
  {n: 'Капучино', ic: '☕', p: 18, th: 8, ft: 8, sips: 7, col: '#c8a070', d: 'с молочной пенкой'},
  {n: 'Латте с молоком', ic: '🥛', p: 20, th: 10, ft: 6, sips: 8, col: '#e8d4b0', d: 'много молока, мур'},
  {n: 'Чай с мёдом', ic: '🍵', p: 10, th: 10, ft: 3, sips: 6, col: '#b88a3a', d: 'тёплый и сладкий'}
];
function mlCoffeeMenu(){
  var S = ML, h = '<div class="smh"><b>☕ МУР·КОФЕ</b><span>◈ ' + game.money + '</span><button class="smx" id="mlb">✕</button></div>';
  COFFEES.forEach(function(c, i){ var no = S.cup || game.money < c.p; h += '<div class="smr"><div class="smrn">' + c.ic + ' ' + c.n + '<small>' + c.d + '</small></div><button class="bt p" style="width:auto;margin:0;font-size:.85em;padding:.4em .7em"' + (no ? ' disabled' : '') + ' data-d="' + i + '">' + c.p + ' ◈</button></div>'; });
  h += '<div class="smt">' + (S.cup ? 'Сначала допей свой стаканчик.' : 'Пить можно на ходу и стоя.') + '</div>';
  mlOpen(h); $('mlb').onclick = function(){ au(); mlClose(); };
  $('mlp').querySelectorAll('[data-d]').forEach(function(bt){ bt.onclick = function(){
    var c = COFFEES[+bt.getAttribute('data-d')]; if(!c || S.cup || game.money < c.p) return; au();
    game.money -= c.p; topBar(); save(); mlClose(); S.pan = 'brew'; S.brew = {t: 0, dur: 2.4, c: c, say: 'Один ' + c.n.toLowerCase() + '! Минуточку…'};
    tone(660, .1, 'triangle', .05); tone(880, .1, 'triangle', .04);
  }; });
}
function mlCupUpd(S, dt){
  var b = S.brew, c = S.cup, d;
  if(b){
    b.t += dt;
    if(b.t >= b.dur){
      d = b.c; S.brew = null; S.pan = null; S.cup = {c: d, col: d.col, left: d.sips, nx: 1.6, sipT: 0};
      mlSay('Держи! Горячий — осторожно, мур.', 3.2); tone(880, .12, 'triangle', .05); setTimeout(function(){ tone(1180, .16, 'triangle', .04); }, 110);
    }
    return;
  }
  if(!c || S.pay) return;
  if(c.sipT > 0){
    c.sipT -= dt;
    if(c.sipT <= 0){
      homeInit(); game.needs.thirst = cl01(game.needs.thirst - c.c.th / c.c.sips); game.needs.fatigue = cl01(game.needs.fatigue - c.c.ft / c.c.sips);
      c.left--; c.nx = 3 + Math.random() * 4;
      if(c.left <= 0){ S.cup = null; save(); mlSay('Допил! Вкуснотища, мур.', 2.8); tone(520, .1, 'triangle', .04); }
    }
  } else { c.nx -= dt; if(c.nx <= 0){ c.sipT = 1.3; tone(330, .12, 'sine', .03); } }
}
function mlKitMk(i, x, y){ return {x: x, y: y, f: Math.random() < .5 ? 1 : -1, tx: null, ty: 0, w: Math.random() * 2.5, m: false, ph: i * 2.31, k: KIT_LOOK[i % KIT_LOOK.length], s: .5 + (i % 3) * .035, sit: false, say: '', st: 0, pet: 0, sp: 50 + (i * 13) % 28, fol: i % 4 === 1, ball: null, fix: false, dz: null, zz: false}; }
function mlKitInit(){
  var a = [], i, q, p;
  for(i = 0; i < 3; i++) a.push(mlKitMk(i, 120 + Math.random() * (MLW - 240), 430 + Math.random() * 120));
  p = MLBN[0]; q = a[0]; q.fix = true; q.sit = true; q.x = p[0] + 29; q.y = p[1] - 14; q.dz = p[1] + 1; q.zz = true; q.f = -1;
  q = a[1]; q.fix = true; q.sit = true; q.x = 1139; q.y = 469; q.dz = 507; q.zz = true; q.f = 1;
  return a;
}
function mlShopKits(){ var a = [], i; for(i = 0; i < 0; i++){ var k = mlKitMk(i * 3 + 2, 170 + Math.random() * 380, 470 + Math.random() * 70); k.fol = i === 0; a.push(k); } return a; }
function mlBallInit(){ return [[400, 500, '#e8506a'], [800, 470, '#4a9ae8'], [1010, 535, '#f0c030'], [1260, 480, '#58c878']].map(function(b){ return {x: b[0], y: b[1], vx: 0, vy: 0, c: b[2]}; }); }
function mlKitStep(S, n, ux, uy, sp, dt){
  var nx = n.x + ux * sp * dt, ny = n.y + uy * sp * .75 * dt;
  if(!mlBlocked(nx, ny)){ n.x = nx; n.y = ny; n.m = true; if(Math.abs(ux) > .2) n.f = ux > 0 ? 1 : -1; }
  else { n.tx = null; n.ball = null; n.w = .2; n.m = false; }
}
function mlKitUpd(S, arr, dt){
  arr.forEach(function(n){
    var dx, dy, d, hd, sp = n.sp, tg, b;
    if(n.st > 0) n.st -= dt;
    if(n.pet > 0){ n.pet -= dt; n.m = false; return; }
    if(n.fix){ n.m = false; return; }
    dx = S.hx - n.x; dy = S.hy - n.y; hd = Math.hypot(dx, dy);
    if(n.fol && !S.sit && hd < 190){
      if(hd < 36){ n.m = false; n.sit = true; n.f = dx > 0 ? 1 : -1; n.tx = null; n.ball = null; return; }
      n.sit = false; tg = {x: S.hx - S.face * (28 + (n.ph % 3) * 9), y: S.hy + ((n.ph * 7) % 3 - 1) * 9};
      dx = tg.x - n.x; dy = tg.y - n.y; d = Math.hypot(dx, dy);
      if(d < 6){ n.m = false; return; }
      mlKitStep(S, n, dx / d, dy / d, Math.min(130, sp + d * .8), dt); return;
    }
    if(n.w > 0){ n.w -= dt; n.m = false; return; }
    n.sit = false;
    if(n.tx == null){
      b = (S.sc === 'hall' && S.balls && Math.random() < .5) ? S.balls[Math.floor(Math.random() * S.balls.length)] : null;
      n.ball = b; n.tx = b ? b.x : 80 + Math.random() * (mlW() - 160); n.ty = b ? b.y : MLY0 + 20 + Math.random() * (MLY1 - MLY0 - 30); return;
    }
    if(n.ball){ n.tx = n.ball.x; n.ty = n.ball.y; }
    dx = n.tx - n.x; dy = n.ty - n.y; d = Math.hypot(dx, dy);
    if(d < (n.ball ? 13 : 5)){
      if(n.ball){ n.ball.vx = n.f * (90 + Math.random() * 100); n.ball.vy = (Math.random() - .5) * 80; n.ball = null; n.w = .1 + Math.random() * .5; }
      else { n.w = 1 + Math.random() * 4; n.sit = Math.random() < .55; }
      n.tx = null; n.m = false;
      if(Math.random() < .25){ n.say = ['мяу!', 'мур', 'мрр?', 'пр-р', 'мяу-мяу!', 'ур-р!'][Math.floor(Math.random() * 6)]; n.st = 1.8; }
      return;
    }
    mlKitStep(S, n, dx / d, dy / d, sp, dt);
  });
}
function mlBallUpd(S, dt){
  (S.balls || []).forEach(function(b){
    var d = Math.hypot(S.hx - b.x, S.hy - b.y), nx, ny;
    if(S.walk && d < 18 && d > 0){ b.vx = (b.x - S.hx) / d * 120; b.vy = (b.y - S.hy) / d * 80; }
    if(Math.abs(b.vx) + Math.abs(b.vy) < 2){ b.vx = b.vy = 0; return; }
    nx = b.x + b.vx * dt; ny = b.y + b.vy * dt * .7;
    if(mlBlocked(nx, ny)){ b.vx *= -.5; b.vy *= -.5; } else { b.x = nx; b.y = ny; }
    var fr = Math.max(0, 1 - 1.8 * dt); b.vx *= fr; b.vy *= fr;
  });
}
function mlPet(S, n){
  if(n.pet > .3) return;
  n.pet = 1.5; n.sit = true; n.tx = null; n.ball = null; n.w = 0; n.f = S.hx >= n.x ? 1 : -1;
  for(var i = 0; i < 4; i++) S.fx2.push({x: n.x + (Math.random() - .5) * 18, y: n.y - 36 * n.s * 2 - Math.random() * 6, t: 1.1 + Math.random() * .5, ph: Math.random() * 6});
  n.say = ['мур-р-р', 'мяу!', 'мррр', 'пр-р-р', 'мяу-мяу!'][Math.floor(Math.random() * 5)]; n.st = 1.8;
  try{ meow(820 + Math.random() * 500, .05, .3); }catch(e){}
  S.pets = (S.pets || 0) + 1;
  if(S.pets === 3) mlSay('Три раза погладил котёнка! Лапы в шерсти, мур.', 3.6);
  else if(S.pets === 8) mlSay('Восемь! Я теперь главный по котятам.', 3.8);
}
function mlKitTap(S, wx, wy){
  var arr = S.sc === 'hall' ? S.kit : S.sc === 'shop' ? S.kitS : null, best = null, bd = 1e9, dx, dy, near;
  if(!arr) return false;
  arr.forEach(function(n){ var h = 70 * n.s; if(Math.abs(wx - n.x) < 24 && wy > n.y - h - 8 && wy < n.y + 10){ var d = Math.abs(wx - n.x) + Math.abs(wy - (n.y - h / 2)); if(d < bd){ bd = d; best = n; } } });
  if(!best) return false;
  dx = S.hx - best.x; dy = S.hy - best.y; near = best.fix ? (Math.abs(dx) < 52 && S.hy > best.y) : Math.hypot(dx, dy) < 50;
  if(S.sit) mlStand(S);
  if(near){ mlPet(S, best); S.tg = null; S.petK = null; }
  else { S.petK = best; S.tg = {x: best.x + (dx < 0 ? -26 : 26), y: Math.max(MLY0, Math.min(MLY1, best.fix ? best.dz + 22 : best.y))}; S.stuck = 0; }
  return true;
}
function mlKitFrame(S, dt){
  if(S.sc !== 'hall' && S.sc !== 'shop') return;
  var arr = S.sc === 'hall' ? S.kit : S.kitS, i, p, n, dx, dy, near;
  if(!arr) return;
  mlKitUpd(S, arr, dt); if(S.sc === 'hall') mlBallUpd(S, dt);
  for(i = S.fx2.length - 1; i >= 0; i--){ p = S.fx2[i]; p.t -= dt; p.y -= 22 * dt; p.x += Math.sin(p.t * 7 + p.ph) * .25; if(p.t <= 0) S.fx2.splice(i, 1); }
  if(S.petK){
    n = S.petK; dx = S.hx - n.x; dy = S.hy - n.y; near = n.fix ? (Math.abs(dx) < 52 && S.hy > n.y) : Math.hypot(dx, dy) < 50;
    if(near){ mlPet(S, n); S.petK = null; S.tg = null; }
    else if(S.joy || S.k.l || S.k.r || S.k.u || S.k.d || !S.tg) S.petK = null;
    else if(!n.fix) S.tg = {x: n.x + (S.hx < n.x ? -26 : 26), y: Math.max(MLY0, Math.min(MLY1, n.y))};
  }
}
function mlKitDraw(n, t){
  var hop = n.pet > 0 ? Math.abs(Math.sin(t * 14)) * 3 : 0, k, ph;
  FS(n.x, n.y + 1, 22, 5);
  ctx.save(); ctx.translate(n.x, n.y - hop); ctx.scale(n.f * n.s, n.s); smCatFig(n.k, t * 1.5, n.ph, n.m, {sit: n.sit}); ctx.restore();
  if(n.zz){ for(k = 0; k < 2; k++){ ph = (t * .7 + k * .5 + n.ph) % 1; ctx.globalAlpha = 1 - ph; smt('z', n.x + 8 + ph * 8, n.y - 24 - ph * 16, 7 + ph * 4, '#cfe0ff'); } ctx.globalAlpha = 1; }
}
function mlBallDraw(b, t){
  var a = b.x * .3 + b.y * .2, cy = b.y - 5;
  FS(b.x, b.y + 1, 12, 3); ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(b.x, cy, 5.6, 0, 7); ctx.fill(); ctx.fillStyle = b.c; ctx.beginPath(); ctx.arc(b.x, cy, 4.6, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(b.x, cy, 3, a, a + 2.2); ctx.stroke(); ctx.beginPath(); ctx.arc(b.x, cy, 1.8, a + 2, a + 4.6); ctx.stroke();
  R('rgba(255,255,255,.5)', b.x - 2.4, cy - 3, 1.6, 1.6);
}
function mlHearts(S){ S.fx2.forEach(function(p){ ctx.globalAlpha = Math.min(1, p.t * 2); smt('♥', p.x, p.y, 11, '#ff6a8a'); }); ctx.globalAlpha = 1; }
function mlKitSay(S, cam){
  var arr = S.sc === 'hall' ? S.kit : S.sc === 'shop' ? S.kitS : null; if(!arr) return;
  arr.forEach(function(n){ if(n.st > 0 && n.say && Math.abs(n.x - S.hx) < 230) speechBubble(n.x - cam, n.y - 44, n.say, Math.min(1, n.st * 2)); });
}
function mlBagDraw(n, t){
  if(!n.bag) return; var sw = n.m ? Math.sin(t * 10 + n.ph) * 1.6 : 0;
  ctx.save(); ctx.translate(n.x, n.y); ctx.scale(n.f, 1); ctx.strokeStyle = 'rgba(30,20,12,.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(19, -17 + sw, 4, Math.PI, 0); ctx.stroke();
  R(n.bag, 13, -17 + sw, 12, 15); R('rgba(255,255,255,.75)', 13, -13 + sw, 12, 2); R('rgba(0,0,0,.25)', 13, -4 + sw, 12, 2); ctx.restore();
}
function mlFlags(X0, XW, t){
  var cols = ['#d4202a', '#f4d03a', '#34c27a', '#3a6ae8', '#f07a18', '#c8509a'], k, fx;
  for(k = Math.floor((X0 - 20) / 130); k * 130 < X0 + XW + 20; k++){
    fx = k * 130 + 130; if(fx < 0 || fx > MLW) continue;
    ctx.save(); ctx.translate(fx, 24); ctx.rotate(Math.sin(t * 1.3 + k * 1.9) * .07);
    ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, 0); ctx.stroke();
    ctx.fillStyle = cols[((k % 6) + 6) % 6]; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(12, 46); ctx.lineTo(0, 38); ctx.lineTo(-12, 46); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.beginPath(); ctx.ellipse(0, 24, 4.4, 3.6, 0, 0, 7); ctx.fill();
    [[-6, 17], [-2, 14], [2, 14], [6, 17]].forEach(function(q){ ctx.beginPath(); ctx.arc(q[0], q[1], 1.7, 0, 7); ctx.fill(); });
    ctx.restore();
  }
}
function mlBalloons(x, y, t){
  var cols = ['#e8506a', '#4a9ae8', '#f0c030', '#58c878', '#b86ae0', '#f08a3a'], k, bx, by;
  FS(x, y + 1, 14, 4); R('#3a3a46', x - 3, y - 4, 6, 4);
  for(k = 0; k < 6; k++){
    bx = x + (k - 2.5) * 9 + Math.sin(t * .9 + k) * 3; by = y - 64 - (k % 3) * 12 + Math.sin(t * 1.3 + k * 1.7) * 2.5;
    ctx.strokeStyle = 'rgba(40,30,30,.55)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.quadraticCurveTo(x + (bx - x) * .3, y - 30, bx, by + 10); ctx.stroke();
    ctx.fillStyle = cols[k]; ctx.beginPath(); ctx.ellipse(bx, by, 8, 10, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(bx - 3, by - 3, 2, 3.2, -.5, 0, 7); ctx.fill();
    ctx.fillStyle = cols[k]; ctx.beginPath(); ctx.moveTo(bx - 2, by + 10); ctx.lineTo(bx + 2, by + 10); ctx.lineTo(bx, by + 13); ctx.fill();
  }
}
function mlCatTree(x, y, t){
  var sw = Math.sin(t * 2.2) * 5, k;
  FS(x, y + 3, 96, 14);
  OB(x - 34, y - 14, 68, 14, '#8a5a30', 3); R('#b0803e', x - 32, y - 13, 64, 3); smt('КОТОПАРК', x, y - 6, 6, '#ffe8b0');
  R('#2a1a10', x - 6, y - 122, 12, 108); R('#d8c090', x - 4.5, y - 122, 9, 108); for(k = 0; k < 18; k++) R('rgba(120,90,50,.45)', x - 4.5, y - 118 + k * 6, 9, 1.5);
  R('#2a1a10', x + 29, y - 74, 8, 60); R('#c8a870', x + 30.5, y - 74, 5, 60);
  OB(x - 36, y - 62, 42, 8, '#c8905a', 3); R('#e0b078', x - 34, y - 61, 38, 2);
  OB(x - 18, y - 122, 44, 8, '#c8905a', 3); R('#e0b078', x - 16, y - 121, 40, 2);
  ctx.strokeStyle = '#3a2250'; ctx.lineWidth = 1.5; ctx.fillStyle = '#8a5aa8'; ctx.beginPath(); ctx.moveTo(x + 6, y - 48); ctx.quadraticCurveTo(x + 19, y - 26, x + 32, y - 48); ctx.lineTo(x + 32, y - 44); ctx.quadraticCurveTo(x + 19, y - 22, x + 6, y - 44); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(60,40,30,.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 22, y - 114); ctx.lineTo(x + 22 + sw, y - 92); ctx.stroke();
  ctx.fillStyle = '#e8506a'; ctx.beginPath(); ctx.arc(x + 22 + sw, y - 90, 3.6, 0, 7); ctx.fill(); ctx.fillStyle = '#f0c030'; ctx.beginPath(); ctx.arc(x + 22 + sw, y - 94, 1.8, 0, 7); ctx.fill();
}
function mlNpcUpd(S, dt){
  if(S.sc !== 'hall') return;
  S.npc.forEach(function(n){
    if(n.st > 0) n.st -= dt;
    if(n.w > 0){ n.w -= dt; n.m = false; return; }
    if(n.tx == null){ n.tt = 0; for(var q = 0; q < 25; q++){ n.tx = 160 + Math.random() * (MLW - 320); n.ty = 440 + Math.random() * 115; if(!mlBlocked(n.tx, n.ty)) break; } return; }
    var dx = n.tx - n.x, dy = n.ty - n.y, d = Math.hypot(dx, dy);
    if(d < 4){ n.tx = null; n.w = 1.5 + Math.random() * 3; n.m = false; if(Math.random() < .5){ n.say = ['Скидки в Puma!', 'Хочу новую толстовку.', 'Какие тут зеркала!', 'Мур, а в Nike есть мой размер?', 'Пойду мерить куртку.', 'Какой милый котёнок!', 'Какой пушистик, мур!', 'Не наступить бы на хвостик.', 'Клубочки — моя слабость.'][Math.floor(Math.random() * 9)]; n.st = 2.6; } return; }
    n.tt = (n.tt || 0) + dt; if(n.tt > 14){ n.tx = null; n.m = false; return; } var ux = dx / d * 38 * dt, uy = dy / d * 38 * dt; if(!mlBlocked(n.x + ux, n.y + uy)){ n.x += ux; n.y += uy; n.m = true; } else if(!mlBlocked(n.x + ux, n.y)){ n.x += ux; n.m = true; } else if(!mlBlocked(n.x, n.y + uy)){ n.y += uy; n.m = true; } else { n.tx = null; n.w = .3; n.m = false; } n.f = dx > 0 ? 1 : -1;
  });
}
function mlEnter(){
  homeInit(); shopEl.classList.add('hid'); PREV = null;
  ML = {sc: 'hall', fl: 1, ride: null, cin: null, act: null, in: null, inv: {books: [], toys: [], tray: [], passes: [], ticket: null}, sellT: 0, sellSay: '', sink: 0, cinPop: false, br: null, hx: 110, hy: 470, face: 1, cam: 0, k: {}, joy: null, tg: null, pd: null, walk: false, near: null, pan: null, pay: null, say: '', sayT: 0, hint: 1, acts: [], aKey: '', held: [], bag: [], tr: {}, turn: 1, fade: 1, fx: 0, mirT: 0, lastMin: -1, npc: mlNpcInit(), kit: mlKitInit(), balls: mlBallInit(), fx2: [], kitS: null, petK: null, pets: 0, stuck: 0};
  $('mlui').style.display = 'block'; mlClose(); mlSync(true);
  ML.kit.concat(ML.npc).forEach(function(n){ if(n.fix) return; for(var q = 0; q < 40 && mlBlocked(n.x, n.y); q++){ n.x = 100 + Math.random() * (MLW - 200); n.y = 430 + Math.random() * 120; } });
  setTimeout(function(){ if(ML) mlSay('Целый торговый центр, и тут полно котов! Тапни по котёнку — погладишь.', 5); }, 700);
}
function mlHide(){ ML = null; PREV = null; var u = $('mlui'); if(u) u.style.display = 'none'; var p = $('mlp'); if(p) p.style.display = 'none'; }
function mlBlocked(x, y){
  var S = ML; if(x < 24 || x > mlW() - 24 || y < MLY0 || y > MLY1) return true;
  if(S.sc === 'shop' && x > 548 + DX && x < 692 + DX && y > 434 && y < 478) return true;
  if(S.sc === 'shop2' && S.in){ var bk = SH2[S.in.id].blocks, q; for(q = 0; q < bk.length; q++) if(x > bk[q][0] && x < bk[q][2] && y > bk[q][1] && y < bk[q][3]) return true; }
  if(S.sc === 'hall'){
    if(S.fl === 2 && [ESCX, ESCD].some(function(ex){ return Math.abs(x - ex) < 70 && y > 384 && y < 484; })) return true;
    if(MLBN.some(function(p){ return Math.abs(x - p[0]) < 44 && y > p[1] - 12 && y < p[1] + 4; })) return true;
    if([[560, 560], [1060, 560]].some(function(p){ return Math.abs(x - p[0]) < 12 && Math.abs(y - p[1]) < 7; })) return true;
    if(((x - 695) / 64) * ((x - 695) / 64) + ((y - 504) / 23) * ((y - 504) / 23) < 1) return true;
    if(Math.abs(x - 945) < 46 && y > 470 && y < 498) return true;
    if(Math.abs(x - 220) < 17 && y > 458 && y < 474) return true;
    if(S.fl !== 2 && Math.abs(x - 1475) < 24 && y > 424 && y < 440) return true;
    if(S.fl !== 2 && Math.abs(x - 1120) < 38 && y > 490 && y < 508) return true;
    if(S.fl !== 2 && Math.abs(x - 1520) < 20 && y > 424 && y < 440) return true;
    if([110, 445, 1195, ESCX - 120, (ESCX + ESCD) / 2, ESCD + 120].some(function(px){ return Math.abs(x - px) < 13 && y > 514 && y < 530; })) return true;
  }
  if(S.sc === 'hall' && y > 396 && y < 420){ var bl = mlList(S); for(var bi = 0; bi < bl.length; bi++){ var bx = Math.abs(x - mlHallX(bl[bi])); if((bx > 47 && bx < 113) || (bx > 112 && bx < 128)) return true; } }
  return false;
}
function mlGo(sc, hx, hy, face){
  var S = ML; mlClose(); S.fade = 1; S.sc = sc; S.hx = hx; S.hy = hy; S.face = face || 1; S.tg = null; S.joy = null; S.near = null; S.aKey = null; S.walk = false;
  S.cam = Math.max(0, Math.min(mlW() - 360, hx - 180)); mlSync(true);
  if(sc === 'fit') mlFitView();
}
function mlGoShop(b){ ML.br = b; ML.held = []; ML.bag = []; ML.tr = {}; ML.kitS = mlShopKits(); ML.fx2 = []; ML.petK = null; mlGo('shop', 90, 470, 1); mlSay('Добро пожаловать в ' + b.n + '! Загляни на вешалки.', 3.4); }
function mlOut(){ var S = ML, b = S.br; S.held = []; S.bag = []; S.tr = {}; PREV = null; mlGo('hall', mlHallX(b), 420, 1); }
function mlLeaveShop(){
  var S = ML; if(!S.held.length){ mlOut(); return; }
  mlOpen('<div class="smh"><b>ВЫХОД</b></div><div class="smt">В руках неоплаченные вещи (' + S.held.length + ' шт.). Положить их на место и выйти?</div><button class="bt p" id="mly">ПОЛОЖИТЬ И ВЫЙТИ</button><button class="bt" id="mln">ОСТАТЬСЯ</button>');
  $('mly').onclick = function(){ au(); mlOut(); }; $('mln').onclick = function(){ au(); mlClose(); };
}
function mlExitMall(){ au(); mlHide(); leaveStore(); }
function mlGoFit(){ var S = ML; S.tr = {}; S.turn = 1; mlGo('fit', 96, 334, 1); mlSay('Занавеска задвинута. Вот это зеркало!', 3); }
function mlLeaveFit(){
  var S = ML;
  if(mlTrAny(S)){
    if(mlTrUnpaid(S) > 0){ mlSay('Эта вещь ещё не оплачена. Сними её!', 3); tone(220, .12, 'square', .05); return; }
    if(S.tr.top) game.outfit = CLI[S.tr.top].oi; if(!game.acc) game.acc = {};
    ['hat', 'neck', 'eyes'].forEach(function(s){ if(S.tr[s]) game.acc[s] = S.tr[s]; });
    save(); S.tr = {}; PREV = null; mlGo('shop', 700 + DX, 470, -1); mlSay('Остаюсь в обновке! Мур-р.', 3.4); return;
  }
  PREV = null; mlGo('shop', 700 + DX, 470, -1);
}
/* --- ближайшая точка действия и кнопки --- */
function mlNearest(S){
  var hx = S.hx, hy = S.hy, i;
  if(S.sc === 'hall'){
    if(hy <= 450){ var bl = mlList(S); for(i = 0; i < bl.length; i++) if(Math.abs(hx - mlHallX(bl[i])) < 56) return {k: 'door', b: bl[i]}; if(S.fl !== 2 && Math.abs(hx - ESCX) < 70) return {k: 'esc'}; if(hx < 170 && S.fl !== 2) return {k: 'exit'}; }
    if(S.fl === 2 && Math.abs(hx - ESCD) < 62 && hy > 478 && hy < 548) return {k: 'esc'};
    if(Math.abs(hx - 945) < 62 && hy > 498 && hy < 545) return {k: S.fl === 2 ? 'pop' : 'coffee'};
    for(i = 0; i < MLBN.length; i++) if(Math.abs(hx - MLBN[i][0]) < 52 && hy > MLBN[i][1] + 4 && hy < MLBN[i][1] + 46) return {k: 'bench', i: i};
    return null;
  }
  if(S.sc === 'shop2' && S.in){ var sts = SH2[S.in.id].st; for(i = 0; i < sts.length; i++) if(Math.abs(hx - sts[i].x) < sts[i].hw && hy >= sts[i].y1 && hy <= sts[i].y2) return {k: 'st', q: sts[i]}; return null; }
  if(S.sc === 'shop'){
    if(hx < 135 && hy <= 510) return {k: 'out'};
    for(i = 0; i < MLRX.length; i++) if(Math.abs(hx - MLRX[i]) < 66 && hy >= MLRB[i] && hy <= 540) return {k: 'rack', i: i};
    if(hx > 536 + DX && hx < 704 + DX && hy >= 478) return {k: 'cash'};
    if(hx > 696 + DX && hy >= 440 && hy <= 560) return {k: 'fit'};
  }
  return null;
}
var MLBN = [[300, 540], [800, 548], [1300, 540]];
function mlSit(i){ var S = ML, p = MLBN[i]; if(!S) return; S.sit = {i: i, x: Math.max(p[0] - 26, Math.min(p[0] + 26, S.hx)), y: p[1]}; S.hx = S.sit.x; S.hy = p[1] + 1; S.tg = null; S.joy = null; S.walk = false; tone(520, .07, 'triangle', .04); tone(400, .1, 'triangle', .03); }
function mlStand(S){ var q = S.sit; S.sit = null; if(q){ S.hx = q.x; S.hy = Math.min(MLY1 - 2, q.y + 22); } tone(420, .06, 'triangle', .04); tone(560, .08, 'triangle', .03); }
function mlActs(S){
  var n = S.pan || S.pay || S.ride ? null : S.near, a = [];
  if(S.sit) return [{t: '🧍 ВСТАТЬ', f: function(){ mlStand(S); }}];
  if(S.sc === 'fit' || !n) return a;
  if(n.k === 'door') a.push({t: '🚪 ЗАЙТИ В ' + n.b.n, f: function(){ if(n.b.f2) mlGoShop2(n.b); else mlGoShop(n.b); }});
  else if(n.k === 'esc') a.push({t: S.fl === 2 ? '⬇ ЭСКАЛАТОР НА 1 ЭТАЖ' : '⬆ ЭСКАЛАТОР НА 2 ЭТАЖ', f: mlRide});
  else if(n.k === 'pop') a.push({t: '🍿 ПОПКОРН-ТЕЛЕЖКА', f: mlPopMenu});
  else if(n.k === 'exit') a.push({t: '🚌 К АВТОБУСУ', f: mlExitMall});
  else if(n.k === 'bench') a.push({t: '🪑 СЕСТЬ НА СКАМЕЙКУ', f: function(){ mlSit(n.i); }});
  else if(n.k === 'coffee') a.push({t: '☕ ЗАКАЗАТЬ КОФЕ · МУР·КОФЕ', f: mlCoffeeMenu});
  else if(n.k === 'rack') a.push({t: '👕 ' + S.br.sec[n.i].t + ' — СМОТРЕТЬ', f: function(){ mlRackView(n.i); }});
  else if(n.k === 'cash') a.push({t: '💳 НА КАССУ', f: function(){ mlHeldView(true); }});
  else if(n.k === 'fit') a.push({t: '🪞 В ПРИМЕРОЧНУЮ', f: mlGoFit});
  else if(n.k === 'out') a.push({t: '🚪 ВЫЙТИ В ТЦ', f: mlLeaveShop});
  else if(n.k === 'st') a = n.q.acts(S);
  return a;
}
/* --- панели --- */
function mlOpen(html){
  var p = $('mlp'), S = ML; p.innerHTML = html; p.style.display = 'block'; p.style.maxHeight = S && S.sc === 'fit' ? '46%' : '62%';
  if(S){ S.pan = 'p'; S.joy = null; S.tg = null; S.k = {}; }
}
function mlClose(){ var p = $('mlp'); if(p) p.style.display = 'none'; if(ML) ML.pan = null; }
function mlRackView(ri){
  var S = ML, b = S.br, h = '<div class="smh"><b>' + b.n + ' · ' + b.sec[ri].t + '</b><span>◈ ' + game.money + '</span><button class="smx" id="mlb">✕</button></div>';
  b.sec[ri].it.forEach(function(it){
    var own = mlOwn(it), held = S.held.indexOf(it.id) >= 0;
    h += '<div class="smr">' + mlSw(it) + '<div class="smrn">' + it.n + '<small>' + (own ? 'уже в твоём шкафу' : it.p + ' ◈') + '</small></div>' +
      (own ? '<span class="smrs">✔</span>' : '<button class="bt' + (held ? '' : ' p') + '" style="width:auto;margin:0;font-size:.85em;padding:.4em .7em" data-t="' + it.id + '">' + (held ? 'ВЕРНУТЬ' : 'ВЗЯТЬ') + '</button>') + '</div>';
  });
  h += '<div class="smt">В руках: ' + S.held.length + '/' + MLCAP + '. Примерь вещи в примерочной, потом оплати на кассе.</div>';
  mlOpen(h); $('mlb').onclick = function(){ au(); mlClose(); };
  $('mlp').querySelectorAll('[data-t]').forEach(function(bt){ bt.onclick = function(){
    au(); var id = bt.getAttribute('data-t'), k = S.held.indexOf(id);
    if(k >= 0){ S.held.splice(k, 1); tone(300, .08, 'triangle', .05); }
    else if(S.held.length >= MLCAP){ mlSay('Лапы заняты: не больше ' + MLCAP + ' вещей.', 2.6); tone(220, .1, 'square', .04); }
    else { S.held.push(id); tone(620, .08, 'triangle', .05); tone(930, .1, 'triangle', .04); }
    mlRackView(ri); mlSync(true);
  }; });
}
function mlHeldView(pay){
  var S = ML, tot = mlTot(S.held), h = '<div class="smh"><b>👜 В РУКАХ' + (pay ? ' · КАССА ' + S.br.n : '') + '</b><span>◈ ' + game.money + '</span><button class="smx" id="mlb">✕</button></div>';
  if(!S.held.length) h += '<div class="smt" style="padding:1em 0">Пока пусто. Возьми вещи на вешалках.</div>';
  S.held.forEach(function(id){ var it = CLI[id]; h += '<div class="smr">' + mlSw(it) + '<div class="smrn">' + it.n + '<small>' + it.p + ' ◈</small></div><div class="smrs">' + it.p + '</div><button class="smrx" data-x="' + id + '">✕</button></div>'; });
  h += '<div class="smtot">ИТОГО: ' + tot + ' ◈</div>';
  if(pay && S.held.length){ var lack = tot - game.money; h += (lack > 0 ? '<div class="smwarn">Не хватает ' + lack + ' ◈. Убери часть вещей.</div>' : '') + '<button class="bt p" id="mlpay"' + (lack > 0 ? ' disabled' : '') + '>ОПЛАТИТЬ · ' + tot + ' ◈</button>'; }
  else if(!pay) h += '<div class="smt">Оплатить можно на кассе бутика.</div>';
  mlOpen(h); $('mlb').onclick = function(){ au(); mlClose(); };
  $('mlp').querySelectorAll('[data-x]').forEach(function(bt){ bt.onclick = function(){ au(); var k = S.held.indexOf(bt.getAttribute('data-x')); if(k >= 0) S.held.splice(k, 1); mlHeldView(pay); mlSync(true); }; });
  if($('mlpay')) $('mlpay').onclick = function(){
    if(mlTot(S.held) > game.money) return; au(); mlClose();
    S.pay = {t: 0, list: S.held.slice(), tot: mlTot(S.held), dur: Math.min(5, 1.4 + .6 * S.held.length), beep: 0};
    S.hx = Math.max(560 + DX, Math.min(S.hx, 680 + DX)); S.hy = Math.max(S.hy, 490); S.face = 1; S.tg = null; S.pan = 'pay';
  };
}
function mlPayDone(){
  var S = ML, P = S.pay; homeInit(); game.money -= P.tot;
  var snap = P.list.map(function(id){ return CLI[id]; });
  P.list.forEach(function(id){ var it = CLI[id]; game.owned[it.slot === 'top' ? 'o' + it.oi : 'a_' + it.id] = 1; if(S.bag.indexOf(id) < 0) S.bag.push(id); });
  S.held = []; S.pay = null; game.clock = Math.min(game.clock + 8, 1499); topBar(); save(); mlSync(true);
  tone(880, .12, 'triangle'); setTimeout(function(){ tone(1180, .2, 'triangle'); }, 120);
  var m = Math.floor(game.clock), hh = Math.floor(m / 60) % 24, mm = m % 60;
  var h = '<div class="smh"><b>🧾 ЧЕК</b><span>◈ ' + game.money + '</span></div><div class="smrc"><div style="justify-content:center"><b>' + S.br.n + ' · MILK &amp; PAWS MALL</b></div><div style="justify-content:center">КАССА 1 · ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ' · № ' + (1000 + (P.tot * 37 + P.list.length * 11) % 9000) + '</div><div>--------------------------</div>';
  snap.forEach(function(it){ h += '<div><span>' + it.n + '</span><span>' + it.p + '</span></div>'; });
  h += '<div>--------------------------</div><div><b>ВЕЩЕЙ: ' + snap.length + '</b><b>ИТОГО: ' + P.tot + ' ◈</b></div><div><span>ОПЛАТА КАРТОЙ</span><span>ОК</span></div><div><span>БАЛАНС</span><span>' + game.money + ' ◈</span></div><div style="justify-content:center">*** СПАСИБО, МУР! ***</div></div><div class="smt">Обновки уже в шкафу дома. Хочешь выйти в них — зайди в примерочную и надень купленное.</div><button class="bt p" id="mlok">ЗАБРАТЬ ПАКЕТ</button>';
  mlOpen(h); $('mlok').onclick = function(){ au(); mlClose(); mlSay('Оплачено! Можно в примерочную или в другой бутик.', 3.4); };
}
function mlFitView(){
  var S = ML, list = S.held.concat(S.bag.filter(function(x){ return S.held.indexOf(x) < 0; }));
  mlSetPrev(S);
  var h = '<div class="smh"><b>🪞 ПРИМЕРОЧНАЯ · ' + S.br.n + '</b><span>◈ ' + game.money + '</span></div>';
  if(!list.length) h += '<div class="smt">В руках пусто. Возьми вещи на вешалках и возвращайся мерить.</div>';
  list.forEach(function(id){
    var it = CLI[id], own = mlOwn(it), w = S.tr[it.slot] === id;
    h += '<div class="smr">' + mlSw(it) + '<div class="smrn">' + it.n + '<small>' + (own ? 'куплено ✔' : it.p + ' ◈ · не оплачено') + '</small></div><button class="bt' + (w ? '' : ' p') + '" style="width:auto;margin:0;font-size:.85em;padding:.4em .7em" data-w="' + id + '">' + (w ? 'СНЯТЬ' : 'НАДЕТЬ') + '</button></div>';
  });
  var any = mlTrAny(S);
  if(any) h += '<button class="bt" id="mlturn">🔄 ПОВЕРНУТЬСЯ К ЗЕРКАЛУ</button>';
  h += '<button class="bt p" id="mlfx">' + (mlTrUnpaid(S) > 0 ? 'ВЫЙТИ (сначала сними неоплаченное)' : 'ВЫЙТИ ИЗ ПРИМЕРОЧНОЙ') + '</button>';
  mlOpen(h); S.pan = 'fit';
  $('mlp').querySelectorAll('[data-w]').forEach(function(bt){ bt.onclick = function(){
    au(); var id = bt.getAttribute('data-w'), it = CLI[id];
    if(S.tr[it.slot] === id){ delete S.tr[it.slot]; tone(300, .1, 'triangle', .05); mlSay('Снял. Положу на крючок.', 2.4); }
    else { S.tr[it.slot] = id; S.fx = 1.2; tone(660, .1, 'triangle', .05); tone(990, .14, 'triangle', .04); mlSay(['Мур-р! Сидит как влитая.', 'Цвет просто огонь!', 'Лапы двигаются свободно.', 'В этом я главный кот бара!', 'Хм… а мне идёт.'][Math.floor(Math.random() * 5)], 3.6); }
    mlFitView();
  }; });
  if($('mlturn')) $('mlturn').onclick = function(){ au(); S.turn = -S.turn; tone(520, .08, 'triangle', .04); };
  $('mlfx').onclick = function(){ au(); mlLeaveFit(); };
}
function mlSync(force){
  var S = ML; if(!S) return; var b = $('mlcb'), tr = S.sc === 'shop2' && S.in && (S.in.id === 'sushi' || S.in.id === 'cinema'), key = S.sc + '|' + S.held.length + '|' + (S.inv ? S.inv.tray.length : 0);
  if(force || key !== S.cbKey){ S.cbKey = key; b.style.display = (S.sc === 'shop' || tr) ? 'block' : 'none'; b.innerHTML = tr ? '🍱 <b>' + S.inv.tray.length + '</b>/3' : '👜 <b>' + S.held.length + '</b>/' + MLCAP; }
}
/* --- обновление --- */
function mlUpdate(dt){
  var S = ML; if(!S) return; homeInit();
  if(S.sayT > 0) S.sayT -= dt; if(S.sellT > 0) S.sellT -= dt; if(S.fade > 0) S.fade = Math.max(0, S.fade - 2.6 * dt); if(S.fx > 0) S.fx -= dt; S.mirT += dt;
  mlNpcUpd(S, dt); mlKitFrame(S, dt); mlCupUpd(S, dt);
  if(S.pay){ var P = S.pay; P.t += dt; var ix = Math.floor(P.t / .6); if(ix > P.beep && ix <= P.list.length){ P.beep = ix; tone(1000 + (ix % 3) * 120, .06, 'square', .04); } if(P.t >= P.dur) mlPayDone(); }
  game.clock = Math.min(1499, game.clock + dt * .3); var mk = Math.floor(game.clock); if(mk !== S.lastMin){ S.lastMin = mk; topBar(); }
  var box = $('mlacts');
  if(S.act){ mlActUpd(S, dt); if(S.act){ S.near = null; S.walk = S.act.k === 'play'; if(S.aKey !== 'act'){ S.aKey = 'act'; box.innerHTML = ''; $('mlhint').style.display = 'none'; var ab = document.createElement('button'); ab.className = 'bt p'; ab.textContent = '⏹ ЗАКОНЧИТЬ'; ab.onclick = function(){ au(); sClick(); mlActStop(S); }; box.appendChild(ab); } S.cam += (Math.max(0, Math.min(mlW() - 360, S.hx - 180)) - S.cam) * Math.min(1, dt * 6); } else S.aKey = null; mlSync(false); return; }
  if(S.ride){ mlRideUpd(S, dt); if(S.aKey !== 'ride'){ S.aKey = 'ride'; box.innerHTML = ''; $('mlhint').style.display = 'none'; } mlSync(false); return; }
  if(S.sc === 'cinema'){ S.walk = false; mlCinemaUpd(S, dt); if(S.aKey !== 'cin'){ S.aKey = 'cin'; box.innerHTML = ''; $('mlhint').style.display = 'none'; var cb = document.createElement('button'); cb.className = 'bt p'; cb.textContent = '🚪 ВЫЙТИ ИЗ ЗАЛА'; cb.onclick = function(){ au(); sClick(); mlLeaveCinema(); }; box.appendChild(cb); } mlSync(false); return; }
  if(S.sc === 'fit'){ S.walk = false; if(S.aKey !== 'fit'){ S.aKey = 'fit'; box.innerHTML = ''; $('mlhint').style.display = 'none'; } mlSync(false); return; }
  if(S.sit && (S.joy || S.k.l || S.k.r || S.k.u || S.k.d || S.tg)) mlStand(S);
  var busy = !!S.pan || !!S.pay || !!S.sit, vx = 0, vy = 0;
  if(!busy){
    if(S.joy){ vx = S.joy.x; vy = S.joy.y; }
    else if(S.k.l || S.k.r || S.k.u || S.k.d){ vx = (S.k.r ? 1 : 0) - (S.k.l ? 1 : 0); vy = (S.k.d ? 1 : 0) - (S.k.u ? 1 : 0); S.tg = null; }
    else if(S.tg){ var dx = S.tg.x - S.hx, dy = S.tg.y - S.hy, d = Math.hypot(dx, dy); if(d < 5 || S.stuck > .45){ S.tg = null; S.stuck = 0; } else { vx = dx / d; vy = dy / d; } }
  }
  var sp = 125 * tamSpd(), mv = false;
  if(vx || vy){
    var nx = S.hx + vx * sp * dt, ny = S.hy + vy * sp * .75 * dt, ox = S.hx, oy = S.hy;
    if(!mlBlocked(nx, S.hy)) S.hx = nx; if(!mlBlocked(S.hx, ny)) S.hy = ny;
    mv = Math.abs(S.hx - ox) + Math.abs(S.hy - oy) > .05; if(!mv && S.tg) S.stuck += dt; else S.stuck = 0;
    if(vx > .15) S.face = 1; else if(vx < -.15) S.face = -1; if(mv) S.hint = 0;
  }
  S.walk = mv;
  var cm = mlW() - 360, cg = Math.max(0, Math.min(cm, S.hx - 180 + S.face * 24)); S.cam += (cg - S.cam) * Math.min(1, dt * 6);
  S.near = mlNearest(S); var a = mlActs(S), key = S.sc + '|' + a.map(function(x){ return x.t; }).join('|') + (S.hint ? 'h' : '');
  if(key !== S.aKey){ S.aKey = key; box.innerHTML = ''; a.forEach(function(x, i){ var b = document.createElement('button'); b.className = 'bt' + (i ? '' : ' p'); b.textContent = x.t; b.onclick = function(){ au(); sClick(); x.f(); }; box.appendChild(b); });
    $('mlhint').style.display = (S.hint && !a.length) ? 'block' : 'none'; }
  S.acts = a; mlSync(false);
}
/* --- отрисовка --- */
function mlGarm(x, y, o, s){
  s = s || 1; var st = o.s != null ? o.s : 0;
  R('#2a1a10', x - 1, y, 2, 6 * s); R(o.c, x - 13 * s, y + 6 * s, 26 * s, 32 * s); R(o.c, x - 20 * s, y + 8 * s, 9 * s, 16 * s); R(o.c, x + 11 * s, y + 8 * s, 9 * s, 16 * s); R(o.l, x - 13 * s, y + 6 * s, 26 * s, 4 * s); R(o.d, x - 13 * s, y + 34 * s, 26 * s, 4 * s);
  if(st === 0){ R(o.d, x - 7 * s, y + 22 * s, 14 * s, 7 * s); R(o.d, x - 6 * s, y + 6 * s, 12 * s, 4 * s); }
  else if(st === 1){ R(o.l, x - s, y + 10 * s, 2 * s, 28 * s); R(o.d, x - 12 * s, y + 6 * s, 8 * s, 5 * s); R(o.d, x + 4 * s, y + 6 * s, 8 * s, 5 * s); }
  else if(st === 2){ R(o.l, x - 12 * s, y + 18 * s, 24 * s, 2 * s); R(o.l, x - 12 * s, y + 24 * s, 24 * s, 2 * s); }
  else if(st === 3){ R(o.d, x - 13 * s, y + 20 * s, 26 * s, 3 * s); R(o.l, x - s, y + 10 * s, 2 * s, 10 * s); }
  else if(st === 4){ R('#efe6d6', x - 5 * s, y + 6 * s, 10 * s, 14 * s); R(o.d, x - s, y + 20 * s, 2 * s, 16 * s); }
  else { R('#f2f0ea', x - 5 * s, y + 6 * s, 10 * s, 18 * s); R('#b01c34', x - 4 * s, y + 9 * s, 8 * s, 4 * s); }
}
function mlMannequin(x, base, o){
  R('#3a3a42', x - 1, base - 118, 3, 118); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, base, 16, 4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#d8cdbc'; ctx.beginPath(); ctx.arc(x, base - 112, 7, 0, 7); ctx.fill(); mlGarm(x, base - 106, o, 1);
  R('#2a2a34', x - 9, base - 66, 8, 66 - 0, 1); R('#2a2a34', x + 1, base - 66, 8, 66);
}
function mlFront(S, b, cx, t, nf){
  var i, near = S.near && S.near.k === 'door' && S.near.b === b;
  R(b.wall, cx - 112, 94, 224, 258); R('rgba(0,0,0,.08)', cx - 112, 94, 224, 6);
  R('#14101a', cx - 104, 100, 208, 46); R(b.bg, cx - 100, 104, 200, 38); smt(b.n, cx, 123, b.n.length > 5 ? 19 : 24, b.fg); GL(cx, 123, 100, .16 + .06 * nf, b.glow);
  [cx - 104, cx + 40].forEach(function(wx0){
    R('#14101a', wx0, 156, 64, 186); var g = ctx.createLinearGradient(0, 158, 0, 340); g.addColorStop(0, mixCol(b.wall, '#ffffff', .55)); g.addColorStop(1, mixCol(b.wall, '#8a8a9a', .25)); ctx.fillStyle = g; ctx.fillRect(wx0 + 3, 159, 58, 180); R('rgba(255,255,255,.22)', wx0 + 8, 162, 6, 170);
  });
  R('#14101a', cx - 36, 196, 72, 156); var sk = mixCol('#bfe4f4', '#1a2448', nf); R(sk, cx - 32, 200, 64, 152); R('rgba(255,255,255,.28)', cx - 32, 200, 64, 14);
  ctx.strokeStyle = '#14101a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, 200); ctx.lineTo(cx, 352); ctx.stroke(); R('#e0b060', cx - 6, 270, 3, 20); R('#e0b060', cx + 3, 270, 3, 20);
  R(b.bg, cx - 112, 346, 224, 6); R('#4a3a2a', cx - 40, 352, 80, 6);
  if(near){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(cx - 38, 194, 76, 160, 8); ctx.stroke(); ctx.restore(); }
}
function mlSpeech(S, cam, sx, sy){ if(S.sayT > 0 && S.say && !S.pay){ var sc2 = .5 + (S.hy - MLY0) / (MLY1 - MLY0) * .16; speechBubble(sx, sy - 152 * sc2, S.say, Math.min(1, S.sayT * 2)); } }
function mlVitrine(b, x, base, o, t, nf){
  var top = base - 150, g;
  FS(x, base + 2, 78, 12);
  g = ctx.createLinearGradient(0, top + 8, 0, base - 14); g.addColorStop(0, mixCol(b.wall, '#ffffff', .6)); g.addColorStop(1, mixCol(b.wall, '#8a8a9a', .22)); ctx.fillStyle = g; ctx.fillRect(x - 28, top + 8, 56, base - 22 - top);
  mlMannequin(x, base - 14, o);
  R('#14101a', x - 31, top + 4, 3, base - 18 - top); R('#14101a', x + 28, top + 4, 3, base - 18 - top);
  R('rgba(255,255,255,.2)', x - 24, top + 12, 5, 108); R('rgba(255,255,255,.1)', x - 14, top + 12, 2, 108);
  R('#14101a', x - 33, top, 66, 8); R(b.bg, x - 31, top + 2, 62, 4); R(mixCol(b.bg, '#ffffff', .3), x - 31, top + 2, 62, 1.5); GL(x, top + 6, 54, .15 + .06 * nf, b.glow);
  R('#14101a', x - 33, base - 16, 66, 16); R(b.bg, x - 31, base - 14, 62, 11); R('rgba(255,255,255,.2)', x - 31, base - 14, 62, 1.5); smt(b.n, x, base - 8, 6, b.fg);
}
function mlCanopy(S, b, cx, t){
  var k, w0, f0, base = 414, near = S.near && S.near.k === 'door' && S.near.b === b, st = mixCol(b.bg, '#ffffff', .28);
  for(k = 0; k < 8; k++){ ctx.fillStyle = k & 1 ? st : b.bg; ctx.beginPath(); w0 = cx - 112 + k * 28; f0 = cx - 124 + k * 31; ctx.moveTo(w0, 150); ctx.lineTo(w0 + 28, 150); ctx.lineTo(f0 + 31, 188); ctx.lineTo(f0, 188); ctx.fill(); }
  R(mixCol(b.bg, '#000000', .3), cx - 124, 188, 248, 6); R('rgba(255,255,255,.25)', cx - 124, 188, 248, 1.5);
  for(k = 0; k < 9; k++) R('#fff6dc', cx - 118 + k * 29.5, 192, 5, 3);
  R('#14101a', cx - 17, 177, 34, 11); R('#2ee06a', cx - 15, 179, 30, 7); smt('OPEN', cx, 183, 6, '#06280f');
  var g = ctx.createLinearGradient(0, 195, 0, 245); g.addColorStop(0, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 112, 195, 224, 50);
  [cx - 120, cx + 120].forEach(function(px){ FS(px, base + 2, 22, 7); R('#14101a', px - 4, 192, 8, base - 192); R(mixCol(b.bg, '#ffffff', .4), px - 4, 192, 2, base - 192); R('#3a3a46', px - 8, base - 5, 16, 5); });
}
function mlPalm(x, y, t){
  FS(x, y + 2, 40, 9); R('#a8683a', x - 13, y - 22, 26, 22, 3); R('#c8884a', x - 13, y - 22, 26, 4); R('#6a4022', x - 3, y - 70, 6, 50);
  ctx.fillStyle = '#2f7a3a'; for(var k = 0; k < 7; k++){ var a = -2.6 + k * .55 + Math.sin(t * 1.4 + k) * .04; ctx.save(); ctx.translate(x, y - 72); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(18, 0, 24, 5, 0, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#4f9a50'; for(k = 0; k < 4; k++){ ctx.save(); ctx.translate(x, y - 72); ctx.rotate(-2.3 + k * .75); ctx.beginPath(); ctx.ellipse(14, 0, 16, 3.4, 0, 0, 7); ctx.fill(); ctx.restore(); }
}
function mlFountain(x, y, t){
  var k, dx = [-36, -22, -10, 10, 22, 36];
  FS(x, y + 16, 124, 18); ctx.fillStyle = '#8a82a0'; ctx.beginPath(); ctx.ellipse(x, y + 8, 56, 16, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#d8d0e8'; ctx.beginPath(); ctx.ellipse(x, y, 56, 16, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#7ac8e8'; ctx.beginPath(); ctx.ellipse(x, y + 1, 49, 12, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.2; for(k = 0; k < 3; k++){ var ph = (t * .6 + k / 3) % 1; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.ellipse(x, y + 1, 12 + ph * 36, 3 + ph * 9, 0, 0, 7); ctx.stroke(); } ctx.globalAlpha = 1;
  R('#c8c0d8', x - 8, y - 34, 16, 34); R('#e8e0f4', x - 8, y - 34, 3, 34); ctx.fillStyle = '#d8d0e8'; ctx.beginPath(); ctx.ellipse(x, y - 34, 24, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#8ad4f0'; ctx.beginPath(); ctx.ellipse(x, y - 34, 19, 5.5, 0, 0, 7); ctx.fill();
  R('#c8c0d8', x - 2, y - 56, 4, 22); ctx.fillStyle = '#e8c860'; ctx.beginPath(); ctx.arc(x, y - 58, 4, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(200,238,255,.75)'; ctx.lineWidth = 1.7; dx.forEach(function(d, i){ ctx.globalAlpha = .55 + .3 * Math.sin(t * 5 + i); ctx.beginPath(); ctx.moveTo(x, y - 58); ctx.quadraticCurveTo(x + d * .55, y - 84 + Math.abs(d) * .2, x + d, y - 2); ctx.stroke(); }); ctx.globalAlpha = 1;
  for(k = 0; k < 14; k++){ R('#e8c050', x - 44 + (k * 37 % 88), y - 3 + (k * 11 % 9), 2, 1.5); }
  GL(x, y - 30, 80, .10, '170,220,255');
}
function mlKiosk(x, y, t){
  var k;
  FS(x, y + 4, 100, 12); smCatDraw({x: x, y: y - 8, f: -1, k: SM_CASH, ph: 0, m: false}, t);
  R('#2a1a10', x - 42, y - 96, 4, 66); R('#2a1a10', x + 38, y - 96, 4, 66);
  for(k = 0; k < 9; k++){ R(k & 1 ? '#f4eadc' : '#c8281e', x - 45 + k * 10, y - 98, 10, 14); ctx.fillStyle = k & 1 ? '#f4eadc' : '#c8281e'; ctx.beginPath(); ctx.arc(x - 40 + k * 10, y - 84, 5, 0, 3.2); ctx.fill(); }
  R('#14101a', x - 30, y - 120, 60, 20); R('#3a2414', x - 28, y - 118, 56, 16); smt('МУР·КОФЕ', x, y - 110, 8, '#ffd890'); GL(x, y - 108, 60, .14, '255,200,120');
  R('#5a3a22', x - 44, y - 30, 88, 30); R('#7a5030', x - 44, y - 30, 88, 4); R('#e8d8b8', x - 40, y - 24, 80, 9); smt('КОФЕ  ЧАЙ  ПИРОЖНЫЕ', x, y - 19, 6, '#5a3a22');
  R('#3a3a46', x - 36, y - 46, 24, 17); R('#e83a3a', x - 33, y - 43, 5, 3); R('#f4f4f4', x + 2, y - 38, 7, 8); R('#f4f4f4', x + 13, y - 38, 7, 8); R('#2a2a2a', x + 26, y - 62, 16, 24); smt('МЕНЮ', x + 34, y - 55, 5, '#f0e8d0');
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for(k = 0; k < 3; k++){ var ph = (t * .8 + k / 3) % 1; ctx.globalAlpha = .5 * (1 - ph); ctx.beginPath(); ctx.arc(x + 5 + Math.sin(ph * 6 + k) * 3, y - 42 - ph * 18, 2 + ph * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
}
function mlDirectory(x, y){
  FS(x, y + 2, 40, 8); R('#3a3a46', x - 3, y - 36, 6, 36); R('#5a5a66', x - 14, y - 4, 28, 4);
  R('#14101a', x - 28, y - 118, 56, 82); var g = ctx.createLinearGradient(0, y - 114, 0, y - 40); g.addColorStop(0, '#2a5aa8'); g.addColorStop(1, '#14305a'); ctx.fillStyle = g; ctx.fillRect(x - 25, y - 115, 50, 76);
  smt('КАРТА ТЦ', x, y - 106, 7, '#bfe4ff'); R('rgba(255,255,255,.35)', x - 20, y - 98, 40, 1);
  BRANDS.forEach(function(b, i){ R(b.bg, x - 21 + i * 8.6, y - 90, 7, 7); R('rgba(255,255,255,.6)', x - 21 + i * 8.6, y - 90, 7, 1); });
  SHOPS2.forEach(function(b, i){ R(b.bg, x - 21 + i * 8.6, y - 78, 7, 7); R('rgba(255,255,255,.6)', x - 21 + i * 8.6, y - 78, 7, 1); }); smt('1 эт. · 2 эт.', x, y - 68, 5, '#bfe4ff'); ctx.fillStyle = '#ff4040'; ctx.beginPath(); ctx.arc(x - 12, y - 56, 3, 0, 7); ctx.fill(); smt('вы здесь', x + 8, y - 56, 5, '#ffd0d0'); R('rgba(255,255,255,.12)', x - 22, y - 114, 6, 74);
}
function mlVend(x, y, bg, t){
  FS(x, y + 2, 44, 8); R('#14101a', x - 17, y - 84, 34, 84); R(bg, x - 15, y - 82, 30, 80); R('#bfe4f4', x - 12, y - 78, 20, 48);
  for(var r = 0; r < 4; r++) for(var c = 0; c < 3; c++) R(['#e83a3a', '#f4d03a', '#34c27a', '#3a6ae8'][(r + c) % 4], x - 11 + c * 6.2, y - 76 + r * 11.5, 4.5, 8);
  R('rgba(255,255,255,.3)', x - 12, y - 78, 4, 48); R('#14101a', x + 10, y - 70, 4, 18); R('#2a2a30', x - 11, y - 22, 22, 10); R('#14101a', x - 8, y - 20, 16, 5); GL(x, y - 54, 36, .12 + .04 * Math.sin(t * 3), '200,230,255');
}
function mlATM(x, y){
  FS(x, y + 2, 50, 9); R('#14101a', x - 21, y - 96, 42, 96); R('#2a56d8', x - 19, y - 94, 38, 92); R('#1a3a9a', x - 19, y - 94, 38, 12); smt('МУРБАНК', x, y - 88, 7, '#fff');
  R('#0a1430', x - 14, y - 76, 28, 22); R('#7ad8a0', x - 12, y - 74, 24, 3); smt('◈', x, y - 62, 10, '#7ad8a0'); R('#c8c8d2', x - 14, y - 46, 28, 14); for(var k = 0; k < 6; k++) R('#7a86a8', x - 12 + (k % 3) * 8, y - 44 + ((k / 3) | 0) * 6, 6, 4); R('#14101a', x - 12, y - 22, 24, 5); R('rgba(255,255,255,.2)', x - 19, y - 94, 4, 92);
}
function mlHallDecor(D, t, nf, X0, XW){
  function vis(x, w){ return x + w >= X0 && x - w <= X0 + XW; }
  if(vis(695, 70)) D.push({y: 500, f: function(){ if(ML && ML.fl === 2) mlStatue(695, 500, t); else mlFountain(695, 500, t); }});
  if(vis(945, 60)) D.push({y: 494, f: function(){ var f2c = ML && ML.fl === 2; if(f2c) mlPopCart(945, 494, t); else mlKiosk(945, 494, t); if(ML && ML.near && ML.near.k === (f2c ? 'pop' : 'coffee') && !ML.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(896, 372, 98, 128, 8); ctx.stroke(); ctx.restore(); } }});
  if(vis(220, 30)) D.push({y: 470, f: function(){ mlDirectory(220, 470); }});
  if(vis(1475, 30) && !(ML && ML.fl === 2)) D.push({y: 436, f: function(){ mlATM(1475, 436); }});
  if(vis(1120, 70) && !(ML && ML.fl === 2)) D.push({y: 506, f: function(){ mlCatTree(1120, 506, t); }});
  if(vis(995, 40)) D.push({y: 470, f: function(){ mlBalloons(995, 470, t); }});
  if(vis(170, 40)) D.push({y: 470, f: function(){ mlBalloons(170, 470, t); }});
  if(vis(1520, 25) && !(ML && ML.fl === 2)) D.push({y: 436, f: function(){ mlVend(1520, 436, '#d03a30', t); }});
  [110, 445, 1195, ESCX - 120, (ESCX + ESCD) / 2, ESCD + 120].forEach(function(px){ if(vis(px, 40)) D.push({y: 526, f: function(){ mlPalm(px, 526, t); }}); });
}
function mlRenderHall(S){
  var cam = Math.round(S.cam), t = game.time, nf = nightF(game.clock / 60), i, j, D = [], X0 = cam - 10, XW = 380, g, f2 = S.fl === 2, BL = mlList(S);
  ctx.fillStyle = '#15111b'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(-cam, 0);
  g = ctx.createLinearGradient(0, -20, 0, 92); g.addColorStop(0, f2 ? '#1a2038' : '#221c2c'); g.addColorStop(1, f2 ? '#323c5c' : '#3a3246'); ctx.fillStyle = g; ctx.fillRect(X0, -20, XW, 112);
  for(i = Math.floor((X0 - 65) / 130) * 130 + 65; i < X0 + XW + 130; i += 130){ R('#14101a', i - 34, 40, 68, 8); R('#fff6dc', i - 32, 42, 64, 4); GL(i, 50, 90, .22, '255,240,190'); }
  for(i = Math.floor((X0 - 65) / 130) * 130 + 65; i < X0 + XW + 130; i += 130){ var gx = i - 65; ctx.strokeStyle = 'rgba(40,30,50,.7)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(gx, 14); ctx.quadraticCurveTo(gx + 65, 34, gx + 130, 14); ctx.stroke(); for(var q = 1; q < 10; q++){ var u = q / 10, px = gx + 130 * u, py = 14 + 40 * u * (1 - u); ctx.fillStyle = ['#d4202a', '#f4d03a', '#34c27a', '#3a6ae8', '#f07a18'][(q + ((i / 130) | 0)) % 5]; ctx.beginPath(); ctx.moveTo(px - 5, py); ctx.lineTo(px + 5, py); ctx.lineTo(px, py + 11); ctx.fill(); } }
  mlFlags(X0, XW, t);
  g = ctx.createLinearGradient(0, 90, 0, 352); g.addColorStop(0, f2 ? '#e9e4f1' : '#ece5d8'); g.addColorStop(1, f2 ? '#cfc8de' : '#d4cab8'); ctx.fillStyle = g; ctx.fillRect(X0, 90, XW, 262);
  for(i = Math.floor(X0 / 50) * 50; i < X0 + XW; i += 50) R('rgba(120,100,70,.06)', i, 94, 2, 250);
  R('#7a6a56', X0, 342, XW, 10);
  BL.forEach(function(b){ var cx = mlHallX(b); if(cx + 120 < X0 || cx - 120 > X0 + XW) return; mlFront(S, b, cx, t, nf); if(f2) mlWin2(b, cx, t); });
  if(!f2){ mlEscalator(ESCX, t, S, 1); mlEscalator(ESCD, t, S, -1); }
  for(j = 0, i = 352; i < 820; j++){ var rh = 13 + j * 2.6; for(var cx2 = Math.floor(X0 / 48) * 48, ci = Math.floor(X0 / 48); cx2 < X0 + XW + 48; cx2 += 48, ci++){ R(((ci + j) & 1) ? (f2 ? '#efe4d8' : '#e6e1ee') : (f2 ? '#dccfbf' : '#d3cde0'), cx2, i, 48, rh + 1); } i += rh; }
  R('rgba(255,255,255,.18)', X0, 372, XW, 3);
  if(f2){ mlWell(ESCX, t, S, 1); mlWell(ESCD, t, S, -1); }
  if(nf < .7){ for(i = Math.floor((X0 - 200) / 270); i < (X0 + XW + 200) / 270; i++){ var bx2 = 150 + i * 270 + Math.sin(t * .2 + i) * 16; ctx.fillStyle = 'rgba(255,246,200,' + (.06 * (1 - nf)) + ')'; ctx.beginPath(); ctx.moveTo(bx2, 372); ctx.lineTo(bx2 + 56, 372); ctx.lineTo(bx2 - 40, 560); ctx.lineTo(bx2 - 150, 560); ctx.closePath(); ctx.fill(); } }
  for(i = 0; i < 26; i++){ var mx = (i * 137.5 + t * (3 + i % 4)) % MLW, my = 110 + (i * 53) % 420 + Math.sin(t * .8 + i) * 7; if(mx > X0 - 4 && mx < X0 + XW + 4){ ctx.globalAlpha = .25 + .2 * Math.sin(t * 2 + i); R('#fffbe0', mx, my, 1.6, 1.6); } } ctx.globalAlpha = 1;
  for(i = Math.floor((X0 - 60) / 260) * 260 + 130; i < X0 + XW + 60; i += 260){ ctx.fillStyle = 'rgba(255,248,210,.10)'; ctx.beginPath(); ctx.ellipse(i, 450, 90, 24, 0, 0, 7); ctx.fill(); }
  BL.forEach(function(b){ var cx = mlHallX(b); if(cx + 130 < X0 || cx - 130 > X0 + XW) return; ctx.fillStyle = 'rgba(' + b.glow + ',.07)'; ctx.beginPath(); ctx.ellipse(cx, 392, 108, 22, 0, 0, 7); ctx.fill(); ctx.fillStyle = mixCol(b.bg, '#000000', .1); ctx.beginPath(); ctx.moveTo(cx - 50, 352); ctx.lineTo(cx + 50, 352); ctx.lineTo(cx + 64, 408); ctx.lineTo(cx - 64, 408); ctx.fill(); ctx.strokeStyle = mixCol(b.bg, '#ffffff', .4); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - 44, 356); ctx.lineTo(cx + 44, 356); ctx.lineTo(cx + 57, 403); ctx.lineTo(cx - 57, 403); ctx.closePath(); ctx.stroke(); R('#c8a050', cx - 52, 352, 104, 3); });
  ctx.lineWidth = 3; [[695, 500, 96, 28, '120,100,170,.25'], [695, 500, 76, 21, '120,100,170,.18'], [945, 494, 70, 18, '160,110,70,.22']].forEach(function(r){ ctx.strokeStyle = 'rgba(' + r[4] + ')'; ctx.beginPath(); ctx.ellipse(r[0], r[1], r[2], r[3], 0, 0, 7); ctx.stroke(); });
  // выход к автобусу
  if(f2) mlPanorama(nf, t); else {
  var sk = mixCol('#bfe4f4', '#1a2448', nf); R('#14101a', 36, 188, 100, 164); R(sk, 42, 194, 88, 158); R('rgba(255,255,255,.3)', 42, 194, 88, 12); ctx.strokeStyle = '#14101a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(86, 194); ctx.lineTo(86, 352); ctx.stroke(); R('#e0b060', 80, 270, 3, 22); R('#e0b060', 89, 270, 3, 22);
  R('#14101a', 44, 160, 84, 20); R('#2e9a4c', 46, 162, 80, 16); smt('К АВТОБУСУ', 86, 170, 9, '#f4fff0'); R('#4a3a2a', 40, 352, 92, 6);
  if(S.near && S.near.k === 'exit' && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(36, 156, 100, 196, 8); ctx.stroke(); ctx.restore(); }
  }
  // декор: скамейки и растения
  [[300, 540], [800, 548], [1300, 540]].forEach(function(p){ D.push({y: p[1], f: function(){ FS(p[0], p[1] + 2, 90, 10); R('#6a4a2a', p[0] - 40, p[1] - 18, 80, 6); R('#8a6238', p[0] - 40, p[1] - 28, 80, 8); R('#3a2a1a', p[0] - 36, p[1] - 12, 5, 12); R('#3a2a1a', p[0] + 31, p[1] - 12, 5, 12); }}); });
  [[24, 396], [MLW - 24, 396], [560, 560], [1060, 560]].forEach(function(p){ D.push({y: p[1], f: function(){ FS(p[0], p[1] + 2, 30, 8); OB(p[0] - 9, p[1] - 14, 18, 14, '#a8683a', 3); ctx.fillStyle = '#3c7c40'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 30, 11, 18, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#4f9250'; ctx.beginPath(); ctx.ellipse(p[0] + 5, p[1] - 26, 7, 14, .4, 0, 7); ctx.fill(); }}); });
  BL.forEach(function(b){ var cx = mlHallX(b); if(cx + 130 < X0 || cx - 130 > X0 + XW) return; D.push({y: 416, f: function(){ if(f2){ mlVitrine2(b, cx - 80, 416, t, nf, 0); mlVitrine2(b, cx + 80, 416, t, nf, 1); } else { mlVitrine(b, cx - 80, 416, mlTopObj(b.it[0]), t, nf); mlVitrine(b, cx + 80, 416, mlTopObj(b.it[2]), t, nf); } }}); D.push({y: 414, f: function(){ mlCanopy(S, b, cx, t); }}); });
  mlHallDecor(D, t, nf, X0, XW);
  S.npc.forEach(function(n){ D.push({y: n.y, f: function(){ smCatDraw(n, t); mlBagDraw(n, t); }}); });
  S.kit.forEach(function(n){ D.push({y: n.dz != null ? n.dz : n.y, f: function(){ mlKitDraw(n, t); }}); });
  S.balls.forEach(function(b){ D.push({y: b.y, f: function(){ mlBallDraw(b, t); }}); });
  D.push({y: S.ride ? 600 : S.hy, f: function(){ var rd = S.ride; if(!rd) FS(S.hx, S.hy + 2, 38, 8); else { ctx.save(); ctx.beginPath(); ctx.rect(0, f2 ? 0 : 120, MLW, f2 ? (S.sink > 0 ? 478 : 700) : 420); ctx.clip(); } drawHero(S.hx, S.hy + (S.sink || 0) - (S.sit ? 16 : 0), 1 / HK, S.face, {mode: S.sit ? 'sit' : 'stand', walk: S.walk && !S.sit, cup: S.cup}); if(rd) ctx.restore(); }});
  D.sort(function(a, b){ return a.y - b.y; }); D.forEach(function(d){ d.f(); });
  if(f2) mlRail2(X0, XW, t);
  if(S.tg){ ctx.save(); ctx.strokeStyle = 'rgba(255,230,160,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(S.tg.x, S.tg.y, 9 + Math.sin(t * 8) * 1.5, 4, 0, 0, 7); ctx.stroke(); ctx.restore(); }
  mlHearts(S);
  ctx.restore();
  S.npc.forEach(function(n){ if(n.st > 0 && Math.abs(n.x - S.hx) < 230) speechBubble(n.x - cam, n.y - 64, n.say, Math.min(1, n.st * 2)); });
  mlKitSay(S, cam);
  if(S.brew && S.sc === 'hall') speechBubble(945 - cam, 392, S.brew.say, 1);
  mlSpeech(S, cam, S.hx - cam, S.hy);
}
function mlItemDraw(x, y, it, nh){
  var c = it.c, d = it.d, l = it.l, t = it.t;
  if(it.slot === 'top'){ mlGarm(x, y, mlTopObj(it), 1); return; }
  if(!nh) R('#2a1a10', x - 1, y, 2, 8);
  if(t === 'cap'){ R(c, x - 12, y + 12, 24, 9); R(d, x + 4, y + 19, 16, 3); R(l, x - 2, y + 14, 4, 3); }
  else if(t === 'beanie'){ R(c, x - 11, y + 10, 22, 14); R(d, x - 12, y + 20, 24, 5); R(l, x - 3, y + 6, 6, 5); }
  else if(t === 'tophat'){ R(c, x - 8, y + 4, 16, 22); R(c, x - 13, y + 24, 26, 4); R(l, x - 8, y + 17, 16, 3); }
  else if(t === 'scarf'){ R(c, x - 12, y + 12, 24, 7); R(c, x + 4, y + 18, 7, 16); R(l, x - 12, y + 14, 24, 2); R(l, x + 4, y + 26, 7, 2); }
  else if(t === 'bow'){ R(c, x - 13, y + 14, 11, 11); R(c, x + 2, y + 14, 11, 11); R(l, x - 3, y + 17, 6, 5); }
  else { R(c, x - 14, y + 16, 12, 9); R(c, x + 2, y + 16, 12, 9); R(c, x - 2, y + 18, 4, 2); R(l, x - 12, y + 18, 4, 2); R(l, x + 4, y + 18, 4, 2); }
}
var MLRB = [426, 442, 426, 442, 426, 442];
function mlRackDraw(S, b, k, t){
  var sec = b.sec[k], cx = MLRX[k], base = MLRB[k], y0 = base - 140, hl = mixCol(b.bg, '#ffffff', .35), tp = sec.it[0].slot === 'top';
  FS(cx, base + 2, 150, 14); ctx.fillStyle = 'rgba(255,244,210,.10)'; ctx.beginPath(); ctx.ellipse(cx, base - 2, 74, 12, 0, 0, 7); ctx.fill();
  [cx - 62, cx + 59].forEach(function(px){ R('#7a7a86', px, y0 - 20, 4, base - y0 + 20); R('#e8e8f0', px, y0 - 20, 1.5, base - y0 + 20); R('#5a5a66', px - 8, base - 5, 20, 5); R('#c8c8d2', px - 8, base - 5, 20, 1.5); });
  R('#14101a', cx - 58, y0 - 40, 116, 22); R(b.bg, cx - 55, y0 - 37, 110, 16); R(hl, cx - 55, y0 - 37, 110, 3); smt(sec.t, cx, y0 - 29, 7, b.fg); GL(cx, y0 - 28, 70, .16, b.glow);
  R('#9a9aa8', cx - 64, y0, 128, 4); R('#f4f4fa', cx - 64, y0, 128, 1.5); R('#6a6a76', cx - 64, y0 + 3, 128, 1);
  if(!tp){ R('#b07a40', cx - 64, y0 + 58, 128, 3); R('#d8a868', cx - 64, y0 + 58, 128, 1); }
  sec.it.forEach(function(it, q){
    var hx = cx - 40 + q * 40, ty = tp ? y0 + 46 : y0 + 62;
    if(S.held.indexOf(it.id) < 0) mlItemDraw(hx, tp ? y0 + 5 : y0 + 26, it, !tp);
    R('#f6ecd0', hx - 12, ty, 24, 11); R('#c8a050', hx - 12, ty, 24, 2); smt(it.p + '', hx, ty + 7, 8, '#3a2a1a');
    if(!tp) mlItemDraw(hx, y0 + 84, it, true);
    else for(var z = 0; z < 3; z++){ R(it.c, hx - 18, y0 + 108 - 8 * (z + 1), 36, 8); R(it.l, hx - 18, y0 + 108 - 8 * (z + 1), 36, 2); R('rgba(0,0,0,.14)', hx - 18, y0 + 108 - 8 * z - 1, 36, 1); }
  });
  R('#b07a40', cx - 64, y0 + 108, 128, 3); R('#7a4a22', cx - 64, y0 + 111, 128, 6); R('rgba(0,0,0,.22)', cx - 64, y0 + 117, 128, 4);
  R('#4a2e16', cx - 64, base - 18, 128, 14); R(b.bg, cx - 64, base - 11, 128, 3); R('rgba(255,255,255,.18)', cx - 64, base - 18, 128, 2);
  if(S.near && S.near.k === 'rack' && S.near.i === k && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(cx - 70, y0 - 44, 140, base - y0 + 50, 8); ctx.stroke(); ctx.restore(); }
}
function mlCabinDraw(S, b, t){
  var base = 458, top = base - 152, i, cx, near = S.near && S.near.k === 'fit' && !S.pan;
  for(i = 0; i < 2; i++){
    cx = 732 + i * 58;
    FS(cx, base + 2, 70, 12); R('#2a2230', cx - 25, top + 4, 50, 148);
    var g = ctx.createLinearGradient(cx - 17, 0, cx + 17, 0); g.addColorStop(0, '#cfe4ee'); g.addColorStop(.5, '#f4fbff'); g.addColorStop(1, '#a8c4d4'); ctx.fillStyle = g; ctx.fillRect(cx - 17, top + 16, 34, 84);
    R('#c8a050', cx - 19, top + 14, 38, 2); R('#c8a050', cx - 19, top + 100, 38, 2); R('#c8a050', cx - 19, top + 14, 2, 88); R('#c8a050', cx + 17, top + 14, 2, 88); R('rgba(255,255,255,.55)', cx - 12, top + 20, 4, 70);
    R('#c8a050', cx - 9, base - 22, 18, 3); R('#8a5a2e', cx - 7, base - 19, 3, 13); R('#8a5a2e', cx + 4, base - 19, 3, 13);
    R('#4a2e16', cx - 29, top, 5, 152); R('#4a2e16', cx + 24, top, 5, 152); R('#7a4a22', cx - 29, top, 1.5, 152); R('#7a4a22', cx + 24, top, 1.5, 152);
    R('#14101a', cx - 31, top - 16, 62, 17); R(b.bg, cx - 29, top - 14, 58, 12); R(mixCol(b.bg, '#ffffff', .35), cx - 29, top - 14, 58, 3); smt('ПРИМЕРОЧНАЯ', cx, top - 7, 6, b.fg); GL(cx, top - 8, 46, .18, '255,236,180');
    R('#c8a050', cx - 27, top + 3, 54, 3); for(var r = 0; r < 6; r++) R('#e8c878', cx - 25 + r * 10, top + 2, 3, 5);
    var cw = i ? 12 : 17; R(b.bg, i ? cx + 24 - cw : cx - 24, top + 6, cw, 146); for(var f = 0; f < 4; f++) R('rgba(0,0,0,.16)', (i ? cx + 24 - cw : cx - 24) + 2 + f * (cw / 4), top + 6, 2, 146); R('rgba(255,255,255,.18)', i ? cx + 24 - cw : cx - 24, top + 6, 2, 146);
    R('#4a2e16', cx - 29, base - 6, 58, 6); R('rgba(255,255,255,.14)', cx - 29, base - 6, 58, 1.5);
  }
  if(near){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(699, top - 20, 122, base - top + 26, 8); ctx.stroke(); ctx.restore(); }
}
function mlRenderShop(S){
  var b = S.br, cam = Math.round(S.cam), t = game.time, i, j, k, D = [], X0 = cam - 10, XW = 380, g;
  ctx.fillStyle = '#15111b'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(-cam, 0);
  g = ctx.createLinearGradient(0, 0, 0, 352); g.addColorStop(0, mixCol(b.wall, '#ffffff', .25)); g.addColorStop(1, b.wall); ctx.fillStyle = g; ctx.fillRect(X0, 0, XW, 352);
  R('#2a2230', X0, 0, XW, 52); for(i = Math.floor((X0 - 60) / 120) * 120 + 60; i < X0 + XW + 120; i += 120){ R('#14101a', i - 30, 40, 60, 8); R('#fff6dc', i - 28, 42, 56, 4); GL(i, 50, 80, .2, '255,240,210'); }
  R(b.bg, X0, 52, XW, 6); smt(b.n, 430, 98, 40, 'rgba(0,0,0,.10)'); R('#7a6a56', X0, 342, XW, 10);
  for(i = Math.floor(X0 / 40) * 40; i < X0 + XW; i += 40) R('rgba(0,0,0,.04)', i, 60, 2, 280);
  for(j = 0, i = 352; i < 820; j++){ var rh = 13 + j * 2.6; for(var cx2 = Math.floor(X0 / 48) * 48, ci = Math.floor(X0 / 48); cx2 < X0 + XW + 48; cx2 += 48, ci++){ R(((ci + j) & 1) ? b.floor : mixCol(b.floor, '#000000', .1), cx2, i, 48, rh + 1); } i += rh; }
  ctx.globalAlpha = .55; R(b.bg, 130, 486, DX + 520, 36); ctx.globalAlpha = .8; R('#c8a050', 130, 486, DX + 520, 2); R('#c8a050', 130, 520, DX + 520, 2); ctx.globalAlpha = 1;
  var sk = mixCol('#bfe4f4', '#1a2448', nightF(game.clock / 60) * .6); R('#14101a', 24, 176, 92, 176); R(sk, 30, 182, 80, 170); R('rgba(255,255,255,.3)', 30, 182, 80, 12); ctx.strokeStyle = '#14101a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(70, 182); ctx.lineTo(70, 352); ctx.stroke();
  R('#14101a', 32, 152, 76, 18); R('#2e9a4c', 34, 154, 72, 14); smt('ВЫХОД В ТЦ', 70, 161, 8, '#f4fff0'); R(b.bg, 20, 352, 100, 6);
  if(S.near && S.near.k === 'out' && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(22, 150, 96, 204, 8); ctx.stroke(); ctx.restore(); }
  for(k = 0; k < MLRX.length; k++){
    var wx2 = MLRX[k];
    R(mixCol(b.wall, '#000000', .10), wx2 - 72, 100, 144, 242); R(mixCol(b.wall, '#ffffff', .22), wx2 - 68, 104, 136, 234); R('rgba(0,0,0,.10)', wx2 - 68, 104, 136, 5); smt(b.n, wx2, 128, 16, 'rgba(0,0,0,.11)'); R(b.bg, wx2 - 68, 160, 136, 3);
    ctx.fillStyle = 'rgba(255,246,214,.09)'; ctx.beginPath(); ctx.moveTo(wx2 - 10, 54); ctx.lineTo(wx2 + 10, 54); ctx.lineTo(wx2 + 70, 340); ctx.lineTo(wx2 - 70, 340); ctx.fill();
    R('#14101a', wx2 - 14, 52, 28, 6); R('#fff6dc', wx2 - 12, 54, 24, 3); GL(wx2, 58, 60, .2, '255,240,210');
    (function(kk){ D.push({y: MLRB[kk], f: function(){ mlRackDraw(S, b, kk, t); }}); })(k);
  }
  ctx.save(); ctx.translate(DX, 0); R(mixCol(b.wall, '#000000', .10), 698, 104, 124, 248); R(mixCol(b.wall, '#ffffff', .22), 702, 108, 116, 240); R('rgba(0,0,0,.10)', 702, 108, 116, 5); ctx.fillStyle = 'rgba(255,246,214,.08)'; ctx.beginPath(); ctx.moveTo(750, 54); ctx.lineTo(770, 54); ctx.lineTo(820, 340); ctx.lineTo(700, 340); ctx.fill(); R('#14101a', 746, 52, 28, 6); R('#fff6dc', 748, 54, 24, 3); GL(760, 58, 60, .2, '255,240,210'); ctx.restore();
  D.push({y: 458, f: function(){ ctx.save(); ctx.translate(DX, 0); mlCabinDraw(S, b, t); ctx.restore(); }});
  D.push({y: 444, f: function(){ mlMannequin(150, 444, mlTopObj(b.it[0])); mlMannequin(192, 444, mlTopObj(b.it[2])); }});
  D.push({y: 500, f: function(){ FS(1150, 502, 40, 8); OB(1134, 486, 32, 14, b.bg, 5); R(mixCol(b.bg, '#ffffff', .35), 1136, 486, 28, 3); }});
  D.push({y: 480, f: function(){ ctx.save(); ctx.translate(DX, 0);
    var P = S.pay, nsc = P ? Math.min(P.list.length, Math.floor(P.t / .6)) : 0;
    FS(620, 480, 150, 10); R('#14101a', 552, 432, 136, 48); R(b.bg, 554, 454, 132, 24); R(mixCol(b.bg, '#ffffff', .25), 554, 454, 132, 3); R('#d8cdb0', 554, 434, 132, 16);
    R('#2a2a30', 560, 436, 40, 11); R('#2a2a30', 640, 424, 28, 22); R('#7ad8a0', 643, 427, 22, 11); smt(P ? Math.round(P.tot * nsc / Math.max(1, P.list.length)) + '' : '0', 654, 433, 9, '#0a2a1a');
    R(P && Math.sin(t * 22) > 0 ? '#ff4040' : '#802020', 610, 438, 8, 3);
    if(P){ P.list.forEach(function(id, qq){ var tt = P.t - qq * .6; if(tt < 0 || tt > 1.2) return; var it = CLI[id], u = Math.min(1, tt / .9), px = (S.hx - DX) + 8 + (590 - (S.hx - DX) - 8) * u, py = S.hy - 36 + (428 - S.hy + 36) * u - Math.sin(u * 3.1) * 16; R(it.c, px, py, 20, 14); R(it.l, px, py, 20, 3); }); }
    if(S.near && S.near.k === 'cash' && !S.pan){ ctx.save(); ctx.globalAlpha = .5 + .4 * Math.sin(t * 6); ctx.strokeStyle = '#ffd870'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); rr(544, 414, 152, 100, 8); ctx.stroke(); ctx.restore(); } ctx.restore(); }});
  D.push({y: 436, f: function(){ smCatDraw({x: 620 + DX, y: 438, f: -1, k: SM_CASH, ph: 0, m: false}, t); }});
  (S.kitS || []).forEach(function(n){ D.push({y: n.y, f: function(){ mlKitDraw(n, t); }}); });
  D.push({y: S.hy, f: function(){ FS(S.hx, S.hy + 2, 38, 8); drawHero(S.hx, S.hy - (S.sit ? 16 : 0), 1 / HK, S.face, {mode: S.sit ? 'sit' : 'stand', walk: S.walk && !S.sit, cup: S.cup}); }});
  D.sort(function(a, c){ return a.y - c.y; }); D.forEach(function(d){ d.f(); });
  if(S.tg){ ctx.save(); ctx.strokeStyle = 'rgba(255,230,160,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(S.tg.x, S.tg.y, 9 + Math.sin(t * 8) * 1.5, 4, 0, 0, 7); ctx.stroke(); ctx.restore(); }
  mlHearts(S);
  ctx.restore();
  mlKitSay(S, cam);
  if(S.pay) speechBubble(620 + DX - cam, 372, S.pay.t >= S.pay.dur - .1 ? 'Готово! Прикладывайте карту.' : 'Пик… ' + Math.min(S.pay.list.length, Math.floor(S.pay.t / .6)) + ' из ' + S.pay.list.length, 1);
  mlSpeech(S, cam, S.hx - cam, S.hy);
}
function mlRenderFit(S){
  var b = S.br, t = game.time, i, g, tf = S.turn;
  mlSetPrev(S);
  g = ctx.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, mixCol(b.wall, '#ffffff', .3)); g.addColorStop(1, b.wall); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 300);
  for(i = 0; i < W; i += 30) R('rgba(0,0,0,.04)', i, 0, 15, 300);
  R('#2a1a10', 0, 296, W, 6); g = ctx.createLinearGradient(0, 302, 0, H); g.addColorStop(0, mixCol(b.floor, '#8a6a48', .5)); g.addColorStop(1, mixCol(b.floor, '#4a3220', .6)); ctx.fillStyle = g; ctx.fillRect(0, 302, W, H - 302);
  for(i = 0; i < 12; i++) R('rgba(0,0,0,.10)', 0, 306 + i * 30, W, 2);
  R('#2a1a10', 0, 6, W, 7);
  for(i = 0; i < 4; i++){ R(i & 1 ? b.bg : mixCol(b.bg, '#8a8a8a', .35), i * 9, 13, 9, 290 - i * 6); R(i & 1 ? b.bg : mixCol(b.bg, '#8a8a8a', .35), W - 36 + i * 9, 13, 9, 290 - (3 - i) * 6); }
  R('#2a1a10', 52, 62, 4, 6); R('#8a8a92', 50, 60, 8, 3);
  if(S.tr.top){ var oo = OUTFITS[game.outfit || 0]; mlGarm(54, 68, {c: oo.c, d: oo.d, l: oo.l, s: oo.b != null ? oo.b : (game.outfit || 0)}, .8); smt('моё', 54, 118, 8, 'rgba(40,24,10,.7)'); }
  R('#3a2a14', 194, 28, 152, 280); R('#d8b060', 198, 32, 144, 272); R('#8a6a30', 198, 32, 144, 4);
  g = ctx.createLinearGradient(204, 38, 336, 298); g.addColorStop(0, '#dcecf4'); g.addColorStop(1, '#a8c0d0'); ctx.fillStyle = g; ctx.fillRect(204, 38, 132, 260);
  ctx.save(); ctx.beginPath(); ctx.rect(204, 38, 132, 260); ctx.clip();
  R('rgba(120,90,60,.18)', 204, 270, 132, 28);
  ctx.globalAlpha = .93; FS(270, 292, 60, 10); drawHero(270, 292, 1.6, -tf, {mode: 'stand', t: t}); ctx.globalAlpha = 1;
  var sx = ((t * 40) % 260) - 60; ctx.fillStyle = 'rgba(255,255,255,.20)'; ctx.beginPath(); ctx.moveTo(204 + sx, 38); ctx.lineTo(224 + sx, 38); ctx.lineTo(184 + sx, 298); ctx.lineTo(164 + sx, 298); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.fillRect(204, 38, 132, 40);
  ctx.restore();
  FS(96, 336, 84, 14); drawHero(96, 336, 1.8, tf, {mode: 'stand'});
  PREV = null;
  var up = mlTrUnpaid(S);
  if(up > 0){ R('#f6ecd0', 22, 168, 56, 24); R('#c8a050', 22, 168, 56, 3); smt(up + ' ◈', 50, 182, 10, '#3a2a1a'); R('#8a8a92', 78, 176, 24, 1); }
  if(S.fx > 0){ for(i = 0; i < 8; i++){ var a = i * .8 + t * 3, r = 70 + 14 * Math.sin(t * 6 + i), px = 96 + Math.cos(a) * r * .9, py = 230 + Math.sin(a) * r * 1.1; ctx.save(); ctx.globalAlpha = Math.min(1, S.fx); ctx.fillStyle = '#fff2a0'; ctx.translate(px, py); ctx.rotate(a); ctx.fillRect(-1.5, -5, 3, 10); ctx.fillRect(-5, -1.5, 10, 3); ctx.restore(); } }
  if(S.sayT > 0 && S.say) speechBubble(100, 330 - 178, S.say, Math.min(1, S.sayT * 2));
  var vg = ctx.createRadialGradient(W / 2, 200, 160, W / 2, 200, 460); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.34)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
function mlRender(){
  var S = ML; if(!S) return;
  if(S.sc === 'hall') mlRenderHall(S); else if(S.sc === 'shop') mlRenderShop(S); else if(S.sc === 'cinema') mlRenderCinema(S); else if(S.sc === 'shop2') mlRenderShop2(S); else mlRenderFit(S);
  if(S.sc !== 'fit'){ var vg2 = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 430); vg2.addColorStop(0, 'rgba(0,0,0,0)'); vg2.addColorStop(1, 'rgba(0,0,0,.22)'); ctx.fillStyle = vg2; ctx.fillRect(0, 0, W, H); }
  if(S.pd && S.pd.moved && S.joy){ ctx.save(); ctx.strokeStyle = 'rgba(255,230,160,.55)'; ctx.fillStyle = 'rgba(255,230,160,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(S.pd.sx, S.pd.sy, 34, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(S.pd.sx + S.joy.x * 30, S.pd.sy + S.joy.y * 30, 14, 0, 7); ctx.fill(); ctx.restore(); }
  if(S.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + S.fade + ')'; ctx.fillRect(0, 0, W, H); }
  if(STO && STO.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + STO.fade + ')'; ctx.fillRect(0, 0, W, H); }
}
/* --- ввод и интерфейс --- */
(function(){
  var st = document.createElement('style');
  st.textContent = '#mlui{position:absolute;inset:0;display:none;pointer-events:none;z-index:15}#mlui>*{pointer-events:auto}' +
  '#mlcb{position:absolute;right:.7em;top:5.6em;font-size:1.25em;padding:.4em .7em;z-index:6}#mlcb b{color:#ffd870}' +
  '#mlacts{position:absolute;left:0;right:0;bottom:1.1em;display:flex;flex-direction:column;align-items:center;gap:.45em;pointer-events:none;z-index:4}#mlacts .bt{pointer-events:auto;min-width:15em;font-size:1.05em;padding:.6em 1em}' +
  '#mlhint{position:absolute;left:50%;bottom:1.4em;transform:translateX(-50%);padding:.5em .9em;border-radius:1em;background:rgba(20,13,8,.62);color:#e8d8b8;font-size:.78em;white-space:nowrap;pointer-events:none}' +
  '#mlp{position:absolute;left:0;right:0;bottom:0;display:none;background:linear-gradient(#251b12,#150f0b);border-top:3px solid #c87838;padding:.8em;box-sizing:border-box;color:#f0e8d0;z-index:8;overflow-y:auto;max-height:62%}#mlp .bt{width:100%;margin-top:.5em;font-size:1.05em}';
  document.head.appendChild(st);
  var d = document.createElement('div'); d.id = 'mlui'; d.innerHTML = '<button class="bt" id="mlcb"></button><div id="mlhint">Тяни по экрану — идти · тап — идти к точке · тап по котёнку — погладить</div><div id="mlacts"></div><div id="mlp"></div>';
  $('ui').appendChild(d); $('mlcb').onclick = function(){ if(!ML || ML.pay || ML.sc !== 'shop') return; au(); sClick(); if(ML.pan) mlClose(); else mlHeldView(false); };
  function ok(){ return ML && game.phase === 'store' && !ML.pan && !ML.pay && ML.sc !== 'fit' && ML.sc !== 'cinema' && !ML.ride && !ML.act; }
  function stand(S, wx, wy){
    if(S.sc === 'hall'){ for(var bi = 0; bi < MLBN.length; bi++) if(Math.abs(wx - MLBN[bi][0]) < 46 && wy > MLBN[bi][1] - 36 && wy < MLBN[bi][1] + 6) return {x: Math.max(MLBN[bi][0] - 26, Math.min(MLBN[bi][0] + 26, wx)), y: Math.min(MLY1 - 2, MLBN[bi][1] + 24)}; }
    if(wy >= MLY0 - 4) return {x: wx, y: Math.max(MLY0, Math.min(MLY1, wy))}; var i;
    if(S.sc === 'shop2') return {x: Math.max(30, Math.min(SW2 - 30, wx)), y: Math.max(MLY0, Math.min(MLY1, wy))};
    if(S.sc === 'hall'){ var bl = mlList(S); for(i = 0; i < bl.length; i++) if(Math.abs(wx - mlHallX(bl[i])) < 70) return {x: mlHallX(bl[i]), y: 410}; if(Math.abs(wx - ESCX) < 90) return {x: ESCX, y: 420}; if(wx < 170 && S.fl !== 2) return {x: 86, y: 410}; }
    else { for(i = 0; i < MLRX.length; i++) if(Math.abs(wx - MLRX[i]) < 70) return {x: MLRX[i], y: MLRB[i] + 28}; if(wx > 700 + DX) return {x: 746 + DX, y: 486}; if(wx < 130) return {x: 80, y: 460}; if(wx > 540 + DX) return {x: 620 + DX, y: 500}; }
    return {x: wx, y: MLY0};
  }
  cv.addEventListener('pointerdown', function(e){ if(!ok()) return; var r = cv.getBoundingClientRect(); ML.pd = {x: e.clientX, y: e.clientY, moved: false, sx: (e.clientX - r.left) * W / r.width, sy: (e.clientY - r.top) * H / r.height}; });
  cv.addEventListener('pointermove', function(e){ if(!ML || !ML.pd || !ok()) return; var p = ML.pd, dx = e.clientX - p.x, dy = e.clientY - p.y, r = cv.getBoundingClientRect(), k = W / r.width;
    if(!p.moved && Math.hypot(dx, dy) > 10) p.moved = true; if(p.moved){ var L = Math.hypot(dx, dy) * k, m = Math.min(1, L / 34); ML.joy = {x: dx / (Math.hypot(dx, dy) || 1) * m, y: dy / (Math.hypot(dx, dy) || 1) * m}; ML.tg = null; } });
  function up(e, cancel){ if(!ML || !ML.pd) return; var p = ML.pd; ML.pd = null; ML.joy = null;
    if(!p.moved && !cancel && ok()){ if(!mlKitTap(ML, ML.cam + p.sx, p.sy)){ ML.petK = null; ML.tg = stand(ML, ML.cam + p.sx, p.sy); ML.stuck = 0; } } }
  cv.addEventListener('pointerup', function(e){ up(e, false); }); cv.addEventListener('pointercancel', function(e){ up(e, true); });
  function kk(e, v){ if(!ML || game.phase !== 'store') return; var m = {ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd'}[e.code];
    if(m){ ML.k[m] = v; e.preventDefault(); }
    else if(v && (e.code === 'KeyE' || e.code === 'Enter') && ML.acts && ML.acts[0] && !ML.pan && !ML.pay){ ML.acts[0].f(); ML.aKey = null; }
    else if(v && e.code === 'Escape' && ML.pan === 'p') mlClose(); }
  window.addEventListener('keydown', function(e){ kk(e, true); }); window.addEventListener('keyup', function(e){ kk(e, false); });
})();

