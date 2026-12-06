/* ===================== ПРАВА И МАШИНА ===================== */
/* Машину отец отдаёт на 14-й день. До этого нужно сдать на права: звонок приходит на 10-й день,
   экзамен (отдельная сцена автошколы) = 5 вопросов (нужно 4 верных) + вождение. Не сдал — звонок и пересдача на следующий день.
   Первые 3 попытки бесплатные, начиная с 4-й каждая стоит 100 ◈. */
var CAR_DAY = 14, CAR_DEP = 8 * 60 + 20, LIC_FEE = 100, LIC_FREE = 3;
function licDef(){ return {callDay: 10, tries: 0, passed: false, called: false, calledDay: 0, lastTry: 0, pend: false, gift: false, nolic: false}; }
function licClean(o){ var d = licDef(); if(o && typeof o === 'object'){ d.tries = o.tries | 0; d.passed = !!o.passed; d.called = !!o.called; d.calledDay = o.calledDay | 0; d.lastTry = o.lastTry | 0; d.pend = !!o.pend; d.gift = !!o.gift; d.nolic = !!o.nolic; } return d; }
function LIC(){ if(!game.lic) game.lic = licDef(); return game.lic; }
function byCar(){ return hasCar() && !game.useBus && EXT().fuel > 0; }
function hasCar(){ var l = LIC(); return !!l.passed && game.day >= CAR_DAY; }
function licNeeded(){ var l = LIC(); return !l.passed && l.called && !l.pend && l.lastTry !== game.day; }
function licFee(){ return LIC().tries >= LIC_FREE; }
function licMorning(){
  var l = LIC();
  if(!game.tutDone) return '';
  /* звонок из автошколы: нужно самому поднять трубку (см. phoneRing); отец отдаёт машину отдельной сценой (carGiftWatch) */
  if(!l.passed && game.day >= l.callDay && (!l.called || l.calledDay < game.day)){ l.pend = true; l.nextRing = 0; }
  return '';
}
/* ---- телефонный звонок: настоящий входящий вызов, нужно самому поднять трубку ---- */
var PH = null;
function phStyle(){
  if(document.getElementById('phcss')) return;
  var st = document.createElement('style'); st.id = 'phcss';
  st.textContent = [
    '@keyframes phshake{0%,62%,100%{transform:translateX(0)}6%{transform:translateX(-4px) rotate(-.5deg)}14%{transform:translateX(4px) rotate(.5deg)}22%{transform:translateX(-4px) rotate(-.5deg)}30%{transform:translateX(4px) rotate(.5deg)}38%{transform:translateX(-3px)}46%{transform:translateX(3px)}54%{transform:translateX(-2px)}}',
    '@keyframes phring{0%{transform:scale(.92);opacity:.8}100%{transform:scale(1.85);opacity:0}}',
    '@keyframes phpulse{0%,100%{box-shadow:0 0 0 0 rgba(110,220,120,.6),0 4px 0 #0a0705}60%{box-shadow:0 0 0 .8em rgba(110,220,120,0),0 4px 0 #0a0705}}',
    '@keyframes phbuzz{0%,100%{transform:rotate(0)}12%,36%,60%{transform:rotate(-12deg)}24%,48%,72%{transform:rotate(12deg)}84%{transform:rotate(0)}}',
    '#phov{position:absolute;left:0;top:0;right:0;bottom:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:.9em;background:radial-gradient(ellipse at 50% 28%,rgba(70,44,20,.95),rgba(6,4,2,.97) 78%);animation:fadein .25s ease-out both}',
    '#phov .ph{position:relative;width:100%;max-width:24em;height:100%;max-height:40em;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:2em 1.1em 1.5em;border:2px solid #7a5a30;border-radius:2em;background:linear-gradient(#1f150d,#0b0704);box-shadow:0 0 0 4px #0a0705,0 0 0 5px #9a7a3c,0 18px 50px rgba(0,0,0,.85),inset 0 0 36px rgba(200,120,56,.1);font-family:var(--serif);color:#f5e6c8}',
    '#phov .ph:before{content:"";position:absolute;top:.55em;left:50%;width:4.4em;height:.45em;margin-left:-2.2em;border-radius:99px;background:#050302;box-shadow:inset 0 1px 2px #000,0 0 0 1px #3a2a18}',
    '#phov.ring .ph{animation:phshake 1.6s infinite}',
    '#phov .phst{color:#d8b068;font-weight:bold;letter-spacing:3px;font-size:.82em;text-align:center;margin-top:.6em}',
    '#phov .phst b{color:#9ae08a;letter-spacing:2px}',
    '#phov .phcen{display:flex;flex-direction:column;align-items:center;gap:.55em;text-align:center}',
    '#phov .phav{position:relative;width:7em;height:7em;border-radius:50%;background:radial-gradient(circle at 50% 32%,#8a5a32,#2a180c);border:3px solid #d8b068;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px #0a0705,0 8px 20px rgba(0,0,0,.6)}',
    '#phov .phav span{font-size:3.5em;line-height:1;display:block}',
    '#phov .phav i{position:absolute;right:-.35em;bottom:-.2em;width:2.5em;height:2.5em;border-radius:50%;background:#1f150d;border:2px solid #d8b068;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:1.3em}',
    '#phov.ring .phav:before,#phov.ring .phav:after{content:"";position:absolute;left:-.25em;top:-.25em;right:-.25em;bottom:-.25em;border:2px solid #7ad87a;border-radius:50%;animation:phring 1.7s infinite}',
    '#phov.ring .phav:after{animation-delay:.85s}',
    '#phov.ring .phav span{animation:phbuzz 1s infinite}',
    '#phov .phav.sm{width:3.2em;height:3.2em;border-width:2px;flex:none}#phov .phav.sm span{font-size:1.8em}#phov .phav.sm i{display:none}',
    '#phov .phnm{font-size:1.45em;font-weight:bold;color:#fff0d0;line-height:1.15;text-shadow:0 2px 0 #000}',
    '#phov .phnm.sm{font-size:1.05em}',
    '#phov .phsub{color:#b8a47c;font-size:.9em;letter-spacing:1px}',
    '#phov .phrow{display:flex;justify-content:space-around;width:100%;padding:0 .4em}',
    '#phov .phc{display:flex;flex-direction:column;align-items:center;gap:.55em;color:#d8c8a8;font-size:.85em;letter-spacing:1px}',
    '#phov .phbtn{width:3.6em;height:3.6em;border-radius:50%;border:2px solid rgba(255,255,255,.3);font-size:1.5em;line-height:1;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 0 #0a0705;touch-action:manipulation}',
    '#phov .phbtn.yes{background:radial-gradient(circle at 40% 30%,#6ad46c,#2a7a2e);animation:phpulse 1.1s infinite}',
    '#phov .phbtn.no{background:radial-gradient(circle at 40% 30%,#ee7660,#9a2a20)}',
    '#phov .phbtn:active{transform:translateY(3px);box-shadow:none}',
    '#phov .phhd{display:flex;align-items:center;gap:.8em;align-self:stretch;margin-top:.2em}',
    '#phov .phbub{flex:1;align-self:stretch;display:flex;align-items:center;padding:.8em 0;min-height:0}',
    '#phov .phtx{position:relative;width:100%;background:linear-gradient(#3c2a19,#241508);border:1px solid #9a7a3c;border-radius:16px 16px 16px 4px;padding:.9em 1em;font-size:1.06em;line-height:1.45;text-align:left;box-shadow:0 5px 16px rgba(0,0,0,.55);min-height:6em;cursor:pointer}',
    '#phov .phopts{align-self:stretch;display:flex;flex-direction:column;gap:.4em;min-height:4em}',
    '#phov .phopts .bt{display:block;width:100%;text-align:left;font-family:var(--serif);font-size:1.02em;letter-spacing:0;padding:.65em .8em;border-radius:10px;animation:rise .2s ease-out both}',
    '#phov .phopts .bt.no{text-align:center}'
  ].join('');
  document.head.appendChild(st);
}
function phFrame(inner, ring){
  phStyle(); var o = $('phov');
  if(!o){ o = document.createElement('div'); o.id = 'phov'; $('ui').appendChild(o); }
  o.className = ring ? 'ring' : ''; o.innerHTML = '<div class="ph">' + inner + '</div>'; o.style.display = 'flex'; return o;
}
function phTime(){ var s = PH ? PH.sec : 0, m = Math.floor(s / 60); s = s % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
function phStopRing(){ if(PH){ clearInterval(PH.iv); clearTimeout(PH.to); PH.iv = 0; PH.to = 0; } }
function phClose(){ var o = $('phov'); if(o) o.style.display = 'none'; if(PH){ clearInterval(PH.iv); clearTimeout(PH.to); clearInterval(PH.tm); clearInterval(PH.tw); } }
function phCanRing(pend, nextRing){
  return !!pend && !PH && game.tutDone && game.phase === 'home' && game.homeReady && !HM.act && !HM.menu && !HM.fadeCb && HM.fade <= .1 && game.clock >= (nextRing || 0);
}
function licPhoneWatch(){
  var l = LIC();
  if(!phCanRing(l.pend, l.nextRing)) return;
  phoneRing({name: 'Автошкола «Усатый водитель»', em: '🐱', badge: '🚗', talk: phTalk,
    miss: function(){ LIC().nextRing = game.clock + 45; },
    end: function(){ var l = LIC(); l.pend = false; l.called = true; l.calledDay = game.day; save(); sayHm('Нужно сдать на права. Выходи через входную дверь.', 4.5); showEvent('🪪 Автошкола ждёт тебя сегодня. Выходи через входную дверь.'); }});
}
function phoneRing(call){
  HM.menu = true; HM.dir = 0; PH = {iv: 0, to: 0, tm: 0, tw: 0, sec: 0, call: call};
  function ring(){
    [0, 130, 300, 430, 900, 1030].forEach(function(d, k){ setTimeout(function(){ if(PH && PH.iv) tone(k % 2 ? 1040 : 1320, .09, 'square', .04); }, d); }); vib([160, 90, 160, 90, 300]);
  }
  ring(); PH.iv = setInterval(ring, 2000);
  phFrame('<div class="phst">ВХОДЯЩИЙ ЗВОНОК</div>'
    + '<div class="phcen"><div class="phav"><span>' + call.em + '</span><i>' + call.badge + '</i></div><div class="phnm">' + call.name + '</div><div class="phsub">мобильный · звонит…</div></div>'
    + '<div class="phrow"><div class="phc"><button class="phbtn no" id="phno">✖</button>Сбросить</div><div class="phc"><button class="phbtn yes" id="phyes">📞</button>Ответить</div></div>', true);
  $('phyes').onclick = function(){
    au(); sClick(); phStopRing(); PH.sec = 0;
    PH.tm = setInterval(function(){ PH.sec++; var t = $('phtm'); if(t) t.textContent = phTime(); }, 1000);
    tone(880, .08, 'triangle', .05); call.talk();
  };
  $('phno').onclick = function(){ au(); sClick(); phMiss(true); };
  PH.to = setTimeout(function(){ phMiss(false); }, 22000);
}
function phMiss(declined){
  var call = PH && PH.call; phClose(); PH = null; HM.menu = false; if(call && call.miss) call.miss();
  if(declined) sayHm('Сбросил. Наверное, перезвонят…', 3.5);
  else{ showEvent('📞 Пропущенный звонок: ' + (call ? call.name : '') + '. Перезвонят позже.'); tone(300, .2, 'sawtooth', .05); }
}
function phNode(text, opts){
  var P = PH; if(!P) return;
  phFrame('<div class="phst">ИДЁТ РАЗГОВОР · <b id="phtm">' + phTime() + '</b></div>'
    + '<div class="phhd"><div class="phav sm"><span>' + P.call.em + '</span></div><div><div class="phnm sm">' + P.call.name + '</div><div class="phsub">на связи</div></div></div>'
    + '<div class="phbub"><div class="phtx" id="phtx"></div></div><div class="phopts" id="phopts"></div>', false);
  var el = $('phtx'), box = $('phopts'), shown = false, n = 0;
  function showOpts(){
    if(shown) return; shown = true; clearInterval(P.tw); el.textContent = text; box.innerHTML = '';
    opts.forEach(function(o){ var b = document.createElement('button'); b.className = 'bt' + (o.cls ? ' ' + o.cls : ''); b.textContent = o.t; b.onclick = function(){ au(); sClick(); o.f(); }; box.appendChild(b); });
  }
  clearInterval(P.tw);
  P.tw = setInterval(function(){ n++; el.textContent = text.slice(0, n); if(n % 2 === 0) tone(340 + Math.random() * 180, .035, 'triangle', .02); if(n >= text.length) showOpts(); }, 26);
  el.onclick = showOpts;
}
function phEnd(){
  var call = PH.call;
  if(PH){ clearInterval(PH.tm); clearInterval(PH.tw); }
  tone(300, .12, 'sine', .05); setTimeout(function(){ tone(220, .18, 'sine', .05); }, 120);
  phFrame('<div class="phst">ЗВОНОК ЗАВЕРШЁН</div><div class="phcen"><div class="phav"><span>' + call.em + '</span><i>' + call.badge + '</i></div><div class="phnm">' + call.name + '</div><div class="phsub">' + phTime() + '</div></div><div style="height:3.6em"></div>', false);
  setTimeout(function(){ phClose(); PH = null; HM.menu = false; if(call.end) call.end(); }, 900);
}
function phTalk(){
  var l = LIC();
  function bye(t){ phNode(t, [{t: '✖ Положить трубку', cls: 'no', f: phEnd}]); }
  if(l.tries === 0){
    phNode('Алло! Это автошкола «Усатый водитель». Вы записаны на сдачу на права — помните?', [
      {t: 'Да, помню!', f: function(){ bye('Отлично! Приходите сегодня: сначала 5 вопросов по правилам, потом вождение. Отец ведь обещал отдать вам машину, а без прав никак. Ждём вас!'); }},
      {t: 'Ой, а можно как-нибудь потом?', f: function(){ bye('Потом не получится: без прав отец машину не отдаст. Приходите сегодня, мы ждём!'); }}]);
  }else{
    var fee = licFee() ? 'Пересдача теперь платная: ' + LIC_FEE + ' ◈ за каждую попытку.' : 'Бесплатных попыток осталось: ' + Math.max(0, LIC_FREE - l.tries) + '.';
    phNode('Алло, это автошкола. Вы не сдали — ничего, бывает! Приходите на пересдачу сегодня. ' + fee, [
      {t: 'Приду!', f: function(){ bye('Вот и славно. Ждём вас, не опаздывайте!'); }},
      {t: 'Я немного волнуюсь…', f: function(){ bye('Не переживайте, у вас получится. Мы всё равно ждём вас сегодня!'); }}]);
  }
}
var LIC_Q = [
  ['Загорелся красный сигнал светофора. Что делать?', 'Остановиться у стоп-линии', ['Проскочить, пока не поздно', 'Посигналить и ехать']],
  ['Знак «СТОП»: как проезжать?', 'Полностью остановиться и уступить дорогу', ['Притормозить и ехать', 'Ехать, если никого не видно']],
  ['Пешеход вышел на пешеходный переход. Твои действия?', 'Уступить дорогу', ['Посигналить, чтобы ускорился', 'Объехать сзади на скорости']],
  ['Что означает круглый знак с красной каймой и цифрой 40?', 'Ограничение скорости 40 км/ч', ['Минимальная скорость 40 км/ч', 'Номер дороги']],
  ['Кто должен быть пристёгнут ремнём безопасности?', 'Все в машине', ['Только водитель', 'Только на трассе']],
  ['Сзади едет скорая с сиреной и мигалкой. Что делать?', 'Уступить дорогу, прижаться к краю', ['Ускориться и уехать вперёд', 'Продолжать ехать как ехал']],
  ['Когда включать поворотник?', 'Заранее, до начала манёвра', ['В момент поворота', 'Не обязательно, если дорога пустая']],
  ['Ты очень хочешь спать за рулём. Что делать?', 'Остановиться и отдохнуть', ['Открыть окно и ехать дальше', 'Включить громкую музыку']],
  ['Какую дистанцию держать до машины впереди?', 'Безопасную: чтобы успеть затормозить', ['Как можно ближе', 'Любую, главное сигналить']],
  ['Идёт дождь, дорога скользкая. Как ехать?', 'Снизить скорость, не тормозить резко', ['Так же быстро, как по сухой', 'Разогнаться, чтобы не заносило']]
];
function licShuffle(a){ return a.slice().sort(function(){ return Math.random() - .5; }); }
