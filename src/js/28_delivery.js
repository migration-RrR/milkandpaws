/* ---- корзина и заказы ---- */
function kpCart(){ var rows = [], n = 0, sum = 0; for(var k in KP.cart){ var it = KI[k], q = KP.cart[k]; if(it && q > 0){ rows.push({it: it, q: q}); n += q; sum += it.p * q; } } var fee = n ? (sum >= 60 ? 0 : KDEL) : 0; return {rows: rows, n: n, sum: sum, fee: fee, tot: sum + fee}; }
function kpCheckout(){
  var c = kpCart(); if(!c.n) return;
  if(game.money < c.tot){ kpNote('МурБанк', 'Недостаточно средств: нужно ' + c.tot + ' ◈, на счёте ' + game.money + ' ◈', '🏦', 'bank'); return; }
  game.money -= c.tot; KP.lm = game.money; kpTx('КотоЕда: заказ №' + KP.seq, -c.tot); topBar();
  var cook = 8 + Math.min(10, c.n * 2), trip = 10 + Math.floor(Math.random() * 9), now = kpNow(), it = {}; c.rows.forEach(function(r){ it[r.it.id] = r.q; });
  KP.orders.unshift({n: KP.seq++, it: it, sum: c.sum, fee: c.fee, tot: c.tot, t0: now, tG: now + cook, tA: now + cook + trip, st: 'cook', a2: 0, ann: 0});
  KP.cart = {}; KP.ts = 'ord'; save();
  kpNote('КотоЕда', 'Ваш заказ №' + (KP.seq - 1) + ' принят. Примерно через ' + (cook + trip) + ' мин', '🧾', 'eda');
}
function kpOrders(){
  var now = kpNow();
  KP.orders.forEach(function(o){
    if(o.st === 'cook' && !o.a2 && now >= o.t0 + 2){ o.a2 = 1; kpNote('КотоЕда', 'Ваш заказ №' + o.n + ' готовится', '🍳', 'eda'); }
    if(o.st === 'cook' && now >= o.tG){ o.st = 'way'; kpNote('КотоЕда', 'Курьер выехал с заказом №' + o.n, '🛵', 'eda'); }
    if(o.st === 'way' && now >= o.tA){ o.st = 'wait'; o.ann = game.phase === 'home' ? 1 : 0; kpNote('КотоЕда', game.phase === 'home' ? 'Курьер стучит в дверь! Заказ №' + o.n : 'Курьер приехал, заказ №' + o.n + ' ждёт вас дома', '🔔', 'eda'); if(game.phase === 'home') kpBell(); }
  });
}
function kpBell(){ if(KP.dnd || KP.snd === 's') return; if(KP.snd === 'v'){ vib([100, 60, 100]); return; } try{ tone(784, .16, 'triangle', .06); setTimeout(function(){ tone(1047, .3, 'triangle', .06); }, 170); }catch(e){} }
/* ---- доставка: стук -> открыть дверь -> забрать заказ -> закрыть дверь ---- */
var KD = {o: 0, want: 0, took: 0, pcr: 0, kT: 0, bub: 0, ca: 0, say: '', sayT: 0};
function kdKnock(){
  KD.bub = 2.1;
  if(KP.snd === 'v') vib([60, 80, 60, 80, 60]);
  try{ tone(135, .07, 'square', .1); setTimeout(function(){ tone(128, .07, 'square', .1); }, 190); setTimeout(function(){ tone(140, .1, 'square', .1); }, 380); }catch(e){}
}
function kdOpen(){
  if(game.phase !== 'home' || HM.act || HM.menu || !KP.cr || KD.want) return;
  KD.want = 1; KD.took = 0; HM.x = 884; HM.face = -1; sayHm('Кто там?.. А, курьер!', 2.6);
  try{ tone(210, .12, 'square', .05); setTimeout(function(){ tone(165, .26, 'sawtooth', .04); }, 90); }catch(e){}
}
function kdClose(){
  if(!KD.want || KP.cr) return;
  KD.want = 0; KD.sayT = 0;
  try{ tone(150, .1, 'triangle', .06); setTimeout(function(){ tone(85, .14, 'triangle', .09); }, 380); }catch(e){}
  sayHm('Дверь закрыта. Приятного аппетита!', 3);
}
function kdTick(dt, ph){
  if(!ph) return;
  var cr = KP.cr ? 1 : 0;
  if(cr && !KD.pcr) KD.kT = .7;
  KD.pcr = cr;
  if(cr && !KD.want && KD.o <= 0){ KD.kT -= dt; if(KD.kT <= 0){ kdKnock(); KD.kT = 11; } }
  if(!cr && KD.want && !KD.took) KD.want = 0;
  var sp = 2.2 * dt; KD.o = KD.want ? Math.min(1, KD.o + sp) : Math.max(0, KD.o - sp);
  if(KD.o <= 0 && !KD.want) KD.took = 0;
  var ct = (KD.want && KD.o > .7 && (cr || KD.sayT > 0)) ? 1 : 0;
  KD.ca += (ct - KD.ca) * Math.min(1, dt * 5);
  if(KD.bub > 0) KD.bub -= dt; if(KD.sayT > 0) KD.sayT -= dt;
}
function kpPickup(){
  if(game.phase !== 'home' || HM.act || HM.menu || !KP.cr || !KD.want || KD.o < 1) return;
  var os = KP.orders.filter(function(o){ return o.st === 'wait'; }); if(!os.length) return;
  HM.face = -1; if(!game.pantry) game.pantry = {};
  startAct('prep', 1.4, function(){
    os.forEach(function(o){ o.st = 'done'; for(var k in o.it) game.pantry[k] = (game.pantry[k] || 0) + o.it[k]; });
    KP.cr = 0; KD.took = 1; KD.say = 'Приятного аппетита!'; KD.sayT = 2.6; save();
    sayHm('Заказ получен! Теперь закрой дверь.', 4); kpNote('КотоЕда', 'Заказ получен. Приятного аппетита!', '✅', 'eda');
    try{ tone(988, .1, 'triangle', .05); setTimeout(function(){ tone(1319, .16, 'triangle', .05); }, 110); }catch(e){}
  }, -1);
}
HOME_OBJS.unshift({id: 'courier', get cx(){ return (KP.cr || (KD.want && KD.o > .05)) && HM.roomPage === 2 ? HM.x - .001 : -1e6; }, r: 1e5, get hl(){ return (KP.cr || KD.want) ? [752, 284, 88, 254] : [-9e5, 0, 1, 1]; },
  label: function(){ if(!KD.want) return '🚪 Открыть дверь'; if(KP.cr) return KD.o < 1 ? '🚪 Дверь открывается…' : '📦 Забрать заказ у курьера'; return '🚪 Закрыть дверь'; },
  act: function(){ if(!KD.want){ kdOpen(); return; } if(KP.cr){ if(KD.o >= 1) kpPickup(); return; } kdClose(); }});
/* квадрат створки в перспективе: u 0..1 от петель к краю, v 0..1 сверху вниз */
function kdQuad(x0, lw, top, bot, e, u0, u1, v0, v1, col){
  function Y(u, v){ var yt = top - e * u, yb = bot + e * .6 * u; return yt + v * (yb - yt); }
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x0 + lw * u0, Y(u0, v0)); ctx.lineTo(x0 + lw * u1, Y(u1, v0)); ctx.lineTo(x0 + lw * u1, Y(u1, v1)); ctx.lineTo(x0 + lw * u0, Y(u0, v1)); ctx.closePath(); ctx.fill();
}
function kdBubble(x, y, txt, a){
  ctx.save(); ctx.globalAlpha = a; ctx.font = 'bold 9px sans-serif'; var w = ctx.measureText(txt).width + 14;
  ctx.fillStyle = '#3a2414'; rr(x - w / 2 - 1, y - 10, w + 2, 22, 7); ctx.fill();
  ctx.fillStyle = '#fff6dc'; rr(x - w / 2, y - 9, w, 20, 6); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 4, y + 10); ctx.lineTo(x, y + 16); ctx.lineTo(x + 4, y + 10); ctx.fill();
  ctx.fillStyle = '#3a2414'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y + 1); ctx.restore();
}
/* милый кот-курьер в оранжевой форме и кепке «КотоЕда» */
function kdCourier(x, y, t, a){
  var b = Math.sin(t * 3) * 1, blink = (t % 3.6) < .13;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(1.5, 1.5);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 0, 22, 5, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#ff9a48'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(11, -14); ctx.quadraticCurveTo(34, -12 + Math.sin(t * 2.5) * 4, 28, -38); ctx.stroke();
  ctx.fillStyle = '#2d3a5a'; ctx.fillRect(-10, -17, 8, 14); ctx.fillRect(2, -17, 8, 14);
  ctx.fillStyle = '#fff6dc'; ctx.fillRect(-12, -4, 11, 4); ctx.fillRect(1, -4, 11, 4);
  ctx.fillStyle = '#ff7a1a'; rr(-14, -46 + b, 28, 32, 6); ctx.fill();
  ctx.fillStyle = '#fff6dc'; ctx.fillRect(-14, -26 + b, 28, 3);
  ctx.fillStyle = '#ffb36a'; ctx.beginPath(); ctx.arc(0, -56 + b, 13, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffb36a'; ctx.beginPath(); ctx.moveTo(-12, -60 + b); ctx.lineTo(-10, -73 + b); ctx.lineTo(-2, -66 + b); ctx.fill(); ctx.beginPath(); ctx.moveTo(12, -60 + b); ctx.lineTo(10, -73 + b); ctx.lineTo(2, -66 + b); ctx.fill();
  ctx.fillStyle = '#ff8fa0'; ctx.beginPath(); ctx.moveTo(-9, -62 + b); ctx.lineTo(-9, -69 + b); ctx.lineTo(-4, -64 + b); ctx.fill(); ctx.beginPath(); ctx.moveTo(9, -62 + b); ctx.lineTo(9, -69 + b); ctx.lineTo(4, -64 + b); ctx.fill();
  ctx.fillStyle = '#ff5a10'; ctx.beginPath(); ctx.arc(0, -61 + b, 13, Math.PI, 0); ctx.fill(); ctx.fillRect(-13, -62 + b, 26, 3); ctx.fillStyle = '#d84808'; ctx.fillRect(-2, -62 + b, 17, 3);
  ctx.fillStyle = '#fff6dc'; ctx.beginPath(); ctx.arc(0, -66 + b, 4.2, 0, 7); ctx.fill(); ctx.fillStyle = '#ff5a10'; ctx.beginPath(); ctx.arc(0, -65.5 + b, 1.7, 0, 7); ctx.arc(-2.4, -67.6 + b, .9, 0, 7); ctx.arc(2.4, -67.6 + b, .9, 0, 7); ctx.fill();
  if(blink){ ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-7, -55 + b); ctx.lineTo(-3, -55 + b); ctx.moveTo(3, -55 + b); ctx.lineTo(7, -55 + b); ctx.stroke(); }
  else { ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(-5, -55 + b, 2.6, 3.2, 0, 0, 7); ctx.ellipse(5, -55 + b, 2.6, 3.2, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-4.2, -56.2 + b, 1, 0, 7); ctx.arc(5.8, -56.2 + b, 1, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,100,120,.45)'; ctx.beginPath(); ctx.ellipse(-9, -51 + b, 2.6, 1.7, 0, 0, 7); ctx.ellipse(9, -51 + b, 2.6, 1.7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#ff7a8a'; ctx.beginPath(); ctx.moveTo(-1.6, -52.5 + b); ctx.lineTo(1.6, -52.5 + b); ctx.lineTo(0, -50.6 + b); ctx.fill();
  ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(-1.8, -50.2 + b, 1.8, .2, 2.4); ctx.arc(1.8, -50.2 + b, 1.8, .74, 2.94); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(-9, -52 + b); ctx.lineTo(-16, -53 + b); ctx.moveTo(-9, -50 + b); ctx.lineTo(-16, -49 + b); ctx.moveTo(9, -52 + b); ctx.lineTo(16, -53 + b); ctx.moveTo(9, -50 + b); ctx.lineTo(16, -49 + b); ctx.stroke();
  if(!(KD.took || KD.sayT > 0 && !KP.cr)){
    ctx.fillStyle = '#c8985a'; rr(-15, -40 + b, 30, 22, 2); ctx.fill(); ctx.fillStyle = '#a87a40'; ctx.fillRect(-15, -31 + b, 30, 3); ctx.fillStyle = '#ff7a1a'; ctx.fillRect(-6, -39 + b, 12, 7); ctx.fillStyle = '#fff6dc'; ctx.fillRect(-4, -37 + b, 8, 3);
    ctx.fillStyle = '#ffb36a'; ctx.beginPath(); ctx.ellipse(-16, -26 + b, 4, 3, 0, 0, 7); ctx.ellipse(16, -26 + b, 4, 3, 0, 0, 7); ctx.fill();
  } else {
    ctx.strokeStyle = '#ff7a1a'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-13, -42 + b); ctx.lineTo(-20, -52 + b - Math.abs(Math.sin(t * 6)) * 6); ctx.stroke();
    ctx.fillStyle = '#ffb36a'; ctx.beginPath(); ctx.arc(-20, -54 + b - Math.abs(Math.sin(t * 6)) * 6, 3.4, 0, 7); ctx.fill();
    ctx.strokeStyle = '#ff7a1a'; ctx.beginPath(); ctx.moveTo(13, -42 + b); ctx.lineTo(15, -26 + b); ctx.stroke();
  }
  ctx.restore();
}
/* дверь, которая открывается, коридор, курьер и «тук-тук» */
function kdDraw(){
  var o = KD.o, x0 = 752, w = 88, top = 284, bot = 538, mid = x0 + w / 2, t = game.time, nf = Math.min(1, nightF(game.clock / 60) || 0);
  if(o > .001){
    ctx.save(); ctx.beginPath(); ctx.rect(x0, top, w, bot - top); ctx.clip();
    ctx.fillStyle = lgr(0, top, 0, bot, [0, '#4e4034', .7, '#3e3229', 1, '#30251e']); ctx.fillRect(x0, top, w, bot - top);
    ctx.fillStyle = 'rgba(0,0,0,.14)'; for(var i = 0; i < 6; i++) ctx.fillRect(x0 + 6 + i * 16, top, 2, bot - top);
    ctx.fillStyle = '#4a3a2c'; ctx.fillRect(x0, bot - 70, w, 3); ctx.fillStyle = '#3a2c20'; ctx.fillRect(x0, bot - 24, w, 24); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(x0, bot - 24, w, 2);
    ctx.fillStyle = 'rgba(255,214,140,.30)'; ctx.beginPath(); ctx.ellipse(mid, top + 40, 46, 34, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,214,140,.12)'; ctx.beginPath(); ctx.ellipse(mid, top + 70, 66, 90, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#e8c078'; ctx.fillRect(mid - 9, top + 22, 18, 7); ctx.fillStyle = '#fff0b0'; ctx.fillRect(mid - 7, top + 24, 14, 3);
    if(nf > 0){ ctx.fillStyle = 'rgba(10,14,34,' + (nf * .38) + ')'; ctx.fillRect(x0, top, w, bot - top); }
    if(KD.ca > .02) kdCourier(mid + 4, bot - 5, t, KD.ca);
    ctx.restore();
    if(KD.ca > .5 && (KP.cr || KD.sayT > 0)){ var sp = KP.cr ? (Math.sin(t * 2.2) > -.2 ? 'Ваш заказ!' : '') : KD.say; if(sp) kdBubble(mid, top + 30, sp, Math.min(1, (KD.ca - .5) * 2)); }
    ctx.fillStyle = 'rgba(255,225,160,' + (.2 * o * (1 - nf * .5)) + ')'; ctx.beginPath(); ctx.moveTo(x0, bot); ctx.lineTo(x0 + w, bot); ctx.lineTo(x0 + w + 46, bot + 12); ctx.lineTo(x0 - 20, bot + 12); ctx.closePath(); ctx.fill();
    var lw = Math.max(5, w * (1 - o)), e = 11 * o;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x0 + lw, top, 5, bot - top); ctx.restore();
    kdQuad(x0, lw, top, bot, e, 0, 1, 0, 1, '#0e0a06'); kdQuad(x0, lw, top, bot, e, .02, .98, .006, .994, '#1c1c20');
    kdQuad(x0, lw, top, bot, e, .1, .9, .04, .38, '#2a2a30'); kdQuad(x0, lw, top, bot, e, .1, .9, .42, .96, '#2a2a30');
    kdQuad(x0, lw, top, bot, e, .02, .14, .006, .994, 'rgba(255,255,255,.08)'); kdQuad(x0, lw, top, bot, e, .3, .7, .075, .115, '#e0b060'); kdQuad(x0, lw, top, bot, e, .44, .56, .2, .24, '#e0b060'); kdQuad(x0, lw, top, bot, e, .78, .98, .45, .55, '#e0b060'); kdQuad(x0, lw, top, bot, e, .6, .98, .495, .515, '#fff0b0');
    ctx.fillStyle = '#e0b060'; for(var j = 0; j < 3; j++) ctx.fillRect(x0 - 1, top + 22 + j * ((bot - top - 60) / 2), 3, 14);
  }
  if(KD.bub > 0){
    var wob = Math.sin(KD.bub * 30) > 0 ? 1 : -1, ba = Math.min(1, KD.bub * 3);
    kdBubble(mid + wob, top - 26, 'Тук-тук-тук!', ba);
  }
}

