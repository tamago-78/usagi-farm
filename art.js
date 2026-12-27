/* うさファーム：絵（すべてcanvasの図形で描く） */
const TAU = Math.PI * 2;
const ell = (c, x, y, a, b, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); c.fill(); };
const poly = (c, f) => { c.beginPath(); f(c); c.closePath(); c.fill(); };
const stroke = (c, col, w, f) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); f(c); c.stroke(); };
const lg = (c, x, y, X, Y, ...s) => { const g = c.createLinearGradient(x, y, X, Y); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const leaf = (c, x, y, len, ang, col, w = .32) => { c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = col; poly(c, c => { c.moveTo(0, 0); c.bezierCurveTo(-len * w * 1.4, -len * .35, -len * w, -len * .85, 0, -len); c.bezierCurveTo(len * w, -len * .85, len * w * 1.4, -len * .35, 0, 0); }); c.restore(); };
const cres = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, .6, 5.2); c.arc(x + r * .45, y - r * .15, r * .78, 4.9, .95, true); c.fill(); };
const G1 = '#6fbf73', G2 = '#4f9f5f', G3 = '#a5dc8e';

/* 牧草：b＝葉の色、h＝穂の色、t＝穂の形 */
const HAY = {
  timothy1: { b: '#a5c257', d: '#86a53f', h: '#c7b25e', t: 'cat', r: '#e5735f' },
  timothy2: { b: '#86cb77', d: '#5fae5c', h: '#a9c76a', t: 'cat', r: '#f0a03c' },
  timothy3: { b: '#b7e394', d: '#92cc74', h: '#d3e6a4', t: 'soft', r: '#f29dbb' },
  italian: { b: '#9bd968', d: '#74bd4c', h: '#c5dc7c', t: 'spike', r: '#62bfe8' },
  oats: { b: '#c9c067', d: '#a99e48', h: '#f0cf7a', t: 'oat', r: '#c98f5f' },
  orchard: { b: '#74c2a2', d: '#4fa383', h: '#a8c9b0', t: 'clump', r: '#a78ce0' },
  bermuda: { b: '#c4dc84', d: '#a1bf60', h: '#9a8bb0', t: 'finger', r: '#5fae5c' },
  alfalfa: { b: '#69b96d', d: '#469653', h: '#a98be0', t: 'flower', r: '#ffd35e' },
  barley: { b: '#7ed36a', d: '#57b04c', h: '#d8e87c', t: 'spike', r: '#ffb27f' },
  klein: { b: '#8fd0a8', d: '#62ab84', h: '#d9a0b8', t: 'oat', r: '#ef7f9f' },
  gold: { b: '#f2cf62', d: '#d9a93e', h: '#fff0a8', t: 'cat', r: '#f0668f' },
};
// 穂を (0,0) から上向きに描く。k＝大きさ
function ear(c, o, k) {
  c.fillStyle = o.h; const l = '#ffffff70';
  if (o.t === 'cat') { c.beginPath(); c.roundRect(-2.6 * k, -14 * k, 5.2 * k, 15 * k, 2.6 * k); c.fill(); c.fillStyle = l; for (let i = 0; i < 5; i++) ell(c, (i % 2 ? 1 : -1) * k, (-2 - i * 2.4) * k, .8 * k, .8 * k); }
  if (o.t === 'soft') { ell(c, 0, -5 * k, 2 * k, 6 * k); }
  if (o.t === 'spike') for (let i = 0; i < 5; i++) leaf(c, 0, -i * 3 * k, 6 * k, i % 2 ? .6 : -.6, o.h, .3);
  if (o.t === 'oat') { stroke(c, o.d, .9 * k, c => { c.moveTo(0, 0); c.lineTo(0, -14 * k); for (const [y, x] of [[-3, 6], [-6, -6], [-9, 5], [-12, -4]]) { c.moveTo(0, y * k); c.lineTo(x * k, (y - 1) * k); } }); for (const [y, x] of [[-1, 6], [-4, -6], [-7, 5], [-10, -4], [-13, 1]]) { c.fillStyle = o.h; ell(c, x * k, y * k, 1.9 * k, 3.6 * k); } }
  if (o.t === 'clump') for (const [x, y] of [[0, -10], [-3, -5], [3, -4], [0, -1]]) ell(c, x * k, y * k, 3 * k, 3.2 * k);
  if (o.t === 'finger') stroke(c, o.h, 1.7 * k, c => { for (const a of [-1, -.5, 0, .5, 1]) { c.moveTo(0, 0); c.quadraticCurveTo(a * 5 * k, -7 * k, a * 9 * k, -9 * k + Math.abs(a) * 3 * k); } });
  if (o.t === 'flower') { for (const [x, y] of [[-2.4, -2], [2.4, -2], [-2.6, -5.5], [2.6, -5.5], [0, -8], [0, -4]]) ell(c, x * k, y * k, 2.6 * k, 2.4 * k); c.fillStyle = '#e3d3ff'; ell(c, 0, -5 * k, 1.2 * k, 1.2 * k); }
}
// 草の束：hは高さ、headsで穂を付ける
function tuft(c, o, h, w, heads, k = 1) {
  const A = [-1, -.7, -.42, -.15, .15, .42, .7, 1];
  A.forEach((a, i) => stroke(c, i % 2 ? o.d : o.b, 2.3 * k, c => { c.moveTo(a * 3 * k, 0); c.quadraticCurveTo(a * w * .4, -h * .6, a * w, -h * (1 - Math.abs(a) * .3)); }));
  if (o.t === 'flower') for (const [x, y, a] of [[-.5, .35, -.9], [.5, .4, .9], [-.6, .65, -.7], [.6, .7, .7], [0, .8, 0]]) leaf(c, x * w, -y * h, 8 * k, a, o.b, .6);
  if (heads) for (const [a, m] of [[-.55, .98], [0, 1.12], [.55, .96]]) { const x = a * w, y = -h * m; stroke(c, o.d, 1.5 * k, c => { c.moveTo(a * 3 * k, 0); c.quadraticCurveTo(a * w * .3, -h * .5, x, y); }); c.save(); c.translate(x, y); c.rotate(a * .55); ear(c, o, k); c.restore(); }
}
function bale(c, id) {
  const o = HAY[id]; c.save(); c.translate(50, 56); c.rotate(.12);
  c.save(); c.scale(1, -1); tuft(c, o, 32, 20, 0, 1.6); c.restore(); tuft(c, o, 36, 27, 1, 1.75);
  c.fillStyle = o.r; c.beginPath(); c.roundRect(-10, -5, 20, 9, 4); c.fill(); for (const k of [-1, 1]) { c.save(); c.translate(k * 3, 0); c.rotate(k * 1.35); leaf(c, 0, 0, 17, 0, o.r, .55); c.restore(); } c.fillStyle = '#ffffff80'; ell(c, 0, -.5, 3, 2.6); c.restore();
}
/* 作物の絵：100×100 */
const ICON = {
  ...Object.fromEntries(Object.keys(HAY).map(k => [k, c => bale(c, k)])),
  carrot(c, moon) {
    const [a, b, d, l] = moon ? ['#fff0a8', '#f2cf62', '#d9a93e', '#c9b3f2'] : ['#ffa45c', '#f4803a', '#d9652a', G1];
    c.save(); c.translate(54, 42); c.rotate(.55);
    for (const [r, n, k] of [[-.55, 30, l], [.5, 30, l], [0, 36, moon ? '#a78ce0' : G2]]) leaf(c, 0, -12, n, r, k, .28);
    c.fillStyle = lg(c, -18, 0, 18, 0, a, b); poly(c, c => { c.moveTo(-19, -8); c.bezierCurveTo(-17, -22, 17, -22, 19, -8); c.bezierCurveTo(19, 18, 7, 46, 0, 52); c.bezierCurveTo(-7, 46, -19, 18, -19, -8); });
    stroke(c, d, 2.6, c => { c.moveTo(-15, 2); c.lineTo(-5, 3); c.moveTo(14, 13); c.lineTo(5, 14); c.moveTo(-9, 24); c.lineTo(-3, 25); });
    stroke(c, '#fff9', 4, c => { c.moveTo(-10, -8); c.lineTo(-11, -4); }); if (moon) cres(c, 0, 8, 7, '#fffbe6'); c.restore();
  },
  moon(c) { ICON.carrot(c, 1); },
  berry(c) {
    c.fillStyle = lg(c, 26, 26, 74, 90, '#ff8a98', '#e2445f'); poly(c, c => { c.moveTo(50, 28); c.bezierCurveTo(80, 18, 94, 44, 78, 66); c.bezierCurveTo(68, 82, 58, 92, 50, 93); c.bezierCurveTo(42, 92, 32, 82, 22, 66); c.bezierCurveTo(6, 44, 20, 18, 50, 28); });
    c.fillStyle = '#ffe9a8'; for (const [x, y] of [[32, 48], [50, 46], [68, 48], [40, 62], [60, 62], [50, 76]]) ell(c, x, y, 2.2, 3.2);
    for (const r of [-1.7, -.95, 0, .95, 1.7]) leaf(c, 50, 30, 22, r, r ? G1 : G2, .32);
  },
  komatsuna(c) { for (const [a, n, k] of [[-.62, 62, G2], [.62, 62, G2], [-.3, 72, G1], [.3, 72, G1], [0, 78, '#83cd83']]) { c.save(); c.translate(50, 92); c.rotate(a); stroke(c, '#d8f0b4', 6, c => { c.moveTo(0, 0); c.lineTo(0, -n * .5); }); c.fillStyle = k; ell(c, 0, -n * .74, n * .2, n * .3); stroke(c, '#d8f0b4', 2.4, c => { c.moveTo(0, -n * .5); c.lineTo(0, -n * .92); }); c.restore(); } c.fillStyle = '#f0788f'; c.beginPath(); c.roundRect(38, 78, 24, 7, 3); c.fill(); },
  chingen(c) { for (const [x, a] of [[34, -.32], [66, .32], [50, 0]]) { c.save(); c.translate(x, 60); c.rotate(a); c.fillStyle = a ? G2 : '#69bb70'; ell(c, 0, -28, 17, 24); stroke(c, '#d3efc0', 2.4, c => { c.moveTo(0, -6); c.lineTo(0, -42); }); c.restore(); } c.fillStyle = lg(c, 26, 50, 74, 92, '#f4fce0', '#b9e0a0'); poly(c, c => { c.moveTo(34, 48); c.bezierCurveTo(14, 70, 26, 94, 50, 94); c.bezierCurveTo(74, 94, 86, 70, 66, 48); c.quadraticCurveTo(50, 60, 34, 48); }); stroke(c, '#9ccd86', 2.4, c => { c.moveTo(50, 90); c.lineTo(50, 60); c.moveTo(38, 88); c.quadraticCurveTo(30, 72, 37, 58); c.moveTo(62, 88); c.quadraticCurveTo(70, 72, 63, 58); }); },
  celery(c) { for (const [x, a] of [[34, -.2], [66, .2], [50, 0]]) { c.save(); c.translate(x, 92); c.rotate(a); c.fillStyle = a ? '#a7d98a' : '#c4eba4'; c.beginPath(); c.roundRect(-8, -58, 16, 58, 7); c.fill(); stroke(c, '#8cc573', 2, c => { c.moveTo(-2.500, -4); c.lineTo(-2.500, -52); c.moveTo(3, -4); c.lineTo(3, -52); }); for (const [b, n] of [[-.7, 24], [.7, 24], [0, 32]]) leaf(c, 0, -52, n, b, b ? G1 : G2, .5); c.restore(); } },
  broccoli(c) { c.fillStyle = '#b5e092'; poly(c, c => { c.moveTo(38, 52); c.lineTo(62, 52); c.lineTo(58, 90); c.quadraticCurveTo(50, 95, 42, 90); }); stroke(c, '#b5e092', 9, c => { c.moveTo(46, 72); c.lineTo(28, 54); c.moveTo(54, 72); c.lineTo(72, 54); }); c.fillStyle = '#3f8f55'; for (const [x, y, q] of [[24, 46, 17], [76, 46, 17], [50, 48, 20]]) ell(c, x, y, q, q * .9); c.fillStyle = '#58ab66'; for (const [x, y, q] of [[34, 30, 17], [66, 30, 17], [50, 24, 17], [50, 38, 15]]) ell(c, x, y, q, q * .9); c.fillStyle = '#82c884'; for (const [x, y] of [[30, 26], [46, 16], [62, 22], [70, 34], [44, 34], [22, 42], [56, 36]]) ell(c, x, y, 3, 2.6); },
  shiso(c) { c.save(); c.translate(50, 94); c.rotate(.18); for (const [a, q] of [[-.42, '#4f9f5f'], [.3, '#6fbf73']]) { c.save(); c.rotate(a); c.fillStyle = q; c.beginPath(); c.moveTo(0, -8); for (const k of [-1, 1]) for (let i = 0; i <= 9; i++) { const t = k < 0 ? i / 9 : 1 - i / 9, w = Math.sin(Math.PI * Math.pow(t, .62)) * 25 + 1; c.lineTo(k * w, -10 - t * 68); c.lineTo(k * (w - 3.500), -14 - t * 68); } c.closePath(); c.fill(); stroke(c, '#c6eab0', 2, c => { c.moveTo(0, 0); c.lineTo(0, -74); for (const y of [-26, -40, -54]) { c.moveTo(0, y); c.lineTo(-15, y - 11); c.moveTo(0, y); c.lineTo(15, y - 11); } }); c.restore(); } c.restore(); },
  apple(c) { c.fillStyle = lg(c, 20, 26, 80, 92, '#ff8b7e', '#dd3f4d'); poly(c, c => { c.moveTo(50, 34); c.bezierCurveTo(72, 20, 94, 36, 88, 62); c.bezierCurveTo(84, 84, 66, 96, 50, 88); c.bezierCurveTo(34, 96, 16, 84, 12, 62); c.bezierCurveTo(6, 36, 28, 20, 50, 34); }); c.fillStyle = '#ffffff70'; ell(c, 28, 50, 6, 11, .3); stroke(c, '#9a6a48', 4.500, c => { c.moveTo(50, 36); c.quadraticCurveTo(50, 22, 56, 14); }); leaf(c, 52, 26, 26, 1.2, G1, .4); },
  blueberry(c) { leaf(c, 50, 34, 32, -1.1, G2, .42); leaf(c, 50, 34, 32, 1.1, G1, .42); for (const [x, y, q] of [[32, 48, 21], [68, 48, 21], [50, 70, 23]]) { c.fillStyle = lg(c, x - q, y - q, x + q, y + q, '#8fa4ee', '#4a5bb5'); ell(c, x, y, q, q); c.fillStyle = '#3a478f'; for (let i = 0; i < 5; i++) leaf(c, x, y - 4, 9, i / 5 * TAU, '#3a478f', .4); c.fillStyle = '#ffffff60'; ell(c, x - q * .5, y - q * .3, 3.500, 5, .5); } },
  banana(c) { for (const [d, k, e] of [[14, '#efb53a', 0], [0, '#ffd85e', 1]]) { c.save(); c.translate(-d * .3, d); c.fillStyle = k; poly(c, c => { c.moveTo(70, 12); c.bezierCurveTo(78, 44, 62, 70, 18, 72); c.quadraticCurveTo(8, 72, 12, 62); c.bezierCurveTo(40, 58, 54, 42, 58, 14); }); if (e) stroke(c, '#fff0a8', 4, c => { c.moveTo(63, 28); c.bezierCurveTo(62, 46, 46, 60, 26, 65); }); c.fillStyle = '#8d6b3c'; ell(c, 13, 67, 4, 5); c.restore(); } c.fillStyle = '#8d6b3c'; c.beginPath(); c.roundRect(56, 5, 15, 13, 4); c.fill(); },
  papaya(c) { c.save(); c.translate(50, 54); c.rotate(.6); c.fillStyle = lg(c, -28, 0, 28, 0, '#f6c24f', '#8dbf62'); ell(c, 0, 0, 29, 43); c.fillStyle = '#ff9f5c'; ell(c, 0, 1, 23, 36); c.fillStyle = '#ffbf85'; ell(c, 0, 2, 13, 24); c.fillStyle = '#4b3f4a'; for (const [x, y] of [[0, -15], [-5, -7], [5, -5], [-2, 3], [5, 7], [-5, 11], [1, 17]]) ell(c, x, y, 3, 3.8); c.restore(); },
  rucola(c) { for (const [a, n, k] of [[-.6, 60, G2], [.6, 60, G2], [-.24, 72, G1], [.28, 74, '#83cd83']]) { c.save(); c.translate(50, 94); c.rotate(a); c.fillStyle = k; for (const [y, w] of [[.38, 8], [.56, 11], [.74, 13]]) for (const q of [-1, 1]) ell(c, q * w * .6, -n * y, w * .72, w * .5, q * -.5); ell(c, 0, -n * .9, 14, 13); c.beginPath(); c.roundRect(-4, -n * .9, 8, n * .6, 4); c.fill(); stroke(c, '#dff3c4', 2.6, c => { c.moveTo(0, 0); c.lineTo(0, -n * .95); }); c.restore(); } c.fillStyle = '#ffb27f'; c.beginPath(); c.roundRect(39, 80, 22, 7, 3); c.fill(); },
  basil(c) { stroke(c, '#7fbf77', 5, c => { c.moveTo(50, 95); c.lineTo(50, 34); }); for (const [y, n, a] of [[82, 40, 1.15], [62, 36, 1.05], [44, 28, .85]]) for (const q of [-1, 1]) { leaf(c, 50, y, n, q * a, q < 0 ? G2 : G1, .62); stroke(c, '#c6eab0', 1.8, c => { c.moveTo(50, y); c.lineTo(50 + q * Math.sin(a) * n * .75, y - Math.cos(a) * n * .75); }); } leaf(c, 50, 36, 26, 0, '#8bd08a', .62); c.fillStyle = '#fff'; for (const [x, y] of [[46, 12], [54, 10], [50, 18]]) ell(c, x, y, 3.4, 3.4); },
  pear(c) { c.fillStyle = lg(c, 22, 20, 78, 94, '#f0e08a', '#cdb14e'); ell(c, 50, 58, 36, 34); c.fillStyle = '#ffffff70'; ell(c, 31, 48, 6, 11, .4); c.fillStyle = '#a98a3a90'; for (const [x, y] of [[44, 44], [60, 40], [70, 58], [54, 60], [40, 70], [62, 76], [28, 64]]) ell(c, x, y, 1.6, 1.6); stroke(c, '#9a6a48', 4.5, c => { c.moveTo(50, 30); c.quadraticCurveTo(49, 18, 55, 9); }); leaf(c, 52, 22, 26, 1.2, G1, .42); },
  melon(c) { c.fillStyle = lg(c, 20, 24, 80, 94, '#c4e6a0', '#86bf78'); ell(c, 50, 58, 37, 35); c.save(); c.beginPath(); c.ellipse(50, 58, 37, 35, 0, 0, TAU); c.clip(); stroke(c, '#eef8d8', 2.4, c => { for (const x of [-26, -10, 8, 26]) { c.moveTo(50, 22); c.quadraticCurveTo(50 + x * 1.7, 58, 50 + x * .5, 96); } for (const y of [40, 56, 72]) { c.moveTo(10, y + 4); c.quadraticCurveTo(50, y - 8, 90, y + 4); } }); c.restore(); stroke(c, '#6fa35f', 5, c => { c.moveTo(50, 25); c.lineTo(50, 13); c.moveTo(38, 11); c.quadraticCurveTo(50, 15, 63, 9); }); },
  mango(c) { c.save(); c.translate(50, 56); c.rotate(-.45); c.fillStyle = lg(c, -36, -20, 36, 24, '#ffd35e', '#ff9f4c', '#ec6a5a'); poly(c, c => { c.moveTo(-34, 4); c.bezierCurveTo(-34, -28, 8, -36, 28, -20); c.bezierCurveTo(46, -4, 36, 28, 6, 30); c.bezierCurveTo(-18, 32, -34, 24, -34, 4); }); c.fillStyle = '#ffffff70'; ell(c, -12, -12, 11, 5, -.4); c.restore(); stroke(c, '#9a6a48', 4.5, c => { c.moveTo(66, 28); c.lineTo(71, 17); }); leaf(c, 70, 20, 28, -1.25, G1, .36); },
  cabbage(c) {
    c.fillStyle = '#7cc47a'; ell(c, 27, 58, 22, 28, -.35); ell(c, 73, 58, 22, 28, .35); c.fillStyle = '#93d488'; ell(c, 50, 70, 36, 24);
    c.fillStyle = lg(c, 30, 24, 70, 86, '#e4f8c4', '#a9dc92'); ell(c, 50, 54, 31, 31);
    stroke(c, '#7fbf77', 2.6, c => { c.moveTo(50, 84); c.quadraticCurveTo(46, 54, 50, 30); c.moveTo(49, 66); c.quadraticCurveTo(38, 60, 30, 46); c.moveTo(49, 62); c.quadraticCurveTo(62, 56, 70, 42); });
  },
  wool(c) { c.fillStyle = '#e8d6ea'; for (const [x, y, r] of [[30, 62, 19], [70, 62, 19], [50, 70, 20]]) ell(c, x, y, r, r); c.fillStyle = '#fff8fc'; for (const [x, y, r] of [[50, 38, 20], [31, 50, 19], [69, 50, 19], [50, 58, 22]]) ell(c, x, y, r, r); stroke(c, '#d9bfe0', 3, c => { c.moveTo(42, 48); c.arc(50, 48, 8, Math.PI, .6); c.moveTo(28, 58); c.arc(33, 56, 6, 2.6, 5.6); }); },
  coin(c) { c.fillStyle = '#d99a35'; ell(c, 50, 54, 42, 42); c.fillStyle = lg(c, 20, 10, 80, 90, '#fff0b0', '#f8c94e'); ell(c, 50, 49, 42, 42); stroke(c, '#d9a23c', 4, c => c.arc(50, 49, 33, 0, TAU)); c.fillStyle = '#c98a2c'; ell(c, 41, 33, 5, 13, -.15); ell(c, 59, 33, 5, 13, .15); ell(c, 50, 56, 18, 15); },
  drop(c) { c.fillStyle = lg(c, 30, 10, 70, 90, '#aee4ff', '#4fb0ea'); poly(c, c => { c.moveTo(50, 8); c.bezierCurveTo(60, 30, 82, 44, 82, 64); c.bezierCurveTo(82, 102, 18, 102, 18, 64); c.bezierCurveTo(18, 44, 40, 30, 50, 8); }); c.fillStyle = '#ffffffb0'; ell(c, 36, 64, 6, 12, .3); },
  truck(c) { c.fillStyle = '#c98f5f'; poly(c, c => { c.moveTo(10, 38); c.lineTo(90, 38); c.lineTo(82, 72); c.lineTo(18, 72); }); stroke(c, '#a87045', 3, c => { c.moveTo(14, 54); c.lineTo(86, 54); }); c.fillStyle = '#f4803a'; ell(c, 30, 32, 9, 14, .4); c.fillStyle = '#ff7f8e'; ell(c, 52, 30, 13, 13); c.fillStyle = '#a9dc92'; ell(c, 72, 32, 12, 12); c.fillStyle = '#c98f5f'; c.fillRect(11, 38, 78, 12); for (const x of [32, 68]) { c.fillStyle = '#7a5644'; ell(c, x, 78, 13, 13); c.fillStyle = '#ffe3c2'; ell(c, x, 78, 5, 5); } },
  store(c) { c.fillStyle = '#e9b685'; c.fillRect(14, 40, 72, 48); c.fillStyle = '#d19a68'; c.fillRect(14, 62, 72, 5); c.fillStyle = '#f093af'; poly(c, c => { c.moveTo(6, 44); c.lineTo(50, 10); c.lineTo(94, 44); }); c.fillStyle = '#fffaf5'; c.beginPath(); c.arc(50, 70, 16, Math.PI, 0); c.lineTo(66, 88); c.lineTo(34, 88); c.fill(); },
  shop(c) { c.fillStyle = '#fffaf5'; c.fillRect(16, 42, 68, 46); c.fillStyle = '#a8dcf2'; c.fillRect(24, 54, 28, 20); c.fillStyle = '#c98f5f'; c.fillRect(60, 54, 16, 34); for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#fffaf5' : '#ff9d7e'; c.fillRect(10 + i * 16, 16, 16, 24); ell(c, 18 + i * 16, 40, 8, 8); } },
};
/* 畑に植わっている姿：根元が原点、段階0〜3 */
function plantArt(c, id, st) {
  const hay = HAY[id], up = st === 3; if (hay) return tuft(c, hay, [9, 17, 28, 30][st], [6, 11, 15, 15][st], up, .8);
  if (['broccoli', 'blueberry', 'shiso', 'banana', 'papaya'].includes(id)) c.scale(.78, 1);
  if (crop(id).rare) return rarePlant(c, id, st);
  const moon = id === 'moon', l1 = moon ? '#c9b3f2' : G1, l2 = moon ? '#a78ce0' : G2;
  if (st === 0) { leaf(c, 0, 0, 9, -.8, l1, .42); leaf(c, 0, 0, 9, .8, l1, .42); return; }
  if (st === 1) { leaf(c, 0, 0, 13, -.9, l2, .34); leaf(c, 0, 0, 13, .9, l2, .34); leaf(c, 0, 0, 15, 0, l1, .34); return; }
  const r = st === 3, k = (x, y, s, i) => { c.save(); c.translate(x, y); c.scale(s, s); c.translate(-50, -50); ICON[i](c); c.restore(); };
  if (id === 'pear' || id === 'mango') { stroke(c, '#a5785e', 4, c => { c.moveTo(0, 2); c.lineTo(0, -20); }); c.fillStyle = G2; ell(c, 0, -27, 15, 13); c.fillStyle = '#8bd08a'; ell(c, -3, -31, 10, 8); if (r) for (const [x, y] of [[-8, -23], [8, -25], [0, -34]]) k(x, y, .13, id); }
  else if (id === 'melon') { for (const a of [-1.3, 1.3, -.7, .7]) leaf(c, 0, 0, 20, a, a % 1 ? G1 : G2, .5); if (r) k(0, -11, .32, id); }
  else if (id === 'rucola' || id === 'basil') k(0, r ? -16 : -10, r ? .37 : .24, id);
  else if (id === 'carrot' || moon) { if (r) { c.fillStyle = moon ? '#f2cf62' : '#f4803a'; ell(c, 0, -3, 8, 7); c.fillStyle = moon ? '#fff0a8' : '#ffa45c'; ell(c, -2, -5, 4.5, 3); } const y = r ? -7 : 0; for (const [a, n, q] of [[-.75, 17, l2], [.75, 17, l2], [-.35, 22, l1], [.35, 22, l1], [0, 25, l2]]) leaf(c, 0, y, n, a, q, .22); }
  else if (id === 'berry') { for (const a of [-1.2, 1.2, -.6, .6, 0]) leaf(c, 0, -1, 17, a, a ? G1 : G2, .46); if (r) { k(-8, -5, .15, 'berry'); k(8, -6, .15, 'berry'); k(0, -12, .16, 'berry'); } else { c.fillStyle = '#fff'; for (const [x, y] of [[-7, -9], [7, -11]]) { ell(c, x, y, 3, 3); } c.fillStyle = '#ffd96a'; ell(c, -7, -9, 1.2, 1.2); ell(c, 7, -11, 1.2, 1.2); } }
  else if (id === 'apple' || id === 'papaya') {
    stroke(c, '#a5785e', 4, c => { c.moveTo(0, 2); c.lineTo(0, -20); });
    if (id === 'apple') { c.fillStyle = G2; ell(c, 0, -27, 15, 13); c.fillStyle = '#8bd08a'; ell(c, -3, -31, 10, 8); if (r) for (const [x, y] of [[-8, -24], [8, -26], [0, -34]]) k(x, y, .12, 'apple'); else { c.fillStyle = '#fff'; for (const [x, y] of [[-7, -25], [7, -29], [0, -34]]) ell(c, x, y, 2, 2); } }
    else { for (const a of [-1.7, -1.1, -.5, .5, 1.1, 1.7]) leaf(c, 0, -24, 19, a, a % 1 ? G1 : G2, .3); if (r) for (const [x, y] of [[-5, -18], [5, -18], [0, -13]]) { c.fillStyle = '#f7a94f'; ell(c, x, y, 4, 5.5); c.fillStyle = '#ffd08c'; ell(c, x - 1, y - 1, 1.6, 2.6); } }
  }
  else if (id === 'banana') { stroke(c, '#a9c77a', 5, c => { c.moveTo(0, 2); c.lineTo(0, -20); }); for (const a of [-1.5, -.8, 0, .8, 1.5]) leaf(c, 0, -18, 25, a, a ? G1 : G2, .3); if (r) { k(-5, -14, .16, 'banana'); k(7, -15, .15, 'banana'); } }
  else if (id === 'blueberry') { for (const a of [-1.3, 1.3, -.7, .7, 0]) leaf(c, 0, -2, 24, a, a ? G1 : G2, .42); for (const [x, y] of [[-9, -9], [-3, -15], [8, -10], [4, -20], [-7, -20], [1, -7]]) { c.fillStyle = r ? '#5b6dc8' : '#d9efc0'; ell(c, x, y, r ? 3.6 : 2.4, r ? 3.6 : 2.4); if (r) { c.fillStyle = '#aebcf5'; ell(c, x - 1, y - 1.2, 1.1, 1.1); } } }
  else if (id === 'broccoli') { for (const a of [-1.3, 1.3, -.7, .7]) leaf(c, 0, 0, 20, a, G1, .4); if (r) k(0, -14, .3, 'broccoli'); else { c.fillStyle = '#58ab66'; ell(c, 0, -9, 6, 5); } }
  else if (id === 'celery' || id === 'chingen' || id === 'komatsuna') { if (r) k(0, -15, .37, id); else k(0, -9, .23, id); }
  else if (id === 'shiso') { for (const [y, n] of [[0, 17], [-9, 15], [-17, 12]]) for (const a of [-1.15, 1.15]) leaf(c, 0, y, r ? n * 1.15 : n * .85, a, y ? G1 : G2, .55); leaf(c, 0, -20, r ? 14 : 9, 0, '#8bd08a', .55); }
  else if (id === 'cabbage') { if (r) k(0, -11, .33, 'cabbage'); else for (const a of [-1.2, 1.2, -.6, .6, 0]) leaf(c, 0, 0, 16, a, a ? '#93d488' : '#b9e6a0', .5); }
}
/* うさぎ：足もとが原点、高さ約46。品種ごとに耳・模様・毛の長さが変わる */
function bunArt(c, d, o = {}) {
  const { hop = 0, blink = 0, dir = 1, wool = 0, job = d.job, eat = 0, face = 0 } = o, z = face ? 1 : d.size || 1, m = d.mark, k2 = d.c2, dk = m === 'dutch' || m === 'point' || m === 'spot' || m === 'ring';
  c.save(); if (!face) { c.fillStyle = '#3d6b4433'; ell(c, 0, 0, (13 - hop * .25) * z, 4 * z); } c.translate(0, -hop); c.scale(dir * z, z); const st = hop / 60; c.scale(1 - st, 1 + st);
  const f = d.fur, s = d.sh, ec = dk && m !== 'ring' ? k2 : m === 'half' ? k2 : f, feet = m === 'point' ? k2 : s, fluff = wool >= 1 || d.wooly;
  c.fillStyle = m === 'dutch' || m === 'point' || m === 'spot' ? k2 : d.dark ? '#a596ae' : '#fff'; ell(c, -12, -7, 5, 5);
  c.fillStyle = feet; ell(c, -5, -1.5, 6, 3); ell(c, 6, -1.5, 6, 3);
  if (fluff) { c.fillStyle = s; for (let i = 0; i < 9; i++) ell(c, Math.cos(i / 9 * TAU) * 13, -10 + Math.sin(i / 9 * TAU) * 8, 5.5, 5.5); }
  c.fillStyle = lg(c, 0, -20, 0, 0, f, s); ell(c, 0, -9.5, 12, 10); if (d.wooly) { c.fillStyle = f; for (let i = 0; i < 7; i++) ell(c, -9 + i * 3, -8 + Math.sin(i * 2.4) * 4, 5, 5); }
  c.save(); c.beginPath(); c.ellipse(0, -9.5, 12, 10, 0, 0, TAU); c.clip(); if (m === 'dutch') { c.fillStyle = k2; ell(c, -10, -6, 9, 12); } if (m === 'half') { c.fillStyle = k2; c.fillRect(-14, -9, 14, 10); } if (m === 'spot') { c.fillStyle = k2; for (const [x, y] of [[-8, -11], [-4, -5], [-9, -4], [8, -8]]) ell(c, x, y, 2, 1.7); } if (m === 'broken') { c.fillStyle = k2; ell(c, -8, -8, 7, 6); } c.restore();
  if (m !== 'half') { c.fillStyle = m === 'tan' ? k2 : f; ell(c, 2, -8, 7.5, 7.5); }
  const L = { up: 1, short: .62, tall: 1.28 }[d.ear], E = (x, a, q) => { c.save(); c.translate(x, -31); c.rotate(a); c.scale(L < 1 ? .95 : 1, L); c.fillStyle = q; ell(c, 0, -9, 4.4, 11.5); c.fillStyle = d.inn; ell(c, .3, -8.5, 2.2, 8); if (d.tuft) { c.fillStyle = q; for (const y of [-19, -16]) ell(c, 0, y, 5, 3.5); } c.restore(); };
  if (d.mane) { c.fillStyle = d.mane; for (let i = 0; i < 11; i++) ell(c, 1 + Math.cos(i / 11 * TAU) * 13, -25 + Math.sin(i / 11 * TAU) * 10.5, 5.2, 5.2); }
  if (d.wooly) { c.fillStyle = s; const n = d.wooly > 1 ? 12 : 10, q = d.wooly > 1 ? 15 : 12.5; for (let i = 0; i < n; i++) ell(c, 1 + Math.cos(i / n * TAU) * q, -24 + Math.sin(i / n * TAU) * q * .8, 5, 5); }
  if (L) { E(-4.5, -.2 - st * 2, ec); E(6, .2 - st * 2, m === 'half' ? f : ec); }
  c.fillStyle = lg(c, 0, -36, 0, -12, f, f, s); ell(c, 1, -24, 14.2, 11.6);
  c.save(); c.beginPath(); c.ellipse(1, -24, 14.2, 11.6, 0, 0, TAU); c.clip(); c.fillStyle = k2;
  if (d.patch) { c.fillStyle = d.patch; ell(c, 10, -29, 8, 8.5, .3); ell(c, -12, -30, 6, 7); }
  if (m === 'broken') { ell(c, 11, -29, 8, 8, .3); ell(c, -11, -31, 7, 6); }
  if (m === 'dutch') { ell(c, -10.5, -26, 8.2, 12); ell(c, 13.5, -26, 8.2, 12); }
  if (m === 'half') { c.fillRect(1.8, -40, 20, 30); }
  if (m === 'point') { c.globalAlpha = .85; ell(c, 2, -18.5, 6, 5.5); }
  if (m === 'spot') { ell(c, -.8, -19, 3.6, 3); ell(c, 4.8, -19, 3.6, 3); ell(c, -4, -24.5, 3.8, 4.2); ell(c, 8, -24.5, 3.8, 4.2); }
  if (m === 'ring') { ell(c, -3.8, -24, 3.1, 3.9); ell(c, 7.8, -24, 3.1, 3.9); }
  if (m === 'tan') { ell(c, 2, -13.5, 11, 5.5); ell(c, 2, -19, 5, 3.6); ell(c, -4, -25, 3.4, 4); ell(c, 8, -25, 3.4, 4); }
  if (m === 'silver') for (let i = 0; i < 26; i++) ell(c, 1 + Math.cos(i * 2.4) * (3 + i * .43), -24 + Math.sin(i * 2.4) * (2 + i * .37), .55, .55);
  c.restore();
  if (d.tuft) { c.fillStyle = f; for (const [x, y] of [[-4, -34], [1, -36], [6, -34]]) ell(c, x, y, 4.5, 4); }
  if (d.ear === 'lop' || d.ear === 'long') for (const k of [-1, 1]) { const g = d.ear === 'long' ? 1.5 : 1, q = ec !== f ? ec : s; c.fillStyle = m === 'broken' ? k2 : q; ell(c, 1 + k * (13.5 + (g - 1) * 3), -21 + (g - 1) * 13 - hop * .3, 4.6 * (g > 1 ? 1.15 : 1), 10.5 * g, -k * .22 - k * hop * .03); c.fillStyle = m === 'broken' ? k2 : ec !== f ? ec : f; ell(c, 1 + k * 9.5, -32, 5.5, 3.6, k * .5); }
  if (d.moon) cres(c, 1, -31, 3.2, '#ffe07a');
  c.fillStyle = d.dark ? '#d98f9f80' : '#ff9fb490'; ell(c, -7, -19.5, 3, 1.9); ell(c, 10.5, -19.5, 3, 1.9);
  const eye = d.eye || (d.dark && m !== 'tan' ? '#fff4e4' : '#40303f'), e2 = m === 'dutch' || m === 'half' ? '#2b2230' : eye;
  if (blink || eat) stroke(c, d.dark || m === 'ring' || m === 'dutch' ? '#fff4e4' : '#40303f', 1.5, c => { c.moveTo(-5.6, -23.5); c.quadraticCurveTo(-3.8, eat ? -26 : -22, -2, -23.5); c.moveTo(6, -23.5); c.quadraticCurveTo(7.8, eat ? -26 : -22, 9.6, -23.5); });
  else { c.fillStyle = e2; ell(c, -3.8, -24, 1.9, 2.6); ell(c, 7.8, -24, 1.9, 2.6); if (eye !== '#fff4e4') { c.fillStyle = '#fff'; ell(c, -3.2, -25, .8, 1); ell(c, 8.4, -25, .8, 1); } }
  c.fillStyle = m === 'point' || m === 'spot' ? '#f3a5b2' : '#e8798f'; ell(c, 2, -20.6, 1.6, 1.1); stroke(c, (d.dark && m !== 'tan') || m === 'point' || m === 'spot' ? '#f0dbe0' : '#8a5a6c', .95, c => { c.moveTo(-.4, -18.4); c.quadraticCurveTo(1, -17.2, 2, -18.8); c.quadraticCurveTo(3, -17.2, 4.4, -18.4); });
  // 係の目じるし：水やり＝水色スカーフ、収穫＝麦わら帽子、種まき＝黄色いポシェット
  if (job === 'water') { c.fillStyle = '#62bfe8'; ell(c, 1, -13.6, 9, 2.8); poly(c, c => { c.moveTo(-6, -13); c.lineTo(-10, -5); c.lineTo(-3, -8); }); }
  if (job === 'harvest') { c.fillStyle = '#e5b85c'; ell(c, 1, -33.5, 12.5, 3.4); c.fillStyle = '#f7d683'; ell(c, 1, -36.5, 7.2, 5); c.fillStyle = '#f0788f'; c.fillRect(-5.8, -35.6, 13.6, 2); }
  if (job === 'plant') { stroke(c, '#e0a23a', 1.8, c => { c.moveTo(-8, -14); c.quadraticCurveTo(2, -10, 9, -7); }); c.fillStyle = '#ffcf5e'; c.beginPath(); c.roundRect(5, -8, 9, 7.5, 2.5); c.fill(); c.fillStyle = G2; ell(c, 9.5, -4.6, 1.8, 1.4); }
  c.restore();
}
/* お客さんの顔：100×100 */
function faceArt(c, id) { const d = by(BREEDS, id), k = d.ear === 'tall' ? 1.62 : d.ear === 'long' ? 1.75 : 1.9; c.save(); c.translate(48, d.ear === 'long' ? 104 : 108); c.scale(k, k); bunArt(c, d, { face: 1, job: null }); c.restore(); }
/* 飾り：根元が原点 */
const DECO = {
  flower(c) { c.fillStyle = '#c98f5f'; c.beginPath(); c.roundRect(-26, -9, 52, 11, 4); c.fill(); c.fillStyle = '#e0ab7c'; c.beginPath(); c.roundRect(-26, -9, 52, 4, 2); c.fill(); ['#ff9fc0', '#fff', '#ffd35e', '#c9b0ff', '#ff8f7e'].forEach((k, i) => { const x = -20 + i * 10, y = -18 - (i % 2) * 5; stroke(c, G2, 2, c => { c.moveTo(x, -9); c.lineTo(x, y); }); leaf(c, x, -9, 8, i % 2 ? .8 : -.8, G1, .4); c.fillStyle = k; for (let p = 0; p < 5; p++) ell(c, x + Math.cos(p / 5 * TAU) * 3.4, y + Math.sin(p / 5 * TAU) * 3.4, 2.8, 2.8); c.fillStyle = k === '#ffd35e' ? '#e08a3a' : '#ffd35e'; ell(c, x, y, 2.2, 2.2); }); },
  bench(c) { for (const [x, s] of [[-15, .8], [15, .7], [0, 1]]) { c.save(); c.translate(x, s < 1 ? -4 : 0); c.scale(s, s); c.fillStyle = '#fff1dd'; c.beginPath(); c.roundRect(-6, -14, 12, 15, 5); c.fill(); c.fillStyle = '#f0788f'; c.beginPath(); c.ellipse(0, -13, 15, 12, 0, Math.PI, 0); c.fill(); c.fillStyle = '#d95f78'; ell(c, 0, -13, 15, 3); c.fillStyle = '#fff'; ell(c, -6, -19, 2.6, 2); ell(c, 4, -21, 3, 2.3); ell(c, 9, -16, 2, 1.6); c.restore(); } },
  lamp(c) { stroke(c, '#a87045', 4, c => { c.moveTo(0, 0); c.lineTo(0, -34); }); const g = c.createRadialGradient(0, -42, 2, 0, -42, 26); g.addColorStop(0, '#fff2b0cc'); g.addColorStop(1, '#fff2b000'); c.fillStyle = g; ell(c, 0, -42, 26, 26); c.save(); c.translate(0, -42); c.scale(.42, .42); c.rotate(-.55); c.translate(-54, -50); ICON.carrot(c); c.restore(); },
  pond(c) { c.fillStyle = '#d9cdb8'; ell(c, 0, 0, 40, 17); c.fillStyle = lg(c, 0, -14, 0, 14, '#8fd6ee', '#c4eef4'); ell(c, 0, 0, 35, 13); stroke(c, '#ffffffb0', 1.8, c => { c.moveTo(-20, -3); c.lineTo(-8, -3); c.moveTo(4, 5); c.lineTo(18, 5); }); c.fillStyle = '#6fbf73'; ell(c, 14, -4, 8, 3.2); ell(c, -13, 6, 6, 2.5); c.fillStyle = '#ffb3cc'; for (const a of [-.7, 0, .7]) leaf(c, 14, -4, 9, a, '#ffb3cc', .4); },
  mill(c, t = 0) { c.fillStyle = lg(c, -16, 0, 16, 0, '#fffaf0', '#ecd6c4'); poly(c, c => { c.moveTo(-17, 0); c.lineTo(-11, -48); c.lineTo(11, -48); c.lineTo(17, 0); }); c.fillStyle = '#8f7bc8'; poly(c, c => { c.moveTo(-14, -47); c.quadraticCurveTo(0, -72, 14, -47); }); c.fillStyle = '#c98f5f'; c.beginPath(); c.roundRect(-5, -14, 10, 14, [5, 5, 0, 0]); c.fill(); c.fillStyle = '#a8dcf2'; ell(c, 0, -30, 4, 4); c.save(); c.translate(0, -50); c.rotate(t * .7); for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); stroke(c, '#a87045', 2, c => { c.moveTo(0, 0); c.lineTo(0, -28); }); c.fillStyle = '#ffd3df'; c.fillRect(1, -28, 9, 21); c.fillStyle = '#f7a9c0'; c.fillRect(1, -18, 9, 2); } c.fillStyle = '#f0788f'; ell(c, 0, 0, 3.4, 3.4); c.restore(); },
  sakura(c) { stroke(c, '#a5785e', 9, c => { c.moveTo(0, 0); c.lineTo(0, -26); }); stroke(c, '#a5785e', 5, c => { c.moveTo(0, -20); c.lineTo(-14, -36); c.moveTo(0, -22); c.lineTo(14, -38); }); c.fillStyle = '#f29dbb'; for (const [x, y, r] of [[-20, -42, 15], [20, -42, 15], [0, -40, 17]]) ell(c, x, y, r, r); c.fillStyle = '#ffc4d8'; for (const [x, y, r] of [[-14, -54, 15], [13, -55, 16], [0, -48, 15], [0, -65, 13]]) ell(c, x, y, r, r); c.fillStyle = '#fff0f5'; for (const [x, y] of [[-20, -56], [-6, -68], [10, -60], [22, -48], [-4, -50], [-24, -42]]) ell(c, x, y, 2.4, 2.4); },
};
const tree = (c, x, y, s, a = '#7cc98a', b = '#a4e0a0') => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#3d6b4422'; ell(c, 4, 0, 20, 5); c.fillStyle = '#b98a66'; c.fillRect(-4, -20, 8, 20); c.fillStyle = a; ell(c, 0, -36, 22, 24); c.fillStyle = b; ell(c, -5, -42, 14, 14); c.restore(); };
function house(c) {
  c.fillStyle = '#3d6b4422'; ell(c, 4, 1, 50, 8);
  for (const [x, r] of [[-20, -.16], [20, .16]]) { c.save(); c.translate(x, -58); c.rotate(r); c.fillStyle = '#f08fab'; ell(c, 0, -16, 11, 28); c.fillStyle = '#ffd3df'; ell(c, 0, -14, 5.5, 19); c.restore(); }
  c.fillStyle = lg(c, -40, 0, 40, 0, '#fffaf2', '#f3dfcd'); c.beginPath(); c.roundRect(-40, -46, 80, 46, 8); c.fill();
  c.fillStyle = lg(c, 0, -84, 0, -34, '#f9a9bf', '#ec83a2'); poly(c, c => { c.moveTo(-52, -38); c.bezierCurveTo(-46, -92, 46, -92, 52, -38); c.quadraticCurveTo(0, -28, -52, -38); });
  c.fillStyle = '#fff'; ell(c, -14, -56, 5, 6.5); ell(c, 14, -56, 5, 6.5); c.fillStyle = '#6a4a5e'; ell(c, -14, -55, 3.2, 4.4); ell(c, 14, -55, 3.2, 4.4); c.fillStyle = '#fff4f7'; ell(c, 0, -47, 4, 2.8);
  c.fillStyle = '#c98f5f'; c.beginPath(); c.roundRect(-11, -26, 22, 26, [11, 11, 0, 0]); c.fill(); c.fillStyle = '#ffe08a'; ell(c, 6, -11, 1.8, 1.8);
  for (const x of [-27, 27]) { c.fillStyle = '#a8dcf2'; ell(c, x, -20, 7.5, 7.5); stroke(c, '#fff', 2.4, c => { c.arc(x, -20, 7.5, 0, TAU); c.moveTo(x - 7, -20); c.lineTo(x + 7, -20); c.moveTo(x, -27); c.lineTo(x, -13); }); }
}
/* トップ画面の絵：w×h の画面いっぱいに描く。t＝秒 */
function titleArt(c, w, h, t) {
  const wide = w > h, k = wide ? Math.max(.8, Math.min(1.7, h / 480)) : Math.max(.85, Math.min(1.9, Math.min(w / 380, h / 640))), hz = h * (h <= 480 && wide ? .36 : wide ? .48 : .41), m = w / 2, half = Math.min(m, 330 * k);
  c.fillStyle = lg(c, 0, 0, 0, hz + 20, '#8fd5ee', '#d3f0ef', '#fff1dc'); c.fillRect(0, 0, w, hz + 40);
  const sx = m + half * .72, sy = hz * .56, g = c.createRadialGradient(sx, sy, 8, sx, sy, 90 * k); g.addColorStop(0, '#fff6cf'); g.addColorStop(1, '#fff6cf00'); c.fillStyle = g; ell(c, sx, sy, 90 * k, 90 * k); c.fillStyle = '#fff3bd'; ell(c, sx, sy, 24 * k, 24 * k);
  c.fillStyle = '#ffffffd0'; for (const [x, y, s] of [[.08, .16, 1], [.55, .1, .8], [.86, .62, .9], [.3, .68, .7]]) { const q = s * k, X = (x * (w + 160) + t * 5 * s) % (w + 160) - 80, Y = y * hz; ell(c, X, Y, 26 * q, 11 * q); ell(c, X - 12 * q, Y - 8 * q, 14 * q, 12 * q); ell(c, X + 8 * q, Y - 11 * q, 17 * q, 14 * q); }
  const hill = (y, a, f, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w + 8; x += 8) c.lineTo(x, y - Math.sin((x - m) / f / k) * a * k - Math.sin((x - m) / f / k * 2.3 + 1) * a * k * .4); c.lineTo(w + 8, h); c.fill(); };
  hill(hz - 26 * k, 14, 90, '#c9dff0'); hill(hz - 8 * k, 10, 62, '#bfe6cf'); hill(hz + 6 * k, 5, 80, '#a9dca4');
  const at = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s, s); f(c); c.restore(); };
  for (let i = 0, n = Math.ceil(w / (46 * k)); i <= n; i++) tree(c, i * 46 * k + (i % 2 ? 9 : -6) * k, hz + (10 + i % 3 * 3) * k, (.62 + i % 3 * .1) * k);
  // 手前の草地と、家までの道
  c.fillStyle = lg(c, 0, hz, 0, h, '#b4e2a0', '#8fcf8c'); c.beginPath(); c.moveTo(0, h); c.lineTo(0, hz + 22 * k); c.quadraticCurveTo(m, hz + 2 * k, w, hz + 22 * k); c.lineTo(w, h); c.fill();
  const hx = m - half * .5, hy = hz + 42 * k; c.fillStyle = '#f0dcb8'; poly(c, c => { c.moveTo(hx - 9 * k, hy); c.lineTo(hx + 9 * k, hy); c.quadraticCurveTo(hx + 20 * k, hy + 60 * k, m + 30 * k, h); c.lineTo(m - 60 * k, h); c.quadraticCurveTo(hx - 20 * k, hy + 60 * k, hx - 9 * k, hy); });
  at(m + half * .58, hz + 38 * k, 1.35 * k, c => DECO.mill(c, t)); at(hx, hy, 1.05 * k, house); at(m + half * .12, hz + 30 * k, .95 * k, DECO.sakura);
  c.fillStyle = '#ffffffb0'; for (let i = 0; i < 26; i++) { const x = (Math.sin(i * 91.7) * 4375.85 % 1 + 1) % 1 * w, y = hz + (60 + (Math.sin(i * 47.3) * 9631.4 % 1 + 1) % 1 * 270) * k; ell(c, x, y, 2.2 * k, 1.8 * k); }
  // 畑と、その前に並ぶうさぎ
  const fy = hz + 78 * k, fw = Math.min(w - 24, 520 * k), fx = m - fw / 2, ids = ['carrot', 'timothy1', 'berry', 'cabbage', 'orchard', 'moon'], n = wide ? 6 : 5, cw = fw / n;
  c.fillStyle = '#c99a78'; c.beginPath(); c.roundRect(fx, fy - 8 * k, fw, 34 * k, 14 * k); c.fill(); c.fillStyle = '#a8755a'; c.beginPath(); c.roundRect(fx + 5 * k, fy - 4 * k, fw - 10 * k, 25 * k, 10 * k); c.fill();
  for (let i = 0; i < n; i++) for (const q of [-.24, .24]) at(fx + (i + .5 + q) * cw, fy + 14 * k, .95 * k, c => { c.rotate(Math.sin(t * 1.6 + i + q) * .05); plantArt(c, ids[i], 3); });
  [['shiro', -.72, 0], ['nether', -.26, 1], ['holland', .24, 2], ['dutch', .7, 3]].forEach(([id, x, i]) => { const p = (t * .55 + i * .31) % 1, hop = p < .22 ? Math.sin(p / .22 * Math.PI) * 13 : 0; at(m + x * Math.min(half, fw / 2), fy + (62 + i % 2 * 7) * k, 1.45 * k, c => bunArt(c, by(BUNS, id) || by(BREEDS, id), { hop, blink: (t + i * 1.3) % 4 > 3.85, dir: x < 0 ? 1 : -1, job: null })); });
}
