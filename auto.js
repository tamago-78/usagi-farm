/* うさファーム：自動化の機械（買うと、畑仕事と運搬を代わりにする） */
const AUTO_MAX = 3, COVER = [0, 4, 8, 12], AUTO_TICK = .5, CART_SEC = 4, AUTO_AWAY = 7200;
const cov = n => COVER[n] === 12 ? '畑12面すべて' : `畑${COVER[n]}面`;
const AUTOS = [
  { id: 'water', ic: 'sprinkler', name: 'スプリンクラー', lv: 5, cost: [1200, 7000, 30000], d: 'かわいた畑に、自動で水をまく。', e: n => cov(n) },
  { id: 'sow', ic: 'sower', name: '自動種まき機', lv: 7, cost: [3000, 14000, 60000], d: 'あいた畑に、自動で種をまく。種の代金はかかる。', e: n => cov(n) },
  { id: 'reap', ic: 'reaper', name: '自動収穫機', lv: 8, cost: [5000, 20000, 90000], d: '育った作物を、自動で収穫して倉庫に入れる。', e: n => cov(n) },
  { id: 'cart', ic: 'cart', name: '自動配達カート', lv: 10, cost: [12000, 45000, 150000], d: '倉庫から、開いているお店へ自動で運ぶ。注文の分と、作物5個ずつは倉庫に残す。', e: n => ['', '直売所に並べる', '直売所＋料理屋さんで調理してメニューに出す', '直売所・料理屋さん＋提携先とオンラインにも出荷する'][n] },
];
Object.assign(Core, {
  al: (S, id) => S.auto[id] || 0,
  aRun: (S, id) => S.autoOff[id] ? 0 : Core.al(S, id),
  autoCost: (S, id) => by(AUTOS, id).cost[Core.al(S, id)] || 0,
  autoLv: (S, id) => by(AUTOS, id).lv + Core.al(S, id) * 3,
  canAuto: (S, id) => { const c = Core.autoCost(S, id); return !!c && S.coin >= c && S.lv >= Core.autoLv(S, id); },
  buyAuto(S, id) { if (!Core.canAuto(S, id)) return false; S.coin -= Core.autoCost(S, id); S.auto[id] = Core.al(S, id) + 1; delete S.autoOff[id]; return true; },
  // 1回に1面ずつ：収穫 → 種まき → 水やり
  field(S, quiet) {
    const find = (id, job) => { const n = COVER[Core.aRun(S, id)]; for (let i = 0; i < Math.min(n, S.plots.length); i++) if (Core.what(S, i) === job) return i; return -1; }, say = o => { if (!quiet) Core.ev.push({ k: 'auto', ...o }); };
    let i = find('reap', 'harvest'); if (i >= 0) { const h = Core.harvest(S, i); say({ job: 'reap', i, h, up: h.up }); }
    const n = COVER[Core.aRun(S, 'sow')]; for (i = 0; i < Math.min(n, S.plots.length); i++) { const o = S.plots[i]; if (o.c) continue; const a = S.autoSeed === 'sel' ? [S.seed, o.last] : [o.last]; if (a.some(id => id && Core.plant(S, i, id))) { say({ job: 'sow', i }); break; } }
    i = find('water', 'water'); if (i >= 0) { Core.water(S, i); say({ job: 'water', i }); }
  },
  haul(S, quiet) {
    const n = Core.aRun(S, 'cart'); if (!n) return; const keep = () => { const w = Core.wanted(S); for (const c of CROPS) w[c.id] = (w[c.id] || 0) + 5; return w; }, B = S.biz; let done = 0, coin = 0, up = 0;
    if (n > 2 && B.part) for (const [id, o] of Object.entries(B.part.shops)) if (!o.wait && Core.has(S, [o.need])) { const r = Core.supply(S, id); if (r) { done++; coin += r.coin; up += r.up; } }
    if (n > 1 && B.cook) {
      if (B.cook.pots.includes(null)) { const w = keep(), have = d => (S.inv[d.id] || 0) + B.cook.menu.reduce((a, o) => a + (o?.id === d.id ? o.n : 0), 0) + B.cook.pots.filter(p => p?.id === d.id).length * 3, d = DISHES.filter(d => !d.rare && !Core.dishLock(S, d) && have(d) < 20 && d.need.every(([i, k]) => Core.spare(S, i, w) >= k)).sort((a, b) => have(a) - have(b) || b.sell - a.sell)[0]; if (d) { const r = Core.cook(S, d.id); if (r) { done++; up += r.up; } } }
      done += Core.stock(S, 'cook', keep()) > 0;
    }
    if (n > 2 && B.net && B.net.ships.length < Core.rk(S, 'net', 'ships')) { const w = keep(), c = CROPS.filter(c => Core.spare(S, c.id, w) >= BOX).sort((a, b) => b.sell - a.sell)[0]; if (c) { const r = Core.ship(S, c.id); if (r) { done++; up += r.up; } } }
    if (B.stall) done += Core.stock(S, 'stall', keep()) > 0;
    if (done && !quiet) Core.ev.push({ k: 'cart', coin2: coin, up });
  },
  auto(S, d, quiet) {
    if (['water', 'sow', 'reap'].some(k => Core.aRun(S, k))) { S.autoT += d; while (S.autoT >= AUTO_TICK) { S.autoT -= AUTO_TICK; Core.field(S, quiet); } }
    if (Core.aRun(S, 'cart')) { S.cartT += d; if (S.cartT >= CART_SEC) { S.cartT = 0; Core.haul(S, quiet); } }
  },
});
{
  const base = Core.advance;
  // 閉じているあいだも、機械は2時間分まで動く
  Core.advance = (S, sec) => {
    if (!AUTOS.some(a => Core.aRun(S, a.id))) return base(S, sec);
    if (sec > AUTO_AWAY) { base(S, sec - AUTO_AWAY); sec = AUTO_AWAY; }
    const quiet = sec > 2, c = quiet ? Math.max(1, sec / 1800) : sec; while (sec > 1e-9) { const d = Math.min(c, sec); base(S, d); Core.auto(S, d, quiet); sec -= d; }
  };
}
