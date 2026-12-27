/* うさファーム：村づくり・装備・探検のデータとルール */
// 探検でだけ見つかる種。種を1つ使って植える
const RARE = [
  { id: 'dandelion', name: 'たんぽぽ', sell: 90, time: 120, xp: 14 }, { id: 'clover', name: 'しろつめくさ', sell: 120, time: 150, xp: 16 },
  { id: 'raspberry', name: 'ラズベリー', sell: 260, time: 240, xp: 24 }, { id: 'kuwa', name: '桑の葉', sell: 310, time: 260, xp: 26 },
  { id: 'cress', name: 'クレソン', sell: 620, time: 400, xp: 36 }, { id: 'mint', name: '山のミント', sell: 700, time: 420, xp: 38 },
  { id: 'fescue', name: 'メドウフェスク', sell: 1300, time: 600, xp: 52 }, { id: 'yukinin', name: '雪下にんじん', sell: 1500, time: 660, xp: 56 },
  { id: 'rainbow', name: '虹のチモシー', sell: 3000, time: 900, xp: 80 }, { id: 'starberry', name: '星いちご', sell: 3600, time: 1000, xp: 90 },
].map((c, i) => ({ ...c, g: 'rare', rare: 1, lv: 1, cost: 0, area: i >> 1 }));
DISHES.push(...[
  ['hana', '花畑のサラダ', [['dandelion', 3], ['clover', 3], ['carrot', 3]], 510, 120], ['tart', '森のタルト', [['raspberry', 3], ['kuwa', 3], ['oats', 4]], 1450, 200],
  ['seiryu', '清流のスープ', [['cress', 3], ['mint', 3], ['cabbage', 4]], 3250, 300], ['yuki', '雪下にんじんの牧草包み', [['yukinin', 3], ['fescue', 3], ['apple', 4]], 6900, 420],
  ['star', '星と虹のフルコース', [['starberry', 3], ['rainbow', 3], ['moon', 2]], 17000, 600],
].map(([id, name, need, sell, time], i) => ({ id, name, need, sell, time, lv: 5, xp: 30 + i * 25, rare: 1 })));
const crop = id => by(CROPS, id) || by(RARE, id);
/* 村の施設：段階0〜5 */
const BUILD_MAX = 5, BUILD_COST = [1, 3, 8, 20, 50];
const DEST = ['まだない', 'となり町', '川向こうの町', '港町', '王都', '海の向こうの国'];
const BUILDS = [
  { id: 'home', name: 'うさぎの家', lv: 4, cost: 1200, d: '住むうさぎが増え、お店の商品が売れるのが速くなる。', e: k => `住民 +${k * 5}匹` },
  { id: 'gear', name: '装備屋さん', lv: 5, cost: 1500, d: '探検の装備を買う・売る・作る・強化する。', e: k => k ? `${k}段目までの装備・強化は+${k * 2}まで` : 'まだ使えない' },
  { id: 'inn', name: '冒険者の宿', lv: 5, cost: 2500, d: '探検に連れていける仲間が増え、体力も上がる。', e: k => `${Core.partyMax({ vil: { inn: k } })}匹で出発・体力 +${k * 6}%` },
  { id: 'water', name: '水車と用水路', lv: 5, cost: 2500, d: '畑の作物が速く育つ。', e: k => `育つ速さ +${k * 8}%` },
  { id: 'road', name: '街道', lv: 6, cost: 4000, d: '遠くからも注文が届き、報酬が上がる。', e: k => `注文 ${3 + (k + 1 >> 1)}件・報酬 +${k * 5}%` },
  { id: 'station', name: '馬車の駅', lv: 7, cost: 8000, d: '販売先が広がり、商店街のすべてのお店で高く売れる。', e: k => `販売先：${DEST[k]}・値段 +${k * 8}%` },
];
/* 装備：武器w・防具a・お守りc × 5段 × 3系統（標準・重い・軽い）＝45種類 */
const SLOT = { w: '武器', a: '防具', c: 'お守り' }, GEAR_COST = [400, 2000, 9000, 35000, 120000], PLUS_MAX = 10, GMAIN = { w: 'atk', a: 'def', c: 'hp' };
const GSTAT = { w: [6, 13, 24, 40, 64], a: [3, 7, 13, 21, 32], c: [12, 28, 55, 95, 150] };
// 系統：[番号の後ろの文字, 値段の倍率, 攻撃・守り・体力の配分（同じ段の標準に対する割合）, 名前]
const GKIND = {
  w: [['', 1, { atk: 1 }, '木の枝の剣', '石のくわ', '鉄のにんじん剣', '氷の槍', '星のつるぎ'], ['h', 1.2, { atk: 1.25, def: -.2 }, 'どんぐりの木づち', '石のおの', '鉄の大づち', '氷の大おの', '星の大がま'], ['m', 1.1, { atk: .8, hp: .35 }, '小枝のつえ', '木の実のつえ', '鈴のつえ', '雪の結晶のつえ', '月のつえ']],
  a: [['', .9, { def: 1 }, '布のマント', '木の胸当て', '鉄のよろい', 'もふ毛のコート', '星のよろい'], ['h', 1.1, { def: 1.25, atk: -.12 }, '切り株のよろい', '石のよろい', '鋼の大よろい', '氷のよろい', '隕石のよろい'], ['m', 1, { def: .7, atk: .25 }, '葉っぱのケープ', '革のベスト', '旅人のコート', 'オーロラのローブ', '流れ星のローブ']],
  c: [['', .7, { hp: 1 }, '四つ葉のお守り', '木の実の首かざり', '鉄の鈴', '雪の指輪', '月のペンダント'], ['h', .8, { hp: .5, def: .3 }, 'どんぐりのお守り', '丸石のお守り', '鉄の盾バッジ', '雪だるまのお守り', '星の盾バッジ'], ['m', .8, { hp: .5, atk: .22 }, 'にんじんのお守り', '石の牙かざり', '赤いリボン', '氷の耳かざり', '太陽のブローチ']],
};
const GEARS = Object.entries(GKIND).flatMap(([s, ks]) => ks.flatMap(([k, m, mix, ...n]) => n.map((name, i) => ({ id: s + (i + 1) + k, s, k, t: i + 1, name, cost: Math.round(GEAR_COST[i] * m / 10) * 10, b: Object.fromEntries(Object.entries(mix).map(([e, r]) => { const v = GSTAT[{ atk: 'w', def: 'a', hp: 'c' }[e]][i] * r; return [e, Math.sign(v) * Math.max(1, Math.round(Math.abs(v)))]; })) }))));
const TRAITS = { luck: '幸運：拾える物が増える', crit: '必中：会心の一撃が出やすい', heal: '元気：毎回少し回復する', hard: '頑丈：受けるダメージが減る' };
const MATS = [['m1', '木の端材'], ['m2', '石のかけら'], ['m3', '鉄くず'], ['m4', '氷の結晶'], ['m5', '星のかけら']].map(([id, name], i) => ({ id, name, sell: [8, 30, 110, 350, 1000][i] }));
const ROLE = { water: '手当て役：毎回、いちばん弱った仲間を回復する', harvest: '攻撃役：攻撃の力が25%高い', plant: '採集役：拾える端材と種が増える' };
/* 未開拓の地 */
const TRIP_LEN = 8, FOE = { hp: [48, 110, 215, 390, 660], atk: [15, 24, 35, 50, 72], def: [2, 6, 11, 18, 27] };
const AREAS = [
  { name: '朝つゆの草原', lv: 5, cost: 200, foes: [['いたち', 'quad', '#b98a5e'], ['からす', 'bird', '#55536a']], boss: ['草原のぬし・大ぎつね', 'quad', '#ee9148'] },
  { name: 'こもれびの森', lv: 7, cost: 800, foes: [['森のへび', 'snake', '#7cb25a'], ['夜ふくろう', 'bird', '#a07a58']], boss: ['森のぬし・はいいろ狼', 'quad', '#8b90a3'] },
  { name: '霧の渓谷', lv: 9, cost: 3000, foes: [['やまねこ', 'quad', '#d3a95e'], ['どくへび', 'snake', '#a878c8']], boss: ['渓谷のぬし・大みみずく', 'bird', '#8a5f45'] },
  { name: '凍てつく雪山', lv: 11, cost: 9000, foes: [['ゆきぎつね', 'quad', '#e9eef6'], ['しろふくろう', 'bird', '#dfe6f2']], boss: ['雪山のぬし・氷の狼', 'quad', '#9cc4e6'] },
  { name: '星降る火山', lv: 13, cost: 25000, foes: [['ほのおいたち', 'quad', '#e8604a'], ['星へび', 'snake', '#5a6bc0']], boss: ['火山のぬし・夜の大狼', 'quad', '#4b4058'] },
].map((a, i) => ({ ...a, i, seeds: RARE.filter(r => r.area === i).map(r => r.id) }));
const ROUTES = { grass: ['草むらの道', '種と端材'], beast: ['けもの道', '敵と宝'], quiet: ['静かな道', '休める'] };
const rnd = n => Math.floor(Math.random() * n), pickOne = a => a[rnd(a.length)], span = (a, b) => a + rnd(b - a + 1);
Object.assign(Core, {
  /* ---- 村 ---- */
  vl: (S, id) => S.vil?.[id] || 0,
  pop: S => BUILDS.reduce((a, b) => a + Core.vl(S, b.id) * (b.id === 'home' ? 5 : 2), 0),
  brisk: S => 1 + Core.pop(S) * .01 + Core.sk(S, 'call') * .02,
  far: S => 1 + Core.vl(S, 'station') * .08 + Core.sk(S, 'sale') * .01,
  buildCost: (S, id) => { const k = Core.vl(S, id); return k >= BUILD_MAX ? 0 : by(BUILDS, id).cost * BUILD_COST[k]; },
  buildLv: (S, id) => LV(by(BUILDS, id).l0 + Core.vl(S, id) * 2),
  canBuild: (S, id) => { const c = Core.buildCost(S, id); return !!c && S.coin >= c && S.lv >= Core.buildLv(S, id); },
  build(S, id) { if (!Core.canBuild(S, id)) return false; S.coin -= Core.buildCost(S, id); S.vil[id] = Core.vl(S, id) + 1; Core.count(S, 'build'); Core.count(S, 'b_' + id); Core.fillOrders(S); return true; },
  fillOrders(S) { while (S.orders.length < 3 + (Core.vl(S, 'road') + 1 >> 1)) S.orders.push(Core.order(S)); },
  /* ---- 装備 ---- */
  gdef: g => by(GEARS, g.g),
  // 強化で伸びるのは上がる力だけ。下がる分は変わらない
  geff: g => { const o = {}, b = Core.gdef(g).b; for (const k in b) o[k] = b[k] > 0 ? Math.round(b[k] * (1 + g.p * .12)) : b[k]; return o; },
  gval: g => Core.geff(g)[GMAIN[Core.gdef(g).s]],
  gscore: g => { const e = Core.geff(g), a = Core.gdef(g).s === 'a' ? .8 : 0; return (e.atk || 0) * 2 + (e.def || 0) * (3 + a) + (e.hp || 0) * .4; },
  worn: (S, bid, s) => S.gear.find(g => g.on === bid && Core.gdef(g).s === s),
  addGear(S, id, t = null) { const g = { u: S.gid++, g: id, p: 0, t, on: null }; S.gear.push(g); return g; },
  tierCan: (S, t) => t <= Core.vl(S, 'gear'),
  buyGear(S, id) { const d = by(GEARS, id); if (!Core.tierCan(S, d.t) || S.coin < d.cost) return null; S.coin -= d.cost; Core.count(S, 'geared'); return Core.addGear(S, id); },
  craftNeed: d => ({ coin: Math.round(d.cost * .3), mats: [['m' + d.t, 8 + d.t * 2], ...(d.t > 1 ? [['m' + (d.t - 1), 6]] : [])] }),
  hasM: (S, need) => need.every(([i, n]) => (S.mats[i] || 0) >= n),
  craft(S, id) { const d = by(GEARS, id), n = Core.craftNeed(d); if (!Core.tierCan(S, d.t) || S.coin < n.coin || !Core.hasM(S, n.mats)) return null; S.coin -= n.coin; for (const [i, k] of n.mats) S.mats[i] -= k; Core.count(S, 'geared'); return Core.addGear(S, id, Math.random() < .4 ? pickOne(Object.keys(TRAITS)) : null); },
  plusNeed: g => { const d = Core.gdef(g); return { coin: Math.round(d.cost * .08 * (g.p + 1)), mats: [['m' + d.t, 2 + g.p]] }; },
  plusCap: S => Math.min(PLUS_MAX, Core.vl(S, 'gear') * 2),
  plus(S, u) { const g = S.gear.find(g => g.u === u); if (!g || g.p >= Core.plusCap(S)) return false; const n = Core.plusNeed(g); if (S.coin < n.coin || !Core.hasM(S, n.mats)) return false; S.coin -= n.coin; for (const [i, k] of n.mats) S.mats[i] -= k; g.p++; S.st.plus = Math.max(S.st.plus || 0, g.p); return true; },
  gsell: g => Math.round(Core.gdef(g).cost * (.35 + g.p * .06) * (g.t ? 1.25 : 1)),
  sellGear(S, u) { const g = S.gear.find(g => g.u === u); if (!g || g.on) return 0; const c = Core.gsell(g); S.gear = S.gear.filter(x => x !== g); S.coin += c; return c; },
  equip(S, bid, u) { const g = S.gear.find(g => g.u === u); if (!g || S.trip) return false; const o = Core.worn(S, bid, Core.gdef(g).s); if (o) o.on = null; g.on = bid; return true; },
  strip(S, u) { const g = S.gear.find(g => g.u === u); if (g && !S.trip) g.on = null; },
  // いちばん強い装備を、連れていく順に配る
  best(S, ids) { if (S.trip) return; for (const g of S.gear) if (ids.includes(g.on)) g.on = null; for (const s of 'wac') { const a = S.gear.filter(g => !g.on && Core.gdef(g).s === s).sort((x, y) => Core.gscore(y) - Core.gscore(x)); ids.forEach((id, i) => { if (a[i]) a[i].on = id; }); } },
  /* ---- 探検 ---- */
  alv: b => { let l = 1, x = b.ax || 0; while (l < 40 && x >= 24 * Math.pow(l, 1.7)) { x -= 24 * Math.pow(l, 1.7); l++; } return l; },
  stat(S, bid) {
    const b = S.buns.find(b => b.id === bid), l = Core.alv(b), job = by(BUNS, bid).job, G = s => Core.worn(S, bid, s), E = ['w', 'a', 'c'].map(G).filter(Boolean).map(Core.geff), v = k => E.reduce((a, e) => a + (e[k] || 0), 0), sk = 1 + Core.sk(S, 'hero') * .02, coat = G('a') ? Core.gval(G('a')) * 2 : 0, tr = ['w', 'a', 'c'].map(s => G(s)?.t);
    return { l, job, atk: Math.round((8 + l * 2 + v('atk')) * (job === 'harvest' ? 1.25 : 1) * sk), def: Math.max(0, Math.round((l + v('def')) * sk)), hp: Math.round((36 + l * 7 + Core.hearts(b) * 5 + v('hp') + coat) * (1 + Core.vl(S, 'inn') * .06) * sk), tr, w: G('w'), a: G('a'), c: G('c') };
  },
  power: (S, ids) => ids.reduce((a, id) => { const s = Core.stat(S, id); return a + s.atk * 2 + s.def * 3 + s.hp * .4; }, 0) | 0,
  // 目安：その段の装備を着けた3匹
  need: i => [165, 420, 680, 1030, 1520][i],
  partyMax: S => 2 + (Core.vl(S, 'inn') >= 1) + (Core.vl(S, 'inn') >= 3),
  areaOpen: (S, i) => S.lv >= AREAS[i].lv && (i === 0 || !!S.boss[i - 1]),
  leave(S, i, ids, food) {
    const a = AREAS[i]; ids = ids.filter(id => S.buns.some(b => b.id === id)).slice(0, Core.partyMax(S)); if (S.trip || !ids.length || !Core.areaOpen(S, i) || S.coin < a.cost) return false;
    const bag = {}; let n = 0; for (const k in food) { const m = Math.min(food[k], S.inv[k] || 0, 5 - n); if (m > 0) { bag[k] = m; n += m; S.inv[k] -= m; } }
    S.coin -= a.cost; Core.count(S, 'trip'); S.trip = { a: i, step: 0, who: ids.map(id => { const s = Core.stat(S, id); return { id, hp: s.hp, max: s.hp }; }), food: bag, loot: { coin: 0, seeds: {}, mats: {}, gear: [] }, foe: null, ax: 0, routes: Core.routes(0) }; return true;
  },
  routes: st => st >= TRIP_LEN - 1 ? ['boss'] : Object.keys(ROUTES).sort(() => Math.random() - .5).slice(0, 2),
  alive: T => T.who.filter(w => w.hp > 0),
  gain1(o, k, n) { o[k] = (o[k] || 0) + n; },
  // 拾い物。戻り値は画面に出す一覧
  find(S, { mats = 0, seeds = 0, gear = 0, coin = 0, up = .1 }) {
    const T = S.trip, t = T.a + 1, L = T.loot, out = [], st = Core.alive(T).map(w => Core.stat(S, w.id)), luck = 1 + st.filter(s => s.job === 'plant').length * .3 + st.filter(s => s.tr.includes('luck')).length * .25;
    if (mats) { const id = 'm' + (t > 1 && Math.random() < .25 ? t - 1 : t), n = Math.max(1, Math.round(mats * luck)); Core.gain1(L.mats, id, n); out.push([id, n]); }
    if (Math.random() < seeds * luck) { const id = pickOne(AREAS[T.a].seeds), n = seeds >= 1 ? Math.round(seeds) : 1 + (Math.random() < .3); Core.gain1(L.seeds, id, n); out.push([id, n]); }
    if (Math.random() < gear) { const gt = Math.min(5, t + (Math.random() < up)), g = { g: pickOne(GEARS.filter(d => d.t === gt)).id, t: Math.random() < .6 ? pickOne(Object.keys(TRAITS)) : null }; L.gear.push(g); out.push(['gear', g]); }
    if (coin) { const n = Math.round(coin * AREAS[T.a].cost * (.8 + Math.random() * .5)); L.coin += n; out.push(['coin', n]); }
    return out;
  },
  spawn(S, boss) {
    const T = S.trip, a = AREAS[T.a], [name, k, col] = boss ? a.boss : pickOne(a.foes), m = 1 + T.step * .05, n = .7 + T.who.length * .15, hp = Math.round(FOE.hp[T.a] * m * n * (boss ? 3 : 1)); T.foe = { name, k, col, boss: !!boss, hp, max: hp, atk: Math.round(FOE.atk[T.a] * m * (boss ? 1.25 : 1)), def: FOE.def[T.a] };
  },
  go(S, route) {
    const T = S.trip; if (!T || T.foe || !T.routes.includes(route)) return null; T.step++;
    if (route === 'boss') { Core.spawn(S, 1); return { k: 'boss' }; }
    const p = { grass: { gather: .6, foe: .3, trap: .1 }, beast: { foe: .68, chest: .25, trap: .07 }, quiet: { rest: .38, gather: .34, foe: .28 } }[route]; let x = Math.random(), k; for (k in p) if ((x -= p[k]) < 0) break;
    T.routes = Core.routes(T.step); const deep = 1 + T.step * .12;
    if (k === 'foe') { Core.spawn(S); return { k }; }
    if (k === 'gather') return { k, got: Core.find(S, { mats: span(2, 4) * deep, seeds: .45 * deep }) };
    if (k === 'chest') return { k, got: Core.find(S, { gear: .6, coin: .5 * deep, mats: 2 }) };
    if (k === 'rest') { for (const w of Core.alive(T)) w.hp = Math.min(w.max, Math.round(w.hp + w.max * .3)); return { k }; }
    const hit = []; for (const w of Core.alive(T)) { const d = Math.min(w.hp - 1, Math.round(w.max * (.1 + Math.random() * .08))); w.hp -= d; hit.push([w.id, d]); } return { k: 'trap', hit };
  },
  foeTurn(S, guard, ev) {
    const T = S.trip, f = T.foe; for (let n = f.boss && T.who.length > 2 ? 2 : 1; n--;) { const a = Core.alive(T); if (!a.length) break; const w = pickOne(a), s = Core.stat(S, w.id), d = Math.min(w.hp, Math.max(1, Math.round((f.atk * (.85 + Math.random() * .3) - s.def * .55) * (guard ? .45 : 1) * (s.tr.includes('hard') ? .82 : 1)))); w.hp -= d; ev.push({ k: 'hurt', id: w.id, d, down: w.hp <= 0 }); }
    if (!Core.alive(T).length) ev.push({ k: 'lose', ...Core.finish(S, 0) });
  },
  // 1回分の行動。起きたことを順番に返す
  fight(S, cmd) {
    const T = S.trip, f = T?.foe; if (!f) return []; const ev = [];
    if (cmd === 'run') { if (f.boss) return []; if (Math.random() < .65) { T.foe = null; return [{ k: 'ran' }]; } ev.push({ k: 'noRun' }); }
    if (cmd === 'fight') for (const w of Core.alive(T)) { if (f.hp <= 0) break; const s = Core.stat(S, w.id), cr = Math.random() < .08 + (s.tr.includes('crit') ? .15 : 0), d = Math.max(1, Math.round((s.atk * (.85 + Math.random() * .3) - f.def * .6) * (cr ? 1.9 : 1))); f.hp = Math.max(0, f.hp - d); ev.push({ k: 'hit', id: w.id, d, cr }); }
    if (f.hp <= 0) {
      const ax = Math.round([9, 24, 60, 130, 260][T.a] * (f.boss ? 5 : 1)), deep = 1 + T.step * .12; T.foe = null; T.ax += ax; const ups = []; for (const w of T.who) { const b = S.buns.find(b => b.id === w.id), l = Core.alv(b); b.ax = (b.ax || 0) + (w.hp > 0 ? ax : ax / 2); if (Core.alv(b) > l) { ups.push(w.id); if (w.hp > 0) { const m = Core.stat(S, w.id).hp; w.hp += m - w.max; w.max = m; } } }
      if (!f.boss) { ev.push({ k: 'win', name: f.name, ups, got: Core.find(S, { mats: span(1, 3) * deep, seeds: .16 * deep, gear: .13 }) }); return ev; }
      const got = [...Core.find(S, { mats: 9, seeds: 3, gear: 1, coin: 3, up: .35 }), ...Core.find(S, { seeds: 2 })]; S.boss[T.a] = (S.boss[T.a] || 0) + 1; Core.count(S, 'boss' + (T.a + 1)); ev.push({ k: 'win', name: f.name, ups, got, boss: 1 }, { k: 'home', ...Core.finish(S, 1) }); return ev;
    }
    for (const w of Core.alive(T)) { const s = Core.stat(S, w.id); if (s.tr.includes('heal')) w.hp = Math.min(w.max, w.hp + Math.round(w.max * .05)); if (cmd === 'guard') w.hp = Math.min(w.max, w.hp + Math.round(w.max * .07)); if (s.job === 'water' && cmd !== 'run') { const t = Core.alive(T).sort((a, b) => a.hp / a.max - b.hp / b.max)[0], h = Math.min(t.max - t.hp, Math.round(6 + s.l * 2 + t.max * .05)); if (h > 0) { t.hp += h; ev.push({ k: 'heal', id: t.id, d: h }); } } }
    Core.foeTurn(S, cmd === 'guard', ev); return ev;
  },
  foodHeal: id => { const d = by(DISHES, id); return Math.min(.9, .3 + d.sell / 3000 + (d.rare ? .15 : 0)); },
  eat(S, id) { const T = S.trip; if (!T || !(T.food[id] > 0)) return []; T.food[id]--; const r = Core.foodHeal(id), ev = []; for (const w of T.who) { if (w.hp <= 0) { if (r < .5) continue; } const h = Math.min(w.max - w.hp, Math.round(w.max * (w.hp > 0 ? r : r * .5))); if (h > 0) { w.hp += h; ev.push({ k: 'heal', id: w.id, d: h }); } } if (T.foe) Core.foeTurn(S, false, ev); return ev; },
  // 帰る。ok=0 は全員が倒れたとき：拾い物の半分をなくす
  finish(S, ok) {
    const T = S.trip, L = T.loot, h = n => ok ? n : Math.floor(n / 2), r = { ok, a: T.a, step: T.step, ax: T.ax, coin: h(L.coin), seeds: {}, mats: {}, gear: [] };
    S.coin += r.coin; for (const k in L.seeds) { const n = h(L.seeds[k]); if (n) { r.seeds[k] = n; Core.gain1(S.seeds, k, n); S.know[k] = 1; } } for (const k in L.mats) { const n = h(L.mats[k]); if (n) { r.mats[k] = n; Core.gain1(S.mats, k, n); } }
    for (const g of L.gear) if (ok || Math.random() < .5) { r.gear.push({ ...g }); Core.addGear(S, g.g, g.t); } for (const k in T.food) if (T.food[k]) Core.gain1(S.inv, k, T.food[k]);
    r.up = Core.gain(S, Math.round(T.step * (6 + T.a * 9))); S.trip = null; S.last = r; return r;
  },
  back(S) { return S.trip && !S.trip.foe ? Core.finish(S, 1) : null; },
  dishLock: (S, d) => d.lv > S.lv || (d.rare && !d.need.some(([i]) => S.know[i])),
});
