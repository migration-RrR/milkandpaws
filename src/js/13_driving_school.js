/* ---- экзамен в автошколе: отдельная сцена (phase = 'exam') ---- */
['light', 'stop', 'walk', 's40', 'belt', 'amb', 'blink', 'sleep', 'dist', 'rain'].forEach(function(k, i){ LIC_Q[i][3] = k; });
var EX = null, EX_DUR = 24, EX_SP = 300, EX_X0 = 45, EX_LW = 90;
function exAdd(m){ addMin(Math.max(0, Math.min(m, 1499 - game.clock))); }
function nbStyle(){
  if(document.getElementById('nbcss')) return;
  var st = document.createElement('style'); st.id = 'nbcss';
  st.textContent = [
    '.nbx{position:relative;margin-top:.9em;background:linear-gradient(#2c1e12,#140d08);border:2px solid #b38a4a;border-radius:12px;box-shadow:0 0 0 3px #0a0705,0 10px 30px rgba(0,0,0,.75),inset 0 0 0 1px rgba(240,216,152,.22),inset 0 0 24px rgba(0,0,0,.45);padding:1.3em 1em .9em;text-align:left;color:#f5e6c8;font-family:var(--serif);animation:rise .22s ease-out both}',
    '.nbx .tag{position:absolute;top:-.95em;left:.9em;background:linear-gradient(#f0b870,#c47c30);color:#2a1608;font:bold .82em var(--serif);padding:.22em .85em;border-radius:4px;letter-spacing:2px;box-shadow:0 2px 0 #0a0705,0 0 0 1px #5a3512}',
    '.nbx .tx{line-height:1.45;font-size:1.05em;margin:.15em 0 .75em}',
    '.nbx .tx b{color:#ffd890}',
    '.nbx .tx small{display:block;margin-top:.5em;opacity:.8;font-size:.82em;line-height:1.35}',
    '.nbx .pips{position:absolute;top:-.6em;right:.9em;display:flex;gap:.3em;background:#140d08;border:1px solid #8a6a34;border-radius:99px;padding:.22em .6em}',
    '.nbx .pips i{display:block;width:.62em;height:.62em;border-radius:50%;background:#3a2a1a;border:1px solid #6a4a28}',
    '.nbx .pips i.ok{background:#6cc060;border-color:#b8f0a8;box-shadow:0 0 6px #6cc060}',
    '.nbx .pips i.no{background:#d85a48;border-color:#ffb0a0;box-shadow:0 0 6px #d85a48}',
    '.nbx .pips i.cur{background:#f0c070;border-color:#fff0c0;animation:tamblink .7s infinite alternate}',
    '.nbx .opt{display:flex;align-items:center;gap:.7em;width:100%;margin:.4em 0;text-align:left;font-size:1.02em;letter-spacing:0;padding:.55em .7em;line-height:1.25;font-family:var(--serif);border-radius:9px;transition:background .15s,border-color .15s,opacity .2s}',
    '.nbx .opt em{flex:none;width:1.7em;height:1.7em;border-radius:50%;border:1px solid #c89a54;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:.9em;color:#ffd890;background:#2a1a0e}',
    '.nbx .opt.ok{background:linear-gradient(#36723a,#235026)!important;border-color:#8ad07a!important;color:#e8ffe0!important}',
    '.nbx .opt.no{background:linear-gradient(#7a2c24,#511c18)!important;border-color:#e0806c!important;color:#ffe4de!important}',
    '.nbx .opt.dim{opacity:.45}',
    '.nbx .res{text-align:center;font-size:1.5em;font-weight:bold;letter-spacing:3px;margin:.1em 0 .3em;text-shadow:0 2px 0 #000}'
  ].join('');
  document.head.appendChild(st);
}
function exPanel(html){
  nbStyle();
  var p = $('exui');
  if(!p){ p = document.createElement('div'); p.id = 'exui'; p.style.cssText = 'position:absolute;left:0;right:0;bottom:0;padding:.8em .8em 1em;z-index:25;display:none;pointer-events:auto'; $('ui').appendChild(p); }
  if(!html){ p.style.display = 'none'; p.innerHTML = ''; return p; }
  p.innerHTML = '<div class="nbx">' + html + '</div>'; p.style.display = 'block'; return p;
}
function exHead(t){ return '<div class="tag">' + t + '</div>'; }
function exPips(e){ var h = '<div class="pips">'; for(var i = 0; i < 5; i++){ var c = i < e.res.length ? (e.res[i] ? 'ok' : 'no') : (i === e.qi ? 'cur' : ''); h += '<i class="' + c + '"></i>'; } return h + '</div>'; }
function exHideUI(){
  sumEl.classList.add('hid'); shopEl.classList.add('hid'); shopEl.classList.remove('loc'); titleEl.classList.add('hid'); $('carmenu').style.display = 'none';
  $('homeui').style.display = 'none'; $('hud').style.display = 'none'; $('hint').style.display = 'none';
  ['talk', 'hold', 'bdoc', 'bsnack', 'bmod'].forEach(function(id){ var e = $(id); if(e) e.style.display = 'none'; }); trayEl.style.display = 'none';
  var ph = $('phov'); if(ph) ph.style.display = 'none';
}
function licStart(){
  var l = LIC(); HM.dir = 0;
  if(licFee()){
    if(game.money < LIC_FEE){ sayHm('Пересдача стоит ' + LIC_FEE + ' ◈, а в кармане ' + game.money + '.', 4); tone(180, .15, 'sawtooth'); return; }
    game.money -= LIC_FEE; topBar();
  }
  l.tries++; save();
  HM.fade = 0; HM.fadeTo = 1; HM.fadeCb = function(){ $('homeui').style.display = 'none'; enterExam(); };
}
function enterExam(){
  exAdd(40);
  game.phase = 'exam'; game.pendingHome = false;
  exHideUI();
  EX = {stage: 'front', scene: 'front', t: 0, fade: 1, q: [], qi: 0, ok: 0, res: [], hits: 0, lane: 1, px: EX_X0 + EX_LW * 1.5, obs: [], spawn: 1, dt: 0, cd: 3, off: 0, sc: 0, flash: 0, shake: 0, react: null, rt: 0, lock: false, icon: '', pass: false, spk: []};
  for(var i = 0; i < 46; i++) EX.spk.push({x: EX_X0 + 8 + Math.random() * 254, y: Math.random() * H, s: 1 + Math.random() * 1.6});
  exPanel(''); topBar();
}
function exIntro(){
  EX.stage = 'intro'; EX.scene = 'class';
  exPanel(exHead('ИНСТРУКТОР') + '<div class="tx">«Добро пожаловать в «Усатый водитель»! Это попытка № ' + LIC().tries + '. Сначала <b>5 вопросов</b> по правилам: нужно ответить верно минимум на <b>4</b>. Потом сядешь за руль. Готов?»</div><button class="bt p" id="exgo" style="display:block;width:100%">НАЧАТЬ ЭКЗАМЕН</button>');
  $('exgo').onclick = function(){ au(); sClick(); exTheory(); };
}
function exTheory(){ EX.stage = 'theory'; EX.q = licShuffle(LIC_Q).slice(0, 5); EX.qi = 0; EX.ok = 0; EX.res = []; exAsk(); }
function exAsk(){
  var e = EX;
  if(e.qi >= 5){
    e.icon = '';
    if(e.ok >= 4) exDriveIntro();
    else exResult(false, 'Вопросы: верно ' + e.ok + ' из 5, нужно минимум 4. До вождения не допустили.');
    return;
  }
  var q = e.q[e.qi], opts = licShuffle([{t: q[1], c: true}, {t: q[2][0], c: false}, {t: q[2][1], c: false}]), L = ['А', 'Б', 'В'];
  e.icon = q[3] || ''; e.lock = false;
  var h = exHead('ВОПРОС ' + (e.qi + 1) + ' ИЗ 5') + exPips(e) + '<div class="tx">' + q[0] + '</div>';
  opts.forEach(function(o, k){ h += '<button class="bt opt" data-k="' + k + '"><em>' + L[k] + '</em><span>' + o.t + '</span></button>'; });
  var bs = exPanel(h).querySelectorAll('[data-k]');
  for(var j = 0; j < bs.length; j++){ (function(b){ b.onclick = function(){
    if(e.lock || EX !== e) return; e.lock = true; au(); sClick();
    var k = parseInt(b.getAttribute('data-k'), 10), c = opts[k].c; if(c) e.ok++; e.res.push(c);
    tone(c ? 900 : 200, .1, c ? 'triangle' : 'sawtooth', .05); if(c) setTimeout(function(){ tone(1180, .1, 'triangle', .05); }, 90);
    for(var m = 0; m < bs.length; m++){ var oc = opts[parseInt(bs[m].getAttribute('data-k'), 10)].c; if(oc) bs[m].classList.add('ok'); else if(bs[m] === b) bs[m].classList.add('no'); else bs[m].classList.add('dim'); }
    e.react = {ok: c, t: 0}; e.qi++;
    setTimeout(function(){ if(EX === e) exAsk(); }, 1150);
  }; })(bs[j]); }
}
function exSnow(n){
  var t = game.time; ctx.fillStyle = 'rgba(255,255,255,.85)';
  for(var i = 0; i < n; i++){ var x = (((i * 97) % W) + Math.sin(t * .8 + i) * 12 + W) % W, y = (((i * 53) % H) + t * (28 + (i % 4) * 14)) % H, s = 1 + (i % 3) * .7; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
}
var EX_TRK = null, EX_SEGL = 200, EX_RW = 2000, EX_DRAW = 85, EX_CH = 1000, EX_D = .84, EX_SPD = 4400, EX_HY = 235, exKL = false, exKR = false, exPD = false;
function exBuildTrack(){
  var S = [], n = 0, real = 0, secs = [
    ['Старт: поехали прямо', 55, 0, 0, 0], ['Плавный поворот направо', 110, 2.4, 0, 0], ['Плавный поворот налево', 110, -2.8, 0, 0],
    ['Горка: подъём и спуск', 170, 0, 3000, 0], ['Змейка: повороты влево и вправо', 56, 3.4, 0, 0], ['Змейка: повороты влево и вправо', 56, -3.4, 0, 0],
    ['Змейка: повороты влево и вправо', 56, 3.4, 0, 0], ['Змейка: повороты влево и вправо', 56, -3.4, 0, 0],
    ['Конусы: объезжай змейкой', 220, 0, 0, 1], ['Горка и правый поворот', 150, 2.6, 2400, 0], ['Финишная прямая', 70, 0, 0, 0]
  ];
  secs.forEach(function(c){ real += c[1]; }); secs.push(['', 130, 0, 0, 0]);
  var TH = ['v','v','f','f','f','f','f','f','v','f','v','f'], BL = ['СТАРТ','ПОВОРОТ','ПОВОРОТ','ГОРКА','ЗМЕЙКА','','','','КОНУСЫ','ГОРКА','ФИНИШ',''];
  secs.forEach(function(c, si){
    for(var k = 0; k < c[1]; k++){
      var f = Math.min(1, k / (c[1] * .3), (c[1] - 1 - k) / (c[1] * .3)); f = f * f * (3 - 2 * f);
      var sg = {i: n, curve: c[2] * f, y: c[3] * (1 - Math.cos(2 * Math.PI * k / c[1])) / 2, sp: [], slalom: !!c[4], name: c[0], sec: si};
      if(n % 7 === 0) sg.sp.push({k: 'tree', o: -(1.55 + ((n * 37) % 11) / 5), s: .85 + ((n * 13) % 5) / 14});
      if(n % 7 === 3) sg.sp.push({k: 'tree', o: 1.55 + ((n * 53) % 11) / 5, s: .85 + ((n * 17) % 5) / 14});
      if(n % 22 === 5) sg.sp.push({k: 'pole', o: -1.3}); if(n % 22 === 16) sg.sp.push({k: 'pole', o: 1.3});
      if(n % 90 === 30) sg.sp.push({k: 'sign', o: 1.4});
      if(TH[si] === 'v'){ if(n % 14 === 4) sg.sp.push({k: 'house', o: (n % 28 < 14 ? -1 : 1) * (2.3 + ((n * 7) % 5) / 6), v: (n * 5) % 3}); if(n % 12 === 2) sg.sp.push({k: 'lamp', o: (n % 24 < 12 ? -1 : 1) * 1.28}); }
      else if(n % 3 === 1) sg.sp.push({k: 'tree', o: (n % 2 ? 1 : -1) * (1.4 + ((n * 29) % 13) / 4), s: .8 + ((n * 11) % 6) / 12});
      if(n % 6 === 0){ sg.sp.push({k: 'post', o: -1.12}); sg.sp.push({k: 'post', o: 1.12}); }
      if(Math.abs(c[2]) > 1.6 && Math.abs(sg.curve) > 1 && n % 5 === 0) sg.sp.push({k: 'chev', o: c[2] > 0 ? -1.32 : 1.32, d: c[2] > 0 ? 1 : -1});
      if(k === 4 && BL[si]) sg.sp.push({k: 'board', o: 1.5, t: BL[si]});
      if(c[4] && k >= 24 && (k - 24) % 30 === 0) sg.sp.push({k: 'cone', o: ((k - 24) / 30) % 2 ? -.5 : .5, hit: false});
      S.push(sg); n++;
    }
  });
  S.fin = real - 12; S[S.fin].sp.push({k: 'gate', o: 0}); EX_TRK = S;
}
function exDriveIntro(){
  EX.stage = 'intro2';
  exPanel(exHead('ТЕОРИЯ СДАНА') + '<div class="tx">«Отлично! Теперь вождение по настоящей трассе: плавные повороты, горка, змейка из поворотов и конусы. Держись своей (правой) полосы, не съезжай на обочину и не сбивай конусы. Три ошибки — и экзамен не сдан.»<small>Руль: зажми экран слева или справа (чем дальше от центра, тем сильнее поворот) или стрелки / A и D. Скорость постоянная.</small></div><button class="bt p" id="exgo" style="display:block;width:100%">ПОЕХАЛИ</button>');
  $('exgo').onclick = function(){ au(); sClick(); exPanel(''); var e = EX; if(!EX_TRK) exBuildTrack();
    e.stage = 'drive'; e.scene = 'road'; e.cd = 3; e.dt = 0; e.z = 0; e.px = .5; e.st = 0; e.tgt = 0; e.pt = 0; e.v = 0; e.hits = 0; e.flash = 0; e.shake = 0; e.inv = 0; e.opp = 0; e.bg = 0; e.err = null; e.msg = null; e.secIdx = -1; e.lastIdx = 0;
    EX_TRK.forEach(function(s){ s.sp.forEach(function(o){ if(o.k === 'cone') o.hit = false; }); }); };
}
function exMove(d){}
function exPt(ev){ var e = EX; if(!e || game.phase !== 'exam' || e.stage !== 'drive') return; var r = cv.getBoundingClientRect(); e.pt = Math.max(-1, Math.min(1, ((ev.clientX - r.left) / r.width * W - W / 2) / 100)); }
function examTap(ev){ exPD = true; exPt(ev); }
cv.addEventListener('pointermove', function(ev){ if(exPD) exPt(ev); });
['pointerup', 'pointercancel'].forEach(function(n){ cv.addEventListener(n, function(){ exPD = false; if(EX) EX.pt = 0; }); });
window.addEventListener('keydown', function(ev){
  if(game.phase !== 'exam' || !EX || EX.stage !== 'drive') return; var k = ev.key;
  if(k === 'ArrowLeft' || k === 'a' || k === 'A'){ exKL = true; ev.preventDefault(); } else if(k === 'ArrowRight' || k === 'd' || k === 'D'){ exKR = true; ev.preventDefault(); }
});
window.addEventListener('keyup', function(ev){ var k = ev.key; if(k === 'ArrowLeft' || k === 'a' || k === 'A') exKL = false; else if(k === 'ArrowRight' || k === 'd' || k === 'D') exKR = false; });
function exErr(e, txt){
  if(e.inv > 0) return; e.hits++; e.inv = 1.6; e.flash = .4; e.shake = .35; e.err = {t: txt, k: 0}; tone(140, .25, 'sawtooth', .07); vib([60]);
}
function updateExam(dt){
  game.time += dt; if(evtT > 0){ evtT -= dt; if(evtT <= 0) $('evt').style.display = 'none'; }
  var e = EX; if(!e) return;
  e.t += dt; if(e.fade > 0) e.fade = Math.max(0, e.fade - 1.5 * dt);
  if(e.react){ e.react.t += dt; if(e.react.t > 1.3) e.react = null; }
  if(e.stage === 'front'){
    if(e.t > 3.0){ e.scene = 'class'; e.stage = 'intro'; e.fade = 1; e.t = 0; exIntro(); }
    return;
  }
  if(e.stage === 'result'){ e.rt += dt; return; }
  if(e.stage !== 'drive') return;
  var T = EX_TRK, key = (exKR ? 1 : 0) - (exKL ? 1 : 0);
  e.tgt = key || e.pt; e.st += (e.tgt - e.st) * Math.min(1, dt * 9);
  if(e.flash > 0) e.flash -= dt; if(e.shake > 0) e.shake -= dt; if(e.err){ e.err.k += dt; if(e.err.k > 1.8) e.err = null; } if(e.msg){ e.msg.k += dt; if(e.msg.k > 3) e.msg = null; }
  if(e.cd > 0){ e.cd -= dt; return; }
  e.dt += dt; e.inv -= dt; e.v = Math.min(1, e.v + dt * .45);
  var base = Math.floor(e.z / EX_SEGL), s0 = T[base] || T[T.length - 1];
  if(s0.sec !== e.secIdx){ e.secIdx = s0.sec; if(s0.name) e.msg = {t: s0.name, k: 0}; }
  e.z += EX_SPD * e.v * dt;
  e.px += e.st * 1.9 * e.v * dt - s0.curve * .16 * e.v * dt; e.bg += s0.curve * e.v * dt * 90;
  if(e.px > 1.05 || e.px < -1.05){ if(e.inv <= 0){ exErr(e, 'Съехал с дороги! Инструктор перехватил руль'); e.px = .55; e.st = 0; } else e.px = Math.max(-1.05, Math.min(1.05, e.px)); }
  if(!s0.slalom && e.px < -.05) e.opp += dt; else e.opp = 0;
  if(e.opp > 1.4){ exErr(e, 'Встречная полоса!'); e.opp = 0; }
  var idx = Math.floor((e.z + 900) / EX_SEGL);
  for(var k = e.lastIdx + 1; k <= idx; k++){ var sg = T[k]; if(!sg) break; sg.sp.forEach(function(o){ if(o.k === 'cone' && !o.hit && Math.abs(e.px - o.o) < .3){ o.hit = true; exErr(e, 'Сбил конус!'); } }); }
  e.lastIdx = Math.max(e.lastIdx, idx);
  if(e.hits >= 3) exResult(false, 'Вождение: три ошибки. Инструктор побледнел и велел приходить завтра.');
  else if(e.z >= T.fin * EX_SEGL) exResult(true, 'Вождение сдано' + (e.hits ? ' (ошибок: ' + e.hits + ')' : ' без ошибок') + '. Инструктор доволен!');
}
function exResult(pass, why){
  var e = EX, l = LIC(); e.stage = 'result'; e.scene = 'class'; e.icon = ''; e.pass = pass; e.rt = 0; e.react = null; e.fade = 1; l.lastTry = game.day;
  if(pass){ l.passed = true; l.called = false; } else { l.called = true; l.calledDay = game.day; }
  save();
  var extra = pass ? (game.day >= CAR_DAY ? 'Теперь ты ездишь на машине!' : 'Машину отец отдаст на ' + CAR_DAY + '-й день. До тех пор — автобус.')
                   : 'Завтра позвонят снова — приходи пересдавать.' + (l.tries >= LIC_FREE ? ' Дальше каждая попытка стоит ' + LIC_FEE + ' ◈.' : '');
  exPanel(exHead(pass ? 'ЭКЗАМЕН СДАН' : 'ЭКЗАМЕН НЕ СДАН') + '<div class="res" style="color:' + (pass ? '#9ae08a' : '#f08a78') + '">' + (pass ? '🪪 ПРАВА ПОЛУЧЕНЫ!' : '❌ НЕ СДАЛ') + '</div><div class="tx" style="text-align:center">' + why + '<small>' + extra + '</small></div><button class="bt p" id="exok" style="display:block;width:100%">ОК</button>');
  tone(pass ? 1100 : 200, .2, pass ? 'triangle' : 'sawtooth', .06); if(pass){ setTimeout(function(){ tone(1400, .2, 'triangle', .05); }, 140); setTimeout(function(){ tone(1760, .3, 'triangle', .05); }, 300); }
  $('exok').onclick = function(){ au(); sClick(); exPanel(''); exAdd(110); EX = null; enterHome(false); };
}

/* ---------- графика автошколы ---------- */
function exSkyW(h){ var g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9db6d4'); g.addColorStop(1, '#f4e6dc'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, h); }
function exSky(h){ var g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#86c0e8'); g.addColorStop(1, '#fbe9c8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, h); }
function exCloud(x, y, s){ ctx.fillStyle = 'rgba(255,255,255,.88)'; [[0, 0, 12], [14, -6, 15], [30, 0, 12], [14, 4, 13]].forEach(function(c){ ctx.beginPath(); ctx.arc(x + c[0] * s, y + c[1] * s, c[2] * s, 0, 7); ctx.fill(); }); }
function exPaw(x, y, s, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y + 3 * s, 7 * s, 6 * s, 0, 0, 7); ctx.fill(); [[-8, -5], [-3, -9], [3, -9], [8, -5]].forEach(function(p){ ctx.beginPath(); ctx.ellipse(x + p[0] * s, y + p[1] * s, 2.8 * s, 3.4 * s, 0, 0, 7); ctx.fill(); }); }
function exWheelIcon(x, y, r, col){ ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r * .28, 0, 7); ctx.stroke(); for(var i = 0; i < 3; i++){ var a = Math.PI / 2 + i * Math.PI * 2 / 3; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * .28, y + Math.sin(a) * r * .28); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke(); } }
function exPlant(x, y, s){
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(0, 2, 20, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#b8603a'; ctx.beginPath(); ctx.moveTo(-14, -26); ctx.lineTo(14, -26); ctx.lineTo(10, 0); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#d8805a'; ctx.fillRect(-16, -30, 32, 6);
  [[-10, -40, 13, '#2f7a3a'], [10, -42, 13, '#2f7a3a'], [0, -52, 15, '#3f9a48'], [-4, -36, 12, '#4aaa52'], [8, -34, 10, '#3f9a48']].forEach(function(c){ ctx.fillStyle = c[3]; ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, 7); ctx.fill(); });
  ctx.restore();
}
function exFront(e){
  var t = game.time, i, bx = 14, bw = 332, by = 118;
  exSkyW(340);
  GL(300, 64, 130, .5, '255,236,170'); ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.arc(300, 64, 20, 0, 7); ctx.fill();
  exCloud(((t * 5 + 30) % (W + 140)) - 70, 56, 1); exCloud(((t * 3 + 210) % (W + 140)) - 70, 94, .8);
  ctx.fillStyle = '#dde7f2'; ctx.beginPath(); ctx.arc(26, 112, 34, 0, 7); ctx.arc(60, 98, 28, 0, 7); ctx.fill(); ctx.fillStyle = '#eaf2fa'; ctx.beginPath(); ctx.arc(334, 106, 36, 0, 7); ctx.arc(300, 96, 24, 0, 7); ctx.fill();
  // здание
  var wg = ctx.createLinearGradient(0, by, 0, 338); wg.addColorStop(0, '#f4e6c2'); wg.addColorStop(1, '#d4be90'); ctx.fillStyle = wg; ctx.fillRect(bx, by, bw, 338 - by);
  ctx.fillStyle = 'rgba(120,84,48,.16)'; ctx.fillRect(bx, by, 10, 220); ctx.fillRect(bx + bw - 10, by, 10, 220);
  R('#7a4a2a', bx - 6, by - 14, bw + 12, 16); R('#b87a44', bx - 6, by - 14, bw + 12, 4); R('#f4f8fc', bx - 8, by - 21, bw + 16, 8); R('#dbe5f1', bx - 8, by - 15, bw + 16, 2); R('rgba(0,0,0,.22)', bx, by + 2, bw, 6);
  // вывеска
  ctx.fillStyle = '#16120e'; rr(bx + 22, by + 12, bw - 44, 48, 8); ctx.fill();
  var sg = ctx.createLinearGradient(0, by + 14, 0, by + 58); sg.addColorStop(0, '#2a8a86'); sg.addColorStop(1, '#165a58'); ctx.fillStyle = sg; rr(bx + 25, by + 15, bw - 50, 42, 6); ctx.fill();
  ctx.strokeStyle = '#e8c070'; ctx.lineWidth = 1.5; rr(bx + 29, by + 19, bw - 58, 34, 4); ctx.stroke();
  TX('УСАТЫЙ ВОДИТЕЛЬ', W / 2, by + 31, 15, '#ffe8b0'); TX('АВТОШКОЛА · ПРАВА ЗА 5 МИНУТ', W / 2, by + 47, 10, '#bfe6e0');
  exWheelIcon(bx + 52, by + 36, 11, '#ffe8b0'); exPaw(bx + bw - 52, by + 35, 1.15, '#ffe8b0');
  // навес
  for(i = 0; i < 14; i++){ var ax = bx + 4 + i * 23.6; ctx.fillStyle = i % 2 ? '#f4ead0' : '#2a8a86'; ctx.fillRect(ax, by + 68, 23.6, 16); ctx.beginPath(); ctx.arc(ax + 11.8, by + 84, 11.8, 0, Math.PI, false); ctx.fill(); }
  R('rgba(0,0,0,.18)', bx + 4, by + 68, bw - 8, 3);
  // окна
  [bx + 16, bx + bw - 16 - 78].forEach(function(wx, wi){
    var wy = 222; ctx.fillStyle = '#5a3a22'; rr(wx - 4, wy - 4, 86, 90, 4); ctx.fill();
    var gg = ctx.createLinearGradient(0, wy, 0, wy + 82); gg.addColorStop(0, '#a8d8ec'); gg.addColorStop(1, '#e8f4ec'); ctx.fillStyle = gg; ctx.fillRect(wx, wy, 78, 82);
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(wx + 8, wy + 82); ctx.lineTo(wx + 34, wy); ctx.lineTo(wx + 46, wy); ctx.lineTo(wx + 20, wy + 82); ctx.closePath(); ctx.fill();
    R('#5a3a22', wx + 38, wy, 3, 82); R('#5a3a22', wx, wy + 40, 78, 3);
    ctx.fillStyle = '#f0e4c8'; ctx.fillRect(wx, wy, 78, 24); ctx.fillStyle = 'rgba(0,0,0,.14)'; for(var s = 0; s < 6; s++) ctx.fillRect(wx, wy + 3 + s * 4, 78, 1.2);
    if(wi){ ctx.fillStyle = '#c8302a'; ctx.beginPath(); ctx.arc(wx + 58, wy + 62, 14, 0, 7); ctx.fill(); TX('B', wx + 58, wy + 62, 16, '#fff'); }
    else { exWheelIcon(wx + 22, wy + 62, 13, '#2a2a30'); TX('УРОКИ', wx + 56, wy + 62, 10, '#2a2a30'); }
    R('#7a4a2a', wx - 6, wy + 88, 90, 10);
    for(var f = 0; f < 7; f++){ ctx.fillStyle = ['#f4f8fc', '#d8e6f4', '#c8302a', '#e8f0f8'][f % 4]; ctx.beginPath(); ctx.arc(wx + 2 + f * 12.5, wy + 86, 4.5, 0, 7); ctx.fill(); ctx.fillStyle = '#3a8a3a'; ctx.fillRect(wx + 1 + f * 12.5, wy + 88, 2, 4); }
  });
  // дверь
  var dx = W / 2, dg = Math.max(0, Math.min(1, (e.t - 1.7) / .5)) * (1 - Math.max(0, Math.min(1, (e.t - 2.5) / .4)) * .3);
  ctx.fillStyle = '#3a2414'; rr(dx - 36, 214, 72, 124, 6); ctx.fill();
  var dgr = ctx.createLinearGradient(0, 220, 0, 336); dgr.addColorStop(0, '#ffe8b0'); dgr.addColorStop(1, '#f0b860'); ctx.fillStyle = dgr; rr(dx - 30, 220, 60, 116, 4); ctx.fill();
  R('#3a2414', dx - 1, 220, 3, 116); R('#3a2414', dx - 30, 262, 60, 3); R('#e0b060', dx - 8, 282, 4, 16); R('#e0b060', dx + 5, 282, 4, 16);
  ctx.fillStyle = '#c8302a'; rr(dx - 22, 236, 44, 15, 3); ctx.fill(); TX('ОТКРЫТО', dx, 243.5, 10, '#fff');
  if(dg > 0) GL(dx, 290, 90, .42 * dg, '255,220,150');
  // тротуар
  var pg = ctx.createLinearGradient(0, 338, 0, 470); pg.addColorStop(0, '#f1f5fa'); pg.addColorStop(1, '#cfd9e6'); ctx.fillStyle = pg; ctx.fillRect(0, 338, W, 132);
  ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 1; for(i = 0; i < 5; i++){ ctx.beginPath(); ctx.moveTo(0, 338 + i * 26); ctx.lineTo(W, 338 + i * 26); ctx.stroke(); for(var j = 0; j < 10; j++){ var jx = ((i % 2) * 20 + j * 40); ctx.beginPath(); ctx.moveTo(jx, 338 + i * 26); ctx.lineTo(jx, 338 + (i + 1) * 26); ctx.stroke(); } }
  R('rgba(0,0,0,.2)', 0, 338, W, 6); R('#8a7e68', dx - 44, 338, 88, 8); R('#a89c84', dx - 50, 346, 100, 7);
  exPlant(dx - 56, 340, .85); exPlant(dx + 56, 340, .85);
  // герой идёт к двери
  var k = Math.min(1, e.t / 2.1), ek = k * k * (3 - 2 * k), hx = -30 + (dx + 4 + 30) * ek, ga = Math.max(0, 1 - Math.max(0, e.t - 2.3) / .5);
  ctx.save(); ctx.globalAlpha = ga; drawHero(hx, 440, .95, 1, {t: t, walk: e.t < 2.1}); ctx.restore();
  exSnow(70);
  // плашка
  var ba = Math.min(1, e.t / .5, (2.9 - e.t) / .5); if(ba > 0){ ctx.save(); ctx.globalAlpha = Math.max(0, ba); ctx.fillStyle = 'rgba(14,9,5,.82)'; ctx.fillRect(0, 486, W, 52); ctx.fillStyle = '#e0a060'; ctx.fillRect(0, 486, W, 2); ctx.fillRect(0, 536, W, 2); TX('АВТОШКОЛА', W / 2, 503, 16, '#ffd890'); TX('Экзамен на права · ' + fmtClock(game.clock), W / 2, 524, 11, '#e8dcc0'); ctx.restore(); }
}
function exClock(x, y, r){
  var m = game.clock % 60, h = (game.clock / 60) % 12;
  ctx.fillStyle = '#4a3220'; ctx.beginPath(); ctx.arc(x, y, r + 3, 0, 7); ctx.fill(); ctx.fillStyle = '#f6eed8'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = '#6a5038'; ctx.lineWidth = 1.3; for(var i = 0; i < 12; i++){ var a = i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(x + Math.sin(a) * (r - 4), y - Math.cos(a) * (r - 4)); ctx.lineTo(x + Math.sin(a) * (r - 1.5), y - Math.cos(a) * (r - 1.5)); ctx.stroke(); }
  ctx.lineCap = 'round'; ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = 2.4; var ha = h * Math.PI / 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ha) * (r - 8), y - Math.cos(ha) * (r - 8)); ctx.stroke();
  ctx.lineWidth = 1.6; var ma = m * Math.PI / 30; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ma) * (r - 3.5), y - Math.cos(ma) * (r - 3.5)); ctx.stroke(); ctx.lineCap = 'butt';
  ctx.fillStyle = '#c8302a'; ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill();
}
function exBoardIcon(k, x, y, t){
  ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; var i, CH = '#f4f0e4';
  if(k === 'light'){
    ctx.fillStyle = '#1c1c20'; rr(-24, -62, 48, 124, 12); ctx.fill(); ctx.strokeStyle = CH; ctx.lineWidth = 3; ctx.stroke();
    [['#e8382e', -38], ['#e8c030', 0], ['#3ac860', 38]].forEach(function(l, j){ ctx.fillStyle = j === 0 ? l[0] : 'rgba(255,255,255,.1)'; ctx.beginPath(); ctx.arc(0, l[1], 15, 0, 7); ctx.fill(); });
    GL(0, -38, 54, .35 + .1 * Math.sin(t * 5), '255,60,50'); ctx.fillStyle = CH; ctx.fillRect(-58, 72, 116, 6);
  }else if(k === 'stop'){
    ctx.fillStyle = '#d83a30'; ctx.beginPath(); for(i = 0; i < 8; i++){ var a = Math.PI / 8 + i * Math.PI / 4; ctx.lineTo(Math.cos(a) * 56, Math.sin(a) * 56); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); TX('СТОП', 0, 0, 24, '#fff');
  }else if(k === 'walk'){
    ctx.fillStyle = '#2f6ac8'; rr(-50, -56, 100, 100, 10); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(38, 30); ctx.lineTo(-38, 30); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#16120e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -10, 4.5, 0, 7); ctx.moveTo(0, -4); ctx.lineTo(0, 12); ctx.moveTo(0, 12); ctx.lineTo(-8, 26); ctx.moveTo(0, 12); ctx.lineTo(8, 26); ctx.moveTo(-9, 4); ctx.lineTo(9, 2); ctx.stroke();
    ctx.fillStyle = CH; for(i = 0; i < 6; i++) ctx.fillRect(-48 + i * 17, 56, 10, 22);
  }else if(k === 's40'){
    ctx.fillStyle = '#d83a30'; ctx.beginPath(); ctx.arc(0, 0, 56, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 42, 0, 7); ctx.fill(); TX('40', 0, 2, 40, '#16120e');
  }else if(k === 'belt'){
    ctx.fillStyle = '#5a7a96'; rr(-34, -58, 68, 118, 16); ctx.fill(); ctx.strokeStyle = CH; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#e0a060'; ctx.beginPath(); ctx.moveTo(-18, -44); ctx.lineTo(-12, -62); ctx.lineTo(-2, -48); ctx.moveTo(18, -44); ctx.lineTo(12, -62); ctx.lineTo(2, -48); ctx.fill(); ctx.beginPath(); ctx.arc(0, -34, 19, 0, 7); ctx.fill();
    ctx.fillStyle = '#16120e'; ctx.beginPath(); ctx.arc(-7, -37, 2.4, 0, 7); ctx.arc(7, -37, 2.4, 0, 7); ctx.fill();
    ctx.fillStyle = '#e0a060'; rr(-20, -14, 40, 44, 12); ctx.fill();
    ctx.strokeStyle = '#1a1a1e'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-22, -20); ctx.lineTo(22, 34); ctx.stroke(); ctx.fillStyle = '#e8c070'; rr(14, 24, 16, 14, 3); ctx.fill();
  }else if(k === 'amb'){
    ctx.fillStyle = '#f4f0e8'; rr(-66, -22, 94, 56, 8); ctx.fill(); rr(24, -8, 38, 42, 7); ctx.fill(); ctx.fillStyle = '#9ad0e0'; ctx.beginPath(); ctx.moveTo(32, -3); ctx.lineTo(52, -3); ctx.lineTo(58, 12); ctx.lineTo(32, 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d83a30'; ctx.fillRect(-36, -10, 8, 28); ctx.fillRect(-46, 0, 28, 8); ctx.fillRect(-66, 20, 94, 5);
    var bl = Math.sin(t * 11) > 0; ctx.fillStyle = bl ? '#ff3a30' : '#3a6aff'; rr(-18, -32, 20, 10, 3); ctx.fill(); GL(-8, -28, 44, .45, bl ? '255,60,50' : '60,110,255');
    ctx.fillStyle = '#16120e'; [-40, 38].forEach(function(wx){ ctx.beginPath(); ctx.arc(wx, 34, 11, 0, 7); ctx.fill(); }); ctx.fillStyle = '#9a9a9a'; [-40, 38].forEach(function(wx){ ctx.beginPath(); ctx.arc(wx, 34, 4.5, 0, 7); ctx.fill(); });
  }else if(k === 'blink'){
    ctx.fillStyle = '#e0a060'; rr(-62, -4, 124, 44, 12); ctx.fill(); ctx.beginPath(); ctx.moveTo(-34, -4); ctx.lineTo(-22, -30); ctx.lineTo(24, -30); ctx.lineTo(40, -4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9ad0e0'; ctx.beginPath(); ctx.moveTo(-28, -6); ctx.lineTo(-19, -26); ctx.lineTo(2, -26); ctx.lineTo(2, -6); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(8, -6); ctx.lineTo(8, -26); ctx.lineTo(22, -26); ctx.lineTo(34, -6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#16120e'; [-34, 34].forEach(function(wx){ ctx.beginPath(); ctx.arc(wx, 40, 12, 0, 7); ctx.fill(); });
    var on = Math.sin(t * 7) > 0; ctx.fillStyle = on ? '#ffb020' : '#6a4a10'; rr(52, 8, 12, 9, 3); ctx.fill(); if(on){ GL(58, 12, 40, .6, '255,176,32'); ctx.beginPath(); ctx.moveTo(70, -52); ctx.lineTo(96, -38); ctx.lineTo(70, -24); ctx.closePath(); ctx.fill(); ctx.fillRect(40, -45, 30, 14); }
  }else if(k === 'sleep'){
    ctx.fillStyle = CH; ctx.beginPath(); ctx.arc(-28, -22, 30, 0, 7); ctx.fill(); ctx.fillStyle = '#2e4a3a'; ctx.beginPath(); ctx.arc(-16, -30, 26, 0, 7); ctx.fill();
    ctx.globalAlpha = .6 + .4 * Math.sin(t * 3); TX('Z', 30, -40, 26, CH); TX('z', 50, -58, 18, CH); TX('z', 64, -72, 12, CH); ctx.globalAlpha = 1;
    exWheelIcon(0, 44, 30, CH);
  }else if(k === 'dist'){
    ctx.fillStyle = '#e0a060'; rr(-88, -2, 62, 30, 10); ctx.fill(); rr(-76, -20, 36, 20, 6); ctx.fill(); ctx.fillStyle = '#7a8a9a'; rr(28, -2, 62, 30, 10); ctx.fill(); rr(40, -20, 36, 20, 6); ctx.fill();
    ctx.fillStyle = '#16120e'; [-74, -42, 40, 72].forEach(function(wx){ ctx.beginPath(); ctx.arc(wx, 28, 8, 0, 7); ctx.fill(); });
    ctx.fillStyle = '#ff4a3a'; ctx.fillRect(-90, 6, 5, 8); GL(-88, 10, 20, .5, '255,70,50');
    ctx.strokeStyle = CH; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-24, -34); ctx.lineTo(28, -34); ctx.moveTo(-24, -40); ctx.lineTo(-24, -28); ctx.moveTo(28, -40); ctx.lineTo(28, -28); ctx.moveTo(-24, -34); ctx.lineTo(-14, -40); ctx.moveTo(-24, -34); ctx.lineTo(-14, -28); ctx.moveTo(28, -34); ctx.lineTo(18, -40); ctx.moveTo(28, -34); ctx.lineTo(18, -28); ctx.stroke();
    TX('ДИСТАНЦИЯ', 2, -52, 12, CH);
  }else if(k === 'rain'){
    ctx.fillStyle = '#c8d4de'; [[-30, -40, 18], [-8, -50, 22], [20, -42, 19], [-10, -34, 18]].forEach(function(c){ ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, 7); ctx.fill(); });
    ctx.strokeStyle = '#7ab8f0'; ctx.lineWidth = 2.4; for(i = 0; i < 9; i++){ var ry = ((t * 90 + i * 29) % 56); ctx.beginPath(); ctx.moveTo(-46 + i * 12, -14 + ry); ctx.lineTo(-50 + i * 12, -4 + ry); ctx.stroke(); }
    ctx.fillStyle = '#e0a060'; rr(-30, 46, 60, 22, 9); ctx.fill(); ctx.fillStyle = '#16120e'; [-16, 16].forEach(function(wx){ ctx.beginPath(); ctx.arc(wx, 68, 7, 0, 7); ctx.fill(); });
    ctx.strokeStyle = 'rgba(244,240,228,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-86, 74); ctx.quadraticCurveTo(-60, 62, -40, 72); ctx.moveTo(40, 72); ctx.quadraticCurveTo(62, 80, 88, 70); ctx.stroke();
  }else{
    [[-76, 'stop'], [0, 's40'], [76, 'walk']].forEach(function(p){ ctx.save(); ctx.translate(p[0], 4); ctx.scale(.5, .5); exBoardIcon(p[1], 0, 0, t); ctx.restore(); });
  }
  ctx.restore();
}
var EX_K = {f: '#9a9ca8', l: '#e8eaf0', d: '#6a6c78', o: '#c4c6d0', p: 'striped', tt: null, cl: '#2f4f80', cd: '#233c64', eye: '#3a8ad0', a: 'glasses', ac: '#2a2a2a'};
function exInstructor(x, y, t){
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 2, 40, 7, 0, 0, 7); ctx.fill(); ctx.scale(-1.5, 1.5);
  smCatFig(EX_K, t, 1.7, false, {arm: -2.45 + Math.sin(t * 1.6) * .1, sleeve: '#233c64', after: function(hx, hy, by){ ctx.fillStyle = '#d8d8e0'; ctx.fillRect(hx - 2, by + 8, 4, 12); ctx.fillStyle = '#c8302a'; ctx.fillRect(hx - 1.5, by + 9, 3, 11); }});
  ctx.restore();
}
function exDesk(x, y, w, t, side){
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + 62, w / 2 + 6, 8, 0, 0, 7); ctx.fill();
  var dg = ctx.createLinearGradient(0, y + 10, 0, y + 62); dg.addColorStop(0, '#8a5a30'); dg.addColorStop(1, '#5a3a1c'); ctx.fillStyle = dg; rr(x + 3, y + 10, w - 6, 52, 3); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.2)'; rr(x + 12, y + 20, w - 24, 34, 3); ctx.fill();
  var tg = ctx.createLinearGradient(0, y, 0, y + 12); tg.addColorStop(0, '#d8a060'); tg.addColorStop(1, '#a8703a'); ctx.fillStyle = tg; rr(x, y, w, 12, 3); ctx.fill(); R('rgba(255,236,190,.5)', x + 2, y + 1, w - 4, 1.5);
  if(side === 'hero'){ ctx.fillStyle = '#f6f0e0'; ctx.save(); ctx.translate(x + w * .55, y + 5); ctx.rotate(-.06); ctx.fillRect(-18, -6, 36, 11); ctx.restore(); ctx.strokeStyle = '#c8302a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w * .2, y + 4); ctx.lineTo(x + w * .2 + 18, y + 1); ctx.stroke(); }
  else{
    ctx.fillStyle = '#f6f0e0'; ctx.fillRect(x + 14, y - 5, 26, 6); ctx.fillStyle = '#e8e0cc'; ctx.fillRect(x + 16, y - 9, 26, 5);
    ctx.fillStyle = '#c8503a'; rr(x + w - 40, y - 12, 14, 13, 3); ctx.fill(); ctx.fillStyle = '#f4ead0'; ctx.fillRect(x + w - 40, y - 8, 14, 2); ctx.strokeStyle = '#c8503a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + w - 24, y - 6, 4, -1.4, 1.4); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,' + (.35 + .2 * Math.sin(t * 3)) + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + w - 36, y - 16); ctx.quadraticCurveTo(x + w - 40, y - 22, x + w - 35, y - 28); ctx.moveTo(x + w - 30, y - 16); ctx.quadraticCurveTo(x + w - 26, y - 22, x + w - 31, y - 28); ctx.stroke();
    ctx.fillStyle = '#e0b060'; rr(x + w / 2 - 28, y + 20, 56, 14, 2); ctx.fill(); TX('ИНСТРУКТОР', x + w / 2, y + 27, 10, '#3a2414');
  }
}
function exClass(e){
  var t = game.time, i, j;
  ctx.fillStyle = '#ead9b0'; ctx.fillRect(0, 0, W, 262); ctx.fillStyle = 'rgba(150,110,60,.08)'; for(i = 0; i < 16; i++) ctx.fillRect(i * 24, 0, 12, 262);
  var vg0 = ctx.createLinearGradient(0, 0, 0, 80); vg0.addColorStop(0, 'rgba(60,36,16,.45)'); vg0.addColorStop(1, 'rgba(60,36,16,0)'); ctx.fillStyle = vg0; ctx.fillRect(0, 0, W, 80);
  R('#6e4a2c', 0, 266, W, 72); for(i = 0; i < 6; i++){ ctx.fillStyle = 'rgba(0,0,0,.2)'; rr(8 + i * 60, 276, 46, 50, 3); ctx.fill(); ctx.strokeStyle = 'rgba(240,200,140,.25)'; ctx.lineWidth = 1; ctx.stroke(); }
  R('#a8763a', 0, 260, W, 7); R('#e0a868', 0, 260, W, 2); R('#3a2414', 0, 336, W, 6);
  var fg = ctx.createLinearGradient(0, 342, 0, H); fg.addColorStop(0, '#b6874f'); fg.addColorStop(1, '#7e5430'); ctx.fillStyle = fg; ctx.fillRect(0, 342, W, H - 342);
  ctx.strokeStyle = 'rgba(0,0,0,.14)'; ctx.lineWidth = 1; for(i = 0; i < 14; i++){ var fy = 342 + i * 22 + i * i * .6, fn = 342 + (i + 1) * 22 + (i + 1) * (i + 1) * .6; ctx.beginPath(); ctx.moveTo(0, fy); ctx.lineTo(W, fy); ctx.stroke(); for(j = 0; j < 6; j++){ var jx = (i % 2) * 40 + j * 80; ctx.beginPath(); ctx.moveTo(jx, fy); ctx.lineTo(jx, fn); ctx.stroke(); } }
  // окно + шторы
  ctx.fillStyle = '#4a3220'; rr(10, 30, 94, 134, 4); ctx.fill();
  var wgr = ctx.createLinearGradient(0, 36, 0, 158); wgr.addColorStop(0, '#aebfd4'); wgr.addColorStop(1, '#eef2f6'); ctx.fillStyle = wgr; ctx.fillRect(16, 36, 82, 122, 2);
  ctx.fillStyle = '#eaf2fa'; ctx.beginPath(); ctx.arc(34, 140, 26, 0, 7); ctx.arc(78, 146, 22, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.globalAlpha = .75; ctx.beginPath(); ctx.arc(60, 66, 11, 0, 7); ctx.arc(72, 62, 9, 0, 7); ctx.arc(48, 68, 8, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  R('#4a3220', 55, 36, 4, 122); R('#4a3220', 16, 92, 82, 4); R('#6a4a2c', 6, 162, 102, 8); R('#8a6038', 6, 162, 102, 2);
  ctx.fillStyle = '#a8483a'; ctx.beginPath(); ctx.moveTo(8, 24); ctx.lineTo(30, 24); ctx.quadraticCurveTo(26, 90, 32, 160); ctx.lineTo(8, 160); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(112, 24); ctx.lineTo(90, 24); ctx.quadraticCurveTo(94, 90, 88, 160); ctx.lineTo(112, 160); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(17, 28, 4, 130); ctx.fillRect(99, 28, 4, 130); R('#7a3028', 4, 20, 112, 10); R('#d8a060', 4, 28, 112, 2);
  exClock(57, 214, 17);
  // доска
  ctx.fillStyle = '#4a3220'; rr(112, 18, 240, 196, 8); ctx.fill(); R('#8a6038', 112, 18, 240, 3);
  var bgr = ctx.createLinearGradient(0, 28, 0, 204); bgr.addColorStop(0, '#2f5440'); bgr.addColorStop(1, '#244334'); ctx.fillStyle = bgr; rr(120, 26, 224, 178, 4); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.beginPath(); ctx.ellipse(210, 80, 70, 30, -.3, 0, 7); ctx.fill();
  R('#6a4a2c', 118, 204, 228, 8); R('#d8d4c8', 140, 202, 22, 3); R('#e8a0b0', 170, 202, 12, 3);
  TX('ПРАВИЛА ДОРОГИ', 232, 42, 12, 'rgba(244,240,228,.9)');
  ctx.save(); ctx.beginPath(); ctx.rect(122, 52, 220, 150); ctx.clip(); exBoardIcon(e.icon, 232, 126, t); ctx.restore();
  // инструктор + парта
  exInstructor(290, 352, t); exDesk(236, 330, 122, t, 'ins');
  if(e.react){ var ra = Math.min(1, e.react.t / .15, (1.3 - e.react.t) / .3); ctx.save(); ctx.globalAlpha = Math.max(0, ra); ctx.translate(226, 262 - Math.min(6, e.react.t * 20)); ctx.fillStyle = '#fff8e8'; rr(-40, -16, 80, 28, 10); ctx.fill(); ctx.beginPath(); ctx.moveTo(26, 10); ctx.lineTo(40, 20); ctx.lineTo(34, 8); ctx.fill(); TX(e.react.ok ? 'Верно!' : 'Хм…', 0, -2, 12, e.react.ok ? '#2a7a34' : '#a8382a'); ctx.restore(); }
  exPlant(24, 344, 1.05);
  // герой за партой
  drawHero(96, 454, .95, 1, {mode: 'sit', t: t}); exDesk(26, 436, 156, t, 'hero');
  // луч света
  var lg = ctx.createLinearGradient(0, 160, 0, 520); lg.addColorStop(0, 'rgba(255,240,190,.2)'); lg.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(18, 164); ctx.lineTo(100, 164); ctx.lineTo(250, 520); ctx.lineTo(120, 520); ctx.closePath(); ctx.fill();
}
function exTreeSide(x, y, s){
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x + 8, y + 10, 22 * s, 16 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x - 3, y - 2, 6, 12);
  ctx.fillStyle = '#2b6428'; ctx.beginPath(); ctx.arc(x, y, 20 * s, 0, 7); ctx.fill(); ctx.fillStyle = '#3b8234'; ctx.beginPath(); ctx.arc(x - 4 * s, y - 4 * s, 15 * s, 0, 7); ctx.fill(); ctx.fillStyle = '#58a448'; ctx.beginPath(); ctx.arc(x - 7 * s, y - 8 * s, 8 * s, 0, 7); ctx.fill();
}
function exCatTop(x, y, t, v){
  var cols = [['#e0a060', '#b87838'], ['#8a8e98', '#5e626c'], ['#3a3a42', '#222228']][v % 3], wg = Math.sin(t * 14) * 3;
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(5, 6, 17, 26, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = cols[0]; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(14 + wg, 32, 6 + wg, 44); ctx.stroke();
  ctx.fillStyle = cols[1]; [[-11, -8 + wg], [11, -8 - wg], [-10, 12 - wg], [10, 12 + wg]].forEach(function(p){ ctx.beginPath(); ctx.ellipse(p[0], p[1], 4, 6, 0, 0, 7); ctx.fill(); });
  ctx.fillStyle = cols[0]; ctx.beginPath(); ctx.ellipse(0, 4, 13, 21, 0, 0, 7); ctx.fill();
  ctx.fillStyle = cols[1]; for(var i = 0; i < 3; i++) ctx.fillRect(-9, -2 + i * 7, 5, 2.4), ctx.fillRect(4, -2 + i * 7, 5, 2.4);
  ctx.fillStyle = cols[0]; ctx.beginPath(); ctx.arc(0, -20, 11, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-10, -26); ctx.lineTo(-8, -38); ctx.lineTo(-2, -29); ctx.fill(); ctx.beginPath(); ctx.moveTo(10, -26); ctx.lineTo(8, -38); ctx.lineTo(2, -29); ctx.fill();
  ctx.fillStyle = '#f0a0b0'; ctx.beginPath(); ctx.moveTo(-8, -28); ctx.lineTo(-7, -34); ctx.lineTo(-4, -29); ctx.fill(); ctx.beginPath(); ctx.moveTo(8, -28); ctx.lineTo(7, -34); ctx.lineTo(4, -29); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-4, -21, 3, 0, 7); ctx.arc(4, -21, 3, 0, 7); ctx.fill(); ctx.fillStyle = '#16120e'; ctx.beginPath(); ctx.arc(-4, -21, 1.6, 0, 7); ctx.arc(4, -21, 1.6, 0, 7); ctx.fill();
  ctx.restore();
}
function exCone(x, y){
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x + 4, y + 20, 20, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#2a2a30'; rr(x - 17, y + 12, 34, 9, 3); ctx.fill();
  var g = ctx.createLinearGradient(x - 14, 0, x + 14, 0); g.addColorStop(0, '#f08a3a'); g.addColorStop(.5, '#ff9a48'); g.addColorStop(1, '#d8641e'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y - 24); ctx.lineTo(x + 14, y + 13); ctx.lineTo(x - 14, y + 13); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f6f2e8'; ctx.beginPath(); ctx.moveTo(x - 4.6, y - 6); ctx.lineTo(x + 4.6, y - 6); ctx.lineTo(x + 7.4, y + 3); ctx.lineTo(x - 7.4, y + 3); ctx.closePath(); ctx.fill();
}
function exCarTop(cx, e){
  var y0 = 478;
  ctx.save(); ctx.translate(cx, 0);
  ctx.fillStyle = 'rgba(0,0,0,.32)'; rr(-21, y0 + 8, 46, 82, 12); ctx.fill();
  // фары (свет вперёд)
  var lg = ctx.createLinearGradient(0, y0, 0, y0 - 130); lg.addColorStop(0, 'rgba(255,244,180,.32)'); lg.addColorStop(1, 'rgba(255,244,180,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(-18, y0 + 2); ctx.lineTo(-44, y0 - 130); ctx.lineTo(44, y0 - 130); ctx.lineTo(18, y0 + 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#16120e'; [[-25, 14], [21, 14], [-25, 58], [21, 58]].forEach(function(w){ rr(w[0], y0 + w[1], 6, 18, 2); ctx.fill(); });
  var bg = ctx.createLinearGradient(-20, 0, 20, 0); bg.addColorStop(0, e.flash > 0 ? '#ff9078' : '#c8b890'); bg.addColorStop(.5, e.flash > 0 ? '#ffb8a0' : '#f4ead0'); bg.addColorStop(1, e.flash > 0 ? '#ff9078' : '#c8b890');
  ctx.fillStyle = '#16120e'; rr(-21, y0, 42, 84, 13); ctx.fill(); ctx.fillStyle = bg; rr(-19, y0 + 2, 38, 80, 12); ctx.fill();
  ctx.fillStyle = '#2f7a7a'; ctx.fillRect(-3, y0 + 3, 6, 78);
  ctx.fillStyle = '#6a8ea0'; rr(-14, y0 + 20, 28, 15, 4); ctx.fill(); rr(-13, y0 + 56, 26, 10, 3); ctx.fill();
  ctx.fillStyle = '#e8dcc0'; rr(-13, y0 + 36, 26, 19, 3); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(-10, y0 + 22, 3, 10);
  ctx.fillStyle = '#e0a060'; ctx.beginPath(); ctx.arc(0, y0 + 46, 6.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-6, y0 + 42); ctx.lineTo(-5, y0 + 35); ctx.lineTo(-1.5, y0 + 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(6, y0 + 42); ctx.lineTo(5, y0 + 35); ctx.lineTo(1.5, y0 + 40); ctx.fill();
  ctx.fillStyle = '#16120e'; ctx.beginPath(); ctx.arc(-2.4, y0 + 46, 1, 0, 7); ctx.arc(2.4, y0 + 46, 1, 0, 7); ctx.fill();
  ctx.fillStyle = '#16120e'; rr(-24, y0 + 28, 6, 8, 2); ctx.fill(); rr(18, y0 + 28, 6, 8, 2); ctx.fill();
  ctx.fillStyle = '#fff4b0'; rr(-17, y0 + 1, 8, 4, 2); ctx.fill(); rr(9, y0 + 1, 8, 4, 2); ctx.fill(); GL(-13, y0 + 3, 26, .55, '255,244,170'); GL(13, y0 + 3, 26, .55, '255,244,170');
  ctx.fillStyle = '#e03a30'; rr(-17, y0 + 79, 9, 3, 1); ctx.fill(); rr(8, y0 + 79, 9, 3, 1); ctx.fill();
  ctx.fillStyle = '#2f7a7a'; rr(-8, y0 + 60, 16, 7, 2); ctx.fill(); TX('У', 0, y0 + 63.5, 10, '#fff');
  ctx.restore();
}
function exHeart(x, y, s, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y + 6 * s); ctx.bezierCurveTo(x - 12 * s, y - 2 * s, x - 7 * s, y - 12 * s, x, y - 5 * s); ctx.bezierCurveTo(x + 7 * s, y - 12 * s, x + 12 * s, y - 2 * s, x, y + 6 * s); ctx.fill(); }
function exTri(a, b, c, d, e2, f){ ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.lineTo(e2, f); ctx.closePath(); ctx.fill(); }
function exQ(c, x1, y1, w1, x2, y2, w2){ ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x1 - w1, y1); ctx.lineTo(x1 + w1, y1); ctx.lineTo(x2 + w2, y2); ctx.lineTo(x2 - w2, y2); ctx.closePath(); ctx.fill(); }
function exSpruce(x, y, hh, ww){
  ctx.fillStyle = '#4a3424'; ctx.fillRect(x - ww * .06, y - hh * .1, ww * .12, hh * .1);
  for(var j = 0; j < 3; j++){ var ty = y - hh * .08 - j * hh * .27, w = ww * (.5 - j * .13), h = hh * .42;
    ctx.fillStyle = '#2b5a3c'; exTri(x, ty - h, x - w, ty, x + w, ty); ctx.fillStyle = '#f4f8fc'; exTri(x, ty - h, x - w * .45, ty - h * .55, x + w * .45, ty - h * .55); }
}
function exMtn(off, amp, col, base){
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, EX_HY + 2);
  for(var x = 0; x <= W + 6; x += 6){ var u = x + off; ctx.lineTo(x, EX_HY - base - amp * (28 + 22 * Math.sin(u * .021 + 1) + 14 * Math.sin(u * .057 + 2) + 8 * Math.sin(u * .13))); }
  ctx.lineTo(W, EX_HY + 2); ctx.closePath(); ctx.fill(); ctx.save(); ctx.clip(); var cg = ctx.createLinearGradient(0, EX_HY - base - amp * 75, 0, EX_HY - base - amp * 38); cg.addColorStop(0, 'rgba(255,240,236,.9)'); cg.addColorStop(1, 'rgba(255,240,236,0)'); ctx.fillStyle = cg; ctx.fillRect(0, EX_HY - base - amp * 80, W, amp * 50); ctx.restore();
}
function exCockpit(e){
  var fg1 = ctx.createRadialGradient(0, 450, 8, 0, 450, 190), fg2 = ctx.createRadialGradient(W, 450, 8, W, 450, 190); fg1.addColorStop(0, 'rgba(240,248,255,.75)'); fg1.addColorStop(1, 'rgba(240,248,255,0)'); fg2.addColorStop(0, 'rgba(240,248,255,.75)'); fg2.addColorStop(1, 'rgba(240,248,255,0)');
  ctx.fillStyle = fg1; ctx.fillRect(0, 260, 200, 210); ctx.fillStyle = fg2; ctx.fillRect(W - 200, 260, 200, 210);
  ctx.strokeStyle = '#0c0d12'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(150, 462); ctx.lineTo(64, 392); ctx.moveTo(244, 462); ctx.lineTo(176, 400); ctx.stroke(); ctx.lineCap = 'butt';
  var t = game.time, ang = (e.st || 0) * 1.35, i, rg = ctx.createLinearGradient(0, 0, 0, 60);
  rg.addColorStop(0, '#0c0d12'); rg.addColorStop(1, '#1b1d26'); ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 38); ctx.quadraticCurveTo(W / 2, 64, 0, 38); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#101117'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(74, 0); ctx.lineTo(18, 470); ctx.lineTo(0, 470); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W - 58, 0); ctx.lineTo(W - 12, 470); ctx.lineTo(W, 470); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2f3345'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(74, 0); ctx.lineTo(18, 470); ctx.moveTo(W - 58, 0); ctx.lineTo(W - 12, 470); ctx.stroke();
  // зеркало
  ctx.fillStyle = '#0c0d12'; ctx.fillRect(266, 44, 6, 14); ctx.fillStyle = '#15161c'; rr(214, 56, 108, 36, 9); ctx.fill();
  ctx.save(); rr(218, 60, 100, 28, 6); ctx.clip(); var mg = ctx.createLinearGradient(0, 60, 0, 88); mg.addColorStop(0, '#9fb6d2'); mg.addColorStop(1, '#f1e4d8'); ctx.fillStyle = mg; ctx.fillRect(218, 60, 100, 28);
  ctx.fillStyle = '#4b4e59'; exTri(268, 70, 232, 88, 304, 88); ctx.fillStyle = '#f4f8fc'; ctx.fillRect(218, 78, 22, 10); ctx.fillRect(296, 78, 22, 10); ctx.restore();
  var hg = ctx.createLinearGradient(0, 410, 0, 470); hg.addColorStop(0, '#6a7288'); hg.addColorStop(1, '#262935'); ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(30, 470); ctx.quadraticCurveTo(180, 396, 330, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(244,248,252,.85)'; ctx.beginPath(); ctx.ellipse(180, 452, 70, 9, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(36, 466); ctx.quadraticCurveTo(180, 402, 324, 466); ctx.stroke();
  // торпедо
  var dg = ctx.createLinearGradient(0, 440, 0, H); dg.addColorStop(0, '#2b2e3b'); dg.addColorStop(.14, '#171922'); dg.addColorStop(1, '#0a0b10'); ctx.fillStyle = dg;
  ctx.beginPath(); ctx.moveTo(0, 464); ctx.quadraticCurveTo(W / 2, 434, W, 464); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a4f66'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 464); ctx.quadraticCurveTo(W / 2, 434, W, 464); ctx.stroke();
  // приборы
  ctx.fillStyle = '#07080c'; rr(64, 508, 232, 76, 16); ctx.fill(); ctx.strokeStyle = '#2b2f40'; ctx.lineWidth = 2; ctx.stroke();
  var kmh = 40 * e.v;
  [[132, kmh / 80, 'КМ/Ч', '#ffd890'], [228, .22 + e.v * .14 + Math.sin(t * 9) * .012, 'ОБ', '#9ad0ff']].forEach(function(g){
    ctx.strokeStyle = '#5b6a90'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(g[0], 550, 27, 0, 7); ctx.stroke();
    for(i = 0; i <= 8; i++){ var a = -2.35 + i * .5875; ctx.beginPath(); ctx.moveTo(g[0] + Math.cos(a) * 22, 550 + Math.sin(a) * 22); ctx.lineTo(g[0] + Math.cos(a) * 26, 550 + Math.sin(a) * 26); ctx.stroke(); }
    var na = -2.35 + g[1] * 4.7; ctx.strokeStyle = '#ff6a3a'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(g[0], 550); ctx.lineTo(g[0] + Math.cos(na) * 22, 550 + Math.sin(na) * 22); ctx.stroke();
    ctx.fillStyle = '#ff6a3a'; ctx.beginPath(); ctx.arc(g[0], 550, 3, 0, 7); ctx.fill(); TX(g[2], g[0], 566, 7, g[3]);
  });
  TX(Math.round(kmh) + '', 132, 538, 11, '#ffe8b0'); TX('-12°C', 180, 572, 9, '#7ad0ff'); ctx.fillStyle = '#3aa0ff'; ctx.beginPath(); ctx.arc(180, 530, 3, 0, 7); ctx.fill(); ctx.fillStyle = Math.sin(t * 6) > 0 ? '#5ad46a' : '#1c3a22'; ctx.beginPath(); ctx.arc(180, 544, 3, 0, 7); ctx.fill();
  ctx.fillStyle = '#0d0e14'; rr(296, 480, 52, 40, 6); ctx.fill(); ctx.fillStyle = '#2a2e40'; for(i = 0; i < 4; i++) ctx.fillRect(301, 486 + i * 8, 42, 3);
  // руль
  ctx.save(); ctx.translate(W / 2, 630); ctx.rotate(ang);
  ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(0, 8, 138, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#14151b'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(0, 0, 138, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#30344a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.stroke();
  ctx.fillStyle = '#e8503a'; ctx.fillRect(-4, -149, 8, 22);
  ctx.strokeStyle = '#1a1c24'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(-130, 0); ctx.lineTo(-30, 0); ctx.moveTo(130, 0); ctx.lineTo(30, 0); ctx.moveTo(0, 130); ctx.lineTo(0, 30); ctx.stroke();
  ctx.fillStyle = '#1f2230'; ctx.beginPath(); ctx.arc(0, 0, 36, 0, 7); ctx.fill(); ctx.strokeStyle = '#3a3e52'; ctx.lineWidth = 2; ctx.stroke(); exPaw(0, -3, 1.3, '#e0a060');
  [-1, 1].forEach(function(s){ var a = -Math.PI / 2 + s * .85, px = Math.cos(a) * 138, py = Math.sin(a) * 138;
    ctx.fillStyle = '#e0a060'; ctx.beginPath(); ctx.ellipse(px, py, 16, 13, a, 0, 7); ctx.fill(); ctx.fillStyle = '#b87838'; for(var q = -1; q <= 1; q++){ ctx.beginPath(); ctx.arc(px + Math.cos(a + q * .5) * 14, py + Math.sin(a + q * .5) * 14, 2.4, 0, 7); ctx.fill(); } });
  ctx.restore();
}
function exRoad(e){
  var T = EX_TRK, t = game.time, i, n, base = Math.floor(e.z / EX_SEGL), pct = (e.z % EX_SEGL) / EX_SEGL, s0 = T[base] || T[T.length - 1], s1 = T[base + 1] || s0;
  var camY = EX_CH + s0.y + (s1.y - s0.y) * pct, px = e.px * EX_RW, x = 0, dx = -s0.curve * pct, maxy = H, P = [], HW = W / 2, HH = H / 2;
  var sk = ctx.createLinearGradient(0, 0, 0, EX_HY); sk.addColorStop(0, '#4f6fa6'); sk.addColorStop(.3, '#8f9cc4'); sk.addColorStop(.62, '#e8a9a0'); sk.addColorStop(.85, '#fbb98a'); sk.addColorStop(1, '#ffd9a8'); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, EX_HY + 2);
  var sux = 240 - Math.max(-110, Math.min(110, e.bg * .03)); GL(sux, EX_HY - 24, 150, .7, '255,170,100'); ctx.fillStyle = '#fff0c4'; ctx.beginPath(); ctx.arc(sux, EX_HY - 24, 20, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,200,176,.55)'; for(i = 0; i < 4; i++){ var cx0 = ((i * 140 - e.bg * .25 + 3600000) % 520) - 80; ctx.beginPath(); ctx.ellipse(cx0, 60 + i * 26, 70 - i * 6, 9, 0, 0, 7); ctx.fill(); }
  exMtn(e.bg * .6, 1, '#a9b9d4', 6); exMtn(e.bg * 1.1 + 200, .7, '#8296ba', 0);
  ctx.fillStyle = '#4e6a82'; for(i = -2; i < 46; i++){ var tx = i * 9 - ((e.bg * 1.8) % 9), th = 10 + ((Math.floor((e.bg * 1.8) / 9) + i + 100) * 7 % 9); exTri(tx, EX_HY - th, tx - 6, EX_HY + 1, tx + 6, EX_HY + 1); }
  ctx.fillStyle = '#eef3fa'; ctx.fillRect(0, EX_HY, W, H - EX_HY);
  for(n = 0; n < EX_DRAW; n++){
    var sg = T[base + n] || T[T.length - 1], nx = T[base + n + 1] || sg, cz1 = n * EX_SEGL - pct * EX_SEGL, cz2 = cz1 + EX_SEGL;
    var cx1 = -px - x, cx2 = -px - x - dx, cy1 = sg.y - camY, cy2 = nx.y - camY; x += dx; dx += sg.curve;
    if(cz1 <= 60) continue;
    var sc1 = EX_D / cz1, sc2 = EX_D / cz2, X1 = HW + sc1 * cx1 * HW, Y1 = EX_HY - sc1 * cy1 * HH, W1 = sc1 * EX_RW * HW, X2 = HW + sc2 * cx2 * HW, Y2 = EX_HY - sc2 * cy2 * HH, W2 = sc2 * EX_RW * HW;
    if(Y2 >= Y1 || Y2 >= maxy) continue;
    var lt = Math.floor(sg.i / 3) % 2;
    ctx.fillStyle = lt ? '#f3f7fc' : '#e6edf6'; ctx.fillRect(0, Y2, W, Y1 - Y2 + 1);
    exQ(lt ? '#fbfdff' : '#e4ecf6', X1 - W1 * 1.14, Y1, W1 * .14, X2 - W2 * 1.14, Y2, W2 * .14); exQ(lt ? '#fbfdff' : '#e4ecf6', X1 + W1 * 1.14, Y1, W1 * .14, X2 + W2 * 1.14, Y2, W2 * .14);
    exQ(lt ? '#4b4e59' : '#454853', X1, Y1, W1, X2, Y2, W2); exQ('rgba(18,20,28,.3)', X1 - W1 * .5, Y1, W1 * .14, X2 - W2 * .5, Y2, W2 * .14); exQ('rgba(18,20,28,.3)', X1 + W1 * .5, Y1, W1 * .14, X2 + W2 * .5, Y2, W2 * .14); exQ('rgba(225,234,246,.42)', X1 - W1 * .87, Y1, W1 * .06, X2 - W2 * .87, Y2, W2 * .06); exQ('rgba(225,234,246,.42)', X1 + W1 * .87, Y1, W1 * .06, X2 + W2 * .87, Y2, W2 * .06);
    exQ('#f0f2f6', X1 - W1 * .93, Y1, W1 * .02, X2 - W2 * .93, Y2, W2 * .02); exQ('#f0f2f6', X1 + W1 * .93, Y1, W1 * .02, X2 + W2 * .93, Y2, W2 * .02);
    if(sg.i % 10 < 5) exQ('#f0f2f6', X1, Y1, W1 * .018, X2, Y2, W2 * .018);
    if(Math.abs(sg.curve) > 1.2){ var rs = sg.curve > 0 ? -1 : 1; exQ('#b9c2d0', X1 + rs * W1 * 1.2, Y1 - 120 * sc1 * HH, W1 * .016, X2 + rs * W2 * 1.2, Y2 - 120 * sc2 * HH, W2 * .016); if(sg.i % 3 === 0){ ctx.fillStyle = '#7a8394'; ctx.fillRect(X1 + rs * W1 * 1.2 - W1 * .012, Y1 - 150 * sc1 * HH, W1 * .024, 150 * sc1 * HH); } }
    if(sg.i >= T.fin && sg.i < T.fin + 2) for(i = 0; i < 10; i++) if((i + sg.i) % 2) exQ('#16120e', X1 + W1 * (-.9 + i * .18 + .09), Y1, W1 * .09, X2 + W2 * (-.9 + i * .18 + .09), Y2, W2 * .09);
    P[n] = {sg: sg, x: X1, y: Y1, sc: sc1, clip: maxy}; maxy = Y1;
  }
  for(n = EX_DRAW - 1; n >= 0; n--){ var Q = P[n]; if(!Q) continue;
    for(var si = 0; si < Q.sg.sp.length; si++){ var o = Q.sg.sp[si]; if(Q.y >= Q.clip + 2) continue;
      var sx = Q.x + Q.sc * o.o * EX_RW * HW, ky = Q.sc * HH, kx = Q.sc * HW; ctx.globalAlpha = Math.min(1, (EX_DRAW - n) / 16);
      if(o.k === 'tree') exSpruce(sx, Q.y, 1500 * ky * o.s, 800 * kx * o.s);
      else if(o.k === 'pole'){ ctx.fillStyle = '#3a2c22'; ctx.fillRect(sx - 40 * kx, Q.y - 1700 * ky, 80 * kx, 1700 * ky); ctx.fillRect(sx - 260 * kx, Q.y - 1650 * ky, 520 * kx, 70 * ky); ctx.fillStyle = '#f4f8fc'; ctx.fillRect(sx - 260 * kx, Q.y - 1690 * ky, 520 * kx, 40 * ky); }
      else if(o.k === 'sign'){ ctx.fillStyle = '#8a8f9a'; ctx.fillRect(sx - 25 * kx, Q.y - 900 * ky, 50 * kx, 900 * ky); ctx.fillStyle = '#d83a30'; ctx.beginPath(); ctx.arc(sx, Q.y - 1000 * ky, 260 * kx, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sx, Q.y - 1000 * ky, 190 * kx, 0, 7); ctx.fill(); TX('40', sx, Q.y - 1000 * ky, Math.max(6, 300 * kx), '#16120e'); }
      else if(o.k === 'cone'){ ctx.save(); ctx.translate(sx, Q.y); if(o.hit){ ctx.rotate(1.2); ctx.translate(0, -60 * ky); } ctx.fillStyle = '#2a2a30'; ctx.fillRect(-110 * kx, -25 * ky, 220 * kx, 25 * ky); ctx.fillStyle = '#ff8a3a'; exTri(0, -480 * ky, 90 * kx, -25 * ky, -90 * kx, -25 * ky); ctx.fillStyle = '#f6f2e8'; ctx.fillRect(-52 * kx, -270 * ky, 104 * kx, 70 * ky); ctx.restore(); }
      else if(o.k === 'gate'){ var gl = Q.x - Q.sc * 1.25 * EX_RW * HW, gr = Q.x + Q.sc * 1.25 * EX_RW * HW; ctx.fillStyle = '#e8e8ee'; ctx.fillRect(gl - 40 * kx, Q.y - 1500 * ky, 80 * kx, 1500 * ky); ctx.fillRect(gr - 40 * kx, Q.y - 1500 * ky, 80 * kx, 1500 * ky); ctx.fillStyle = '#c8302a'; ctx.fillRect(gl, Q.y - 1500 * ky, gr - gl, 340 * ky); TX('ФИНИШ', (gl + gr) / 2, Q.y - 1330 * ky, Math.max(8, 260 * kx), '#fff'); }
      else if(o.k === 'house'){ var hw = 900 * kx, hh2 = 520 * ky; ctx.fillStyle = ['#b86a4a', '#c8a46a', '#7a8aa8'][o.v]; ctx.fillRect(sx - hw / 2, Q.y - hh2, hw, hh2); ctx.fillStyle = '#4a3a42'; exTri(sx, Q.y - hh2 - 330 * ky, sx - hw * .62, Q.y - hh2, sx + hw * .62, Q.y - hh2); ctx.fillStyle = '#f4f8fc'; exTri(sx, Q.y - hh2 - 330 * ky, sx - hw * .28, Q.y - hh2 - 330 * ky * .55, sx + hw * .28, Q.y - hh2 - 330 * ky * .55);
        ctx.fillStyle = '#ffd27a'; ctx.fillRect(sx - hw * .34, Q.y - hh2 * .75, hw * .22, hh2 * .32); ctx.fillRect(sx + hw * .12, Q.y - hh2 * .75, hw * .22, hh2 * .32); ctx.fillStyle = '#3a2418'; ctx.fillRect(sx - hw * .07, Q.y - hh2 * .5, hw * .14, hh2 * .5); GL(sx, Q.y - hh2 * .55, Math.max(8, 420 * kx), .25, '255,200,120'); }
      else if(o.k === 'lamp'){ var ld = o.o < 0 ? 1 : -1, lx = sx + ld * 300 * kx; ctx.fillStyle = '#2a2d36'; ctx.fillRect(sx - 25 * kx, Q.y - 1700 * ky, 50 * kx, 1700 * ky); ctx.fillRect(Math.min(sx, lx), Q.y - 1700 * ky, Math.abs(lx - sx), 40 * ky); ctx.fillStyle = '#fff2c8'; ctx.fillRect(lx - 70 * kx, Q.y - 1680 * ky, 140 * kx, 40 * ky); GL(lx, Q.y - 1660 * ky, Math.max(8, 800 * kx), .6, '255,214,140'); }
      else if(o.k === 'post'){ ctx.fillStyle = '#f4f8fc'; ctx.fillRect(sx - 14 * kx, Q.y - 170 * ky, 28 * kx, 170 * ky); ctx.fillStyle = '#e8382e'; ctx.fillRect(sx - 14 * kx, Q.y - 130 * ky, 28 * kx, 40 * ky); }
      else if(o.k === 'chev'){ ctx.fillStyle = '#16120e'; ctx.fillRect(sx - 18 * kx, Q.y - 700 * ky, 36 * kx, 700 * ky); ctx.fillStyle = '#f0c030'; ctx.fillRect(sx - 170 * kx, Q.y - 1100 * ky, 340 * kx, 400 * ky); ctx.strokeStyle = '#16120e'; ctx.lineWidth = Math.max(1, 38 * kx); ctx.beginPath(); ctx.moveTo(sx - o.d * 70 * kx, Q.y - 1040 * ky); ctx.lineTo(sx + o.d * 70 * kx, Q.y - 900 * ky); ctx.lineTo(sx - o.d * 70 * kx, Q.y - 760 * ky); ctx.stroke(); }
      else if(o.k === 'board'){ ctx.fillStyle = '#2a2d36'; ctx.fillRect(sx - 20 * kx, Q.y - 1500 * ky, 40 * kx, 1500 * ky); ctx.fillStyle = '#1d5fa8'; rr(sx - 380 * kx, Q.y - 1900 * ky, 760 * kx, 420 * ky, 20 * kx); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1, 24 * kx); ctx.stroke(); TX(o.t, sx, Q.y - 1690 * ky, Math.max(6, 170 * kx), '#fff'); }
      ctx.globalAlpha = 1; } }
  var hz = ctx.createLinearGradient(0, EX_HY - 30, 0, EX_HY + 60); hz.addColorStop(0, 'rgba(250,224,196,0)'); hz.addColorStop(.5, 'rgba(250,224,196,.5)'); hz.addColorStop(1, 'rgba(250,224,196,0)'); ctx.fillStyle = hz; ctx.fillRect(0, EX_HY - 30, W, 90);
  var hl = ctx.createRadialGradient(W / 2, 430, 10, W / 2, 430, 230); hl.addColorStop(0, 'rgba(255,238,190,.22)'); hl.addColorStop(1, 'rgba(255,238,190,0)'); ctx.fillStyle = hl; ctx.fillRect(0, 250, W, 260);
  exSnow(60); for(i = 0; i < 9; i++){ ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc((((i * 71) % W) + Math.sin(t + i) * 20 + W) % W, ((i * 131) % 400 + t * (60 + i * 9)) % 420, 2.6 + (i % 3), 0, 7); ctx.fill(); }
  exCockpit(e);
  if(e.flash > 0){ ctx.fillStyle = 'rgba(255,50,30,' + (e.flash * .5) + ')'; ctx.fillRect(0, 0, W, H); }
  // интерфейс
  ctx.fillStyle = 'rgba(20,12,6,.82)'; rr(8, 100, 344, 46, 12); ctx.fill(); ctx.strokeStyle = '#b38a4a'; ctx.lineWidth = 1.5; rr(8, 100, 344, 46, 12); ctx.stroke();
  var tot = T.fin * EX_SEGL, pr = Math.min(1, e.z / tot);
  TX('ВОЖДЕНИЕ', 22, 116, 12, '#ffd890', 'left'); TX(Math.round(pr * 100) + '%', 108, 116, 12, '#e8dcc0', 'left');
  ctx.fillStyle = '#0a0705'; rr(22, 128, 190, 9, 4); ctx.fill(); if(pr > 0){ var pg = ctx.createLinearGradient(22, 0, 212, 0); pg.addColorStop(0, '#c87838'); pg.addColorStop(1, '#ffd890'); ctx.fillStyle = pg; rr(22, 128, Math.max(8, 190 * pr), 9, 4); ctx.fill(); }
  TX('ОШИБКИ', 288, 114, 10, '#e8dcc0'); for(i = 0; i < 3; i++) exHeart(262 + i * 26, 132, 1.0, e.hits <= i ? '#e8503a' : '#3a2a22');
  if(e.msg){ var ma = Math.max(0, Math.min(1, e.msg.k / .3, (3 - e.msg.k) / .4)); ctx.save(); ctx.globalAlpha = ma; ctx.fillStyle = 'rgba(14,9,5,.8)'; rr(30, 156, 300, 30, 15); ctx.fill(); TX(e.msg.t, W / 2, 171, 12, '#ffe8b0'); ctx.restore(); }
  if(e.err){ ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, (1.8 - e.err.k) / .4)); ctx.fillStyle = 'rgba(150,30,22,.9)'; rr(30, 196, 300, 30, 15); ctx.fill(); TX(e.err.t, W / 2, 211, 12, '#fff'); ctx.restore(); }
  if(e.stage === 'drive' && e.cd > 0){
    var cn = Math.ceil(e.cd), fr = e.cd - Math.floor(e.cd); ctx.fillStyle = 'rgba(14,9,5,.55)'; ctx.beginPath(); ctx.arc(W / 2, 300, 66, 0, 7); ctx.fill(); ctx.strokeStyle = '#ffd890'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(W / 2, 300, 66, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - fr)); ctx.stroke();
    TX(String(cn), W / 2, 302, 72 - (1 - fr) * 8, '#ffd890'); TX('ПРИГОТОВЬСЯ', W / 2, 382, 12, '#e8dcc0');
  }else if(e.stage === 'drive' && e.dt < 4){ ctx.save(); ctx.globalAlpha = Math.min(1, (4 - e.dt) / 1.2); ctx.fillStyle = 'rgba(14,9,5,.7)'; rr(40, 396, 280, 28, 14); ctx.fill(); TX('◀  зажми экран слева / справа  ▶', W / 2, 410, 11, '#ffe8b0'); ctx.restore(); if(e.dt < 1) TX('ПОЕХАЛИ!', W / 2, 300, 36, 'rgba(255,216,144,' + (1 - e.dt) + ')'); }
}
function exResultCard(e){
  var k = Math.min(1, e.rt / .5), s = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2); if(k <= 0) return;
  ctx.fillStyle = 'rgba(8,5,2,' + (.55 * k) + ')'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, 230); ctx.rotate(-.05 * (1 - k * .6)); ctx.scale(s * .98, s * .98); ctx.globalAlpha = Math.min(1, k * 1.6);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; rr(-124, -64, 260, 156, 14); ctx.fill();
  if(e.pass){
    var cg = ctx.createLinearGradient(-128, -76, 128, 76); cg.addColorStop(0, '#f6f0da'); cg.addColorStop(1, '#d8d0b0'); ctx.fillStyle = cg; rr(-128, -76, 256, 152, 14); ctx.fill(); ctx.strokeStyle = '#8a6a34'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#2a8a86'; ctx.save(); rr(-128, -76, 256, 30, 14); ctx.clip(); ctx.fillRect(-128, -76, 256, 30); ctx.restore(); TX('ВОДИТЕЛЬСКОЕ УДОСТОВЕРЕНИЕ', 0, -61, 11, '#fff');
    ctx.fillStyle = '#c8e4ec'; rr(-114, -36, 76, 92, 6); ctx.fill(); ctx.save(); rr(-114, -36, 76, 92, 6); ctx.clip(); drawHero(-76, 62, .72, 1, {t: game.time, clean: true}); ctx.restore(); ctx.strokeStyle = '#8a6a34'; ctx.lineWidth = 1.5; rr(-114, -36, 76, 92, 6); ctx.stroke();
    TX('КАТЕГОРИЯ B', -26, -22, 11, '#2a1a0c', 'left'); TX('КОТ-ВОДИТЕЛЬ', -26, -4, 11, '#2a1a0c', 'left'); TX('MILK & PAWS', -26, 14, 11, '#6a4a28', 'left'); TX('ВЫДАНО: ДЕНЬ ' + game.day, -26, 32, 10, '#6a4a28', 'left');
    var hg = ctx.createRadialGradient(98, -14, 2, 98, -14, 22); hg.addColorStop(0, 'rgba(255,240,150,.9)'); hg.addColorStop(.5, 'rgba(120,220,200,.6)'); hg.addColorStop(1, 'rgba(200,120,240,.3)'); ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(98, -14, 20, 0, 7); ctx.fill(); exPaw(98, -14, .9, 'rgba(255,255,255,.75)');
    var sk = Math.min(1, Math.max(0, (e.rt - .45) / .3)), ss = 1 + (1 - sk) * 1.6; if(sk > 0){ ctx.save(); ctx.translate(62, 52); ctx.rotate(-.18); ctx.scale(ss, ss); ctx.globalAlpha = sk; ctx.strokeStyle = '#2a8a3a'; ctx.lineWidth = 3; rr(-40, -13, 80, 26, 5); ctx.stroke(); TX('СДАНО', 0, 0, 16, '#2a8a3a'); ctx.restore(); }
  }else{
    ctx.fillStyle = '#f4f0e4'; rr(-128, -76, 256, 152, 8); ctx.fill(); ctx.strokeStyle = '#9a9a9a'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#7a8a9a'; ctx.fillRect(-128, -76, 256, 30); TX('ЭКЗАМЕНАЦИОННЫЙ ЛИСТ', 0, -61, 11, '#fff');
    ctx.strokeStyle = 'rgba(40,40,60,.35)'; ctx.lineWidth = 1.5; for(var i = 0; i < 5; i++){ ctx.beginPath(); ctx.moveTo(-108, -26 + i * 22); ctx.lineTo(108, -26 + i * 22); ctx.stroke(); }
    TX('Попытка № ' + LIC().tries, -108, -34, 11, '#4a4a5a', 'left');
    var sk2 = Math.min(1, Math.max(0, (e.rt - .45) / .3)), ss2 = 1 + (1 - sk2) * 1.6; if(sk2 > 0){ ctx.save(); ctx.translate(0, 12); ctx.rotate(-.2); ctx.scale(ss2, ss2); ctx.globalAlpha = sk2; ctx.strokeStyle = '#c8302a'; ctx.lineWidth = 4; rr(-80, -22, 160, 44, 6); ctx.stroke(); TX('НЕ СДАНО', 0, 1, 26, '#c8302a'); ctx.restore(); }
  }
  ctx.restore();
}
function renderExam(){
  var e = EX; if(!e){ ctx.fillStyle = '#0a0705'; ctx.fillRect(0, 0, W, H); return; }
  var sh = e.scene === 'road' && e.shake > 0;
  if(sh){ ctx.save(); ctx.translate((Math.random() - .5) * 14 * e.shake, (Math.random() - .5) * 10 * e.shake); }
  if(e.scene === 'front') exFront(e); else if(e.scene === 'road') exRoad(e); else exClass(e);
  if(sh) ctx.restore();
  if(e.stage === 'result') exResultCard(e);
  var vg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 430); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.32)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  var fa = e.fade; if(e.stage === 'front' && e.t > 2.3) fa = Math.max(fa, Math.min(1, (e.t - 2.3) / .7));
  if(fa > 0){ ctx.fillStyle = 'rgba(0,0,0,' + fa + ')'; ctx.fillRect(0, 0, W, H); }
}

