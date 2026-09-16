// ============================================================
// 事件池 EVENT_DICT
// 基于「国内地下偶像文化」术语体系构建，事件类型覆盖：
// 1. 常规随机事件（isChainEvent 缺省/false）
// 2. 连续事件链（isChainEvent: true，仅由 nextEventId 触发）
// 3. 事件死循环（选项 nextEventId 指向自身，需特定选项打破）
//
// 选项字段说明：
//   effects      - 资源变化 { money, mental, energy }
//   traits       - 五维性格累加
//   addTags      - 添加状态标签
//   removeTags   - 移除状态标签
//   nextEventId  - 强制下一回合触发该事件（用于事件链/死循环）
//   toast        - 选择后的旁白文本（小弹窗，自动消失）
//   toastDuration- 旁白持续毫秒数（默认 3200）
// ============================================================

// 这些标签不显示在前端状态栏（纯后台逻辑用，如死循环触发条件）
export const HIDDEN_TAGS = ['embarrassed', 'scandaled', 'sl_involved', 'hooked'];

export const EVENT_DICT = {
  // ========== 一、常规随机事件（消费 / 演出 / 互动 / 社交 / 健康） ==========

  // --- 消费类 ---
  e_birthday_merch: {
    text: "今天是她的生日祭，推出了限定1000元的超大衣装立牌。STF在台前高喊「只剩最后3张了！」",
    condition: () => true,
    options: [
      { text: "咬牙买爆！这是信仰！", effects: { money: -40, mental: +12 }, traits: { sugarDaddy: 30, gachi: 10 }, toast: "立牌抱回家的那一刻，你觉得一切都值了。第二天醒来看着余额，沉默了。" },
      { text: "太贵了，远远看着就好", effects: { mental: -18 }, traits: { brahmin: 20 } },
      { text: "抢别人的预约转手倒卖", effects: { money: +25, mental: -8 }, traits: { ekkai: 15 }, addTags: ['scalper'], toast: "钱是赚到了，但同担群里已经有人开始骂黄牛了。你默默退出了群聊。" }
    ]
  },

  e_cheki_sale: {
    text: "终特前，STF宣布今晚特典券「10张送1张」，关门券额外送宿题切。",
    condition: () => true,
    options: [
      { text: "直接囤10张带签券", effects: { money: -35, mental: +15 }, traits: { sugarDaddy: 25, gachi: 10 } },
      { text: "只买2张普通切聊", effects: { money: -12, mental: +5 }, traits: {} },
      { text: "今天不切了，省钱", effects: { mental: -10 }, traits: { brahmin: 15 } }
    ]
  },

  e_online_stream: {
    text: "她在B站开了付费直播，门票30元，说是要表演新曲「ガチ恋口上」的solo版。",
    condition: () => true,
    options: [
      { text: "立刻买票进场", effects: { money: -8, mental: +10, energy: -5 }, traits: { gachi: 20 } },
      { text: "等录播，不花这个钱", effects: { mental: -5 }, traits: { brahmin: 10 } },
      { text: "开三个小号刷弹幕应援", effects: { money: -3, energy: -15, mental: +8 }, traits: { ekkai: 30 } }
    ]
  },

  e_far_travel: {
    text: "她在百京有场OM（单团公演），你在沪，远征机票+住宿要花不少。",
    condition: (tags) => !tags.includes('broke'),
    options: [
      { text: "请年假远征！0号位必须是我的", effects: { money: -45, energy: -25, mental: +20 }, traits: { gachi: 35, ekkai: 15 } },
      { text: "只买直播票远程支持", effects: { money: -10, mental: +5 }, traits: { gui: 10 } },
      { text: "下次吧，钱包顶不住", effects: { mental: -15 }, traits: { brahmin: 15 } }
    ]
  },

  e_merch_resale: {
    text: "闲鱼上有人转让她签过的团切，原价80，要价500。你盯着那张图看了很久。",
    condition: () => true,
    options: [
      { text: "认了，买下来", effects: { money: -25, mental: +10 }, traits: { sugarDaddy: 25, gachi: 10 } },
      { text: "举报黄牛", effects: { energy: -8, mental: +3 }, traits: { ekkai: 20 } },
      { text: "自己画一张假的安慰自己", effects: { mental: -15 }, traits: { gui: 20 } }
    ]
  },

  // --- 演出类 ---
  e_live_panic: {
    text: "拼盘现场，前排突然开始mosh开圈，你被撞到杆位上，肋骨一阵疼。",
    condition: () => true,
    options: [
      { text: "硬扛！杆位不能丢！", effects: { energy: -30, mental: +10 }, traits: { ekkai: 35, gachi: 15 } },
      { text: "退到女性观演区", effects: { mental: -8 }, traits: { gui: 15 } },
      { text: "加入mosh，以暴制暴", effects: { energy: -20, mental: +5 }, traits: { ekkai: 40 }, addTags: ['bruised'] }
    ]
  },

  e_call_mistake: {
    text: "新曲前奏响起，你信心满满地喊出了mix，结果喊错了拍——全场安静了两秒，她朝你这边看了一眼。",
    condition: () => true,
    options: [
      { text: "装作什么都没发生", effects: { mental: -20 }, traits: { gui: 25 }, toast: "那两秒钟的安静，在你脑子里回放了一整晚。" },
      { text: "更大声喊对拍补救", effects: { energy: -12, mental: +5 }, traits: { ekkai: 30 }, toast: "你成功带起了节奏，但旁边有人小声说了句「厄介」。" },
      { text: "当场社死，躲到后排", effects: { mental: -25, energy: -5 }, traits: { brahmin: 10 }, addTags: ['embarrassed'] }
    ]
  },

  e_stage_dive: {
    text: "演出高潮，她突然从舞台跳下来准备跳水！你正站在第一排。",
    condition: () => true,
    options: [
      { text: "第一个冲上去接住她", effects: { energy: -20, mental: +25 }, traits: { gachi: 40, ekkai: 25 }, toast: "你接住了她。她对你说了一声「谢谢」，然后被人群托走。那两秒钟，你觉得自己拥有了整个世界。" },
      { text: "象征性伸一下手", effects: { mental: -5 }, traits: { brahmin: 15 } },
      { text: "后退一步别被砸到", effects: { mental: -15 }, traits: { gui: 20 } }
    ]
  },

  e_encore: {
    text: "安可环节，全场齐喊「セーノー！」，她返场了，眼角带着泪。",
    condition: () => true,
    options: [
      { text: "声嘶力竭地喊她的名字", effects: { energy: -15, mental: +20 }, traits: { ekkai: 30, gachi: 15 } },
      { text: "安静欣赏这最后一刻", effects: { mental: +10 }, traits: { brahmin: 10 } },
      { text: "趁机去排队抢终特整理券", effects: { energy: -8, money: -10 }, traits: { sugarDaddy: 20 } }
    ]
  },

  // --- 特典会类 ---
  e_cheki_chat: {
    text: "轮到你切聊了。她笑着说：「今天画什么好呀？」你大脑一片空白。",
    condition: () => true,
    options: [
      { text: "「画一只小兔子吧，辛苦了」", effects: { money: -10, mental: +15 }, traits: { gachi: 25, gui: 10 }, toast: "她认真地在拍立得上画了只歪歪扭扭的兔子，说「像不像你？」你心跳漏了一拍。" },
      { text: "「写上我的名字，写大点！」", effects: { money: -10, mental: +8 }, traits: { ekkai: 25 } },
      { text: "「能加微信吗」", effects: { money: -10, mental: -30 }, traits: { ekkai: 40 }, addTags: ['warned'], toast: "她笑容僵了一秒，旁边的STF立刻走过来。你听见对讲机里传来一句「盯一下这个人」。" }
    ]
  },

  e_close_door: {
    text: "你是今晚最后一个关门切。STF暗示你「差不多可以了」，但她还在认真给你画宿题切。",
    condition: () => true,
    options: [
      { text: "主动说「辛苦了，我先走了」", effects: { mental: +10 }, traits: { gui: 30 } },
      { text: "一直聊到她画完为止", effects: { energy: -15, mental: +15 }, traits: { gachi: 30, sugarDaddy: 15 } },
      { text: "再加3张加时券", effects: { money: -20, mental: +18 }, traits: { sugarDaddy: 35 } }
    ]
  },

  e_dai_cheki: {
    text: "朋友今天加班来不了，让你代切。他说「帮我问问她最近有没有男朋友」。",
    condition: () => true,
    options: [
      { text: "如实转达问题", effects: { money: -8, mental: -15 }, traits: { ekkai: 35 }, addTags: ['warned'] },
      { text: "只切不问，朋友的事别掺和", effects: { money: -8, mental: +3 }, traits: { brahmin: 15 } },
      { text: "自己留着这张切", effects: { money: -8, mental: +10 }, traits: { gachi: 20, sugarDaddy: 10 } }
    ]
  },

  // --- 社交媒体类 ---
  e_weibo_sweet: {
    text: "你在微博发了反切图，她竟然回复了：「拍得好好看呀～下次还要来哦！」",
    condition: () => true,
    options: [
      { text: "截图保存，反复品鉴", effects: { mental: +20 }, traits: { gachi: 30, gui: 15 } },
      { text: "转发到超话炫耀", effects: { mental: +5 }, traits: { ekkai: 20 } },
      { text: "冷静，这是营业话术", effects: { mental: -5 }, traits: { brahmin: 25 } }
    ]
  },

  e_weibo_salt: {
    text: "你@了她三天，问演出信息，她始终没回复，却回复了另一个TO的评论。",
    condition: () => true,
    options: [
      { text: "她只是太忙了，理解理解", effects: { mental: -15 }, traits: { gui: 35 } },
      { text: "取关泄愤", effects: { mental: -10, energy: -5 }, traits: { ekkai: 25 } },
      { text: "本来就是单向奔赴，无所谓", effects: { mental: -5 }, traits: { brahmin: 20 } }
    ]
  },

  e_same_tankyo: {
    text: "超话里遇到个同担，主动私信你：「周末拼盘一起吗？我可以帮你占杆位。」",
    condition: () => true,
    options: [
      { text: "欣然接受，多个人照应", effects: { mental: +8, energy: +5 }, traits: { gui: 15 } },
      { text: "同担拒否，婉拒", effects: { mental: -3 }, traits: { gachi: 20 } },
      { text: "「杆位我自己抢，谢谢」", effects: { energy: -10, mental: +3 }, traits: { ekkai: 20, brahmin: 10 } }
    ]
  },

  e_anti_post: {
    text: "揭示板有人匿名投稿说她最近胖了，下面已经盖了几百楼，有人开始挂她的素颜照。",
    condition: () => true,
    options: [
      { text: "冲进去和黑粉对线", effects: { energy: -20, mental: -10 }, traits: { ekkai: 40 } },
      { text: "举报帖子，默默退出", effects: { energy: -5, mental: -8 }, traits: { gui: 20 } },
      { text: "「与我无关」划走", effects: { mental: -3 }, traits: { brahmin: 25 } }
    ]
  },

  // --- 健康/生活类 ---
  e_late_night: {
    text: "拼盘从晚上7点一直演到凌晨1点，你明天还要早会。",
    condition: () => true,
    options: [
      { text: "看到最后，早会算什么", effects: { energy: -30, mental: +10 }, traits: { gachi: 25, ekkai: 15 } },
      { text: "看完她的部分就撤", effects: { energy: -12, mental: +3 }, traits: { brahmin: 15 } },
      { text: "中途请假回家睡觉", effects: { mental: -20 }, traits: { gui: 10 } }
    ]
  },

  e_sick: {
    text: "你感冒了，38度。但她今晚有生日SP，全场发荧光棒色变更。",
    condition: () => true,
    options: [
      { text: "带病远征，吃药硬扛", effects: { energy: -35, mental: +15 }, traits: { gachi: 35, ekkai: 20 }, addTags: ['sick'], toast: "你又看到了她，感觉好像被治愈了。但出了Livehouse，身体告诉你并不是这样。", toastDuration: 3500 },
      { text: "在家看直播", effects: { money: -5, energy: -5, mental: +3 }, traits: { gui: 15 } },
      { text: "安心养病，错过就错过", effects: { mental: -25 }, traits: { brahmin: 20 } }
    ]
  },

  e_salary: {
    text: "工资到账了。打开银行APP，看了眼余额，又看了眼她周边预售的倒计时。",
    condition: () => true,
    options: [
      { text: "全梭哈，预购全套应援套装", effects: { money: +40, mental: +15 }, traits: { sugarDaddy: 40 } },
      { text: "留一半生活费，剩下买切聊券", effects: { money: +50, mental: +5 }, traits: { sugarDaddy: 15, gui: 10 } },
      { text: "存起来，理性消费", effects: { money: +60, mental: -5 }, traits: { brahmin: 25 } }
    ]
  },

  e_rent: {
    text: "房东催房租了。你看了看钱包，这个月在切聊上花得有点多。",
    condition: (tags) => !tags.includes('debt'),
    options: [
      { text: "借钱也要先交房租", effects: { money: -30, mental: -5 }, traits: { gui: 15 } },
      { text: "拖延几天，先把宿题切抢了", effects: { money: -15, mental: +8 }, traits: { gachi: 25, sugarDaddy: 15 }, addTags: ['debt'] },
      { text: "退掉宿题切预订单", effects: { mental: -20 }, traits: { brahmin: 20 } }
    ]
  },

  e_overtime: {
    text: "老板临时叫你加班，正好撞上她的拼盘披露时间。",
    condition: () => true,
    options: [
      { text: "请假去看披露", effects: { money: -15, mental: +12 }, traits: { gachi: 25 } },
      { text: "乖乖加班，看录播", effects: { money: +20, mental: -10 }, traits: { gui: 15 } },
      { text: "边加班边开小窗看直播", effects: { money: +15, energy: -15, mental: +3 }, traits: { brahmin: 15 } }
    ]
  },

  // --- 圈内生态类 ---
  e_newbie: {
    text: "现场来了个新规（初見），紧张地站在后排，手里攥着一张整理券不知道往哪走。",
    condition: () => true,
    options: [
      { text: "主动带他去排队，讲解规则", effects: { energy: -5, mental: +8 }, traits: { gui: 25 } },
      { text: "无视，各人各命", effects: { mental: -2 }, traits: { brahmin: 20 } },
      { text: "忽悠他把杆位让给你", effects: { mental: -5 }, traits: { ekkai: 35 }, addTags: ['asshole'] }
    ]
  },

  e_brahmin_lecture: {
    text: "中场休息，几个老炮儿在吧台高谈阔论：「现在的团不如透团时代的万分之一。」",
    condition: () => true,
    options: [
      { text: "附和几句，融入圈子", effects: { mental: +3 }, traits: { brahmin: 35 } },
      { text: "反驳：「时代在进步」", effects: { energy: -10, mental: -5 }, traits: { ekkai: 25 } },
      { text: "默默走开，不听废话", effects: { mental: -2 }, traits: { gui: 15 } }
    ]
  },

  e_graduation: {
    text: "她突然官宣毕业，最后一场演出定在月底。超话哭成一片。",
    condition: () => true,
    options: [
      { text: "买最贵的VIP票送她一程", effects: { money: -40, mental: -10, energy: -10 }, traits: { gachi: 40, sugarDaddy: 25 }, toast: "最后一场，她在安可时哭了。你也在台下哭了。这是你和她最近的一次，也是最后一次。" },
      { text: "转推其他成员，及时止损", effects: { mental: -20 }, traits: { brahmin: 30 }, toast: "你划掉了她的超话，关注了新团。手指在屏幕上停了很久，最后还是按下了确认。" },
      { text: "假装不知道，继续刷旧切", effects: { mental: -25 }, traits: { gui: 30 }, toast: "你反复翻看她一年前的切聊返图，假装明天还有演出。但日历不会说谎。" }
    ]
  },

  e_change_oshi: {
    text: "同团新来个披露成员，风格更对你的胃口。你开始动摇了。",
    condition: () => true,
    options: [
      { text: "改推！新人新气象", effects: { mental: +10 }, traits: { ekkai: 20, brahmin: 15 } },
      { text: "转推，两个都推（DD化）", effects: { money: -15, mental: +5 }, traits: { sugarDaddy: 20 } },
      { text: "忠诚！单推到底", effects: { mental: -8 }, traits: { gachi: 30, gui: 20 } }
    ]
  },

  e_off_meeting: {
    text: "有粉丝组织off会，AA制聚餐，她也会到场。",
    condition: () => true,
    options: [
      { text: "报名！能近距离接触", effects: { money: -20, mental: +15 }, traits: { gachi: 30 } },
      { text: "社恐，不去", effects: { mental: -5 }, traits: { gui: 15 } },
      { text: "去，但是为了蹭饭", effects: { money: -10, mental: -3 }, traits: { brahmin: 20 } }
    ]
  },

  // ========== 二、连续事件链 (Event Chain) ==========

  // --- 丑闻事件链 ---
  e_scandal_1: {
    text: "【突发】微博爆出她和一个小男生的牵手照，地点是某商场奶茶店。超话瞬间炸锅。",
    condition: (tags) => !tags.includes('scandaled'),
    options: [
      { text: "我不信！等她亲自解释", effects: { mental: -30 }, traits: { gui: 30 }, nextEventId: "e_scandal_2" },
      { text: "立刻跑路，及时止损", effects: { energy: -20, mental: -10 }, traits: { brahmin: 30 }, nextEventId: "e_scandal_2" },
      { text: "带头投板，锤死她", effects: { energy: -10, mental: -15 }, traits: { ekkai: 40 }, nextEventId: "e_scandal_2", addTags: ['scandaled'] }
    ]
  },
  e_scandal_2: {
    isChainEvent: true,
    text: "【后续】她开启紧急直播，眼眶通红地说那只是她的表哥，来上海找她玩的。",
    options: [
      { text: "原谅她，打赏500元安慰", effects: { money: -20, mental: +20 }, traits: { gui: 40, sugarDaddy: 20 } },
      { text: "满口谎言！脱粉回踩", effects: { energy: -15, mental: -10 }, traits: { ekkai: 40 } },
      { text: "半信半疑，先观望", effects: { mental: -15 }, traits: { brahmin: 25 } }
    ]
  },

  // --- 私联事件链 ---
  e_sl_1: {
    text: "【异常】切聊时她偷偷塞给你一张纸条，上面是她的私人微信号。",
    condition: (tags) => !tags.includes('sl_involved'),
    options: [
      { text: "立刻加她，这是特殊的羁绊", effects: { mental: +10 }, traits: { gachi: 40, gui: 20 }, nextEventId: "e_sl_2", addTags: ['sl_involved'], toast: "她居然给了你私人微信。你是特别的。你这么告诉自己。" },
      { text: "拍照举报到揭示板", effects: { energy: -10, mental: -10 }, traits: { ekkai: 30 }, nextEventId: "e_sl_2_b", toast: "你按下发送键的那一刻，手在发抖。你知道这会毁掉她，但你还是做了。" },
      { text: "当场上交STF", effects: { mental: -5 }, traits: { brahmin: 25 }, toast: "STF接过纸条，面无表情地看了你一眼，说「谢谢配合」。你不知道这是感激还是记住了你。" }
    ]
  },
  e_sl_2: {
    isChainEvent: true,
    text: "【私联中】她深夜给你发消息诉苦，说STF压榨她，你是她唯一的倾诉对象。",
    options: [
      { text: "沉浸式扮演她的男友，随叫随到", effects: { energy: -25, mental: +15 }, traits: { gachi: 50, gui: 30 }, nextEventId: "e_sl_3" },
      { text: "劝她走正规渠道维权", effects: { mental: -5 }, traits: { gui: 20 }, nextEventId: "e_sl_3" }
    ]
  },
  e_sl_2_b: {
    isChainEvent: true,
    text: "【曝光】你的举报帖在揭示板发酵，她被STF约谈，超话分裂成两派互撕。",
    options: [
      { text: "继续战斗，挖更多料", effects: { energy: -20, mental: -10 }, traits: { ekkai: 45 } },
      { text: "感到愧疚，删帖", effects: { mental: -20 }, traits: { gui: 25 } }
    ]
  },
  e_sl_3: {
    isChainEvent: true,
    text: "【东窗事发】有人扒出你们的聊天记录截图，恋营实锤。STF发出禁令：你被永久出禁。",
    options: [
      { text: "公开道歉，承担一切", effects: { mental: -40, energy: -15 }, traits: { gui: 40 } },
      { text: "反咬一口，说是她主动的", effects: { mental: -30 }, traits: { ekkai: 50, brahmin: 20 } },
      { text: "消失，注销所有账号", effects: { mental: -35, energy: -10 }, traits: { gui: 30 } }
    ]
  },

  // --- 生病事件链 ---
  e_sick_chain_1: {
    text: "【预兆】连轴看了三场拼盘，你开始咳嗽，嗓子完全哑了，mix喊不出来。",
    condition: (tags) => tags.includes('sick') || tags.includes('bruised'),
    options: [
      { text: "吃点润喉糖继续顶", effects: { energy: -15, mental: +3 }, traits: { gachi: 25, ekkai: 15 }, nextEventId: "e_sick_chain_2" },
      { text: "今晚的场不去了", effects: { mental: -15 }, traits: { brahmin: 15 } }
    ]
  },
  e_sick_chain_2: {
    isChainEvent: true,
    text: "【恶化】凌晨你烧到39度，但今天是她的生日SP，全场应援色变更。",
    options: [
      { text: "吃退烧药硬冲现场", effects: { energy: -40, mental: +15 }, traits: { gachi: 45, ekkai: 25 }, nextEventId: "e_sick_chain_3" },
      { text: "在家躺尸，错过就错过", effects: { mental: -30 }, traits: { gui: 20 } }
    ]
  },
  e_sick_chain_3: {
    isChainEvent: true,
    text: "【结局】你在现场晕倒了，被STF抬出去送医。她在台上看到你被抬走，眼眶红了。",
    options: [
      { text: "醒来后发微博报平安", effects: { mental: -10, energy: -20 }, traits: { gachi: 30, gui: 20 }, toast: "她竟然在评论区回复了你：「快点好起来，下次见。」你盯着这句话，哭了出来。" },
      { text: "从此低调，养好身体再说", effects: { mental: -15 }, traits: { brahmin: 20 }, toast: "医院的天花板很白，护士说你再晚送来半小时就危险了。你开始怀疑这一切值不值得。" }
    ]
  },

  // --- 钓鱼事件链 ---
  e_fish_1: {
    text: "【反常】切聊时她突然问你「下个月还来吗？不来的话我会难过的哦」，眼神特别认真。",
    condition: (tags) => !tags.includes('hooked'),
    options: [
      { text: "「当然来！打死都来！」", effects: { mental: +15 }, traits: { gachi: 35, gui: 20 }, nextEventId: "e_fish_2", addTags: ['hooked'] },
      { text: "「看心情吧」", effects: { mental: -5 }, traits: { brahmin: 25 }, nextEventId: "e_fish_2_b" }
    ]
  },
  e_fish_2: {
    isChainEvent: true,
    text: "【上钩】下个月你如约而至，但她对你态度平平，反倒跟另一个TO聊得火热。",
    options: [
      { text: "自我PUA：是我切得不够多", effects: { money: -20, mental: -10 }, traits: { gui: 40, sugarDaddy: 25 }, toast: "你开始怀疑是不是自己投入不够。其实你什么都没做错，你只是被钓了。" },
      { text: "当场质问她为什么变了", effects: { mental: -20, energy: -10 }, traits: { ekkai: 45 }, toast: "她愣了一下，露出职业微笑说「没有呀，一直都很感谢你」。你忽然觉得自己很可笑。" },
      { text: "看透了，默默跑路", effects: { mental: -15 }, traits: { brahmin: 30 }, toast: "你转身走出Livehouse，夜风吹过来，你第一次觉得清醒。" }
    ]
  },
  e_fish_2_b: {
    isChainEvent: true,
    text: "【冷淡】你下个月真没去。她在微博发了条意味不明的动态：「有些人，说不来就不来了呢。」",
    options: [
      { text: "立刻买票冲过去道歉", effects: { money: -15, mental: -5 }, traits: { gui: 35 } },
      { text: "这是在钓我，不上当", effects: { mental: +5 }, traits: { brahmin: 35 } }
    ]
  },

  // ========== 三、事件死循环 (Event Loop) ==========

  // --- 厄介粉堵路死循环 ---
  e_stalker_loop: {
    text: "【死循环】Live结束后，一个眼熟的狂热厄介粉把你堵在小巷里，说「哥们借我200买宿题切，下周还你」。",
    condition: () => true,
    options: [
      { text: "跟他讲道理：「上周借的还没还」", effects: { energy: -15 }, traits: { brahmin: 10 }, nextEventId: "e_stalker_loop", toast: "他完全不听，反而更大声地缠着你。这条路走不通。" },
      { text: "转身逃跑", effects: { energy: -25 }, traits: { gui: 10 }, nextEventId: "e_stalker_loop", toast: "你跑了两条街，他在后面追。你累了，他好像一点都不累。" },
      { text: "破财消灾，给他200块", effects: { money: -20 }, traits: { gui: 30 }, toast: "他接过钱，拍拍你肩膀说「哥们大气」，消失在夜色里。你终于脱身了。" },
      { text: "报警", effects: { energy: -10, mental: -5 }, traits: { ekkai: 25 }, toast: "警察来了，他跑了。做笔录花了一晚上，你错过了末班车。" }
    ]
  },

  // --- 超话对线死循环 ---
  e_flamewar_loop: {
    text: "【死循环】你在超话和人对线，对方挂你的ID，你挂对方的小号，互不相让。已经刷屏三小时了。",
    condition: (tags) => tags.includes('embarrassed') || tags.includes('warned'),
    options: [
      { text: "继续对线，必须分出胜负", effects: { energy: -15, mental: -10 }, traits: { ekkai: 20 }, nextEventId: "e_flamewar_loop" },
      { text: "叫朋友来帮忙控评", effects: { energy: -10, mental: -5 }, traits: { ekkai: 15 }, nextEventId: "e_flamewar_loop" },
      { text: "累了，关掉手机", effects: { mental: -15 }, traits: { gui: 20 } }
    ]
  },

  // --- 切聊上瘾死循环 ---
  e_cheki_loop: {
    text: "【死循环】「再来最后一张！」你已经切了8张了，钱包在哭泣，但她的笑容太甜了。",
    condition: (tags) => !tags.includes('broke'),
    options: [
      { text: "「最后一张，真的是最后一张」", effects: { money: -10, mental: +8 }, traits: { sugarDaddy: 20, gachi: 15 }, nextEventId: "e_cheki_loop", toast: "你已经对「最后一张」这三个字免疫了。" },
      { text: "「再来3张凑个整」", effects: { money: -25, mental: +12 }, traits: { sugarDaddy: 30 }, nextEventId: "e_cheki_loop", toast: "凑整？你在安慰谁呢。" },
      { text: "咬断舌头，强行离场", effects: { mental: -10 }, traits: { gui: 25 }, toast: "你夺门而出，身后传来她的一句「下次再来哦」。你差点回头。" }
    ]
  },

  // ========== 四、特殊触发事件 ==========

  // --- 负债状态触发 ---
  e_debt_collector: {
    text: "【负债】借你钱的朋友开始催债了，语气越来越难听。",
    condition: (tags) => tags.includes('debt'),
    options: [
      { text: "卖掉部分周边还债", effects: { money: +15, mental: -15 }, traits: { gui: 20 } },
      { text: "装死不回消息", effects: { mental: -20 }, traits: { ekkai: 15 } },
      { text: "借新还旧，网贷", effects: { money: +5, mental: -25 }, traits: { gachi: 20 }, addTags: ['broke'] }
    ]
  },

  // --- 被警告状态触发 ---
  e_banned_warning: {
    text: "【警告】STF私下找到你，严肃地说：「上周的事我们知道了，再有下次直接出禁。」",
    condition: (tags) => tags.includes('warned'),
    options: [
      { text: "诚恳道歉，保证不再犯", effects: { mental: -15 }, traits: { gui: 30 } },
      { text: "不以为然，下次更隐蔽", effects: { mental: -5 }, traits: { ekkai: 35 } },
      { text: "从此规矩，只当个安静粉丝", effects: { mental: -10 }, traits: { brahmin: 20 } }
    ]
  },

  // --- 高周数触发的事件 ---
  e_burnout: {
    text: "【倦怠】你已经记不清这是第几场拼盘了。荧光棒的颜色开始模糊，她的脸也变得陌生。",
    condition: (tags, turn) => turn >= 12,
    options: [
      { text: "休息一阵，去看场电影", effects: { mental: +15, energy: +15 }, traits: { brahmin: 25 } },
      { text: "不能停！停下就回不来了", effects: { energy: -20, mental: -5 }, traits: { gachi: 30 } },
      { text: "转推个新人换换口味", effects: { mental: +5 }, traits: { ekkai: 20 } }
    ]
  },

  e_veteran: {
    text: "【老炮儿】你在圈内已经混成了半个TO，新人都叫你「大佬」。",
    condition: (tags, turn) => turn >= 15,
    options: [
      { text: "享受这种被仰望的感觉", effects: { mental: +12 }, traits: { brahmin: 40 } },
      { text: "提携新人，传递火种", effects: { energy: -10, mental: +8 }, traits: { gui: 25 } },
      { text: "借此敛财，卖信息差", effects: { money: +20, mental: -10 }, traits: { ekkai: 30, sugarDaddy: 15 } }
    ]
  }
};

// 所有可随机抽取的事件ID（排除 isChainEvent）
export const RANDOM_POOL = Object.keys(EVENT_DICT).filter(
  id => !EVENT_DICT[id].isChainEvent
);
