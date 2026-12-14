/* ===== ЗИМНЯЯ РЫБАЛКА С ШЕФОМ (субботы). Состояние: EXT().chef.fish (обычное сохранение и облако) ===== */
var FISHV = null;
var CHEF_CAT = {f:'#e8923a',l:'#ffe8c8',d:'#b8621c',o:'#f0a850',p:'striped',tt:null,cl:'#3a6a9a',cd:'#2a4a70',eye:'#4a8a4a',a:'scarf',ac:'#c8403a'};
var FISH_KINDS = ['окунь','плотва','щука','ёрш','карась'];
function fishS(){ var c = chefS(); if(!c.fish || typeof c.fish !== 'object') c.fish = {day:0,ans:'',st:'',car:0,holes:0,me:0,ch:0,paid:0,ask:0}; return c.fish; }
function fishCur(){ var f = fishS(); return f.day === game.day ? f : null; }
CHEF_S.fishinv = {v:[['Привет! Слушай, погнали сегодня на рыбалку? Давно нормально не отдыхали! 🎣']], o:[
  chefO('Да, погнали!', ['Отлично! Тогда собирайся, я взял удочки!', function(){ return byCarFish() ? 'Отлично! Тогда я беру удочки, заедь за мной, вместе поедем!' : 'Я тогда возьму удочки. Встретимся на озере!'; }], '', 'fishYes'),
  chefO('Нет, в следующий раз', 'Ладно, ничего страшного! Тогда в другой раз выберемся.', '', 'fishNo')]};
function byCarFish(){ return hasCar() && EXT().fuel > 0; }
function fishPlan(p){
  if(p !== 'fishYes' && p !== 'fishNo') return false;
  var f = fishCur(); if(!f || f.ans) return true;
  f.ans = p === 'fishYes' ? 'y' : 'n'; f.st = p === 'fishYes' ? 'going' : 'done'; save(); return true;
}
var _cmF = chefMorning;
chefMorning = function(){
  var f = fishS();
  if(weekdayName(game.day) !== 'Суббота' || f.day === game.day) return _cmF();
  chefS().fish = {day:game.day,ans:'',st:'invited',car:0,holes:0,me:0,ch:0,paid:0,ask:0};
  chefS().last = game.day; chefSay(CHEF_S.fishinv.v[0], 'fishinv', true);
};
function fishDoor(go){
  var f = fishCur(); if(!f || f.st === 'done' || f.st === 'back' || game.clock >= 20*60) return;
  if(f.st === 'invited') go.unshift({t:'🎣 Ответить Шефу про рыбалку', f:function(){ kpChat('chef').cs = 'fishinv'; showEvent('Открой телефон: Шеф ждёт ответа.'); }});
  else go.unshift({t: f.st === 'lake' ? '🎣 Вернуться на озеро' : (byCarFish() ? '🚗 Забрать Шефа' : '🎣 Поехать на рыбалку'), cls:'p', f:function(){
    if(f.st === 'lake') return fishEnter();
    f.car = byCarFish() ? 1 : 0; save(); fishLeave(f.car ? 'chefup' : 'lake'); }});
}
function fishLeave(mode){ FISHV = null; exPanel(''); game.useBus = !fishS().car && mode !== 'home'; $('homeui').style.display = 'none'; startDrive(mode, 'home'); }

/* маршруты: ручное управление, топливо и вывески берутся из существующих систем */
['chefup','lake','chefdrop'].forEach(function(m){ DRV_SEG[m] = DRV_SEG.food.slice(); MAN.len[m] = m === 'lake' ? MAN.len.work : MAN.len.food; });
var FISH_DEST = {chefup:'ДОМ ШЕФА', lake:'ОЗЕРО', chefdrop:'ДОМ ШЕФА'};
for(var fk in FISH_DEST) MAN_NAME[fk] = FISH_DEST[fk];
var _pdF = povDest; povDest = function(d){ return FISH_DEST[d.mode] ? [FISH_DEST[d.mode],'#d8e4f0','#3a6a9a',1] : _pdF(d); };
var _psF = povStop; povStop = function(d){ return FISH_DEST[d.mode] || _psF(d); };
var _fdF = finishDrive;
finishDrive = function(){
  var m = DRV.mode; if(!FISH_DEST[m]) return _fdF();
  DRV = null; DRVHOLD = false; game.clock = Math.min(game.clock + 20, 1499);
  if(m === 'chefup') fishScene('pickup'); else if(m === 'lake') fishEnter(); else fishScene('drop');
};
var _pcF = povCockpit;
povCockpit = function(d){
  _pcF.apply(this, arguments);
  if(d.mode === 'lake' || d.mode === 'chefdrop'){ ctx.save(); ctx.translate(W-48, H-92); ctx.scale(-1.7,1.7); smCatFig(CHEF_CAT, game.time, 1, false, {sit:true}); ctx.restore(); }
};

/* ---- сцены: pickup, lake, drop ---- */
function fishScene(kind){
  homeInit(); exHideUI(); DRV = null; game.phase = 'fish'; game.pendingHome = true;
  FISHV = {kind:kind, t:0, x:0, v:1, hits:0, mode:'idle', chefT:7, say:'', sayT:0, fx:0};
  topBar(); save();
  if(kind === 'pickup') fishTalk('Шеф уже ждёт у дома.', [['Подъехал! Садись', function(){ FISHV.mode = 'board'; FISHV.t = 0; exPanel(''); }]]);
  if(kind === 'drop') fishTalk('Шеф: «Отлично провели время! Надо будет повторить!»', [['Домой', function(){ fishS().st = 'done'; save(); fishLeave('home'); }]]);
}
function fishTalk(text, btns){
  exPanel('<div class="tx">' + text + '</div>' + btns.map(function(b,i){ return '<button class="bt p" data-f="'+i+'" style="display:block;width:100%;margin:.3em 0">'+b[0]+'</button>'; }).join(''));
  [].forEach.call($('exui').querySelectorAll('[data-f]'), function(e){ e.onclick = function(){ au(); sClick(); btns[+e.getAttribute('data-f')][1](); }; });
}
function fishEnter(){
  var f = fishS(); f.st = 'lake'; fishScene('lake');
  FISHV.mode = 'walk'; FISHV.t = 0; exPanel('');
}
function fishDrill(){
  var f = fishS();
  fishTalk(f.holes ? 'Одна лунка готова. Теперь вторая!' : 'Шеф: «Ну что, давай подготовим место. Сделаем две лунки, и можно начинать!»',
    [['⛏ Сверлить лунку', function(){ FISHV.mode = 'drill'; FISHV.t = 0; exPanel(''); }]]);
}
function fishIdle(msg){
  FISHV.mode = 'idle';
  fishTalk(msg || 'Шеф: «Вот теперь отлично! Давай посмотрим, кто больше поймает!»', [['🎣 Забросить удочку', function(){ FISHV.mode = 'wait'; FISHV.t = 0; FISHV.hits = 0; fishNoise(.45, 1200, .2); fishTalk('Ждём поклёвку...', [['Поехали домой', fishHome]]); tone(300,.2,'sine',.05); }], ['Поехали домой', fishHome]]);
}
function fishBite(){
  FISHV.mode = 'bite'; FISHV.x = 0; FISHV.v = 1; tone(880,.12,'square',.05);
  fishTalk('<b>Клюёт!</b> Жми, когда указатель в зелёной зоне. Попаданий: ' + FISHV.hits + ' из 3', [['Подсечь!', fishHit]]);
}
function fishHit(){
  if(!FISHV || FISHV.mode !== 'bite') return;
  if(FISHV.x < .38 || FISHV.x > .62){ tone(140,.3,'sine',.07); FISHV.mode = 'fail'; FISHV.t = 0; exPanel(''); fishNoise(.5, 900, .25); return; }
  tone(520 + FISHV.hits*140, .15, 'triangle', .07);
  if(++FISHV.hits < 3) return fishBite();
  var f = fishS(), k = FISH_KINDS[Math.floor(Math.random()*FISH_KINDS.length)];
  f.me++; game.clock = Math.min(game.clock + 15, 1499); FISHV.fx = 1.4; fishNoise(.6, 1500, .25); topBar(); save();
  showEvent('🐟 Поймана рыба: ' + k + '!'); fishIdle('Есть! Твой улов: ' + f.me + ', у Шефа: ' + f.ch); fishTen();
}
function fishTen(){
  var f = fishS(); if(f.ask || f.me + f.ch < 10 || FISHV.mode !== 'idle') return;
  f.ask = 1; save();
  fishTalk('Шеф: «Ну что, уже десять рыб поймали! Неплохо посидели. Поедем домой или ещё половим?»', [['Поехали домой', fishHome], ['Давай ещё половим!', function(){ fishIdle('Шеф: «Сегодня отличный клёв!»'); }]]);
}
function fishHome(){
  var f = fishS(); if(f.paid) return;
  var all = f.me + f.ch, mine = Math.ceil(all/2);
  game.food = game.food || {}; game.food.fish = (game.food.fish || 0) + mine; f.paid = 1; f.st = f.car ? 'back' : 'done'; save();
  FISHV.mode = 'end';
  fishTalk('Общий улов: ' + all + '. Тебе ' + mine + ' (уже в холодильнике), Шефу ' + (all - mine) + '.' + (f.car ? '' : '<br>Шеф: «Отлично провели время! Надо будет повторить!»'),
    [[f.car ? '🚗 Отвезти Шефа' : '🚌 На автобус домой', function(){ fishLeave(f.car ? 'chefdrop' : 'home'); }]]);
}
function fishUpdate(dt){
  game.time += dt; if(evtT > 0){ evtT -= dt; if(evtT <= 0) $('evt').style.display = 'none'; }
  var s = FISHV, f = fishS(); if(!s) return;
  s.t += dt; s.sayT -= dt; s.fx -= dt;
  if(s.mode === 'board' && s.t > 3){ s.mode = 'seated'; fishTalk('Шеф сел на пассажирское место.', [['🚗 Ехать к озеру', function(){ fishLeave('lake'); }]]); }
  if(s.mode === 'drill' && s.t > 1.5){ f.holes++; save(); if(f.holes < 2){ s.mode = 'idle'; fishDrill(); } else fishIdle(); }
  if(s.mode === 'walk'){ if(s.t % .4 < dt) fishNoise(.12, 1800, .08); if(s.t > 3.2){ s.mode = 'idle'; if(f.holes < 2) fishDrill(); else fishIdle(); } }
  if(s.mode === 'fail' && s.t > 1.4) fishIdle('Сорвалась! Попробуй ещё раз.');
  if(s.mode === 'drill' && s.t % .18 < dt) fishNoise(.14, 2600, .16);
  if(s.kind === 'lake' && Math.random() < dt/5) fishNoise(1.6, 320, .05);
  if(s.mode === 'wait' && s.t > 2.5) fishBite();
  if(s.mode === 'bite'){ s.x += s.v*dt*(.75 + s.hits*.2); if(s.x > 1){ s.x = 1; s.v = -1; } if(s.x < 0){ s.x = 0; s.v = 1; } }
  if(s.kind === 'lake' && f.holes >= 2 && s.mode !== 'end'){
    s.chefT -= dt;
    if(s.chefT <= 0){ s.chefT = 8 + Math.random()*8;
      if(Math.random() < .65){ f.ch++; s.say = 'Есть! Хорошая рыбка!'; save(); if(s.mode === 'idle') fishTen(); }
      else s.say = ['О, кажется, клюёт!','Ну как у тебя дела?','Сегодня отличный клёв!'][Math.floor(Math.random()*3)];
      s.sayT = 3; }
    if(game.clock >= 21*60 && s.mode === 'idle') fishHome();
  }
}
function fishCat(k, x, y, sc, o, walk){ ctx.save(); ctx.translate(x,y); ctx.scale(sc,sc); smCatFig(k, game.time, x, !!walk, o); ctx.restore(); }
function fishBox(c, x, y, w, h){ ctx.fillStyle = c; ctx.fillRect(x,y,w,h); }
function fishRender(){
  var s = FISHV; if(!s) return; var i, f = fishS(), me = heroK(OUTFITS[game.outfit || 0]);
  var sky = ctx.createLinearGradient(0,0,0,300); sky.addColorStop(0,'#5a86c0'); sky.addColorStop(1,'#f4d8b8'); ctx.fillStyle = sky; ctx.fillRect(0,0,W,H);
  fishBox('#e8f0fa', 0, 250, W, H-250);
  for(i=0;i<9;i++){ var x = i*46 - 6, y = 215 + (i%3)*14; fishBox('#6a4a34', x+14, y+42, 8, 16); for(var j=0;j<3;j++){ fishBox('#2f5a4a', x+j*4, y+32-j*16, 36-j*8, 14); fishBox('#fff', x+j*4, y+32-j*16, 36-j*8, 4); } }
  if(s.kind === 'lake') return fishLake(s, f, me);
  if(s.kind !== 'lake'){
    fishBox('#b8845a', 20, 240, 130, 140); fishBox('#fff', 12, 228, 146, 18); fishBox('#ffd880', 40, 270, 34, 34); fishBox('#6a7080', 0, 400, W, 90);
    fishBox('#c8403a', 190, 385, 140, 50); fishBox('#c8403a', 220, 350, 80, 38); fishBox('#bfe0f0', 228, 358, 64, 28); fishBox('#222', 205, 425, 28, 24); fishBox('#222', 288, 425, 28, 24);
    var p = s.mode === 'board' ? Math.min(1, s.t/2.5) : (s.mode === 'seated' ? 1 : 0);
    if(s.kind === 'pickup' && p < 1) fishCat(CHEF_CAT, 100 + 160*p, 420, 1.6, {}, p > 0);
    else if(s.kind === 'pickup') fishCat(CHEF_CAT, 272, 392, .8, {sit:true});
    else fishCat(CHEF_CAT, 130, 420, 1.6, {arm:-2.4});
    return;
  }
}
var _upF = update; update = function(dt){ if(game.phase === 'fish'){ fishUpdate(dt); return; } _upF(dt); };
var _rnF = render; render = function(){ if(game.phase === 'fish'){ ctx.setTransform(DPR,0,0,DPR,0,0); fishRender(); return; } _rnF(); };
window.addEventListener('keydown', function(e){ if(game.phase === 'fish' && e.code === 'Space'){ e.preventDefault(); if(!e.repeat) fishHit(); } });
cv.addEventListener('pointerdown', function(){ if(game.phase === 'fish') fishHit(); });
