/* うさファーム：自動化の機械（買うと、畑仕事と運搬を代わりにする） */
const COVER = [0, 4, 8, 12, 16, 20, 24], AUTO_TICK = .5, CART_SEC = 4, CARE_SEC = 5, AWAY_H = [.5, 1, 1.5, 2], AWAY_RATE = 1 / 4;
const awayT = n => AWAY_H[n] < 1 ? `${AWAY_H[n] * 60}分` : `${Math.floor(AWAY_H[n])}時間${AWAY_H[n] % 1 ? '半' : ''}`;
const cov = n => COVER[n] === PLOTS ? `畑${PLOTS}面すべて` : `畑${COVER[n]}面`;
const AUTOS = [
  { id: 'water', ic: 'sprinkler', name: 'スプリンクラー', lv: 5, cost: [1200, 7000, 30000, 80000, 160000, 300000], d: 'かわいた畑に、自動で水をまく。', e: n => cov(n) },
  { id: 'sow', ic: 'sower', name: '自動種まき機', lv: 7, cost: [3000, 14000, 60000, 110000, 210000, 380000], d: 'あいた畑に、自動で種をまく。おとどけの作物を優先できる。種の代金はかかる。', e: n => cov(n) },
  { id: 'reap', ic: 'reaper', name: '自動収穫機', lv: 8, cost: [5000, 20000, 90000, 150000, 270000, 480000], d: '育った作物を、自動で収穫して倉庫に入れる。', e: n => cov(n) },
  { id: 'soil', ic: 'farm', name: '肥料まき機', lv: 9, cost: [4000, 25000, 90000, 200000, 400000], d: '畑に肥料をまき、1面で採れる数を増やす。', e: n => `1面で${YIELD + n}個採れる` },
  { id: 'care', ic: 'wool', name: 'お世話係', lv: 6, cost: [2500, 12000, 50000], d: 'うさぎのお世話を引き受ける。ごはんは、注文で使わない作物からあげる。', e: n => ['', 'おなかがすいたらごはんをあげる', 'ごはん＋もふ毛をとる', 'ごはん＋もふ毛＋なかよしが2倍の速さで上がる'][n] },
  { id: 'cart', ic: 'cart', name: '自動配達カート', lv: 10, cost: [12000, 45000, 150000], d: '「おとどけ」の注文を自動で届け、お店の仕事も手伝う。', e: n => ['', '注文を届ける＋直売所に並べる', '注文・直売所＋料理を作って出す', '注文・直売所・料理＋提携先とオンラインにも出荷する'][n] },
  { id: 'watch', ic: 'store', name: '留守番小屋', lv: 8, cost: [8000, 40000, 160000], d: '画面を閉じているあいだに、機械とうさぎが働く時間の上限をのばす。', e: n => `最大${awayT(n)}ぶん働く` },
];
stretch(BUILDS, AREAS, AUTOS, DISHES.filter(d => d.rare));
Object.assign(Core, {
  al: (S, id) => S.auto[id] || 0,
  aRun: (S, id) => S.autoOff[id] ? 0 : Core.al(S, id),
  autoCost: (S, id) => by(AUTOS, id).cost[Core.al(S, id)] || 0,
  autoLv: (S, id) => LV(by(AUTOS, id).l0 + [0, 3, 6, 8, 10, 12][Core.al(S, id)]),
  canAuto: (S, id) => { const c = Core.autoCost(S, id); return !!c && S.coin >= c && S.lv >= Core.autoLv(S, id); },
  buyAuto(S, id) { if (!Core.canAuto(S, id)) return false; S.coin -= Core.autoCost(S, id); S.auto[id] = Core.al(S, id) + 1; delete S.autoOff[id]; return true; },
  // 種まき機が動いているときは、選んだ決め方で種を選ぶ
  seedFor: (S, o) => !Core.aRun(S, 'sow') || S.autoSeed === 'last' ? [o.last] : [S.autoSeed === 'sel' ? S.seed : Core.pick(S, S.plots.indexOf(o)), o.last],
  // 1回に1面ずつ：収穫 → 種まき → 水やり。前回の続きの畑から探し、後ろの畑も順番に回る
  turn: {},
  field(S, quiet) {
    const find = (id, job) => { const n = COVER[Core.aRun(S, id)]; const m = Math.min(n, S.plots.length); for (let k = 1; k <= m; k++) { const i = ((Core.turn[id] ?? -1) + k) % m; if (Core.what(S, i) === job) return Core.turn[id] = i; } return -1; }, say = o => { if (!quiet) Core.ev.push({ k: 'auto', ...o }); };
    let i = find('reap', 'harvest'); if (i >= 0) { const h = Core.harvest(S, i); say({ job: 'reap', i, h, up: h.up }); }
    const n = COVER[Core.aRun(S, 'sow')]; for (i = 0; i < Math.min(n, S.plots.length); i++) { const o = S.plots[i]; if (o.c) continue; if (Core.sow(S, i, Core.seedFor(S, o))) { say({ job: 'sow', i }); break; } }
    i = find('water', 'water'); if (i >= 0) { Core.water(S, i); say({ job: 'water', i }); }
  },
  haul(S, quiet) {
    const n = Core.aRun(S, 'cart'); if (!n) return; const keep = () => Core.keep(S), B = S.biz; let done = 0, coin = 0, up = 0, post = 0;
    S.orders.forEach((o, k) => { const r = Core.deliver(S, k); if (r) { done++; post += r.coin; up += r.up; } }); if (post) Core.ev.push({ k: 'post', coin: post });
    if (n > 2 && B.part) for (const id in B.part.shops) if (Core.canGive(S, id)) { const r = Core.supply(S, id); if (r) { done++; coin += r.coin; up += r.up; } }
    if (n > 1 && B.cook) {
      const r = Core.autoCook(S, keep()); if (r) { done++; up += r.up; }
      done += Core.stock(S, 'cook', Core.keepD(S, B.cook.left ?? 0)) > 0;
    }
    if (n > 2 && B.net) { const r = Core.autoShip(S, keep()); if (r) { done++; up += r.up; } }
    if (B.stall) done += Core.stock(S, 'stall', Core.stallKeep(S)) > 0;
    if (done && !quiet) Core.ev.push({ k: 'cart', coin2: coin, up });
  },
  // 機械に畑仕事をゆずったうさぎは、手があいたときに端材をさがす
  relieved: (S, job) => Core.aRun(S, { water: 'water', plant: 'sow', harvest: 'reap' }[job]) > 0,
  forage(S, b) { const n = AREAS.filter(a => Core.areaOpen(S, a.i)).length; if (!n || b.tum < 1) return null; const r = () => Math.floor(Math.random() * n), m = MATS[Math.min(r(), r())]; S.mats[m.id] = (S.mats[m.id] || 0) + 1; b.tum--; return m; },
  romp(S, a, b) { let up = 0; for (const x of [a, b]) { const h = Core.hearts(x); x.love++; up += Core.hearts(x) - h; } return up; },
  care(S) { const n = Core.aRun(S, 'care'); if (!n) return; Core.feedAll(S); if (n > 1) for (const b of S.buns) Core.brush(S, b); },
  awaySec: S => AWAY_H[Core.aRun(S, 'watch')] * 3600,
  // 11の仕事が、どこまで自動になっているか。r＝0〜1
  jobs(S) {
    const N = S.plots.length, cart = Core.aRun(S, 'cart'), care = Core.aRun(S, 'care'), nm = id => by(AUTOS, id).name;
    const M = (id, ic, name) => { const n = Math.min(N, COVER[Core.al(S, id)]), off = n && S.autoOff[id]; return { ic, name, r: off ? 0 : n / N, t: off ? `${nm(id)}が停止中` : !n ? `${nm(id)}を買う` : n < N ? `${nm(id)}を強化：いま${n}/${N}面` : `${nm(id)}：${N}面すべて` }; };
    const A = (id, k, ic, name) => { const on = Core.aRun(S, id) >= k; return { ic, name, r: +on, t: on ? nm(id) : S.autoOff[id] && Core.al(S, id) >= k ? `${nm(id)}が停止中` : Core.al(S, id) ? `${nm(id)}を${k}段階に強化` : `${nm(id)}を買う` }; };
    const B = (id, rank, key, k, ic, name) => { const b = S.biz[id], sh = by(BIZ, id).short, self = b && b.rank >= rank && !b[key], on = !!b && (self || cart >= k); if (b && id === 'part' && !Object.keys(b.shops).length) return { ic, name, r: 0, t: '提携先と契約する' }; return { ic, name, r: +on, t: self ? `${sh}のうさぎ` : on ? nm('cart') : !b ? `${sh}を開く` : b.rank < rank ? `${sh}を大きさ${rank}に拡張` : `${sh}のスイッチがオフ` }; };
    return [M('water', 'drop', '水やり'), M('sow', 'sower', '種まき'), M('reap', 'reaper', '収穫'), A('cart', 1, 'truck', '注文を届ける'), A('care', 1, 'carrot', 'うさぎのごはん'), A('care', 2, 'wool', 'もふ毛をとる'),
      B('stall', 2, 'hand', 1, 'berry', '直売所に並べる'), B('cook', 2, 'hand', 2, 'salad', '料理を出す'), B('cook', 3, 'makeOff', 2, 'food', '料理を作る'), B('part', 2, 'giveOff', 3, 'cart', '提携先に納品する'), B('net', 2, 'sendOff', 3, 'box', 'オンラインで発送する')];
  },
  auto(S, d, quiet) {
    if (Core.aRun(S, 'care')) { S.careT = (S.careT || 0) + d; if (S.careT >= CARE_SEC) { S.careT = 0; Core.care(S); } }
    if (['water', 'sow', 'reap'].some(k => Core.aRun(S, k))) { S.autoT += d; while (S.autoT >= AUTO_TICK) { S.autoT -= AUTO_TICK; Core.field(S, quiet); } }
    if (Core.aRun(S, 'cart')) { S.cartT += d; if (S.cartT >= CART_SEC) { S.cartT = 0; Core.haul(S, quiet); } }
  },
});
{
  const base = Core.advance;
  // 閉じているあいだは、作物の成長や配送だけが進み、機械とお店が働くのは時間の4分の1（上限あり）。1分までの中断は、そのまま進める
  Core.absent = (S, sec) => { const n = sec <= 60 ? sec : Math.max(60, Math.min(sec * AWAY_RATE, Core.awaySec(S))); if (sec > n) { Core.idle = true; try { base(S, sec - n); } finally { Core.idle = false; } } Core.advance(S, n); };
  Core.advance = (S, sec) => {
    if (!AUTOS.some(a => Core.aRun(S, a.id)) && !Object.values(S.biz).some(b => b.rank > 1)) return base(S, sec);
    const quiet = sec > 2, c = quiet ? Math.max(1, Math.min(6, sec / 1800)) : sec; while (sec > 1e-9) { const d = Math.min(c, sec); base(S, d); Core.auto(S, d, quiet); sec -= d; }
  };
}

/* 農場の技：レベルが1上がるごとに1ポイントもらい、好きな技を育てる */
const SKILL_MAX = 20;
const SKILLS = [
  { id: 'grow', ic: 'farm', name: '育てる技', e: n => `作物が育つ速さ +${n * 2}%` },
  { id: 'ripe', ic: 'berry', name: '実りの技', e: n => `収穫が2倍になる確率 ${7 + n}%` },
  { id: 'post', ic: 'truck', name: 'お届けの技', e: n => `注文の報酬 +${n * 3}%` },
  { id: 'sale', ic: 'coin', name: '商いの技', e: n => `お店で売れる値段 +${n}%` },
  { id: 'call', ic: 'vil:station', name: '呼びこみの技', e: n => `お客さんが来る速さ +${n * 2}%` },
  { id: 'snack', ic: 'carrot', name: 'ごはんの技', e: n => `うさぎが1度に手伝える回数 +${n}回` },
  { id: 'find', ic: 'm1', name: 'さがしものの技', e: n => `端材を約${Core.findSec(n)}秒ごとに見つける` },
  { id: 'hero', ic: 'sword', name: '探検の技', e: n => `仲間の体力・攻撃・守り +${n * 2}%` },
];
Object.assign(Core, {
  sk: (S, id) => S.sk?.[id] || 0,
  findSec: n => Math.round(60 * (1 - n * .04)),
  points: S => S.lv - 1 + (S.pt || 0) - Object.values(S.sk).reduce((a, b) => a + b, 0),
  skCost: n => { const v = 800 * 1.75 ** n, u = 10 ** (Math.floor(Math.log10(v)) - 1); return Math.round(v / u) * u; },
  canSk: (S, id) => { const n = Core.sk(S, id); return n < SKILL_MAX && Core.points(S) > 0 && S.coin >= Core.skCost(n); },
  learn(S, id) { if (!by(SKILLS, id) || !Core.canSk(S, id)) return false; S.coin -= Core.skCost(Core.sk(S, id)); S.sk[id] = Core.sk(S, id) + 1; Core.snack = Core.sk(S, 'snack'); return true; },
  // これから開くものを、レベルごとにまとめる
  road(S) {
    const m = {}, put = (lv, ic, n) => { if (lv > S.lv) (m[lv] ||= []).push({ ic, n }); };
    for (const c of CROPS) put(c.lv, c.id, c.name); for (const d of DISHES) if (!d.rare) put(d.lv, d.id, d.name); for (const b of BUNS) put(b.lv, 'bun:' + b.id, b.name + 'を迎える'); for (const d of DECOS) put(d.lv, 'deco:' + d.id, d.name);
    for (const b of BIZ) { const o = S.biz[b.id]; if (!o) put(b.lv, 'shop:' + b.id, b.name); else for (let r = o.rank; r < RANK_MAX; r++) put(LV(b.l0 + r), 'shop:' + b.id, `${b.short}を${r + 1}段階に`); }
    for (const p of PARTNERS) put(p.lv, 'breed:' + p.breed, p.name); for (const a of AREAS) put(a.lv, 'map', '探検：' + a.name);
    for (const b of BUILDS) for (let r = Core.vl(S, b.id); r < 5; r++) put(LV(b.l0 + r * 2), 'vil:' + b.id, r ? `${b.name} ${r + 1}段階` : b.name);
    for (const a of AUTOS) for (let r = Core.al(S, a.id); r < a.cost.length; r++) put(LV(a.l0 + [0, 3, 6, 8, 10, 12][r]), a.ic, r ? `${a.name} ${r + 1}段階` : a.name);
    return Object.entries(m).map(([lv, a]) => ({ lv: +lv, a })).sort((a, b) => a.lv - b.lv);
  },
});
{ const load = Core.load; Core.load = (raw, now) => { Core.snack = raw?.sk?.snack || 0; return load(raw, now); }; }
