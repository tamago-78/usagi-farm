/* うさファーム：商店街の絵 */
const mini = (c, id, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.translate(-50, -50); ICON[id](c); c.restore(); };
const rr = (c, col, x, y, w, h, r = 4) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const bowl = (c, soup, top) => { c.fillStyle = '#5d425618'; ell(c, 50, 88, 34, 6); c.fillStyle = '#fffaf5'; poly(c, c => { c.moveTo(12, 48); c.bezierCurveTo(14, 78, 34, 88, 50, 88); c.bezierCurveTo(66, 88, 86, 78, 88, 48); }); c.fillStyle = '#e3d3dc'; ell(c, 50, 48, 39, 14); c.fillStyle = soup; ell(c, 50, 48, 34, 11); top(c); stroke(c, '#f093af', 3, c => { c.moveTo(19, 66); c.quadraticCurveTo(50, 84, 81, 66); }); };
const steam = c => stroke(c, '#d9c9d6', 3.5, c => { for (const x of [36, 52, 68]) { c.moveTo(x, 30); c.bezierCurveTo(x - 7, 22, x + 7, 16, x, 8); } });
Object.assign(ICON, {
  salad(c) { bowl(c, '#b9e6a0', c => { for (const [x, y, a, k] of [[24, 48, -.8, G1], [38, 46, -.35, '#93d488'], [52, 46, .1, G1], [66, 48, .6, '#93d488'], [76, 49, .9, G2]]) leaf(c, x, y, 34, a, k, .45); mini(c, 'cabbage', 50, 38, .3); }); },
  cookie(c) { for (const [x, y, q] of [[34, 62, 28], [66, 60, 27], [50, 36, 27]]) { c.fillStyle = '#b98246'; ell(c, x, y + 3, q, q * .9); c.fillStyle = lg(c, x, y - q, x, y + q, '#f0cb8a', '#dba75f'); ell(c, x, y, q, q * .9); stroke(c, '#7fae52', 3, c => { for (const [a, b, e] of [[-10, -8, 6], [4, -11, -5], [-5, 5, 7], [9, 4, 3], [-14, 3, -4]]) { c.moveTo(x + a, y + b); c.lineTo(x + a + e, y + b + 6); } }); c.fillStyle = '#ff9a4f'; ell(c, x + 2, y - 2, 3.5, 3); ell(c, x - 8, y + 10, 3, 2.6); } },
  dango(c) { stroke(c, '#c99a68', 5, c => { c.moveTo(20, 92); c.lineTo(80, 10); }); for (const [x, y, a, b] of [[34, 72, '#a8d879', '#7fb955'], [51, 49, '#ffc0cd', '#f08ca3'], [68, 26, '#fff4dc', '#ecd3aa']]) { c.fillStyle = lg(c, x - 18, y - 18, x + 18, y + 18, a, b); ell(c, x, y, 18, 17); c.fillStyle = '#ffffff70'; ell(c, x - 6, y - 6, 4, 3); } mini(c, 'berry', 24, 28, .34); },
  roll(c) { c.fillStyle = '#e3d3dc'; ell(c, 50, 74, 45, 17); c.fillStyle = '#fffaf5'; ell(c, 50, 70, 45, 17); for (const [x, y] of [[32, 60], [68, 60], [50, 46]]) { c.save(); c.translate(x, y); c.rotate(-.12); rr(c, '#8fcb80', -19, -9, 38, 25, 12); rr(c, '#c6ecac', -19, -13, 38, 24, 12); stroke(c, '#8fcb80', 2, c => { c.moveTo(-12, -2); c.quadraticCurveTo(0, -8, 12, -3); }); for (const [q, w] of [['#4fa383', 9], ['#a8d9b8', 6], ['#4fa383', 3]]) { c.fillStyle = q; ell(c, 13, -1, w * .7, w); } c.restore(); } },
  bake(c) { c.fillStyle = '#5d425618'; ell(c, 50, 88, 40, 6); rr(c, '#e9836b', 8, 46, 84, 40, 14); rr(c, '#f7a48f', 8, 46, 84, 14, 7); c.fillStyle = '#e8b765'; ell(c, 50, 47, 38, 13); for (const x of [26, 42, 58, 74]) { c.fillStyle = '#e24a55'; ell(c, x, 42, 12, 11); c.fillStyle = '#fff0cf'; ell(c, x + 1, 43, 9.500, 8.500); } c.fillStyle = '#c99a4e'; for (const [x, y] of [[20, 52], [34, 55], [50, 56], [66, 55], [80, 52]]) ell(c, x, y, 4.500, 2.600, .4); steam(c); },
  parfait(c) { c.fillStyle = '#5d425618'; ell(c, 50, 93, 22, 4); rr(c, '#e2d6ee', 45, 74, 10, 16, 2); c.fillStyle = '#e2d6ee'; ell(c, 50, 91, 18, 4); c.save(); c.beginPath(); c.moveTo(22, 34); c.lineTo(78, 34); c.lineTo(62, 78); c.lineTo(38, 78); c.closePath(); c.fillStyle = '#f4ecfa'; c.fill(); c.clip(); c.fillStyle = '#6f80d6'; c.fillRect(20, 62, 60, 20); c.fillStyle = '#ffe9a2'; c.fillRect(20, 50, 60, 12); c.fillStyle = '#aebcf5'; c.fillRect(20, 42, 60, 9); c.restore(); c.fillStyle = '#fffaf5'; for (const [x, y, q] of [[36, 32, 13], [62, 32, 13], [49, 22, 13]]) ell(c, x, y, q, q * .85); mini(c, 'banana', 72, 20, .34); mini(c, 'blueberry', 34, 18, .3); },
  plate(c) { c.fillStyle = '#e3d3dc'; ell(c, 50, 70, 47, 22); c.fillStyle = '#fffaf5'; ell(c, 50, 65, 47, 22); c.fillStyle = '#f0e6f7'; ell(c, 50, 65, 37, 16); mini(c, 'alfalfa', 28, 46, .52); mini(c, 'papaya', 72, 52, .42); mini(c, 'broccoli', 50, 60, .42); },
  galette(c) { c.fillStyle = '#e3d3dc'; ell(c, 50, 76, 45, 15); c.fillStyle = '#fffaf5'; ell(c, 50, 72, 45, 15); c.fillStyle = '#d9a35c'; ell(c, 50, 64, 36, 16); c.fillStyle = '#f7d98c'; ell(c, 50, 61, 28, 11); for (const [x, y] of [[34, 56], [50, 52], [66, 56]]) mini(c, 'pear', x, y, .24); leaf(c, 50, 46, 18, -.5, G1, .4); leaf(c, 50, 46, 18, .6, G2, .4); },
  greens(c) { bowl(c, '#93d488', c => { for (const [x, a] of [[28, -.5], [70, .5]]) { c.save(); c.translate(x, 34); c.rotate(a); mini(c, 'rucola', 0, 0, .42); c.restore(); } mini(c, 'basil', 50, 30, .46); }); },
  smoothie(c) { rr(c, '#ffffffc0', 28, 26, 44, 64, 12); c.fillStyle = lg(c, 0, 34, 0, 88, '#ffc15e', '#a9dc92'); c.beginPath(); c.roundRect(32, 36, 36, 50, 9); c.fill(); stroke(c, '#f0788f', 5, c => { c.moveTo(54, 60); c.lineTo(64, 8); c.lineTo(76, 6); }); mini(c, 'mango', 32, 26, .3); mini(c, 'melon', 58, 28, .24); c.fillStyle = '#ffffff90'; ell(c, 38, 58, 3, 13); },
  cake(c) { c.fillStyle = '#e3d3dc'; ell(c, 50, 84, 44, 11); c.fillStyle = '#fffaf5'; ell(c, 50, 81, 44, 11); rr(c, '#ffe08a', 18, 46, 64, 34, 8); rr(c, '#fffaf5', 18, 60, 64, 6, 0); c.fillStyle = '#c9b3f2'; ell(c, 50, 46, 32, 11); for (const [x, h] of [[22, 12], [34, 18], [48, 11], [62, 19], [76, 13]]) rr(c, '#c9b3f2', x - 5, 46, 10, h, 5); cres(c, 50, 27, 12, '#ffe07a'); mini(c, 'berry', 30, 40, .2); mini(c, 'berry', 70, 40, .2); },
  town(c) { c.fillStyle = '#fffaf5'; c.fillRect(12, 46, 36, 42); c.fillRect(52, 34, 36, 54); c.fillStyle = '#8f7bc8'; poly(c, c => { c.moveTo(48, 36); c.lineTo(70, 12); c.lineTo(92, 36); }); for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#fffaf5' : '#6fcf9f'; c.fillRect(8 + i * 11, 32, 11, 16); ell(c, 13.5 + i * 11, 48, 5.500, 5.500); } c.fillStyle = '#c98f5f'; rr(c, '#c98f5f', 62, 62, 16, 26, [8, 8, 0, 0]); rr(c, '#e9b685', 14, 68, 32, 20, 3); c.fillStyle = '#f4803a'; ell(c, 22, 66, 5, 5); c.fillStyle = '#ff7f8e'; ell(c, 31, 66, 5, 5); c.fillStyle = '#93d488'; ell(c, 40, 66, 5, 5); c.fillStyle = '#a8dcf2'; ell(c, 70, 47, 6, 6); },
  farm(c) { rr(c, '#a26f4d', 8, 46, 84, 42, 12); rr(c, '#c99468', 8, 42, 84, 42, 12); rr(c, '#b8835a', 16, 56, 68, 5, 3); rr(c, '#b8835a', 16, 70, 68, 5, 3); for (const x of [28, 72]) { c.save(); c.translate(x, 64); c.scale(1.5, 1.5); plantArt(c, 'carrot', 3); c.restore(); } },
  box(c) { rr(c, '#c98f5f', 14, 34, 72, 54, 5); rr(c, '#e0ab7c', 14, 34, 72, 16, 5); c.fillStyle = '#f0c79c'; poly(c, c => { c.moveTo(14, 36); c.lineTo(26, 18); c.lineTo(74, 18); c.lineTo(86, 36); }); rr(c, '#a78ce0', 43, 18, 14, 34, 0); mini(c, 'carrot', 50, 68, .34); },
});
const awning = (c, x, y, w, n, a, b) => { const k = w / n; for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(x + i * k, y, k + .3, 15); ell(c, x + i * k + k / 2, y + 15, k / 2, 6); } c.fillStyle = '#5d425614'; c.fillRect(x, y, w, 3); };
const win = (c, x, y, w, h) => { rr(c, '#fff', x - 3, y - 3, w + 6, h + 6, 6); c.fillStyle = lg(c, x, y, x + w, y + h, '#bfe8f7', '#8fd0ec'); c.beginPath(); c.roundRect(x, y, w, h, 4); c.fill(); c.fillStyle = '#ffffff70'; poly(c, c => { c.moveTo(x + 4, y + h); c.lineTo(x + w * .45, y); c.lineTo(x + w * .7, y); c.lineTo(x + w * .35, y + h); }); };
const door = (c, x, w, h, k = '#c98f5f') => { rr(c, k, x, -h, w, h, [w / 2, w / 2, 0, 0]); c.fillStyle = '#ffe08a'; ell(c, x + w - 5, -h * .42, 1.800, 1.800); };
const KEEP = { stall: { fur: '#ffe9d2', sh: '#e8c4a2', inn: '#ffc2cf', ear: 'lop' }, cook: { fur: '#fffaf4', sh: '#e3d8dd', inn: '#ffc2cf', ear: 'up' } };
const vig = (c, w) => { c.fillStyle = '#3d6b4426'; ell(c, 3, 1, w, 7); };
/* 建物：足もと中央が原点、幅約160・高さ約140 */
const SHOP = {
  stall(c, t, S) {
    vig(c, 82); rr(c, '#b5825a', -72, -96, 6, 96, 2); rr(c, '#b5825a', 66, -96, 6, 96, 2); rr(c, '#f7e4cb', -66, -84, 132, 56, 0);
    c.save(); c.translate(0, -36); bunArt(c, KEEP.stall, { blink: t % 4 < .14, job: 'plant' }); c.restore();
    rr(c, '#a87045', -74, -34, 148, 34, 5); rr(c, '#d9a271', -74, -38, 148, 12, 4);
    const a = S.biz.stall?.slots || []; const n = Math.max(3, a.length), q = 142 / n, h = q / 2 - 3.5; for (let i = 0; i < n; i++) { const x = -71 + q * (i + .5), o = a[i]; rr(c, '#8c5c3a', x - h, -29, h * 2, 21, 4); if (o) for (let k = 0; k < Math.min(5, Math.ceil(o.n / 4)); k++) mini(c, o.id, x + [-.55, .55, 0, -.3, .3][k] * h, [-28, -28, -29, -37, -37][k], n > 4 ? .17 : .2); rr(c, '#c98f5f', x - h - 1, -20, h * 2 + 2, 15, 4); }
    awning(c, -80, -112, 160, 8, '#6fcf9f', '#fffaf5'); rr(c, '#fffaf5', -34, -132, 68, 24, 8); mini(c, 'carrot', -17, -120, .2); mini(c, 'timothy2', 0, -120, .22); mini(c, 'apple', 17, -120, .2);
  },
  cook(c, t, S) {
    vig(c, 80); const on = S.biz.cook?.pots.some(Boolean);
    rr(c, '#d9826a', 34, -142, 17, 40, 3); rr(c, '#f0a58c', 31, -145, 23, 8, 3); if (on) for (let i = 0; i < 3; i++) { const k = (t * .35 + i / 3) % 1; c.globalAlpha = .8 * (1 - k); c.fillStyle = '#fff'; ell(c, 43 + Math.sin(k * 5) * 5, -150 - k * 34, 5 + k * 8, 5 + k * 8); } c.globalAlpha = 1;
    c.fillStyle = lg(c, -66, 0, 66, 0, '#fff6e6', '#f6dfc4'); c.beginPath(); c.roundRect(-66, -88, 132, 88, 6); c.fill();
    c.fillStyle = lg(c, 0, -132, 0, -80, '#ff9d7e', '#ee7b5f'); poly(c, c => { c.moveTo(-80, -82); c.quadraticCurveTo(-58, -134, -34, -132); c.lineTo(34, -132); c.quadraticCurveTo(58, -134, 80, -82); }); stroke(c, '#ffffff40', 2.5, c => { c.moveTo(-68, -96); c.lineTo(68, -96); c.moveTo(-58, -112); c.lineTo(58, -112); });
    win(c, -54, -64, 58, 40); c.save(); c.beginPath(); c.rect(-54, -64, 58, 40); c.clip(); c.translate(-26, -14); bunArt(c, KEEP.cook, { blink: t % 3.300 < .13, hop: on ? Math.abs(Math.sin(t * 5)) * 2 : 0 }); c.fillStyle = '#fff'; ell(c, -4, -39, 7, 6); ell(c, 5, -39, 7, 6); ell(c, 1, -43, 7, 6); rr(c, '#f3e6ea', -7, -38, 16, 6, 2); c.restore(); rr(c, '#c98f5f', -60, -24, 70, 6, 3);
    door(c, 22, 32, 56); c.fillStyle = '#fffaf5'; ell(c, 0, -108, 21, 21); c.fillStyle = '#ffe3d6'; ell(c, 0, -108, 17, 17); mini(c, 'salad', 0, -108, .3);
  },
  part(c, t, S) {
    vig(c, 86); const col = [['#e4f5d6', '#6fbf73'], ['#fdeec4', '#d9a84a'], ['#ffe1e6', '#ec7f8f']];
    PARTNERS.forEach((p, i) => { const x = -54 + i * 54, on = S.biz.part?.shops[p.id], h = [92, 108, 96][i]; c.save(); if (!on) c.globalAlpha = .62; rr(c, col[i][0], x - 26, -h, 52, h, 4); rr(c, col[i][1], x - 29, -h - 9, 58, 15, 6); c.fillStyle = '#fffaf5'; ell(c, x, -h + 24, 17, 17); c.save(); c.beginPath(); c.arc(x, -h + 24, 16, 0, TAU); c.clip(); c.translate(x - 16, -h + 6); c.scale(.33, .33); faceArt(c, p.breed); c.restore(); awning(c, x - 26, -46, 52, 4, col[i][1], '#fffaf5'); door(c, x - 10, 20, 27, '#a87045'); c.restore(); if (!on) { rr(c, '#fffaf5', x - 17, -22, 34, 14, 4); c.fillStyle = '#6d5165'; c.font = '700 9px "Zen Maru Gothic",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('契約前', x, -14.500); } });
  },
  net(c, t, S) {
    vig(c, 84); rr(c, '#e9e0fb', -70, -92, 104, 92, 6); rr(c, '#8f7bc8', -76, -102, 116, 18, 7); win(c, -60, -70, 34, 26); door(c, -12, 34, 50, '#8f7bc8');
    stroke(c, '#8f7bc8', 4, c => { c.moveTo(-18, -100); c.lineTo(-18, -116); }); stroke(c, '#f0788f', 3.500, c => { for (const r of [8, 16]) { c.moveTo(-18 - r * .8, -118 - r * .6); c.arc(-18, -118, r, Math.PI + .64, TAU - .64); } }); c.fillStyle = '#f0788f'; ell(c, -18, -118, 3.500, 3.500);
    const n = S.biz.net?.ships.length || 0, d = calmT ? 0 : Math.sin(t * 14) * (n ? .6 : 0); c.save(); c.translate(0, d); rr(c, '#fffaf5', 8, -50, 50, 40, 6); rr(c, '#f7a9c0', 54, -38, 26, 28, [4, 10, 4, 4]); rr(c, '#a8dcf2', 62, -34, 14, 12, 3); mini(c, 'carrot', 32, -31, .28); c.restore(); for (const x of [22, 66]) { c.fillStyle = '#5d4256'; ell(c, x, -8, 8, 8); c.fillStyle = '#fffaf5'; ell(c, x, -8, 3, 3); }
    for (let i = 0; i < 3; i++) if (i < 3 - Math.min(3, n)) mini(c, 'box', -58 + (i % 2) * 22 + (i > 1 ? 11 : 0), i > 1 ? -28 : -9, .25);
  },
};
let calmT = false, T0 = 0;
/* 拡張の段階に合わせて増える飾り：三角の旗→鉢植え→金の冠 */
function rankArt(c, k) {
  if (k > 1) { const n = 5 + k * 2; stroke(c, '#fffaf5', 1.6, c => { c.moveTo(-76, -100); c.quadraticCurveTo(0, -82, 76, -100); }); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = -76 + 152 * t, y = -100 + 18 * 2 * t * (1 - t); c.fillStyle = ['#f093af', '#ffd35e', '#7fd0f5', '#a78ce0'][i % 4]; poly(c, c => { c.moveTo(x - 4.500, y); c.lineTo(x + 4.500, y); c.lineTo(x, y + 9); }); } }
  if (k > 2) for (const x of [-84, 84]) { c.save(); c.translate(x, 3); c.scale(.62, .62); rr(c, '#d9826a', -11, -16, 22, 17, 4); c.fillStyle = G2; ell(c, 0, -27, 14, 13); c.fillStyle = '#ffb3cc'; for (const [a, b] of [[-7, -30], [5, -34], [8, -23], [-3, -22]]) ell(c, a, b, 3, 3); c.restore(); }
  if (k > 4) { c.save(); c.translate(0, -140); c.fillStyle = '#e9a63a'; poly(c, c => { c.moveTo(-17, 0); c.lineTo(-20, -18); c.lineTo(-9, -9); c.lineTo(0, -23); c.lineTo(9, -9); c.lineTo(20, -18); c.lineTo(17, 0); }); c.fillStyle = '#fff3a8'; for (const [x, y] of [[-20, -19], [0, -24], [20, -19], [0, -5]]) ell(c, x, y, 3, 3); c.restore(); }
}
/* 買い物に来たうさぎ */
function walker(c, w) {
  const d = by(BREEDS, w.who), z = d.size || 1; c.save(); c.translate(w.x, w.y); bunArt(c, d, { hop: w.go ? Math.abs(Math.sin(w.ph)) * 7 : 0, dir: w.dir, blink: (T0 + w.ph % 3) % 3.4 < .13 });
  if (w.bag) { c.translate(w.dir * 13 * z, -9); rr(c, '#fffaf5', -8, -7, 16, 14, 3); stroke(c, '#c98f5f', 1.6, c => c.arc(0, -7, 4, Math.PI, 0)); mini(c, w.bag, 0, .5, .13); } c.restore();
}
/* まだ開いていない空き地 */
function lotArt(c, b, S) {
  const lk = S.lv < b.lv; vig(c, 74); rr(c, '#dcc79a', -70, -20, 140, 22, 10); stroke(c, '#b98a66', 3, c => { for (const x of [-60, 60]) { c.moveTo(x, -4); c.lineTo(x, -30); } c.moveTo(-60, -22); c.lineTo(60, -22); });
  rr(c, '#a87045', -4, -36, 8, 34, 2); rr(c, '#c98f5f', -64, -86, 128, 54, 10); rr(c, lk ? '#f4ebe4' : S.coin >= b.cost ? '#fff0b8' : '#ffe9d4', -59, -81, 118, 44, 7);
  c.fillStyle = '#5d4256'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 13px "Zen Maru Gothic",sans-serif'; c.fillText(b.name, 0, -68, 110); c.font = '400 15px "Mochiy Pop One",sans-serif'; const t = b.cost.toLocaleString('ja-JP'); if (lk) { c.font = '400 13.5px "Mochiy Pop One",sans-serif'; c.textAlign = 'left'; c.fillText('Lv' + b.lv, -55, -48, 38); c.textAlign = 'center'; } mini(c, 'coin', lk ? -6 : -30, -49, .17); c.fillText(t, lk ? 29 : 8, -48, 58);
}
