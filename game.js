/* うさファーム：画面と操作 */
{
const $ = i => document.getElementById(i), R = Math.random, KEY = 'usa-farm-1';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, night = matchMedia('(prefers-color-scheme:dark)');
let S, L, bg, rt = new Map(), fx = [], rain = 0, rainNext = 90, bow = 0, T = 0, cur = -1, sheet = null, plantC = new Map(), view = 'farm', cat = 'veg', bgs = {}, folk = [], scene = null, evq = [], evT = 0, sayS = '', bag = {};
const home = b => !S.trip?.who.some(w => w.id === b.id);
calmT = calm;

/* ---- 絵をボタン用の画像にする ---- */
const pics = {};
const pic = (k, f) => pics[k] ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 200; const x = c.getContext('2d'); x.scale(2, 2); f(x); return c.toDataURL(); })();
const ico = id => pic('i-' + id, c => ICON[id](c));
const bunPic = id => pic('b-' + id, c => { c.translate(48, 92); c.scale(1.85, 1.85); bunArt(c, by(BUNS, id)); });
const decoPic = id => pic('d-' + id, c => { const s = { pond: 1.15, mill: 1.1, sakura: 1.15, lamp: 1.35, bench: 1.8, flower: 1.6 }[id]; c.translate(50, id === 'pond' ? 52 : id === 'flower' || id === 'bench' ? 74 : 94); c.scale(s, s); DECO[id](c); });
const breedPic = id => pic('k-' + id, c => faceArt(c, id));
const FAKE = { biz: { stall: { slots: [{ id: 'carrot', n: 20 }, { id: 'berry', n: 20 }, { id: 'cabbage', n: 20 }] }, cook: { pots: [] }, part: { shops: { p1: 1, p2: 1, p3: 1 } }, net: { ships: [] } } };
const shopPic = id => pic('s-' + id, c => { c.translate(50, 94); c.scale(.58, .58); SHOP[id](c, 1, FAKE); });
const img = (src, alt = '') => `<img src="${src}" alt="${alt}">`;
const fmt = n => n.toLocaleString('ja-JP');
const short = n => n >= 1e7 ? fmt(Math.floor(n / 1e4)) + '万' : fmt(n);
const dur = s => s < 60 ? Math.ceil(s) + '秒' : s < 3600 ? Math.ceil(s / 60) + '分' : Math.floor(s / 3600) + '時間' + Math.ceil(s % 3600 / 60) + '分';

/* ---- 音 ---- */
let ac;
const wake = () => { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume().catch(() => { }); return ac; };
// 音楽は最初に画面へ触れたときに始まり、画面を隠すと止まる
const music = () => { try { if (S.snd && S.mus && !document.hidden) { BGM.start(wake()); BGM.rain(rain > 0); } else BGM.stop(); } catch { } };
const snd = (...n) => { if (!S.snd) return; try { wake(); n.forEach(([f, at = 0, d = .12, ty = 'triangle', v = .12, f2]) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = ty; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); }); } catch { } };
const SFX = { plant: () => snd([300, 0, .1, 'sine', .2, 180]), water: () => snd([900, 0, .09, 'sine', .1, 1400], [1100, .07, .1, 'sine', .08, 700]), harvest: () => snd([520], [780, .07]), coin: () => snd([988, 0, .08, 'square', .04], [1319, .07, .2, 'square', .04]), love: () => snd([660, 0, .12, 'sine'], [880, .1, .2, 'sine']), up: () => [523, 659, 784, 1047].forEach((f, i) => snd([f, i * .1, .22])), hit: () => snd([420, 0, .07, 'square', .05, 180], [160, .02, .09, 'triangle', .16, 90]), hurt: () => snd([240, 0, .16, 'sawtooth', .05, 110]), no: () => snd([200, 0, .12, 'triangle', .1, 150]) };

/* ---- 保存 ---- */
const save = () => { S.t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };

/* ---- 配置：畑はいつも4列。ほかの場所は、縦長の画面では2列に並べる ---- */
const farmRows = () => Math.min(PLOTS / 4, Math.max(3, Math.ceil((S.plots.length + 1) / 4)));
function layout() {
  const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1), side = h <= 480 && w >= 600 ? 300 : 0, vw = w - side, top = side ? 104 : 100; document.body.classList.toggle('side', !!side); const bot = side ? 8 : document.querySelector('footer').offsetHeight + 46, ah = Math.max(side ? 150 : 200, h - top - bot);
  const farm = view === 'farm', wide = farm || !!side || w > h, W = wide ? 600 : 400, cols = 4, rows = farmRows(), pw = 134, gx = 8, gy = 8;
  // 縦に余裕があるときは、畑の1面を縦に広げて押しやすくする
  const ph = farm ? Math.round(Math.max(rows > 3 ? 46 : 54, Math.min(96, (ah / Math.min(vw / 600, ah / 402) - 216) / rows - 8))) : L?.ph || 54, H = farm ? 216 + rows * (ph + 8) : wide ? 402 : 486;
  const s = Math.min(vw / W, ah / H), fy = 212, fx0 = (600 - cols * pw - (cols - 1) * gx) / 2;
  L = { w, h, d, s, W, H, ph, rows, wide, cols, ox: (vw - W * s) / 2, oy: top + (ah - H * s) / 2, fy, field: [fx0 - 10, fy - 10, cols * (pw + gx) - gx + 20, rows * (ph + gy) - gy + 24] };
  L.plots = Array.from({ length: rows * cols }, (_, i) => ({ x: fx0 + i % cols * (pw + gx), y: fy + (i / cols | 0) * (ph + gy), w: pw, h: ph }));
  L.past = [40, 122, 520, 72];
  L.house = wide ? [76, 112] : [72, 126];
  L.town = Object.fromEntries(BIZ.map((b, i) => [b.id, wide ? [80 + i * 147, 262, .84] : [104 + i % 2 * 192, 208 + (i / 2 | 0) * 196, 1.04]]));
  L.roads = wide ? [300] : [248, 444];
  L.vil = Object.fromEntries(BUILDS.map((b, i) => [b.id, wide ? [104 + i % 3 * 196, 196 + (i / 3 | 0) * 172, .84] : [104 + i % 2 * 192, 184 + (i >> 1) * 136, .8]]));
  L.map = wide ? [[84, 284], [192, 138], [300, 284], [408, 138], [516, 284]] : [[96, 396], [296, 340], [104, 254], [296, 196], [120, 108]];
  L.team = wide ? [[196, 268], [92, 300], [236, 350], [128, 384]] : [[128, 344], [52, 392], [196, 416], [112, 466]]; L.foe = wide ? [446, 288] : [288, 318];
  L.deco = { flower: [152, 118], bench: [205, 112], lamp: [262, 116], sakura: [330, 110], mill: [432, 110], pond: [540, 136] };
  const cv = $('cv'); cv.width = w * d; cv.height = h * d; plantC.clear(); bgs = {}; folk = []; for (const k in mach) delete mach[k]; setBg();
  for (const b of rt.values()) { b.task = b.free = null; [b.tx, b.ty] = [b.x, b.y]; }
}
const spot = () => { const [x, y, w, h] = L.past; return [x + R() * (w - (S.deco.includes('pond') ? 95 : 0)), y + 6 + R() * (h - 10)]; };
const world = c => c.setTransform(L.d * L.s, 0, 0, L.d * L.s, L.ox * L.d, L.oy * L.d);

/* ---- 動かない背景 ---- */
const bgKey = () => view === 'adv' ? scene ? 'a' + scene.a : 'map' : view, setBg = () => { const k = bgKey(); bg = bgs[k] ||= paint(k); };
function paint(key) {
  const town = key === 'town';
  const bg = document.createElement('canvas'); bg.width = L.w * L.d; bg.height = L.h * L.d; const c = bg.getContext('2d'); world(c);
  const x0 = -L.ox / L.s, x1 = x0 + L.w / L.s, y0 = -L.oy / L.s, y1 = y0 + L.h / L.s, hz = L.house[1] - 30, m = L.W / 2;
  let q = 7; const r = () => (q = q * 16807 % 2147483647) / 2147483647;
  if (key[0] === 'a') { landArt(c, +key[1], x0, x1, y0, y1, L.wide ? 160 : 214, r); return bg; }
  if (key === 'map') {
    c.fillStyle = lg(c, 0, y0, 0, y1, '#b7d8f2', '#bfe9f0'); c.fillRect(x0, y0, x1 - x0, y1 - y0); stroke(c, '#ffffff80', 2.4, c => { for (let i = 0; i < (x1 - x0) * (y1 - y0) / 5200; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y - 5, x + 12, y); c.quadraticCurveTo(x + 18, y - 5, x + 24, y); } });
    for (const [d, k] of [[34, '#fff3cf'], [24, null]]) for (const pass of [0, 1]) { c.lineCap = c.lineJoin = 'round'; if (!k && !pass) continue; if (k && pass) continue; c.strokeStyle = k || (L.wide ? lg(c, 0, 0, L.W, 0, '#b5e39a', '#8fcf94', '#cfd3c0', '#eef5fd', '#c79fb8') : lg(c, 0, 470, 0, 50, '#b5e39a', '#8fcf94', '#cfd3c0', '#eef5fd', '#c79fb8')); c.lineWidth = 124 + d * 2; c.beginPath(); L.map.forEach(([x, y]) => c.lineTo(x, y + 22)); c.stroke(); }
    c.setLineDash([2, 13]); stroke(c, '#c0704a', 6, c => { L.map.forEach(([x, y], i) => { if (!i) return c.moveTo(x, y); const [X, Y] = L.map[i - 1]; c.quadraticCurveTo((x + X) / 2 + 18, (y + Y) / 2 - 18, x, y); }); }); c.setLineDash([]); return bg;
  }
  c.fillStyle = lg(c, 0, y0, 0, hz, '#9fdcf0', '#d9f2ee', '#fff1dc'); c.fillRect(x0, y0, x1 - x0, hz - y0 + 40);
  const sx = L.W * .8, sy = y0 + (hz - y0) * .5, g = c.createRadialGradient(sx, sy, 8, sx, sy, 80); g.addColorStop(0, '#fff6cf'); g.addColorStop(1, '#fff6cf00'); c.fillStyle = g; ell(c, sx, sy, 80, 80); c.fillStyle = '#fff3bd'; ell(c, sx, sy, 20, 20);
  const hill = (y, a, f, k) => { c.fillStyle = k; c.beginPath(); c.moveTo(x0, y1); for (let x = x0; x <= x1 + 8; x += 8) c.lineTo(x, y - Math.sin((x - m) / f) * a - Math.sin((x - m) / f * 2.3 + 1) * a * .4); c.lineTo(x1 + 8, y1); c.fill(); };
  hill(hz - 26, 12, 90, '#c9dff0'); hill(hz - 12, 10, 60, '#bfe6cf'); hill(hz - 2, 6, 74, '#aedfae');
  for (let x = x0 - 10; x < x1 + 20; x += 34 + r() * 26) tree(c, x, hz + 6 + r() * 5, .42 + r() * .25, '#86ccA0', '#a8dfb0');
  c.fillStyle = lg(c, 0, hz, 0, y1, '#bfe99f', '#9dd588'); c.beginPath(); c.moveTo(x0, hz + 10); c.quadraticCurveTo(m, hz - 4, x1, hz + 10); c.lineTo(x1, y1); c.lineTo(x0, y1); c.fill();
  if (town) {
    // 石だたみの通り
    for (const y of L.roads) {
      c.fillStyle = '#d6c4a4'; c.fillRect(x0, y - 26, x1 - x0, 56); c.fillStyle = '#f0dfc0'; c.fillRect(x0, y - 26, x1 - x0, 51); c.fillStyle = '#e4d0ac'; for (let x = x0; x < x1; x += 17) for (let k = 0; k < 3; k++) { c.beginPath(); c.roundRect(x + (k % 2) * 8, y - 21 + k * 15, 12 + r() * 2, 9, 4); c.fill(); }
      const gap = L.wide ? 147 : 192; for (let x = (L.wide ? 6.5 : 8) - Math.ceil(-x0 / gap) * gap; x < x1; x += gap) { stroke(c, '#8f7bc8', 3.4, c => { c.moveTo(x, y - 24); c.lineTo(x, y - 78); }); c.fillStyle = '#fff2b055'; ell(c, x, y - 84, 17, 17); c.fillStyle = '#fff2b0'; ell(c, x, y - 84, 8, 9); rr(c, '#8f7bc8', x - 8, y - 96, 16, 5, 2); }
      for (let x = x0; x < x1; x += 46 + r() * 40) { const Y = y + 38 + r() * 8; if (Y < y1) { c.fillStyle = '#7cc98a'; ell(c, x, Y, 13, 8); c.fillStyle = ['#ffb3cc', '#fff', '#ffe07a'][r() * 3 | 0]; for (const k of [-7, 0, 7]) ell(c, x + k, Y - 3 - (k ? 0 : 3), 2.6, 2.6); } }
    }
    for (const k of [-1, 1]) for (let y = hz + 50; y < y1 + 30; y += 62) { if (L.roads.some(q => y > q - 40 && y < q + 74)) continue; for (let x = (k < 0 ? 0 : L.W) + k * 46; k < 0 ? x > x0 - 30 : x < x1 + 30; x += k * 70) tree(c, x + r() * 12, y, .85 + r() * .3); }
    return bg;
  }
  if (key === 'vil') {
    // 村の土の道
    const Y = [...new Set(BUILDS.map(b => L.vil[b.id][1]))]; c.fillStyle = '#ecd9ae'; c.beginPath(); c.roundRect(L.W / 2 - 17, Y[0], 34, y1 - Y[0] + 40, 12); c.fill(); if (L.wide) for (const x of [L.W / 3 - 14, L.W * 2 / 3 - 14]) { c.beginPath(); c.roundRect(x, Y[0], 28, Y[1] - Y[0] + 20, 12); c.fill(); }
    for (const y of Y) { c.fillStyle = '#d9c391'; c.beginPath(); c.roundRect(x0 - 20, y + 2, x1 - x0 + 40, 32, 14); c.fill(); c.fillStyle = '#f0dfb6'; c.beginPath(); c.roundRect(x0 - 20, y, x1 - x0 + 40, 30, 14); c.fill(); }
    for (let i = 0; i < (x1 - x0) * (y1 - hz) / 1500; i++) { const x = x0 + r() * (x1 - x0), y = hz + 26 + r() * (y1 - hz - 20); if (Y.some(q => y > q - 6 && y < q + 38)) continue; c.fillStyle = ['#fff', '#ffd0de', '#fff0a0', '#d9c9ff'][r() * 4 | 0]; for (let p = 0; p < 5; p++) ell(c, x + Math.cos(p / 5 * TAU) * 2.4, y + Math.sin(p / 5 * TAU) * 2, 1.8, 1.6); c.fillStyle = '#f2b04a'; ell(c, x, y, 1.3, 1.1); }
    for (const k of [-1, 1]) for (let y = hz + 46; y < y1 + 30; y += 60) { if (Y.some(q => y > q - 8 && y < q + 74)) continue; for (let x = (k < 0 ? 0 : L.W) + k * 40; k < 0 ? x > x0 - 30 : x < x1 + 30; x += k * 72) tree(c, x + r() * 12, y, .85 + r() * .3); }
    return bg;
  }
  // 家から畑への小道
  const [hx, hy] = L.house, [fx1, fy1, fw, fh] = L.field; c.fillStyle = '#f0dcb4'; poly(c, c => { c.moveTo(hx - 10, hy); c.bezierCurveTo(hx - 14, hy + 40, hx + 20, hy + 50, hx + 8, fy1 + 4); c.lineTo(hx + 44, fy1 + 4); c.bezierCurveTo(hx + 54, hy + 50, hx + 16, hy + 40, hx + 11, hy); });
  // 草と花
  for (let i = 0; i < (x1 - x0) * (y1 - hz) / 900; i++) { const x = x0 + r() * (x1 - x0), y = hz + 20 + r() * (y1 - hz - 20); if (r() < .72) stroke(c, '#7fc47a', 1.5, c => { c.moveTo(x - 3, y - 4); c.lineTo(x, y); c.lineTo(x, y - 6); c.moveTo(x, y); c.lineTo(x + 3, y - 4); }); else { c.fillStyle = ['#fff', '#ffd0de', '#fff0a0'][r() * 3 | 0]; for (let p = 0; p < 5; p++) ell(c, x + Math.cos(p / 5 * TAU) * 2.2, y + Math.sin(p / 5 * TAU) * 1.8, 1.7, 1.5); c.fillStyle = '#f2b04a'; ell(c, x, y, 1.3, 1.1); } }
  // 両わきの木
  for (let y = hz + 60; y < y1 + 40; y += 58) for (const k of [-1, 1]) { const e = k < 0 ? 0 : L.W; for (let x = e + k * 44; k < 0 ? x > x0 - 30 : x < x1 + 30; x += k * 74) if (r() < .62) tree(c, x + r() * 16, y + r() * 20, .8 + r() * .3); }
  // 柵
  const fence = (a, b, y) => { for (const k of [-15, -8]) stroke(c, '#fffaf2', 3.2, c => { c.moveTo(a, y + k); c.lineTo(b, y + k); }); for (let x = a; x <= b + 1; x += 22) { c.fillStyle = '#e4d6c8'; c.beginPath(); c.roundRect(x - 2, y - 20, 6, 21, 3); c.fill(); c.fillStyle = '#fffaf2'; c.beginPath(); c.roundRect(x - 3, y - 20, 5.4, 21, 3); c.fill(); } };
  fence(hx + 56, x1 + 20, hy - 14);
  c.save(); c.translate(hx, hy); if (L.wide) c.scale(.95, .95); house(c); c.restore();
  // 畑の土台
  c.fillStyle = '#6fae6640'; c.beginPath(); c.roundRect(fx1 - 3, fy1 + 5, fw + 6, fh + 3, 20); c.fill(); c.fillStyle = '#efd9ae'; c.beginPath(); c.roundRect(fx1, fy1, fw, fh, 18); c.fill();
  return bg;
}
function plotArt(c, i) {
  const p = L.plots[i], o = S.plots[i], { x, y, w, h } = p;
  const box = (k, dy, H) => { c.fillStyle = k; c.beginPath(); c.roundRect(x, y + dy, w, H, 13); c.fill(); };
  if (!o) {
    box('#8cc678', 4, h); box('#b2e098', 0, h); stroke(c, '#7fc47a', 1.8, c => { for (const [a, b] of [[.15, .4], [.32, .8], [.72, .85], [.86, .42]]) { const X = x + w * a, Y = y + h * b; c.moveTo(X - 4, Y - 6); c.lineTo(X, Y); c.lineTo(X, Y - 9); c.moveTo(X, Y); c.lineTo(X + 4, Y - 6); } });
    if (i === S.plots.length) { const m = x + w / 2, cost = PLOT_COST[i]; c.save(); c.translate(0, (h - 54) / 2); c.fillStyle = '#a87045'; c.fillRect(m - 3, y + 30, 6, 20); c.fillStyle = '#c98f5f'; c.beginPath(); c.roundRect(m - 39, y + 8, 78, 28, 8); c.fill(); c.fillStyle = S.coin >= cost ? '#fff0b8' : '#ffe9d4'; c.beginPath(); c.roundRect(m - 36, y + 11, 72, 22, 6); c.fill(); c.save(); c.translate(m - 32, y + 14); c.scale(.16, .16); ICON.coin(c); c.restore(); c.fillStyle = '#5d4256'; c.font = '400 14px "Mochiy Pop One",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(cost >= 1e4 ? cost / 1e4 + '万' : fmt(cost), m + 8, y + 22.5); c.restore(); }
    return;
  }
  const wet = o.wet > 0 || rain > 0; box(wet ? '#7d5140' : '#a26f4d', 4, h); box(wet ? '#a06c53' : '#c99468', 0, h);
  for (let k = 0; k < 3; k++) { c.fillStyle = wet ? '#8c5c47' : '#b8835a'; c.beginPath(); c.roundRect(x + 8, y + h * .185 + k * h * .26, w - 16, 6, 3); c.fill(); }
  if (i < COVER[Core.al(S, 'water')]) { c.save(); c.translate(x + 1, y + h - 25); c.scale(.25, .25); if (S.autoOff.water) c.globalAlpha = .5; ICON.sprinkler(c); c.restore(); }
  if (i === cur) { c.strokeStyle = '#8f7bc8'; c.lineWidth = 3; c.beginPath(); c.roundRect(x - 1, y - 1, w + 2, h + 4, 14); c.stroke(); }
}
function sprite(id, st) {
  const k = id + st; if (!plantC.has(k)) { const u = L.d * L.s * 1.15, c = document.createElement('canvas'); c.width = 60 * u; c.height = 66 * u; const x = c.getContext('2d'); x.scale(u, u); x.translate(30, 54); x.fillStyle = '#5a352533'; ell(x, 0, 1, 11, 3.5); plantArt(x, id, st); plantC.set(k, c); } return plantC.get(k);
}
function cropArt(c, i) {
  const o = S.plots[i], p = L.plots[i]; if (!o?.c) return; const st = o.p >= 1 ? 3 : Math.min(2, o.p * 3 | 0), k = sprite(o.c, st);
  for (let n = 0; n < YIELD; n++) { const x = p.x + p.w * (n + .5) / YIELD, y = p.y + p.h - 12, z = 1.15 * Math.min(1.15, p.h / 54); c.save(); c.translate(x, y); if (!calm) c.rotate(Math.sin(T * 1.7 + n + i) * .035); if (st === 3 && !calm) { const b = Math.max(0, Math.sin(T * 3.2 + i * .9 + n * .5)) * .06; c.scale(1 - b * .5, 1 + b); } c.drawImage(k, -30 * z, -54 * z, 60 * z, 66 * z); c.restore(); }
}
function signArt(c, i) {
  const o = S.plots[i], p = L.plots[i], m = p.x + p.w / 2; if (!o?.c || o.p >= 1) return;
  c.fillStyle = '#5a3525a0'; c.beginPath(); c.roundRect(m - 26, p.y + p.h - 7, 52, 6, 3); c.fill(); c.fillStyle = o.wet > 0 ? '#7fd0f5' : '#ffe07a'; c.beginPath(); c.roundRect(m - 25, p.y + p.h - 6, Math.max(4, 50 * o.p), 4, 2); c.fill();
  if (!(o.wet > 0) && !rain) { const y = p.y + 4 + (calm ? 0 : Math.sin(T * 4 + i) * 1.5), x = p.x + p.w - 14; c.fillStyle = '#fff'; ell(c, x, y, 10, 10); c.save(); c.translate(x - 7, y - 7.5); c.scale(.14, .14); ICON.drop(c); c.restore(); }
}

/* ---- 自動化の機械 ---- */
const mach = {}; let cartT = 0;
const park = k => k === 'cart' ? [142, 138] : [L.field[0] + L.field[2] - (k === 'reap' ? 26 : 72), L.fy - 14];
const mPos = k => mach[k] ||= (([x, y]) => ({ x, y, tx: x, ty: y, w: 0 }))(park(k));
function moveMach(dt) { for (const k of ['sow', 'reap']) { const a = mPos(k), d = Math.hypot(a.tx - a.x, a.ty - a.y); if (d > 1) { const v = Math.min(d, dt * (170 + d)); a.x += (a.tx - a.x) / d * v; a.y += (a.ty - a.y) / d * v; } else if ((a.w -= dt) < -1.5) [a.tx, a.ty] = park(k); } cartT = Math.max(0, cartT - dt); }
function machArt(c, z) {
  const put = (id, x, y, k) => z.push([y, () => { c.save(); c.translate(x, y); if (S.autoOff[id]) c.globalAlpha = .55; c.fillStyle = '#5a352526'; ell(c, 0, 0, 44 * k, 8 * k); c.translate(-50 * k, -90 * k); c.scale(k, k); ICON[by(AUTOS, id).ic](c); c.restore(); }]);
  for (const k of ['sow', 'reap']) if (Core.al(S, k)) { const a = mPos(k); put(k, a.x, a.y, .4); }
  if (Core.al(S, 'cart')) { const [x, y] = park('cart'), q = cartT > 0 ? Math.sin(Math.PI * cartT / 3.4) : 0; put('cart', x + (edge(1) - x) * q, y - (q && !calm ? Math.abs(Math.sin(T * 14)) : 0), .42); }
}

/* ---- うさぎの動き ---- */
const actor = b => { if (!rt.has(b.id)) { const [x, y] = spot(); rt.set(b.id, { x, y, tx: x, ty: y, wait: R() * 3, dir: 1, ph: R() * 9, hop: 0, eat: 0, task: null, work: 0 }); } return rt.get(b.id); };
const jobOK = (job, i) => { const w = Core.what(S, i); if (w !== job) return false; if (job !== 'plant') return true; if (Core.firstSeed(S)) return true; const c = crop(S.plots[i].last); return !!c && S.coin >= c.cost && (!c.rare || S.seeds[c.id] > 0); };
// 手があいたうさぎの過ごし方：dig＝さがしもの、play＝2匹で遊ぶ、nap＝昼寝。もらえる物は間隔をあける
let digT = 25, playT = 12;
function rest(b, a, d) {
  if (b.tum >= 1 && T > digT && Core.relieved(S, d.job) && Core.areaOpen(S, 0)) { digT = T + Core.findSec(Core.sk(S, 'find')); a.free = 'dig'; a.ft = 4.5; return true; }
  const o = T > playT && b.tum >= 1 && S.buns.find(x => x !== b && home(x) && x.tum >= 1 && actor(x).task === null && !actor(x).free && !(actor(x).eat > 0));
  if (o) { playT = T + 40; const p = actor(o), s = a.x < p.x ? 1 : -1; p.free = 'wait'; p.ft = 14; [p.tx, p.ty] = [p.x, p.y]; a.free = 'play'; a.ft = 4; a.mate = o; [a.tx, a.ty] = [p.x - s * 30, p.y]; return true; }
  if (R() < .22) { a.free = 'nap'; a.ft = 6 + R() * 5; return true; }
  return false;
}
function pastime(b, a, d, dt) {
  const was = a.ft; a.ft -= dt; const beat = n => Math.floor(was / n) !== Math.floor(a.ft / n), end = () => { a.free = null; a.wait = .6 + R(); a.hop = 0; };
  if (a.free === 'dig') { a.hop = calm ? 0 : Math.abs(Math.sin(a.ft * 11)) * 3; if (beat(.28)) for (let k = 0; k < 3; k++) add('d', a.x + a.dir * 13, a.y - 2, { vx: -a.dir * (20 + R() * 40), vy: -50 - R() * 40, g: 220, col: '#8c5c47', life: .5 }); if (a.ft <= 0) { const m = Core.forage(S, b); if (m) { add('i', a.x, a.y - 52, { id: m.id, vy: -34, g: 0, life: 1.6 }); text(a.x, a.y - 78, `${m.name} +1`, '#7a4a10'); } end(); } }
  else if (a.free === 'nap') { a.hop = 0; if (beat(1.7)) text(a.x + 16, a.y - 48, 'すやすや', '#7a63b8'); if (a.ft <= 0) end(); }
  else if (a.free === 'wait') { if (a.ft <= 0) end(); }
  else { const o = a.mate, p = actor(o); if (p.free !== 'wait') return end(); p.dir = a.x < p.x ? -1 : 1; a.dir = -p.dir; const q = Math.sin(a.ft * 7); a.hop = calm ? 0 : Math.max(0, q) * 15; p.hop = calm ? 0 : Math.max(0, -q) * 15; if (beat(.8)) add('h', (a.x + p.x) / 2 + (R() - .5) * 24, a.y - 46, { vy: -24, life: 1.2 }); if (a.ft <= 0) { const up = Core.romp(S, b, o); text((a.x + p.x) / 2, a.y - 66, 'なかよし +1', '#b0452f'); if (up) SFX.love(); p.free = null; p.wait = .6 + R(); p.hop = 0; end(); } }
}
function moveBun(b, dt) {
  const a = actor(b), d = by(BUNS, b.id); a.eat = Math.max(0, a.eat - dt);
  if (a.eat > 0) { a.hop = 0; return; }
  if (a.free === 'wait') { pastime(b, a, d, dt); return; }
  if (a.task !== null && !jobOK(d.job, a.task)) { a.task = null; a.wait = .3; a.work = 0; [a.tx, a.ty] = [a.x, a.y]; }
  const dx = a.tx - a.x, dy = a.ty - a.y, far = Math.hypot(dx, dy);
  if (far > 2) { const v = (a.task !== null ? 74 : 38) * (1 + Core.hearts(b) * .1) * dt; a.x += dx / far * Math.min(v, far); a.y += dy / far * Math.min(v, far); if (Math.abs(dx) > 3) a.dir = dx > 0 ? 1 : -1; a.ph += dt * 9; a.hop = calm ? 0 : Math.abs(Math.sin(a.ph)) * 8; return; }
  if (a.free) return pastime(b, a, d, dt);
  a.hop = Math.max(0, a.hop - dt * 60);
  if (a.task !== null) { a.work += dt; a.hop = calm ? 0 : Math.abs(Math.sin(a.work * 9)) * 3; if (a.work > .7) { const i = a.task; a.task = null; a.work = 0; a.wait = .35; if (act(i, d.job, d.job === 'plant' ? S.plots[i].last : null, true)) b.tum = Math.max(0, b.tum - 1); } return; }
  a.wait -= dt; if (a.wait > 0) return;
  if (b.tum >= 1) { const busy = new Set([...rt.values()].map(r => r.task)); let best = -1, bd = 1e9; for (let i = 0; i < S.plots.length; i++) if (!busy.has(i) && jobOK(d.job, i)) { const p = L.plots[i], q = Math.hypot(p.x + p.w / 2 - a.x, p.y - a.y); if (q < bd) { bd = q; best = i; } } if (best >= 0) { const p = L.plots[best]; a.task = best; a.tx = p.x + p.w / 2 + (R() - .5) * 40; a.ty = p.y + p.h + 3; return; } }
  const [px, py, pw, ph] = L.past; if (a.y <= py + ph + 8 && rest(b, a, d)) return;
  [a.tx, a.ty] = spot(); a.wait = 1.5 + R() * 4;
}

/* ---- 演出 ---- */
let mute = false;
const add = (k, x, y, o = {}) => { if (!mute && fx.length < 160) fx.push({ k, x, y, vx: 0, vy: 0, g: 0, t: 0, life: .8, ...o }); };
const text = (x, y, s, col = '#5d4256') => add('t', x, y, { s, col, vy: -26, life: 1.2 });
const mid = i => { const p = L.plots[i]; return [p.x + p.w / 2, p.y + p.h / 2]; };
function note(s, big) { const p = document.createElement('p'); p.textContent = s; if (big) p.className = 'big'; const n = $('note'); if (!big) n.querySelectorAll('p:not(.big)').forEach(e => e.remove()); n.append(p); n.classList.toggle('low', !!sheet); try { if (n.matches(':popover-open')) n.hidePopover(); n.showPopover(); } catch { } const bg = n.querySelectorAll('.big'); if (bg.length > 2) bg[0].remove(); setTimeout(() => p.remove(), big ? 4200 : 1900); }
function levelUp(n) {
  if (!n) return; SFX.up(); const from = S.lv - n, on = a => a.filter(x => x.lv > from && x.lv <= S.lv).map(x => x.name), c = on(CROPS), b = on(BUNS), d = on(DECOS), z = on(BIZ), m = on(AUTOS), a = on(AREAS), v = S.vil && on(BUILDS);
  note(`レベル${S.lv}になった！ 技ポイント +${n}` + (c.length ? ` ${c.join('・')}の種がまける` : '') + (b.length ? ` ${b.join('・')}を迎えられる` : '') + (d.concat(m).length ? ` ${d.concat(m).join('・')}が買える` : '') + (z.length ? ` 商店街で${z.join('・')}が始められる` : '') + (v.length ? ` 村に${v.join('・')}を建てられる` : '') + (a.length ? ` 探検先に${a.join('・')}が加わった` : ''), 1); seeds();
}

/* ---- 畑への操作 ---- */
function act(i, kind, seed, helper) {
  const [x, y] = mid(i); if (Core.what(S, i) !== kind) return false;
  if (kind === 'plant') { if (!(helper ? Core.sow(S, i, [...Core.seedFor(S, S.plots[i]), seed]) : Core.plant(S, i, seed || S.seed))) { if (!helper) { note(crop(seed || S.seed).rare ? 'この種はもうない。収穫か探検で手に入る' : 'コインが足りない。にんじんの種は無料'); SFX.no(); } return false; } if (!helper) SFX.plant(); for (let k = 0; k < 6; k++) add('d', x + (R() - .5) * 70, y, { vx: (R() - .5) * 40, vy: -40 - R() * 30, g: 200, col: '#8c5c47', life: .5 }); }
  if (kind === 'water') { Core.water(S, i); if (!helper) SFX.water(); for (let k = 0; k < 12; k++) add('d', x + (R() - .5) * 90, y - 34 - R() * 16, { vy: 90, g: 120, col: '#6cc3ee', life: .35 + R() * .15 }); }
  if (kind === 'harvest') { const h = Core.harvest(S, i); if (!helper) SFX.harvest(); for (let k = 0; k < 3; k++) add('i', x + (k - 1) * 34, y - 8, { id: h.id, vy: -120, g: 200, life: .75 }); text(x, y - 30, (h.gold ? 'きらきら +' : '+') + h.n, h.gold ? '#a8620a' : '#3f6b3f'); if (h.gold) { for (let k = 0; k < 10; k++) add('s', x + (R() - .5) * 90, y - R() * 40, { vy: -20, life: .9 }); if (!helper) SFX.coin(); } if (h.seed) text(x, y - 50, '種 +1', '#7a63b8'); levelUp(h.up); }
  if (cat === 'rare' && view === 'farm') seeds(); hud(); return true;
}
function askOpen() { go('open'); }

/* ---- 上下の表示 ---- */
const ready = () => S.orders.filter(o => Core.can(S, o)).length;
let held = false;
addEventListener('pointerdown', e => { held = !!e.target.closest?.('button'); }, true); addEventListener('pointercancel', () => { held = false; }, true); addEventListener('pointerup', () => setTimeout(() => { held = false; }, 80), true); addEventListener('click', () => { held = false; }, true);
const setT = (e, v) => { if (e.textContent !== v) e.textContent = v; }, setH = (e, v) => { if (!held && e._h !== v) { e._h = v; e.innerHTML = v; } };
const qgo = k => k === 'deliver' ? ['', 'order'] : k === 'feed' || k === 'buns' ? ['', 'bun'] : k === 'decos' ? ['', 'shop', 'deco'] : k === 'autos' ? ['', 'shop', 'plan'] : k === 'seen' ? ['', 'book'] : k === 'rare' ? ['farm', '', 'rare'] : k === 'up' ? ['town'] : k.startsWith('biz_') ? ['town', k.slice(4)] : k === 'stall' ? ['town', 'stall'] : k === 'cook' || k === 'served' || k.startsWith('c_') ? ['town', 'cook'] : k === 'part' || k === 'partners' ? ['town', 'part'] : k === 'net' || k === 'stars' ? ['town', 'net'] : k === 'build' ? ['vil'] : k === 'b_gear' ? ['vil', 'vb', 'gear'] : k === 'geared' || k === 'plus' ? ['vil', 'gear', k === 'plus' ? 'plus' : 'buy'] : k === 'trip' ? ['adv'] : k.startsWith('boss') ? S.trip ? ['adv'] : ['adv', 'area', k[4] - 1] : ['farm'];
const canGo = k => { const [v, p, a] = qgo(k); return !!p || v !== view || (a === 'rare' && cat !== 'rare'); };
function hud() {
  setT($('lvN'), 'Lv' + S.lv); $('lvB').style.width = Math.min(100, S.xp / xpFor(S.lv) * 100) + '%'; setT($('coinN'), short(S.coin));
  const q = Core.goal(S), e = $('quest'), pt = Core.points(S); setT($('n-lv'), SKILLS.some(k => Core.canSk(S, k.id)) ? '' + pt : ''); $('lv').setAttribute('aria-label', `レベル${S.lv}。技ポイント${pt}。押すと農場の技を開く`);
  if (q) { const n = Math.min(q.n, Core.qn(S, q)), ok = n >= q.n; e.className = ok ? 'ok' : ''; const mv = ok || canGo(q.k); e.setAttribute('aria-disabled', !mv); setH(e, ok ? `<span>達成！押してごほうびを受け取る</span><b>${q.loop ? '技ポイント +1' : img(ico('coin'), 'コイン') + fmt(q.r)}</b>` : `<b>${fmt(n)}/${q.n}</b><span>${q.t}</span>${mv ? '<u aria-hidden="true">›</u>' : ''}`); }
  const r = ready(), can = BUNS.some(b => b.lv <= S.lv && b.cost <= S.coin && !S.buns.some(x => x.id === b.id)), hungry = S.buns.filter(b => b.tum < 1).length, dc = DECOS.filter(d => d.lv <= S.lv && d.cost <= S.coin && !S.deco.includes(d.id)).length;
  setT($('n-order'), r ? '' + r : ''); setT($('n-bun'), can || hungry ? '!' : ''); setT($('n-shop'), dc || AUTOS.some(a => Core.canAuto(S, a.id)) ? '!' : '');
  setT($('n-town'), view !== 'town' && BIZ.some(b => Core.todo(S, b.id)) ? '!' : ''); setT($('n-vil'), view !== 'vil' && BUILDS.some(b => Core.canBuild(S, b.id)) ? '!' : ''); setT($('n-adv'), view !== 'adv' && S.trip ? '!' : '');
  if (view !== 'farm') return tray();
  const sh = Core.short(S); for (const b of $('seeds').children) b.classList.toggle('want', sh.includes(b.dataset.seed));
  for (const b of $('seeds').children) b.classList.toggle('no', !b.classList.contains('lk') && (crop(b.dataset.seed).rare ? !(S.seeds[b.dataset.seed] > 0) : crop(b.dataset.seed).cost > S.coin));
}
const coinS = n => img(ico('coin'), 'コイン') + fmt(n);
const bizState = b => { const o = S.biz[b.id]; if (!o) return (S.lv < b.lv ? `<b>Lv${b.lv}</b>` : '') + coinS(b.cost); if (b.id === 'stall') { const n = o.slots.reduce((a, x) => a + (x?.n || 0), 0); return n ? `残り${n}` : '売り切れ'; } if (b.id === 'cook') { const n = o.pots.filter(Boolean).length, m = o.menu.reduce((a, x) => a + (x?.n || 0), 0); return m ? `残り${m}皿` : n ? `調理中${n}` : '休み中'; } if (b.id === 'part') return `${Object.keys(o.shops).length}軒`; return `★${Core.stars(S)}`; };
const tb = (at, pc, n, sub, cl = '') => `<button ${at} class="${cl}">${img(pc)}<span>${n}</span><small>${sub}</small></button>`;
const areaSt = (a, i) => !Core.areaOpen(S, i) ? `<b>Lv${a.lv}</b>${coinS(a.cost)}` : coinS(a.cost);
// 探検中は、行動のボタンと移動だけを残す
function foot() { const f = document.querySelector('footer'), on = view === 'adv' && !!scene; if (f.classList.contains('trip') !== on) { f.classList.toggle('trip', on); if (L) layout(); } }
function tray() {
  foot(); const say = $('say'); say.hidden = !(view === 'adv' && scene); setT(say, sayS); $('seeds').classList.toggle('cmd', view === 'adv' && !!scene); const e = $('seeds');
  if (view === 'vil') return setH(e, BUILDS.map(b => { const k = Core.vl(S, b.id), lk = S.lv < Core.buildLv(S, b.id); return tb(`data-open="vb" data-v="${b.id}"`, vilPic(b.id), b.name, k ? `${k}/${BUILD_MAX}` : (lk ? `<b>Lv${b.lv}</b>` : '') + coinS(b.cost), k ? '' : lk ? 'lk' : S.coin < b.cost ? 'no' : ''); }).join(''));
  if (view === 'adv' && !scene) return setH(e, AREAS.map((a, i) => tb(`data-open="area" data-v="${i}"`, areaPic(i), a.name, areaSt(a, i), Core.areaOpen(S, i) ? '' : 'lk')).join('') + tb('data-open="team"', ico('guard'), '仲間と装備', `${S.gear.length}個`));
  if (view === 'adv') { const T = S.trip, d = evq.length || !T ? 'disabled' : '', n = T ? Object.values(T.food).reduce((a, b) => a + b, 0) : 0, B = (a, v, p, t, u, off) => tb(`data-a="${a}" data-v="${v}" ${off || d}`, ico(p), t, u); return setH(e, scene.foe || T?.foe ? B('cmd', 'fight', 'sword', 'たたかう', '全員で攻撃') + B('cmd', 'guard', 'guard', 'まもる', '被害を半減') + B('packs', '', 'food', '食べる', `残り${n}`, n ? '' : 'disabled') + B('cmd', 'run', 'run', 'にげる', (scene.foe || T.foe).boss ? 'できない' : '運しだい', (scene.foe || T.foe).boss ? 'disabled' : '') : (T?.routes || []).map(k => k === 'boss' ? B('move', k, 'boss', 'ぬしに挑む', '道のいちばん奥') : B('move', k, k, ROUTES[k][0], ROUTES[k][1])).join('') + B('packs', '', 'pack', '荷物', `食料 ${n}`) + B('back', '', 'store', '帰る', sure === 'back' ? 'もう一度押す' : '全部持ち帰る')); }
  setH(e, BIZ.map(b => `<button data-open="${b.id}" class="${S.biz[b.id] ? '' : S.lv < b.lv ? 'lk' : S.coin < b.cost ? 'no' : ''}">${img(shopPic(b.id))}<span>${b.short}</span><small>${bizState(b)}</small></button>`).join(''));
}
const navB = () => {
  const B = (at, k, n, p, on) => `<button ${at}="${k}" ${on ? 'aria-current="page"' : ''}>${img(p)}<span>${n}</span><i id="n-${k}"></i></button>`;
  $('nav').innerHTML = '<div>' + [['order', 'おとどけ', ico('truck')], ['store', '倉庫', ico('store')], ['bun', 'うさぎ', bunPic('shiro')], ['shop', '買い物', ico('shop')]].map(a => B('data-open', ...a)).join('') + '</div><div>' + [['farm', '農場', ico('farm')], ['town', '商店街', ico('town')], ['vil', '村', ico('vil')], ['adv', '探検', ico('map')]].map(a => B('data-view', ...a, a[0] === view)).join('') + '</div>';
};
const CATS = [['hay', '牧草'], ['veg', '野菜'], ['fruit', '果物'], ['rare', '珍しい種']];
function seeds(top) {
  if (held) return void setTimeout(seeds, 120); foot();
  const town = view !== 'farm', e = $('seeds'), at = top ? 0 : e.scrollLeft; e._h = null; $('cats').hidden = town; e.setAttribute('role', town ? 'group' : 'radiogroup'); e.setAttribute('aria-label', { town: 'お店を選ぶ', vil: '施設を選ぶ', adv: '探検の行動を選ぶ', farm: 'まく種を選ぶ' }[view]); $('say').hidden = true; e.classList.remove('cmd'); if (town) return tray();
  $('cats').innerHTML = CATS.filter(([k]) => k !== 'rare' || Object.keys(S.know).length).map(([k, n]) => `<button data-cat="${k}" aria-pressed="${k === cat}">${n}</button>`).join('');
  e.innerHTML = (cat === 'rare' ? RARE.filter(c => S.know[c.id]) : CROPS.filter(c => c.g === cat)).map(c => { const lk = c.lv > S.lv; return `<button class="${lk ? 'lk' : ''}" data-seed="${c.id}" role="radio" aria-checked="${S.seed === c.id}">${img(ico(c.id))}<span>${c.name}</span><small>${lk ? `Lv${c.lv} ` : ''}${c.rare ? `種 ${S.seeds[c.id] || 0}` : c.cost ? coinS(c.cost) : '無料'}</small></button>`; }).join(''); e.scrollLeft = at;
}

const used = {}, see = () => { const e = $('seeds'), b = e.querySelector('[aria-checked=true]'); if (b) e.scrollLeft = b.offsetLeft - (e.clientWidth - b.offsetWidth) / 2; };
$('seeds').addEventListener('wheel', e => { const t = $('seeds'); if (!e.deltaX && t.scrollWidth > t.clientWidth) { t.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });

/* ---- 開く画面 ---- */
let sure = null, sureT = 0; const ask = k => { if (sure === k) { sure = null; return true; } sure = k; sureT = T + 4; SFX.no(); return false; };
const price = n => img(ico('coin'), 'コイン') + fmt(n);
// 次にお金をかけられるもの。買える条件に近い順
function invest() {
  const a = [], P = S.plots.length; if (P < PLOTS) a.push({ ic: ico('farm'), n: `畑を${P + 1}面に広げる`, d: '一度に育てられる作物が増える', c: PLOT_COST[P], lv: 1, a: 'openP', v: '' });
  for (const d of AUTOS) { const c = Core.autoCost(S, d.id), n = Core.al(S, d.id); if (c) a.push({ ic: ico(d.ic), n: d.name + (n ? 'を強化する' : 'を買う'), d: d.e(n + 1), c, lv: Core.autoLv(S, d.id), a: 'buyAuto', v: d.id }); }
  for (const b of BIZ) { const o = S.biz[b.id]; if (!o) a.push({ ic: shopPic(b.id), n: b.name + 'を開く', d: b.d, c: b.cost, lv: b.lv, a: 'openBiz', v: b.id }); else if (Core.upCost(S, b.id)) a.push({ ic: shopPic(b.id), n: `${b.short}を大きさ${o.rank + 1}に拡張`, d: NEWJOB[b.id][o.rank + 1] || UPS[b.id](o.rank), c: Core.upCost(S, b.id), lv: Core.upLv(S, b.id), a: 'upgrade', v: b.id }); }
  if (S.biz.part) for (const p of PARTNERS) if (!S.biz.part.shops[p.id]) a.push({ ic: shopPic('part'), n: `${p.name}と契約する`, d: '野菜をまとめて納める先が増える', c: p.cost, lv: p.lv, a: 'sign', v: p.id });
  for (const b of BUILDS) { const c = Core.buildCost(S, b.id), k = Core.vl(S, b.id); if (c) a.push({ ic: vilPic(b.id), n: b.name + (k ? 'を広げる' : 'を建てる'), d: b.e(k + 1), c, lv: Core.buildLv(S, b.id), a: 'build', v: b.id }); }
  return a.sort((x, y) => (x.lv > S.lv) - (y.lv > S.lv) || (x.lv > S.lv ? x.lv - y.lv : 0) || x.c - y.c);
}
const NEWJOB = { stall: { 2: 'うさぎが、商品を自分で並べるようになる' }, cook: { 2: 'うさぎが、料理を自分で出すようになる', 3: 'うさぎが、料理を自分で作るようになる' }, part: { 2: 'うさぎが、提携先へ自分で納品するようになる' }, net: { 2: 'うさぎが、箱を自分で発送するようになる' } };
function plan() {
  const J = Core.jobs(S), p = Math.floor(J.reduce((a, j) => a + j.r, 0) / J.length * 100), I = invest(), shops = Object.values(S.biz);
  return `<div class="hero plan"><h3>自動化 ${p}%</h3><div class="gauge" role="img" aria-label="自動化 ${p}パーセント"><i style="width:${p}%"></i></div><p>畑 ${S.plots.length}/${PLOTS}面・お店 ${shops.length}/${BIZ.length}軒・拡張 ${shops.reduce((a, b) => a + b.rank, 0)}/${BIZ.length * RANK_MAX}</p></div><h4>次の投資</h4>`
    + (I.length ? I.slice(0, 5).map(o => { const lk = o.lv > S.lv; return `<section class="card">${img(o.ic)}<div><h3>${o.n}</h3><p>${o.d}</p>${lk ? `<p class="pay">レベル${o.lv} と ${price(o.c)}</p>` : S.coin < o.c ? `<p>あと${fmt(o.c - S.coin)}コイン足りない。</p>` : ''}</div>${lk ? '' : `<div class="act one"><button class="go" data-a="${o.a}" data-v="${o.v}" ${S.coin < o.c ? 'disabled' : ''}>${price(o.c)}で進める</button></div>`}</section>`; }).join('') : '<p>すべての投資を終えた。りっぱな大農場になった。</p>')
    + `<h4>仕事のようす</h4><div class="jobs">${J.map(j => `<div class="${j.r >= 1 ? 'on' : j.r ? 'half' : ''}">${img(ico(j.ic))}<p><b>${j.name}</b>${j.t}</p><strong>${j.r >= 1 ? '自動' : j.r ? '一部自動' : '手動'}</strong></div>`).join('')}</div>`;
}
// 注文で足りない物が、いまどうなっているか
function how(i) {
  if (i === 'wool') return 'うさぎの毛からとる';
  if (by(DISHES, i)) { if (S.biz.cook?.pots.some(p => p?.id === i)) return '調理中'; return !S.biz.cook ? '料理屋さんで作る' : S.biz.cook.rank > 2 && !S.biz.cook.makeOff || Core.aRun(S, 'cart') > 1 ? '材料がそろうと、うさぎが作る' : '料理屋さんで作る'; }
  const a = S.plots.filter(o => o.c === i); if (a.some(o => o.p >= 1)) return '収穫できる'; if (a.length) { const t = Math.min(...a.map(o => Core.left(S, o))); return `育てている（${t < 60 ? '1分以内' : `あと約${Math.ceil(t / 60)}分`}）`; }
  if (S.coin < crop(i).cost) return `種の代金が足りない（${crop(i).cost}コイン）`;
  return S.first && (Core.aRun(S, 'sow') || S.buns.some(b => by(BUNS, b.id).job === 'plant')) ? '畑があくと、先にまく' : 'まだまいていない';
}
const sw = (v, f, on, t, sub) => `<button data-a="hand" data-v="${v}" data-f="${f}" role="switch" aria-checked="${on}" class="sw"><span>${t}<small>${sub}</small></span><i></i></button>`, soon = t => `<p><strong>${t}</strong></p>`;
const machs = () => '<p>買うと、畑仕事や運搬を代わりにする。画面を閉じているあいだは、閉じていた時間の4分の1だけ動く（最大' + awayT(Core.aRun(S, 'watch')) + 'ぶん）。</p>' + AUTOS.map(d => { const n = Core.al(S, d.id), c = Core.autoCost(S, d.id), lv = Core.autoLv(S, d.id), lk = S.lv < lv, off = S.autoOff[d.id]; return `<section class="card ${n || !lk ? '' : 'off'}">${img(ico(d.ic))}<div><h3>${d.name}${n ? ` ${n}/${d.cost.length}` : ''}</h3><p>${d.d}</p>${n ? `<p><strong>${off ? '停止中' : 'いま'}：${d.e(n)}</strong></p>` : ''}${c ? `<p>${n ? '次：' : ''}${d.e(n + 1)}</p>${lk ? `<p class="pay">レベル${lv} と ${price(c)}</p>` : S.coin < c ? `<p>あと${fmt(c - S.coin)}コイン足りない。</p>` : ''}` : ''}</div>${n || !lk ? `<div class="act ${n && c && !lk ? '' : 'one'}">${n ? `<button data-a="autoSw" data-v="${d.id}">${off ? '動かす' : '止める'}</button>` : ''}${c && !lk ? `<button class="go" data-a="buyAuto" data-v="${d.id}" ${S.coin < c ? 'disabled' : ''}>${price(c)}で${n ? '強化' : '買う'}</button>` : ''}</div>` : ''}${d.id === 'sow' && n ? `<div class="wide"><button data-a="first" role="switch" aria-checked="${S.first}" class="sw"><span>おとどけの作物を優先<small>足りない作物から先にまく</small></span><i></i></button><p>${S.first ? '足りているときにまく種' : 'まく種'}</p><div class="tabs three">${[['mix', 'おまかせ'], ['last', '前と同じ種'], ['sel', '選んでいる種']].map(([k, t]) => `<button data-a="autoSeed" data-v="${k}" aria-pressed="${S.autoSeed === k}">${t}</button>`).join('')}</div>${S.autoSeed === 'mix' ? '<p>注文・納品・料理に使う作物がなくならないよう、足りない物からまく。</p>' : S.autoSeed === 'sel' ? `<p>いま選んでいる種：${crop(S.seed).name}</p>` : ''}</div>` : ''}</section>`; }).join('');
const V = {
  order: () => ['おとどけ', `<button data-a="first" role="switch" aria-checked="${S.first}" class="sw"><span>注文の作物を先に植える<small>${S.first ? 'うさぎと種まき機が、先にまく' : 'うさぎと種まき機は、いつもの種をまく'}</small></span><i></i></button>` + S.orders.map((o, k) => { if (o.wait) return `<section class="card"><img src="${ico('truck')}" alt=""><div><h3>配達中</h3><p>つぎの注文まで あと${Math.ceil(o.wait)}秒</p></div></section>`; const ok = Core.can(S, o); return `<section class="card">${img(breedPic(o.who))}<div><h3>${by(BREEDS, o.who).name}</h3><div class="need">${o.need.map(([i, n]) => `<span class="${(S.inv[i] || 0) >= n ? 'ok' : ''}">${img(ico(i), item(i).name)}${S.inv[i] || 0}/${n}</span>`).join('')}</div>${o.need.filter(([i, n]) => (S.inv[i] || 0) < n).map(([i]) => `<p class="st">${item(i).name}：${how(i)}</p>`).join('')}<p class="pay">${price(o.coin)}<span>経験 +${o.xp}</span></p></div><div class="act"><button data-a="skip" data-v="${k}">${sure === 'skip' + k ? '本当に断る' : '断る'}</button><button class="go" data-a="deliver" data-v="${k}" ${ok ? '' : 'disabled'}>届ける</button></div></section>`; }).join('') + '<p>断ると、20秒後に別の注文が届く。</p>'],
  store: () => { const a = [...CROPS, ...RARE, ...DISHES, WOOL].filter(c => S.inv[c.id] > 0); const wt = Core.wanted(S); return ['倉庫', a.length ? '<p>注文に届けるほうが、ここで売るより高い。</p>' + a.map(c => `<section class="card">${img(ico(c.id))}<div><h3>${c.name} ×${S.inv[c.id]}</h3><p class="pay">1つ ${price(c.sell)}</p>${wt[c.id] ? `<p class="tag">注文や納品で${wt[c.id]}個使う</p>` : ''}</div><div class="act"><button data-a="sell1" data-v="${c.id}">1つ売る</button><button class="go" data-a="sellA" data-v="${c.id}">${sure === 'sellA' + c.id ? '本当に全部売る' : '全部売る'}</button></div></section>`).join('') : `<div class="hero">${img(ico('store'))}<h3>倉庫は空</h3><p>育った作物を畑で押すと、ここに入る。</p></div>`]; },
  bun: () => ['うさぎ', (S.buns.some(b => b.tum < Core.tumMax(b) / 2) ? '<button class="go" data-a="feedAll">おなかがすいた子みんなにごはん</button><p>好物か、安い作物からあげる。注文で使う分は残す。</p>' : '') + `<button data-a="book">お客さん図鑑 ${Object.keys(S.seen).length}/${BREEDS.length}</button>` + BUNS.map(d => { const b = S.buns.find(x => x.id === d.id); if (b) return `<section class="card">${img(bunPic(d.id))}<div><h3>${d.name}</h3><p>${home(b) ? '' : '探検中・'}${JOBS[d.job]}・${b.tum < 1 ? 'おなかがすいて休憩中' : `あと${Math.floor(b.tum)}回手伝える`}${Core.relieved(S, d.job) ? '<br>機械にまかせたあとは、端材をさがしたり遊んだりする' : ''}</p></div><div class="act one"><button class="go" data-a="bun" data-v="${d.id}">お世話する</button></div></section>`; const lk = d.lv > S.lv; return `<section class="card ${lk ? 'off' : ''}">${img(bunPic(d.id))}<div><h3>${lk ? '？？？' : d.name}</h3><p class="${lk ? 'pay' : ''}">${lk ? `レベル${d.lv} と ${price(d.cost)}` : `${d.kind}・${JOBS[d.job]}`}</p></div>${lk ? '' : `<div class="act one"><button class="go" data-a="buyBun" data-v="${d.id}" ${S.coin < d.cost ? 'disabled' : ''}>${price(d.cost)}で迎える</button></div>`}</section>`; }).join('')],
  one: id => { const b = S.buns.find(x => x.id === id), d = by(BUNS, id), h = Core.hearts(b), mx = Core.tumMax(b), nx = HEARTS[h], pv = HEARTS[h - 1] || 0, food = [...CROPS, ...RARE].filter(c => S.inv[c.id] > 0).sort((a, b) => (b.id === d.like) - (a.id === d.like)), full = b.tum >= mx; const m = (t, v, cl, s) => `<div class="meter">${t}<span><i class="${cl}" style="width:${Math.min(100, v * 100)}%"></i></span>${s}</div>`;
    return [d.name, `<div class="hero">${img(bunPic(id))}<h3>${d.kind}の${JOBS[d.job]}</h3><p>${d.job === 'water' ? 'かわいた畑に水をやる。' : d.job === 'harvest' ? '育った作物を収穫する。' : `あいた畑に、${S.first ? '注文で足りない作物か、' : ''}前と同じ種をまく。種の代金はかかる。`}1回ごとにおなかが1減る。</p>${m('おなか', b.tum / mx, '', `${Math.floor(b.tum)}/${mx}`)}${m('なかよし', nx ? (b.love - pv) / (nx - pv) : 1, 'lv', nx ? `Lv${h}` : '最高')}${m('もふもふ', b.wool, 'wo', b.wool >= 1 ? '満タン' : Math.floor(b.wool * 100) + '%')}${b.wool >= 1 ? `<button class="go" data-a="brush" data-v="${id}">もふ毛をとる</button>` : ''}</div><h4>${full ? 'おなかいっぱい' : 'ごはんをあげる'}</h4>${food.length ? `<div class="feed">${food.map(c => `<button data-a="feed" data-v="${id}" data-f="${c.id}" class="${c.id === d.like ? 'like' : ''}" ${full ? 'disabled' : ''}>${img(ico(c.id))}${c.name}<em>${c.id === d.like ? '好物 ' : ''}×${S.inv[c.id]}</em></button>`).join('')}</div>` : '<p>倉庫に作物がない。畑で収穫するとあげられる。</p>'}<button data-a="wear" data-v="${id}">探検の装備を見る</button>`]; },
  shop: (tab = 'plan') => ['買い物', `<div class="tabs kind">${[['plan', '経営'], ['mach', '機械'], ['deco', 'かざり']].map(([k, n]) => `<button data-a="shopT" data-v="${k}" aria-pressed="${k === tab}">${n}</button>`).join('')}</div>` + (tab === 'plan' ? plan() : tab === 'mach' ? machs() : `<p>飾りを1つ置くたびに、作物の育つ速さが6%上がる。いまは${S.deco.length * 6}%アップ。</p>` + DECOS.map(d => { const own = S.deco.includes(d.id), lk = d.lv > S.lv; return `<section class="card ${lk && !own ? 'off' : ''}">${img(decoPic(d.id))}<div><h3>${d.name}</h3><p class="${lk && !own ? 'pay' : ''}">${own ? '農場に置いてある' : lk ? `レベル${d.lv} と ${price(d.cost)}` : '育つ速さ +6%'}</p></div>${own || lk ? '' : `<div class="act one"><button class="go" data-a="buyDeco" data-v="${d.id}" ${S.coin < d.cost ? 'disabled' : ''}>${price(d.cost)}で買う</button></div>`}</section>`; }).join(''))],
  stall: () => biz('stall', () => { const a = S.biz.stall.slots, cap = Core.rk(S, 'stall', 'cap'); return `<p>1か所に${cap}個まで並べられる。約${Core.rk(S, 'stall', 'sec')}秒ごとに、お客さんが1〜3個買う。倉庫で売るより3割高い。${S.biz.stall.rank > 1 && !S.biz.stall.hand ? '品数が少ないときは、お客さんがゆっくり来る。' : ''}</p>${S.biz.stall.rank > 1 ? `<button data-a="hand" role="switch" aria-checked="${!S.biz.stall.hand}" class="sw"><span>うさぎが自分で並べる<small>注文と納品で使う分は、倉庫に残す</small></span><i></i></button>${S.biz.stall.hand ? '' : `<p>注文などの分とは別に、倉庫に残す数（作物ごと）</p><div class="tabs five">${['', 5, 10, 20, 30].map(n => `<button data-a="left" data-v="${n}" aria-pressed="${n === (S.biz.stall.left ?? '')}">${n ? n + '個' : 'おまかせ'}</button>`).join('')}</div>`}` : '<p><strong>お店を1回拡張すると、店番のうさぎが自分で商品を並べる。</strong></p>'}<h4>並んでいるもの</h4><div class="feed three">${a.map((o, k) => o ? `<button data-a="offShelf" data-v="${k}">${img(ico(o.id))}${item(o.id).name}<em>残り${o.n}</em></button>` : '<button class="slot" data-a="jump" data-v="pick">空き</button>').join('')}</div><p>並んだものを押すと、倉庫に戻る。</p><h4 id="pick">倉庫から並べる</h4><button data-a="stock" data-v="stall">おまかせで並べる</button>` + pick(goods(1), 'putShelf', c => `×${S.inv[c.id]}${why(c.id)}`, c => { const o = a.find(o => o?.id === c.id); return o ? o.n < cap : a.includes(null); }, '並べられる作物や料理が、倉庫にない。'); }),
  cook: () => biz('cook', () => { const p = S.biz.cook.pots, free = p.includes(null), q = Core.rk(S, 'cook', 'cook'); const mn = S.biz.cook.menu; return `${S.biz.cook.rank > 1 ? `<button data-a="hand" data-v="cook" role="switch" aria-checked="${!S.biz.cook.hand}" class="sw"><span>うさぎが自分で料理を出す<small>作った料理を、倉庫からメニューに出す</small></span><i></i></button>${S.biz.cook.hand ? '' : `<p>探検用などに、倉庫に残す数（料理ごと）</p><div class="tabs">${[0, 3, 5, 10].map(n => `<button data-a="left" data-v="${n}" data-f="cook" aria-pressed="${n === (S.biz.cook.left ?? 5)}">${n}皿</button>`).join('')}</div>`}` : soon('お店を1回拡張すると、うさぎが自分で料理をメニューに出す。')}${S.biz.cook.rank > 2 ? sw('cook', 'makeOff', !S.biz.cook.makeOff, 'うさぎが自分で料理を作る', '注文と納品で使う作物は残す') : S.biz.cook.rank > 1 ? soon('もう1回拡張すると、うさぎが自分で料理を作る。') : ''}<h4>お客さんに出すメニュー</h4><div class="feed three">${mn.map((o, k) => o ? `<button data-a="offMenu" data-v="${k}">${img(ico(o.id))}${item(o.id).name}<em>残り${o.n}皿</em></button>` : '<button class="slot" data-a="jump" data-v="pick">空き</button>').join('')}</div><h4 id="pick">倉庫からメニューに出す</h4><p>約${Math.max(1, Math.round(Core.rk(S, 'cook', 'serve') / Core.brisk(S)))}秒ごとに1皿売れ、倉庫で売るより6割高い。</p><button data-a="stock" data-v="cook">おまかせで出す</button>` + pick(DISHES.filter(d => S.inv[d.id] > 0), 'putMenu', c => `×${S.inv[c.id]}`, c => { const o = mn.find(o => o?.id === c.id); return o ? o.n < MENU_MAX : mn.includes(null); }, '出せる料理が、倉庫にない。下で作るとここに並ぶ。') + `<h4>なべ</h4><div class="feed three">${p.map(o => o ? `<div class="slot on">${img(ico(o.id))}<em>あと${dur(o.t)}</em></div>` : '<button class="slot" data-a="jump" data-v="dish">空き</button>').join('')}</div><h4 id="dish">料理を選ぶ</h4>` + DISHES.map(d => { const lk = Core.dishLock(S, d), ok = free && Core.has(S, d.need); return `<section class="card ${lk ? 'off' : ''}">${img(ico(d.id))}<div><h3>${lk ? '？？？' : d.name}</h3>${lk ? `<p>${d.rare ? `${AREAS[crop(d.need[0][0]).area].name}で見つかる種を使う` : `レベル${d.lv}で作れる`}</p>` : needs(d.need) + `<p class="pay">3皿 ${price(d.sell * 3)}<span>・${dur(d.time * q)}</span></p>`}</div>${lk ? '' : `<div class="act one"><button class="go" data-a="cook" data-v="${d.id}" ${ok ? '' : 'disabled'}>作る</button></div>`}</section>`; }).join('') + '<p>できた料理は倉庫に入る。メニューに出すほか、直売所やオンラインでも売れる。</p>'; }),
  part: () => biz('part', () => `<p>2回納めるごとに信頼が1つ上がり、買い取り額が上がる。次の依頼までは約${Core.rk(S, 'part', 'wait')}秒。</p>` + (S.biz.part.rank > 1 ? sw('part', 'giveOff', !S.biz.part.giveOff, 'うさぎが自分で納品する', '作物がそろうと、提携先へ届ける') : soon('お店を1回拡張すると、うさぎが自分で納品する。')) + PARTNERS.map(p => { const o = S.biz.part.shops[p.id], lk = p.lv > S.lv; if (!o) return `<section class="card ${lk ? 'off' : ''}">${img(breedPic(p.breed))}<div><h3>${p.name}</h3>${lk ? `<p class="pay">レベル${p.lv} と ${price(p.cost)}</p>` : `<p>ほしい作物：${p.want.map(i => item(i).name).join('・')}</p>`}</div>${lk ? '' : `<div class="act one"><button class="go" data-a="sign" data-v="${p.id}" ${S.coin < p.cost ? 'disabled' : ''}>${price(p.cost)}で契約</button></div>`}</section>`; const t = Core.trust(o), ok = !o.wait && Core.has(S, [o.need]); return `<section class="card">${img(breedPic(p.breed))}<div><h3>${p.name}</h3><p role="img" aria-label="信頼 5段階中${t}" class="hearts">${'<i class="on">♥</i>'.repeat(t)}${'<i>♥</i>'.repeat(5 - t)}</p>${o.wait ? `<p>次の依頼まで あと${dur(o.wait)}</p>` : needs([o.need]) + `<p class="pay">${price(Core.pay(S, o))}</p>`}</div><div class="act one"><button class="go" data-a="supply" data-v="${p.id}" ${ok ? '' : 'disabled'}>納品する</button></div></section>`; }).join('')),
  net: () => biz('net', () => { const b = S.biz.net.ships, n = S.st.net || 0, s = Core.stars(S), nx = STARS[s], m = Core.rk(S, 'net', 'ships'); return `<div class="hero"><p class="stars" role="img" aria-label="評価 星${s}">${'<i class="on">★</i>'.repeat(s)}${'<i>★</i>'.repeat(5 - s)}</p><p>${nx ? `あと${nx - n}箱の発送で、星が1つ増える` : '最高の評価を受けている'}</p></div>${S.biz.net.rank > 1 ? sw('net', 'sendOff', !S.biz.net.sendOff, 'うさぎが自分で発送する', '10個余った、高く売れる作物から送る') : soon('お店を1回拡張すると、うさぎが自分で発送する。')}<h4>配送中</h4><div class="feed three">${Array.from({ length: m }, (_, i) => b[i] ? `<div class="slot on">${img(ico(b[i].id))}<em>あと${dur(b[i].t)}</em></div>` : '<button class="slot" data-a="jump" data-v="pick">空き</button>').join('')}</div><h4 id="pick">10個入りの箱を発送する</h4>` + pick(goods(BOX), 'ship', c => price(Core.boxPay(S, c.id)), () => b.length < m, '同じ作物や料理が10個そろうと発送できる。') + `<p>押すとすぐに発送する。約${Core.rk(S, 'net', 'send')}秒で届き、そのときにコインが入る。</p>`; }),
  book: () => { const n = Object.keys(S.seen).length; return ['お客さん図鑑', `<p>注文を届けたり、直売所で買い物をしてもらったりすると記録される。いまは${BREEDS.length}種類中${n}種類。</p><div class="feed three book">${BREEDS.map(b => S.seen[b.id] ? `<div class="slot on">${img(breedPic(b.id))}<span>${b.name}</span><em>${S.seen[b.id]}回</em></div>` : `<div class="slot no">${img(breedPic(b.id))}<span>？？？</span></div>`).join('')}</div>`]; },
  open: () => { const c = PLOT_COST[S.plots.length], ok = S.coin >= c; return ['畑を広げる', `<div class="hero"><h3>この空き地を畑にする</h3><p>${ok ? `いまの畑は${S.plots.length}面。広げると${S.plots.length + 1}面になる。` : `あと${fmt(c - S.coin)}コイン足りない。`}</p></div><button class="go" data-a="open" ${ok ? '' : 'disabled'}>${fmt(c)}コインで広げる</button>`]; },
  help: () => ['遊び方', [['carrot', '種をまく', '下で牧草・野菜・果物を選び、畑を押す。指をすべらせると続けてまける。水やりと収穫も、すべらせてまとめてできる。'], ['drop', '水をやる', 'しずくの印が出た畑を押す。水があるあいだは2倍の速さで育つ。'], ['berry', '収穫する', '大きく育って弾んでいる作物を押す。'], ['truck', '届ける', '「おとどけ」で注文の作物を渡すと、コインと経験がもらえる。'], ['wool', 'うさぎのお世話', 'うさぎを押して作物をあげると、畑仕事を手伝う。毛がふくらんだら押して、もふ毛をとる。'], ['sword', '農場の技', '左上の「Lv」を押すと開く。レベルが1上がるごとに技ポイントを1もらい、好きな技を育てる。これから開くものも見られる。'], ['sprinkler', '自動化', '「買い物」の「経営」に、次の投資と、自動になった仕事が出る。機械を買い、お店を拡張するほど、うさぎと機械が仕事を引き受ける。'], ['boss', '目標', '上に出ている目標を押すと、その場所へ移動する。'], ['town', '商店街', '下の「商店街」を押すと移動する。レベルとコインがそろうと、直売所・料理屋さん・提携・オンライン販売を開ける。開いたお店は8段階まで拡張できる。'], ['vil', '村', '稼いだコインで施設を建てると、お店が速く高く売れ、畑も速く育つ。装備屋さんもここに建てる。'], ['map', '探検', '装備を整えた仲間と未開拓の地へ行き、珍しい種・端材・装備を持ち帰る。全員が倒れると、拾った物の半分をなくす。危ないときは早めに帰る。戦いの動きは、画面を押すと早く進む。'], ['store', '閉じても進む', '画面を閉じているあいだも、作物は育つ。機械とお店は、閉じていた時間の4分の1だけ働く。記録はこの端末のブラウザに残る。']].map(([i, a, b]) => `<div class="how">${img(ico(i))}<p><b>${a}</b>${b}</p></div>`).join('')],
};
const vilPic = id => pic('v-' + id, c => { c.translate(50, 92); c.scale(.57, .57); VIL[id](c, 0, 3); });
const areaPic = i => pic('ar-' + i, c => { c.translate(50, 48); medal(c, i, 1); });
const heroPic = id => { const G = gearOf(id); return pic('h-' + id + G.w + G.a + G.c, c => { c.translate(44, 92); c.scale(1.75, 1.75); heroArt(c, id, G); }); };
const gearOf = id => Object.fromEntries(['w', 'a', 'c'].map(s => [s, Core.worn(S, id, s)?.g || '']));
let gslot = 'w';
const EFF = { w: '攻撃', a: '守り', c: '体力' }, gname = g => Core.gdef(g).name + (g.p ? ` +${g.p}` : ''), ENAME = { atk: '攻撃', def: '守り', hp: '体力' }, etext = e => Object.entries(e).map(([k, v]) => `<span class="nb">${ENAME[k]} ${v > 0 ? '+' : '−'}${Math.abs(v)}</span>`).join(' '), geff = g => etext(Core.geff(g)), matN = a => a.map(([i, n]) => `<span class="${(S.mats[i] || 0) >= n ? 'ok' : ''}">${img(ico(i), item(i).name)}${S.mats[i] || 0}/${n}</span>`).join('');
const matRow = () => `<div class="mats">${MATS.map(m => `<span>${img(ico(m.id))}<small>${m.name}</small>${S.mats[m.id] || 0}</span>`).join('')}</div>`;
const statRow = s => `<div class="need stat"><span class="ok">体力 ${s.hp}</span><span class="ok">攻撃 ${s.atk}</span><span class="ok">守り ${s.def}</span></div>`;
const lootS = a => a.map(([k, n]) => k === 'coin' ? `${fmt(n)}コイン` : k === 'gear' ? by(GEARS, n.g).name : `${item(k).name}${crop(k)?.rare ? 'の種' : ''} ×${n}`).join('、');
const lootG = L => { const a = [...(L.coin ? [['coin', 'コイン', fmt(L.coin)]] : []), ...Object.entries(L.seeds).map(([k, n]) => [k, item(k).name + 'の種', '×' + n]), ...Object.entries(L.mats).map(([k, n]) => [k, item(k).name, '×' + n]), ...L.gear.map(g => [g.g, by(GEARS, g.g).name, g.t ? '特性つき' : '装備'])]; return a.length ? `<div class="feed">${a.map(([i, n, m]) => `<div class="slot on">${img(ico(i))}${n}<em>${m}</em></div>`).join('')}</div>` : '<p>まだ何も拾っていない。</p>'; };
Object.assign(V, {
  vb: id => {
    const b = by(BUILDS, id), k = Core.vl(S, id), c = Core.buildCost(S, id), lv = Core.buildLv(S, id), lk = S.lv < lv, no = S.coin < c;
    return [b.name, `<div class="hero">${img(vilPic(id))}<h3>${k ? `段階 ${k}/${BUILD_MAX}` : 'まだ建っていない'}</h3><p>${b.d}</p><p>${k ? `いま：${b.e(k)}` : ''}${k && c ? '<br>' : ''}${c ? `次：${b.e(k + 1)}` : ''}</p>${c ? `<div class="cond"><span class="${lk ? '' : 'ok'}">レベル${lv}<small>${lk ? `いまは${S.lv}` : '達成'}</small></span><span class="${no ? '' : 'ok'}">${price(c)}<small>${no ? `あと${fmt(c - S.coin)}` : '達成'}</small></span></div>` : '<p>最大まで広げた。</p>'}</div>${c ? `<button class="go stick" data-a="build" data-v="${id}" ${Core.canBuild(S, id) ? '' : 'disabled'}>${k ? '広げる' : '建てる'}</button>` : ''}${id === 'gear' && k ? '<button data-a="gear" data-v="buy">装備屋さんに入る</button>' : ''}${id === 'inn' && k ? '<button data-a="team">仲間と装備を見る</button>' : ''}<p>村の住民は${Core.pop(S)}匹。住民が多いほど、直売所と料理屋さんの商品が速く売れる（いま${Core.pop(S)}%アップ）。</p>`];
  },
  gear: (tab = 'buy') => {
    const T = [['buy', '買う'], ['make', '作る'], ['plus', '強化'], ['sell', '売る']], lim = Core.vl(S, 'gear'), who = g => g.on ? `${by(BUNS, g.on).name}が装備中` : g.t ? TRAITS[g.t] : '';
    if (!lim) return ['装備屋さん', `<div class="hero">${img(vilPic('gear'))}<h3>装備屋さんがまだない</h3><p>村に建てると、装備を買う・作る・強化する・売ることができる。</p></div><button class="go" data-a="vb" data-v="gear">建てる条件を見る</button>`];
    let h = `<div class="tabs">${T.map(([k, n]) => `<button data-a="gear" data-v="${k}" aria-pressed="${k === tab}">${n}</button>`).join('')}</div>`; const own = [...S.gear].sort((a, b) => !!b.on - !!a.on || Core.gscore(b) - Core.gscore(a));
    if (tab === 'buy' || tab === 'make') {
      const L = GEARS.filter(d => d.s === gslot), card = d => { const n = Core.craftNeed(d), ok = tab === 'buy' ? S.coin >= d.cost : S.coin >= n.coin && Core.hasM(S, n.mats), have = S.gear.filter(g => g.g === d.id).length; return `<section class="card">${img(ico(d.id))}<div><h3>${d.name}</h3><p>${etext(d.b)}</p>${have ? `<p class="tag">${have}個持っている</p>` : ''}${tab === 'make' ? `<div class="need">${matN(n.mats)}</div>` : ''}</div><div class="act one"><button class="go" data-a="${tab === 'buy' ? 'buyG' : 'makeG'}" data-v="${d.id}" ${ok ? '' : 'disabled'}>${price(tab === 'buy' ? d.cost : n.coin)}で${tab === 'buy' ? '買う' : '作る'}</button></div></section>`; };
      h += `<div class="tabs kind">${Object.entries(SLOT).map(([k, n]) => `<button data-a="gearS" data-v="${k}" aria-pressed="${k === gslot}">${img(ico(k + '3'))}${n}</button>`).join('')}</div>` + (tab === 'make' ? '<p>端材を使うと、買うより安く作れる。特性が付くこともある。</p>' + matRow() : '');
      for (let t = lim; t > 0; t--) h += `<h4>段階${t}</h4>` + L.filter(d => d.t === t).map(card).join('');
      for (let t = lim + 1; t <= 5; t++) h += `<h4>段階${t}に広げると並ぶ</h4><div class="feed three soon">${L.filter(d => d.t === t).map(d => `<div>${img(ico(d.id))}${d.name}</div>`).join('')}</div>`;
      if (lim < 5) h += '<button data-a="vb" data-v="gear">装備屋さんを広げる条件を見る</button>';
    }
    if (tab === 'plus') h += matRow() + `<p>いまの装備屋さんでは +${Core.plusCap(S)} まで強化できる。1回ごとに、元の強さの12%が加わる。</p>` + (own.length ? own.map(g => { const n = Core.plusNeed(g), mx = g.p >= Core.plusCap(S), nv = geff({ ...g, p: g.p + 1 }); return `<section class="card">${img(ico(g.g))}<div><h3>${gname(g)}</h3><p>${mx ? geff(g) : `いま：${geff(g)}</p><p>次：${nv}`}</p>${g.on ? `<p>${who(g)}</p>` : ''}${mx ? '<p>いまの上限まで強化した</p>' : `<div class="need">${matN(n.mats)}</div>`}</div>${mx ? '' : `<div class="act one"><button class="go" data-a="plusG" data-v="${g.u}" ${S.coin >= n.coin && Core.hasM(S, n.mats) ? '' : 'disabled'}>${price(n.coin)}で強化</button></div>`}</section>`; }).join('') : '<p>装備を持っていない。</p>');
    if (tab === 'sell') { const a = own.filter(g => !g.on); h += (a.length ? a.map(g => `<section class="card">${img(ico(g.g))}<div><h3>${gname(g)}</h3><p>${geff(g)}${g.t ? `・${TRAITS[g.t]}` : ''}</p></div><div class="act one"><button class="go" data-a="sellG" data-v="${g.u}">${sure === 'sellG' + g.u ? '本当に売る' : `${price(Core.gsell(g))}で売る`}</button></div></section>`).join('') : '<p>売れる装備がない。うさぎが着けている装備は、外すと売れる。</p>'); }
    return ['装備屋さん', h];
  },
  team: () => ['仲間と装備', (S.trip ? '<p>探検中は装備を変えられない。</p>' : '<button class="go" data-a="best">連れていく仲間に、強い装備を順に着ける</button>') + S.buns.map(b => { const s = Core.stat(S, b.id); return `<section class="card">${img(heroPic(b.id))}<div><h3>${by(BUNS, b.id).name} 冒険Lv${s.l}</h3>${statRow(s)}<p>${ROLE[s.job].split('：')[0]}</p></div><div class="act one"><button class="go" data-a="wear" data-v="${b.id}">装備を選ぶ</button></div></section>`; }).join('') + '<button data-a="gear" data-v="buy">装備屋さんへ</button>'],
  wear: id => {
    const s = Core.stat(S, id), d = by(BUNS, id), off = S.trip ? 'disabled' : '';
    return [d.name + 'の装備', `<div class="hero">${img(heroPic(id))}<h3>冒険Lv${s.l}</h3>${statRow(s)}<p>${ROLE[d.job]}</p></div>` + Object.keys(SLOT).map(k => { const w = Core.worn(S, id, k), a = S.gear.filter(g => g !== w && Core.gdef(g).s === k).sort((x, y) => Core.gscore(y) - Core.gscore(x)); return `<h4>${SLOT[k]}</h4>` + (w ? `<section class="card">${img(ico(w.g))}<div><h3>${gname(w)}</h3><p>${geff(w)}${w.t ? `・${TRAITS[w.t]}` : ''}</p></div><div class="act one"><button data-a="strip" data-v="${w.u}" ${off}>外す</button></div></section>` : '') + (a.length ? `<div class="feed three">${a.map(g => `<button data-a="equip" data-v="${id}" data-f="${g.u}" ${off}>${img(ico(g.g))}${gname(g)}<em>${geff(g)}</em>${g.on ? `<small>${by(BUNS, g.on).name}が使用中</small>` : g.t ? `<small>${TRAITS[g.t].split('：')[0]}</small>` : ''}</button>`).join('')}</div>` : w ? '' : `<p>${SLOT[k]}を持っていない。</p>`); }).join('') + '<button data-a="gear" data-v="buy">装備屋さんへ</button>'];
  },
  area: i => {
    i = +i; const a = AREAS[i], open = Core.areaOpen(S, i), top = `<div class="hero">${img(areaPic(i))}<p>見つかる種：${a.seeds.map(k => S.know[k] ? item(k).name : '？？？').join('・')}<br>拾える端材：${MATS[i].name}</p></div>`;
    if (!open) { const lk = S.lv < a.lv, bs = i && !S.boss[i - 1]; return [a.name, top + `<div class="hero"><h3>まだ行けない</h3><div class="cond"><span class="${lk ? '' : 'ok'}">レベル${a.lv}<small>${lk ? `いまは${S.lv}` : '達成'}</small></span><span>${price(a.cost)}<small>旅の費用</small></span></div>${bs ? `<p>先に${AREAS[i - 1].name}のぬしを追いはらう。</p>` : ''}</div>`]; }
    const mx = Core.partyMax(S), P = party(), pw = Core.power(S, P), q = pw / Core.need(i), n = Object.values(bag).reduce((x, y) => x + y, 0), foods = DISHES.filter(d => (S.inv[d.id] || 0) - (bag[d.id] || 0) > 0), no = S.coin < a.cost;
    return [a.name, top + `<h4>連れていく仲間 ${P.length}/${mx}</h4><div class="feed">${S.buns.map(b => `<button data-a="join" data-v="${b.id}" aria-pressed="${P.includes(b.id)}" class="${P.includes(b.id) ? 'like' : ''}">${img(heroPic(b.id))}${by(BUNS, b.id).name}<em>${P.includes(b.id) ? '行く' : '留守番'}</em></button>`).join('')}</div>${mx < 4 ? '<p>村の「冒険者の宿」を広げると、連れていける数が増える。</p>' : ''}<button data-a="best">強い装備を順に着ける</button><button data-a="team">装備を自分で選ぶ</button><div class="power ${q >= 1 ? 'a' : q >= .8 ? 'b' : 'c'}"><b>隊の強さ ${pw}</b><span>目安 ${Core.need(i)}</span><strong>${q >= 1 ? '勝てる見込みが高い' : q >= .8 ? '危ない。料理が必要' : 'とても危険'}</strong></div><h4>持っていく料理 ${n}/5</h4>${n ? `<div class="feed">${Object.entries(bag).filter(([, v]) => v).map(([k, v]) => `<button data-a="unbag" data-v="${k}" class="like">${img(ico(k))}${item(k).name}<em>×${v} 戻す</em></button>`).join('')}</div>` : ''}${foods.length ? `<div class="feed">${foods.map(d => `<button data-a="bag" data-v="${d.id}" ${n >= 5 ? 'disabled' : ''}>${img(ico(d.id))}${d.name}<em>体力${Math.round(Core.foodHeal(d.id) * 100)}%回復</em></button>`).join('')}</div>` : n ? '' : '<p>料理屋さんで作った料理を持っていくと、途中で回復できる。</p>'}<p>全員が倒れると、拾った物の半分をなくして帰る。</p><button class="go stick" data-a="leave" data-v="${i}" ${!P.length || no || S.trip ? 'disabled' : ''}>${S.trip ? '別の探検に出ている' : no ? `あと${fmt(a.cost - S.coin)}コイン足りない` : `${price(a.cost)}で出発する`}</button>`];
  },
  pack: () => { const T = S.trip; if (!T) return ['荷物', '<p>探検は終わった。</p>']; const f = Object.entries(T.food).filter(([, n]) => n > 0); return ['荷物', `<h4>食べる</h4>${f.length ? `<div class="feed three">${f.map(([k, n]) => `<button data-a="eat" data-v="${k}">${img(ico(k))}${item(k).name}<em>全員 ${Math.round(Core.foodHeal(k) * 100)}%回復</em><small>残り${n}</small></button>`).join('')}</div>${T.foe ? '<p>戦いの途中で食べると、そのあいだに敵が攻撃してくる。</p>' : ''}` : '<p>料理を持っていない。</p>'}<h4>拾った物</h4>${lootG(T.loot)}`]; },
  result: () => { const r = S.last; if (!r) return ['探検の結果', '']; return [r.ok ? '無事に帰ってきた' : '力つきて運ばれた', `<div class="hero">${img(areaPic(r.a))}<h3>${AREAS[r.a].name}・${r.step}/${TRIP_LEN}歩</h3><p>${r.ok ? '拾った物をすべて持ち帰った。' : '拾った物の半分をなくした。装備か料理を整えると、次は遠くまで行ける。'}</p></div><h4>持ち帰った物</h4>${lootG(r)}${Object.keys(r.seeds).length ? '<p>種は、農場の「珍しい種」からまける。</p>' : ''}<button class="go" data-a="area" data-v="${r.a}">もう一度行く準備をする</button><button data-a="gear" data-v="plus">装備を強化する</button>`]; },
});
const party = () => { S.party = (S.party || ['shiro']).filter(id => S.buns.some(b => b.id === id)).slice(0, Core.partyMax(S)); return S.party; };
let trail = [];
function draw2() { const e = $('sheet'); if (!sheet) { if (e.open) e.close(); return; } const [t, h] = V[sheet[0]](sheet[1]); setT($('shT'), t); setH($('shC'), ['help', 'book', 'wear', 'pack'].includes(sheet[0]) ? '' : img(ico('coin'), 'コイン') + short(S.coin)); $('shP').hidden = !trail.length; const f = document.activeElement?.dataset, key = f?.a && [f.a, f.v, f.f]; const ch = $('shB')._h !== h; setH($('shB'), h); if (ch && key) [...$('shB').querySelectorAll('[data-a]')].find(b => !b.disabled && b.dataset.a === key[0] && b.dataset.v === key[1] && b.dataset.f === key[2])?.focus({ preventScroll: true }); if (!e.open) { e.showModal(); $('shB').scrollTop = 0; } }
// 商店街の共通部品
// うさぎが直売所に並べない理由：倉庫に残す数の内訳
const why = id => {
  const b = S.biz.stall; if (b.rank < 2 || b.hand) return ''; if (by(DISHES, id)) return '<small>手で並べる</small>';
  const w = Core.stallKeep(S)[id] || 0, r = Math.min(w, Core.keep(S, 0)[id] || 0); return Core.spare(S, id, { [id]: w }) > 0 ? '' : `<small>${r ? `注文など${r}${w > r ? `＋残す${w - r}` : ''}` : `残す${w}`}</small>`;
};
const goods = n => [...DISHES, ...RARE, ...CROPS].filter(c => (S.inv[c.id] || 0) >= n);
const needs = a => `<div class="need">${a.map(([i, n]) => `<span class="${(S.inv[i] || 0) >= n ? 'ok' : ''}">${img(ico(i), item(i).name)}${S.inv[i] || 0}/${n}</span>`).join('')}</div>`;
const pick = (g, act, sub, on, none) => g.length ? `<div class="feed">${g.map(c => `<button data-a="${act}" data-v="${c.id}" ${on(c) ? '' : 'disabled'}>${img(ico(c.id))}${c.name}<em class="pay">${sub(c)}</em></button>`).join('')}</div>` : `<p>${none}</p>`;
const UPS = { stall: k => `置き場${RANK.slots[k]}か所・各${RANK.cap[k]}個・${RANK.sec[k]}秒ごとに売れる${FILL[k] ? `・うさぎが約${FILL[k]}秒ごとに自分で並べる` : ''}`, cook: k => `なべ${RANK.pots[k]}つ・調理時間${Math.round(RANK.cook[k] * 100)}%${FILL[k] ? `・うさぎが約${FILL[k]}秒ごとに自分で料理を${k > 1 ? '作って' : ''}出す` : ''}・約${RANK.serve[k]}秒ごとに1皿売れる`, part: k => `依頼の間隔${RANK.wait[k]}秒・買い取り額の上乗せ${Math.round(RANK.bonus[k] * 100)}%${k ? '・うさぎが自分で納品する' : ''}`, net: k => `同時に${RANK.ships[k]}箱・${RANK.send[k]}秒で届く${k ? '・うさぎが自分で発送する' : ''}` };
function upCard(id) { const k = S.biz[id].rank, c = Core.upCost(S, id), lv = Core.upLv(S, id); return `<section class="up" id="up"><h3>お店の大きさ ${k}/${RANK_MAX}</h3><p>いま：${UPS[id](k - 1)}</p>${c ? `<p>次：${UPS[id](k)}</p><button class="go" data-a="upgrade" data-v="${id}" ${Core.canUp(S, id) ? '' : 'disabled'}>${S.lv < lv ? `レベル${lv} と ` : ''}${price(c)}で拡張</button>${S.lv >= lv && S.coin < c ? `<p>あと${fmt(c - S.coin)}コイン足りない。</p>` : ''}` : '<p>最大まで拡張した。</p>'}</section>`; }
function biz(id, f) { const b = by(BIZ, id); if (S.biz[id]) return [b.name, (Core.canUp(S, id) ? '<button data-a="jump" data-v="up">お店を拡張できる</button>' : '') + f() + upCard(id)]; const lk = S.lv < b.lv, no = S.coin < b.cost; return [b.name, `<div class="hero">${img(shopPic(id))}<h3>${b.name}を開く</h3><p>${b.d}</p><div class="cond"><span class="${lk ? '' : 'ok'}">レベル${b.lv}<small>${lk ? `いまは${S.lv}` : '達成'}</small></span><span class="${no ? '' : 'ok'}">${price(b.cost)}<small>${no ? `あと${fmt(b.cost - S.coin)}` : '達成'}</small></span></div></div><button class="go" data-a="openBiz" data-v="${id}" ${lk || no ? 'disabled' : ''}>お店を開く</button>`]; }
const go = (...v) => { if (!sheet) trail = []; else if (sheet[0] !== v[0]) { const k = trail.findIndex(t => t[0] === v[0] && t[1] === v[1]); if (k >= 0) trail.length = k; else { sheet.at = $('shB').scrollTop; trail.push(sheet); } } sheet = v; draw2(); $('shB').scrollTop = 0; };
$('shP').onclick = () => { const t = trail.pop(); if (!t) return; sheet = t; draw2(); $('shB').scrollTop = t.at || 0; };
// レベルの画面：農場の技・これから開くもの
const roadIc = k => { const [a, b] = k.split(':'); return !b ? ico(a) : { bun: bunPic, deco: decoPic, shop: shopPic, breed: breedPic, vil: vilPic }[a](b); };
V.lvl = (tab = 'sk') => {
  const pt = Core.points(S), nx = xpFor(S.lv), head = `<div class="hero plan"><h3>レベル${S.lv}</h3><div class="gauge" role="img" aria-label="次のレベルまで${Math.floor(S.xp / nx * 100)}%"><i style="width:${Math.min(100, S.xp / nx * 100)}%"></i></div><p>次のレベルまで あと${fmt(Math.ceil(nx - S.xp))}の経験</p></div><div class="tabs two">${[['sk', '農場の技'], ['road', 'これから開くもの']].map(([k, n]) => `<button data-a="lvT" data-v="${k}" aria-pressed="${k === tab}">${n}</button>`).join('')}</div>`;
  if (tab === 'road') { const r = Core.road(S); return ['レベル', head + (r.length ? r.slice(0, 8).map(g => `<h4>レベル${g.lv}</h4><div class="feed three">${g.a.map(x => `<div class="slot on">${img(roadIc(x.ic))}${x.n}</div>`).join('')}</div>`).join('') + (r.length > 8 ? `<p>この先はレベル${r[r.length - 1].lv}まで続く。</p>` : '') : '<p>すべて開いた。レベルが上がるごとに、技ポイントを1もらえる。</p>')]; }
  return ['レベル', head + `<p class="pts"><b>技ポイント ${pt}</b>レベルが1上がるごとに1もらえる。${S.q < QUESTS.length ? '目標をすべて達成したあとは、くり返し目標でももらえる。' : 'くり返し目標でももらえる。'}</p>` + SKILLS.map(k => { const n = Core.sk(S, k.id), c = Core.skCost(n), mx = n >= SKILL_MAX; return `<section class="card">${img(roadIc(k.ic))}<div><h3>${k.name} ${n}/${SKILL_MAX}</h3>${n ? `<p><strong>いま：${k.e(n)}</strong></p>` : ''}${mx ? '' : `<p>次：${k.e(n + 1)}</p>${pt < 1 ? '<p>技ポイントが足りない。</p>' : S.coin < c ? `<p>あと${fmt(c - S.coin)}コイン足りない。</p>` : ''}`}</div>${mx ? '' : `<div class="act one"><button class="go" data-a="learn" data-v="${k.id}" ${Core.canSk(S, k.id) ? '' : 'disabled'}>1ポイント＋${price(c)}</button></div>`}</section>`; }).join('')];
};
const A2 = {
  lvT: v => go('lvl', v), learn: v => { if (Core.learn(S, v)) { SFX.up(); note(`${by(SKILLS, v).name}が${Core.sk(S, v)}になった`, 1); } },
  left: (v, f) => { S.biz[f || 'stall'].left = v === '' ? null : +v; SFX.plant(); },
  hand: (v, f) => { const b = S.biz[v || 'stall'], k = f || 'hand'; b[k] = !b[k]; SFX.plant(); },
  first: () => { S.first = !S.first; SFX.plant(); },
  shopT: v => go('shop', v), gearS: v => { gslot = v; go('gear', sheet[1] || 'buy'); }, autoSeed: v => { S.autoSeed = v; }, autoSw: v => { if (S.autoOff[v]) delete S.autoOff[v]; else S.autoOff[v] = 1; },
  buyAuto: v => { if (Core.buyAuto(S, v)) { SFX.up(); note(`${by(AUTOS, v).name}${Core.al(S, v) > 1 ? 'を強化した' : 'が動き始めた'}`, 1); } },
  jump: v => $(v)?.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }),
  stock: v => { const n = Core.stock(S, v); if (n) { SFX.plant(); note(`${n}個を並べた`); } else { SFX.no(); note(v === 'cook' ? '出せる料理か空きがない' : '並べられる作物か空きがない'); } },
  feedAll: () => { const a = Core.feedAll(S); if (!a.length) { SFX.no(); return note('あげられる作物が倉庫にない'); } SFX.love(); note(`${a.length}匹にごはんをあげた`); },
  deliver: v => { const o = Core.deliver(S, +v); if (o) { SFX.coin(); note(`届けた！ +${fmt(o.coin)}コイン`); levelUp(o.up); } },
  skip: v => { if (!Core.can(S, S.orders[v]) || ask('skip' + v)) Core.skip(S, +v); }, sell1: v => Core.sell(S, v, 1) && SFX.coin(), sellA: v => { if (Core.wanted(S)[v] && !ask('sellA' + v)) return; const g = Core.sell(S, v, 1e9); if (g) { SFX.coin(); note(`+${fmt(g)}コイン`); } },
  bun: v => go('one', v), list: () => go('bun'),
  buyBun: v => { if (Core.buyBun(S, v)) { SFX.up(); note(`${by(BUNS, v).name}が仲間になった`, 1); go('one', v); } },
  openP: () => { if (Core.buyPlot(S)) { SFX.up(); note('畑が広がった'); } },
  buyDeco: v => { if (Core.buyDeco(S, v)) { SFX.up(); note(`${by(DECOS, v).name}を置いた`); sheet = null; } },
  open: () => { if (Core.buyPlot(S)) { SFX.up(); note('畑が広がった'); } sheet = null; },
  openBiz: v => { if (Core.openBiz(S, v)) { SFX.up(); note(`${by(BIZ, v).name}を始めた`, 1); if (view !== 'town' && sheet?.[0] !== 'shop') setView('town'); } },
  upgrade: v => { if (Core.upgrade(S, v)) { SFX.up(); note(`${by(BIZ, v).short}を拡張した`, 1); } },
  putShelf: v => Core.putShelf(S, v) && SFX.plant(), offShelf: v => Core.offShelf(S, +v), book: () => go('book'),
  cook: v => { const o = Core.cook(S, v); if (o) { SFX.plant(); levelUp(o.up); } },
  sign: v => { if (Core.sign(S, v)) { SFX.up(); note(`${by(PARTNERS, v).name}と契約した`, 1); } },
  supply: v => { const o = Core.supply(S, v); if (o) { SFX.coin(); note(`納品した。+${fmt(o.coin)}コイン${o.better ? '。信頼が上がった' : ''}`); levelUp(o.up); } },
  ship: v => { const o = Core.ship(S, v); if (o) { SFX.harvest(); note(o.better ? '発送した。評価の星が増えた' : '発送した'); levelUp(o.up); } },
  build: v => { if (Core.build(S, v)) { SFX.up(); note(`${by(BUILDS, v).name}${Core.vl(S, v) > 1 ? 'を広げた' : 'が建った'}`, 1); } },
  putMenu: v => Core.putMenu(S, v) && SFX.plant(), offMenu: v => Core.offMenu(S, +v),
  vb: v => go('vb', v), gear: v => go('gear', v), team: () => go('team'), wear: v => go('wear', v), area: v => { bag = {}; go('area', v); }, packs: () => go('pack'),
  buyG: v => { const g = Core.buyGear(S, v); if (g) { SFX.coin(); note(`${gname(g)}を買った`); } },
  makeG: v => { const g = Core.craft(S, v); if (g) { SFX.up(); note(`${gname(g)}ができた${g.t ? `。特性は${TRAITS[g.t].split('：')[0]}` : ''}`); } },
  plusG: v => { if (Core.plus(S, +v)) { SFX.harvest(); note(`${gname(S.gear.find(g => g.u === +v))}になった`); } },
  sellG: v => { const g = S.gear.find(g => g.u === +v); if (g && (g.p || g.t) && !ask('sellG' + v)) return; const c = Core.sellGear(S, +v); if (c) { SFX.coin(); note(`+${fmt(c)}コイン`); } },
  equip: (v, f) => { if (Core.equip(S, v, +f)) SFX.plant(); }, strip: v => Core.strip(S, +v), best: () => { Core.best(S, party()); SFX.love(); note('装備を着けた'); },
  join: v => { const P = party(); if (P.includes(v)) S.party = P.filter(x => x !== v); else if (P.length < Core.partyMax(S)) P.push(v); else note(`いま連れていけるのは${Core.partyMax(S)}匹まで`); },
  bag: v => { bag[v] = (bag[v] || 0) + 1; }, unbag: v => { bag[v]--; },
  leave: v => { if (!Core.leave(S, +v, party(), bag)) return; bag = {}; sheet = null; SFX.up(); evq = []; sayS = `${AREAS[+v].name}に着いた。進む道を選ぶ`; sync(); if (view !== 'adv') setView('adv'); else { setBg(); seeds(); } },
  move: v => { if (evq.length) return; const e = Core.go(S, v); if (e) { evq = [{ k: 'walk' }, e]; evT = 0; } },
  cmd: v => { if (evq.length) return; evq = Core.fight(S, v); evT = 0; if (v === 'guard') sayS = '身を守っている'; },
  eat: v => { if (evq.length) return; evq = [{ k: 'ate', id: v }, ...Core.eat(S, v)]; evT = 0; sheet = null; },
  back: () => { if (evq.length || !ask('back')) return; const e = Core.back(S); if (e) evq = [{ k: 'home', ...e }]; evT = 0; },
  brush: v => brush(S.buns.find(b => b.id === v)),
  feed: (v, f) => { const b = S.buns.find(b => b.id === v), r = Core.feed(S, b, f), a = actor(b); if (!r) return; SFX.love(); a.eat = 1.2; for (let k = 0; k < (r.like ? 6 : 2); k++) add('h', a.x + (R() - .5) * 26, a.y - 40 - R() * 10, { vy: -24, life: 1.2 }); if (r.up) note(`${by(BUNS, v).name}と、もっとなかよくなった`); },
};
function brush(b) { const n = Core.brush(S, b), a = actor(b); if (!n) return; SFX.love(); text(a.x, a.y - 52, `もふ毛 +${n}`); for (let k = 0; k < 10; k++) add('d', a.x + (R() - .5) * 24, a.y - 14, { vx: (R() - .5) * 60, vy: -30 - R() * 40, g: 60, col: '#fff', r: 4, life: .9 }); }

/* ---- 指・マウス・キー ---- */
const at = e => [(e.clientX - L.ox) / L.s, (e.clientY - L.oy) / L.s], plotAt = (x, y) => L.plots.findIndex(p => x >= p.x - 4 && x <= p.x + p.w + 4 && y >= p.y - 4 && y <= p.y + p.h + 4);
let drag = null, tap = null;
function tapPlot(i) { const w = Core.what(S, i); if (w === 'open') return askOpen(); if (!w) { const o = S.plots[i]; if (o?.c) { note(`${crop(o.c).name}：あと${dur(Core.left(S, o))}で収穫`); } else if (!o) note('手前の空き地から順に広げられる'); return; } act(i, w); return w; }
$('cv').onpointerdown = e => {
  tap = null; cur = -1; if (view === 'town') { const [x, y] = at(e), b = BIZ.find(b => { const [X, Y, k] = L.town[b.id]; return Math.abs(x - X) < 80 * k && y < Y + 12 && y > Y - 146 * k; }); if (b) tap = () => go(b.id); return; }
  if (view === 'vil') { const [x, y] = at(e), b = BUILDS.find(b => { const [X, Y, k] = L.vil[b.id]; return Math.abs(x - X) < 84 * k && y < Y + 14 && y > Y - 130 * k; }); if (b) tap = () => go('vb', b.id); return; }
  if (view === 'adv') { if (scene) { evT = Math.min(evT, .02); return; } const [x, y] = at(e), i = L.map.findIndex(([X, Y]) => Math.abs(x - X) < 64 && y > Y - 50 && y < Y + 84); if (i >= 0) tap = () => A2.area(i); return; }
  const [x, y] = at(e), i = plotAt(x, y), w = i >= 0 && Core.what(S, i);
  const near = S.buns.filter(home).map(b => [b, actor(b)]).filter(([, a]) => Math.abs(a.x - x) < 20 && y < a.y + 8 && y > a.y - 50).sort((p, q) => q[1].y - p[1].y)[0];
  if (near && !(w && w !== 'open')) { const [b] = near; if (b.wool >= 1) { brush(b); hud(); save(); } else tap = () => go('one', b.id); return; }
  if (i < 0) return; if (w === 'open') { tap = askOpen; return; } const k = tapPlot(i); if (S.plots[i]) { drag = { k: k === 'plant' ? ['plant'] : ['water', 'harvest'], last: i, x, y }; try { $('cv').setPointerCapture(e.pointerId); } catch { } }
};
$('cv').onclick = () => { const f = tap; tap = null; f?.(); };
$('cv').onpointermove = e => { if (!drag) return; const [x, y] = at(e), n = Math.ceil(Math.hypot(x - drag.x, y - drag.y) / 20) || 1, [X, Y] = [drag.x, drag.y]; for (let q = 1; q <= n && drag; q++) { const i = plotAt(X + (x - X) * q / n, Y + (y - Y) * q / n); if (i < 0 || i === drag.last) continue; drag.last = i; const w = Core.what(S, i); if (drag.k.includes(w) && !act(i, w)) drag = null; } if (drag) { drag.x = x; drag.y = y; } };
$('cv').onpointerup = $('cv').onpointercancel = () => { if (drag) save(); drag = null; };
$('cv').onkeydown = e => { if (view !== 'farm') return; const m = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -L.cols, ArrowDown: L.cols }[e.key]; if (m) { const n = cur < 0 ? 0 : cur + m; if (n >= 0 && n < L.plots.length) cur = n; e.preventDefault(); } else if ((e.key === 'Enter' || e.key === ' ') && cur >= 0) { e.preventDefault(); tapPlot(cur); save(); } };
$('cats').onclick = e => { const b = e.target.closest('button'); if (b) { cat = b.dataset.cat; if (crop(S.seed).g !== cat) { const a = (cat === 'rare' ? RARE.filter(c => S.seeds[c.id] > 0) : CROPS.filter(c => c.g === cat && c.lv <= S.lv)), c = a.find(c => c.id === used[cat]) || a.filter(c => c.cost <= S.coin).pop() || a[0]; if (c) S.seed = c.id; } seeds(1); see(); hud(); save(); $('cats').querySelector(`[data-cat=${cat}]`).focus({ preventScroll: true }); } };
$('seeds').onclick = e => { const b = e.target.closest('[data-seed]'); if (!b) return; const c = crop(b.dataset.seed); if (c.lv > S.lv) return note(`${c.name}はレベル${c.lv}でまける。種は${fmt(c.cost)}コイン`); S.seed = used[c.g] = c.id; seeds(); hud(); save(); $('seeds').querySelector(`[data-seed=${c.id}]`).focus({ preventScroll: true }); note(`${c.name}：${dur(c.time)}で育つ・1つ${c.sell}コイン`); };
document.addEventListener('click', e => { const v = e.target.closest('[data-view]'); if (v) { setView(v.dataset.view); return $('nav').querySelector(`[data-view=${view}]`).focus({ preventScroll: true }); } const o = e.target.closest('[data-open]'); if (o) { if (o.dataset.open === 'area') bag = {}; return go(o.dataset.open, o.dataset.v); } const b = e.target.closest('[data-a]'); if (b) { if (sure !== b.dataset.a + (b.dataset.v || '')) sure = null; A2[b.dataset.a](b.dataset.v, b.dataset.f); hud(); draw2(); save(); } });
$('shX').onclick = () => { sheet = null; draw2(); }; $('sheet').onclose = () => { if (!$('sheet').open) sheet = null; }; $('sheet').onclick = e => { if (e.target === $('sheet')) { sheet = null; draw2(); } };
$('quest').onclick = () => { const r = Core.claim(S); if (r) { SFX.coin(); note(r < 0 ? '技ポイント +1' : `ごほうび +${fmt(r)}コイン`); if (r > 0 && S.q === QUESTS.length) note('すべての目標を達成した！ これからは、くり返し目標で技ポイントがもらえる', 1); hud(); save(); return; } const q = Core.goal(S); if (!q || !canGo(q.k)) return; const [v, p, a] = qgo(q.k); if (a === 'rare' && S.know && Object.keys(S.know).length) cat = 'rare'; if (v) setView(v); if (p) go(p, a); };
const sndB = () => {
  const m = S.snd ? S.mus ? 0 : 1 : 2, p = 'currentColor', st = `fill="none" stroke="${p}" stroke-width="2.200" stroke-linecap="round"`;
  $('bSnd').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">` + (m === 0 ? `<path d="M9 18V6l11-2.500V15.500" ${st} stroke-linejoin="round"/><ellipse cx="6.500" cy="18" rx="3.500" ry="2.800" fill="${p}"/><ellipse cx="17.500" cy="15.500" rx="3.500" ry="2.800" fill="${p}"/>` : `<path d="M3 9v6h4l6 5V4L7 9z" fill="${p}"/><path d="${m === 1 ? 'M16 8.500q3 3.500 0 7M18.500 6q5 6 0 12' : 'M16.500 9.500l5 5M21.500 9.500l-5 5'}" ${st}/>`) + '</svg>';
  $('bSnd').setAttribute('aria-label', '音：' + ['音楽と効果音', '効果音だけ', '音なし'][m]); return m;
};
$('bSnd').onclick = () => { const m = (sndB() + 1) % 3; S.snd = m < 2; S.mus = m === 0; sndB(); music(); SFX.coin(); note(['音楽と効果音', '効果音だけ', '音なし'][m]); save(); };
for (const k of ['pointerup', 'keydown']) addEventListener(k, e => { if (!BGM.on && !e.target.closest?.('#bSnd')) music(); }, true);

/* ---- 探検：起きたことを1つずつ見せる ---- */
function sync() { const T = S.trip; scene = T ? { a: T.a, step: T.step, who: T.who.map(w => ({ ...w, sh: w.hp, G: gearOf(w.id), hit: 0, act: 0 })), foe: T.foe && { ...T.foe, sh: T.foe.hp }, hit: 0, walk: 0 } : null; }
const at2 = id => { const i = scene.who.findIndex(w => w.id === id); return [scene.who[i], ...L.team[i]]; };
function pops(got) { got.forEach(([k, n], i) => { const [x, y] = L.foe; add('i', x - 20 + i * 34, y - 40, { id: k === 'gear' ? n.g : k, vy: -110, g: 130, life: 1.5 }); }); }
function play(e) {
  const F = L.foe, nm = id => by(BUNS, id).name;
  if (e.k === 'walk') { scene.walk = .85; scene.step++; sayS = '先へ進んでいる'; SFX.plant(); return .85; }
  if (e.k === 'foe' || e.k === 'boss') { scene.foe = { ...S.trip.foe, sh: S.trip.foe.hp }; sayS = `${scene.foe.name}が現れた`; SFX.no(); return .5; }
  if (e.k === 'gather' || e.k === 'chest') { sayS = (e.k === 'chest' ? '宝箱を見つけた。' : '') + (e.got.length ? lootS(e.got) + 'を拾った' : '何も見つからなかった'); pops(e.got); SFX.harvest(); return .5; }
  if (e.k === 'rest') { sayS = '静かな場所で休み、体力が回復した'; S.trip.who.forEach((w, i) => { const s = scene.who[i], d = w.hp - s.hp; if (d > 0) text(L.team[i][0], L.team[i][1] - 90, '+' + d, '#37784a'); s.hp = w.hp; }); SFX.love(); return .5; }
  if (e.k === 'trap') { sayS = 'とげのある草にぶつかった'; for (const [id, d] of e.hit) { const [w, x, y] = at2(id); w.hp -= d; w.hit = .4; text(x, y - 90, '-' + d, '#c03a55'); } SFX.no(); return .5; }
  if (e.k === 'hit') { const [w] = at2(e.id); w.act = .3; scene.hit = .25; scene.foe.hp = Math.max(0, scene.foe.hp - e.d); text(F[0] + (R() - .5) * 40, F[1] - (scene.foe.boss ? 150 : 100), (e.cr ? '会心 ' : '') + e.d, e.cr ? '#d9486e' : '#5d4256'); sayS = `${nm(e.id)}の攻撃`; SFX.hit(); return .36; }
  if (e.k === 'hurt') { const [w, x, y] = at2(e.id); w.hp = Math.max(0, w.hp - e.d); w.hit = .4; scene.act = .3; text(x, y - 90, '-' + e.d, '#c03a55'); sayS = e.down ? `${nm(e.id)}が倒れた` : `${nm(e.id)}が攻撃を受けた`; SFX.hurt(); return .45; }
  if (e.k === 'heal') { const [w, x, y] = at2(e.id); w.hp = Math.min(w.max, w.hp + e.d); text(x, y - 90, '+' + e.d, '#37784a'); SFX.water(); return .3; }
  if (e.k === 'ate') { sayS = `${item(e.id).name}をみんなで食べた`; SFX.love(); return .5; }
  if (e.k === 'noRun') { sayS = '逃げられなかった'; return .5; } if (e.k === 'ran') { scene.foe = null; sayS = 'うまく逃げた'; SFX.plant(); return .4; }
  if (e.k === 'win') { scene.foe = null; sayS = `${e.name}を追いはらった。` + (e.got.length ? lootS(e.got) + 'を拾った' : ''); if (e.ups.length) note(`${e.ups.map(nm).join('・')}の冒険レベルが上がった`); pops(e.got); if (e.boss) SFX.up(); else SFX.coin(); return e.boss ? 1.8 : .7; }
  if (e.k === 'lose') { sayS = '全員が倒れた'; SFX.no(); evq.push({ ...e, k: 'home' }); return 1.4; }
  if (e.k === 'home') { sheet = ['result']; trail = []; if (e.up) levelUp(e.up); return .1; }
  return .2;
}
function trip(dt) {
  if (scene) { for (const w of scene.who) { w.sh += (w.hp - w.sh) * Math.min(1, dt * 9); w.hit = Math.max(0, w.hit - dt); w.act = Math.max(0, w.act - dt); } const f = scene.foe; if (f) f.sh += (f.hp - f.sh) * Math.min(1, dt * 9); for (const k of ['hit', 'walk', 'act']) scene[k] = Math.max(0, (scene[k] || 0) - dt); }
  if (evT > 0) { evT -= dt; if (evT > 0) return; if (!evq.length) { const w = scene; sync(); if (w && !scene) { sayS = ''; setBg(); fx = []; if (view === 'adv') seeds(); draw2(); } save(); return hud(); } }
  if (evq.length) { evT = play(evq.shift()); if (view === 'adv') tray(); }
}
const pill = (c, x, y, w, t, col = '#fffaf5', k = '#5d4256') => { rr(c, col, x - w / 2, y - 11, w, 22, 11); c.fillStyle = k; c.font = '400 13px "Mochiy Pop One",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, x, y + 1, w - 10); };
const hpBar = (c, x, y, w, v, m, k) => { rr(c, '#fffaf5', x - w / 2 - 2, y - 2, w + 4, 11, 5.5); rr(c, '#e3d3dc', x - w / 2, y, w, 7, 3.5); if (v > .5) rr(c, k || (v / m > .5 ? '#6fc27a' : v / m > .25 ? '#f2b03e' : '#e5537a'), x - w / 2, y, Math.max(7, w * v / m), 7, 3.5); };
function advFrame(c) {
  if (!scene) {
    AREAS.forEach((a, i) => { const [x, y] = L.map[i], op = Core.areaOpen(S, i); c.save(); c.translate(x, y); if (op && !S.boss[i] && !calm) { const k = 1 + Math.sin(T * 3) * .025; c.scale(k, k); } medal(c, i, op); c.restore(); if (S.boss[i]) { c.save(); c.translate(x + 34, y - 32); star(c, 0, 0, 15, '#fffaf5'); star(c, 0, 0, 11, '#ffc83e'); c.restore(); } pill(c, x, y + 50, 128, a.name); rr(c, '#fffaf5', x - 52, y + 62, 104, 21, 10); c.fillStyle = '#5d4256'; c.font = '400 13px "Mochiy Pop One",sans-serif'; { const lk = !op; if (lk) c.fillText('Lv' + a.lv, x - 30, y + 73, 34); mini(c, 'coin', x + (lk ? 0 : -24), y + 72.5, .17); c.fillText(fmt(a.cost), x + (lk ? 29 : 8), y + 73, 42); } });
    return over(c);
  }
  const w8 = scene.walk > 0, by0 = L.wide ? 24 : 36, n = TRIP_LEN, x0 = L.W / 2 - (n - 1) * 15; rr(c, '#fffaf5e0', x0 - 20, by0 - 14, (n - 1) * 30 + 40, 28, 14); for (let i = 1; i <= n; i++) { const x = x0 + (i - 1) * 30, on = i <= scene.step; if (i === n) mini(c, 'boss', x, by0, .25); else { c.fillStyle = on ? '#8f7bc8' : '#e3d3dc'; ell(c, x, by0, 6, 6); } if (i === scene.step) { c.fillStyle = '#ffb27f'; ell(c, x, by0, 9, 9); c.fillStyle = '#fff'; ell(c, x, by0, 3.5, 3.5); } }
  const f = scene.foe; if (f) { const [x, y] = L.foe, z = f.boss ? 1.18 : 1.4; c.save(); c.translate(x - (scene.act > 0 ? 26 : 0) + (scene.hit > 0 && !calm ? Math.sin(T * 60) * 4 : 0), y); c.scale(z, z); foeArt(c, f, calm ? 0 : T, scene.hit > 0); c.restore(); }
  scene.who.map((w, i) => [w, ...L.team[i]]).sort((a, b) => a[2] - b[2]).forEach(([w, x, y]) => { const down = w.sh < .5 && w.hp <= 0; c.save(); c.translate(x + (w.act > 0 ? 22 : 0) - (w.hit > 0 ? 7 : 0), y); c.scale(1.62, 1.62); if (down) c.globalAlpha = .6; heroArt(c, w.id, w.G, { down, hop: down || calm ? 0 : w8 ? Math.abs(Math.sin(T * 9 + x)) * 8 : 0, eat: down || w.hit > 0, swing: w.act > 0 ? 1 : 0, blink: (T + x) % 3.4 < .13 }); c.restore(); });
  scene.who.forEach((w, i) => { const [x, y] = L.team[i]; hpBar(c, x, y + 6, 58, w.sh, w.max); }); if (f) { const [x, y] = L.foe; const k = Math.max(1, .92 / L.s); c.save(); c.translate(Math.min(x, L.W + L.ox / L.s - 88 * k), y + 8); c.scale(k, k); pill(c, 0, 12, 168, f.name); hpBar(c, 0, 28, 120, f.sh, f.max, '#e5537a'); c.restore(); }
  over(c);
}
function vilFrame(c) {
  const z = [], bang = []; for (const b of BUILDS) { const [x, y, k] = L.vil[b.id], n = Core.vl(S, b.id), q = k * (.88 + n * .024); z.push([y, () => { c.save(); c.translate(x, y); c.scale(n ? q : k, n ? q : k); if (n) { VIL[b.id](c, calm ? 0 : T, n); if (n > 1) rankArt(c, Math.min(n, 4)); } else lotArt(c, b, S); c.restore(); }]); if (Core.canBuild(S, b.id)) bang.push([x + 66 * k, y - 112 * k]); }
  for (const w of folk) z.push([w.y, () => walker(c, w)]); z.sort((a, b) => a[0] - b[0]).forEach(a => a[1]()); bangs(c, bang); over(c);
}
const bangs = (c, a) => { for (const [X, y] of a) { const Y = y + (calm ? 0 : Math.sin(T * 4) * 2); c.fillStyle = '#d9486e'; ell(c, X, Y, 11, 11); c.fillStyle = '#fff'; c.font = '400 15px "Mochiy Pop One",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', X, Y + 1); } };

/* ---- 1コマごとの描画 ---- */
function frame(c) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(bg, 0, 0); world(c);
  if (bow > 0) { c.globalAlpha = Math.min(1, bow / 2) * .5; ['#ff9fb0', '#ffc98f', '#fff0a0', '#b5e8b0', '#a5d8f5', '#cdb8f5'].forEach((k, i) => stroke(c, k, 5, c => c.arc(L.W / 2, L.house[1] + 30, 150 - i * 5, Math.PI * 1.08, Math.PI * 1.92))); c.globalAlpha = 1; }
  T0 = T; if (view === 'town') return townFrame(c); if (view === 'vil') return vilFrame(c); if (view === 'adv') return advFrame(c);
  for (let i = 0; i < L.plots.length; i++) plotArt(c, i);
  const z = []; for (const id of S.deco) { const [x, y] = L.deco[id]; z.push([id === 'pond' ? y - 14 : y, () => { c.save(); c.translate(x, y); DECO[id](c, calm ? 0 : T); c.restore(); }]); }
  machArt(c, z); for (let i = 0; i < S.plots.length; i++) z.push([L.plots[i].y + L.ph - 12, () => cropArt(c, i)]);
  for (const b of S.buns.filter(home)) { const a = actor(b), d = by(BUNS, b.id); z.push([a.y, () => { c.save(); c.translate(a.x, a.y); bunArt(c, d, { hop: a.hop, dir: a.dir, wool: b.wool, eat: a.eat > 0, blink: a.free === 'nap' || (T + a.ph % 3) % 3.7 < .13 }); c.restore(); const say = b.wool >= 1 ? 'wool' : b.tum < 1 ? 'carrot' : null; if (say) { const y = a.y - 62 - a.hop; c.fillStyle = '#fff'; ell(c, a.x + 14, y, 11, 10); poly(c, c => { c.moveTo(a.x + 6, y + 6); c.lineTo(a.x + 5, y + 15); c.lineTo(a.x + 14, y + 8); }); c.save(); c.translate(a.x + 6, y - 8); c.scale(.16, .16); ICON[say](c); c.restore(); } }]); }
  z.sort((a, b) => a[0] - b[0]).forEach(a => a[1]()); for (let i = 0; i < S.plots.length; i++) signArt(c, i);
  over(c);
}
function over(c) {
  for (const p of fx) { const k = 1 - p.t / p.life; c.globalAlpha = Math.min(1, k * 2.5); if (p.k === 'd') { c.fillStyle = p.col; ell(c, p.x, p.y, p.r || 2.4, p.r || 3); } if (p.k === 'i') { c.save(); c.translate(p.x - 13, p.y - 13); c.scale(.26, .26); ICON[p.id](c); c.restore(); } if (p.k === 't') { c.font = '400 17px "Mochiy Pop One",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = '#fffaf5'; c.strokeText(p.s, p.x, p.y); c.fillStyle = p.col; c.fillText(p.s, p.x, p.y); } if (p.k === 'h') { c.fillStyle = '#f0668f'; poly(c, c => { const { x, y } = p; c.moveTo(x, y + 6); c.bezierCurveTo(x - 11, y - 2, x - 5, y - 9, x, y - 3); c.bezierCurveTo(x + 5, y - 9, x + 11, y - 2, x, y + 6); }); } if (p.k === 's') { c.fillStyle = '#fff3a8'; for (const a of [0, Math.PI / 2]) ell(c, p.x, p.y, 1.6, 6 * k + 2, a); } c.globalAlpha = 1; }
  if (night.matches) { c.setTransform(L.d, 0, 0, L.d, 0, 0); c.fillStyle = '#1a14382a'; c.fillRect(0, 0, L.w, L.h); }
  if (rain > 0) { c.setTransform(L.d, 0, 0, L.d, 0, 0); c.fillStyle = '#5f8fb51f'; c.fillRect(0, 0, L.w, L.h); if (!calm) stroke(c, '#ffffffa0', 1.6, c => { for (let i = 0; i < 70; i++) { const x = (i * 97.3 + T * 40) % L.w, y = (i * 53.7 + T * 620) % L.h; c.moveTo(x, y); c.lineTo(x - 2, y + 13); } }); }
}
/* ---- 商店街 ---- */
function townFrame(c) {
  const z = [], bang = []; for (const b of BIZ) { const [x, y, k] = L.town[b.id], o = S.biz[b.id]; z.push([y, () => { c.save(); c.translate(x, y); c.scale(k, k); if (o) { SHOP[b.id](c, calm ? 0 : T, S); rankArt(c, o.rank); } else lotArt(c, b, S); c.restore(); }]); if (o && Core.todo(S, b.id)) bang.push([x + 62 * k, y - 140 * k]); }
  for (const w of folk) z.push([w.y, () => walker(c, w)]); z.sort((a, b) => a[0] - b[0]).forEach(a => a[1]());
  bangs(c, bang); over(c);
}
const edge = k => k < 0 ? -L.ox / L.s - 30 : L.W + L.ox / L.s + 30;
function moveFolk(dt) {
  const vl = view === 'vil', open = vl ? [] : BIZ.filter(b => S.biz[b.id] && b.id !== 'net'), rows = vl ? [...new Set(BUILDS.map(b => L.vil[b.id][1] + 24))] : L.roads;
  if (folk.length < (vl ? Math.min(18, 2 + Core.pop(S) / 3) : 3 + open.length * 2) && R() < dt * .8) { const k = R() < .5 ? -1 : 1, b = open.length ? open[R() * open.length | 0].id : null, row = b ? L.wide ? 0 : BIZ.findIndex(x => x.id === b) / 2 | 0 : R() * rows.length | 0; folk.push({ who: anyBreed(), x: edge(k), y: rows[row] - 14 + R() * (vl ? 20 : 32), dir: -k, end: edge(-k), stop: b ? L.town[b][0] + (R() - .5) * 70 : null, shop: b, wait: 1.5 + R() * 2.5, ph: R() * 6, go: 1, v: 28 + R() * 16 }); }
  for (const w of folk) { if (w.stop !== null && (w.x - w.stop) * w.dir >= 0) { w.go = 0; w.wait -= dt; if (w.wait <= 0) { w.stop = null; w.go = 1; } } else { w.go = 1; w.ph += dt * 8; w.x += w.dir * w.v * dt; } }
  folk = folk.filter(w => (w.end - w.x) * w.dir > 0);
}
// 商売で起きたことを画面に出す
function news() {
  for (const e of Core.ev.splice(0)) {
    if (e.k === 'cart') { cartT = 3.4; if (e.coin2) note(`提携先へ届けた。+${fmt(e.coin2)}コイン`); levelUp(e.up); continue; }
    if (e.k === 'post') { note(`注文を届けた。+${fmt(e.coin)}コイン`); continue; }
    if (e.k === 'auto') {
      if (e.job !== 'water') { const a = mPos(e.job), p = L.plots[e.i]; a.tx = p.x + p.w / 2; a.ty = p.y + p.h - 2; a.w = 0; }
      if (view === 'farm') { const [x, y] = mid(e.i); if (e.job === 'reap') { for (let k = 0; k < 2; k++) add('i', x + (k - .5) * 34, y - 8, { id: e.h.id, vy: -110, g: 200, life: .7 }); text(x, y - 30, '+' + e.h.n, e.h.gold ? '#a8620a' : '#3f6b3f'); } if (e.job === 'water') for (let k = 0; k < 8; k++) add('d', x - 40, y + 4, { vx: 20 + R() * 90, vy: -70 - R() * 30, g: 260, col: '#6cc3ee', life: .5 }); }
      levelUp(e.up); continue;
    }
    const at = view === 'town' && L.town[e.k === 'serve' ? 'cook' : e.k === 'shelf' ? 'stall' : e.k === 'dish' ? 'cook' : e.k === 'give' ? 'part' : e.k === 'sent' ? 'net' : e.k];
    if (e.up) levelUp(e.up);
    if (at) { const [x, y, k] = at; if (e.k === 'give') text(x, y - 120 * k, `納品 +${fmt(e.coin)}`, '#a8620a'); if (e.k === 'sent') text(x, y - 104 * k, '発送した', '#37784a'); if (e.k === 'dish') text(x, y - 130 * k, `料理を出した +${e.n}`, '#37784a'); if (e.k === 'shelf') text(x, y - 118 * k, `並べた +${e.n}`, '#37784a'); if (e.k === 'stall') { text(x, y - 96 * k, `+${fmt(e.coin)}`, '#a8620a'); add('i', x, y - 60 * k, { id: e.id, vy: -90, g: 160, life: .8 }); const w = folk.find(w => w.shop === 'stall' && !w.go && !w.bag); if (w) w.bag = e.id; } if (e.k === 'serve') { text(x, y - 96 * k, `+${fmt(e.coin)}`, '#a8620a'); add('i', x, y - 60 * k, { id: e.id, vy: -90, g: 160, life: .8 }); } if (e.k === 'cook') text(x, y - 120 * k, '+3', '#b0452f'); if (e.k === 'net') text(x, y - 120 * k, `+${fmt(e.coin)}`, '#a8620a'); }
    if (e.k === 'meet') note(`はじめてのお客さん：${by(BREEDS, e.id).name}`);
    if (e.k === 'cook') { note(`${item(e.id).name}が3皿できた`); SFX.love(); } if (e.k === 'net') { note(`${item(e.id).name}の箱が届いた。+${fmt(e.coin)}コイン`); SFX.coin(); }
  }
}
function setView(v) { view = v; folk = []; fx = []; drag = null; cur = -1; if (L) layout(); $('cv').setAttribute('aria-label', v === 'town' ? '商店街。お店は下のボタンから開ける。' : v === 'vil' ? '村。施設は下のボタンから開ける。' : v === 'adv' ? '探検。行き先と行動は下のボタンで選ぶ。' : '農場。矢印キーで畑を選び、エンターキーで種まき・水やり・収穫をする。'); navB(); seeds(); if (v === 'farm') see(); hud(); }
let last = 0, slow = 0, sv = 0;
function step(dt) {
  if (L && L.rows !== farmRows()) layout();
  T += dt; if (sure && T > sureT) { sure = null; hud(); if (sheet) draw2(); } Core.advance(S, dt); if (rain <= 0) rainNext -= dt; if (rainNext <= 0) { rain = 12; rainNext = 160 + R() * 120; note('雨が降ってきた。畑がうるおう'); BGM.rain(1); }
  if (rain > 0) { rain -= dt; for (const o of S.plots) if (o.c && o.p < 1) o.wet = Math.max(o.wet, .3); if (rain <= 0) { bow = 12; BGM.rain(0); } } if (bow > 0) bow -= dt;
  if (view === 'town' || view === 'vil') moveFolk(dt); news();
  moveMach(dt); trip(dt); mute = view !== 'farm'; for (const b of S.buns) if (home(b)) moveBun(b, dt); mute = false; for (const p of fx) { p.t += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; } fx = fx.filter(p => p.t < p.life);
  if ((slow += dt) > .5) { slow = 0; hud(); if (sheet) draw2(); } if ((sv += dt) > 5) { sv = 0; save(); }
}
function loop(t) { let dt = (t - last) / 1000 || 0; last = t; if (dt > 1) { Core.absent(S, dt - 1); dt = 1; } step(dt); frame($('cv').getContext('2d')); requestAnimationFrame(loop); }

/* ---- トップ画面：続きから・最初から ---- */
const OLD_KEY = KEY + '-old', readOld = () => { try { return JSON.parse(localStorage.getItem(OLD_KEY)); } catch { return null; } };
const farmS = r => `Lv${r.lv || 1}・${short(Math.floor(r.coin || 0))}コイン`;
function title() {
  const good = r => r?.v === 1 ? r : null, raw = good(read()), old = good(readOld()), top = $('top'), cv = $('topC'), rest = [...document.body.children].filter(e => e !== top && e.tagName !== 'SCRIPT'); let on = true;
  const draw = t => { if (!on) return; const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); titleArt(c, w, h, calm ? 1.3 : t / 1000); if (night.matches) { c.fillStyle = '#1a143838'; c.fillRect(0, 0, w, h); } requestAnimationFrame(draw); };
  const play = (r, isNew) => { on = false; top.hidden = true; rest.forEach(e => { e.inert = false; }); begin(r); if (isNew) { if (raw) { S.snd = raw.snd !== false; S.mus = raw.mus !== false; sndB(); } save(); } music(); $('cv').focus({ preventScroll: true }); };
  const menu = () => {
    $('topB').innerHTML = raw ? `<button class="go" data-t="cont">続きから<small>${farmS(raw)}</small></button><button data-t="ask">最初から<small>新しい農場をつくる</small></button>${old ? `<button class="sub" data-t="old">前の農場と入れかえる（Lv${old.lv || 1}）</button>` : ''}` : `<button class="go" data-t="new">はじめる<small>新しい農場をつくる</small></button>${old ? `<button class="sub" data-t="old">前の農場で遊ぶ（Lv${old.lv || 1}）</button>` : ''}`;
  };
  const sureNew = () => { $('topB').innerHTML = `<div class="box" role="alertdialog" aria-labelledby="topQ"><h2 id="topQ">新しい農場を始めますか？</h2><p>いまの農場（${farmS(raw)}）は、「前の農場」としてトップ画面に残る。</p>${old ? `<p><strong>残せるのは1つだけ。いま残してある前の農場（${farmS(old)}）は消える。</strong></p>` : ''}<div><button data-t="back">やめる</button><button class="go" data-t="new">最初から始める</button></div></div>`; $('topB').querySelector('[data-t=back]').focus({ preventScroll: true }); };
  // いまの農場を控えに移せたときだけ、別の農場へ進む
  const keep = () => { if (!raw) return true; try { const s = JSON.stringify(raw); localStorage.setItem(OLD_KEY, s); return localStorage.getItem(OLD_KEY) === s; } catch { return false; } };
  const fail = () => { menu(); $('topB').insertAdjacentHTML('beforeend', '<p class="err" role="alert">いまの農場を残せなかったため、中止した。</p>'); };
  $('topB').onclick = e => {
    const a = e.target.closest('[data-t]')?.dataset.t; if (!a) return;
    if (a === 'cont') play(raw); if (a === 'ask') sureNew(); if (a === 'back') { menu(); $('topB').querySelector('button').focus({ preventScroll: true }); }
    if (a === 'new') keep() ? play(null, 1) : fail(); if (a === 'old') { if (!keep()) return fail(); play(old); if (!raw) try { localStorage.removeItem(OLD_KEY); } catch { } save(); }
  };
  $('topT').innerHTML = [...'うさファーム'].map((s, i) => `<span style="--i:${i}">${s}</span>`).join(''); rest.forEach(e => { e.inert = true; }); menu(); top.hidden = false; requestAnimationFrame(draw);
}
const start = d => d?.S ? begin(d.S) : title();
function begin(raw) {
  S = Core.load(raw, Date.now()); const away = S.away || 0; delete S.away;
  $('coinI').src = ico('coin'); cat = crop(S.seed).g; navB();
  if (S.trip) { sync(); sayS = S.trip.foe ? `${S.trip.foe.name}と戦っている` : '進む道を選ぶ'; view = 'adv'; navB(); }
  seeds(); hud(); sndB(); layout(); addEventListener('resize', layout); document.fonts?.ready.then(() => { layout(); if (view === 'farm') see(); });
  addEventListener('pagehide', save); document.addEventListener('visibilitychange', () => { if (document.hidden) save(); if (document.hidden || ac) music(); });
  const n = S.plots.filter(o => o.c && o.p >= 1).length, got = Core.ev.splice(0).reduce((a, e) => a + (e.coin || 0), 0); if (raw && away > 60) note('おかえり！' + (n ? `作物が${n}面で育っている。` : '') + (got ? `お店の売り上げは${fmt(got)}コイン。` : ''), 1);
  window.claude?.hot?.snapshot?.(() => ({ S: { ...S, t: Date.now() } })); requestAnimationFrame(t => { last = t; loop(t); });
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
if (location.hostname === '127.0.0.1') window.dbg = { get S() { return S; }, get L() { return L; }, step, rt, V, A2, setView, frame: () => frame($('cv').getContext('2d')), show: (...a) => go(...a), get scene() { return scene; }, get evq() { return evq; }, get folk() { return folk; }, get ac() { return ac; } };
}
