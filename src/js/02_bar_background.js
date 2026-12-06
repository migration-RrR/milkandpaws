/* ===== ВИЗУАЛ: хелперы ===== */
function R(c, x, y, w, h){ ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
function GL(x, y, r, a, col){
  col = col || '255,200,110';
  var g = ctx.createRadialGradient(x, y, 1, x, y, r);
  g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r*2, r*2);
}
function TX(t, x, y, sz, col, al){
  if(sz < 10) sz = 10;
  ctx.font = 'bold ' + sz + 'px "Courier New",monospace'; ctx.textAlign = al || 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = col; ctx.fillText(t, x, y);
}
function cup(x, y, w, h, mode, flip){
  ctx.save(); ctx.translate(x, y); if(flip) ctx.scale(1, -1);
  var hw = w/2, hh = h/2, ins = w*.08;
  ctx.beginPath(); ctx.moveTo(-hw, -hh); ctx.lineTo(hw, -hh); ctx.lineTo(hw-ins, hh); ctx.lineTo(-hw+ins, hh); ctx.closePath();
  ctx.fillStyle = mode === 'dirty' ? 'rgba(122,106,88,.88)' : (mode === 'ghost' ? 'rgba(255,230,190,.04)' : 'rgba(190,225,235,.5)'); ctx.fill();
  ctx.strokeStyle = mode === 'dirty' ? '#4a3a2c' : (mode === 'ghost' ? 'rgba(255,230,190,.2)' : '#e4ece8'); ctx.lineWidth = 1.5; ctx.stroke();
  if(mode === 'dirty'){ R('#d8cdb8', -hw+ins+1, hh-8, w-2*ins-2, 5); R('#5a4a38', -hw*.4, -hh+7, 4, 4); }
  else if(mode !== 'ghost'){ R('rgba(255,255,255,.6)', -hw+3, -hh+3, 2, h-10); }
  ctx.restore();
}
function door(x, y, w, h, label, right){
  R('#0e0804', x-1, y-1, w+2, h+2); R('#5a381e', x, y, w, h); R('#7a5030', x+2, y+2, w-4, h-4);
  R('#4a2c16', x+4, y+14, w-8, h-28); R('#8a6038', x+4, y+14, w-8, 1);
  R('#e0b060', right ? x+5 : x+w-8, y+h*.55, 3, 6);
  R('#2a180c', x+2, y+2, w-4, 10); TX(label, x+w/2, y+7.5, 6, '#f0d8a0');
  var k = 1;
  TX(right ? '▶' : '◀', x+w/2, y+h-8, 9, 'rgba(255,208,120,' + (.5 + .5*k) + ')');
}
function hx(c){ return [parseInt(c.substr(1,2),16), parseInt(c.substr(3,2),16), parseInt(c.substr(5,2),16)]; }
function pal(arr, p){
  var f = Math.min(.9999, Math.max(0, p)) * (arr.length - 1), i = Math.floor(f), t = f - i, a = hx(arr[i]), b = hx(arr[i+1]);
  return 'rgb(' + Math.round(a[0] + (b[0]-a[0])*t) + ',' + Math.round(a[1] + (b[1]-a[1])*t) + ',' + Math.round(a[2] + (b[2]-a[2])*t) + ')';
}
/* ===== БАР: задний план ===== */
function bgBar(){
  bgBarBase();
  var t = game.time, jk = game.upg.jukebox > 0, i, x;
  var skey = [game.upg.jukebox, game.upg.decor, (game.ach && game.ach.vipframe) ? 1 : 0].join();
  if(!barLayer || barLayer.key !== skey){
    barLayer = barLayer || mkLayer(); barLayer.x.setTransform(DPR, 0, 0, DPR, 0, 0); barLayer.x.clearRect(0, 0, W, H);
    var _c = ctx; ctx = barLayer.x;
    (function(){
      var t = game.time, jk = game.upg.jukebox > 0, i, x;
      // обои: тонкий узор (окно и стык с ним пропускаем)
      for(var wy = 52, wr = 0; wy < 188; wy += 16, wr++){
        for(x = (wr & 1) ? 9 : 0; x < W; x += 18){
          if(x > 4 && x < 146) continue;
          R('rgba(255,210,150,.075)', x + 4, wy, 1, 5); R('rgba(255,210,150,.075)', x + 2, wy + 2, 5, 1); R('rgba(0,0,0,.08)', x + 4, wy + 9, 1, 1);
        }
      }
      // нижняя деревянная панель стены
      for(x = 0; x < W; x += 18){
        if(jk && x > 126 && x < 176) continue;
        R('#2a190d', x, 197, 17, 49); R((x/18 & 1) ? '#3c2514' : '#44291a', x + 2, 200, 13, 43);
        R('rgba(255,210,150,.12)', x + 2, 200, 13, 1); R('rgba(0,0,0,.35)', x + 2, 242, 13, 1); R('rgba(0,0,0,.3)', x + 17, 197, 1, 49);
      }
      R('#6a4326', 0, 192, W, 5); R('rgba(255,215,160,.3)', 0, 192, W, 1); R('#1a0f07', 0, 197, W, 1);
      R('#4e3320', 0, 246, W, 5); R('rgba(255,215,160,.15)', 0, 246, W, 1);
      R('#2a1a0e', 0, 251, W, 89);
      var fy = 251, fi = 0;
      while(fy < 340){
        var fh = 8 + fi*3; R(fi & 1 ? '#301f11' : '#2a190d', 0, fy, W, fh);
        R('rgba(0,0,0,.4)', 0, fy + fh - 1, W, 1); R('rgba(255,200,140,.05)', 0, fy, W, 1);
        for(x = (fi*47) % 70; x < W; x += 70) R('rgba(0,0,0,.28)', x, fy, 1, fh);
        fy += fh; fi++;
      }
      // шторы с карнизом и подхватами
      [10, 127].forEach(function(cx){
        R('#7a3030', cx, 52, 13, 114); R('#9a4040', cx + 1, 52, 1, 114); R('#5a2020', cx + 3, 52, 2, 114); R('#5a2020', cx + 8, 52, 2, 114);
        R('#e0b060', cx - 1, 116, 15, 4); R('#b8883c', cx - 1, 119, 15, 1);
      });
      R('#3a2414', 6, 42, 138, 5); R('#e0b060', 6, 42, 138, 1); R('#e0b060', 4, 40, 4, 9); R('#e0b060', 142, 40, 4, 9);
      for(i = 0; i < 9; i++) R('#e0b060', 12 + i*15, 46, 3, 8);
      // вывеска
      R('#8a8478', 246, 78, 1, 7); R('#8a8478', 338, 78, 1, 7);
      R('#1a0f07', 238, 84, 108, 17); R('#8a5a2c', 239, 85, 106, 15); R('#2a190d', 241, 87, 102, 11);
      TX('MILK & PAWS', 292, 93, 10, '#ffd890'); GL(292, 93, 55, .1);
      function shelf(sy){
        R('rgba(0,0,0,.35)', 168, sy + 8, 180, 5); R('#1a0f07', 166, sy, 184, 8); R('#6a4326', 167, sy + 1, 182, 5); R('rgba(255,215,160,.3)', 167, sy + 1, 182, 1);
        R('#24140a', 176, sy + 8, 6, 12); R('#24140a', 334, sy + 8, 6, 12);
      }
      // полка 1: молочные бутылки и банки
      shelf(124);
      var bcs = ['#f5ecd8', '#e8d8b0', '#f5ecd8', '#d6e2ea', '#f5ecd8', '#ecd0a0'];
      for(i = 0; i < 6; i++){
        var bx = 176 + i*15, bh = 15 + (i % 3)*3, by = 124 - bh;
        R('#1a0f07', bx - 1, by - 5, 10, bh + 5); R(bcs[i], bx, by, 8, bh); R('#1a0f07', bx + 1, by - 7, 6, 3); R(bcs[i], bx + 2, by - 5, 4, 5);
        R(i & 1 ? '#c87838' : '#8c382c', bx + 1, by - 8, 6, 3); R('#4a7aa8', bx + 1, by + 4, 6, 5); R('rgba(255,255,255,.6)', bx + 1, by + 1, 1, bh - 3);
      }
      var jc = ['#e8c070', '#c88858', '#e8e0c8'];
      for(i = 0; i < 3; i++){
        var jx = 276 + i*21;
        R('#1a0f07', jx - 1, 107, 18, 17); R('rgba(190,215,225,.5)', jx, 108, 16, 15); R(jc[i], jx + 1, 114, 14, 9); R('#f0e4c8', jx + 4, 111, 8, 5);
        R('#8a5a2c', jx, 104, 16, 4); R('#c8985a', jx, 104, 16, 1);
      }
      // меню на доске между полками
      R('#1a0f07', 190, 138, 62, 26); R('#6a4326', 191, 139, 60, 24); R('#24382c', 193, 141, 56, 20);
      TX('МЕНЮ', 221, 146, 10, '#f0e8d0');
      R('rgba(240,232,208,.7)', 196, 153, 22, 1.5); R('#e0a060', 224, 153, 20, 1.5); R('rgba(240,232,208,.7)', 196, 157, 16, 1.5); R('#e0a060', 224, 157, 14, 1.5);
      // полка 2: кружки, растение, банка-котик
      shelf(178);
      var mc = ['#f0e6d0', '#c87838', '#7aa0b8', '#e8b0b8'];
      for(i = 0; i < 4; i++){
        var mx = 178 + i*17;
        R('#1a0f07', mx - 1, 163, 13, 15); R(mc[i], mx, 164, 11, 14); R('rgba(0,0,0,.25)', mx, 164, 11, 3);
        R('#1a0f07', mx + 11, 167, 5, 8); R(mc[i], mx + 11, 168, 3, 6);
      }
      R('#1a0f07', 261, 165, 20, 13); R('#8a4a2c', 262, 166, 18, 12); R('#a8603a', 262, 166, 18, 3);
      ctx.fillStyle = '#3f7a3c'; ctx.beginPath(); ctx.ellipse(271, 154, 4, 12, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#4a8a44'; ctx.beginPath(); ctx.ellipse(265, 158, 4, 9, -.7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(277, 158, 4, 9, .7, 0, 7); ctx.fill();
      R('#1a0f07', 295, 158, 24, 20); R('#e8dcc0', 296, 160, 22, 18); R('#e8dcc0', 297, 154, 5, 7); R('#e8dcc0', 312, 154, 5, 7);
      R('#c87838', 298, 155, 2, 4); R('#c87838', 314, 155, 2, 4); R('#3a2414', 302, 165, 3, 3); R('#3a2414', 311, 165, 3, 3); R('#c87838', 306, 170, 4, 2);
      // портрет и рамка на стене
      if(game.upg.decor > 0){
        R('#1a0f07', 143, 90, 26, 34); R('#c8a060', 144, 91, 24, 32); R('#3a5a6a', 147, 94, 18, 26);
        ctx.fillStyle = '#e8d8b8'; ctx.beginPath(); ctx.arc(156, 108, 6, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(150, 105); ctx.lineTo(151, 98); ctx.lineTo(155, 102); ctx.moveTo(157, 102); ctx.lineTo(161, 98); ctx.lineTo(162, 105); ctx.fill();
        GL(156, 106, 28, .1);
      }
      if(game.upg.decor > 1){
        var lx = [118, 332];
        for(i = 0; i < 2; i++){ R('#1a110a', lx[i], 16, 1, 18); R('#e8a850', lx[i] - 4, 34, 9, 12); R('#ffe0a0', lx[i] - 2, 36, 5, 8); GL(lx[i], 40, 34, .22); }
      }
      GL(250, 50, 80, .16);
      // ===== проработка бара: что висит и что стоит =====
      function plq(txt, cx, y){
        var w = txt.length*3.7 + 6; R('#1a0f07', cx - w/2 - 1, y, w + 2, 7); R('#e8d6a8', cx - w/2, y + 1, w, 5); R('rgba(0,0,0,.2)', cx - w/2, y + 5, w, 1);
        ctx.font = 'bold 5px "Courier New",monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3a2414'; ctx.fillText(txt, cx, y + 3.6);
      }
      plq('МОЛОКО', 222, 125); plq('СЛИВКИ', 308, 125); plq('КРУЖКИ', 212, 179); plq('ПЕЧЕНЬЕ', 307, 179);
      // подвесная рейка: кружки, половник
      R('#1a0f07', 146, 53, 54, 5); R('#6a4326', 147, 54, 52, 3); R('rgba(255,215,160,.3)', 147, 54, 52, 1);
      R('#1a0f07', 147, 50, 3, 8); R('#1a0f07', 196, 50, 3, 8); R('#e0b060', 148, 51, 1, 1); R('#e0b060', 197, 51, 1, 1);
      [[154, '#f0e6d0'], [166, '#7aa0b8'], [188, '#c87838']].forEach(function(m){
        R('#8a8478', m[0], 58, 1, 4);
        R('#1a0f07', m[0] - 4, 62, 10, 11); R(m[1], m[0] - 3, 63, 8, 9); R('rgba(0,0,0,.25)', m[0] - 3, 63, 8, 2); R('rgba(255,255,255,.45)', m[0] - 2, 65, 1, 5);
        R('#1a0f07', m[0] + 5, 64, 4, 6); R(m[1], m[0] + 6, 65, 2, 4);
      });
      R('#8a8478', 177, 58, 1, 4); R('#1a0f07', 176, 62, 3, 16); R('#a8884a', 177, 62, 1, 15);
      ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(177.5, 80, 5, 4, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#9aa8b4'; ctx.beginPath(); ctx.ellipse(177.5, 80, 4, 3, 0, 0, 7); ctx.fill();
      // настенные часы (стрелки рисуются поверх, в динамике)
      R('#1a0f07', 216, 58, 1, 3);
      ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(216, 72, 12, 0, 7); ctx.fill();
      ctx.fillStyle = '#c8a060'; ctx.beginPath(); ctx.arc(216, 72, 11, 0, 7); ctx.fill();
      ctx.fillStyle = '#f0e4c8'; ctx.beginPath(); ctx.arc(216, 72, 8.6, 0, 7); ctx.fill();
      for(i = 0; i < 12; i++){ var ca = i/12*Math.PI*2; R('#3a2414', 216 + Math.sin(ca)*7 - .5, 72 - Math.cos(ca)*7 - .5, i % 3 ? 1 : 2, i % 3 ? 1 : 2); }
      // гирлянда флажков над вывеской
      ctx.strokeStyle = '#1a110a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(258, 55);
      for(i = 1; i <= 16; i++) ctx.lineTo(258 + i*4.5, 55 + Math.sin(i/16*Math.PI)*6);
      ctx.stroke();
      var fc = ['#b8442f', '#e0b050', '#4a7aa8', '#5c8a52', '#c05070', '#e8dcc0', '#b8442f', '#e0b050'];
      for(i = 0; i < 8; i++){
        var fx = 262 + i*8.6, fy = 55 + Math.sin((fx - 258)/72*Math.PI)*6;
        ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(fx - 1, fy); ctx.lineTo(fx + 8, fy); ctx.lineTo(fx + 3.5, fy + 11); ctx.fill();
        ctx.fillStyle = fc[i]; ctx.beginPath(); ctx.moveTo(fx, fy + 1); ctx.lineTo(fx + 7, fy + 1); ctx.lineTo(fx + 3.5, fy + 9); ctx.fill();
      }
      // потолочная балка с кронштейнами
      R('#1a0f07', 0, 0, W, 9); R('#3a2414', 0, 0, W, 7); R('#5a3a20', 0, 7, W, 2); R('rgba(255,215,160,.2)', 0, 7, W, 1);
      for(x = 8; x < W; x += 36){ R('#24140a', x, 1, 5, 5); R('#e0b060', x + 2, 3, 1, 1); }
      // мягкие тени: потолок и углы комнаты
      var cg = ctx.createLinearGradient(0, 9, 0, 46); cg.addColorStop(0, 'rgba(8,4,2,.42)'); cg.addColorStop(1, 'rgba(8,4,2,0)');
      ctx.fillStyle = cg; ctx.fillRect(0, 9, W, 37);
      var lg = ctx.createLinearGradient(0, 0, 16, 0); lg.addColorStop(0, 'rgba(8,4,2,.4)'); lg.addColorStop(1, 'rgba(8,4,2,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 9, 16, 240);
      var rg = ctx.createLinearGradient(W - 16, 0, W, 0); rg.addColorStop(0, 'rgba(8,4,2,0)'); rg.addColorStop(1, 'rgba(8,4,2,.4)'); ctx.fillStyle = rg; ctx.fillRect(W - 16, 9, 16, 240);
      // напольная дорожка под котами
      ctx.fillStyle = '#10090a'; ctx.beginPath(); ctx.moveTo(44, 268); ctx.lineTo(316, 268); ctx.lineTo(352, 340); ctx.lineTo(8, 340); ctx.fill();
      ctx.fillStyle = '#6a2622'; ctx.beginPath(); ctx.moveTo(47, 270); ctx.lineTo(313, 270); ctx.lineTo(348, 340); ctx.lineTo(12, 340); ctx.fill();
      ctx.strokeStyle = '#d8b060'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(53, 275); ctx.lineTo(307, 275); ctx.lineTo(340, 340); ctx.moveTo(53, 275); ctx.lineTo(20, 340); ctx.stroke();
      ctx.fillStyle = '#4a1814'; ctx.beginPath(); ctx.moveTo(60, 280); ctx.lineTo(300, 280); ctx.lineTo(331, 340); ctx.lineTo(29, 340); ctx.fill();
      for(x = 0; x < 9; x++){
        var rx = 74 + x*26.5, ry = 306;
        ctx.fillStyle = '#d8b060'; ctx.beginPath(); ctx.moveTo(rx, ry - 6); ctx.lineTo(rx + 5, ry); ctx.lineTo(rx, ry + 6); ctx.lineTo(rx - 5, ry); ctx.fill();
        ctx.fillStyle = '#8a3a30'; ctx.beginPath(); ctx.moveTo(rx, ry - 3); ctx.lineTo(rx + 2.5, ry); ctx.lineTo(rx, ry + 3); ctx.lineTo(rx - 2.5, ry); ctx.fill();
      }
      for(x = 48; x < 314; x += 4) R('#c8a860', x, 267, 1, 3);      if(game.ach && game.ach.vipframe){
        R('#1a0f07', 144, 128, 22, 24); R('#c8a060', 145, 129, 20, 22); R('#f0e4c8', 147, 131, 16, 18);
        ctx.fillStyle = '#c87a30'; ctx.beginPath(); ctx.arc(152, 142, 3.5, 0, 7); ctx.fill(); ctx.fillStyle = '#7a7a80'; ctx.beginPath(); ctx.arc(159, 142, 3.5, 0, 7); ctx.fill();
      }
    })();
    ctx = _c; barLayer.key = skey;
  }
  ctx.drawImage(barLayer.cv, 0, 0, W, H);
  // часы: стрелки идут вместе со временем суток
  (function(){
    var hp = skyP === null ? 0 : skyP, hrs = 8 + hp*14, ha = (hrs % 12)/12*Math.PI*2 - Math.PI/2, ma = (hrs % 1)*Math.PI*2 - Math.PI/2, sa = (t % 60)/60*Math.PI*2 - Math.PI/2;
    ctx.lineCap = 'round'; ctx.strokeStyle = '#1a0f07'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(216, 72); ctx.lineTo(216 + Math.cos(ha)*4.4, 72 + Math.sin(ha)*4.4); ctx.stroke();
    ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(216, 72); ctx.lineTo(216 + Math.cos(ma)*6.6, 72 + Math.sin(ma)*6.6); ctx.stroke();
    ctx.strokeStyle = '#b8442f'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(216, 72); ctx.lineTo(216 + Math.cos(sa)*7, 72 + Math.sin(sa)*7); ctx.stroke();
    ctx.lineCap = 'butt'; R('#1a0f07', 215, 71, 2, 2);
    // дневной свет из окна ложится на пол и стену
    var dayK = 1 - Math.max(0, Math.min(1, (hp - .45)/.3)), nightK = Math.max(0, Math.min(1, (hp - .55)/.3));
    if(dayK > .02 && game.blackout <= 0){
      var sg2 = ctx.createLinearGradient(20, 170, 190, 330); sg2.addColorStop(0, 'rgba(255,240,200,' + (.13*dayK) + ')'); sg2.addColorStop(1, 'rgba(255,240,200,0)');
      ctx.fillStyle = sg2; ctx.beginPath(); ctx.moveTo(24, 172); ctx.lineTo(128, 172); ctx.lineTo(236, 334); ctx.lineTo(92, 334); ctx.fill();
    }
    // пылинки в тёплом конусе лампы
    if(game.blackout <= 0){
      for(var di2 = 0; di2 < 14; di2++){
        var my3 = 50 + ((t*4 + di2*37) % 195), sp3 = (my3 - 44)/200*92, mx3 = 250 + (((di2*53) % 100)/50 - 1)*sp3 + Math.sin(t*.5 + di2)*3;
        ctx.fillStyle = 'rgba(255,235,190,' + ((.10 + .10*Math.sin(t*1.7 + di2*2))*(.6 + .4*nightK)) + ')'; ctx.fillRect(Math.round(mx3), Math.round(my3), 1.5, 1.5);
      }
    }
  })();
  // кошачий уголок: корзина, клубок, миски
  R('rgba(0,0,0,.35)', 306, 335, 50, 5);
  R('#9a6c36', 312, 316, 44, 18); for(i = 0; i < 4; i++) R('#6a4622', 312, 319 + i*4, 44, 1);
  ctx.fillStyle = '#c08a46'; ctx.beginPath(); ctx.ellipse(334, 316, 22, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#c05070'; ctx.beginPath(); ctx.ellipse(334, 316, 18, 3.5, 0, 0, 7); ctx.fill();
  // мышка в корзинке: дышит, иногда просыпается и потягивается, по тапу тоже
  var br = Math.sin(t*1.7)*.8, scy = t % 26, stt = scy < 3.2 ? Math.sin(scy/3.2*Math.PI) : 0;
  var bkt = game.basket.t > 0 ? Math.sin(Math.min(1, game.basket.t/.9)*Math.PI) : 0; stt = Math.max(stt, bkt);
  var ddx = -stt*4, ddy = -stt*4, mx = 334 + stt*3, my = 311 - br*.5, mfur = '#b9b0a6', mfurD = '#8f867c', mbel = '#e4dcd0', mpink = '#e89aa6';
  // хвостик: тонкий розовый, обвивает корзинку, при потягивании подёргивается
  ctx.strokeStyle = mpink; ctx.lineWidth = 1.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 11, my + 2); ctx.bezierCurveTo(mx + 19, my + 3, mx + 23 + Math.sin(t*3)*stt*2, my + 11, mx + 15, my + 12); ctx.bezierCurveTo(mx + 10, my + 13, mx + 4, my + 12, mx + 1, my + 10); ctx.stroke(); ctx.lineCap = 'butt';
  // тело + светлое пузико
  ctx.fillStyle = mfur; ctx.beginPath(); ctx.ellipse(mx, my, 12 + stt*4, 6.6 + br*.4 - stt*1.4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = mfurD; ctx.beginPath(); ctx.ellipse(mx + 3, my - 3.6, 9, 2.6, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = mbel; ctx.beginPath(); ctx.ellipse(mx - 1, my + 3.2, 8, 3, 0, 0, 7); ctx.fill();
  // задняя лапка
  ctx.fillStyle = mfurD; ctx.beginPath(); ctx.ellipse(mx + 8, my + 4.6, 3.6, 2.2, 0, 0, 7); ctx.fill();
  // голова
  var hx = 324 + ddx, hy = 309 + ddy;
  ctx.fillStyle = mfur; ctx.beginPath(); ctx.arc(hx, hy, 5.4, 0, 7); ctx.fill();
  // большие круглые ушки с розовой серединкой
  [[-3.4, -4.6], [3.2, -5]].forEach(function(o){ ctx.fillStyle = mfur; ctx.beginPath(); ctx.arc(hx + o[0], hy + o[1], 3.9, 0, 7); ctx.fill(); ctx.strokeStyle = mfurD; ctx.lineWidth = .8; ctx.stroke(); ctx.fillStyle = mpink; ctx.beginPath(); ctx.arc(hx + o[0], hy + o[1], 2.2, 0, 7); ctx.fill(); });
  // мордочка: светлый носик, розовая точка, усики
  ctx.fillStyle = mbel; ctx.beginPath(); ctx.ellipse(hx - 3.6, hy + 1.8, 3.2, 2.4, -.15, 0, 7); ctx.fill();
  ctx.fillStyle = '#d8707e'; ctx.beginPath(); ctx.arc(hx - 6.4, hy + 1.4, 1.1, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,40,.7)'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(hx - 5.5, hy + 2.2); ctx.lineTo(hx - 10.5, hy + 1 - stt); ctx.moveTo(hx - 5.5, hy + 3); ctx.lineTo(hx - 10.5, hy + 4.4 + stt); ctx.stroke();
  // глазик: спит (закрыт дугой), при пробуждении открывается
  if(stt < .45){ ctx.strokeStyle = '#3a2a22'; ctx.lineWidth = .9; ctx.beginPath(); ctx.arc(hx - 1.4, hy - .4, 1.5, .2, Math.PI - .2); ctx.stroke(); }
  else{ ctx.fillStyle = '#1a1210'; ctx.beginPath(); ctx.arc(hx - 1.4, hy - .6, 1.4, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(hx - 1.9, hy - 1.2, .8, .8); ctx.fillStyle = '#d8707e'; ctx.beginPath(); ctx.ellipse(hx - 4.4, hy + 3.6, 1.5, 1, 0, 0, 7); ctx.fill(); }
  // румянец и передние лапки
  ctx.fillStyle = 'rgba(240,130,150,.5)'; ctx.beginPath(); ctx.ellipse(hx + .4, hy + 2.4, 1.5, 1, 0, 0, 7); ctx.fill();
  ctx.fillStyle = mbel; ctx.beginPath(); ctx.ellipse(hx - 1.5, hy + 5.6, 2.2, 1.5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx + 2.6, hy + 5.4, 2.1, 1.4, 0, 0, 7); ctx.fill();
  if(stt > .45){ ctx.fillStyle = mbel; ctx.beginPath(); ctx.ellipse(313 - stt*4, 309 + ddy + 3, 3.4, 1.7, 0, 0, 7); ctx.fill(); }
  // кусочек сыра рядом с мышкой
  ctx.fillStyle = '#f0c850'; ctx.beginPath(); ctx.moveTo(343, 316); ctx.lineTo(352, 316); ctx.lineTo(352, 311); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#c89a28'; ctx.lineWidth = .7; ctx.stroke(); ctx.fillStyle = '#d8aa38'; ctx.beginPath(); ctx.arc(349, 314.6, .9, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(346.4, 315.4, .7, 0, 7); ctx.fill();
  if(stt < .1){
    var zp = (t*.8) % 1; ctx.globalAlpha = (1 - zp)*.7;
    TX('z', 322 + zp*5, 298 - zp*12, 7 + zp*3, '#f5ecd8'); ctx.globalAlpha = 1;
  }
  ctx.fillStyle = '#c05070'; ctx.beginPath(); ctx.arc(300, 331, 5, 0, 7); ctx.fill();
  R('#8a3050', 297, 330, 7, 1); R('#8a3050', 299, 328, 1, 6);
  ctx.fillStyle = '#d8c8ae'; ctx.beginPath(); ctx.ellipse(14, 331, 9, 3.5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#f5ecd8'; ctx.beginPath(); ctx.ellipse(14, 330, 7, 2.2, 0, 0, 7); ctx.fill();
  // двери в соседние комнаты
}

