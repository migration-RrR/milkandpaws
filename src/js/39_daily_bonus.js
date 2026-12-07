/* ===== ЕЖЕДНЕВНЫЙ БОНУС =====
   Маленькая кнопка 🎁 на экране дома (под «Ремонтом»). Ничего не всплывает само:
   игрок сам нажимает кнопку и забирает награду. Награда растёт за дни подряд (цикл из 7 дней).
   Данные лежат в game.ext.dbn = {d: 'ГГГГ-ММ-ДД последнего получения', s: дней подряд}. */
var DB_REW = [10, 15, 20, 25, 30, 40, 60];
var dbLastKey = '';
function dbNow(){ return new Date(); }
function dbKey(off){
  var d = dbNow(); d.setDate(d.getDate() + (off || 0));
  return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
}
function DBN(){ var x = EXT(); if(!x.dbn) x.dbn = {d: '', s: 0}; return x.dbn; }
function dbInfo(){
  var b = DBN(), today = dbKey(0), s = b.s || 0;
  var claimed = !!b.d && b.d >= today;            // «>=» чтобы нельзя было получать снова, переведя часы назад
  var cont = claimed || (!!b.d && b.d === dbKey(-1));
  var next = claimed ? s + 1 : (cont ? s + 1 : 1);
  return {claimed: claimed, cont: cont, broken: !cont && s > 0, streak: cont ? s : 0, next: next, reward: DB_REW[(next - 1) % DB_REW.length]};
}
function dbSync(){
  var b = $('hbon'); if(!b) return;
  var i = dbInfo(), k = (i.claimed ? 'd' : 'r') + i.streak;
  if(k !== dbLastKey){
    dbLastKey = k;
    b.textContent = i.claimed ? '🎁 ✓' : '🎁 Бонус';
    b.className = i.claimed ? 'dn' : 'rdy';
  }
  b.style.display = 'block';
}
function dbClaim(){
  var i = dbInfo(); if(i.claimed) return;
  var b = DBN(); b.d = dbKey(0); b.s = i.next;
  extMoney(i.reward, 'Ежедневный бонус');
  tone(660, .1, 'triangle', .05); setTimeout(function(){ try{ tone(880, .14, 'triangle', .05); }catch(e){} }, 110);
  sayHm('🎁 Бонус за ' + i.next + '-й день подряд: +' + i.reward + ' ◈', 3.4);
  dbLastKey = ''; dbSync();
}
function dbOpen(){
  var i = dbInfo(), pos = i.claimed ? (i.streak - 1) % DB_REW.length : (i.next - 1) % DB_REW.length;
  var strip = '<div style="display:flex;gap:.25em;justify-content:center;margin:.55em 0">';
  for(var k = 0; k < DB_REW.length; k++){
    var done = k < pos || (k === pos && i.claimed), now = k === pos && !i.claimed;
    strip += '<div style="flex:1;min-width:0;padding:.35em 0;border-radius:3px;font-size:.78em;text-align:center;border:1px solid ' + (now ? '#ffd890' : '#6a4a22') + ';background:' + (done ? '#5a3a16' : (now ? '#7a4a1e' : 'rgba(0,0,0,.25)')) + ';color:' + (done ? '#c8b898' : '#fff0d0') + ';opacity:' + (done || now ? 1 : .7) + '">' + (done ? '✓' : '+' + DB_REW[k]) + '</div>';
  }
  strip += '</div>';
  var head = '🎁 ЕЖЕДНЕВНЫЙ БОНУС<br><span style="font-size:.85em;color:#c8b898">Дней подряд: ' + i.streak + '</span>' + strip, items = [];
  if(i.claimed){
    head += 'Сегодняшний бонус уже получен. Завтра: +' + DB_REW[i.streak % DB_REW.length] + ' ◈';
  }else{
    head += (i.broken ? 'Серия прервалась, начинаем заново. ' : '') + 'Сегодня: +' + i.reward + ' ◈';
    items.push({t: 'Забрать +' + i.reward + ' ◈', cls: 'p', f: dbClaim});
  }
  items.push({t: 'Закрыть', f: null});
  homeMenu(head, items);
}
(function(){
  var u = $('homeui'); if(!u) return;
  var b = document.createElement('button'); b.id = 'hbon'; u.appendChild(b);
  b.addEventListener('click', function(){ if(game.phase === 'home' && !homeCapture()){ au(); sClick(); dbOpen(); } });
})();
