/* うさファーム：データとルール（画面に依存しない部分） */
// 作物はうさぎが食べるものだけ。g：hay＝牧草、veg＝野菜、fruit＝果物
const CROPS = [
  { id: 'carrot', name: 'にんじん', g: 'veg', lv: 1, cost: 0, sell: 3, time: 12, xp: 1 },
  { id: 'timothy1', name: 'チモシー1番刈り', g: 'hay', lv: 1, cost: 2, sell: 4, time: 18, xp: 1 },
  { id: 'timothy2', name: 'チモシー2番刈り', g: 'hay', lv: 2, cost: 3, sell: 6, time: 25, xp: 3 },
  { id: 'komatsuna', name: '小松菜', g: 'veg', lv: 2, cost: 4, sell: 8, time: 30, xp: 4 },
  { id: 'italian', name: 'イタリアンライグラス', g: 'hay', lv: 3, cost: 6, sell: 13, time: 45, xp: 5 },
  { id: 'berry', name: 'いちご', g: 'fruit', lv: 3, cost: 7, sell: 15, time: 50, xp: 6 },
  { id: 'oats', name: 'オーツヘイ', g: 'hay', lv: 4, cost: 12, sell: 25, time: 75, xp: 8 },
  { id: 'cabbage', name: 'キャベツ', g: 'veg', lv: 4, cost: 15, sell: 30, time: 90, xp: 9 },
  { id: 'chingen', name: 'チンゲン菜', g: 'veg', lv: 5, cost: 22, sell: 45, time: 120, xp: 11 },
  { id: 'apple', name: 'りんご', g: 'fruit', lv: 5, cost: 29, sell: 60, time: 160, xp: 14 },
  { id: 'orchard', name: 'オーチャードグラス', g: 'hay', lv: 6, cost: 36, sell: 75, time: 180, xp: 15 },
  { id: 'celery', name: 'セロリ', g: 'veg', lv: 6, cost: 44, sell: 90, time: 220, xp: 18 },
  { id: 'timothy3', name: 'チモシー3番刈り', g: 'hay', lv: 7, cost: 55, sell: 110, time: 240, xp: 19 },
  { id: 'blueberry', name: 'ブルーベリー', g: 'fruit', lv: 7, cost: 60, sell: 130, time: 280, xp: 21 },
  { id: 'broccoli', name: 'ブロッコリー', g: 'veg', lv: 8, cost: 80, sell: 170, time: 340, xp: 24 },
  { id: 'banana', name: 'バナナ', g: 'fruit', lv: 9, cost: 110, sell: 225, time: 420, xp: 27 },
  { id: 'bermuda', name: 'バミューダグラス', g: 'hay', lv: 9, cost: 125, sell: 255, time: 480, xp: 30 },
  { id: 'shiso', name: '大葉', g: 'veg', lv: 10, cost: 155, sell: 320, time: 560, xp: 33 },
  { id: 'papaya', name: 'パパイヤ', g: 'fruit', lv: 10, cost: 170, sell: 355, time: 620, xp: 35 },
  { id: 'alfalfa', name: 'アルファルファ', g: 'hay', lv: 11, cost: 230, sell: 480, time: 780, xp: 41 },
  { id: 'moon', name: '月にんじん', g: 'veg', lv: 12, cost: 370, sell: 770, time: 1100, xp: 51 },
  { id: 'barley', name: '大麦若葉', g: 'hay', lv: 14, cost: 430, sell: 900, time: 1000, xp: 52 },
  { id: 'rucola', name: 'ルッコラ', g: 'veg', lv: 16, cost: 480, sell: 1000, time: 1040, xp: 54 },
  { id: 'pear', name: '梨', g: 'fruit', lv: 18, cost: 540, sell: 1120, time: 1080, xp: 56 },
  { id: 'melon', name: 'メロン', g: 'fruit', lv: 21, cost: 600, sell: 1250, time: 1120, xp: 58 },
  { id: 'klein', name: 'クレイングラス', g: 'hay', lv: 24, cost: 670, sell: 1400, time: 1160, xp: 61 },
  { id: 'basil', name: 'バジル', g: 'veg', lv: 27, cost: 750, sell: 1560, time: 1200, xp: 64 },
  { id: 'mango', name: 'マンゴー', g: 'fruit', lv: 30, cost: 830, sell: 1740, time: 1240, xp: 67 },
  { id: 'gold', name: '黄金のチモシー', g: 'hay', lv: 35, cost: 1000, sell: 2100, time: 1300, xp: 72 },
];
const WOOL = { id: 'wool', name: 'もふ毛', sell: 40 };
// 料理：1回で3皿できる
const DISHES = [
  { id: 'cookie', name: '牧草クッキー', lv: 6, need: [['timothy1', 6], ['carrot', 6]], sell: 25, time: 40, xp: 11 },
  { id: 'salad', name: '葉っぱサラダ', lv: 6, need: [['komatsuna', 5], ['cabbage', 4]], sell: 95, time: 70, xp: 15 },
  { id: 'dango', name: 'いちごの牧草だんご', lv: 7, need: [['berry', 6], ['italian', 5]], sell: 95, time: 90, xp: 18 },
  { id: 'roll', name: 'キャベツの牧草ロール', lv: 7, need: [['cabbage', 5], ['orchard', 3]], sell: 225, time: 150, xp: 25 },
  { id: 'bake', name: 'りんごのオーツ焼き', lv: 8, need: [['apple', 5], ['oats', 5]], sell: 255, time: 200, xp: 29 },
  { id: 'parfait', name: 'ベリーとバナナのパフェ', lv: 9, need: [['blueberry', 5], ['banana', 3]], sell: 800, time: 320, xp: 39 },
  { id: 'plate', name: 'ごちそうプレート', lv: 11, need: [['alfalfa', 3], ['papaya', 3], ['broccoli', 4]], sell: 1910, time: 460, xp: 49 },
  { id: 'cake', name: '月にんじんケーキ', lv: 12, need: [['moon', 4], ['berry', 6]], sell: 1900, time: 600, xp: 58 },
  { id: 'galette', name: '梨と大麦若葉のガレット', lv: 18, need: [['pear', 4], ['barley', 3]], sell: 4300, time: 650, xp: 64 },
  { id: 'greens', name: 'ルッコラとバジルのサラダ', lv: 27, need: [['basil', 3], ['rucola', 4]], sell: 5200, time: 700, xp: 72 },
  { id: 'smoothie', name: 'メロンマンゴースムージー', lv: 30, need: [['melon', 3], ['mango', 3]], sell: 5600, time: 750, xp: 80 },
];
const BIZ = [
  { id: 'stall', name: '野菜直売所', short: '直売所', lv: 4, cost: 1000, d: '野菜や料理を並べると、お客さんが順に買っていく。画面を閉じているあいだも、少しずつ売れる。' },
  { id: 'cook', name: '野菜料理屋さん', short: '料理屋さん', lv: 6, cost: 5000, d: '畑の野菜で料理を作る。料理は、野菜のまま売るより高い。' },
  { id: 'part', name: '料理屋さんと提携', short: '提携', lv: 8, cost: 6000, d: '町の料理屋さんと契約し、野菜をまとめて納める。信頼が上がるほど高く買ってもらえる。' },
  { id: 'net', name: 'オンライン販売', short: 'オンライン', lv: 10, cost: 20000, d: '野菜や料理を10個入りの箱で全国へ発送する。評価の星が増えるほど高く売れる。' },
];
const PARTNERS = [
  { id: 'p1', breed: 'nether', name: 'ネザーのサラダ亭', lv: 8, cost: 2000, want: ['carrot', 'komatsuna', 'cabbage', 'chingen', 'celery', 'broccoli', 'rucola', 'basil'] },
  { id: 'p2', breed: 'holland', name: 'ロップの牧草カフェ', lv: 9, cost: 10000, want: ['timothy1', 'timothy2', 'timothy3', 'italian', 'oats', 'orchard', 'bermuda', 'alfalfa', 'barley', 'klein', 'gold'] },
  { id: 'p3', breed: 'rex', name: 'レッキスの果物パーラー', lv: 11, cost: 25000, want: ['apple', 'blueberry', 'banana', 'papaya', 'pear', 'melon', 'mango'] },
];
// お店の拡張：段階1〜5。UP_COSTは開店費用の何倍か
const FILL = [0, 20, 14, 9, 5, 4, 3, 2]; // 店番のうさぎが、自分で並べる・料理を出す間隔（秒）。拡張1回目から
const RANK_MAX = 8, UP_COST = [0, 1.5, 4, 10, 25, 50, 100, 200];
const RANK = { slots: [3, 4, 5, 6, 6, 6, 6, 6], cap: [20, 30, 40, 60, 100, 150, 220, 300], sec: [8, 7, 6, 5, 4, 3.2, 2.5, 2], pots: [2, 3, 4, 5, 6, 7, 8, 9], cook: [1, .95, .9, .85, .8, .7, .6, .5], serve: [10, 9, 8, 7, 6, 5, 4, 3], wait: [120, 105, 90, 75, 60, 50, 40, 30], bonus: [0, .05, .1, .15, .2, .3, .4, .5], ships: [3, 4, 5, 6, 8, 10, 12, 15], send: [180, 160, 140, 120, 100, 85, 70, 60] };
const MENU_UP = 1.6, MENU_MAX = 20, STALL_UP = 1.3, BOX = 10, STARS = [0, 3, 8, 16, 30];
/* お客さん：うさぎの品種。mark＝模様、c2＝模様の色、ec＝耳の色 */
const BREEDS = [
  ['nether', 'ネザーランドドワーフ', '#f0a868', '#cf8548', { ear: 'short', mark: 'tan', c2: '#ffe9cf', size: .86 }],
  ['holland', 'ホーランドロップ', '#d9a26c', '#a8744a', { ear: 'lop', mark: 'point', c2: '#8a5f45', size: .92 }],
  ['lion', 'ライオンヘッド', '#fff0d8', '#e5c79b', { mane: '#dba765', size: .92 }],
  ['minirex', 'ミニレッキス', '#8d6a58', '#6a4c3e', { size: .92, dark: 1 }],
  ['dutch', 'ダッチ', '#fffaf4', '#e3d8dd', { mark: 'dutch', c2: '#5d5260' }],
  ['hotot', 'ドワーフホト', '#fffdf9', '#e6dde2', { ear: 'short', mark: 'ring', c2: '#4a3f4b', size: .88 }],
  ['mini', 'ミニウサギ', '#c9a07a', '#a17a57', { mark: 'tan', c2: '#f5e3cc' }],
  ['minilop', 'ミニロップ', '#fffaf4', '#e3d3cc', { ear: 'lop', mark: 'broken', c2: '#c98f5f' }],
  ['fuzzy', 'アメリカンファジーロップ', '#e6dcef', '#bfb0cf', { ear: 'lop', wooly: 1, size: .94 }],
  ['jersey', 'ジャージーウーリー', '#b9b7c9', '#918fa6', { ear: 'short', wooly: 1, size: .9 }],
  ['angora', 'イングリッシュアンゴラ', '#fffaf6', '#e6dbe0', { wooly: 2, tuft: 1 }],
  ['himalaya', 'ヒマラヤン', '#fffaf4', '#e8dfe2', { mark: 'point', c2: '#5f4a4a', eye: '#d9586e' }],
  ['cali', 'カリフォルニアン', '#fffaf4', '#e3d8dd', { mark: 'point', c2: '#4a4048', eye: '#c94a62', size: 1.08 }],
  ['nzw', 'ニュージーランドホワイト', '#ffffff', '#e8e0e4', { eye: '#e0607a', size: 1.08 }],
  ['jw', '日本白色種', '#fffdfb', '#eadfe3', { ear: 'tall', eye: '#e0607a', size: 1.05 }],
  ['chinchilla', 'チンチラ', '#aeb2bf', '#868b9b', { mark: 'tan', c2: '#eceef2' }],
  ['rex', 'レッキス', '#d08a5a', '#a9673d', { mark: 'tan', c2: '#f8dcc0' }],
  ['frlop', 'フレンチロップ', '#a9927e', '#836d5b', { ear: 'lop', mark: 'tan', c2: '#e9dccb', size: 1.16 }],
  ['enlop', 'イングリッシュロップ', '#e9b87f', '#c48f56', { ear: 'long', size: 1.08 }],
  ['flemish', 'フレミッシュジャイアント', '#b59c84', '#8e765f', { ear: 'tall', mark: 'tan', c2: '#e8dac8', size: 1.24 }],
  ['spot', 'イングリッシュスポット', '#fffaf4', '#e3d8dd', { mark: 'spot', c2: '#54495a' }],
  ['harle', 'ハーレクイン', '#f3b06a', '#cf8a45', { mark: 'half', c2: '#5e4f55' }],
  ['tan', 'タン', '#5d4b52', '#43343b', { mark: 'tan', c2: '#e08e4e', dark: 1 }],
  ['marten', 'シルバーマーチン', '#55505f', '#3d3847', { mark: 'tan', c2: '#e6e4ec', dark: 1 }],
  ['fox', 'シルバーフォックス', '#5f6072', '#444558', { mark: 'silver', c2: '#dfe3f0', dark: 1 }],
  ['sable', 'アメリカンセーブル', '#a58877', '#7d6354', { mark: 'point', c2: '#5a4338' }],
  ['hare', 'ベルジアンヘア', '#cf7f48', '#a55f30', { ear: 'tall', mark: 'tan', c2: '#f5d6b4' }],
  ['petite', 'ブリタニアプチ', '#fffaf4', '#e8dcdf', { ear: 'short', eye: '#d9586e', size: .8 }],
  ['checker', 'チェッカードジャイアント', '#fffaf4', '#e0d6dc', { mark: 'spot', c2: '#4a5a78', size: 1.2 }],
  ['satin', 'サテン', '#e9c3a0', '#c99a72', { mark: 'point', c2: '#c58a63' }],
].map(([id, name, fur, sh, o]) => ({ id, name, fur, sh, inn: '#ffc6cf', ear: 'up', job: null, ...o }));
const anyBreed = () => BREEDS[Math.floor(Math.random() * BREEDS.length)].id;
const YIELD = 3;
const JOBS = { water: '水やり係', harvest: '収穫係', plant: '種まき係' };
const BUNS = [
  { id: 'shiro', name: 'しろ', kind: '白うさぎ', job: 'water', lv: 1, cost: 0, like: 'carrot', fur: '#fffaf4', sh: '#e9dce0', inn: '#ffc2cf', ear: 'up' },
  { id: 'mocha', name: 'もか', kind: '茶うさぎ', job: 'harvest', lv: 2, cost: 120, like: 'timothy2', fur: '#d9a877', sh: '#bd8656', inn: '#ffd2c4', ear: 'up' },
  { id: 'mofu', name: 'もふ', kind: 'たれ耳うさぎ', job: 'plant', lv: 4, cost: 500, like: 'berry', fur: '#cfc6d6', sh: '#ab9fb8', inn: '#ffc8d6', ear: 'lop' },
  { id: 'kuro', name: 'くろ', kind: '黒うさぎ', job: 'water', lv: 5, cost: 1500, like: 'oats', fur: '#65586d', sh: '#4a3f54', inn: '#d99aae', ear: 'up', dark: 1 },
  { id: 'panda', name: 'ぱんだ', kind: 'ぶちうさぎ', job: 'harvest', lv: 6, cost: 3500, like: 'apple', fur: '#fffaf4', sh: '#e3d8dd', inn: '#ffc2cf', ear: 'up', patch: '#6b5b68' },
  { id: 'mikan', name: 'みかん', kind: 'オレンジうさぎ', job: 'plant', lv: 8, cost: 7000, like: 'orchard', fur: '#ffb877', sh: '#e7945a', inn: '#ffe0cf', ear: 'lop' },
  { id: 'leo', name: 'れお', kind: 'ライオンうさぎ', job: 'harvest', lv: 10, cost: 15000, like: 'banana', fur: '#ffe3b3', sh: '#e8bd80', inn: '#ffc9b5', ear: 'up', mane: '#e0a25c' },
  { id: 'luna', name: 'るな', kind: '月うさぎ', job: 'water', lv: 13, cost: 40000, like: 'moon', fur: '#dccffa', sh: '#b7a3e6', inn: '#fff0b0', ear: 'up', moon: 1 },
];
const DECOS = [
  { id: 'flower', name: '花だん', cost: 150, lv: 2 },
  { id: 'bench', name: 'きのこベンチ', cost: 500, lv: 3 },
  { id: 'lamp', name: 'にんじんランプ', cost: 1200, lv: 4 },
  { id: 'pond', name: '小さな池', cost: 3500, lv: 6 },
  { id: 'mill', name: '風車', cost: 9000, lv: 8 },
  { id: 'sakura', name: 'さくらの木', cost: 24000, lv: 10 },
];
const PLOTS = 24, PLOT_COST = [0, 0, 0, 0, 50, 140, 350, 750, 1500, 2800, 5000, 9000, 14000, 20000, 28000, 40000, 55000, 75000, 100000, 130000, 170000, 220000, 280000, 350000];
const HEARTS = [5, 15, 35, 70, 120];
// 前の版の作物を、近い値段の新しい作物に置きかえる
const OLD = { kabu: 'timothy2', tomato: 'oats', corn: 'timothy3', pumpkin: 'banana' };
const QUESTS = [
  { t: '畑を押して、にんじんの種を3か所にまく', k: 'plant', n: 3, r: 10, old: 0 },
  { t: 'しずくの出た畑を押して、水を3回やる', k: 'water', n: 3, r: 10, old: 1 },
  { t: '育った作物を押して、3回収穫する', k: 'harvest', n: 3, r: 15, old: 2 },
  { t: 'うさぎを押して、ごはんをあげる', k: 'feed', n: 1, r: 15, old: 3 },
  { t: '「おとどけ」で注文を1件届ける', k: 'deliver', n: 1, r: 20, old: 4 },
  { t: '看板のある空き地を押して、畑を広げる', k: 'plots', n: 5, r: 40, old: 5 },
  { t: 'もふもふになったうさぎを押して、もふ毛をとる', k: 'brush', n: 1, r: 40, old: 6 },
  { t: '「うさぎ」で2匹目を迎える', k: 'buns', n: 2, r: 60, old: 7 },
  { t: '注文を5件届ける', k: 'deliver', n: 5, r: 100, old: 8 },
  { t: '「買い物」で飾りを1つ買う', k: 'decos', n: 1, r: 100, old: 9 },
  { t: '畑を8面に広げる', k: 'plots', n: 8, r: 250, old: 10 },
  { t: 'うさぎを4匹にする', k: 'buns', n: 4, r: 500, old: 11 },
  { t: '「商店街」で野菜直売所を開く', k: 'biz_stall', n: 1, r: 500 },
  { t: '直売所で作物を20個売る', k: 'stall', n: 20, r: 600 },
  { t: 'お客さんを10種類迎える', k: 'seen', n: 10, r: 800 },
  { t: 'お店を1回拡張する', k: 'up', n: 1, r: 1000 },
  { t: '注文を25件届ける', k: 'deliver', n: 25, r: 900, old: 12 },
  { t: '「商店街」で野菜料理屋さんを開く', k: 'biz_cook', n: 1, r: 1500 },
  { t: '料理を3回作る', k: 'cook', n: 3, r: 1500 },
  { t: '畑を12面に広げる', k: 'plots', n: 12, r: 1500, old: 13 },
  { t: '町の料理屋さん1軒と契約する', k: 'partners', n: 1, r: 2500 },
  { t: '提携先に3回納品する', k: 'part', n: 3, r: 3000 },
  { t: '月にんじんを収穫する', k: 'h_moon', n: 1, r: 3000, old: 14 },
  { t: 'オンライン販売を始める', k: 'biz_net', n: 1, r: 5000 },
  { t: 'オンラインで3箱発送する', k: 'net', n: 3, r: 5000 },
  { t: '8匹のうさぎをそろえる', k: 'buns', n: 8, r: 8000, old: 15 },
  { t: '飾りを6つそろえる', k: 'decos', n: 6, r: 8000, old: 16 },
  { t: '3軒すべての料理屋さんと提携する', k: 'partners', n: 3, r: 10000 },
  { t: '月にんじんケーキを作る', k: 'c_cake', n: 1, r: 12000 },
  { t: 'オンライン販売で星5つになる', k: 'stars', n: 5, r: 30000 },
  { t: 'お客さん30種類をすべて迎える', k: 'seen', n: 30, r: 30000 },
];
// 村と探検の目標を、これまでの目標の間に入れる。o2＝入れる前の番号
QUESTS.forEach((q, i) => { q.o2 = i; });
const Q3 = 15, addQ = (k, ...a) => QUESTS.splice(QUESTS.findIndex(q => q.o2 === k) + 1, 0, ...a);
addQ(14, { t: '「村」で施設を1つ建てる', k: 'build', n: 1, r: 800 }, { t: '「村」に装備屋さんを建てる', k: 'b_gear', n: 1, r: 600 }, { t: '装備屋さんで装備を1つ手に入れる', k: 'geared', n: 1, r: 500 }, { t: '「探検」で未開拓の地へ出発する', k: 'trip', n: 1, r: 600 }, { t: '持ち帰った珍しい種を畑に植える', k: 'rare', n: 1, r: 1500 });
addQ(18, { t: '料理屋さんで料理を5皿出す', k: 'served', n: 5, r: 1500 }, { t: '朝つゆの草原のぬしを追いはらう', k: 'boss1', n: 1, r: 3000 });
addQ(21, { t: '装備を+3まで強化する', k: 'plus', n: 3, r: 3000 }, { t: 'こもれびの森のぬしを追いはらう', k: 'boss2', n: 1, r: 8000 });
addQ(24, { t: '霧の渓谷のぬしを追いはらう', k: 'boss3', n: 1, r: 25000 });
addQ(30, { t: '凍てつく雪山のぬしを追いはらう', k: 'boss4', n: 1, r: 80000 }, { t: '星降る火山のぬしを追いはらう', k: 'boss5', n: 1, r: 250000 }, { t: '星と虹のフルコースを作る', k: 'c_star', n: 1, r: 300000 }, { t: '村の施設をすべて最大まで広げる', k: 'build', n: 30, r: 500000 });
QUESTS.push({ t: '11の仕事をすべて自動にする', k: 'autos', n: 11, r: 400000 }, { t: '畑を24面すべて広げる', k: 'plots', n: 24, r: 600000 });
// 目標のごほうび：遊び始めの小さいもの以外は6割にする（上から2けたに丸める）
const REWARD = .6;
for (const q of QUESTS) if (q.r > 40) { const v = q.r * REWARD, u = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 1); q.r = Math.round(v / u) * u; }
const by = (a, id) => a.find(x => x.id === id);
const item = id => id === 'wool' ? WOOL : crop(id) || by(DISHES, id) || by(MATS, id);
// レベル4からは、上がるほど多くの経験がいる
const xpFor = l => Math.round(8 * Math.pow(l, 2.15) * (1 + Math.max(0, l - 3) * .8));
// 必要レベル：表に書いた段階（1〜35）を、実際のレベル（1〜50）に引きのばす。l0＝段階、lv＝実際のレベル
const LV = l => l <= 3 ? l : Math.round(l + .0608 * Math.pow(l - 3, 1.59));
// 前の版の記録を、同じものが開いているレベルに直す。lvvなし＝引きのばす前、2＝最大100だった版
const LV2 = l => l <= 3 ? l : Math.round(l + .36 * Math.pow(l - 3, 1.5));
const nowLv = r => { const v = r.lv || 1; if (r.lvv === 3) return v; if (!r.lvv) return LV(v); let l = 1; while (LV2(l + 1) <= v) l++; const a = LV2(l), b = LV2(l + 1); return LV(l) + Math.floor((LV(l + 1) - LV(l)) * (v - a) / (b - a)); };
const stretch = (...a) => { for (const x of a.flat()) { x.l0 = x.lv; x.lv = LV(x.l0); } };
stretch(CROPS, DISHES, BIZ, PARTNERS, BUNS, DECOS);
// 引きのばす前の記録のレベルと経験を、同じものが開いているレベルに直す
// くり返し目標：1回達成するごとに、技ポイントを1もらえる
const LOOPS = [
  { k: 'deliver', n: 30, t: n => `注文を${n}件届ける` }, { k: 'harvest', n: 200, t: n => `作物を${n}回収穫する` }, { k: 'cook', n: 30, t: n => `料理を${n}回作る` }, { k: 'trip', n: 4, t: n => `探検に${n}回出かける` }, { k: 'net', n: 20, t: n => `オンラインで${n}箱発送する` },
  { k: 'served', n: 80, t: n => `料理屋さんで料理を${n}皿出す` }, { k: 'feed', n: 60, t: n => `うさぎにごはんを${n}回あげる` }, { k: 'part', n: 25, t: n => `提携先に${n}回納品する` }, { k: 'stall', n: 200, t: n => `直売所で作物を${n}個売る` }, { k: 'brush', n: 25, t: n => `もふ毛を${n}回とる` },
];
const Core = {
  snack: 0,
  fresh(now) {
    const S = { v: 1, coin: 20, xp: 0, lv: 1, plots: Array.from({ length: 4 }, () => ({ c: null, p: 0, wet: 0, last: null })), inv: {}, buns: [Core.bun('shiro')], orders: [], deco: [], biz: {}, seen: {}, seeds: {}, know: {}, mats: {}, gear: [], gid: 1, vil: {}, boss: {}, trip: null, last: null, auto: {}, autoOff: {}, autoSeed: 'mix', first: true, sk: {}, pt: 0, loop: null, lvv: 3, autoT: 0, cartT: 0, q: 0, qv: 3, skip: 0, skip2: 0, st: {}, seed: 'carrot', snd: true, mus: true, t: now };
    S.orders.push({ who: 'nether', need: [['carrot', 3]], coin: 18, xp: 4 });
    while (S.orders.length < 3) S.orders.push(Core.order(S));
    return S;
  },
  bun: id => ({ id, tum: 4, love: 0, wool: 0 }),
  // 保存データが欠けていても遊べるように補う
  load(raw, now) {
    const S = Core.fresh(now);
    if (!raw || raw.v !== 1) return S;
    for (const k in S) if (raw[k] !== undefined && raw[k] !== null) S[k] = raw[k];
    if (raw.lvv !== 3) { const r = Math.min(.99, S.xp / xpFor(S.lv)); S.lv = nowLv(raw); S.xp = Math.floor(xpFor(S.lv) * r); S.lvv = 3; const p = Core.points(S); if (p < 0) S.pt -= p; }
    const nw = id => OLD[id] || id;
    for (const o of S.plots) { o.c = nw(o.c); o.last = nw(o.last); } S.seed = by(CROPS, nw(S.seed)) ? nw(S.seed) : 'carrot';
    const inv = {}; for (const k in S.inv) if (item(nw(k))) inv[nw(k)] = (inv[nw(k)] || 0) + S.inv[k]; S.inv = inv;
    for (const o of S.orders) if (o.need) { if (!by(BREEDS, o.who)) o.who = anyBreed(); o.need = o.need.map(([i, n]) => [nw(i), n]).filter(([i]) => item(i)); }
    S.buns = S.buns.filter(b => by(BUNS, b.id)); if (!S.buns.length) S.buns = [Core.bun('shiro')];
    if (raw.qv === 2 && raw.q > Q3) { S.skip2 = raw.q; S.q = Q3; }
    if (raw.qv === undefined && raw.q > 12) { S.skip = raw.q; S.q = 12; } // 目標を増やす前の記録：受け取り済みの目標は飛ばす
    if (!S.auto.sow) S.autoSeed = 'mix';
    S.qv = 3; if (S.biz.cook && !S.biz.cook.menu) { S.biz.cook.menu = Array(S.biz.cook.rank + 1).fill(null); S.biz.cook.acc = 0; } Core.ev = []; Core.quest(S);
    S.away = Math.max(0, (now - S.t) / 1000 || 0);
    Core.absent(S, S.away); S.t = now;
    return S;
  },
  speed: S => 1 + S.deco.length * .06 + Core.vl(S, 'water') * .08 + Core.sk(S, 'grow') * .02,
  hearts: b => HEARTS.filter(n => b.love >= n).length,
  tumMax: b => 8 + Core.hearts(b) * 2 + Core.snack,
  advance(S, sec) {
    for (const o of S.plots) {
      if (!o.c || o.p >= 1) continue;
      const r = Core.speed(S) / crop(o.c).time; let d = sec;
      if (o.wet > 0) { const tt = o.wet / (2 * r); if (d < tt) { o.p += 2 * r * d; o.wet -= 2 * r * d; d = 0; } else { o.p += o.wet; o.wet = 0; d -= tt; } }
      o.p = Math.min(1, o.p + r * d); if (o.p >= 1) o.wet = 0;
    }
    for (const b of S.buns) if (b.tum > 0) b.wool = Math.min(1, b.wool + sec / 100);
    Core.trade(S, sec);
    S.orders = S.orders.map(o => { if (!o.wait) return o; const w = o.wait - sec; return w > 0 ? { wait: w } : Core.order(S); });
  },
  left(S, o) { const r = Core.speed(S) / crop(o.c).time, rem = 1 - o.p, w = Math.min(o.wet, rem); return w / (2 * r) + (rem - w) / r; },
  order(S) {
    const pool = CROPS.filter(c => c.lv <= S.lv).slice(S.lv < LV(14) ? -7 : -12), need = [], k = Math.min(pool.length, 1 + (Math.random() < .5) + (S.lv > 5 && Math.random() < .35));
    const bag = [...pool].sort(() => Math.random() - .5).slice(0, k);
    for (const c of bag) need.push([c.id, 2 + Math.floor(Math.random() * (k > 1 ? 4 : 6))]);
    if ((S.st.brush || 0) > 0 && Math.random() < .22) need.push(['wool', 1]);
    const made = DISHES.filter(d => !d.rare && S.st['c_' + d.id]); if (made.length && Math.random() < .3) need[need.length - 1] = [made[Math.floor(Math.random() * made.length)].id, 1 + Math.floor(Math.random() * 2)];
    const v = need.reduce((a, [i, n]) => a + item(i).sell * n, 0), x = need.reduce((a, [i, n]) => a + (item(i).xp || 6) * n, 0);
    return { who: anyBreed(), need, coin: Math.round((v * 1.7 + 6) * (1 + Core.vl(S, 'road') * .05 + Core.sk(S, 'post') * .03)), xp: Math.max(3, Math.round(x * .8)) };
  },
  count(S, k, n = 1) { S.st[k] = (S.st[k] || 0) + n; },
  gain(S, x) { S.xp += x; let up = 0; while (S.xp >= xpFor(S.lv)) { S.xp -= xpFor(S.lv); S.lv++; up++; } return up; },
  // 畑を押したときに起こることを1つだけ決める
  what(S, i) { const o = S.plots[i]; if (!o) return i === S.plots.length ? 'open' : null; if (!o.c) return 'plant'; if (o.p >= 1) return 'harvest'; return o.wet > 0 ? null : 'water'; },
  plant(S, i, id) { const c = crop(id), o = S.plots[i]; if (!c || !o || o.c || c.lv > S.lv || S.coin < c.cost || (c.rare && !(S.seeds[id] > 0))) return false; if (c.rare) { S.seeds[id]--; Core.count(S, 'rare'); } S.coin -= c.cost; Object.assign(o, { c: id, p: 0, wet: 0, last: id }); Core.count(S, 'plant'); return true; },
  water(S, i) { if (Core.what(S, i) !== 'water') return false; S.plots[i].wet = .5; Core.count(S, 'water'); return true; },
  harvest(S, i) {
    if (Core.what(S, i) !== 'harvest') return null; const o = S.plots[i], c = crop(o.c), gold = Math.random() < .07 + Core.sk(S, 'ripe') * .01, n = Core.yld(S) * (gold ? 2 : 1);
    S.inv[c.id] = (S.inv[c.id] || 0) + n; o.c = null; o.p = 0; o.wet = 0; const seed = c.rare && Math.random() < .7; if (seed) S.seeds[c.id] = (S.seeds[c.id] || 0) + 1; Core.count(S, 'harvest'); Core.count(S, 'h_' + c.id);
    return { id: c.id, n, gold, seed, up: Core.gain(S, c.xp) };
  },
  can: (S, o) => !o.wait && o.need.every(([i, n]) => (S.inv[i] || 0) >= n),
  deliver(S, k) { const o = S.orders[k]; if (!o || !Core.can(S, o)) return null; for (const [i, n] of o.need) S.inv[i] -= n; S.coin += o.coin; Core.count(S, 'deliver'); Core.meet(S, o.who); const up = Core.gain(S, o.xp); S.orders[k] = { wait: 6 }; return { ...o, up }; },
  skip(S, k) { if (S.orders[k] && !S.orders[k].wait) S.orders[k] = { wait: 20 }; },
  sell(S, id, n) { n = Math.min(n, S.inv[id] || 0); if (n <= 0) return 0; S.inv[id] -= n; const g = item(id).sell * n; S.coin += g; return g; },
  feed(S, b, id) { const c = crop(id); if (!c || !(S.inv[id] > 0) || b.tum >= Core.tumMax(b)) return null; S.inv[id]--; const h = Core.hearts(b), like = by(BUNS, b.id).like === id; b.tum = Math.min(Core.tumMax(b), b.tum + 3 + (c.rare ? 9 : CROPS.indexOf(c) >> 1)); b.love += (like || c.rare ? 3 : 1) * (Core.aRun(S, 'care') > 2 ? 2 : 1); Core.count(S, 'feed'); return { like, up: Core.hearts(b) > h }; },
  brush(S, b) { if (b.wool < 1) return 0; b.wool = 0; const n = 1 + (Core.hearts(b) >= 3); S.inv.wool = (S.inv.wool || 0) + n; Core.count(S, 'brush'); return n; },
  /* ---- 商店街 ---- */
  ev: [],
  meet(S, id) { if (!by(BREEDS, id)) return; if (!S.seen[id]) Core.ev.push({ k: 'meet', id }); S.seen[id] = (S.seen[id] || 0) + 1; },
  rk: (S, id, k) => RANK[k][S.biz[id].rank - 1],
  upCost: (S, id) => S.biz[id].rank >= RANK_MAX ? 0 : by(BIZ, id).cost * UP_COST[S.biz[id].rank],
  upLv: (S, id) => LV(by(BIZ, id).l0 + S.biz[id].rank),
  upgrade(S, id) {
    const b = S.biz[id], c = b && Core.upCost(S, id); if (!c || S.coin < c || S.lv < Core.upLv(S, id)) return false; S.coin -= c; b.rank++; Core.count(S, 'up');
    if (id === 'stall') while (b.slots.length < Core.rk(S, id, 'slots')) b.slots.push(null);
    if (id === 'cook') while (b.pots.length < Core.rk(S, id, 'pots')) b.pots.push(null); if (id === 'cook') b.menu.push(null);
    return true;
  },
  trade(S, sec) {
    const { stall, cook, part, net } = S.biz, ev = (k, o) => Core.ev.push({ k, ...o });
    if (stall && !Core.idle) {
      stall.acc += sec; const STALL_SEC = Core.rk(S, 'stall', 'sec') / Core.brisk(S), FS = stall.hand ? 0 : FILL[stall.rank - 1], fill = () => Core.stock(S, 'stall', Core.stallKeep(S)); let turn = 0;
      if (FS) { stall.re = (stall.re || 0) + sec; if (stall.re >= FS) { stall.re = 0; const n = fill(); if (n) ev('shelf', { n }); } }
      while (stall.acc >= STALL_SEC * Core.calmly(S)) {
        if (FS && sec > FS && ++turn % 5 === 0) fill(); let a = stall.slots.filter(Boolean); if (!a.length && FS && sec > FS && fill()) a = stall.slots.filter(Boolean); if (!a.length) { stall.acc = 0; break; }
        stall.acc -= STALL_SEC * Core.calmly(S); const o = a[Math.floor(Math.random() * a.length)], n = Math.min(o.n, 1 + Math.floor(Math.random() * 3)), g = Math.round(item(o.id).sell * STALL_UP * Core.far(S) * n);
        o.n -= n; if (!o.n) stall.slots[stall.slots.indexOf(o)] = null; S.coin += g; Core.count(S, 'stall', n); Core.meet(S, anyBreed()); ev('stall', { coin: g, id: o.id, n });
      }
    }
    if (cook && !Core.idle) {
      // レストラン：作った料理をお客さんに出す
      const sec1 = Core.rk(S, 'cook', 'serve') / Core.brisk(S), FS = cook.hand ? 0 : FILL[cook.rank - 1], fill = () => Core.stock(S, 'cook', Core.keepD(S, cook.left ?? 5)); let turn = 0; cook.acc += sec;
      if (FS) { cook.re = (cook.re || 0) + sec; if (cook.re >= FS) { cook.re = 0; const n = fill(); if (n) ev('dish', { n }); } }
      while (cook.acc >= sec1) { if (FS && sec > FS && ++turn % 5 === 0) fill(); let a = cook.menu.filter(Boolean); if (!a.length && FS && sec > FS && fill()) a = cook.menu.filter(Boolean); if (!a.length) { cook.acc = 0; break; } cook.acc -= sec1; const o = a[Math.floor(Math.random() * a.length)], g = Math.round(item(o.id).sell * MENU_UP * Core.far(S)); if (!--o.n) cook.menu[cook.menu.indexOf(o)] = null; S.coin += g; Core.count(S, 'served'); Core.meet(S, anyBreed()); ev('serve', { coin: g, id: o.id }); }
    }
    if (cook) cook.pots = cook.pots.map(p => { if (!p) return p; p.t -= sec; if (p.t > 0) return p; S.inv[p.id] = (S.inv[p.id] || 0) + 3; ev('cook', { id: p.id, n: 3 }); return null; });
    if (part) for (const p of Object.values(part.shops)) if (p.wait > 0) { p.wait -= sec; if (p.wait <= 0) p.wait = 0; }
    if (net) net.ships = net.ships.filter(b => { b.t -= sec; if (b.t > 0) return true; S.coin += b.coin; ev('net', { coin: b.coin, id: b.id }); return false; });
    // 拡張したお店では、うさぎが調理・納品・発送を引き受ける
    const due = (b, k, from) => { if (Core.idle || !b || b.rank < from || b[k + 'Off']) return false; b[k + 'T'] = (b[k + 'T'] || 0) + sec; if (b[k + 'T'] < FILL[b.rank - 1]) return false; b[k + 'T'] = 0; return true; };
    if (due(cook, 'make', 3)) Core.autoCook(S);
    if (due(part, 'give', 2)) for (const id in part.shops) { const r = Core.canGive(S, id) && Core.supply(S, id); if (r) ev('give', { coin: r.coin, up: r.up }); }
    if (due(net, 'send', 2)) { const r = Core.autoShip(S); if (r) ev('sent', { up: r.up }); }
  },
  openBiz(S, id) {
    const b = by(BIZ, id); if (S.biz[id] || S.lv < b.lv || S.coin < b.cost) return false; S.coin -= b.cost; Core.count(S, 'biz_' + id);
    S.biz[id] = { stall: { rank: 1, slots: [null, null, null], acc: 0 }, cook: { rank: 1, pots: [null, null], menu: [null, null], acc: 0 }, part: { rank: 1, shops: {} }, net: { rank: 1, ships: [] } }[id]; return true;
  },
  putShelf(S, id, mx = 1e9) { const a = S.biz.stall.slots; let k = a.findIndex(o => o?.id === id); if (k < 0) k = a.indexOf(null); if (k < 0) return 0; const n = Math.min(mx, S.inv[id] || 0, Core.rk(S, 'stall', 'cap') - (a[k]?.n || 0)); if (n <= 0) return 0; if (!a[k]) { a[k] = { id, n: 0 }; } a[k].n += n; S.inv[id] -= n; return n; },
  putMenu(S, id, mx = 1e9) { const a = S.biz.cook.menu; if (!by(DISHES, id)) return 0; let k = a.findIndex(o => o?.id === id); if (k < 0) k = a.indexOf(null); if (k < 0) return 0; const n = Math.min(mx, S.inv[id] || 0, MENU_MAX - (a[k]?.n || 0)); if (n <= 0) return 0; a[k] ||= { id, n: 0 }; a[k].n += n; S.inv[id] -= n; return n; },
  offMenu(S, k) { const a = S.biz.cook.menu, o = a[k]; if (!o) return; S.inv[o.id] = (S.inv[o.id] || 0) + o.n; a[k] = null; },
  offShelf(S, k) { const a = S.biz.stall.slots, o = a[k]; if (!o) return; S.inv[o.id] = (S.inv[o.id] || 0) + o.n; a[k] = null; },
  // 注文と納品で使う数。まとめて操作するときは、この分を残す
  wanted(S) { const w = {}; for (const a of [...S.orders.map(o => o.need), ...Object.values(S.biz.part?.shops || {}).map(o => o.need && [o.need])]) for (const [i, n] of a || []) w[i] = (w[i] || 0) + n; return w; },
  yld: S => YIELD + Core.aRun(S, 'soil'),
  // オンラインに回す、高く売れる作物。それ以外は直売所で売る
  tops: S => S.biz.net ? CROPS.filter(c => c.lv <= S.lv).sort((a, b) => b.sell - a.sell).slice(0, 4).map(c => c.id) : [],
  // 直売所用に多めに育てる、早くお金になる作物
  quick(S) { if (!S.biz.stall) return []; const T = Core.tops(S), r = c => (c.sell - c.cost / YIELD) / c.time; return CROPS.filter(c => c.lv <= S.lv && !T.includes(c.id)).sort((a, b) => r(b) - r(a)).slice(0, 3).map(c => c.id); },
  // うさぎが並べるお店では、品数が少ないほどお客さんがゆっくり来る（最大10倍）。並んだそばから売り切れず、種類がそろう
  calmly(S) { const b = S.biz.stall; return b.hand || !FILL[b.rank - 1] ? 1 : 1 / Math.max(.1, Math.min(1, b.slots.reduce((a, o) => a + (o ? o.n : 0), 0) / (b.slots.length * 8))); },
  // 直売所に並べず、倉庫に残す数。決めていないときは作物ごとに使い道で変える
  // 珍しい作物も並べる。決めていないときは、料理用に10個残す
  stallKeep(S) { const n = S.biz.stall?.left, w = Core.keep(S, n ?? 7); for (const c of RARE) w[c.id] = (w[c.id] || 0) + (n ?? 10); if (n != null) return w; for (const id of Core.tops(S)) w[id] += 12; for (const id of Core.quick(S)) w[id] = Math.min(w[id], 12); for (const o of S.orders) for (const [i, k] of o.need || []) w[i] = Math.max(w[i] || 0, k + 5); return w; },
  // 少ない料理から順に作る。注文と納品で使う作物には手を付けない
  autoCook(S, w = Core.wanted(S)) {
    const B = S.biz.cook; if (!B.pots.includes(null)) return null; const D = Core.due(S, 1), real = {}, q = Core.dueNeed(S, 1); for (const o of S.orders) for (const [i, n] of o.need || []) real[i] = (real[i] || 0) + n;
    // 注文と目標の料理を先に作り、その材料はほかの料理に使わない。提携先の予約よりも優先する
    for (const id in D) if (by(DISHES, id).need.every(([i, k]) => Core.spare(S, i, real) >= k)) return Core.cook(S, id);
    w = { ...w }; for (const i in q) w[i] = Math.max(w[i] || 0, (real[i] || 0) + q[i]); const have = d => (S.inv[d.id] || 0) + B.menu.reduce((a, o) => a + (o?.id === d.id ? o.n : 0), 0) + B.pots.filter(p => p?.id === d.id).length * 3;
    const d = DISHES.filter(d => !d.rare && !Core.dishLock(S, d) && have(d) < 20 && d.need.every(([i, k]) => Core.spare(S, i, w) >= k)).sort((a, b) => have(a) - have(b) || b.sell - a.sell)[0]; return d ? Core.cook(S, d.id) : null;
  },
  autoShip(S, w = Core.keep(S)) { if (S.biz.net.ships.length >= Core.rk(S, 'net', 'ships')) return null; const c = CROPS.filter(c => Core.spare(S, c.id, w) >= BOX).sort((a, b) => b.sell - a.sell)[0]; return c ? Core.ship(S, c.id) : (S.inv.wool || 0) >= 30 + BOX ? Core.ship(S, 'wool') : null; },
  // 自動で運ぶときに倉庫へ残す数：注文と納品の分＋作物をn個ずつ
  // 種まき機「おまかせ」：注文・納品・料理をふまえ、いちばん足りない作物を選ぶ
  // 6面に1面は、直売所用の作物を順番に育てる
  pick(S, i) { const Q = i % 6 === 5 ? Core.quick(S).filter(id => by(CROPS, id).cost <= S.coin) : []; if (Q.length) return Q.sort((a, b) => (S.inv[a] || 0) - (S.inv[b] || 0))[0]; const g = {}, w = Core.wanted(S); for (const o of S.plots) if (o.c) g[o.c] = (g[o.c] || 0) + Core.yld(S); const T = Core.tops(S), v = c => ((S.inv[c.id] || 0) + (g[c.id] || 0) - (w[c.id] || 0)) / (T.includes(c.id) ? 36 : 12); return CROPS.filter(c => c.lv <= S.lv && c.cost <= S.coin).sort((a, b) => v(a) - v(b) || b.sell - a.sell)[0]?.id; },
  keep(S, n = 5) { const w = Core.wanted(S), q = Core.dueNeed(S, 1); for (const i in q) w[i] = (w[i] || 0) + q[i]; for (const c of CROPS) w[c.id] = (w[c.id] || 0) + n; return w; },
  // 料理をn皿ずつ残す（探検に持っていく分）
  keepD(S, n) { const w = Core.wanted(S); for (const d of DISHES) w[d.id] = (w[d.id] || 0) + n; return w; },
  // 「おとどけ」の注文にまだ足りない作物（育てている分は、足りているとみなす）。注文の順に並ぶ
  // 注文・目標でこれから作る必要がある料理。q＝目標の分も含める
  due(S, q) {
    const B = S.biz.cook, r = {}; if (!B) return r; const w = Core.wanted(S), k = q && QUESTS[S.q]?.k; if (k?.startsWith('c_') && !S.st[k]) { const id = k.slice(2); w[id] = Math.max(w[id] || 0, (S.inv[id] || 0) + 1); }
    for (const d of DISHES) { if (d.rare || Core.dishLock(S, d)) continue; const n = (w[d.id] || 0) - (S.inv[d.id] || 0) - B.pots.filter(p => p?.id === d.id).length * 3; if (n > 0) r[d.id] = Math.ceil(n / 3); } return r;
  },
  // その料理に使う作物の数
  dueNeed(S, q) { const D = Core.due(S, q), w = {}; for (const id in D) for (const [i, n] of by(DISHES, id).need) w[i] = (w[i] || 0) + n * D[id]; return w; },
  // まだ足りない作物を、まく順に並べる。1 注文の作物（あと少しでそろう注文から） 2 注文の料理の材料 3 目標の分
  short(S, q) {
    const w = {}, r = [], miss = o => o.need.filter(([i, n]) => (S.inv[i] || 0) < n).length;
    const add = (id, n) => { w[id] = (w[id] || 0) + n; const c = by(CROPS, id); if (c && c.lv <= S.lv && !r.includes(id) && w[id] > (S.inv[id] || 0) + S.plots.filter(o => o.c === id).length * Core.yld(S)) r.push(id); };
    for (const o of S.orders.filter(o => o.need).sort((a, b) => miss(a) - miss(b))) for (const [i, n] of o.need) add(i, n);
    const D = Core.dueNeed(S); for (const id in D) add(id, D[id]); if (!q) return r;
    const G = Core.dueNeed(S, 1); for (const id in G) if (G[id] > (D[id] || 0)) add(id, G[id] - (D[id] || 0));
    const k = QUESTS[S.q]?.k; if (k?.startsWith('h_') && !S.st[k]) { const id = k.slice(2); add(id, Math.max(1, (S.inv[id] || 0) + 1 - (w[id] || 0))); }
    return r;
  },
  // 種まき機とうさぎが植える。注文の作物を先にしても、その畑の「前と同じ種」は変えない
  firstSeed: S => S.first ? Core.short(S, 1).find(id => by(CROPS, id).cost <= S.coin) : undefined,
  sow(S, i, ids) { const o = S.plots[i], l = o?.last, f = Core.firstSeed(S); if (f && Core.plant(S, i, f)) { if (l) o.last = l; return true; } return ids.some(id => id && Core.plant(S, i, id)); },
  spare(S, id, w) { return Math.max(0, (S.inv[id] || 0) - (w[id] || 0)); },
  stock(S, k, w = Core.wanted(S)) { const cook = k === 'cook', put = cook ? Core.putMenu : Core.putShelf; let t = 0; for (const c of (cook ? DISHES : [...CROPS, ...RARE.filter(c => w[c.id])]).filter(c => Core.spare(S, c.id, w) > 0).sort((a, b) => b.sell * Math.min(20, Core.spare(S, b.id, w)) - a.sell * Math.min(20, Core.spare(S, a.id, w)))) t += put(S, c.id, Core.spare(S, c.id, w)); return t; },
  feedAll(S) { const w = Core.wanted(S), a = [], low = CROPS.slice().sort((x, y) => x.sell - y.sell); for (const b of S.buns.filter(b => b.tum < Core.tumMax(b) / 2)) { let n = 0; while (b.tum < Core.tumMax(b) - 2) { const k = by(BUNS, b.id).like, id = Core.spare(S, k, w) > 0 ? k : low.find(c => Core.spare(S, c.id, w) > 0)?.id; if (!id || !Core.feed(S, b, id)) break; n++; } if (n) a.push(b.id); } return a; },
  has: (S, need) => need.every(([i, n]) => (S.inv[i] || 0) >= n),
  cook(S, id) { const d = by(DISHES, id), p = S.biz.cook.pots, k = p.indexOf(null); if (k < 0 || Core.dishLock(S, d) || !Core.has(S, d.need)) return null; for (const [i, n] of d.need) S.inv[i] -= n; p[k] = { id, t: d.time * Core.rk(S, 'cook', 'cook') }; Core.count(S, 'cook'); Core.count(S, 'c_' + id); return { up: Core.gain(S, d.xp) }; },
  want(S, id) { const w = by(PARTNERS, id).want.filter(i => by(CROPS, i).lv <= S.lv).sort((a, b) => by(CROPS, a).lv - by(CROPS, b).lv).slice(-4), i = w[Math.floor(Math.random() * w.length)]; return [i, 12 + Math.floor(Math.random() * 4) * 3]; },
  trust: p => Math.min(5, p.n / 2 | 0),
  pay: (S, p) => Math.round(item(p.need[0]).sell * p.need[1] * (1.8 + Core.trust(p) * .12 + Core.rk(S, 'part', 'bonus')) * Core.far(S)),
  sign(S, id) { const p = by(PARTNERS, id); if (S.biz.part.shops[id] || S.lv < p.lv || S.coin < p.cost) return false; S.coin -= p.cost; S.biz.part.shops[id] = { n: 0, wait: 0, need: Core.want(S, id) }; return true; },
  // 自動の納品は、「おとどけ」で使う分を残せるときだけ
  canGive(S, id) { const p = S.biz.part.shops[id], [i, n] = p.need; return !p.wait && (S.inv[i] || 0) >= n + S.orders.reduce((a, o) => a + (o.need || []).reduce((a, [k, m]) => a + (k === i ? m : 0), 0), 0); },
  supply(S, id) { const p = S.biz.part.shops[id]; if (!p || p.wait > 0 || !Core.has(S, [p.need])) return null; const coin = Core.pay(S, p), [i, n] = p.need, t = Core.trust(p); S.inv[i] -= n; S.coin += coin; p.n++; p.wait = Core.rk(S, 'part', 'wait'); p.need = Core.want(S, id); Core.count(S, 'part'); return { coin, better: Core.trust(p) > t, up: Core.gain(S, Math.round(by(CROPS, i).xp * n * .5)) }; },
  stars: S => STARS.filter(n => (S.st.net || 0) >= n).length,
  boxPay: (S, id) => Math.round(item(id).sell * BOX * (1.6 + Core.stars(S) * .15) * Core.far(S)),
  ship(S, id) { const n = S.biz.net; if (n.ships.length >= Core.rk(S, 'net', 'ships') || (S.inv[id] || 0) < BOX) return null; const coin = Core.boxPay(S, id), s = Core.stars(S); S.inv[id] -= BOX; n.ships.push({ id, t: Core.rk(S, 'net', 'send'), coin }); Core.count(S, 'net'); return { coin, better: Core.stars(S) > s, up: Core.gain(S, Math.round((item(id).xp || 6) * 4)) }; },
  canUp: (S, id) => { const c = Core.upCost(S, id); return !!c && S.coin >= c && S.lv >= Core.upLv(S, id); },
  // 商店街でいま手を付けられることがあるか
  todo(S, id) {
    const b = S.biz[id], d = by(BIZ, id); if (!b) return S.lv >= d.lv && S.coin >= d.cost; if (Core.canUp(S, id)) return true;
    if (id === 'stall') return b.slots.every(o => !o) && [...CROPS, ...DISHES].some(c => S.inv[c.id] > 0);
    if (id === 'cook') return b.pots.includes(null) && DISHES.some(d => !Core.dishLock(S, d) && Core.has(S, d.need));
    if (id === 'part') return PARTNERS.some(p => b.shops[p.id] ? !b.shops[p.id].wait && Core.has(S, [b.shops[p.id].need]) : S.lv >= p.lv && S.coin >= p.cost);
    return b.ships.length < Core.rk(S, 'net', 'ships') && [...CROPS, ...DISHES].some(c => S.inv[c.id] >= BOX);
  },
  quest(S) { while (QUESTS[S.q]?.old < S.skip || QUESTS[S.q]?.o2 < S.skip2) S.q++; return QUESTS[S.q]; },
  buyPlot(S) { const c = PLOT_COST[S.plots.length]; if (S.plots.length >= PLOTS || S.coin < c) return false; S.coin -= c; S.plots.push({ c: null, p: 0, wet: 0, last: null }); return true; },
  buyBun(S, id) { const b = by(BUNS, id); if (S.buns.some(x => x.id === id) || b.lv > S.lv || S.coin < b.cost) return false; S.coin -= b.cost; S.buns.push(Core.bun(id)); return true; },
  buyDeco(S, id) { const d = by(DECOS, id); if (S.deco.includes(id) || d.lv > S.lv || S.coin < d.cost) return false; S.coin -= d.cost; S.deco.push(id); return true; },
  qn(S, q) { return q.loop ? Math.max(0, (S.st[q.k] || 0) - q.b) : q.k === 'plots' ? S.plots.length : q.k === 'autos' ? Core.jobs(S).filter(j => j.r >= 1).length : q.k === 'buns' ? S.buns.length : q.k === 'decos' ? S.deco.length : q.k === 'seen' ? Object.keys(S.seen).length : q.k === 'partners' ? Object.keys(S.biz.part?.shops || {}).length : q.k === 'stars' ? (S.biz.net ? Core.stars(S) : 0) : S.st[q.k] || 0; },
  // いまの目標。すべて達成したあとは、くり返し目標が続く
  goal(S) {
    if (S.q < QUESTS.length) return QUESTS[S.q]; const L = S.loop ||= { i: 0, b: null }, d = LOOPS[L.i % LOOPS.length], r = Math.floor(L.i / LOOPS.length); L.b ??= S.st[d.k] || 0;
    const n = Math.round(d.n * (1 + Math.min(r, 12) * .25)); return { t: d.t(n), k: d.k, n, b: L.b, loop: 1 };
  },
  claim(S) { const q = Core.goal(S); if (q.loop) { if (Core.qn(S, q) < q.n) return 0; S.pt++; S.loop = { i: S.loop.i + 1, b: null }; Core.goal(S); return -1; } if (Core.qn(S, q) < q.n) return 0; S.q++; S.coin += q.r; Core.quest(S); return q.r; },
};
