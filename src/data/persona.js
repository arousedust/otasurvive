// ============================================================
// 组合判定算法 (Combinatorial Persona Engine)
// 根据 traits 五维数值生成最终的「身份标签」
// ============================================================

// 五维定义
export const TRAIT_META = {
  gui:        { name: '龟',     desc: '对不公待遇的忍受度', color: '#60a5fa' },
  brahmin:    { name: '婆罗门', desc: '身份优越感',         color: '#a78bfa' },
  gachi:      { name: '噶比',   desc: '类似恋爱的沉迷深度', color: '#ff2d95' },
  sugarDaddy: { name: '老头',   desc: '消费金钱的意愿度',   color: '#ffd700' },
  ekkai:      { name: '厄介',   desc: '现场应援的狂热度',   color: '#39ff14' }
};

// 组合标签 (Top 2 任意顺序匹配)
export const COMBO_DICT = [
  { traits: ['sugarDaddy', 'gachi'], title: '大老公',       rarity: 'UR',  quote: '又爆币又走心，你是地偶圈活着的传说，也是被榨得最干的那个。' },
  { traits: ['brahmin', 'ekkai'],    title: '赛博乐子人',   rarity: 'SR',  quote: '一分钱不花，到处网暴引战。你爱的不是她，是混乱本身。' },
  { traits: ['gui', 'sugarDaddy'],   title: '纯金ATM',      rarity: 'SSR', quote: '花最多的钱，挨最毒的打。你的温柔一文不值，但你的钱包很有用。' },
  { traits: ['gui', 'gachi'],        title: '终极龟噶',     rarity: 'SSR', quote: '明知是海王还往里跳，你的爱比太平洋还深，比太平洋还咸。' },
  { traits: ['ekkai', 'gachi'],      title: '狂热殉道者',   rarity: 'SSR', quote: 'mix喊到吐血，切聊切到破产。你不是粉丝，你是行走的应援机器。' },
  { traits: ['brahmin', 'sugarDaddy'], title: '氪金婆罗门', rarity: 'SR',  quote: '一边鄙视一边爆米，你的优越感都是花钱买来的。' },
  { traits: ['gui', 'ekkai'],        title: '受虐狂信徒',   rarity: 'SR',  quote: '被打还要喊真香，你的斯德哥尔摩综合征已经晚期了。' },
  { traits: ['brahmin', 'gachi'],    title: '高傲殉情者',   rarity: 'SR',  quote: '嘴上说着不屑，身体却诚实地杵在杆位。你的傲娇骗不了任何人。' }
];

// 单维度标签 (Fallback)
export const SINGLE_DICT = {
  gui:        { title: '纯血龟男/女',   rarity: 'R',  quote: '她只是没时间回你消息，绝对不是在陪别的榜一大哥。' },
  brahmin:    { title: '地偶婆罗门',     rarity: 'R',  quote: '你高高在上地审视着一切，却连一张合影券都没买过。' },
  gachi:      { title: '重度噶恋',       rarity: 'SR', quote: '你的爱太沉重了，保安已经在后台盯了你半个月了。' },
  sugarDaddy: { title: '无情爆币老头',   rarity: 'SR', quote: '感情？不需要。你只是享受用金钱砸出C位的那种枯燥的快乐。' },
  ekkai:      { title: '沸腾的厄介',     rarity: 'SR', quote: 'Livehouse不是你的家，打Call打到骨折也掩盖不了你是个危险分子的事实。' }
};

// 稀有度配色
export const RARITY_STYLE = {
  'R':   { color: '#9ca3af', label: 'R',   glow: 'rgba(156,163,175,0.4)' },
  'SR':  { color: '#a78bfa', label: 'SR',  glow: 'rgba(167,139,250,0.5)' },
  'SSR': { color: '#ffd700', label: 'SSR', glow: 'rgba(255,215,0,0.6)' },
  'UR':  { color: '#ff2d95', label: 'UR',  glow: 'rgba(255,45,149,0.7)' }
};

/**
 * 生成身份标签
 * @param {Object} traits - { gui, brahmin, gachi, sugarDaddy, ekkai }
 * @returns {{ title, rarity, quote, combo: boolean, topTraits: string[] }}
 */
export function generatePersona(traits) {
  // 按数值从大到小排序
  const sorted = Object.entries(traits)
    .filter(([k]) => TRAIT_META[k])
    .sort((a, b) => b[1] - a[1]);

  const top1 = sorted[0]?.[0];
  const top2 = sorted[1]?.[0];

  if (!top1) {
    return { title: '路人甲', rarity: 'N', quote: '你只是路过的普通人，连荧光棒都没买过。', combo: false, topTraits: [] };
  }

  // 优先匹配组合字典（Top2 任意顺序）
  for (const combo of COMBO_DICT) {
    const [a, b] = combo.traits;
    if ((top1 === a && top2 === b) || (top1 === b && top2 === a)) {
      return { ...combo, combo: true, topTraits: [top1, top2] };
    }
  }

  // Fallback：单维度
  const single = SINGLE_DICT[top1];
  return { ...single, combo: false, topTraits: [top1] };
}

/**
 * 死因映射
 */
export const DEATH_CAUSE = {
  money:  '交不起房租流落街头',
  mental: '精神彻底崩溃退圈',
  energy: '连续熬夜导致心梗进ICU'
};
