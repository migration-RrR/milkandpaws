/* ===================== КОФЕЙНЯ «МУРЛАБ»: СМЕНА БАРИСТА (phase = 'cafe') ===================== */
var CAFE = null;
var CF_ING = {E: {n: 'Эспрессо', ic: '☕', col: '#4a2814', top: '#b07a44', nx: 40}, W: {n: 'Вода', ic: '💧', col: '#a8d0e8', top: '#d8f0fa', nx: 74}, M: {n: 'Молоко', ic: '🥛', col: '#f2e8d4', top: '#fff8ea', nx: 108},
  F: {n: 'Пена', ic: '☁️', col: '#fffaf0', top: '#ffffff', nx: 142}, C: {n: 'Шоколад', ic: '🍫', col: '#5a2a18', top: '#7a3a22', nx: 176}, K: {n: 'Карамель', ic: '🍯', col: '#d89a30', top: '#f0b848', nx: 210}};
var CF_DRINKS = [
  {id: 'esp', n: 'Эспрессо', s: 'Эспр.', r: 'E', p: 12, lv: 0, d: 'Крепкий, короткий и быстрый. Только эспрессо.'},
  {id: 'ame', n: 'Американо', s: 'Американо', r: 'EW', p: 14, lv: 0, d: 'Эспрессо, разбавленный горячей водой.'},
  {id: 'cap', n: 'Капучино', s: 'Капучино', r: 'EMF', p: 20, lv: 1, d: 'Эспрессо, паровое молоко и густая пена сверху.'},
  {id: 'lat', n: 'Латте', s: 'Латте', r: 'EMM', p: 22, lv: 1, d: 'Эспрессо и много нежного молока.'},
  {id: 'fla', n: 'Флэт уайт', s: 'Флэт уайт', r: 'EEM', p: 24, lv: 2, d: 'Двойной эспрессо и немного молока.'},
  {id: 'mac', n: 'Макиато', s: 'Макиато', r: 'EF', p: 18, lv: 2, d: 'Эспрессо, «запятнанный» ложкой пены.'},
  {id: 'moc', n: 'Мокка', s: 'Мокка', r: 'ECMF', p: 28, lv: 3, d: 'Эспрессо, шоколад, молоко и пена.'},
  {id: 'cal', n: 'Карамельный латте', s: 'Кар. латте', r: 'EKMM', p: 30, lv: 3, d: 'Эспрессо, карамель и двойное молоко.'}
];
var CF_KS = [
  {f: '#eba85e', l: '#f6e2bc', d: '#c8782c', o: '#e0a050', p: 'striped', cl: '#5a7a96', cd: '#3e5a74', eye: '#3a9a50'},
  {f: '#8e949c', l: '#c8ccd0', d: '#5e646c', o: '#b0b4bc', p: 'striped', cl: '#a8486a', cd: '#7a3050', eye: '#d8a838'},
  {f: '#f4f1ea', l: '#fffaf0', d: '#d6d0c2', o: '#e8e0d0', p: 'solid', cl: '#3a8a7a', cd: '#2a6a5c', eye: '#4a8ad8'},
  {f: '#2a2a2f', l: '#3c3c45', d: '#16161b', o: '#3a3a44', p: 'solid', cl: '#c8603a', cd: '#984828', eye: '#e8c030'},
  {f: '#8a5a38', l: '#c9a27a', d: '#5e3a22', o: '#a87848', p: 'striped', cl: '#6a5a9a', cd: '#4c3e7a', eye: '#5ab06a'},
  {f: '#f2dfb8', l: '#fbf1da', d: '#d8bc84', o: '#e8d0a0', p: 'solid', cl: '#8a9a3a', cd: '#667426', eye: '#4a9ad0'}
];
function cfStyle(){
  if(document.getElementById('cfcss')) return;
  var st = document.createElement('style'); st.id = 'cfcss';
  st.textContent = [
    '@keyframes cfhint{from{box-shadow:0 3px 0 #05090d,0 0 0 rgba(255,208,112,0)}to{box-shadow:0 3px 0 #05090d,0 0 16px rgba(255,208,112,.95)}}',
    '@keyframes cfgo{from{box-shadow:0 3px 0 #05090d,0 0 0 rgba(122,224,168,0)}to{box-shadow:0 3px 0 #05090d,0 0 18px rgba(122,224,168,.95)}}',
    '#cfui{position:absolute;left:0;right:0;bottom:0;padding:.9em .7em .9em;z-index:24;display:none;pointer-events:auto;background:linear-gradient(rgba(8,14,20,0),rgba(8,14,20,.94) 26%)}',
    '#cfui .cfg{display:grid;grid-template-columns:repeat(3,1fr);gap:.45em}',
    '#cfui .cfb{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.1em;padding:.4em .2em .45em;border-radius:12px;border:1px solid #3a5a70;border-bottom:4px solid var(--c,#3a5a70);background:linear-gradient(#1f3242,#121e29);color:#d8f0f8;font:bold .8em var(--serif);letter-spacing:.5px;box-shadow:0 3px 0 #05090d,inset 0 1px 0 rgba(120,220,255,.18);touch-action:manipulation;cursor:pointer}',
    '#cfui .cfb b{font-size:1.8em;line-height:1.1}',
    '#cfui .cfb:active{transform:translateY(2px);box-shadow:none}',
    '#cfui .cfb.hint{border-color:#ffd070;animation:cfhint .6s infinite alternate}',
    '#cfui .cfa{display:grid;grid-template-columns:1fr 1fr 1.5fr;gap:.45em;margin-top:.45em}',
    '#cfui .cfa .cfb{flex-direction:row;gap:.4em;font-size:.8em;padding:.7em .3em;border-bottom-width:1px}',
    '#cfui .cfb.go{background:linear-gradient(#2f8a5a,#1c5a3a);border-color:#7ae0a8;color:#eafff2}',
    '#cfui .cfb.go.ready{animation:cfgo .6s infinite alternate}'
  ].join('');
  document.head.appendChild(st);
}
function cfAvail(){ var lv = Math.min(3, CF().shifts); return CF_DRINKS.filter(function(d){ return d.lv <= lv; }); }
function cfHints(){ return true; }
function cfDrink(id){ for(var i = 0; i < CF_DRINKS.length; i++) if(CF_DRINKS[i].id === id) return CF_DRINKS[i]; return CF_DRINKS[0]; }
function cfRecipeIcons(r){ return r.split('').map(function(ch){ return CF_ING[ch].ic; }).join(' → '); }
function cafeArrive(walked, carLate, c0){
  if(c0 == null) c0 = game.clock;
  game.shift = 0; game.clock = walked ? Math.min(c0 + WALK_MIN, 1499) : (carLate ? Math.min(c0 + 10, 1499) : BUS_ARR); game.late = false;
  tamSync();
  if(walked){ homeInit(); var nn = game.needs; nn.fatigue = cl01(nn.fatigue + 22); nn.thirst = cl01(nn.thirst + 8); nn.hunger = cl01(nn.hunger + 4); }
  save(); startCafe(walked || carLate);
}
function startCafe(late){
  var c = CF(), lv = Math.min(3, c.shifts), N = Math.min(14, 10 + c.shifts * 2), av = cfAvail(), nw = CF_DRINKS.filter(function(d){ return d.lv === lv; }), q = [], i;
  game.phase = 'cafe'; game.pendingHome = false; exHideUI(); exPanel(''); cfStyle(); nbStyle(); topBar();
  if(c.shifts === 0) nw.forEach(function(d){ q.push({id: d.id, guided: true}); });
  while(q.length < N){ var d = av[Math.floor(Math.random() * av.length)]; if(c.shifts > 0 && q.length && q[q.length - 1].id === d.id && av.length > 1) continue; q.push({id: d.id, guided: false}); }
  CAFE = {stage: 'lesson', t: 0, fade: 1, N: N, q: q, qi: 0, done: 0, ok: 0, lost: 0, bad: 0, tips: 0, earn: 0, patSum: 0, cust: null, gap: .4, paused: false, late: !!late, nw: nw, fx: [],
    cup: {layers: [], bad: false, x: CF_ING.E.nx, tx: CF_ING.E.nx, pour: null, serve: null}, ks: 0, lesson: 0};
  cfBuildUI(); cfLessons();
}
function cfBuildUI(){
  var u = $('cfui');
  if(!u){ u = document.createElement('div'); u.id = 'cfui'; $('ui').appendChild(u); }
  var ks = ['E', 'W', 'M', 'F', 'C', 'K'];
  u.innerHTML = '<div class="cfg">' + ks.map(function(k){ return '<button class="cfb" data-ing="' + k + '" style="--c:' + CF_ING[k].top + '"><b>' + CF_ING[k].ic + '</b>' + CF_ING[k].n + '</button>'; }).join('') + '</div>'
    + '<div class="cfa"><button class="cfb" id="cftrash"><b style="font-size:1.3em">🗑</b>Сброс</button><button class="cfb" id="cfbook"><b style="font-size:1.3em">📖</b>Рецепты</button><button class="cfb go" id="cfgo"><b style="font-size:1.3em">✅</b>ПОДАТЬ</button></div>';
  u.querySelectorAll('[data-ing]').forEach(function(b){ b.onclick = function(){ au(); cfPress(b.getAttribute('data-ing')); }; });
  $('cftrash').onclick = function(){ au(); sClick(); cfTrash(); };
  $('cfbook').onclick = function(){ au(); sClick(); cfBook(); };
  $('cfgo').onclick = function(){ au(); cfServe(); };
  u.style.display = 'none';
}
function cfLessons(){
  var S = CAFE, c = CF(), cards = [];
  if(c.shifts > 0){ exPanel(''); S.stage = 'play'; $('cfui').style.display = 'block'; return; }
  if(c.shifts === 0){
    cards.push({w: 'НАСТАВНИК МУР-1', t: 'Добро пожаловать в «МУРЛАБ»! У нас всё автоматизировано, но кофе всё равно делают лапы. Я МУР-1, твой наставник.'});
    cards.push({w: 'НАСТАВНИК МУР-1', t: 'Справа у стойки — гость с заказом. Внизу — дозаторы: <b>☕ эспрессо, 💧 вода, 🥛 молоко, ☁️ пена, 🍫 шоколад, 🍯 карамель</b>. Нажимай их строго по рецепту.'});
    cards.push({w: 'НАСТАВНИК МУР-1', t: 'Собрал напиток — жми <b>✅ ПОДАТЬ</b>. Ошибся? <b>🗑 Сброс</b> выбросит чашку. Чем быстрее и точнее, тем больше чаевых. Улучшать кофейню не нужно: она уже на максимуме!'});
  }
  S.nw.forEach(function(d){ cards.push({w: c.shifts === 0 ? 'УРОК' : 'НОВЫЙ РЕЦЕПТ', t: '<b>' + d.n + '</b> · ' + d.p + ' ◈<br>' + d.d + '<br><span style="font-size:1.35em;letter-spacing:2px">' + cfRecipeIcons(d.r) + '</span><small>Подсвеченная кнопка подскажет следующий шаг.</small>'}); });
  if(!cards.length) cards.push({w: 'НАСТАВНИК МУР-1', t: 'Новая смена! Сегодня весь ассортимент: ' + cfAvail().length + ' напитков. Кнопка 📖 покажет рецепты.'});
  var i = 0;
  function show(){
    var cd = cards[i], last = i === cards.length - 1;
    exPanel(exHead(cd.w) + '<div class="tx">' + cd.t + '</div><button class="bt p" id="cflgo" style="display:block;width:100%">' + (last ? '☕ НАЧАТЬ СМЕНУ' : 'Дальше ▶') + '</button>');
    $('cflgo').onclick = function(){ au(); sClick(); if(last){ exPanel(''); S.stage = 'play'; $('cfui').style.display = 'block'; } else { i++; show(); } };
  }
  show();
}
function cfBook(){
  var S = CAFE; if(!S || S.stage !== 'play') return; S.paused = true;
  exPanel(exHead('РЕЦЕПТЫ') + '<div class="tx" style="font-size:.95em;line-height:1.5">' + cfAvail().map(function(d){ return '<div style="display:flex;justify-content:space-between;gap:.5em"><b>' + d.n + '</b><span>' + cfRecipeIcons(d.r) + '</span></div>'; }).join('') + '</div><button class="bt p" id="cfbclose" style="display:block;width:100%">Закрыть</button>');
  $('cfbclose').onclick = function(){ au(); sClick(); exPanel(''); S.paused = false; };
}
function cfNeed(){ var S = CAFE; if(!S || !S.cust) return ''; var r = cfDrink(S.cust.id).r; return S.cup.bad ? '' : (S.cup.layers.length < r.length ? r.charAt(S.cup.layers.length) : ''); }
function cfPress(ch){
  var S = CAFE; if(!S || S.stage !== 'play' || S.paused || !S.cust || S.cust.state !== 'wait') return; var cup = S.cup;
  if(cup.pour || cup.serve || cup.layers.length >= 5) return;
  cup.pour = {ch: ch, t: -.22, dur: .5}; cup.tx = CF_ING[ch].nx; sClick();
}
function cfTrash(){
  var S = CAFE; if(!S || S.stage !== 'play' || S.paused) return; var cup = S.cup; if(cup.pour || cup.serve || !cup.layers.length) return;
  S.fx.push({t: 0, x: cup.x, y: 280, txt: '🗑', v: 40}); cup.layers = []; cup.bad = false; tone(200, .12, 'sawtooth', .04); S.bad += (S.cust && !S.cust.guided) ? 1 : 0;
}
function cfServe(){
  var S = CAFE; if(!S || S.stage !== 'play' || S.paused || !S.cust || S.cust.state !== 'wait') return; var cup = S.cup; if(cup.pour || cup.serve) return;
  if(!cup.layers.length){ S.fx.push({t: 0, x: 140, y: 280, txt: 'Чашка пуста!', v: 30, col: '#ffd890'}); tone(220, .1, 'square', .04); return; }
  cup.serve = {t: 0, ok: !cup.bad && cup.layers.join('') === cfDrink(S.cust.id).r};
}
function cfFinishServe(ok){
  var S = CAFE, cu = S.cust, d = cfDrink(cu.id), frac = cu.guided ? 1 : Math.max(0, cu.pat / cu.pmax);
  if(ok){
    var base = d.p, pay = Math.round(base * (.75 + .35 * frac)), tip = frac > .6 ? Math.round(base * .25) : 0;
    S.earn += pay; S.tips += tip; S.ok++; S.patSum += frac; cu.state = 'happy'; cu.t = 0; cu.emo = frac > .6 ? '😻' : '😺';
    S.fx.push({t: 0, x: 292, y: 190, txt: '+' + (pay + tip) + ' ◈', v: 40, col: '#7ae0a8'}); tone(1046, .1, 'triangle', .06); setTimeout(function(){ tone(1568, .16, 'triangle', .06); }, 110);
  }else{
    S.bad++; S.lost++; cu.state = 'angry'; cu.t = 0; cu.emo = '😾'; S.fx.push({t: 0, x: 292, y: 190, txt: 'Не тот напиток!', v: 30, col: '#ff9a88'}); tone(160, .3, 'sawtooth', .06);
  }
  S.cup = {layers: [], bad: false, x: S.cup.x, tx: S.cup.x, pour: null, serve: null};
}
function updateCafe(dt){
  game.time += dt; if(evtT > 0){ evtT -= dt; if(evtT <= 0) $('evt').style.display = 'none'; }
  var S = CAFE; if(!S) return;
  S.t += dt; if(S.fade > 0) S.fade = Math.max(0, S.fade - 1.5 * dt);
  for(var i = S.fx.length - 1; i >= 0; i--){ S.fx[i].t += dt; if(S.fx[i].t > 1.2) S.fx.splice(i, 1); }
  if(S.stage !== 'play' || S.paused) return;
  var cup = S.cup;
  cup.x += (cup.tx - cup.x) * Math.min(1, dt * 14);
  if(cup.pour){
    var p = cup.pour; p.t += dt;
    if(p.t >= p.dur){
      var exp = cfDrink(S.cust ? S.cust.id : 'esp').r.charAt(cup.layers.length), good = (p.ch === exp) && !cup.bad;
      cup.layers.push(p.ch); if(p.ch !== exp) cup.bad = true; cup.pour = null;
      tone(good ? 760 + cup.layers.length * 90 : 190, .12, good ? 'triangle' : 'sawtooth', .05);
      if(!good && !(S.cust && S.cust.guided)) S.fx.push({t: 0, x: cup.x, y: 250, txt: 'Мимо!', v: 30, col: '#ff9a88'});
      if(!good && S.cust && S.cust.guided) S.fx.push({t: 0, x: cup.x, y: 250, txt: 'Не то! Жми 🗑', v: 30, col: '#ffd890'});
    }
  }
  if(cup.serve){
    var sv = cup.serve; sv.t += dt; cup.x += ((290 - 40) - cup.x) * Math.min(1, dt * 6); cup.tx = 250;
    if(sv.t > .55){ var ok = sv.ok; cup.serve = null; cfFinishServe(ok); }
  }
  // клиент
  var cu = S.cust;
  if(!cu){
    S.gap -= dt;
    if(S.gap <= 0 && S.qi < S.N){
      var o = S.q[S.qi++], k = CF_KS[Math.floor(Math.random() * CF_KS.length)], acc = [null, 'scarf', 'cap', 'glasses', null][Math.floor(Math.random() * 5)];
      var pm = Math.max(18, 36 - CF().shifts * 2.5);
      S.cust = {id: o.id, guided: o.guided, k: Object.assign({a: acc, ac: ['#e8789a', '#4ae0e8', '#ffb040', '#7ae0a8'][Math.floor(Math.random() * 4)]}, k), x: 420, state: 'arrive', t: 0, pat: pm, pmax: pm, ph: Math.random() * 6, emo: ''};
    }
  }else{
    cu.t += dt;
    if(cu.state === 'arrive'){ cu.x += (292 - cu.x) * Math.min(1, dt * 5); if(Math.abs(cu.x - 292) < 2){ cu.x = 292; cu.state = 'wait'; cu.t = 0; tone(660, .08, 'sine', .04); } }
    else if(cu.state === 'wait'){ if(!cu.guided){ cu.pat -= dt; if(cu.pat <= 0){ cu.state = 'angry'; cu.t = 0; cu.emo = '😾'; S.lost++; S.fx.push({t: 0, x: 292, y: 190, txt: 'Устал ждать!', v: 30, col: '#ff9a88'}); S.cup = {layers: [], bad: false, x: cup.x, tx: cup.x, pour: null, serve: null}; tone(180, .3, 'sawtooth', .05); } } }
    else if(cu.state === 'happy' || cu.state === 'angry'){ if(cu.t > .9){ cu.state = 'leave'; cu.t = 0; } }
    else if(cu.state === 'leave'){ cu.x += 320 * dt; if(cu.x > 430){ S.cust = null; S.done++; S.gap = .7; if(S.done >= S.N) cfEnd(); } }
  }
}
function cfEnd(){
  var S = CAFE, c = CF(); S.stage = 'end'; $('cfui').style.display = 'none';
  var avg = S.ok ? S.patSum / S.ok : 0, score = S.ok / S.N * 3.4 + avg * 1.6, stars = Math.max(1, Math.min(5, Math.round(score))), gross = S.earn + S.tips, latePen = S.late ? Math.round(gross * .1) : 0, net = Math.max(0, gross - latePen);
  c.wage += net; c.shifts++; game.lastEarn = net; S.stars = stars; S.net = net; save();
  var rows = [['Обслужено', S.ok + ' / ' + S.N], ['Ошибки и потери', S.lost], ['Заработок', '+' + S.earn + ' ◈'], ['Чаевые', '+' + S.tips + ' ◈']].concat(latePen ? [['Опоздание (−10%)', '−' + latePen + ' ◈']] : []);
  var h = exHead('КОНЕЦ СМЕНЫ · МУРЛАБ') + '<div style="text-align:center;font-size:1.5em;letter-spacing:4px;color:#ffd890;margin:.1em 0 .3em">' + '★'.repeat(stars) + '☆'.repeat(5 - stars) + '</div>';
  rows.forEach(function(r){ h += '<div style="display:flex;justify-content:space-between;padding:.12em 0;border-bottom:1px solid rgba(216,176,104,.18)"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; });
  h += '<div style="margin:.5em 0 .3em;padding:.5em .6em;border-radius:8px;background:rgba(74,224,232,.1);border:1px solid rgba(74,224,232,.35);font-size:.95em">💰 Начислено в зарплату: <b>+' + net + ' ◈</b><br>Накоплено к выплате: <b>' + c.wage + ' ◈</b> · выплата в воскресенье (день ' + nextPayDay() + ')</div>';
  h += '<button class="bt p" id="cfdone" style="display:block;width:100%">' + (byCar() ? '🚗 ДОМОЙ' : '🚌 НА АВТОБУС') + '</button>';
  exPanel(h); tone(880, .12, 'triangle', .05);
  $('cfdone').onclick = function(){ au(); sClick(); exPanel(''); $('cfui').style.display = 'none'; CAFE = null; homeInit(); needsAfterShift(); game.clock = 18 * 60 + 30; game.homeReady = false; game.pendingHome = true; save(); leaveBar(); };
}

/* ---------- графика кофейни ---------- */
function cfCup(x, y, S, glow){
  var cup = S.cup, lh = 14, w0 = 46, w1 = 38, h = 70, i;
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y + 2, 26, 5, 0, 0, 7); ctx.fill();
  if(glow){ GL(x, y - 34, 60, .5, '122,224,168'); }
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w0 / 2, y - h); ctx.lineTo(x + w0 / 2, y - h); ctx.lineTo(x + w1 / 2, y); ctx.lineTo(x - w1 / 2, y); ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgba(200,236,250,.12)'; ctx.fillRect(x - 30, y - h, 60, h);
  var lyr = cup.layers.slice(), pr = cup.pour && cup.pour.t > 0 ? Math.min(1, cup.pour.t / cup.pour.dur) : 0;
  for(i = 0; i < lyr.length; i++){ var I = CF_ING[lyr[i]]; ctx.fillStyle = cup.bad && i >= 0 && false ? '#a03030' : I.col; ctx.fillRect(x - 30, y - (i + 1) * lh, 60, lh); ctx.fillStyle = I.top; ctx.fillRect(x - 30, y - (i + 1) * lh, 60, 2.5); if(lyr[i] === 'F'){ ctx.fillStyle = 'rgba(255,255,255,.8)'; for(var b = 0; b < 4; b++){ ctx.beginPath(); ctx.arc(x - 16 + b * 11, y - i * lh - 6, 2.4, 0, 7); ctx.fill(); } } }
  if(cup.pour && pr > 0){ var P = CF_ING[cup.pour.ch]; ctx.fillStyle = P.col; ctx.fillRect(x - 30, y - (lyr.length) * lh - lh * pr, 60, lh * pr); ctx.fillStyle = P.top; ctx.fillRect(x - 30, y - lyr.length * lh - lh * pr, 60, 2.5); }
  ctx.restore();
  ctx.strokeStyle = cup.bad ? 'rgba(255,100,80,.95)' : 'rgba(210,240,255,.85)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - w0 / 2, y - h); ctx.lineTo(x - w1 / 2, y); ctx.lineTo(x + w1 / 2, y); ctx.lineTo(x + w0 / 2, y - h); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w0 / 2 + 5, y - h + 6); ctx.lineTo(x - w1 / 2 + 5, y - 8); ctx.stroke();
  ctx.strokeStyle = 'rgba(210,240,255,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + w0 / 2 + 3, y - h / 2 - 2, 11, -1.2, 1.2); ctx.stroke();
}
function cfTank(k, x){
  var I = CF_ING[k];
  ctx.fillStyle = '#0c1620'; rr(x - 14, 138, 28, 62, 6); ctx.fill(); ctx.fillStyle = I.col; rr(x - 11, 160, 22, 37, 4); ctx.fill(); ctx.fillStyle = I.top; ctx.fillRect(x - 11, 160, 22, 3); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x - 8, 142, 3, 52);
  ctx.strokeStyle = 'rgba(74,224,232,.55)'; ctx.lineWidth = 1.2; rr(x - 14, 138, 28, 62, 6); ctx.stroke(); ctx.font = '16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(I.ic, x, 150);
}
function cfCustomer(S, t){
  var cu = S.cust; if(!cu) return;
  var bob = cu.state === 'leave' ? Math.sin(t * 14) * 2 : 0;
  ctx.save(); ctx.translate(cu.x, 356 + bob); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, 4, 42, 8, 0, 0, 7); ctx.fill(); ctx.scale(-1.75, 1.75); smCatFig(cu.k, t, cu.ph, cu.state === 'arrive' || cu.state === 'leave', {}); ctx.restore();
}
function cfTicket(S, t){
  var cu = S.cust; if(!cu || cu.state === 'arrive' || cu.state === 'leave') return; var d = cfDrink(cu.id);
  var x = 232, y = 50, w = 120, h = 74;
  ctx.fillStyle = 'rgba(8,16,24,.9)'; rr(x, y + 4, w, h, 10); ctx.fill(); ctx.strokeStyle = '#4ae0e8'; ctx.lineWidth = 1.5; rr(x, y + 4, w, h, 10); ctx.stroke(); ctx.fillStyle = '#4ae0e8'; ctx.beginPath(); ctx.moveTo(x + 76, y + h + 3); ctx.lineTo(x + 90, y + h + 3); ctx.lineTo(x + 84, y + h + 12); ctx.fill();
  TX('ЗАКАЗ', x + w / 2, y + 16, 10, '#8fb8c8'); TX(d.n.length > 12 ? d.s : d.n, x + w / 2, y + 34, 12, '#ffd890');
  if(cfHints() || cu.guided){ var r = d.r, cw = 17, x0 = x + w / 2 - r.length * cw / 2 + cw / 2; ctx.font = '14px sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; for(var i = 0; i < r.length; i++){ var done = i < S.cup.layers.length && !S.cup.bad; ctx.globalAlpha = done ? .35 : 1; ctx.fillStyle = '#fff'; ctx.fillText(CF_ING[r.charAt(i)].ic, x0 + i * cw, y + 56); ctx.globalAlpha = 1; } }
  else TX('рецепт: 📖', x + w / 2, y + 56, 10, '#8fb8c8');
  if(!cu.guided && cu.state === 'wait'){ var pf = Math.max(0, cu.pat / cu.pmax); ctx.fillStyle = '#05090d'; rr(x + 10, y + h - 6, w - 20, 7, 3); ctx.fill(); ctx.fillStyle = pf > .5 ? '#7ae0a8' : (pf > .25 ? '#ffd070' : '#ff7a60'); rr(x + 10, y + h - 6, Math.max(4, (w - 20) * pf), 7, 3); ctx.fill(); }
  else if(cu.guided){ TX('обучение', x + w / 2, y + h - 3, 10, '#7ae0a8'); }
}
function renderCafe(){
  var S = CAFE; if(!S){ ctx.fillStyle = '#0a1016'; ctx.fillRect(0, 0, W, H); return; }
  var t = game.time, i, j;
  var g = ctx.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#141f2b'); g.addColorStop(1, '#27394b'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 330);
  ctx.strokeStyle = 'rgba(74,224,232,.09)'; ctx.lineWidth = 1; for(i = 0; i < 12; i++) for(j = 0; j < 8; j++){ var hx = i * 34 + (j % 2) * 17, hy = j * 30 + 10; ctx.beginPath(); for(var k = 0; k < 6; k++){ var a = k * Math.PI / 3 + Math.PI / 6; ctx.lineTo(hx + Math.cos(a) * 16, hy + Math.sin(a) * 16); } ctx.closePath(); ctx.stroke(); }
  R('#4ae0e8', 0, 40, W, 2); R('rgba(74,224,232,.28)', 0, 42, W, 7);
  // меню-голограмма
  var av = cfAvail(); ctx.fillStyle = 'rgba(10,24,34,.82)'; rr(12, 54, 208, 74, 8); ctx.fill(); ctx.strokeStyle = 'rgba(74,224,232,.7)'; ctx.lineWidth = 1.2; rr(12, 54, 208, 74, 8); ctx.stroke(); TX('МЕНЮ · МУРЛАБ', 116, 66, 10, '#4ae0e8');
  av.slice(0, 8).forEach(function(d, n){ var cx = 22 + Math.floor(n / 4) * 100, cy = 82 + (n % 4) * 12; TX(d.s, cx, cy, 10, '#cfe8f0', 'left'); TX(String(d.p), cx + 92, cy, 10, '#ffb040', 'right'); });
  // оборудование: резервуары и рейка дозаторов
  ['E', 'W', 'M', 'F', 'C', 'K'].forEach(function(k){ cfTank(k, CF_ING[k].nx); });
  ctx.fillStyle = '#c4d2dc'; rr(22, 200, 206, 16, 5); ctx.fill(); R('rgba(255,255,255,.55)', 24, 202, 202, 2); ctx.fillStyle = '#0c1620'; ctx.fillRect(22, 214, 206, 3);
  ['E', 'W', 'M', 'F', 'C', 'K'].forEach(function(k){ var x = CF_ING[k].nx, on = S.cup.pour && S.cup.pour.ch === k && S.cup.pour.t > 0; ctx.fillStyle = '#8aa0b0'; ctx.fillRect(x - 3, 216, 6, 16); ctx.fillStyle = on ? CF_ING[k].top : '#4a5a68'; ctx.fillRect(x - 4, 230, 8, 5); R(on ? '#4ae0e8' : 'rgba(74,224,232,.4)', x - 9, 205, 18, 2); });
  // клиент (за стойкой)
  GL(292, 250, 120, .1, '74,224,232'); cfCustomer(S, t);
  // стойка
  var cg = ctx.createLinearGradient(0, 320, 0, 336); cg.addColorStop(0, '#f2f6f8'); cg.addColorStop(1, '#b8c8d2'); ctx.fillStyle = cg; ctx.fillRect(0, 320, W, 14); R('rgba(255,255,255,.8)', 0, 320, W, 2);
  var fg = ctx.createLinearGradient(0, 334, 0, H); fg.addColorStop(0, '#2a3c4c'); fg.addColorStop(1, '#0f1820'); ctx.fillStyle = fg; ctx.fillRect(0, 334, W, H - 334); R('#4ae0e8', 0, 334, W, 3); R('rgba(74,224,232,.25)', 0, 337, W, 12);
  ctx.strokeStyle = 'rgba(74,224,232,.18)'; ctx.lineWidth = 1; for(i = 0; i < 7; i++){ rr(8 + i * 52, 356, 44, 70, 5); ctx.stroke(); }
  // чашка и поток
  var cup = S.cup, rdy = S.cust && !cup.bad && S.stage === 'play' && cup.layers.join('') === cfDrink(S.cust.id).r;
  if(cup.pour && cup.pour.t > 0){ var P = CF_ING[cup.pour.ch]; ctx.fillStyle = P.col; ctx.globalAlpha = .9; ctx.fillRect(cup.x - 2, 236, 4, 320 - 236 - 14 * cup.layers.length - 4); ctx.globalAlpha = 1; GL(cup.x, 322 - 14 * cup.layers.length - 14, 24, .3, '255,255,255'); }
  var showCup = S.stage === 'play' || S.stage === 'end'; if(showCup && S.cust) cfCup(cup.x, 322, S, rdy && !cup.serve);
  // заказ и подсказка
  cfTicket(S, t);
  if(S.cust && S.cust.emo && (S.cust.state === 'happy' || S.cust.state === 'angry')){ ctx.font = '34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(S.cust.emo, S.cust.x, 196 - Math.min(18, S.cust.t * 30)); }
  // шапка: прогресс смены и подсказка
  if(S.stage === 'play'){
    ctx.fillStyle = 'rgba(8,16,24,.75)'; rr(14, 352, 104, 20, 8); ctx.fill(); TX('ЗАКАЗ ' + Math.min(S.N, S.done + (S.cust ? 1 : 0)) + ' / ' + S.N, 66, 362, 10, '#8fb8c8');
    var nd = cfNeed(); if(S.cust && S.cust.guided && S.cust.state === 'wait'){ ctx.fillStyle = 'rgba(8,16,24,.85)'; rr(14, 380, 220, 26, 8); ctx.fill(); ctx.strokeStyle = '#ffd070'; ctx.lineWidth = 1; rr(14, 380, 220, 26, 8); ctx.stroke(); TX(nd ? 'Дальше: ' + CF_ING[nd].ic + ' ' + CF_ING[nd].n : (S.cup.bad ? 'Ошибка! Нажми 🗑 Сброс' : 'Готово! Жми ✅ ПОДАТЬ'), 124, 393, 10, '#ffd890'); }
  }
  // подсветка кнопки
  if(S.stage === 'play'){
    var btns = document.querySelectorAll('#cfui [data-ing]'), need = (S.cust && S.cust.guided && S.cust.state === 'wait' && !S.cup.pour) ? cfNeed() : '';
    for(i = 0; i < btns.length; i++){ var on = need && btns[i].getAttribute('data-ing') === need; if(on !== btns[i].classList.contains('hint')) btns[i].classList.toggle('hint', !!on); }
    var gb = $('cfgo'); if(gb){ var rd = !!rdy && !S.cup.serve; if(rd !== gb.classList.contains('ready')) gb.classList.toggle('ready', rd); }
  }
  S.fx.forEach(function(f){ ctx.save(); ctx.globalAlpha = Math.max(0, 1 - f.t / 1.2); TX(f.txt, f.x, f.y - f.t * f.v, 12, f.col || '#ffd890'); ctx.restore(); });
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 430); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if(S.fade > 0){ ctx.fillStyle = 'rgba(0,0,0,' + S.fade + ')'; ctx.fillRect(0, 0, W, H); }
}
function dCar(cx, gy, D, lights, cat, honk, nf){
  var i;
  ctx.save(); ctx.translate(cx, gy);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 2, 72, 7, 0, 0, 7); ctx.fill();
  if(lights){ var bg0 = ctx.createLinearGradient(66, 0, 290, 0); bg0.addColorStop(0, 'rgba(255,240,170,' + (.42 * (.4 + nf)) + ')'); bg0.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = bg0; ctx.beginPath(); ctx.moveTo(66, -18); ctx.lineTo(290, -48); ctx.lineTo(290, 10); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#16120e'; rr(-70, -42, 140, 38, 11); ctx.fill();
  ctx.fillStyle = '#c8503a'; rr(-68, -40, 136, 34, 10); ctx.fill();
  ctx.fillStyle = '#16120e'; ctx.beginPath(); ctx.moveTo(-42, -42); ctx.lineTo(-28, -68); ctx.lineTo(24, -68); ctx.lineTo(46, -42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a63c2a'; ctx.beginPath(); ctx.moveTo(-39, -42); ctx.lineTo(-26, -66); ctx.lineTo(22, -66); ctx.lineTo(42, -42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#9ad0e0'; ctx.beginPath(); ctx.moveTo(-34, -43); ctx.lineTo(-23, -62); ctx.lineTo(-3, -62); ctx.lineTo(-3, -43); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(2, -43); ctx.lineTo(2, -62); ctx.lineTo(20, -62); ctx.lineTo(37, -43); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-28, -58, 3, 12);
  R('#2f7a7a', -66, -22, 132, 4);
  ctx.fillStyle = lights ? '#fff4b0' : '#e8d890'; ctx.beginPath(); ctx.arc(64, -28, 5, 0, 7); ctx.fill(); ctx.fillStyle = lights ? '#ff4040' : '#8a2a2a'; ctx.fillRect(-68, -32, 5, 9);
  if(lights) GL(64, -28, 36, .5, '255,240,170');
  for(var k = 0; k < 2; k++){ var wx = k ? 40 : -40; ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(wx, -5, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#9a9a9a'; ctx.beginPath(); ctx.arc(wx, -5, 6, 0, 7); ctx.fill(); ctx.strokeStyle = '#444'; ctx.lineWidth = 2; var wa = D / 12; ctx.beginPath(); ctx.moveTo(wx + Math.cos(wa) * 6, -5 + Math.sin(wa) * 6); ctx.lineTo(wx - Math.cos(wa) * 6, -5 - Math.sin(wa) * 6); ctx.stroke(); }
  if(honk > 0){ ctx.strokeStyle = 'rgba(255,230,140,' + Math.min(1, honk * 2) + ')'; ctx.lineWidth = 2; for(i = 0; i < 3; i++){ ctx.beginPath(); ctx.arc(30, -76, 10 + i * 8 + (1 - honk) * 8, -2.3, -.8); ctx.stroke(); } smt('БИ-БИП!', 30, -102, 12, '#ffe8a0'); }
  ctx.restore();
}

