/* ===================== ДОПОЛНЕНИЯ: праздники, экономика, заправка, камера ===================== */
var EXT_MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
var EXT_MONS = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
var EXT_MONN = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
function extDateStr(day){ var d = extDate(day); return d.getDate() + ' ' + EXT_MONS[d.getMonth()]; }
function extDateFull(day){ var d = extDate(day); return d.getDate() + ' ' + EXT_MON[d.getMonth()] + ' ' + d.getFullYear(); }
function extDayOf(y, m, dd){ return Math.round((new Date(y, m, dd) - new Date(2026, 11, 1)) / 864e5) + 1; }
function extWxChip(){ var w = kpWx(game.day); return w.e + ' ' + kpTemp() + '°'; }
function extNextDay(m, dd){ for(var y = 2026; y < 2036; y++){ var n = extDayOf(y, m, dd); if(n > game.day) return n; } return game.day + 1; }
function extDevDates(){
  var el = $('dvhol'); if(!el) return; el.innerHTML = '';
  function add(title){ var h = document.createElement('div'); h.style.cssText = 'opacity:.8;margin:.5em 0 .2em'; h.textContent = title; el.appendChild(h); }
  function btn(label, m, dd){ var b = document.createElement('button'); b.className = 'bt'; b.style.cssText = 'width:auto;display:inline-block;margin:.15em;padding:.35em .6em'; b.textContent = label; b.onclick = function(){ au(); devDayConfirm(extNextDay(m, dd)); }; el.appendChild(b); }
  add('Праздники (ближайший):');
  [['🎄 Рождество', 11, 25], ['🎆 Новый год', 11, 31], ['🎆 1 января', 0, 1], ['💌 Валентин', 1, 14], ['🎂 День рождения', 2, 12], ['🎃 Хэллоуин', 9, 31]].forEach(function(p){ btn(p[0], p[1], p[2]); });
  add('Месяцы (1-е число):');
  EXT_MONN.forEach(function(n, i){ btn(n, i, 1); });
}
function extDef(){ return {fuel: 100, can: 0, dirt: 0, sav: 0, debt: 0, photos: [], got: {}, lr: 0, lm: null, skip: 0}; }
function extClean(o){ var d = extDef(); if(o && typeof o === 'object'){ ['fuel', 'can', 'dirt', 'sav', 'debt', 'lr'].forEach(function(k){ if(typeof o[k] === 'number' && isFinite(o[k])) d[k] = o[k]; }); if(Array.isArray(o.photos)) d.photos = o.photos.slice(0, 10); if(o.got && typeof o.got === 'object') d.got = o.got; if(o.chef && typeof o.chef === 'object') d.chef = o.chef; if(o.dbn && typeof o.dbn === 'object') d.dbn = {d: typeof o.dbn.d === 'string' ? o.dbn.d.slice(0, 10) : '', s: Math.max(0, Math.min(9999, o.dbn.s | 0))}; } return d; }
function EXT(){ if(!game.ext) game.ext = extDef(); return game.ext; }
function extDate(day){ return new Date(2026, 11, Math.max(1, day || 1)); }
function extMoney(d, title){ var x = EXT(); game.money += d; x.lm = game.money; try{ if(title) kpTx(title, d); if(typeof KP.lm === 'number') KP.lm = game.money; }catch(e){} topBar(); save(); }
function extSeason(){ var d = extDate(game.day), m = d.getMonth() + 1, n = d.getDate(); if((m === 12 && n >= 15) || (m === 1 && n <= 8)) return 'xmas'; if((m === 10 && n >= 24) || (m === 11 && n === 1)) return 'hal'; return ''; }
var EXT_ENC = [['🐈 На улице тебя поймала соседка Мурка и пересказала все новости двора. Настроение выше!', 0], ['🪙 В кармане куртки нашлась забытая монетка: +15 ◈', 15], ['🐟 Рыбак с набережной угостил тебя рыбкой. Вкусно! Ты помог донести ведро: +10 ◈', 10], ['🐦 Воробей украл печеньку у тебя из-под носа. Ничего, бывает.', 0], ['📦 Курьер перепутал адрес и оставил тебе пакет молока: +20 ◈', 20], ['🌨 Дворник-кот расчистил тропинку у двери. Спасибо ему!', 0]];
function extMorning(){
  if(!game.tutDone) return ''; var x = EXT(), d = extDate(game.day), m = d.getMonth() + 1, n = d.getDate(), y = d.getFullYear(), out = '', k;
  var H = {'12-25': ['🎄 Рождество! Под ёлкой нашёлся подарок: +40 ◈', 40], '12-31': ['🎆 Новый год! Мама прислала открытку и 60 ◈ на подарок себе.', 60], '1-1': ['🎆 С Новым годом! Салют, мандарины и 30 ◈ в конверте.', 30], '10-31': ['🎃 Хэллоуин! Соседские котята принесли конфеты: +25 ◈', 25], '3-12': ['🎂 У тебя день рождения! Мама испекла торт и положила 150 ◈ в конверт.', 150], '2-14': ['💌 День святого Валентина: в почтовом ящике открытка с лапкой. Тепло на душе.', 0]};
  k = m + '-' + n; if(H[k] && !x.got[k + y]){ x.got[k + y] = 1; out += ' ' + H[k][0]; if(H[k][1]) extMoney(H[k][1], 'Подарок: ' + k.replace('-', '.')); }
  if(game.day % 7 === 0){ var due = 35 + (game.day % 28 === 0 ? 140 : 0), pay = Math.min(due, Math.max(0, game.money)); if(pay) extMoney(-pay, game.day % 28 === 0 ? 'Аренда и коммуналка' : 'Коммуналка'); x.debt += due - pay; out += ' 🧾 Платёж за жильё: ' + due + ' ◈' + (due - pay ? ' (не хватило, долг ' + x.debt + ' ◈)' : ' оплачен.'); }
  else if(x.debt > 0 && game.money > 0){ var pd = Math.min(x.debt, game.money); extMoney(-pd, 'Погашение долга'); x.debt -= pd; out += ' 🧾 Погашен долг: ' + pd + ' ◈' + (x.debt ? ' (осталось ' + x.debt + ')' : '.'); }
  if(game.day % 7 === 0 && x.sav > 0){ var ip = Math.floor(x.sav * .05); if(ip){ x.sav += ip; out += ' 🐷 Копилка выросла на ' + ip + ' ◈.'; } }
  if((game.day - 1) % 7 === 2) out += ' 🏷 Сегодня акция: кэшбэк 15% на покупки!';
  if(x.fuel <= 0) out += ' ⛽ Бак пуст, пока только автобус. Бензин покупают на АЗС (по дороге домой с работы или в выходной).';
  else if(x.fuel <= 20) out += ' ⛽ Бензин на исходе (' + Math.round(x.fuel) + '%). После работы заедь на АЗС.';
  if(!H[k] && game.day > 3 && Math.random() < .22 && x.lr !== game.day){ x.lr = game.day; var e = EXT_ENC[Math.floor(Math.random() * EXT_ENC.length)]; out += ' ' + e[0]; if(e[1]) extMoney(e[1], 'Случайная встреча'); }
  var sn = extSeason(); if(sn === 'xmas') out += ' ✨ В городе гирлянды: праздники рядом.'; else if(sn === 'hal') out += ' 🎃 Город украшен к Хэллоуину.';
  var wx = kpWx(game.day); out += ' ' + wx.e + ' ' + wx.n + ', ' + kpTemp() + '°.';
  try{ chefMorning(); }catch(e){}
  return out;
}
function extDoor(go){
  if(!hasCar()) return; var x = EXT(), cost = Math.ceil((100 - x.fuel) * .5);
  if(jobFor(game.day) === 'off') go.push({t: '⛽ Съездить на АЗС (бак ' + Math.round(x.fuel) + '%)', f: function(){ leaveTo('gas'); }});
  if(x.dirt >= 20) go.push({t: '🚿 Помыть машину (15 ◈, грязь ' + Math.round(x.dirt) + '%)', f: function(){ if(game.money < 15){ sayHm('На мойку нужно 15 ◈.', 3.5); tone(180, .15, 'sawtooth'); return; } extMoney(-15, 'Автомойка'); x.dirt = 0; addMin(Math.min(15, 1499 - game.clock)); showEvent('🚿 Машина блестит!'); }});
}
/* расход бензина при выезде считает 34_gas_station.js */
/* кэшбэк в акционный день: возвращает 15% с любой покупки */
setInterval(function(){
  try{ if(!game.tutDone) return; var x = EXT(); if(x.lm == null){ x.lm = game.money; return; }
    if(game.money < x.lm && (game.day - 1) % 7 === 2){ var back = Math.floor((x.lm - game.money) * .15); if(back > 0){ game.money += back; showEvent('🏷 Акция дня: кэшбэк +' + back + ' ◈'); topBar(); } }
    x.lm = game.money; }catch(e){}
}, 400);
/* гирлянда и тыквы */
var _rn0 = render;
render = function(){ _rn0(); try{ extDeco(); }catch(e){} };
function extDeco(){
  var ph = game.phase; if(!game.tutDone || ph === 'drive' || ph === 'exam' || ph === 'cut' || ph === 'title') return; var sn = extSeason(); if(!sn) return;
  var t = game.time || 0, i, C = sn === 'xmas' ? ['#ff5a4a', '#ffd24a', '#5ad46a', '#5aa8ff'] : ['#ff8a1c', '#a85ae8', '#ffb84a'];
  ctx.save(); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.strokeStyle = '#222'; ctx.lineWidth = 1.5; ctx.beginPath(); for(i = 0; i <= 20; i++){ var gx = i * W / 20, gy = 4 + 9 * Math.abs(Math.sin(i * Math.PI / 4)); i ? ctx.lineTo(gx, gy) : ctx.moveTo(gx, gy); } ctx.stroke();
  for(i = 1; i < 20; i++){ var bx = i * W / 20, by = 4 + 9 * Math.abs(Math.sin(i * Math.PI / 4)) + 4;
    if(sn === 'hal' && i % 4 === 0){ ctx.fillStyle = '#ff8a1c'; ctx.beginPath(); ctx.arc(bx, by + 4, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#16120e'; ctx.fillRect(bx - 4, by + 2, 2, 3); ctx.fillRect(bx + 2, by + 2, 2, 3); ctx.fillRect(bx - 3, by + 7, 6, 1.5); }
    else { ctx.globalAlpha = .65 + .35 * Math.sin(t * 3 + i); ctx.fillStyle = C[i % C.length]; ctx.beginPath(); ctx.arc(bx, by, 3.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1; } }
  ctx.restore();
}
/* копилка и камера */
function extSavHtml(){
  var x = EXT(), nx = (Math.floor(game.day / 7) + 1) * 7;
  function row(t, sm, bt){ return '<div class="kptr"><span>' + t + '<small>' + sm + '</small></span><span>' + bt + '</span></div>'; }
  return kpFrame('a-bank', 'Копилка', '🐷', '<div class="kpcd"><small>Накопительный счёт · +5% раз в неделю</small><b>' + x.sav + ' ◈</b><small>На основном счёте ' + game.money + ' ◈' + (x.debt ? ' · долг ' + x.debt + ' ◈' : '') + '</small></div>' +
    row('Положить', 'с основного счёта', '<button class="kpbn" data-a="sdep" data-b="50">+50</button> <button class="kpbn" data-a="sdep" data-b="200">+200</button>') +
    row('Снять', 'на основной счёт', '<button class="kpbn" data-a="swd" data-b="50">−50</button> <button class="kpbn" data-a="swd" data-b="all">всё</button>') +
    '<p style="margin:.9em 0 .3em"><b>Платежи за жильё</b></p><small style="color:#7a86a8">Коммуналка 35 ◈ каждые 7 дней, аренда +140 ◈ каждые 28 дней. Ближайший платёж: день ' + nx + '. Если денег не хватает, остаток уходит в долг.</small>' +
    '<p style="margin:.9em 0 .3em"><b>Акции</b></p><small style="color:#7a86a8">Каждую третью смену недели кэшбэк 15% на все покупки.</small>');
}
function extCamHtml(){
  var x = EXT(), h = '<button class="kpbn" data-a="snap" style="width:100%;padding:.8em;font-size:1.1em">📸 Сфотографировать</button><p style="margin:.8em 0 .3em"><b>Галерея</b> <small style="color:#7a86a8">' + x.photos.length + '/10</small></p>';
  if(!x.photos.length) h += '<p style="color:#7a86a8;text-align:center;margin:2em 0">Фотографий пока нет.</p>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:.5em">';
  x.photos.forEach(function(ph, i){ h += '<div style="position:relative"><img src="' + ph.i + '" style="width:100%;border-radius:8px;display:block"><small style="position:absolute;left:.3em;bottom:.2em;color:#fff;text-shadow:0 1px 2px #000">день ' + ph.d + '</small><button class="kpbn" data-a="pdel" data-b="' + i + '" style="position:absolute;right:.2em;top:.2em;padding:.1em .45em">✕</button></div>'; });
  return kpFrame('a-bank', 'Камера', '📷', h + '</div>');
}
function extAct(a, b){
  var x = EXT();
  if(a === 'sdep'){ var v = +b; if(game.money >= v){ extMoney(-v, 'Копилка: пополнение'); x.sav += v; tone(900, .08, 'triangle', .04); } else tone(180, .15, 'sawtooth'); kpR(1); return 1; }
  if(a === 'swd'){ var w = b === 'all' ? x.sav : Math.min(+b, x.sav); if(w > 0){ x.sav -= w; extMoney(w, 'Копилка: снятие'); tone(700, .08, 'triangle', .04); } kpR(1); return 1; }
  if(a === 'snap'){ try{ var c = document.createElement('canvas'); c.width = 144; c.height = 256; c.getContext('2d').drawImage(cv, 0, 0, cv.width, cv.height, 0, 0, 144, 256); x.photos.unshift({d: game.day, i: c.toDataURL('image/jpeg', .6)}); if(x.photos.length > 10) x.photos.length = 10; save(); tone(1200, .05, 'square', .04); setTimeout(function(){ tone(900, .08, 'square', .04); }, 60); }catch(e){} kpR(1); return 1; }
  if(a === 'crep'){ var cch = kpChat('chef'), cs = CHEF_S[cch.cs], co = cs && cs.o[+b]; if(co){ cch.h.push([1, co.l]); chefTrim(cch); cch.cs = ''; if(co.plan){ chefS().plan = co.plan; } chefRender(); chefSay(co.r, co.cs || '', false, co.ask); } return 1; }
  if(a === 'pdel'){ x.photos.splice(+b, 1); save(); kpR(1); return 1; }
  return 0;
}
KAPPS.push(['sav', '🐷', 'Копилка', '#e8a83a'], ['cam', '📷', 'Камера', '#5a5a6a']);

