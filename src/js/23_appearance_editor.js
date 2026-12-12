/* ===================== РЕДАКТОР ВНЕШНОСТИ КОТА ===================== */
/* Модульные каталоги: чтобы добавить окрас, форму ушей/глаз (позже — хвосты, аксессуары) достаточно дописать запись. */
var EYEC = '#3a9a50';
var COATS = [
  {id: 'white', n: 'Белый', f: '#f4f1ea', l: '#fffaf0', d: '#d6d0c2', p: 'solid'},
  {id: 'black', n: 'Чёрный', f: '#2a2a2f', l: '#3c3c45', d: '#16161b', p: 'solid'},
  {id: 'gray', n: 'Серый', f: '#8e949c', l: '#c8ccd0', d: '#5e646c', p: 'striped'},
  {id: 'lgray', n: 'Светло-серый', f: '#c4c8ce', l: '#eceef0', d: '#9aa0a8', p: 'solid'},
  {id: 'ginger', n: 'Рыжий', f: '#eba85e', l: '#f6e2bc', d: '#c8782c', p: 'striped'},
  {id: 'cream', n: 'Кремовый', f: '#f2dfb8', l: '#fbf1da', d: '#d8bc84', p: 'solid'},
  {id: 'brown', n: 'Коричневый', f: '#8a5a38', l: '#c9a27a', d: '#5e3a22', p: 'striped'},
  {id: 'dbrown', n: 'Тёмно-коричневый', f: '#4a2f20', l: '#7a5640', d: '#2c1a10', p: 'solid'},
  {id: 'beige', n: 'Бежевый', f: '#d8bc94', l: '#efe0c6', d: '#b89a70', p: 'solid'},
  {id: 'graywhite', n: 'Серо-белый', f: '#8e949c', l: '#f4f1ea', d: '#5e646c', p: 'tuxedo', tt: '#f4f1ea'},
  {id: 'gingerwhite', n: 'Рыже-белый', f: '#eba85e', l: '#f8f4ea', d: '#c8782c', p: 'tuxedo', tt: '#f8f4ea'},
  {id: 'bw', n: 'Чёрно-белый', f: '#2a2a2f', l: '#f4f1ea', d: '#16161b', p: 'tuxedo', tt: '#f4f1ea'},
  {id: 'tri', n: 'Трёхцветный', f: '#f4f1ea', l: '#fffaf0', d: '#2a2a2f', o: '#e8a050', p: 'calico'},
  {id: 'silver', n: 'Серебристый', f: '#b9bfc9', l: '#e6e9ee', d: '#868c97', p: 'striped'},
  {id: 'blue', n: 'Голубой', f: '#7d8ea3', l: '#aebccc', d: '#56667a', p: 'solid'},
  {id: 'smoke', n: 'Дымчатый', f: '#4a4d58', l: '#8a8d99', d: '#2c2e36', p: 'solid'},
  {id: 'chocolate', n: 'Шоколадный', f: '#6b4333', l: '#a2705a', d: '#452a1f', p: 'solid'},
  {id: 'lilac', n: 'Лиловый', f: '#b7a3a9', l: '#dccbd0', d: '#8c7a80', p: 'solid'},
  {id: 'peach', n: 'Персиковый', f: '#f7c79a', l: '#fde8cf', d: '#e09c62', p: 'striped'},
  {id: 'flame', n: 'Огненный', f: '#d9772b', l: '#f2c27c', d: '#a84e14', p: 'striped'},
  {id: 'siamese', n: 'Сиамский', f: '#f0e2c8', l: '#fbf3e2', d: '#6a4a3a', p: 'points'},
  {id: 'lilacpoint', n: 'Снежный поинт', f: '#f4f1ea', l: '#ffffff', d: '#9a8f9a', p: 'points'},
  {id: 'leopard', n: 'Леопардовый', f: '#e2b36a', l: '#f6e2bc', d: '#6a4020', p: 'spotted'},
  {id: 'tortie', n: 'Черепаховый', f: '#2b2a30', l: '#3c3c45', d: '#a8501c', o: '#e8a050', p: 'calico'}
];
var EYECOLS = [
  {id: 'lblue', n: 'Голубые', c: '#6cc4f0'}, {id: 'blue', n: 'Синие', c: '#2a52d0'}, {id: 'green', n: 'Зелёные', c: '#3a9a50'},
  {id: 'yellow', n: 'Жёлтые', c: '#e8d838'}, {id: 'amber', n: 'Янтарные', c: '#e0961c'}, {id: 'brown', n: 'Карие', c: '#7a4a24'},
  {id: 'gray', n: 'Серые', c: '#9aa6b2'}, {id: 'violet', n: 'Фиолетовые', c: '#8a5ad0'}, {id: 'mint', n: 'Мятные', c: '#4cc8a8'}, {id: 'hetero', n: 'Разные глаза', c: null}
];
var EARS = [
  {id: 'normal', n: 'Обычные', P: {in: 5, tx: 15, h: 36, out: 17.5, r: 3, tuft: 0, fold: 0}},
  {id: 'small', n: 'Маленькие', P: {in: 7, tx: 14, h: 33, out: 17, r: 2.8, tuft: 0, fold: 0}},
  {id: 'big', n: 'Большие', P: {in: 4, tx: 15.5, h: 44, out: 18, r: 3.4, tuft: 0, fold: 0}},
  {id: 'tall', n: 'Высокие', P: {in: 6, tx: 13, h: 48, out: 16, r: 2.6, tuft: 0, fold: 0}},
  {id: 'round', n: 'Круглые', P: {in: 4, tx: 15, h: 40, out: 17.8, r: 5.5, tuft: 0, fold: 0}},
  {id: 'wide', n: 'Широкие', P: {in: 2, tx: 17, h: 38, out: 18.2, r: 6, tuft: 0, fold: 0}},
  {id: 'droop', n: 'Чуть опущенные', P: {in: 4, tx: 20.5, h: 33, out: 18, r: 5.5, tuft: 0, fold: 0}},
  {id: 'fold', n: 'Сложенные', P: {in: 5, tx: 19.5, h: 35, out: 18.2, r: 5, tuft: 0, fold: 1}}
];
var EYESHP = [
  {id: 'normal', n: 'Обычные', P: {rx: 5, ry: 6.2, pw: 2.5, ph: 3.8, rot: 0, hs: 1, lid: 0, lash: 0}},
  {id: 'round', n: 'Большие и округлые', P: {rx: 6.6, ry: 7, pw: 3.7, ph: 4.6, rot: 0, hs: 1.2, lid: 0, lash: 0}},
  {id: 'narrow', n: 'Узкие', P: {rx: 5.4, ry: 3.6, pw: 1.3, ph: 2.8, rot: 0, hs: .8, lid: 0, lash: 0}},
  {id: 'almond', n: 'Миндалевидные', P: {rx: 6.2, ry: 4.4, pw: 1.8, ph: 3.4, rot: .36, hs: .9, lid: 0, lash: 0}},
  {id: 'squint', n: 'Слегка прищуренные', P: {rx: 5.4, ry: 5.8, pw: 2.3, ph: 3.4, rot: 0, hs: .9, lid: .42, lash: 0}},
  {id: 'expressive', n: 'Крупные выразительные', P: {rx: 6.4, ry: 7.8, pw: 3.1, ph: 5, rot: 0, hs: 1.35, lid: 0, lash: 1}},
  {id: 'slit', n: 'Кошачий зрачок', P: {rx: 5.4, ry: 6.4, pw: 1, ph: 5.3, rot: 0, hs: 1, lid: 0, lash: 0}},
  {id: 'kawaii', n: 'Огромные блестящие', P: {rx: 7.2, ry: 7.6, pw: 4.4, ph: 5.3, rot: 0, hs: 1.55, lid: 0, lash: 0}},
  {id: 'sleepy', n: 'Сонные', P: {rx: 5.6, ry: 6, pw: 2.4, ph: 3.6, rot: 0, hs: .9, lid: .58, lash: 0}}
];
var MARKS = [{id: 'none', n: 'Без отметин'}, {id: 'blaze', n: 'Белая полоска'}, {id: 'star', n: 'Звёздочка'}, {id: 'mask', n: 'Тёмная маска'}, {id: 'patch', n: 'Пятно на глазу'}, {id: 'muzzle', n: 'Белая мордочка'}, {id: 'freckles', n: 'Веснушки'}];
var LEGS = [{id: 'none', n: 'Обычные лапки'}, {id: 'socks', n: 'Белые носочки'}, {id: 'dark', n: 'Тёмные лапки'}];
var NOSES = [{id: 'pink', n: 'Розовый', c: '#d87888'}, {id: 'coral', n: 'Коралловый', c: '#f08068'}, {id: 'peach', n: 'Персиковый', c: '#e8a08a'}, {id: 'red', n: 'Красный', c: '#d83a4a'}, {id: 'brown', n: 'Коричневый', c: '#8a5a48'}, {id: 'dark', n: 'Тёмный', c: '#3a2a30'}];
var WHISKERS = [{id: 'normal', n: 'Обычные'}, {id: 'long', n: 'Длинные'}, {id: 'curly', n: 'Завитые'}, {id: 'white', n: 'Белые'}, {id: 'none', n: 'Без усов'}];
var MOUTHS = [{id: 'normal', n: 'Обычный'}, {id: 'smile', n: 'Улыбка'}, {id: 'tongue', n: 'Язычок'}, {id: 'tiny', n: 'Малюсенький'}];
var BLUSHES = [{id: 'none', n: 'Без румянца'}, {id: 'normal', n: 'Нежный'}, {id: 'strong', n: 'Яркий'}];
var TAILS = [{id: 'normal', n: 'Обычный'}, {id: 'fluffy', n: 'Пушистый'}, {id: 'long', n: 'Длинный'}, {id: 'curl', n: 'Крючком'}, {id: 'ringed', n: 'Полосатый'}, {id: 'bob', n: 'Бубенчик'}];
var ACCS = [{id: 'none', n: 'Ничего'}, {id: 'bow', n: 'Бантик'}, {id: 'flower', n: 'Цветочек'}, {id: 'hairpin', n: 'Звёздочка'}, {id: 'crown', n: 'Корона'}, {id: 'bell', n: 'Ошейник'}, {id: 'bandana', n: 'Бандана'}, {id: 'bowtie', n: 'Бабочка'}];
var ACOLS = [{id: 'pink', n: 'Розовый', c: '#e8789a'}, {id: 'red', n: 'Красный', c: '#d83a3a'}, {id: 'orange', n: 'Оранжевый', c: '#f08a30'}, {id: 'yellow', n: 'Жёлтый', c: '#f0c030'}, {id: 'green', n: 'Зелёный', c: '#4ab060'}, {id: 'teal', n: 'Бирюзовый', c: '#30b8b0'}, {id: 'blue', n: 'Синий', c: '#3a7ad8'}, {id: 'purple', n: 'Фиолетовый', c: '#8a5ad0'}, {id: 'white', n: 'Белый', c: '#f4f1ea'}, {id: 'black', n: 'Чёрный', c: '#2a2a32'}];
var EAR_N = EARS[0].P, EYE_N = EYESHP[0].P;
var SEXES = [{id: 'boy', n: 'Мальчик', ic: '♂'}, {id: 'girl', n: 'Девочка', ic: '♀'}];
var LOOK_DEF = {coat: 'ginger', eye: 'green', eyeL: 'lblue', eyeR: 'amber', ears: 'normal', eyeShape: 'normal', sex: 'boy', mk: 'none', lg: 'none', nose: 'pink', wh: 'normal', blush: 'normal', mouth: 'normal', tail: 'normal', acc: 'auto', acol: 'pink'};
var LOOK_LISTS = {coat: COATS, eye: EYECOLS, eyeL: EYECOLS, eyeR: EYECOLS, ears: EARS, eyeShape: EYESHP, sex: SEXES, mk: MARKS, lg: LEGS, nose: NOSES, wh: WHISKERS, blush: BLUSHES, mouth: MOUTHS, tail: TAILS, acc: ACCS.concat([{id: 'auto'}]), acol: ACOLS};
function lkById(a, id){ for(var i = 0; i < a.length; i++) if(a[i].id === id) return a[i]; return a[0]; }
function cleanLook(l){
  var o = Object.assign({}, LOOK_DEF);
  if(l && typeof l === 'object') for(var k in LOOK_LISTS){ var v = l[k]; if(typeof v === 'string' && LOOK_LISTS[k].some(function(x){ return x.id === v; }) && !(k !== 'eye' && v === 'hetero')) o[k] = v; }
  return o;
}
function eyeCols(L){
  if(L.eye === 'hetero') return [lkById(EYECOLS, L.eyeL).c || EYECOLS[0].c, lkById(EYECOLS, L.eyeR).c || EYECOLS[4].c];
  var c = lkById(EYECOLS, L.eye).c; return [c, c];
}
function effAcc(L){ return L.acc === 'auto' ? (L.sex === 'girl' ? 'bow' : 'none') : L.acc; }
function lookExtra(L){ return {mk: L.mk, lg: L.lg, nose: lkById(NOSES, L.nose).c, wh: L.wh, blush: L.blush, mouth: L.mouth, tail: L.tail, a: effAcc(L), ac: lkById(ACOLS, L.acol).c}; }
function heroKL(L, of){
  var C = lkById(COATS, L.coat), ec = eyeCols(L), pts = C.p === 'points';
  return Object.assign({f: C.f, l: C.l, d: C.d, o: C.o, p: C.p, tt: pts ? C.d : C.tt, earc: C.p === 'calico' ? [C.d, C.o] : pts ? [C.d, C.d] : null, cl: of.c, cd: of.d,
    eye: ec[0], eye2: ec[1], ep: lkById(EARS, L.ears).P, es: Object.assign({}, lkById(EYESHP, L.eyeShape).P, L.sex === 'girl' ? {lash: 1} : {})}, lookExtra(L));
}
function heroK(of){ return heroKL(game.look, of); }
function applyLook(){ var C = lkById(COATS, game.look.coat); FURC = C.f; FURD = C.d; CREAMC = C.l; EYEC = eyeCols(game.look)[0]; }
game.look = cleanLook(null);

function drawFoldFlap(X, hx, hy, m, col, OL){
  /* вислоухие: ухо сложено вперёд и лежит на лбу, рисуется поверх головы */
  X.save(); X.lineJoin = 'round'; X.lineCap = 'round';
  X.beginPath(); X.moveTo(hx + m * 3.5, hy - 14.6);
  X.quadraticCurveTo(hx + m * 10, hy - 21.5, hx + m * 18.6, hy - 12.8);
  X.quadraticCurveTo(hx + m * 19.6, hy - 6.8, hx + m * 14, hy - 8.2);
  X.quadraticCurveTo(hx + m * 7.5, hy - 8.4, hx + m * 3.5, hy - 14.6); X.closePath();
  X.fillStyle = col; X.fill();
  var g = X.createLinearGradient(0, hy - 21, 0, hy - 7); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); X.fillStyle = g; X.fill();
  X.strokeStyle = OL; X.lineWidth = 1.3; X.stroke();
  X.strokeStyle = 'rgba(0,0,0,.22)'; X.lineWidth = 1; X.beginPath(); X.moveTo(hx + m * 5.4, hy - 14.2); X.quadraticCurveTo(hx + m * 11, hy - 17.6, hx + m * 17, hy - 12.4); X.stroke();
  X.restore();
}
function drawEar(X, hx, hy, m, P, col, OL){
  if(P.fold > .5) return;
  /* ухо плотно сидит на голове: основание целиком внутри контура, кончик мягко скруглён */
  var tx = Math.min(P.tx, 21), out = Math.min(P.out, 18.2), inn = Math.max(1, Math.min(P.in, 9)), h = P.h, r = Math.max(P.r || 0, 2.6);
  var ax = hx + m * inn, ay = hy - 9.5, bx = hx + m * out, by = hy - 2.5, px = hx + m * tx, py = hy - h;
  X.save(); X.lineJoin = 'round'; X.lineCap = 'round';
  X.beginPath(); X.moveTo(ax, ay); X.arcTo(px, py, bx, by, r);
  X.quadraticCurveTo(hx + m * (out + (tx - out) * .42 + 1.6), hy - h * .42, bx, by); X.closePath();
  X.fillStyle = col; X.fill(); X.strokeStyle = OL; X.lineWidth = 1.3; X.stroke();
  var shade = X.createLinearGradient(0, py, 0, hy - 4); shade.addColorStop(0, 'rgba(255,255,255,.14)'); shade.addColorStop(1, 'rgba(0,0,0,.16)');
  X.fillStyle = shade; X.fill();
  if(P.fold > .5){
    X.strokeStyle = 'rgba(0,0,0,.28)'; X.lineWidth = 1.1; X.beginPath(); X.moveTo(hx + m * (inn + 1.4), hy - 10.5); X.quadraticCurveTo(hx + m * (tx + 1), hy - h + 4, hx + m * (out + .4), hy - 4.2); X.stroke();
    X.fillStyle = 'rgba(0,0,0,.09)'; X.beginPath(); X.moveTo(hx + m * (inn + 1.4), hy - 10.5); X.quadraticCurveTo(hx + m * (tx + 1), hy - h + 4, hx + m * (out + .4), hy - 4.2); X.lineTo(hx + m * out, hy - 2.6); X.closePath(); X.fill();
  } else {
    /* внутренняя часть: розовая, темнее у основания, с пушком */
    var ix = hx + m * (inn + 1.9), iy = hy - 9.5, jx = hx + m * (out - 1.9), jy = hy - 4.6, kx = hx + m * (tx - .6), ky = hy - h + Math.max(4.6, r + 1.8);
    var ig = X.createLinearGradient(0, ky, 0, hy - 4); ig.addColorStop(0, '#f6b6c4'); ig.addColorStop(1, '#dc7e96');
    X.beginPath(); X.moveTo(ix, iy); X.arcTo(kx, ky, jx, jy, Math.max(1.6, r * .55)); X.lineTo(jx, jy); X.closePath(); X.fillStyle = ig; X.fill();
  }
  if(P.tuft > .5){
    for(var u = -1; u <= 1; u++){ X.beginPath(); X.moveTo(px - m * .8 + u * 1.3, py + 3.2); X.lineTo(px + m * (.2 + u * 1.1), py - P.tuft * .3 + Math.abs(u) * 1.0); X.strokeStyle = OL; X.lineWidth = 2.4; X.stroke(); X.strokeStyle = col; X.lineWidth = 1.1; X.stroke(); }
  }
  X.restore();
}
function drawEye(X, e, ey, m, P, col, blink, dk, fur){
  if(blink){ X.strokeStyle = dk; X.lineWidth = 1.8; X.beginPath(); X.moveTo(e - 4, ey); X.quadraticCurveTo(e, ey + 3, e + 4, ey); X.stroke(); return; }
  var rot = -m * (P.rot || 0), hs = P.hs || 1;
  X.fillStyle = '#1a0f0a'; X.beginPath(); X.ellipse(e, ey, P.rx, P.ry, rot, 0, 7); X.fill();
  X.fillStyle = col; X.beginPath(); X.ellipse(e, ey + .4, P.rx - .8, P.ry - .8, rot, 0, 7); X.fill();
  X.fillStyle = '#0a0705'; X.beginPath(); X.ellipse(e, ey + .6, P.pw, P.ph, rot, 0, 7); X.fill();
  X.fillStyle = '#fff'; X.beginPath(); X.arc(e - 1.5 * hs, ey - 2 * hs, 1.6 * hs, 0, 7); X.fill(); X.beginPath(); X.arc(e + 1.5 * hs, ey + 1.8 * hs, .8 * hs, 0, 7); X.fill();
  if(P.lid > .02){
    var ly = ey - P.ry + P.ry * 2 * P.lid;
    X.save(); X.beginPath(); X.ellipse(e, ey, P.rx + .3, P.ry + .3, rot, 0, 7); X.clip();
    X.fillStyle = fur; X.fillRect(e - 10, ey - P.ry - 2, 20, ly - (ey - P.ry) + 2);
    X.strokeStyle = 'rgba(18,9,4,.8)'; X.lineWidth = 1.3; X.beginPath(); X.moveTo(e - 8, ly + m * -.6); X.quadraticCurveTo(e, ly + 1.4, e + 8, ly + m * .6); X.stroke(); X.restore();
  }
  if(P.lash > .5){
    X.strokeStyle = '#1a0f0a'; X.lineWidth = 1.1; X.lineCap = 'round'; X.beginPath();
    X.moveTo(e + m * (P.rx - .5), ey - P.ry * .55); X.lineTo(e + m * (P.rx + 2.6), ey - P.ry * .55 - 2.2);
    X.moveTo(e + m * (P.rx - 1.6), ey - P.ry * .85); X.lineTo(e + m * (P.rx + 1.2), ey - P.ry * .85 - 2.6); X.stroke(); X.lineCap = 'butt';
  }
}

/* ---- портрет героя в шапке (бар и смены) ---- */
function drawHeroPortrait(){
  var cp = $('hpor'); if(!cp) return;
  var X = cp.getContext('2d'), sv = ctx; X.clearRect(0, 0, 88, 88);
  ctx = X; try{ X.save(); X.beginPath(); X.arc(44, 44, 42, 0, 7); X.clip(); drawHero(42.5, 107, .85, 1, {clean: true, t: 0}); X.restore(); }catch(e){} ctx = sv;
}

/* ---- сам редактор ---- */
var CC = null;
function hx6(a){ return '#' + a.map(function(v){ return ('0' + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2); }).join(''); }
function ccTarget(L){
  var C = lkById(COATS, L.coat), ec = eyeCols(L);
  return {f: hex2rgb(C.f), l: hex2rgb(C.l), d: hex2rgb(C.d), o: hex2rgb(C.o || C.d), tt: hex2rgb(C.tt || C.d), eL: hex2rgb(ec[0]), eR: hex2rgb(ec[1]),
    ear: Object.assign({}, lkById(EARS, L.ears).P), es: Object.assign({}, lkById(EYESHP, L.eyeShape).P, L.sex === 'girl' ? {lash: 1} : {})};
}
function ccK(){
  var pv = CC.pv, C = lkById(COATS, CC.look.coat), of = OUTFITS[game.outfit || 0];
  return Object.assign({f: hx6(pv.f), l: hx6(pv.l), d: hx6(pv.d), o: hx6(pv.o), p: C.p, tt: C.p === 'points' ? hx6(pv.d) : (C.tt ? hx6(pv.tt) : null), earc: C.p === 'calico' ? [hx6(pv.d), hx6(pv.o)] : C.p === 'points' ? [hx6(pv.d), hx6(pv.d)] : null,
    cl: of.c, cd: of.d, eye: hx6(pv.eL), eye2: hx6(pv.eR), ep: pv.ear, es: pv.es, yaw: CC.yaw}, lookExtra(CC.look));
}
function swCss(C){
  if(C.p === 'striped') return 'repeating-linear-gradient(120deg,' + C.f + ' 0 .55em,' + C.d + ' .55em .85em)';
  if(C.p === 'tuxedo') return 'linear-gradient(135deg,' + C.f + ' 0 52%,' + C.l + ' 52%)';
  if(C.p === 'points') return 'radial-gradient(circle at 50% 56%,' + C.d + ' 0 26%,transparent 30%),radial-gradient(circle at 35% 30%,' + C.l + ',' + C.f + ' 72%)';
  if(C.p === 'spotted') return 'radial-gradient(circle at 28% 34%,' + C.d + ' 0 13%,transparent 15%),radial-gradient(circle at 66% 62%,' + C.d + ' 0 15%,transparent 17%),radial-gradient(circle at 62% 24%,' + C.d + ' 0 10%,transparent 12%),' + C.f;
  if(C.p === 'calico') return 'radial-gradient(circle at 28% 30%,' + C.d + ' 0 26%,transparent 28%),radial-gradient(circle at 72% 68%,' + C.o + ' 0 30%,transparent 32%),' + C.f;
  return 'radial-gradient(circle at 35% 30%,' + C.l + ',' + C.f + ' 72%)';
}
function eyeSw(c){ return 'radial-gradient(circle,#0a0705 0 20%,' + c + ' 25%,' + mixCol(c, '#000000', .45) + ' 100%)'; }
function ccBg(X, w, h, t, zoom){
  var g = X.createRadialGradient(w / 2, h * .42, 10, w / 2, h * .5, h * .95); g.addColorStop(0, '#5e4026'); g.addColorStop(.55, '#2a1a0f'); g.addColorStop(1, '#0c0805'); X.fillStyle = g; X.fillRect(0, 0, w, h);
  var cg = X.createLinearGradient(0, 0, 0, h); cg.addColorStop(0, 'rgba(255,228,165,.32)'); cg.addColorStop(1, 'rgba(255,228,165,.03)');
  X.fillStyle = cg; X.beginPath(); X.moveTo(w * .42, 0); X.lineTo(w * .58, 0); X.lineTo(w * .88, h * .9); X.lineTo(w * .12, h * .9); X.closePath(); X.fill();
  for(var i = 0; i < 18; i++){ var px = (Math.sin(i * 12.9 + t * .2 * (1 + i % 3)) * .5 + .5) * w, py = h - ((i * 53 + t * 9 * (1 + i % 3)) % h); X.fillStyle = 'rgba(255,232,176,' + (.18 + (i % 4) * .08) + ')'; X.beginPath(); X.arc(px, py, 1 + (i % 3) * .6, 0, 7); X.fill(); }
  var fy = h * .86, a = 1 - Math.min(1, zoom * 1.6);
  if(a > 0){
    X.globalAlpha = a; X.fillStyle = 'rgba(0,0,0,.5)'; X.beginPath(); X.ellipse(w / 2, fy + 8, w * .37, h * .078, 0, 0, 7); X.fill();
    X.fillStyle = '#5a3a20'; X.beginPath(); X.ellipse(w / 2, fy + 4, w * .34, h * .066, 0, 0, 7); X.fill();
    var pg = X.createRadialGradient(w / 2, fy - 2, 4, w / 2, fy, w * .34); pg.addColorStop(0, '#b08048'); pg.addColorStop(1, '#6a4528');
    X.fillStyle = pg; X.beginPath(); X.ellipse(w / 2, fy, w * .34, h * .066, 0, 0, 7); X.fill(); X.strokeStyle = '#d8a868'; X.lineWidth = 1.5; X.stroke(); X.globalAlpha = 1;
  }
}
function ccFrame(now){
  if(!CC) return; CC.raf = requestAnimationFrame(ccFrame);
  var dt = Math.min(.05, (now - CC.last) / 1000) || .016; CC.last = now; CC.t += dt;
  var k = 1 - Math.exp(-dt * 11), pv = CC.pv, tg = CC.tg;
  ['f', 'l', 'd', 'o', 'tt', 'eL', 'eR'].forEach(function(n){ for(var i = 0; i < 3; i++) pv[n][i] += (tg[n][i] - pv[n][i]) * k; });
  ['ear', 'es'].forEach(function(n){ for(var p in tg[n]) pv[n][p] += (tg[n][p] - pv[n][p]) * k; });
  CC.yaw += (CC.yawT - CC.yaw) * (1 - Math.exp(-dt * 9)); CC.zoom += (CC.zoomT - CC.zoom) * (1 - Math.exp(-dt * 7)); CC.pulse = Math.max(0, CC.pulse - dt * 3);
  var cvp = CC.cv, w = cvp.clientWidth, h = cvp.clientHeight; if(!w || !h) return;
  if(cvp.width !== Math.round(w * 2) || cvp.height !== Math.round(h * 2)){ cvp.width = Math.round(w * 2); cvp.height = Math.round(h * 2); }
  var X = cvp.getContext('2d'); X.setTransform(2, 0, 0, 2, 0, 0);
  ccBg(X, w, h, CC.t, CC.zoom);
  var u = h / 255, z = CC.zoom, s = (1.6 + .85 * z) * u * (1 + Math.sin(CC.pulse * 3.14) * .05);
  var fy = h * .86, y = fy + (h * .56 + 51 * HK * s - fy) * z;
  var sv = ctx; ctx = X;
  try{ X.save(); drawHero(w / 2 - 1.5 * HK * s * z, y, s, 1, {K: ccK(), yaw: CC.yaw, clean: true, t: CC.t}); X.restore(); }catch(e){} ctx = sv;
  var vg = X.createRadialGradient(w / 2, h / 2, h * .35, w / 2, h / 2, h * .85); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)'); X.fillStyle = vg; X.fillRect(0, 0, w, h);
}
function ccIcon(cv){
  var f = cv.dataset.f, id = cv.dataset.id, view = cv.dataset.view, L2 = Object.assign({}, CC.look); L2[f] = id;
  var oi = game.outfit || 0, of = OUTFITS[oi], k = heroKL(L2, of), X = cv.getContext('2d'), sv = ctx;
  X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, cv.width, cv.height); ctx = X;
  try{
    X.save();
    if(view === 'body'){ X.translate(86, 113); X.scale(1.12, 1.12); }
    else if(view === 'feet'){ X.translate(84, 104); X.scale(2.3, 2.3); }
    else if(view === 'bust'){ X.translate(80 - 1.6, 66 + 51 * 1.6); X.scale(1.6, 1.6); }
    else { X.translate(80 - 1.9, 80 + 51 * 1.9); X.scale(1.9, 1.9); }
    smCatFig(k, 0, 0, false, {dress: function(by){ heroDress(of, oi, by); }, sleeve: oi === 3 ? of.d : of.c});
    X.restore();
  }catch(e){ X.restore(); }
  ctx = sv;
}
function tiles(field, list, view, cur){
  return '<div class="cctiles">' + list.map(function(o){ return '<button class="tile' + (cur === o.id ? ' on' : '') + '" data-k="' + field + '" data-v="' + o.id + '"><canvas width="160" height="118" data-f="' + field + '" data-id="' + o.id + '" data-view="' + view + '"></canvas>' + o.n + '</button>'; }).join('') + '</div>';
}
function ccPanel(){
  var L = CC.look, h = '', pn = $('ccpanel'), top = pn.scrollTop;
  function sw(k, id, bg, nm, on){ return '<button class="sw' + (on ? ' on' : '') + '" data-k="' + k + '" data-v="' + id + '" title="' + nm + '" aria-label="' + nm + '" style="background:' + bg + '"></button>'; }
  if(CC.tab === 'coat'){
    h = '<div class="ccsw">' + COATS.map(function(c){ return sw('coat', c.id, swCss(c), c.n, L.coat === c.id); }).join('') + '</div><div class="ccnm">Шерсть: <b>' + lkById(COATS, L.coat).n + '</b></div>';
  }else if(CC.tab === 'eye'){
    h = '<div class="ccsw e8">' + EYECOLS.map(function(c){ return sw('eye', c.id, c.c ? eyeSw(c.c) : 'radial-gradient(circle,#0a0705 0 20%,transparent 24%),linear-gradient(90deg,' + EYECOLS[0].c + ' 50%,' + EYECOLS[4].c + ' 50%)', c.n, L.eye === c.id); }).join('') + '</div>';
    h += '<div class="ccnm">Глаза: <b>' + lkById(EYECOLS, L.eye).n + '</b></div>';
    if(L.eye === 'hetero'){
      var real = EYECOLS.filter(function(c){ return c.c; });
      [['eyeL', 'ЛЕВЫЙ ГЛАЗ'], ['eyeR', 'ПРАВЫЙ ГЛАЗ']].forEach(function(r){ h += '<div class="cclb">' + r[1] + '</div><div class="ccsw e7">' + real.map(function(c){ return sw(r[0], c.id, eyeSw(c.c), c.n, L[r[0]] === c.id); }).join('') + '</div>'; });
    }
  }else if(CC.tab === 'sex'){
    h = '<div style="display:flex;gap:.6em">' + SEXES.map(function(o){ return '<button class="bt' + (L.sex === o.id ? ' p' : '') + '" data-k="sex" data-v="' + o.id + '" style="flex:1;font-size:1.2em;padding:.8em .3em;text-align:center">' + o.ic + ' ' + o.n + '</button>'; }).join('') + '</div><div class="ccnm">Пол: <b>' + lkById(SEXES, L.sex).n + '</b>' + (L.sex === 'girl' ? ' · бантик и ресницы' : '') + '</div>';
  }else if(CC.tab === 'marks'){
    h = '<div class="cclb">МЕТИНЫ НА МОРДОЧКЕ</div>' + tiles('mk', MARKS, 'head', L.mk) + '<div class="cclb">ЛАПКИ</div>' + tiles('lg', LEGS, 'feet', L.lg);
  }else if(CC.tab === 'shape'){
    h = tiles('eyeShape', EYESHP, 'head', L.eyeShape);
  }else if(CC.tab === 'ears'){
    h = tiles('ears', EARS, 'head', L.ears);
  }else if(CC.tab === 'face'){
    h = '<div class="cclb">НОСИК</div><div class="ccsw e7">' + NOSES.map(function(c){ return sw('nose', c.id, 'radial-gradient(circle at 35% 30%,#fff7,' + c.c + ' 60%)', c.n, L.nose === c.id); }).join('') + '</div>' +
      '<div class="cclb">УСЫ</div>' + tiles('wh', WHISKERS, 'head', L.wh) + '<div class="cclb">РОТИК</div>' + tiles('mouth', MOUTHS, 'head', L.mouth) + '<div class="cclb">РУМЯНЕЦ</div>' + tiles('blush', BLUSHES, 'head', L.blush);
  }else if(CC.tab === 'tail'){
    h = tiles('tail', TAILS, 'body', L.tail);
  }else if(CC.tab === 'acc'){
    h = tiles('acc', ACCS, 'bust', effAcc(L)) + '<div class="cclb">ЦВЕТ УКРАШЕНИЯ</div><div class="ccsw e8">' + ACOLS.map(function(c){ return sw('acol', c.id, 'radial-gradient(circle at 35% 30%,#fff6,' + c.c + ' 62%)', c.n, L.acol === c.id); }).join('') + '</div>';
  }
  pn.innerHTML = h; pn.scrollTop = top;
  Array.prototype.forEach.call(pn.querySelectorAll('canvas'), function(c){ ccIcon(c); });
  Array.prototype.forEach.call(document.querySelectorAll('#cctabs .cctab'), function(b){ b.classList.toggle('on', b.dataset.t === CC.tab); });
}
function ccChanged(){ CC.tg = ccTarget(CC.look); CC.pulse = 1; ccPanel(); }
function ccRandom(){
  function pk(a){ return a[Math.floor(Math.random() * a.length)].id; }
  var L = CC.look; L.coat = pk(COATS); L.eye = pk(EYECOLS); L.ears = pk(EARS); L.eyeShape = pk(EYESHP);
  L.mk = pk(MARKS); L.lg = pk(LEGS); L.nose = pk(NOSES); L.wh = pk(WHISKERS); L.blush = pk(BLUSHES); L.mouth = pk(MOUTHS); L.tail = pk(TAILS); L.acc = pk(ACCS); L.acol = pk(ACOLS);
  if(L.eye === 'hetero'){ var cs = EYECOLS.filter(function(c){ return c.c; }); L.eyeL = pk(cs); do{ L.eyeR = pk(cs); }while(L.eyeR === L.eyeL); }
  ccChanged();
}
function closeCreator(){
  if(CC) cancelAnimationFrame(CC.raf);
  document.removeEventListener('keydown', ccKey); CC = null;
  var el = $('cc'); if(el) el.classList.add('hid');
  if(TAMRT.fromOver && TAM().dead) tamShowOver();
}
function ccKey(e){ if(!CC) return; if(e.key === 'ArrowLeft'){ CC.yawT = Math.max(-1, CC.yawT - .5); } else if(e.key === 'ArrowRight'){ CC.yawT = Math.min(1, CC.yawT + .5); } }
function openCreator(mode){
  var el = $('cc');
  if(!el){ el = document.createElement('div'); el.id = 'cc'; $('ui').appendChild(el); }
  el.classList.remove('hid');
  var edit = mode === 'edit', start = cleanLook(edit ? game.look : LOOK_DEF);
  el.innerHTML = '<div class="cchd"><button class="ccx" id="ccback">‹ ' + (edit ? 'ОТМЕНА' : 'НАЗАД') + '</button><div class="cct">' + (edit ? 'ВНЕШНОСТЬ КОТА' : 'СОЗДАНИЕ КОТА') + '</div><div class="ccsub">' + (edit ? 'Прогресс, деньги и покупки не изменятся' : 'Это будет твой кот на всю игру') + '</div></div>' +
    '<div class="ccstage" id="ccstage"><canvas id="ccv"></canvas><button class="ccrot l" id="ccl" aria-label="Повернуть влево">◀</button><button class="ccrot r" id="ccr" aria-label="Повернуть вправо">▶</button><button class="cczm" id="cczm" aria-label="Крупный план">🔍</button><div class="cchint">Тяни, чтобы повернуть кота</div></div>' +
    '<div class="cctabs" id="cctabs">' + [['sex', 'ПОЛ'], ['coat', 'ШЕРСТЬ'], ['marks', 'ОТМЕТИНЫ'], ['eye', 'ЦВЕТ ГЛАЗ'], ['shape', 'ФОРМА ГЛАЗ'], ['ears', 'УШИ'], ['face', 'ЛИЦО'], ['tail', 'ХВОСТ'], ['acc', 'УКРАШЕНИЯ']].map(function(t){ return '<button class="cctab" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<div class="ccpanel" id="ccpanel"></div>' +
    '<div class="ccrow"><button class="bt" id="ccrnd">🎲 СЛУЧАЙНАЯ ВНЕШНОСТЬ</button><button class="bt" id="ccrst">СБРОСИТЬ</button></div>' +
    '<button class="bt p ccgo" id="ccgo">' + (edit ? 'ПРИМЕНИТЬ' : 'НАЧАТЬ ИГРУ') + '</button>';
  $('ccstage').insertAdjacentHTML('afterend', '<input id="ccname" maxlength="12" placeholder="Имя кота" autocomplete="off" style="font:inherit;text-align:center;padding:.4em;margin:.3em auto;width:80%;box-sizing:border-box;flex:none">');
  $('ccname').value = edit ? (EXT().nick || '') : ''; $('ccname').onkeydown = function(e){ e.stopPropagation(); };
  CC = {mode: mode, look: start, base: cleanLook(start), tab: 'sex', yaw: 0, yawT: 0, zoom: 0, zoomT: 0, pulse: 0, t: 0, last: performance.now(), raf: 0, drag: null, cv: $('ccv')};
  CC.tg = ccTarget(CC.look); CC.pv = ccTarget(CC.look);
  var st = $('ccstage'), lastTap = 0;
  st.onpointerdown = function(e){ if(e.target.closest('button')) return; CC.drag = {x: e.clientX, moved: 0}; st.style.cursor = 'grabbing'; try{ st.setPointerCapture(e.pointerId); }catch(_){} };
  st.onpointermove = function(e){ var d = CC.drag; if(!d) return; var dx = e.clientX - d.x; d.x = e.clientX; d.moved += Math.abs(dx); CC.yawT = Math.max(-1, Math.min(1, CC.yawT + dx / (st.clientWidth * .4))); };
  st.onpointerup = st.onpointercancel = function(){ var d = CC.drag; CC.drag = null; st.style.cursor = 'grab'; if(d && d.moved < 4){ var n = performance.now(); if(n - lastTap < 320) CC.yawT = 0; lastTap = n; } };
  $('ccl').onclick = function(){ au(); sClick(); CC.yawT = Math.max(-1, CC.yawT - .5); };
  $('ccr').onclick = function(){ au(); sClick(); CC.yawT = Math.min(1, CC.yawT + .5); };
  $('cczm').onclick = function(){ au(); sClick(); CC.zoomT = CC.zoomT ? 0 : 1; };
  $('cctabs').onclick = function(e){ var b = e.target.closest('.cctab'); if(!b) return; au(); sClick(); CC.tab = b.dataset.t; $('ccpanel').scrollTop = 0; ccPanel(); };
  $('ccpanel').onclick = function(e){
    var b = e.target.closest('[data-k]'); if(!b) return; au(); sClick();
    var k = b.dataset.k, v = b.dataset.v; if(CC.look[k] === v) return; CC.look[k] = v; ccChanged();
  };
  $('ccrnd').onclick = function(){ au(); sClick(); ccRandom(); };
  $('ccrst').onclick = function(){ au(); sClick(); CC.look = cleanLook(CC.base); ccChanged(); };
  $('ccback').onclick = function(){ au(); sClick(); closeCreator(); };
  $('ccgo').onclick = function(){
    au(); tone(960, .12, 'triangle'); var L = cleanLook(CC.look), nick = $('ccname').value.trim().slice(0, 12); closeCreator();
    if(edit){ game.look = L; EXT().nick = nick; applyLook(); save(); topBar(); }
    else cloudBeforeNewGame(function(){ beginNewGame(L); EXT().nick = nick; save(); });
  };
  document.addEventListener('keydown', ccKey);
  ccPanel(); CC.raf = requestAnimationFrame(ccFrame);
}
function beginNewGame(look){
    tamArchiveSave(); try{ localStorage.removeItem(KEY); localStorage.removeItem(OLDKEY); }catch(e){}
    game.look = cleanLook(look); applyLook(); game.day = 1; game.shift = 0; game.money = 50; game.total = 0; game.rel = {}; game.combo = 0; game.bestCombo = 0; game.shiftNo = 0;
    game.ach = {}; game.cleanGlasses = 3; game.dirtyGlasses = 0; game.glassTotal = 3; game.milk = 1.0; game.milkBought = 0; game.warehouseCan = false; game.pouringCan = 0;
    game.tutDone = false; game.tutStep = 0; game.tutT = 0; tutLast = ''; game.stock = {cinnamon: 0, honey: 0};
    game.needs = {hunger: 20, thirst: 20, fatigue: 15, dirt: 10}; game.clock = 10 * 60; game.outfit = 0; game.lights = null; game.acc = {}; game.owned = {}; game.decor = {}; if(typeof roomLayer !== 'undefined') roomLayer = []; game.food = {fish: 2, cheese: 2, yogurt: 2}; game.subUntil = 0; game.movieT = 0; game.homeReady = true; game.pendingHome = false; game.lastEarn = 0;
    game.upg = {nozzle:0, barrel:0, jukebox:0, snacks:0, foam:0, decor:0, sink:0, temp:0, spice:0, steamer:0, dispenser:0};
    game.cat = tamDef(); game.cat.lastT = tamT(); tamReset(); game.lic = licDef(); game.cafe = cafeDef(); game.fam = famDef(); kpReset();
    titleEl.classList.add('hid'); startShift(); save();
}


