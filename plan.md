# otasurvive
# Project: 地下偶像生存法则 (Idol Survival & Persona Test)
# Role: 资深独立游戏全栈开发者 / 互动叙事设计师
# Tech Stack: React, Tailwind CSS, Framer Motion, Recharts, Lucide-React

## 1. 核心概念 (Core Concept)
这是一款融合了《王权 (Reigns)》生存机制与“MBTI心理测试”的轻度 Roguelike H5 游戏。
- **表层玩法**：玩家在极度硬核的环境下生存尽可能多的周数。遵循“负预期收益”，在“慢性死亡”中做抉择。
- **中层机制**：包含“随机事件抽卡”、“标签驱动叙事”、“连续事件链”和“无法逃脱的事件死循环”。
- **底层逻辑**：系统后台记录玩家的【五维性格数值】，暴毙时生成“双轨制结算图”（客观生存周数 + 主观性格组合审判）。

## 2. 状态管理 (State Management)
使用 React Hook 管理以下核心状态：
- `gameState`: 'START' | 'PLAYING' | 'ENDING'
- `turn`: 当前存活周数 (从 1 开始，无上限，直到暴毙)
- `stats`: 显性生存资源 `{ money: 100, mental: 100, energy: 100 }`
- `tags`: string[] (当前拥有的状态标签，如 `['debt', 'sick']`)
- `traits`: 隐性五维性格数值，初始均为 0：
  - `gui`: 龟 (对不公待遇的忍受度)
  - `brahmin`: 婆罗门 (身份优越感)
  - `gachi`: 噶比 (类似恋爱的沉迷深度)
  - `sugarDaddy`: 老头 (消费金钱的意愿度)
  - `ekkai`: 厄介 (现场应援与互动的狂热/破坏度)

## 3. 事件池数据结构 (Event Pool Structure)
实现一个 `EVENT_DICT` 对象或数组。
**【核心新增】**：
- `isChainEvent`: 如果为 `true`，该事件不会被随机抽到，只能通过其他选项的 `nextEventId` 触发。
- `nextEventId`: 选项中的字段。如果存在，下一回合**强制**触发该 ID 的事件（用于实现事件链和死循环）。

```javascript
const EVENT_DICT = {
  // --- 1. 常规随机事件 ---
  "e_merch": {
    text: "今天是她的生日祭，推出了限定 1000 元的超大立牌。",
    condition: (tags) => true,
    options: [
      { text: "咬牙买爆！", effects: { money: -40, mental: +10 }, traits: { sugarDaddy: 30 } },
      { text: "太贵了，不买", effects: { mental: -20 }, traits: { brahmin: 20 } }
    ]
  },

  // --- 2. 连续事件链 (Event Chain) ---
  "e_scandal_1": {
    text: "【突发】微博爆出她和小男友的牵手照！",
    condition: (tags) => true,
    options: [
      { text: "我不信！等她亲自解释", effects: { mental: -30 }, traits: { gui: 30 }, nextEventId: "e_scandal_2" },
      { text: "立刻跑路", effects: { energy: -20 }, traits: { brahmin: 30 }, nextEventId: "e_scandal_2" }
    ]
  },
  "e_scandal_2": {
    isChainEvent: true, // 不会随机出现
    text: "【后续】她开启了紧急直播，哭着说那只是她的表哥...",
    options: [
      { text: "原谅她，打赏500元安慰", effects: { money: -20, mental: +20 }, traits: { gui: 40, sugarDaddy: 20 } },
      { text: "满口谎言！", effects: { energy: -20 }, traits: { ekkai: 40 } }
    ]
  },

  // --- 3. 事件死循环 (Event Loop) ---
  "e_stalker_loop": {
    text: "Live结束后，一个眼熟的狂热厄介粉把你堵在小巷里，向你借钱买周边。",
    condition: (tags) => true,
    options: [
      { text: "跟他讲道理 (无用)", effects: { energy: -20 }, traits: { brahmin: 10 }, nextEventId: "e_stalker_loop" }, // 核心：指向自己，形成死循环
      { text: "转身逃跑 (失败)", effects: { energy: -30 }, traits: { gui: 10 }, nextEventId: "e_stalker_loop" }, // 核心：指向自己
      { text: "破财消灾，给他200块", effects: { money: -20 }, traits: { gui: 30 } } // 没有 nextEventId，成功打破循环
    ]
  }
};
4. 核心游戏循环 (Game Loop)
实现 handleOptionClick(option) 函数，严格按以下顺序执行：
1. 应用资源变化：stats += option.effects。
2. 标签突变：处理 option.addTags 和 option.removeTags。
3. 隐性维度累加：将 option.traits 累加到全局 traits 中。
4. 暴毙判定 (Survival Check)： 
  • money <= 0 -> 死因："交不起房租流落街头"。
  • mental <= 0 -> 死因："精神彻底崩溃退圈"。
  • energy <= 0 -> 死因："连续熬夜导致心梗进ICU"。
5. 推进回合：如果未暴毙，turn + 1。
6. 事件抽卡 (核心逻辑更新)： 
  • 检查强制跳转：如果玩家刚才点击的 option 包含 nextEventId，则下一回合强制加载 EVENT_DICT[option.nextEventId]。
  • 否则随机抽取：从 EVENT_DICT 中过滤出 isChainEvent !== true 且满足 condition(tags) 的事件，随机抽取一个。
5. 核心算法：多维度组合标签生成器 (Combinatorial Persona Engine)
在触发结局时，根据最终的 traits 数值生成主观身份标签。
算法逻辑：
1. 将 traits 的 5 个维度按数值从大到小排序。
2. 获取数值最高的 Top 1 和 Top 2 维度。
3. 优先匹配组合字典 (Combo Dict)。如果 Top 1 和 Top 2 的组合匹配成功，返回组合标签。
4. 如果没有匹配的组合，则返回 Top 1 维度的单维度基础标签。
判定字典配置：
    // 组合标签 (Top 2 任意顺序匹配)
    const COMBO_DICT = [
    { traits: ['sugarDaddy', 'gachi'], title: "大老公", rarity: "UR", quote: "又爆币又走心，你是地偶圈活着的传说，也是被榨得最干的那个。" },
    { traits: ['brahmin', 'ekkai'], title: "赛博乐子人", rarity: "SR", quote: "一分钱不花，到处网暴引战。你爱的不是她，是混乱本身。" },
    { traits: ['gui', 'sugarDaddy'], title: "纯金ATM", rarity: "SSR", quote: "花最多的钱，挨最毒的打。你的温柔一文不值，但你的钱包很有用。" }
    ];

    // 单维度标签 (Fallback)
    const SINGLE_DICT = {
    gui: { title: "纯血龟男/女", rarity: "R", quote: "她只是没时间回你消息，绝对不是在陪别的榜一大哥。" },
    brahmin: { title: "地偶婆罗门", rarity: "R", quote: "你高高在上地审视着一切，却连一张合影券都没买过。" },
    gachi: { title: "重度噶恋", rarity: "SR", quote: "你的爱太沉重了，保安已经在后台盯了你半个月了。" },
    sugarDaddy: { title: "无情爆币老头", rarity: "SR", quote: "感情？不需要。你只是享受用金钱砸出C位的那种枯燥的快乐。" },
    ekkai: { title: "沸腾的厄介", rarity: "SR", quote: "Livehouse不是你的家，打Call打到骨折也掩盖不了你是个危险分子的事实。" }
    };
6. UI 与交互设计 (UI/UX Specifications)
    整体采用暗黑系、赛博朋克、地下Livehouse风格（深灰背景，粉色/荧光绿点缀）。
    游戏界面 (PLAYING)：
    • 顶部：显示 存活周数：X。
    • 资源栏：使用图标 (金币、爱心、闪电) 显示当前的三维数值。
    • 状态栏：如果当前有 tags，以小胶囊的形式显示在资源栏下方。
    • 主体：大字号显示事件文本，下方纵向排列选项按钮。点击选项时要有轻微的按压反馈。
    双轨制结算界面 (ENDING)：
    设计成类似“Livehouse电子票根”或“诊断书”的长图样式，分为上下两部分：
    1. 上半部分 [客观生存报告]：冷酷纪实风。显示：“你在地偶圈艰难存活了 [X] 周，最终因为 [死因] 而被迫退圈。”
    2. 下半部分 [主观身份审判]：浮夸霓虹风。超大字号显示生成的【身份标签】及稀有度。使用 Recharts 库渲染五维 traits 雷达图。显示对应的 quote 扎心评语。
    3. 底部操作区：提供“再活一次”按钮。
7. 交付要求
    请输出一个完整的、可运行的 React 单文件组件代码。包含所有状态逻辑、事件池示例（必须包含常规事件、连续事件链、死循环事件各至少一个，事件的设计参考）、组合判定算法和 Tailwind 样式。确保代码结构清晰，方便后续扩展。