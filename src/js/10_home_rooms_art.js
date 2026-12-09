/* ---------- комнаты: нарисованный интерьер в стиле бара (единая квартира) ---------- */
var FURN_K = .75, FWX = 1, GBX = {'45,548': [1, 1.45, 9.5], '120,548': [1, 1.37, 10, .69], '189,548': [1, 1.29, 21], '240,548': [1, 1, 21, .7], '294,548': [1, 1, 11], '58,548': [.8, 1.4, 6], '271,548': [.8, 1.38, 6], '267,548': [.85, 1, -14], '327,548': [1, 1.45, -14], '239,548': [1, 1.10, -36], '338,548': [1, FWX, -4], '143,215': [1, 1], '205,140': [1, 1, 72, 1, 35], '73,548': [1, 1], '41,548': [1, 2.43, 34, .85], '124,205': [1, 1, 50, 1, 50], '212,175': [1, 1], '200,183': [1, 1]};
function GBK(cx, cy){ return GBX[cx + ',' + cy] || [1, FWX]; }
function GB(cx, cy, s, dx){ var kk = GBK(cx, cy); ctx.save(); ctx.translate(cx + dx + (kk[2] || 0), cy + (kk[4] || 0)); ctx.scale(s * FURN_K * kk[0] * kk[1], s * FURN_K * kk[0] * (kk[3] || 1)); ctx.translate(-cx, -cy); }
function GE(){ ctx.restore(); }
function GTR(k, base){ var g = GRP[k]; ctx.translate(base + g[0] + g[3], g[1] + (g[6] || 0)); ctx.scale(g[2] * (g[4] || 1), g[2] * (g[5] || 1)); ctx.translate(-g[0], -g[1]); }
var GRP = {sink: [58, FY, 1.2, 0], mirror: [143, 215, 1.2, 0], tub: [271, FY, 1.15, -10], wardrobe: [53, FY, 1.2, -2], bed: [239, FY, 1.12, -14], night: [338, FY, 1.1, -3], door: [41, FY, 1.2, 0], window: [124, 205, 1.15, 6], lamp: [73, FY, 1.2, 100], clock: [205, 140, 1.2, 0], sofa: [160, FY, 1.1, 0], coffee: [267, FY, 1.05, -6], tv: [327, FY, 1.1, -8], fridge: [45, FY, 1.2, 0], stove: [120, FY, 1.2, 6], prep: [189, FY, 1.15, 10], chair: [240, FY, 1.15, 16], ktable: [294, FY, 1.15, 5]};
Object.keys(GRP).forEach(function(k){ var g = GRP[k], kk = GBK(g[0], g[1]); g[2] *= FURN_K * kk[0]; g[4] = kk[1]; g[5] = kk[3] || 1; g[6] = kk[4] || 0; g[3] += (kk[2] || 0); });
function lgr(x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); for(var i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; }
function OB(x, y, w, h, c, r){ r = r == null ? 4 : r; ctx.fillStyle = '#1a0f07'; rr(x - 1, y - 1, w + 2, h + 2, r + 1); ctx.fill();
  ctx.fillStyle = lgr(x, y, x, y + h, [0, mixCol(c, '#ffffff', .26), .3, c, 1, mixCol(c, '#000000', .4)]); rr(x, y, w, h, r); ctx.fill();
  R('rgba(255,235,200,.3)', x + r * .6, y + 1, w - r * 1.2, 1); R('rgba(0,0,0,.2)', x + w - 3, y + r * .6, 3, h - r * 1.2); R('rgba(0,0,0,.16)', x + r * .6, y + h - 3, w - r * 1.2, 3); }
function FS(cx, y, w, h){ ctx.save(); ctx.translate(cx, y); ctx.scale(1, h / w); var g = ctx.createRadialGradient(0, 0, 1, 0, 0, w / 2); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(.6, 'rgba(0,0,0,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, w / 2, 0, 7); ctx.fill(); ctx.restore(); }
function WG(x, y, w, h, a, v){ ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); var n = v ? w : h; for(var i = 2; i < n; i += 4 + (i * 7) % 3){ ctx.fillStyle = (i % 2) ? 'rgba(0,0,0,' + a + ')' : 'rgba(255,225,170,' + a * .6 + ')'; if(v) ctx.fillRect(x + i, y, 1, h); else ctx.fillRect(x, y + i, w, 1); } ctx.restore(); }
function KN(x, y){ ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); ctx.fillStyle = '#e0b060'; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill(); R('#fff4c0', x - 1, y - 1, 1, 1); }
function PNL(x, y, w, h, c){ R('#1a0f07', x - 1, y - 1, w + 2, h + 2); ctx.fillStyle = lgr(x, y, x + w, y + h, [0, mixCol(c, '#ffffff', .22), 1, mixCol(c, '#000000', .3)]); ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(255,235,200,.35)'; ctx.lineWidth = 1; ctx.strokeRect(x + 4.5, y + 4.5, w - 9, h - 9); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.strokeRect(x + 5.5, y + 5.5, w - 9, h - 9); }
function PLT(x, y, s, pot, lc){ ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(x - 10 * s, y - 15 * s); ctx.lineTo(x + 10 * s, y - 15 * s); ctx.lineTo(x + 7 * s, y); ctx.lineTo(x - 7 * s, y); ctx.fill(); ctx.fillStyle = pot; ctx.beginPath(); ctx.moveTo(x - 9 * s, y - 14 * s); ctx.lineTo(x + 9 * s, y - 14 * s); ctx.lineTo(x + 6 * s, y - 1); ctx.lineTo(x - 6 * s, y - 1); ctx.fill(); R('rgba(255,255,255,.25)', x - 9 * s, y - 14 * s, 18 * s, 2);
  for(var i = 0; i < 7; i++){ var a = -1.3 + i * .43; ctx.fillStyle = i & 1 ? lc : mixCol(lc, '#ffffff', .18); ctx.beginPath(); ctx.ellipse(x + Math.sin(a) * 9 * s, y - 15 * s - Math.cos(a) * 11 * s, 4 * s, 11 * s, a, 0, 7); ctx.fill(); } }
function BKS(x, y, n, sd){ var cs = ['#8c382c', '#3a6a8a', '#e8dcc0', '#c87838', '#4a7a48', '#6a3a6a']; for(var i = 0; i < n; i++){ var h = 14 + hr(i, sd) * 8, w = 4 + hr(i, sd + 3) * 3; R('#1a0f07', x - 1, y - h - 1, w + 2, h + 1); R(cs[(i + sd) % 6], x, y - h, w, h); R('rgba(255,255,255,.3)', x + 1, y - h, 1, h); R('#e0b060', x, y - h + 3, w, 1); x += w + 1; } return x; }
function CU(x, y, w, h, c, a){ ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0); OB(-w / 2, -h / 2, w, h, c, Math.min(w, h) * .3); ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.moveTo(-w / 2 + 4, -h / 2 + 4); ctx.lineTo(w / 2 - 4, h / 2 - 4); ctx.moveTo(w / 2 - 4, -h / 2 + 4); ctx.lineTo(-w / 2 + 4, h / 2 - 4); ctx.stroke(); ctx.restore(); }
function RUG(cx, cy, w, h, c1, c2, c3){ ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(cx - w / 2 + 3, cy - h / 2 + 5, w, h, h / 2); ctx.fill(); ctx.fillStyle = '#1a0f07'; rr(cx - w / 2 - 1, cy - h / 2 - 1, w + 2, h + 2, h / 2); ctx.fill(); ctx.fillStyle = c1; rr(cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill(); ctx.fillStyle = c2; rr(cx - w / 2 + 6, cy - h / 2 + 4, w - 12, h - 8, (h - 8) / 2); ctx.fill();
  ctx.fillStyle = c3; for(var x = cx - w / 2 + 22; x < cx + w / 2 - 18; x += 20){ ctx.beginPath(); ctx.moveTo(x, cy); ctx.lineTo(x + 6, cy - 4); ctx.lineTo(x + 12, cy); ctx.lineTo(x + 6, cy + 4); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,235,190,.25)'; ctx.lineWidth = 1; for(var f = -w / 2 + 8; f < w / 2 - 6; f += 5){ ctx.beginPath(); ctx.moveTo(cx + f, cy + h / 2); ctx.lineTo(cx + f, cy + h / 2 + 3); ctx.stroke(); } }
function FRM(x, y, w, h, paint){ R('rgba(0,0,0,.3)', x + 3, y + 4, w, h); R('#1a0f07', x - 2, y - 2, w + 4, h + 4); R('#c8985a', x - 1, y - 1, w + 2, h + 2); R('#8a5a2c', x + 1, y + 1, w - 2, h - 2); R('#e8dcc0', x + 3, y + 3, w - 6, h - 6); paint(x + 5, y + 5, w - 10, h - 10); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.moveTo(x + 3, y + h - 3); ctx.lineTo(x + w * .45, y + 3); ctx.lineTo(x + w * .6, y + 3); ctx.lineTo(x + 3, y + h * .8); ctx.fill(); }
function PEND(x, y, c){ R('#1a0f07', x - 1, 35, 2, y - 35); R('#3a2414', x - 6, 31, 12, 5);
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(x - 24, y + 24); ctx.lineTo(x + 24, y + 24); ctx.lineTo(x + 12, y - 1); ctx.lineTo(x - 12, y - 1); ctx.fill();
  ctx.fillStyle = lgr(x - 22, 0, x + 22, 0, [0, mixCol(c, '#ffffff', .3), .5, c, 1, mixCol(c, '#000000', .35)]); ctx.beginPath(); ctx.moveTo(x - 22, y + 22); ctx.lineTo(x + 22, y + 22); ctx.lineTo(x + 11, y + 1); ctx.lineTo(x - 11, y + 1); ctx.fill();
  R('#e0b060', x - 23, y + 22, 46, 3); R('#fff4c8', x - 13, y + 25, 26, 3); }
function WIN(x, y, w, h, o){ o = o || {};
  R('rgba(0,0,0,.3)', x - 6, y - 5, w + 16, h + 16); R('#1a0f07', x - 8, y - 8, w + 16, h + 14); R('#6a4326', x - 6, y - 6, w + 12, h + 10); R('#8a5a2c', x - 6, y - 6, w + 12, 3);
  ctx.clearRect(x, y, w, h); R('#3a2414', x + w / 2 - 2, y, 4, h); R('#3a2414', x, y + h * .45, w, 4); R('rgba(255,235,190,.3)', x + w / 2 - 2, y, 1, h);
  ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.beginPath(); ctx.moveTo(x + 4, y + h); ctx.lineTo(x + 18, y); ctx.lineTo(x + 28, y); ctx.lineTo(x + 14, y + h); ctx.fill();
  if(o.frost){ ctx.fillStyle = 'rgba(222,240,244,.5)'; ctx.fillRect(x, y, w, h); for(var k = 0; k < 7; k++) R('rgba(255,255,255,.35)', x + 4 + k * 7, y + 6 + (k * 13) % (h * .7), 4, 10); }
  R('#1a0f07', x - 12, y + h + 4, w + 24, 7); R('#a8763e', x - 11, y + h + 5, w + 22, 4); R('rgba(255,235,190,.4)', x - 11, y + h + 5, w + 22, 1);
  if(o.c){ var cc = o.c, dd = mixCol(cc, '#000000', .35), ll = mixCol(cc, '#ffffff', .2);
    for(var s = 0; s < 2; s++){ var cw = w * .28 + 20, x0 = s ? x + w - w * .28 : x - 22; for(var q = 0; q < cw; q += 5){ var ch = h + 44 - Math.abs(cw / 2 - q) * .2; R((q / 5 & 1) ? dd : cc, x0 + q, y - 18, 5, ch); R(ll, x0 + q, y - 18, 1, ch); } R('rgba(0,0,0,.3)', x0, y + h + 22, cw, 3); R('#1a0f07', x0, y + h * .55 - 1, cw, 5); R('#e0b060', x0, y + h * .55, cw, 3); }
    R('#1a0f07', x - 26, y - 23, w + 52, 5); R('#e0b060', x - 26, y - 23, w + 52, 2); R('#e0b060', x - 29, y - 26, 5, 11); R('#e0b060', x + w + 24, y - 26, 5, 11); for(var rg = 0; rg < w + 40; rg += 9) R('#c8985a', x - 20 + rg, y - 21, 3, 7); }
  ctx.fillStyle = lgr(0, 260, 0, H, [0, 'rgba(255,226,160,0)', .5, 'rgba(255,226,160,.08)', 1, 'rgba(255,226,160,0)']); ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w + 70, H); ctx.lineTo(x - 40, H); ctx.fill(); }
var WD = 54, FL = 438 + WD;
function WALLP(c1, c2, st, mk){ ctx.fillStyle = lgr(0, 0, 0, 416 + WD, [0, c1, 1, c2]); ctx.fillRect(0, 0, RW, 416 + WD);
  for(var x = 0, i = 0; x < RW; x += 36, i++){ ctx.fillStyle = (i & 1) ? 'rgba(0,0,0,.09)' : st; ctx.fillRect(x, 0, 36, 416 + WD); R('rgba(10,6,3,.32)', x, 0, 1, 416 + WD); }
  for(var wy = 52, wr = 0; wy < 322; wy += 16, wr++) for(x = (wr & 1) ? 9 : 0; x < RW; x += 18){ R(mk, x + 4, wy, 1, 5); R(mk, x + 2, wy + 2, 5, 1); } }
function WAINS(c1, c2, hl, rail){ for(var x = 0; x < RW; x += 18){ R('#2a190d', x, 332, 17, 84 + WD); R((x / 18 & 1) ? c1 : c2, x + 2, 335, 13, 78 + WD); R(hl, x + 2, 335, 13, 1); R('rgba(0,0,0,.35)', x + 2, 411 + WD, 13, 1); R('rgba(0,0,0,.3)', x + 17, 332, 1, 84 + WD); } R('#1a0f07', 0, 325, RW, 1); R(rail, 0, 326, RW, 6); R('rgba(255,215,160,.3)', 0, 326, RW, 1); R('#1a0f07', 0, 332, RW, 1); }
function CEIL(){ var x; R('#1a0f07', 0, 0, RW, 9); R('#3a2414', 0, 0, RW, 7); R('#5a3a20', 0, 7, RW, 2); R('rgba(255,215,160,.2)', 0, 7, RW, 1); for(x = 8; x < RW; x += 36){ R('#24140a', x, 1, 5, 5); R('#e0b060', x + 2, 3, 1, 1); }
  ctx.fillStyle = lgr(0, 9, 0, 70, [0, 'rgba(8,4,2,.5)', 1, 'rgba(8,4,2,0)']); ctx.fillRect(0, 9, RW, 61); R('#1a0f07', 0, 29, RW, 1); R('#6a4326', 0, 30, RW, 5); R('rgba(255,215,160,.3)', 0, 30, RW, 1); R('#1a0f07', 0, 35, RW, 1); R('rgba(0,0,0,.25)', 0, 36, RW, 4); }
function BASE(c){ var d = WD; R('#1a0f07', 0, 415 + d, RW, 1); R(c, 0, 416 + d, RW, 18); R('rgba(255,215,160,.25)', 0, 416 + d, RW, 1); R('rgba(0,0,0,.28)', 0, 430 + d, RW, 4); R('#1a0f07', 0, 434 + d, RW, 4); R('rgba(0,0,0,.35)', 0, 438 + d, RW, 8); }
function FLOOR(c1, c2, tile){ var cx = RW / 2, y = FL, i = 0, W0 = tile ? 46 : 62, k;
  R(c1, 0, FL, RW, H - FL);
  while(y < H){ var h = 9 + i * 3.2, yb = Math.min(H, y + h), sT = 1 + (y - FL) / 380 * .4, sB = 1 + (yb - FL) / 380 * .4, off = tile ? 0 : (i * 37) % W0;
    for(k = -4; k < 12; k++){ var a = k * W0 - off, b = a + W0, aT = cx + (a - cx) * sT, bT = cx + (b - cx) * sT, aB = cx + (a - cx) * sB, bB = cx + (b - cx) * sB; if(bT < -4 && bB < -4 || aT > RW + 4 && aB > RW + 4) continue;
      ctx.fillStyle = tile ? (((k + i) & 1) ? c1 : c2) : mixCol(c1, c2, hr(k + i * 7, 3) * .8); ctx.beginPath(); ctx.moveTo(aT, y); ctx.lineTo(bT, y); ctx.lineTo(bB, yb); ctx.lineTo(aB, yb); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(10,5,2,.42)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(aT, y); ctx.lineTo(aB, yb); ctx.stroke();
      if(tile){ ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.moveTo(aT + 3, y + 2); ctx.lineTo(aT + 12, y + 2); ctx.lineTo(aB + 6, yb - 2); ctx.lineTo(aB + 2, yb - 2); ctx.fill(); }
      else if(hr(k, i) > .6){ ctx.fillStyle = 'rgba(0,0,0,.07)'; ctx.fillRect(aT + 8, y + 3, (bT - aT) * .5, 1); } }
    R('rgba(10,5,2,.4)', 0, yb - 1, RW, 1); R('rgba(255,225,180,.07)', 0, y, RW, 1); y = yb; i++; }
  ctx.fillStyle = lgr(0, FL, 0, H, [0, 'rgba(255,218,160,.05)', 1, 'rgba(0,0,0,.08)']); ctx.fillRect(0, FL, RW, H - FL); }
function CASING(r){ function post(x, fl){ R('#1a0f07', x - 1, 9, 16, 414); ctx.fillStyle = lgr(x, 0, x + 14, 0, fl ? [0, '#2c1a0d', .5, '#5a381e', 1, '#8a5a2c'] : [0, '#8a5a2c', .5, '#5a381e', 1, '#2c1a0d']); ctx.fillRect(x, 9, 14, 414); R('rgba(255,215,160,.25)', fl ? x + 11 : x + 2, 9, 1, 414);
    R('#a8763e', x - 2, 38, 18, 6); R('#1a0f07', x - 2, 44, 18, 1); R('#6a4326', x - 2, 400, 18, 14); R('#1a0f07', x - 2, 414, 18, 1); WG(x, 46, 14, 350, .12, true); ctx.fillStyle = lgr(fl ? x : x + 14, 0, fl ? x - 22 : x + 36, 0, [0, 'rgba(0,0,0,.4)', 1, 'rgba(0,0,0,0)']); ctx.fillRect(fl ? x - 22 : x + 14, 40, 22, 376); }
  if(r > 0) post(0, false); if(r < NRM - 1) post(RW - 14, true); }
function SPEC(){ ctx.fillStyle = lgr(0, 0, RW, 0, [0, 'rgba(0,0,0,.2)', .12, 'rgba(0,0,0,0)', .88, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,.2)']); ctx.fillRect(0, 36, RW, H - 36); }

function artBath(){
  var i, x, y, hw = DC('hwall'), ht = DC('htile'), hf = DC('hfloor'), hv = DC('hvan'), hb = DC('htub'), hr2 = DC('hrug'); ctx.fillStyle = lgr(0, 0, 0, 200, [0, hw[0], 1, hw[1]]); ctx.fillRect(0, 0, RW, 200); for(x = 0; x < RW; x += 24){ R('rgba(255,255,255,.035)', x, 0, 12, 200); R('rgba(0,0,0,.08)', x + 12, 0, 1, 200); }
  for(y = 216, i = 0; y < 416 + WD; y += 20, i++){ for(x = (i & 1) ? -15 : 0; x < RW; x += 30){ R((((x + 15) / 30 + i) & 1) ? ht[0] : ht[1], x + 1, y + 1, 28, 18); R('rgba(255,255,255,.45)', x + 1, y + 1, 28, 2); R('rgba(255,255,255,.2)', x + 3, y + 4, 2, 11); R('rgba(10,50,60,.3)', x + 1, y + 17, 28, 2); } R('rgba(40,80,88,.55)', 0, y, RW, 1); }
  R(hw[2], 0, 196, RW, 20); for(x = 4; x < RW; x += 16){ R('#e8dcb8', x, 200, 10, 4); R('#c8985a', x + 5, 206, 6, 4); R('#f4f0e0', x, 210, 8, 4); }
  R('#1a0f07', 0, 194, RW, 2); R('#eef4f2', 0, 195, RW, 2); R('#1a0f07', 0, 216, RW, 1); R('#eef4f2', 0, 217, RW, 2);
  ctx.fillStyle = lgr(0, 216, 0, 416 + WD, [0, 'rgba(255,255,255,.07)', 1, 'rgba(0,30,40,.12)']); ctx.fillRect(0, 216, RW, 200 + WD);
  CEIL(); BASE(hf[2]); FLOOR(hf[0], hf[1], true); CASING(0);
  WIN(240, 96, 52, 82, {frost: 1}); PLT(258, 181, .8, '#c8683a', '#3f8a48'); R('#e8dcc0', 274, 168, 9, 13); R('#1a0f07', 274, 166, 9, 3);
  GB(58, FY, 1.2, 0);
  // тумба с раковиной
  FS(58, FY + 4, 112, 16); OB(18, 432, 80, 118, hv[0], 5); PNL(22, 440, 34, 102, hv[1]); PNL(60, 440, 34, 102, hv[1]); KN(52, 490); KN(64, 490); R('#1a0f07', 17, 548, 82, 3);
  OB(12, 418, 92, 15, '#efe9da', 4); ctx.strokeStyle = 'rgba(120,130,140,.35)'; ctx.beginPath(); ctx.moveTo(20, 424); ctx.quadraticCurveTo(40, 420, 52, 428); ctx.moveTo(70, 421); ctx.quadraticCurveTo(84, 427, 98, 423); ctx.stroke();
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(56, 419, 30, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f4f0e4'; ctx.beginPath(); ctx.ellipse(56, 419, 28, 6.5, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b8d8e0'; ctx.beginPath(); ctx.ellipse(56, 420, 22, 4, 0, 0, 7); ctx.fill();
  ctx.lineCap = 'round'; ctx.strokeStyle = '#1a0f07'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(56, 415); ctx.lineTo(56, 396); ctx.quadraticCurveTo(56, 388, 64, 388); ctx.lineTo(66, 394); ctx.stroke(); ctx.strokeStyle = '#d0d6dc'; ctx.lineWidth = 2.6; ctx.stroke(); ctx.lineCap = 'butt';
  R('#1a0f07', 44, 405, 4, 11); R('#c84a3a', 45, 406, 2, 9); R('#1a0f07', 64, 405, 4, 11); R('#4a8ad8', 65, 406, 2, 9);
  R('#1a0f07', 86, 400, 12, 18); R('#c8d6de', 87, 401, 10, 17); R('#e04a4a', 89, 394, 2, 8); R('#4a8ad8', 93, 396, 2, 6); OB(24, 410, 14, 7, '#f4f0e4', 3);
  GE();
  // зеркало: овальное, повешено ниже
  (function(){
    var cx = 143, cy = 322, rx = 30, ry = 44;
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(cx + 4, cy + 5, rx + 5, ry + 5, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(cx, cy, rx + 4, ry + 4, 0, 0, 7); ctx.fill();
    ctx.fillStyle = lgr(cx - rx - 4, 0, cx + rx + 4, 0, [0, '#8a5a2c', .5, '#5a381e', 1, '#3a2414']); ctx.beginPath(); ctx.ellipse(cx, cy, rx + 2.5, ry + 2.5, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#e0b060'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, rx - .5, ry - .5, 0, 0, 7); ctx.stroke();
    ctx.fillStyle = lgr(cx - rx, cy - ry, cx + rx, cy + ry, [0, '#dcf0f2', 1, '#a8c8d0']); ctx.beginPath(); ctx.ellipse(cx, cy, rx - 3, ry - 3, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx, cy, rx - 8, ry - 8, 0, 3.6, 5.2); ctx.stroke();
  })();
  // полотенцесушитель
  R('#1a0f07', 28, 286, 4, 14); R('#1a0f07', 82, 286, 4, 14); R('#1a0f07', 28, 290, 58, 5); R('#e0b060', 29, 291, 56, 3); OB(34, 294, 46, 70, '#f2ead8', 3); for(i = 0; i < 3; i++) R('#4a8aa8', 34, 306 + i * 14, 46, 5); R('rgba(0,0,0,.14)', 34, 358, 46, 6); WG(34, 294, 46, 70, .05, true);
  GB(271, FY, 1.15, -10);
  // ванна
  FS(270, FY + 6, 176, 18); function claw(cx){ ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(cx - 7, 526); ctx.lineTo(cx + 7, 526); ctx.quadraticCurveTo(cx + 9, 546, cx + 4, 552); ctx.lineTo(cx - 6, 552); ctx.quadraticCurveTo(cx - 10, 540, cx - 7, 526); ctx.fill(); ctx.fillStyle = '#e0b060'; ctx.beginPath(); ctx.moveTo(cx - 5, 528); ctx.lineTo(cx + 5, 528); ctx.quadraticCurveTo(cx + 7, 544, cx + 3, 550); ctx.lineTo(cx - 4, 550); ctx.quadraticCurveTo(cx - 7, 540, cx - 5, 528); ctx.fill(); R('#fff0b0', cx - 3, 530, 1.5, 16); }
  claw(214); claw(328); ctx.fillStyle = '#1a0f07'; rr(196, 440, 150, 94, 18); ctx.fill(); ctx.fillStyle = lgr(197, 0, 345, 0, [0, hb[0], .25, hb[1], .7, hb[2], 1, hb[3]]); rr(198, 441, 148, 92, 17); ctx.fill();
  R('#e0b060', 200, 490, 144, 4); R('#8a6a2c', 200, 494, 144, 1); R('rgba(255,255,255,.25)', 205, 450, 3, 30); R('rgba(0,0,0,.16)', 200, 524, 144, 6);
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(271, 438, 77, 14, 0, 0, 7); ctx.fill(); ctx.fillStyle = hb[4]; ctx.beginPath(); ctx.ellipse(271, 438, 75, 12, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#9fd0de'; ctx.beginPath(); ctx.ellipse(271, 440, 65, 8, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(262, 439, 36, 4, 0, 3.5, 5.8); ctx.stroke();
  // труба-душ и утёнок
  ctx.lineCap = 'round'; ctx.strokeStyle = '#1a0f07'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(204, 428); ctx.lineTo(204, 200); ctx.quadraticCurveTo(204, 186, 218, 186); ctx.stroke(); ctx.strokeStyle = lgr(200, 0, 210, 0, [0, '#8a9098', .5, '#e8ecf0', 1, '#7a8088']); ctx.lineWidth = 4.5; ctx.stroke(); ctx.lineCap = 'butt';
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(224, 190, 12, 5, .3, 0, 7); ctx.fill(); ctx.fillStyle = '#d0d6dc'; ctx.beginPath(); ctx.ellipse(224, 189, 10, 3.5, .3, 0, 7); ctx.fill(); R('#e04a3a', 200, 360, 8, 4); R('#4a8ad8', 200, 372, 8, 4);
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(321, 431, 12, 8.5, 0, 0, 7); ctx.arc(329, 422, 7, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd840'; ctx.beginPath(); ctx.ellipse(321, 431, 10.5, 7, 0, 0, 7); ctx.arc(329, 422, 5.8, 0, 7); ctx.fill(); R('#ff8a30', 333, 421, 6, 3); R('#222', 329, 419, 2, 2);
GE();   RUG(262, 596, 142, 30, hr2[0], hr2[1], hr2[2]); DEC0(); PEND(200, 64, '#e8e0cc'); SPEC();
}
function artBedroom(){
  var i, x, bw = DC('bwall'), bf = DC('bfloor'), bb = DC('bbed'), bl = DC('blanket'), wd = DC('bward'), ns = DC('bnight'), bg = DC('brug'); WALLP(bw[0], bw[1], 'rgba(255,255,255,.03)', 'rgba(200,230,240,.07)'); CEIL(); WAINS(bw[2], bw[3], 'rgba(255,255,255,.1)', bw[4]); BASE(bw[5]); FLOOR(bf[0], bf[1], false); CASING(1);
  ctx.save(); ctx.translate(0, 100); GB(212, 175, 1.1, 6); WIN(168, 100, 88, 150, {c: DC('bcurt')[0]});  GE(); ctx.restore();
  // гирлянда
  ctx.strokeStyle = '#1a110a'; ctx.lineWidth = 1; ctx.beginPath(); for(x = 98; x <= 316; x += 6){ var gy = 46 + Math.sin((x - 98) / 218 * Math.PI) * 14; if(x === 98) ctx.moveTo(x, gy); else ctx.lineTo(x, gy); } ctx.stroke();
  for(i = 0; i < 10; i++){ var gx = 106 + i * 22, gy2 = 46 + Math.sin((gx - 98) / 218 * Math.PI) * 14; GL(gx, gy2 + 3, 10, .3); R(['#ffcf75', '#ff9e5e', '#ffe6a3', '#ffb86c'][i % 4], gx - 1.5, gy2 + 1, 3, 4); }
  // шкаф: нарисован сразу широким (3 дверцы)
  (function(){
    var x0 = 14, w = 100, top = 302, bot = 548, h = bot - top, dw = (w - 10) / 3, i;
    FS(x0 + w / 2, FY + 4, w + 24, 14); OB(x0, top, w, h, wd[0], 3); WG(x0 + 2, top + 2, w - 4, h - 4, .1, true);
    R('#1a0f07', x0 - 4, top - 16, w + 8, 17); ctx.fillStyle = lgr(0, top - 15, 0, top - 1, [0, '#c8985a', 1, '#5a381e']); ctx.fillRect(x0 - 3, top - 15, w + 6, 14); R('rgba(255,235,190,.45)', x0 - 3, top - 15, w + 6, 1); for(i = x0; i < x0 + w; i += 8) R('rgba(0,0,0,.25)', i, top - 9, 1, 8);
    for(i = 0; i < 3; i++){ PNL(x0 + 5 + i * dw, top + 8, dw - 3, h - 70, wd[1]); R('#1a0f07', x0 + 5 + i * dw, top + 8 + Math.round((h - 70) / 2), dw - 3, 2); }
    KN(x0 + 5 + dw - 7, top + h * .42); KN(x0 + 5 + dw + 3, top + h * .42); KN(x0 + 5 + 2 * dw - 7, top + h * .42); KN(x0 + 5 + 2 * dw + 3, top + h * .42);
    PNL(x0 + 5, bot - 52, w - 10, 44, wd[2]); R('#e0b060', x0 + w / 2 - 12, bot - 32, 24, 4); R('#1a0f07', x0 - 2, bot, w + 4, 4);
    ctx.fillStyle = '#c84a3a'; ctx.beginPath(); ctx.ellipse(x0 + w / 2 - 4, top - 18, 24, 5, 0, 0, 7); ctx.fill(); OB(x0 + w / 2 - 16, top - 36, 24, 18, '#c84a3a', 6); R('#f0e4c8', x0 + w / 2 - 16, top - 25, 24, 3); OB(x0 + w / 2 + 12, top - 28, 20, 10, '#e8dcc0', 2);
  })();
  // постер мечты
  ctx.save(); ctx.translate(22, 60);
  R('rgba(0,0,0,.3)', 104, 132, 52, 128); R('#1a0f07', 98, 124, 52, 130); var pg = lgr(0, 128, 0, 250, [0, '#3a2a7a', .55, '#e8507a', 1, '#ffb050']); ctx.fillStyle = pg; ctx.fillRect(101, 127, 46, 124);
  ctx.fillStyle = '#1a0f27'; for(i = 0; i < 4; i++){ ctx.beginPath(); ctx.moveTo(101 + i * 12, 251); ctx.lineTo(106 + i * 12, 216 - (i % 2) * 10); ctx.lineTo(111 + i * 12, 251); ctx.fill(); }
  ctx.fillStyle = '#f4f4f8'; rr(108, 150, 12, 44, 5); ctx.fill(); ctx.fillStyle = '#18181c'; rr(111, 154, 5, 36, 2); ctx.fill(); ctx.fillStyle = '#f4f4f8'; rr(123, 168, 14, 26, 4); ctx.fill(); smt('PS5', 116, 206, 9, '#fff'); smt('GTA 6', 124, 139, 8, '#ffe8a0'); R('rgba(255,255,255,.18)', 101, 127, 5, 124);
  // полка с растением и книгами
  R('rgba(0,0,0,.3)', 100, 285, 60, 5); R('#1a0f07', 96, 273, 64, 9); R('#a8763e', 97, 274, 62, 6); R('#1a0f07', 104, 282, 3, 10); R('#1a0f07', 148, 282, 3, 10); BKS(104, 273, 5, 2);  R('#e8dcc0', 126, 258, 10, 15);
  ctx.restore();
  GB(239, FY, 1.12, -14);
  // кровать
  FS(236, FY + 6, 208, 18); R('#2a190d', 162, 548, 10, 12); R('#2a190d', 296, 548, 10, 12); OB(158, 470, 152, 80, bb[0], 5); WG(160, 472, 148, 76, .1); R('rgba(0,0,0,.35)', 160, 536, 148, 10);
  OB(300, 408, 20, 144, bb[1], 8); PNL(303, 420, 14, 110, bb[2]); ctx.fillStyle = '#e0b060'; ctx.beginPath(); ctx.arc(310, 404, 5, 0, 7); ctx.fill(); R('#fff0b0', 308, 402, 2, 2);
  OB(158, 454, 12, 98, bb[3], 5); OB(168, 484, 134, 38, '#f4ecd8', 9); R('rgba(0,0,0,.14)', 172, 514, 126, 6);
  CU(278, 478, 36, 22, '#fffaf0', -.06); CU(246, 480, 32, 20, '#f2e8d4', .05);
  ctx.save(); ctx.beginPath(); rr(176, 490, 126, 38, 9); ctx.clip(); ctx.fillStyle = lgr(0, 490, 0, 528, [0, bl[0], 1, bl[1]]); ctx.fillRect(176, 488, 130, 42); ctx.strokeStyle = 'rgba(235,245,225,.3)'; ctx.lineWidth = 1; for(i = -40; i < 140; i += 14){ ctx.beginPath(); ctx.moveTo(176 + i, 488); ctx.lineTo(176 + i + 40, 530); ctx.moveTo(176 + i + 40, 488); ctx.lineTo(176 + i, 530); ctx.stroke(); } ctx.restore();
  R('#1a0f07', 176, 488, 126, 1); R('#f4ecd8', 176, 489, 126, 5); R('rgba(0,0,0,.2)', 176, 494, 126, 2); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.moveTo(184, 502); ctx.quadraticCurveTo(240, 510, 296, 501); ctx.stroke();
  ctx.save(); ctx.translate(184, 500); OB(0, 0, 26, 34, '#c8683a', 4); ctx.strokeStyle = 'rgba(255,230,190,.4)'; for(i = 5; i < 26; i += 7){ ctx.beginPath(); ctx.moveTo(i, 1); ctx.lineTo(i, 33); ctx.stroke(); } ctx.restore();
  GE();
  // тумбочка: нарисована сразу широкой (4 ящика), лампа и будильник сверху
  (function(){
    var x0 = 264, w = 82, top = 484, bot = 548, i, j;
    FS(x0 + w / 2, FY + 5, w + 16, 10); OB(x0 + 2, top + 8, w - 4, bot - top - 8, ns[0], 4); OB(x0 - 2, top, w + 4, 10, ns[1], 3);
    for(i = 0; i < 2; i++) for(j = 0; j < 2; j++){ PNL(x0 + 7 + i * 36, top + 15 + j * 25, 32, 22, ns[2]); KN(x0 + 23 + i * 36, top + 26 + j * 25); }
    OB(x0 + 8, top - 17, 19, 15, '#c84a3a', 3); R('#1a1a1a', x0 + 10, top - 15, 15, 8); R('#e0b060', x0 + 10, top - 20, 4, 4); R('#e0b060', x0 + 22, top - 20, 4, 4);
    var lx = x0 + w - 22; ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(lx, top - 3, 10, 4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#d8c8a0'; ctx.beginPath(); ctx.ellipse(lx, top - 4, 8, 3, 0, 0, 7); ctx.fill(); R('#1a0f07', lx - 2, top - 26, 4, 22); R('#c8985a', lx - 1, top - 26, 2, 22);
    ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(lx - 13, top - 24); ctx.lineTo(lx + 13, top - 24); ctx.lineTo(lx + 9, top - 42); ctx.lineTo(lx - 9, top - 42); ctx.fill(); ctx.fillStyle = '#f0c878'; ctx.beginPath(); ctx.moveTo(lx - 11, top - 25); ctx.lineTo(lx + 11, top - 25); ctx.lineTo(lx + 8, top - 41); ctx.lineTo(lx - 8, top - 41); ctx.fill(); R('rgba(255,255,255,.4)', lx - 8, top - 40, 2, 14); 
  })();
  RUG(226, 594, 200, 30, bg[0], bg[1], bg[2]); ctx.save(); ctx.translate(0, 50); DEC1(); ctx.restore(); PEND(112, 62, '#f0c878'); SPEC();
}
function artLiving(){
  var i, x, lw = DC('lwall'), lf = DC('lfloor'), sf = DC('lsofa'), lg = DC('lrug'); WALLP(lw[0], lw[1], 'rgba(255,215,160,.03)', 'rgba(255,210,150,.075)'); CEIL(); WAINS(lw[2], lw[3], 'rgba(255,210,150,.12)', lw[4]); BASE(lw[5]); FLOOR(lf[0], lf[1], false); CASING(2);
  GB(124, 205, 1.15, 6); WIN(88, 110, 73, 190, {c: DC('lcurt')[0]}); PLT(150, 299, .8, '#8a4a2c', '#4a8a44'); GE();
  // входная дверь: одностворчатая, уличного вида (с фрамугой и ковриком)
  (function(){
    var x0 = 32, w = 88, top = 284, h = FL - top, mid = x0 + w / 2, i;
    R('rgba(0,0,0,.3)', x0 + 6, top + 4, w, h);
    R('#1a0f07', x0 - 7, top - 5, w + 14, h + 5); R('#3a2a1c', x0 - 5, top - 3, w + 10, h + 3); R('rgba(255,215,160,.25)', x0 - 5, top - 3, 2, h + 3); R('#1a0f07', x0 - 1, top, w + 2, h);
    R('#1c1c20', x0, top + 1, w, h - 1); R('rgba(255,255,255,.07)', x0, top + 1, 7, h - 1); R('rgba(0,0,0,.35)', x0 + w - 6, top + 1, 6, h - 1);
    PNL(x0 + 9, top + 10, w - 18, 84, '#2a2a30'); PNL(x0 + 9, top + 104, w - 18, h - 118, '#2a2a30');
    R('#e0b060', mid - 9, top + 20, 18, 10); R('#1a0f07', mid - 7, top + 22, 14, 6); smt('12', mid, top + 26, 7, '#e0b060');
    ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(mid, top + 58, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#e0b060'; ctx.beginPath(); ctx.arc(mid, top + 58, 4, 0, 7); ctx.fill(); ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(mid, top + 58, 1.6, 0, 7); ctx.fill();
    R('#1a0f07', mid - 17, top + 116, 34, 8); R('#e0b060', mid - 15, top + 118, 30, 4);
    var hy = top + h * .5; R('#1a0f07', x0 + w - 25, hy - 18, 16, 40); R('#e0b060', x0 + w - 23, hy - 16, 12, 36); R('#fff0b0', x0 + w - 22, hy - 15, 2, 34);
    R('#1a0f07', x0 + w - 36, hy - 3, 22, 7); R('#e0b060', x0 + w - 35, hy - 2, 20, 4); R('#fff0b0', x0 + w - 35, hy - 2, 18, 1);
    ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(x0 + w - 17, hy - 28, 3, 0, 7); ctx.fill(); R('#e0b060', x0 + w - 19, hy - 8, 4, 3);
    for(i = 0; i < 3; i++) R('#e0b060', x0, top + 22 + i * ((h - 60) / 2), 3, 14);
    FS(mid, FL + 2, w + 20, 10); OB(x0 - 6, FL - 7, w + 12, 10, '#8a3a2c', 3); R('rgba(255,230,180,.3)', x0 - 2, FL - 5, w + 4, 1); R('rgba(255,230,180,.2)', x0 - 2, FL - 2, w + 4, 1);
  })();
  GB(73, FY, 1.2, 100);
  // торшер
  R('#1a0f07', 71, 350, 4, 192); R('#c8985a', 72, 350, 1, 192); ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(73, 543, 13, 4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#3a2414'; ctx.beginPath(); ctx.ellipse(73, 542, 11, 3, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(52, 352); ctx.lineTo(94, 352); ctx.lineTo(86, 316); ctx.lineTo(60, 316); ctx.fill(); ctx.fillStyle = lgr(54, 0, 92, 0, [0, '#c89850', .5, '#f0c878', 1, '#b88840']); ctx.beginPath(); ctx.moveTo(54, 350); ctx.lineTo(92, 350); ctx.lineTo(85, 318); ctx.lineTo(61, 318); ctx.fill(); 
  GE();
  // часы и картины
  GB(205, 140, 1.2, 0);
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(205, 140, 25, 0, 7); ctx.fill(); ctx.fillStyle = lgr(180, 115, 230, 165, [0, '#e8c078', 1, '#8a5a2c']); ctx.beginPath(); ctx.arc(205, 140, 23, 0, 7); ctx.fill(); ctx.fillStyle = '#f6efd8'; ctx.beginPath(); ctx.arc(205, 140, 18, 0, 7); ctx.fill();
  for(i = 0; i < 12; i++){ var ta = i * Math.PI / 6; R('#3a2414', 205 + Math.sin(ta) * 14 - 1, 140 - Math.cos(ta) * 14 - 1, i % 3 ? 2 : 3, i % 3 ? 2 : 3); }
  GE();
  FRM(250, 104, 52, 42, function(x, y, w, h){ ctx.fillStyle = lgr(0, y, 0, y + h, [0, '#7aa8b8', 1, '#e8c890']); ctx.fillRect(x, y, w, h); ctx.fillStyle = '#e8c078'; ctx.beginPath(); ctx.arc(x + 12, y + 10, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#2a4a28'; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + 16, y + 14); ctx.lineTo(x + 32, y + h); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 20, y + h); ctx.lineTo(x + 34, y + 20); ctx.lineTo(x + w, y + h); ctx.fill(); });
  FRM(308, 160, 40, 46, function(x, y, w, h){ ctx.fillStyle = '#e8dcc0'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#ffb060'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * .58, 10, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + w / 2 - 9, y + h * .5); ctx.lineTo(x + w / 2 - 8, y + h * .25); ctx.lineTo(x + w / 2 - 2, y + h * .42); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + w / 2 + 9, y + h * .5); ctx.lineTo(x + w / 2 + 8, y + h * .25); ctx.lineTo(x + w / 2 + 2, y + h * .42); ctx.fill(); R('#222', x + w / 2 - 5, y + h * .54, 2, 3); R('#222', x + w / 2 + 3, y + h * .54, 2, 3); });
  R('#1a0f07', 248, 228, 58, 5); R('#a8763e', 249, 229, 56, 3); OB(256, 214, 10, 14, '#e8e0d0', 2); OB(272, 218, 10, 10, '#c88858', 2); R('#e0b060', 292, 212, 8, 16);
  GB(160, FY, 1.1, 0);
  // диван
  FS(160, FY + 6, 200, 18); R('#1a0f07', 84, 538, 11, 16); R('#5a381e', 85, 538, 9, 15); R('#1a0f07', 226, 538, 11, 16); R('#5a381e', 227, 538, 9, 15);
  OB(84, 428, 152, 70, sf[0], 16); for(i = 0; i < 5; i++) for(var j = 0; j < 2; j++){ var bx = 102 + i * 30, by = 446 + j * 22; ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 15, by + 11); ctx.moveTo(bx, by); ctx.lineTo(bx - 15, by + 11); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.arc(bx, by, 2.4, 0, 7); ctx.fill(); R('rgba(255,225,200,.5)', bx - 1, by - 1, 1, 1); }
  for(i = 0; i < 3; i++) OB(89 + i * 47, 482, 46, 46, sf[1], 10); R(sf[3], 92, 528, 142, 3);
  OB(75, 456, 26, 82, sf[2], 12); OB(220, 456, 26, 82, sf[2], 12); R('rgba(255,225,200,.3)', 80, 460, 16, 2); R('rgba(255,225,200,.3)', 225, 460, 16, 2);
  CU(122, 482, 34, 34, '#eadcc6', -.14); CU(206, 484, 32, 32, '#6c9690', .13); ctx.save(); ctx.translate(231, 463); ctx.rotate(.15); OB(-12, 0, 30, 46, '#c8782c', 3); ctx.strokeStyle = 'rgba(255,230,180,.4)'; for(i = -6; i < 16; i += 7){ ctx.beginPath(); ctx.moveTo(i, 1); ctx.lineTo(i, 45); ctx.stroke(); } ctx.restore();
  GE(); GB(267, FY, 1.05, -6);
  // журнальный столик
  FS(267, FY + 6, 86, 12); R('#1a0f07', 238, 498, 8, 54); R('#3c2416', 239, 498, 6, 53); R('#1a0f07', 286, 498, 8, 54); R('#3c2416', 287, 498, 6, 53); OB(240, 524, 52, 7, '#80532f', 3); OB(233, 480, 68, 20, '#a87542', 6); R('rgba(255,235,190,.4)', 237, 483, 60, 1);
  OB(240, 472, 22, 8, '#f0e5d2', 2); R('#bd5d4c', 240, 472, 22, 2); R('#e8e0d0', 282, 466, 12, 14); R('#1a0f07', 282, 466, 12, 1); R('#8bb3aa', 284, 460, 8, 6); R('#7aa0b8', 266, 474, 10, 6);
  GE(); GB(327, FY, 1.1, -8);
  // ТВ-тумба и телевизор
  FS(327, FY + 6, 80, 12); OB(293, 492, 66, 62, '#6a4326', 4); OB(291, 485, 70, 9, '#a8763e', 3); ctx.fillStyle = '#1a0f07'; ctx.fillRect(298, 498, 56, 22); R('#2a190d', 299, 499, 54, 20); OB(302, 508, 22, 9, '#4a4a52', 2); R('#e04a3a', 318, 512, 3, 3); BKS(330, 518, 5, 4);
  PNL(297, 524, 28, 26, '#8a5a2c'); PNL(328, 524, 28, 26, '#8a5a2c'); KN(321, 537); KN(332, 537);
  OB(297, 419, 62, 68, '#1c1e20', 5); R('#3a3e42', 299, 421, 58, 1); ctx.fillStyle = '#080a0c'; ctx.fillRect(304, 427, 49, 52); R('#aeb8b9', 322, 483, 14, 3); GE(); DEC2(); PEND(180, 66, '#f0c878'); SPEC();
  RUG(190, 596, 250, 30, lg[0], lg[1], lg[2]);
}
function artKitchen(){
  var i, x, y, DYK = 100, DYH = 50, kw = DC('kwall'), kt = DC('ktile'), kf = DC('kfloor'), kfr = DC('kfridge'), ks = DC('kstove'), kc = DC('kcab'), kch = DC('kchair'), ktb = DC('ktable'), kcu = DC('kcurt'); ctx.fillStyle = lgr(0, 0, 0, 416 + WD, [0, kw[0], 1, kw[1]]); ctx.fillRect(0, 0, RW, 416 + WD); for(x = 0; x < RW; x += 30){ R('rgba(120,90,50,.05)', x, 0, 15, 250); R('rgba(120,90,50,.1)', x, 0, 1, 250); }
  for(y = 250, i = 0; y < 416 + WD; y += 17, i++) for(x = (i & 1) ? -14 : 0; x < RW; x += 28){ R(((Math.floor((x + 14) / 28) + i) & 1) ? kt[0] : kt[1], x + 1, y + 1, 26, 15); R('rgba(255,255,255,.4)', x + 1, y + 1, 26, 2); R('rgba(255,255,255,.18)', x + 3, y + 4, 2, 9); R('rgba(0,0,0,.2)', x + 1, y + 14, 26, 2); }
  R('#1a0f07', 0, 244, RW, 1); R('#6a4326', 0, 245, RW, 6); R('rgba(255,235,190,.3)', 0, 245, RW, 1); ctx.fillStyle = lgr(0, 250, 0, 416 + WD, [0, 'rgba(0,0,0,.08)', .3, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,.12)']); ctx.fillRect(0, 250, RW, 166 + WD);
  CEIL(); BASE('#8a6038'); FLOOR(kf[0], kf[1], false); CASING(3);
  ctx.save(); ctx.translate(0, DYK); GB(200, 183, 1.1, 10); WIN(164, 118, 72, 130, {}); for(i = 0; i < 6; i++){ R('#1a0f07', 160 + i * 14, 104, 14, 14); R(i & 1 ? kcu[0] : kcu[1], 161 + i * 14, 104, 12, 11); ctx.fillStyle = i & 1 ? kcu[0] : kcu[1]; ctx.beginPath(); ctx.arc(167 + i * 14, 115, 6, 0, Math.PI); ctx.fill(); } R('#e0b060', 158, 100, 88, 3);
  PLT(218, 247, .7, '#c8683a', '#6ab048'); GE(); ctx.restore();
  GB(45, FY, 1.2, 0);
  // холодильник
  FS(45, FY + 4, 82, 14); OB(14, 300, 61, 252, kfr[0], 10); R('rgba(255,255,255,.28)', 18, 306, 4, 240); R('#1a0f07', 14, 384, 61, 3); R('rgba(0,0,0,.2)', 14, 387, 61, 3);
  R('#1a0f07', 63, 318, 6, 46); R('#d0d4d8', 64, 319, 3, 44); R('#1a0f07', 63, 398, 6, 62); R('#d0d4d8', 64, 399, 3, 60); R('#1a0f07', 18, 548, 54, 5);
  OB(24, 316, 24, 18, '#f4ecd8', 1); R('#c87838', 26, 320, 14, 2); R('#4a8aa8', 26, 325, 18, 2); R('#e05050', 38, 346, 7, 7); R('#4aa8d8', 26, 356, 7, 7); R('#e0c040', 34, 420, 7, 7); R('#1a0f07', 26, 394, 24, 5); R('#e0b060', 27, 395, 22, 3);
  GE(); GB(120, FY, 1.2, 6);
  // вытяжка и плита
  FS(120, FY + 4, 90, 14); ctx.save(); ctx.translate(0, DYH); R('#1a0f07', 112, -500, 16, 736); R('#8a5a2c', 114, -500, 12, 736); R('#e8c078', 115, -500, 3, 736);
  ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(84, 278); ctx.lineTo(156, 278); ctx.lineTo(142, 232); ctx.lineTo(98, 232); ctx.fill(); ctx.fillStyle = lgr(84, 0, 156, 0, [0, '#a8763e', .5, '#f0cc88', 1, '#8a5a2c']); ctx.beginPath(); ctx.moveTo(87, 275); ctx.lineTo(153, 275); ctx.lineTo(140, 235); ctx.lineTo(100, 235); ctx.fill(); R('#1a0f07', 86, 275, 68, 5); R('#fff4c8', 96, 278, 48, 2); 
  ctx.restore(); OB(86, 442, 68, 112, ks[0], 4); WG(88, 444, 64, 108, .04, true); OB(84, 434, 72, 10, '#2a2a30', 2); for(i = 0; i < 2; i++){ ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(104 + i * 32, 439, 12, 3.2, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#5a5a62'; ctx.beginPath(); ctx.ellipse(104 + i * 32, 439, 7, 1.8, 0, 0, 7); ctx.stroke(); }
  R('#2a2a30', 92, 448, 56, 14); for(i = 0; i < 4; i++){ ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.arc(99 + i * 14, 455, 4.5, 0, 7); ctx.fill(); ctx.fillStyle = '#d7b77e'; ctx.beginPath(); ctx.arc(99 + i * 14, 455, 2.6, 0, 7); ctx.fill(); R('#1a0f07', 99 + i * 14, 452, 1, 3); }
  OB(91, 468, 58, 70, ks[1], 4); R('#1a0f07', 98, 476, 44, 40); ctx.fillStyle = lgr(0, 478, 0, 514, [0, '#40515a', 1, '#111b21']); ctx.fillRect(99, 477, 42, 38); R('rgba(255,150,60,.25)', 102, 500, 36, 12); R('rgba(255,255,255,.2)', 102, 479, 3, 34); R('#1a0f07', 96, 520, 48, 5); R('#d0d4d8', 97, 521, 46, 3);
  OB(90, 422, 14, 12, '#8aa8b8', 3); R('#1a0f07', 102, 424, 8, 3); R('#c8c8c8', 90, 418, 14, 3);
  GE(); GB(189, FY, 1.15, 10);
  // рабочая зона
  FS(188, FY + 4, 80, 14); OB(155, 484, 68, 68, kc[0], 3); PNL(159, 490, 28, 56, kc[1]); PNL(191, 490, 28, 56, kc[1]); KN(184, 520); KN(194, 520); R('#1a0f07', 156, 550, 66, 3); OB(151, 466, 76, 17, kc[2], 3); R('rgba(255,255,255,.55)', 153, 468, 72, 1);
  OB(162, 461, 32, 5, '#c8985a', 2); OB(206, 440, 16, 26, '#3a2414', 2); R('#c8c8c8', 209, 432, 2, 10); R('#c8c8c8', 213, 434, 2, 8); R('#1a0f07', 216, 430, 3, 11); OB(176, 449, 12, 12, '#8a5a2c', 2); R('#c8c8c8', 179, 442, 2, 8); R('#e0b060', 183, 444, 2, 6);
  GE(); GB(240, FY, 1.15, 16);
  // стул и стол
  FS(240, FY + 4, 46, 10); R('#1a0f07', 227, 452, 5, 100); R('#8a5a2c', 228, 453, 3, 98); R('#1a0f07', 224, 500, 33, 8); R('#a8763e', 225, 501, 31, 5); R(kch[0], 226, 498, 29, 4); R('#1a0f07', 225, 508, 4, 44); R('#1a0f07', 252, 508, 4, 44); R('#5a381e', 226, 509, 2, 42);
  for(i = 0; i < 3; i++){ R('#1a0f07', 231 + i * 7, 460, 4, 40); R('#8a5a2c', 232 + i * 7, 460, 2, 40); } R('#1a0f07', 229, 454, 26, 6); R('#a8763e', 230, 455, 24, 3);
  GE(); GB(294, FY, 1.15, 5);
  FS(294, FY + 4, 80, 12); ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(294, 494, 38, 9, 0, 0, 7); ctx.fill(); ctx.fillStyle = ktb[0]; ctx.beginPath(); ctx.ellipse(294, 492, 36, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = ktb[1]; for(i = 0; i < 6; i++){ ctx.beginPath(); ctx.ellipse(272 + i * 9, 492, 4, 2.4, 0, 0, 7); ctx.fill(); }
  R('#1a0f07', 291, 500, 7, 50); R('#6a4326', 292, 500, 5, 50); R('#1a0f07', 276, 546, 36, 8); R('#6a4326', 278, 547, 32, 5);
  GE();
  // полка с банками и календарь
  ctx.save(); ctx.translate(0, DYK); R('rgba(0,0,0,.3)', 258, 196, 86, 5); R('#1a0f07', 256, 186, 88, 8); R('#a8763e', 257, 187, 86, 5); var jc = ['#e8c070', '#c88858', '#e8e0c8', '#8ab868'];
  for(i = 0; i < 4; i++){ R('#1a0f07', 262 + i * 20, 152, 16, 34); R('rgba(190,215,225,.5)', 263 + i * 20, 153, 14, 33); R(jc[i], 264 + i * 20, 166, 12, 20); R('#8a5a2c', 262 + i * 20, 148, 16, 5); R('#f0e4c8', 267 + i * 20, 170, 7, 7); }
  kitCalendar();
  DEC3(); ctx.restore(); PEND(258, 126, '#f0c878'); SPEC();
}
/* календарь на кухне: месяц и число берутся из игрового дня, сегодняшний день обведён красным */
function kitCalendar(){
  ctx.save(); ctx.translate(17, -2);
  var d = extDate(game.day), mo = d.getMonth(), cur = d.getDate(), off = (((game.day - cur) % 7) + 7) % 7, /* день недели берём из игры, как в шапке: день 1 = понедельник */ dim = new Date(d.getFullYear(), mo + 1, 0).getDate(), i, c, r, n;
  R('rgba(0,0,0,.3)', 256, 214, 86, 4); R('#1a0f07', 255, 211, 84, 91); R('#f4ecd8', 257, 213, 80, 87); R('#c84a3a', 257, 213, 80, 17);
  smt(EXT_MONN[mo].toUpperCase(), 297, 222, 10, '#fff0d0'); R('#1a0f07', 276, 207, 3, 6); R('#1a0f07', 315, 207, 3, 6);
  for(i = 0; i < 7; i++) smt('ПВСЧПСВ'.charAt(i), 263 + i * 11.4, 236, 7, i > 4 ? '#3a5a8a' : '#5a3a20');
  R('rgba(60,40,20,.35)', 259, 241, 76, 1);
  for(n = 1; n <= dim; n++){ c = (off + n - 1) % 7; r = Math.floor((off + n - 1) / 7); var cx = 263 + c * 11.4, cy = 248 + r * 8.6;
    if(n === cur){ R('#1a0f07', cx - 5.5, cy - 4.6, 11, 9.2); R('#d83a2a', cx - 4.5, cy - 3.8, 9, 7.6); smt(String(n), cx, cy + .3, 7, '#ffffff'); }
    else smt(String(n), cx, cy, 7, c > 4 ? '#3a5a8a' : (n < cur ? 'rgba(60,40,20,.5)' : '#3a2410')); }
  ctx.restore();
}
var ROOMART = [artBath, artBedroom, artLiving, artKitchen];
var roomLayer = [];
function BASKET(x, y, w, h, c){ FS(x + w / 2, y + h + 4, w + 14, 10); OB(x, y, w, h, c, 5); for(var i = 1; i < 4; i++) R('rgba(0,0,0,.18)', x + 2, y + i * h / 4, w - 4, 1); for(var j = 1; j < 5; j++) R('rgba(0,0,0,.12)', x + j * w / 5, y + 2, 1, h - 4); R('rgba(255,230,180,.25)', x + 3, y + 3, w - 6, 2); }
function SCONCE(x, y, c){ R('#1a0f07', x - 5, y, 10, 4); R('#3a2414', x - 4, y + 4, 8, 14); ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(x - 9, y + 20); ctx.lineTo(x + 9, y + 20); ctx.lineTo(x + 5, y + 6); ctx.lineTo(x - 5, y + 6); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - 8, y + 19); ctx.lineTo(x + 8, y + 19); ctx.lineTo(x + 4, y + 7); ctx.lineTo(x - 4, y + 7); ctx.fill(); }
function BIGPLANT(x, y, s){ FS(x, y + 4, 34 * s, 8); ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.moveTo(x - 13 * s, y - 26 * s); ctx.lineTo(x + 13 * s, y - 26 * s); ctx.lineTo(x + 10 * s, y); ctx.lineTo(x - 10 * s, y); ctx.fill(); ctx.fillStyle = '#a8603a'; ctx.beginPath(); ctx.moveTo(x - 11.5 * s, y - 25 * s); ctx.lineTo(x + 11.5 * s, y - 25 * s); ctx.lineTo(x + 9 * s, y - 1); ctx.lineTo(x - 9 * s, y - 1); ctx.fill(); R('rgba(255,230,190,.25)', x - 10 * s, y - 24 * s, 3 * s, 20 * s); R('#6a3a22', x - 12 * s, y - 28 * s, 24 * s, 4 * s);
  var L = [[-20, -46, -.9], [-8, -70, -.35], [6, -78, .1], [18, -58, .6], [-14, -40, -1.2], [20, -40, 1.1], [0, -52, 0]]; for(var i = 0; i < L.length; i++){ ctx.save(); ctx.translate(x + L[i][0] * s * .3, y - 28 * s); ctx.rotate(L[i][2]); ctx.fillStyle = '#1a0f07'; ctx.beginPath(); ctx.ellipse(0, L[i][1] * s * .5, 9 * s, 20 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = i % 2 ? '#4f9250' : '#3c7c40'; ctx.beginPath(); ctx.ellipse(0, L[i][1] * s * .5, 7.5 * s, 18 * s, 0, 0, 7); ctx.fill(); R('rgba(255,255,255,.18)', -1, L[i][1] * s * .5 - 14 * s, 1.5, 24 * s); ctx.restore(); } }
var ROOMX = [
  function(){ SCONCE(101, 285, '#f0c878'); SCONCE(185, 285, '#f0c878'); },
  function(){  },
  function(){ if(DC('ny')[0]) nyDraw(); },
  function(){ }
];
function roomImg(r){
  if(roomLayer[r] && r === 3 && roomLayer[r].day !== game.day) roomLayer[r] = null; /* календарь меняется вместе с днём */
  if(!roomLayer[r]){
    var c = document.createElement('canvas'); c.width = RW * DPR; c.height = H * DPR; var x = c.getContext('2d'); x.setTransform(DPR, 0, 0, DPR, 0, 0);
    roomLayer[r] = {cv: c, x: x, day: game.day}; var _c = ctx; ctx = x;
    try{ WD = 100; FL = 438 + WD; ROOMART[r](); ROOMX[r](); var wg = lgr(0, 36, 0, 438, [0, 'rgba(5,8,12,.2)', .3, ['rgba(30,72,78,.1)', 'rgba(20,34,48,.12)', 'rgba(82,43,27,.1)', 'rgba(88,67,38,.08)'][r], 1, 'rgba(5,4,3,.22)']); ctx.fillStyle = 'rgba(0,0,0,0)'; ctx.fillRect(0, 36, RW, 402); }
    finally{ ctx = _c; }
  }
  return roomLayer[r].cv;
}
var HOME_LAMPS = [{x: 200, y: 92, r: 120}, {x: RW + 112, y: 92, r: 110}, {x: 2 * RW + 180, y: 92, r: 130}, {x: 3 * RW + 258, y: 92, r: 120}, {x: RW + 325, y: 446, r: 70}, {x: 2 * RW + 172, y: 335, r: 80}];

(function(){ var M = {sink: 'sink', tub: 'tub', bed: 'bed', window: 'window', sofa: 'sofa', clock: 'clock', coffee: 'coffee', tv: 'tv', fridge: 'fridge', stove: 'stove', prep: 'prep', chair: 'chair', ktable: 'ktable'};
  HOME_OBJS.forEach(function(o){ var k = M[o.id]; if(!k) return; var g = GRP[k], base = Math.floor(o.cx / RW) * RW;
    var fx = function(x){ return base + g[0] + g[3] + (x - base - g[0]) * g[2] * (g[4] || 1); }, fy = function(y){ return g[1] + (g[6] || 0) + (y - g[1]) * g[2] * (g[5] || 1); };
    var x0 = fx(o.hl[0]), x1 = fx(o.hl[0] + o.hl[2]), y0 = fy(o.hl[1]), y1 = fy(o.hl[1] + o.hl[3]); o.cx = fx(o.cx); o.r *= g[2] * (g[4] || 1); o.hl = [x0, y0, x1 - x0, y1 - y0]; });
  var DR = HOME_OBJS.filter(function(o){ return o.id === 'door'; })[0]; var CH = HOME_OBJS.filter(function(o){ return o.id === 'chair'; })[0]; if(CH) CHAIR_CX = CH.cx;
  var WR = HOME_OBJS.filter(function(o){ return o.id === 'wardrobe'; })[0]; if(WR){ WR.cx = RW + 64; WR.r = 56; WR.hl = [RW + 10, 296, 108, 256]; }
  var AL = HOME_OBJS.filter(function(o){ return o.id === 'alarm'; })[0]; if(AL){ AL.cx = RW + 305; AL.r = 46; AL.hl = [RW + 260, 446, 90, 104]; }
  var MR = HOME_OBJS.filter(function(o){ return o.id === 'mirror'; })[0]; if(MR){ MR.cx = 143; MR.r = 40; MR.hl = [108, 270, 70, 104]; }
  if(DR){ DR.cx = 2 * RW + 76; DR.r = 60; DR.hl = [2 * RW + 24, 278, 104, FL - 278 + 6]; } })();


