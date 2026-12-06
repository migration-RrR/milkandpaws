/* ===== JUICE v1: музыка по локациям, звуки, частицы, тряска, реакции котов ===== */
var JX = window.__jx = {p: [], r: [], sh: 0, fl: 0, zone: '', step: 0, nextT: 0, lastMoney: null, lastCoin: 0, idleT: 6, mi: 2, t0: performance.now(), motes: [], shOn: 0};
var mBus = null, mFilt = null, aBus = null, aFilt = null, nz = null;
function rnd(a, b){ return a + Math.random() * (b - a); }
function mf(m){ return 440 * Math.pow(2, (m - 69) / 12); }
function jxOK(){ return ac && outBus && !game.snd.muted; }
function jxInit(){
  if(mBus || !ac || !outBus) return;
  nz = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); var d = nz.getChannelData(0); for(var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  mFilt = ac.createBiquadFilter(); mFilt.type = 'lowpass'; mFilt.frequency.value = 3000; mBus = ac.createGain(); mBus.gain.value = 0; mBus.connect(mFilt); mFilt.connect(outBus);
  aFilt = ac.createBiquadFilter(); aFilt.type = 'lowpass'; aFilt.frequency.value = 400; aBus = ac.createGain(); aBus.gain.value = 0;
  var s = ac.createBufferSource(); s.buffer = nz; s.loop = true; s.connect(aFilt); aFilt.connect(aBus); aBus.connect(outBus); s.start();
}
function env(g, t, a, d, v){ g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(Math.max(.0002, v), t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
function osc(type, f, t, dur, v, a, dest, det){ var o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; if(det) o.detune.value = det; env(g, t, a || .01, dur, v); o.connect(g); g.connect(dest); o.start(t); o.stop(t + (a || .01) + dur + .05); }
function ep(f, t, d, v){ osc('sine', f, t, d, v, .005, mBus); osc('triangle', f * 2, t, d * .5, v * .25, .003, mBus); osc('sine', f * 4, t, d * .15, v * .1, .002, mBus); }
function bassN(f, t, d, v){ osc('sine', f, t, d, v, .01, mBus); osc('triangle', f * 2, t, d * .6, v * .2, .01, mBus); }
function padN(f, t, d, v){ osc('triangle', f, t, d, v, .4, mBus, -6); osc('triangle', f, t, d, v, .4, mBus, 6); }
function bellN(f, t, d, v, dest){ dest = dest || mBus; osc('sine', f, t, d, v, .003, dest); osc('sine', f * 2.76, t, d * .4, v * .3, .002, dest); osc('sine', f * 5.4, t, d * .15, v * .12, .002, dest); }
function nzHit(t, dur, v, type, freq, q){ var s = ac.createBufferSource(); s.buffer = nz; var f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q || 1; var g = ac.createGain(); env(g, t, .002, dur, v); s.connect(f); f.connect(g); g.connect(mBus); s.start(t, Math.random()); s.stop(t + dur + .03); }
function kick(t, v){ var o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); env(g, t, .003, .16, v); o.connect(g); g.connect(mBus); o.start(t); o.stop(t + .25); }
function Zc(b, o){ var r = {}, k; for(k in b) r[k] = b[k]; for(k in o) r[k] = o[k]; return r; }
var PM = [62, 65, 67, 69, 72, 74], PC = [60, 62, 64, 67, 69, 72];
var BAR = {bpm: 84, sw: .3, ch: [[50, 57, 60, 64], [43, 53, 59, 64], [48, 55, 59, 64], [45, 55, 61, 64]], comp: [0, 3, 6], mel: PM, mp: .3, mi: 'ep', hat: 1, bass: 'walk', cut: 3600, v: 1};
var Z = {
  bar: BAR, kit: Zc(BAR, {mel: null, cut: 1500, v: .9}), sto: Zc(BAR, {mel: null, comp: [0], hat: 0, cut: 800, v: .9, pad: 1}),
  home: {bpm: 66, ch: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], arp: [0, 1, 2, 1, 0, 1, 2, 1], pad: 1, bass: 'root', cut: 4500, v: .9},
  store: {bpm: 108, ch: [[48, 52, 55, 60], [43, 50, 55, 59], [45, 52, 57, 60], [41, 48, 53, 57]], comp: [0, 4], mel: PC, mp: .45, mi: 'bell', hat: 1, bass: 'off', kick: 1, cut: 4200, v: .9},
  cafe: {bpm: 96, sw: .15, ch: [[48, 55, 59, 64], [45, 55, 60, 64], [50, 57, 60, 65], [43, 53, 59, 62]], comp: [0, 3, 4, 7], mel: PC, mp: .35, mi: 'bell', hat: 1, bass: 'root', cut: 4000, v: 1},
  drive: {bpm: 120, ch: [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]], comp: [2, 6], mel: PC, mp: .4, mi: 'ep', hat: 1, bass: 'pulse', kick: 1, cut: 2800, v: 1},
  title: {bpm: 60, ch: [[50, 57, 60, 64], [46, 53, 57, 62], [53, 57, 60, 64], [48, 55, 60, 64]], arp: [-1, 2, -1, -1, 1, -1, 3, -1], pad: 1, bass: 'root', cut: 3000, v: 1},
  summ: {bpm: 72, ch: [[48, 55, 60, 64], [43, 50, 55, 59]], arp: [0, -1, 2, -1, 3, -1, 2, -1], pad: 1, cut: 4000, v: .9},
  calm: {bpm: 60, ch: [[48, 55, 60, 64], [45, 52, 57, 60]], pad: 1, cut: 1800, v: .6},
  sad: {bpm: 54, ch: [[45, 52, 57, 60], [41, 48, 53, 57]], arp: [-1, -1, 2, -1, -1, -1, 1, -1], pad: 1, cut: 1400, v: .8}
};
var AMB = {bar: [420, .07], kit: [2600, .03], sto: [180, .09], home: [300, .03], store: [700, .05], cafe: [800, .06], drive: [240, .1], title: [500, .04], summ: [300, .02], calm: [300, .02], sad: [200, .04]};
function zoneNow(){
  var p = game.phase; if(game.cat && game.cat.dead === true) return 'sad';
  if(p === 'play') return game.view === 1 ? 'kit' : (game.view === -1 ? 'sto' : 'bar');
  return {title: 'title', home: 'home', store: 'store', cafe: 'cafe', drive: 'drive', summary: 'summ', cut: 'calm', exam: 'calm'}[p] || 'bar';
}
function jxStep(z, st, t, sd){
  var bar = Math.floor(st / 8), s = st % 8, ch = z.ch[bar % z.ch.length], v = game.snd.bgm * 1.6 * (z.v || 1), tt = t + ((s & 1) && z.sw ? z.sw * sd : 0), r = ch[0] - 12;
  if(z.pad && s === 0) ch.forEach(function(m){ padN(mf(m), t, sd * 7.6, .045 * v); });
  if(z.bass === 'walk'){ if(s % 2 === 0) bassN(mf(r + [0, 4, 7, 9][s >> 1]), t, sd * 1.8, .16 * v); }
  else if(z.bass === 'root'){ if(s === 0) bassN(mf(r), t, sd * 4, .15 * v); if(s === 4) bassN(mf(r + 7), t, sd * 3, .11 * v); }
  else if(z.bass === 'pulse'){ bassN(mf(r + ((s & 1) ? 12 : 0)), t, sd * .9, (s & 1 ? .08 : .15) * v); }
  else if(z.bass === 'off'){ if(s & 1) bassN(mf(r), t, sd * .8, .13 * v); }
  if(z.comp && z.comp.indexOf(s) >= 0) ch.forEach(function(m, i){ ep(mf(m), tt + i * .012, sd * 3, .04 * v); });
  if(z.arp && z.arp[s] >= 0) bellN(mf(ch[z.arp[s] % ch.length] + 12), t, sd * 5, .05 * v);
  if(z.mel && s % 2 === 0 && Math.random() < z.mp){
    JX.mi = Math.max(0, Math.min(z.mel.length - 1, JX.mi + (Math.random() < .5 ? -1 : 1) * (Math.random() < .3 ? 2 : 1)));
    var f = mf(z.mel[JX.mi] + 12); if(z.mi === 'bell') bellN(f, tt, sd * 3, .04 * v); else ep(f, tt, sd * 2.5, .045 * v);
  }
  if(z.hat && (s & 1)) nzHit(tt, .04, .035 * v, 'highpass', 7000);
  if(z.kick && (s === 0 || s === 4)) kick(t, .22 * v);
}
function setZone(zn){
  var t = ac.currentTime, z = Z[zn] || Z.bar, a = AMB[zn] || AMB.bar;
  if(JX.zone === 'title' || zn === 'title') JX.lastMoney = game.money;
  JX.zone = zn; JX.step = 0; JX.mi = 2; JX.nextT = t + .15;
  mBus.gain.cancelScheduledValues(t); mBus.gain.setValueAtTime(Math.max(.0001, mBus.gain.value), t); mBus.gain.linearRampToValueAtTime(.0001, t + .12); mBus.gain.linearRampToValueAtTime(1, t + 1.0);
  mFilt.frequency.setTargetAtTime(z.cut, t, .2); aFilt.frequency.setTargetAtTime(a[0], t, .3);
}
function meow(p, v, d){
  if(!jxOK() || game.snd.sfx <= .01) return; var t = ac.currentTime, o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); d = d || .42; p = p || 620;
  o.type = 'sawtooth'; o.frequency.setValueAtTime(p * .8, t); o.frequency.linearRampToValueAtTime(p * 1.25, t + d * .35); o.frequency.linearRampToValueAtTime(p * .7, t + d);
  f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(2000, t + d * .35); f.frequency.linearRampToValueAtTime(800, t + d);
  env(g, t, .04, d, (v || .06) * game.snd.sfx * 2.2); o.connect(f); f.connect(g); g.connect(outBus); o.start(t); o.stop(t + d + .08);
}
function sfxOK(){ return jxOK() && game.snd.sfx > .01; }
function bellS(f, dt, d, v){ if(!sfxOK()) return; bellN(f, ac.currentTime + (dt || 0), d, v * game.snd.sfx * 2.4, outBus); }
function coinS(n){ var now = performance.now(); if(now - JX.lastCoin < 90) return; JX.lastCoin = now; n = Math.min(4, Math.max(1, n)); for(var i = 0; i < n; i++) bellS(1568 * (1 + i * .125) + Math.random() * 20, i * .065, .35, .06); bellS(3136, n * .065, .25, .025); }
function spendS(){ bellS(880, 0, .2, .05); bellS(659, .08, .28, .05); }
function perfectS(){ [1047, 1319, 1568, 2093].forEach(function(f, i){ bellS(f, i * .06, .5, .05); }); }
function badS(){ if(!sfxOK()) return; var t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(55, t + .2); env(g, t, .005, .25, .35 * game.snd.sfx); o.connect(g); g.connect(outBus); o.start(t); o.stop(t + .35); }
function eventS(){ bellS(784, 0, .4, .05); bellS(1047, .12, .6, .05); }
function jxAmb(zn){
  if(!sfxOK()) return; var t = ac.currentTime, k = game.snd.sfx;
  if(zn === 'bar' || zn === 'cafe'){ if(Math.random() < .5) bellS(2400 + rnd(0, 600), 0, .25, .02); else meow(rnd(520, 760), .035); }
  else if(zn === 'kit'){ var o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(800, t + .07); env(g, t, .004, .09, .06 * k); o.connect(g); g.connect(outBus); o.start(t); o.stop(t + .15); }
  else if(zn === 'home'){ meow(rnd(480, 700), .03); }
  else if(zn === 'store'){ bellS(988, 0, .6, .025); bellS(784, .35, .8, .025); }
  else if(zn === 'sto'){ var o2 = ac.createOscillator(), g2 = ac.createGain(); o2.frequency.value = 70; env(g2, t, .01, .3, .12 * k); o2.connect(g2); g2.connect(outBus); o2.start(t); o2.stop(t + .4); }
}
function jxTick(){
  if(!ac || !outBus) return; jxInit(); if(!mBus) return;
  var zn = zoneNow(); if(zn !== JX.zone) setZone(zn);
  var t = ac.currentTime, on = !game.snd.muted && game.snd.bgm > .01 && ac.state === 'running';
  aBus.gain.setTargetAtTime(game.snd.muted ? 0 : (AMB[zn] || AMB.bar)[1] * game.snd.sfx, t, .3);
  if(!on){ if(JX.nextT) JX.nextT = 0; return; }
  var z = Z[JX.zone] || Z.bar, sd = 30 / z.bpm;
  if(JX.nextT < t) JX.nextT = t + .05;
  while(JX.nextT < t + .25){ jxStep(z, JX.step++, JX.nextT, sd); JX.nextT += sd; }
  if(Math.random() < .018) jxAmb(zn);
}
/* --- частицы и тряска --- */
function pp(o){ if(JX.p.length > 240) JX.p.shift(); o.m = o.t; o.rot = o.rot || rnd(0, 6); o.vr = o.vr || 0; o.g = o.g || 0; o.sz = o.sz || 3; JX.p.push(o); }
function coins(x, y, n){ for(var i = 0; i < n; i++) pp({k: 'coin', x: x + rnd(-8, 8), y: y, vx: rnd(-50, 50), vy: -rnd(90, 170), g: 380, t: 1.1, vr: rnd(8, 16), sz: 3.2}); }
function sparks(x, y, n, col){ for(var i = 0; i < n; i++){ var a = rnd(0, 6.28), s = rnd(30, 100); pp({k: 'spark', x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, g: 90, t: rnd(.4, .8), col: col || '#ffe8a0'}); } }
function confetti(x, y, n){ var cs = ['#ff7a90', '#ffd23c', '#7ad0ff', '#9ae07a', '#d09aff']; for(var i = 0; i < n; i++) pp({k: 'conf', x: x, y: y, vx: rnd(-90, 90), vy: -rnd(60, 190), g: 260, t: rnd(.9, 1.6), vr: rnd(-12, 12), col: cs[i % 5]}); }
function glyph(x, y, txt, col, sz){ pp({k: 'txt', x: x, y: y, vx: rnd(-10, 10), vy: -rnd(28, 46), g: 0, t: 1.5, txt: txt, col: col, sz: sz || 16}); }
function shake(a){ JX.sh = Math.max(JX.sh, a); }
function jxFloat(x, y, s, col){
  var m = /\+(\d+) ◈/.exec(s); if(m) coins(x, y, Math.min(10, 2 + ((+m[1]) / 4 | 0)));
  if(s.indexOf('♥') >= 0){ glyph(x - 14, y - 6, '♥', '#ff7a90', 18); glyph(x + 14, y - 2, '♥', '#ff9ab0', 14); sparks(x, y, 6, '#ffb0c0'); }
  if(s.indexOf('СВЕРХ') >= 0 || s.indexOf('ИДЕАЛЬНО') >= 0){ confetti(x, y, s.indexOf('СВЕРХ') >= 0 ? 40 : 22); JX.fl = .5; shake(2); }
  if(col === '#e06060'){ glyph(x, y - 8, '!', '#e05050', 20); shake(4); }
}
var _af = addFloat; addFloat = function(x, y, txt, col, ttl){ _af.apply(this, arguments); try{ jxFloat(x, y, String(txt), col); }catch(e){} };
var _sr = sRes; sRes = function(r){ _sr(r); try{ if(r === 0) perfectS(); else if(r > 2) badS(); }catch(e){} };
if(typeof showEvent === 'function'){ var _se = showEvent; showEvent = function(){ _se.apply(this, arguments); try{ eventS(); }catch(e){} }; }
function jxMoney(){
  var m = game.money; if(JX.lastMoney === null || zoneNow() !== JX.zone){ JX.lastMoney = m; return; }
  var d = m - JX.lastMoney; JX.lastMoney = m; if(!d || game.phase === 'title') return;
  if(d > 0){ coinS(1 + (d / 6 | 0)); var bs = document.querySelectorAll('#top .bd'); for(var i = 0; i < bs.length; i++) if(bs[i].textContent.indexOf('◈') >= 0){ bs[i].classList.remove('jxpop'); void bs[i].offsetWidth; bs[i].classList.add('jxpop'); } }
  else if(d > -400) spendS();
}
function jxIdle(dt){
  JX.idleT -= dt; if(JX.idleT > 0) return; JX.idleT = rnd(5, 12);
  if(game.phase === 'play' && game.view === 0 && game.cats && game.cats.length && !game.dlg){
    var c = game.cats[(Math.random() * game.cats.length) | 0]; if(c && typeof c.x === 'number'){ glyph(c.x, 196, ['♪', '♥', '✦'][(Math.random() * 3) | 0], '#ffd890', 15); if(Math.random() < .5) meow(rnd(500, 800), .04); }
  }else if(game.phase === 'home' || game.phase === 'store'){ if(Math.random() < .6) meow(rnd(480, 700), .035); }
}
function jxFrame(){
  var now = performance.now(), dt = Math.min(.05, (now - JX.t0) / 1000); JX.t0 = now;
  jxMoney(); jxIdle(dt);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.save();
  var zn = JX.zone; if(zn === 'bar' || zn === 'kit' || zn === 'home' || zn === 'cafe' || zn === 'title'){
    if(!JX.motes.length) for(var i = 0; i < 16; i++) JX.motes.push({x: rnd(0, W), y: rnd(0, H), vx: rnd(-4, 4), vy: rnd(-6, -1), ph: rnd(0, 6)});
    ctx.globalCompositeOperation = 'lighter';
    for(var j = 0; j < JX.motes.length; j++){ var q = JX.motes[j]; q.x += q.vx * dt; q.y += q.vy * dt; q.ph += dt; if(q.y < -4){ q.y = H + 4; q.x = rnd(0, W); } if(q.x < -4) q.x = W; if(q.x > W + 4) q.x = -4;
      ctx.fillStyle = 'rgba(255,214,150,' + (.12 + .1 * Math.sin(q.ph * 1.5)).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(q.x, q.y, 1.3 + Math.sin(q.ph) * .5, 0, 7); ctx.fill(); }
    ctx.globalCompositeOperation = 'source-over';
  }
  for(var k = JX.r.length - 1; k >= 0; k--){ var r = JX.r[k]; r.t -= dt; if(r.t <= 0){ JX.r.splice(k, 1); continue; } var u = 1 - r.t / .35; ctx.strokeStyle = 'rgba(255,232,180,' + ((1 - u) * .5).toFixed(3) + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(r.x, r.y, 4 + u * 14, 0, 7); ctx.stroke(); }
  for(var n = JX.p.length - 1; n >= 0; n--){
    var p = JX.p[n]; p.t -= dt; if(p.t <= 0){ JX.p.splice(n, 1); continue; }
    p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; ctx.globalAlpha = Math.min(1, p.t / (p.m * .5));
    if(p.k === 'coin'){ var w = Math.abs(Math.cos(p.rot)) * p.sz + .6; ctx.fillStyle = '#ffd23c'; ctx.strokeStyle = '#a86b10'; ctx.lineWidth = .8; ctx.beginPath(); ctx.ellipse(p.x, p.y, w, p.sz, 0, 0, 7); ctx.fill(); ctx.stroke(); }
    else if(p.k === 'spark'){ ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = p.col; ctx.fillRect(p.x - 2.5, p.y - .4, 5, .8); ctx.fillRect(p.x - .4, p.y - 2.5, .8, 5); ctx.globalCompositeOperation = 'source-over'; }
    else if(p.k === 'conf'){ ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.col; ctx.fillRect(-2.5, -1.2, 5, 2.4); ctx.restore(); }
    else if(p.k === 'txt'){ ctx.font = 'bold ' + p.sz + 'px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = p.col; ctx.fillText(p.txt, p.x + Math.sin(p.t * 6 + p.rot) * 3, p.y); }
  }
  ctx.globalAlpha = 1;
  if(JX.fl > 0){ ctx.fillStyle = 'rgba(255,236,170,' + Math.min(.22, JX.fl * .3).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); JX.fl -= dt * 1.8; }
  ctx.restore();
  if(JX.sh > .15){ cv.style.translate = ((Math.random() - .5) * JX.sh * 2).toFixed(1) + 'px ' + ((Math.random() - .5) * JX.sh * 2).toFixed(1) + 'px'; JX.sh = Math.max(0, JX.sh - dt * 14); JX.shOn = 1; }
  else if(JX.shOn){ cv.style.translate = ''; JX.shOn = 0; JX.sh = 0; }
}
var _rd = render; render = function(){ _rd(); try{ jxFrame(); }catch(e){ JX.err = e; } };
var jxs = document.createElement('style'); jxs.textContent = '@keyframes jxpop{0%{transform:scale(1)}35%{transform:scale(1.28);filter:brightness(1.5)}100%{transform:scale(1)}}.jxpop{animation:jxpop .45s ease-out}'; document.head.appendChild(jxs);
document.addEventListener('pointerdown', function(e){
  try{ au(); if(e.target === cv){ var b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W, y = (e.clientY - b.top) / b.height * H; JX.r.push({x: x, y: y, t: .35}); sparks(x, y, 3, '#ffe8b0'); } }catch(er){}
}, true);
document.addEventListener('visibilitychange', function(){ try{ if(ac){ if(document.hidden) ac.suspend(); else ac.resume(); } }catch(e){} });
setInterval(function(){ try{ jxTick(); }catch(e){ JX.err = e; } }, 90);
JX.t = {jxFloat: jxFloat, coinS: coinS, perfectS: perfectS, badS: badS, eventS: eventS, meow: meow, setZone: setZone, zoneNow: zoneNow, addFloat: function(){ addFloat.apply(null, arguments); }, sRes: function(r){ sRes(r); }, game: function(){ return game; }};
window.__jxMusic = true;

/* ===================== КОТОФОН: смартфон героя =====================
   Использует игровые деньги (game.money), игровое время (game.clock/game.day/tamT),
   кладовую (game.pantry) и общее сохранение (save/load). Доступен дома (кнопка рядом со стрелками комнат / клавиша P). */
var KP = {};
function kpDef(){ return {open: KP.open || 0, bat: 85, chg: 0, app: '', ts: '', notes: [], orders: [], cart: {}, q: {}, tx: [], likes: {}, favs: {}, tl: {}, chats: {}, seq: 1, ti: 0, cmt: 0, ei: 0, ld: 0, nm: 0, nl: 0, fc: 0, tv: null, tc: 0, tq: '', ch: null, cmO: 0, uc: {}, lm: null, lt: null, acc: 0, accT: 0, w20: 0, w5: 0, cr: 0, pop: null, popT: 0, sbk: '', ct: 0, wh: 0, dnd: 0, snd: 'm', th: 'a', wp: 0, cs: 0, ownW: {0: 1}, ownC: {0: 1}, todo: [], calls: [], fq: '', shade: 0}; }
function kpReset(){ kmStop(); KP = kpDef(); kpBadge(); }
function kpLoad(d){ kmStop(); KP = kpDef(); if(d && typeof d === 'object'){ var k; for(k in {bat: 1, seq: 1, ti: 1, cmt: 1, ei: 1, ld: 1, nm: 1, nl: 1}) if(typeof d[k] === 'number' && isFinite(d[k])) KP[k] = d[k]; ['notes', 'orders', 'tx'].forEach(function(a){ if(Array.isArray(d[a])) KP[a] = d[a]; }); ['cart', 'likes', 'favs', 'tl', 'chats'].forEach(function(o){ if(d[o] && typeof d[o] === 'object' && !Array.isArray(d[o])) KP[o] = d[o]; }); KP.bat = Math.max(0, Math.min(100, KP.bat)); KP.dnd = d.dnd ? 1 : 0; if(d.snd === 's' || d.snd === 'v') KP.snd = d.snd; if(d.th === 'd' || d.th === 'n') KP.th = d.th; KP.wp = Math.max(0, Math.min(4, d.wp | 0)); KP.cs = Math.max(0, Math.min(4, d.cs | 0)); ['ownW', 'ownC'].forEach(function(o){ if(d[o] && typeof d[o] === 'object') KP[o] = d[o]; KP[o][0] = 1; }); ['todo', 'calls'].forEach(function(a){ if(Array.isArray(d[a])) KP[a] = d[a]; }); } kpBadge(); }
function kpSave(){ return {bat: Math.round(KP.bat * 10) / 10, notes: KP.notes.slice(0, 30), orders: KP.orders.slice(0, 12), cart: KP.cart, tx: KP.tx.slice(0, 120), likes: KP.likes, favs: KP.favs, tl: KP.tl, chats: extChatsSave(), seq: KP.seq, ti: KP.ti, cmt: KP.cmt, ei: KP.ei, ld: KP.ld, nm: KP.nm, nl: KP.nl, dnd: KP.dnd, snd: KP.snd, th: KP.th, wp: KP.wp, cs: KP.cs, ownW: KP.ownW, ownC: KP.ownC, todo: KP.todo.slice(0, 30), calls: KP.calls.slice(0, 30)}; }
kpReset();
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }

