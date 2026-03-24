import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Layers, HeartHandshake, Droplets, SunDim, Target, Wind, Gem, ChevronRight, RefreshCw, Share2, Award, Info, X } from 'lucide-react';
import html2canvas from 'html2canvas';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';

// ==========================================
// 1. 数据配置
// ==========================================

const resultsData: Record<string, any> = {
  "创想家": {
    theme: { gradient: "from-fuchsia-100 via-stone-100 to-indigo-50", accent: "text-fuchsia-800", bgLight: "bg-fuchsia-50/60", border: "border-fuchsia-200", chartColor: "#86198f" }, 
    icon: Sparkles,
    tags: ["#灵感永动机", "#打破与重组", "#脑内的宏大叙事"],
    title: "天生的创想家，在无序中创造震撼",
    analysis: "别人看到的是一砖一瓦的枯燥堆砌，而你总能一眼看穿事物背后的结构，在脑海里拔地而起一座宏大的宫殿。你拥有极其稀缺的“跨界重组”能力，最擅长把看似毫不相干的碎片、故事或灵感，揉碎并融合成一个令人惊叹的新东西。",
    strengths: "✨ 从0到1的无中生有能力\n✨ 脑洞大开的跨界思维与灵感捕捉\n✨ 能赋予冰冷事物以故事感和灵魂",
    weaknesses: "⚠️ 极度厌恶一眼望到头的机械重复\n⚠️ 容易在过度死板的SOP执行中迅速枯萎\n⚠️ 极其反感被世俗的条条框框强行按头",
    advice: "【天赋觉醒指南】不要用世俗的“安分守己”来PUA自己。你需要给自己留出“神游”的空白时间。去寻找那些需要“定方向”、“造概念”的破局类工作。",
    partner: { name: "架构师", desc: "帮你把满天神佛的脑洞，完美落地成现实进度条" },
    kryptonite: { name: "精工师", desc: "天天逼着你抠像素级细节，让你随时想掀桌" }
  },
  "架构师": {
    theme: { gradient: "from-slate-200 via-stone-100 to-zinc-100", accent: "text-slate-700", bgLight: "bg-slate-100/60", border: "border-slate-300", chartColor: "#475569" }, 
    icon: Layers,
    tags: ["#反熵增体质", "#逻辑架构师", "#系统美学"],
    title: "理性的架构师，在混乱中建立美感",
    analysis: "别人眼里的你可能有点“控制欲强”、“死磕流程”，但这其实是你极其稀缺的天赋——在乱局中建立系统的能力。面对一团乱麻的烂摊子，别人在焦虑，而你已经在脑海里拉出了一条清晰的进度条。你的秩序感，就是团队最坚实的底盘。",
    strengths: "✨ 极其强悍的逻辑拆解与归纳能力\n✨ 把模糊想法落地为清晰、可执行的SOP\n✨ 敏锐捕捉系统中的漏洞与低效环节",
    weaknesses: "⚠️ 极度反感朝令夕改和“拍脑袋”决定\n⚠️ 容易在混乱、毫无规则的环境中陷入暴躁\n⚠️ 难以忍受没有时间线和 DDL 的空谈",
    advice: "【天赋觉醒指南】你的核心壁垒不是“执行”，而是“制定规则”。不要让自己沦为替别人低级错误买单的“擦屁股专业户”。去寻找需要搭建从0到1体系的岗位。",
    partner: { name: "创想家", desc: "给你提供源源不断的顶级灵感，交由你来变现" },
    kryptonite: { name: "破局者", desc: "总是无视你的规则，随时给你制造心脏骤停的意外" }
  },
  "共情者": {
    theme: { gradient: "from-rose-100 via-stone-100 to-orange-50", accent: "text-rose-800", bgLight: "bg-rose-50/60", border: "border-rose-200", chartColor: "#9f1239" }, 
    icon: HeartHandshake,
    tags: ["#高敏雷达", "#情感翻译官", "#治愈结界"],
    title: "高敏的共情者，拥有看透伪装的温柔",
    analysis: "总有人劝你“别太敏感”，但他们根本不懂，你身上装配的是一台高颗粒度的情绪雷达。在社交场上，别人只能听到表面的寒暄，而你却能精准捕捉到空气中未曾说出口的潜台词与渴望。你能把这些捕捉到的情绪碎片，转化为极其妥帖的安慰。",
    strengths: "✨ 极高颗粒度的共情与倾听能力\n✨ 能够瞬间读懂空气和隐藏的潜台词\n✨ 天生自带让人卸下防备的信任场域",
    weaknesses: "⚠️ 容易被他人的负能量吸干电量\n⚠️ 讨厌极度功利、充满虚伪客套的社交局\n⚠️ 常常因为照顾别人而压抑自己的真实需求",
    advice: "【天赋觉醒指南】你的天赋极度珍贵，但也极易被消耗。你必须学会建立“能量边界”，不要做免费的情绪垃圾桶。把你的“敏感”当成最强武器，而不是自我内耗的枷锁。",
    partner: { name: "实干派", desc: "像一座冰冷但坚固的堡垒，帮你抵挡世俗的恶意" },
    kryptonite: { name: "号召者", desc: "能量太强太外放，容易让你在人群中被吸干电量" }
  },
  "钻研者": {
    theme: { gradient: "from-sky-100 via-stone-100 to-teal-50", accent: "text-sky-800", bgLight: "bg-sky-50/60", border: "border-sky-200", chartColor: "#075985" }, 
    icon: Droplets,
    tags: ["#静谧智库", "#深度成瘾", "#灵魂独行客"],
    title: "专注的钻研者，向内挖掘的清醒智库",
    analysis: "在一个人人都在追求短平快、喜欢凑热闹的时代，你的“冷感”和“不合群”，其实是对深度的极致渴望。浮于表面的无效社交只会让你电量耗尽。你可以为了一个感兴趣的细节洋洋洒洒写下几千字的深度剖析。你脑海中的深邃与广阔，已经足够抵御外界的喧嚣。",
    strengths: "✨ 极其专注的深度钻研与沉浸能力\n✨ 能看透事物表象直击底层逻辑\n✨ 高质量的独处与极强的自我驱动力",
    weaknesses: "⚠️ 极度厌恶强行破冰的团建和无效社交\n⚠️ 在肤浅、快餐式的环境中会感到智性降级\n⚠️ 容易陷入过度思考而迟迟不采取行动",
    advice: "【天赋觉醒指南】不要逼自己成为“社交达人”，你的主场在幕后和书桌前。你的钻研能力可以转化为极高壁垒的专业技能。试着为你脑海里的知识宝库开一扇小窗。",
    partner: { name: "号召者", desc: "拿着大喇叭，把你深埋在学术深海里的珍宝卖向世界" },
    kryptonite: { name: "实干派", desc: "只看短期利益，天天催你交差，让你觉得灵魂被玷污" }
  },
  "号召者": {
    theme: { gradient: "from-amber-100 via-stone-100 to-orange-50", accent: "text-amber-800", bgLight: "bg-amber-50/60", border: "border-amber-200", chartColor: "#92400e" }, 
    icon: SunDim,
    tags: ["#能量漩涡", "#天生C位", "#共鸣引爆器"],
    title: "天生的号召者，用感染力重塑聚光灯",
    analysis: "如果你曾经因为“太爱出风头”而被规训，请把那些评价扔掉。你的天赋，就是成为那个聚光灯下的核心。你天生自带一种能够感染他人的磁场。无论是在众人面前，还是在一个死气沉沉的会议室里，只要你一开口，场子的能量就会随着你的节奏起伏。",
    strengths: "✨ 极具煽动性与感染力的表达天赋\n✨ 能在瞬间调动群体情绪，破冰暖场\n✨ 强大的个人魅力与天然的领导者气场",
    weaknesses: "⚠️ 长期处于无人关注的边缘角落会迅速枯萎\n⚠️ 极度反感被忽视、被剥夺表达权\n⚠️ 容易因为过于在乎外界反馈而陷入情绪波动",
    advice: "【天赋觉醒指南】你需要舞台！无论是线下的公开演讲，还是线上的短视频、直播间，必须让自己的能量流淌出来。这是你打造超级个人IP的最强杠杆。",
    partner: { name: "钻研者", desc: "为你虚浮的场面话提供绝对硬核、无法反驳的专业弹药" },
    kryptonite: { name: "共情者", desc: "一眼看穿你的表演，那种清澈的眼神让你感到隐隐不适" }
  },
  "实干派": {
    theme: { gradient: "from-red-100 via-stone-100 to-orange-50", accent: "text-red-800", bgLight: "bg-red-50/60", border: "border-red-200", chartColor: "#991b1b" }, 
    icon: Target,
    tags: ["#现实主义暴徒", "#目标狙击手", "#执行力天花板"],
    title: "冷峻的实干派，把图纸砸进现实的野心家",
    analysis: "承认吧，你对世俗的成就、对掌控权有着本能的渴望。这绝不是什么羞耻的野心，这是你在这个世界开疆拓土的最强弹药。比起谈论虚无缥缈的情怀，你更喜欢盯着具体的进度条和最终的结果。你的字典里没有内耗，只有干脆利落的执行。",
    strengths: "✨ 极其冷酷且精准的目标导向与拆解力\n✨ 碾压级的执行力，不达目的誓不罢休\n✨ 在激烈的竞争中能保持绝对理智",
    weaknesses: "⚠️ 极其鄙视光说不练、充满玻璃心的“猪队友”\n⚠️ 容易为了结果而忽略过程中的人情世故\n⚠️ 容忍不了一切拖慢进度的繁文缛节",
    advice: "【天赋觉醒指南】不要为了迎合“温良恭俭让”而掩盖你的锋芒。你的天赋就是拿结果，去寻找那些按绩效/分成说话的高杠杆职业。你的商业帝国将坚不可摧。",
    partner: { name: "共情者", desc: "在你不择手段冲锋时，帮你照顾那些被你碾压过的人心" },
    kryptonite: { name: "钻研者", desc: "为了一个无用的学术细节死磕，严重拖慢你的进度条" }
  },
  "破局者": {
    theme: { gradient: "from-teal-100 via-stone-100 to-emerald-50", accent: "text-teal-800", bgLight: "bg-teal-50/60", border: "border-teal-200", chartColor: "#115e59" }, 
    icon: Wind,
    tags: ["#危机免疫", "#即兴主理人", "#变局捕手"],
    title: "敏锐的破局者，越动荡越强大的头号玩家",
    analysis: "一眼望到头、按部就班的生活对你来说就是一场慢性窒息。在充满不确定性的危机时刻，当所有人都慌了神，你的大脑反而会进入一种极度亢奋和清晰的心流状态。你极其擅长在没有剧本的舞台上即兴发挥，越是动荡，越能激发你的生命力。",
    strengths: "✨ 顶级临场应变与危机公关能力\n✨ 极高的抗压阈值，在混乱中保持清醒\n✨ 强悍的适应力，能迅速在新规则下找到玩法",
    weaknesses: "⚠️ 在极其安逸、机械重复的环境中会彻底丧失斗志\n⚠️ 讨厌被死板的规章制度和冗长的计划束缚\n⚠️ 容易因为追求新鲜刺激而不断推翻现有成果",
    advice: "【天赋觉醒指南】主动拥抱变化，甚至去寻找“风暴眼”。你适合去初创公司打逆风局，或者从事危机公关等每天都在应对突发状况的工作。不要用世俗的“稳定”来要求自己。",
    partner: { name: "精工师", desc: "在你把场子搅得天翻地覆后，默默跟在后面帮你擦屁股缝合细节" },
    kryptonite: { name: "架构师", desc: "拿着厚厚的规章制度，企图把你的狂野按死在流程里" }
  },
  "精工师": {
    theme: { gradient: "from-zinc-200 via-stone-100 to-gray-100", accent: "text-zinc-700", bgLight: "bg-zinc-100/60", border: "border-zinc-300", chartColor: "#3f3f46" }, 
    icon: Gem,
    tags: ["#像素级控场", "#死磕到底", "#美学暴君"],
    title: "死磕的精工师，用偏执铸就惊艳交付",
    analysis: "别人觉得“差不多就行了”，但你眼里的瑕疵就像是衣服上的污渍一样刺眼。你有一种近乎残酷的完美主义，愿意为了那最后 1% 的体验，付出 99% 的推敲。只要署了你的名字，你就绝不允许它带有任何粗糙的颗粒感。你不是在工作，你是在雕刻艺术品。",
    strengths: "✨ 对品质和细节有近乎像素级的把控力\n✨ 天生的高级审美与对平庸的零容忍\n✨ 能交出远超预期的、教科书级别的完美成果",
    weaknesses: "⚠️ 容易对“差不多先生/小姐”产生难以抑制的怒火\n⚠️ 常常因为过度死磕细节而导致进度延误\n⚠️ 极度容易陷入精神内耗与对自我的严苛批判",
    advice: "【天赋觉醒指南】你的挑剔是你最值钱的护城河。去寻找那些对交付质量有极高溢价的领域，让你的“完美主义”能卖出好价钱。学会“MVP”思维，先完成再完美。",
    partner: { name: "破局者", desc: "把最烂的摊子炸开，让你在一片废墟中雕琢出惊艳的重生之作" },
    kryptonite: { name: "创想家", desc: "天天给你丢一堆根本无法落地的离谱设定，让你抓狂" }
  }
};

const questions = [
  { id: 1, title: "如果时光倒流回中学课堂，你最有可能因为什么状态被老师点名？", options: [ { text: "表面在看黑板，脑子里其实在疯狂构思自己设定的故事剧情，甚至偷偷在桌底写小说。", attributes: ["创想家", "钻研者"] }, { text: "课桌里的东西永远分门别类，甚至经常挑出老师板书的逻辑错误。", attributes: ["架构师", "精工师"] }, { text: "同桌情绪一低落你就能察觉，光顾着传纸条安慰别人，或者总和前后桌讲话。", attributes: ["共情者", "号召者"] }, { text: "觉得老师讲的解题思路太绕，直接举手提出更干脆利落的解法。", attributes: ["实干派", "破局者"] } ] },
  { id: 2, title: "经历了极度消耗的一周，周末做哪件事能让你有真正的“充电感”？", options: [ { text: "去看古建筑或深度看展，沉浸在自己的世界里，洋洋洒洒写下一篇长文记录和复盘。", attributes: ["钻研者", "创想家"] }, { text: "把家里乱糟糟的房间，或者电脑里杂乱的文件夹，重新梳理建立一套极度清爽的分类系统。", attributes: ["架构师", "精工师"] }, { text: "报一个极限运动体验，或者来一场不做任何攻略、随时应对突发状况的盲盒旅行。", attributes: ["破局者", "实干派"] }, { text: "和三两知己进行一场毫无保留的深度对谈，交换彼此最隐秘的脆弱和真实。", attributes: ["共情者", "号召者"] } ] },
  { id: 3, title: "回忆一下你的学生时代，每当深夜降临，你最喜欢在隐秘的个人时间里做什么？", options: [ { text: "躲在被窝里看各种言情或奇幻小说，甚至会在脑海里把不同故事的剧情缝合重组。", attributes: ["创想家", "钻研者"] }, { text: "戴着耳机听音乐，沉浸地想象自己就是那个在舞台中央发光的主唱，享受用情绪感染全场的感觉。", attributes: ["号召者", "共情者"] }, { text: "沉迷于某种策略游戏，享受那种智商碾压和打破系统限制的快感。", attributes: ["实干派", "破局者"] }, { text: "整理自己的手账或收藏品，把桌面重新归置得一丝不苟，享受在微观世界里雕刻完美的平静。", attributes: ["精工师", "架构师"] } ] },
  { id: 4, title: "在一个3-5人的项目小组里，你通常会自然而然地承担起什么角色？", options: [ { text: "那个把大家天马行空的想法，迅速落地成清晰可执行的 SOP 和时间线的人。", attributes: ["架构师", "实干派"] }, { text: "那个敏锐发现现有产品的痛点，迅速抛出全新改良方案或独立开发灵感的人。", attributes: ["创想家", "精工师"] }, { text: "那个在大家意见不合、气氛降至冰点时，三言两语就能把场子重新暖起来的“润滑剂”。", attributes: ["共情者", "号召者"] }, { text: "那个在 DDL 前夕突然出现危机时，异常冷静并迅速给出 B 计划的“救火队长”。", attributes: ["破局者", "实干派"] } ] },
  { id: 5, title: "哪种工作状态或生活场景，会让你觉得比连续熬夜三天还要“心累”？", options: [ { text: "逼着你去应酬一个满是虚伪客套的饭局，强颜欢笑迎合你不认同的人。", attributes: ["钻研者", "共情者"] }, { text: "让你接手一个毫无逻辑、朝令夕改、完全没有标准化流程的烂摊子。", attributes: ["架构师", "精工师"] }, { text: "让你在一个螺丝钉岗位上，每天重复做着一眼望到头且无法发挥任何创意的死板工作。", attributes: ["创想家", "破局者"] }, { text: "你的野心被各种繁文缛节压制，眼睁睁看着绝佳的搞钱/晋升机会流失却无法拍板执行。", attributes: ["实干派", "号召者"] } ] },
  { id: 6, title: "当面对一个全新的、极其庞杂的陌生领域时，你的第一反应通常是？", options: [ { text: "习惯性地寻找规律，迅速将这些杂乱的信息抽丝剥茧，梳理成思维导图。", attributes: ["架构师", "实干派"] }, { text: "一头扎进去，深挖它背后的历史渊源和底层逻辑，甚至想写一篇深度的拆解长文。", attributes: ["钻研者", "精工师"] }, { text: "找这个领域里最有趣的人聊聊，通过与人的高频碰撞和交流来吸收能量。", attributes: ["号召者", "共情者"] }, { text: "快速捕捉最颠覆的几个点，脑子里立刻冒出把它和完全不搭界的东西结合起来的疯狂点子。", attributes: ["创想家", "破局者"] } ] },
  { id: 7, title: "在团队开会或群体讨论时，哪种现象最容易让你在心里默默“翻白眼”？", options: [ { text: "有人只会抛出天马行空的概念，却连个最基本的落地时间线和执行框架都给不出来。", attributes: ["架构师", "实干派"] }, { text: "为了推进项目说话毫无温度，完全无视其他成员的情绪健康，把人当机器。", attributes: ["共情者", "号召者"] }, { text: "思想极度保守，对任何稍微带点颠覆性的创新想法都条件反射般地打压。", attributes: ["创想家", "钻研者"] }, { text: "长篇大论地说废话，开了一个小时的会却没有得出任何可执行的结论。", attributes: ["实干派", "精工师"] } ] },
  { id: 8, title: "刷社交软件时，看到起点差不多的同龄人发了怎样的状态，会让你心里有一丝最强烈的“酸”或“不甘心”？", options: [ { text: "看到 TA 站在聚光灯下演出，或者在几百人面前自信闪耀地演讲，掌控全场。", attributes: ["号召者", "破局者"] }, { text: "看到 TA 没有去内卷，而是靠着做自己热爱的小众独立产品，赚到了人生第一桶金。", attributes: ["创想家", "实干派"] }, { text: "看到 TA 把生活经营得井井有条，产出的作品毫无瑕疵，极具高级感。", attributes: ["架构师", "精工师"] }, { text: "看到 TA 出版了一本极具思想深度的书，或者发表了一篇洞察力惊人的爆款长文。", attributes: ["钻研者", "共情者"] } ] },
  { id: 9, title: "当别人对你极度投入完成的作品提出尖锐批评时，你最真实的内心生理反应是？", options: [ { text: "强烈的烦躁，觉得他们的反馈毫无逻辑，破坏了你构建的完美系统美感。", attributes: ["架构师", "精工师"] }, { text: "短暂的刺痛后立刻切换模式：既然游戏规则变了，看我怎么在烂牌里打出王炸。", attributes: ["破局者", "实干派"] }, { text: "陷入深深的自我怀疑，觉得他们不仅是在否定作品，更是在否定你这个人的价值。", attributes: ["共情者", "号召者"] }, { text: "表面迎合内心冷笑，你深知自己的创意太超前，这帮凡夫俗子暂时还看不懂。", attributes: ["创想家", "钻研者"] } ] },
  { id: 10, title: "如果某天你的产品大爆，获得了一笔极其丰厚的意外奖金，你脑子里冒出的第一个念头是？", options: [ { text: "把这笔钱投入到一个极其稳健的复利系统中，进一步优化我的生活秩序。", attributes: ["架构师", "精工师"] }, { text: "买下那个极其昂贵的设备，或者办一场巨大的派对请所有在乎的朋友狂欢。", attributes: ["号召者", "共情者"] }, { text: "把这笔钱当成 F-you money，终于可以辞职躲起来专心写小说或研究冷门爱好了。", attributes: ["钻研者", "创想家"] }, { text: "立刻把钱砸回去扩大规模，乘胜追击，彻底在这个赛道里把竞争对手按在地上摩擦。", attributes: ["实干派", "破局者"] } ] },
  { id: 11, title: "重大项目上线前夕，系统突然崩溃，整个团队陷入极度恐慌。此时的你：", options: [ { text: "迅速站到人群中央，先安抚最崩溃的核心成员，成为大家的情绪锚点。", attributes: ["共情者", "号召者"] }, { text: "瞬间抛弃所有情绪，大脑自动生成分为上中下三策的紧急SOP，精准派发任务。", attributes: ["架构师", "实干派"] }, { text: "心底涌起一丝隐秘的兴奋。无聊的常规流程被打破了，现在是纯粹的求生与即兴时间。", attributes: ["破局者", "创想家"] }, { text: "死死盯住备用方案的每一个细节，就算天塌下来，交付出去的东西也绝不能有低级瑕疵。", attributes: ["精工师", "钻研者"] } ] },
  { id: 12, title: "当你完成了一件极具挑战的事，别人怎样的夸奖最能戳中你的“爽点”？", options: [ { text: "“你真的太懂我了，和你聊完我感觉整个人都被治愈了，充满能量。”", attributes: ["共情者", "号召者"] }, { text: "“你这套梳理逻辑和对细节的把控绝了，简直是教科书级别的完美交付！”", attributes: ["架构师", "精工师"] }, { text: "“你的脑洞太牛了，这种跨界结合的创意和破局思路你是怎么想出来的？”", attributes: ["创想家", "破局者"] }, { text: "“执行力和战略眼光太强了，这么难啃的骨头居然真被你硬生生拿下来了！”", attributes: ["实干派", "钻研者"] } ] },
  { id: 13, title: "手机没电、没有任何屏幕可看的长途高铁上，你要如何熬过这无聊的 3 个小时？", options: [ { text: "在脑海里铺设一个极其复杂的言情或科幻小说大纲，把人物的爱恨情仇演练一遍。", attributes: ["创想家", "钻研者"] }, { text: "反复回味最近的人际交往片段，分析某个人说话的潜台词，构思下次怎么更好地共情。", attributes: ["共情者", "号召者"] }, { text: "在脑子里给生活做减法——盘算怎么重新收纳房间，或者优化下周的工作时间线。", attributes: ["架构师", "精工师"] }, { text: "觉得这是纯粹的折磨。极度渴望外界刺激，哪怕此刻有个棘手的问题扔给你解决也好。", attributes: ["破局者", "实干派"] } ] },
  { id: 14, title: "如果有充裕的时间去度长假，你最理想的旅行状态是？", options: [ { text: "拒绝网红打卡，去那些有深厚历史沉淀的地方，在静谧中感受文化脉络。", attributes: ["钻研者", "精工师"] }, { text: "坚定的无计划主义，享受在未知中漫步的松弛感，觉得旅途中的意外才是最棒的盲盒。", attributes: ["破局者", "创想家"] }, { text: "极其享受做攻略的过程，交通、备用方案全在掌控中，看着行程表被打勾会有巨大愉悦感。", attributes: ["架构师", "实干派"] }, { text: "去哪里不重要，重要的是能和契合的同伴在异国他乡的街头微醺、深夜长谈。", attributes: ["共情者", "号召者"] } ] },
  { id: 15, title: "在一段极其深度的亲密关系中，伴侣的哪种行为会让你感受到最顶级的被爱？", options: [ { text: "TA 可以和你安静地待在一个房间里各忙各的，完全不打扰，给你留下绝对纯粹的内心结界。", attributes: ["钻研者", "创想家"] }, { text: "TA 能记住你极其微小的偏好细节，并给出一份完美踩在你审美点上的礼物。", attributes: ["精工师", "架构师"] }, { text: "当你在人群中闪闪发光时，TA 是台下那个用最崇拜、最热烈的眼神看着你的头号粉丝。", attributes: ["号召者", "共情者"] }, { text: "TA 像一个极其强悍的战友，能无缝补齐你的短板，让你们背靠背去对抗这个世界的麻烦。", attributes: ["实干派", "破局者"] } ] },
  { id: 16, title: "当朋友向你大吐苦水，抱怨生活中的一团糟时，你第一时间的下意识反应是？", options: [ { text: "立刻帮 TA 梳理问题核心，列出一二三条具体的解决方案和执行步骤。", attributes: ["架构师", "实干派"] }, { text: "提供绝对的安全感，倾听并接纳 TA 所有的情绪，告诉 TA “我一直都在”。", attributes: ["共情者", "号召者"] }, { text: "觉得语言安慰太苍白，直接拉着 TA 去做一件平时绝对不敢做的疯狂事转移注意力。", attributes: ["创想家", "破局者"] }, { text: "帮 TA 深度剖析这件事背后的底层心理机制，指出 TA 认知视角的盲点。", attributes: ["钻研者", "精工师"] } ] },
  { id: 17, title: "深夜独处时，哪种类型的内容最容易让你毫无察觉地看上三个小时？", options: [ { text: "极其深度的纪录片、几万字的长篇拆解文章，或者冷门的历史/科学原理解析。", attributes: ["钻研者", "精工师"] }, { text: "搞钱思路复盘、商业案例拆解、或者能极大提升效率的神级工具教程。", attributes: ["实干派", "架构师"] }, { text: "极其烧脑的科幻悬疑片、诡异的抽象艺术，或者充满宏大设定的奇幻史诗。", attributes: ["创想家", "破局者"] }, { text: "展现真实人性的深度访谈、极具张力的脱口秀，或者非常走心的素人 Vlog。", attributes: ["共情者", "号召者"] } ] },
  { id: 18, title: "如果可以完全自由地打造属于你的工作/创作书桌，它最终会变成什么样？", options: [ { text: "极简主义的巅峰。所有物品绝对对齐，线缆完美隐藏，没有任何多余的杂物。", attributes: ["架构师", "精工师"] }, { text: "充满“创造性的混乱”。贴满便签、堆着草图和奇奇怪怪的手办，但在你眼里乱中有序。", attributes: ["创想家", "破局者"] }, { text: "充满氛围感和温度。有暖黄的台灯、植物、香氛和能带来情感抚慰的纪念品。", attributes: ["共情者", "号召者"] }, { text: "功能至上的控制中心。多块屏幕、顶配硬件，戴上降噪耳机就能彻底与世隔绝。", attributes: ["钻研者", "实干派"] } ] },
  { id: 19, title: "在你的潜意识深处，最让你感到恐惧或焦虑的状态是？", options: [ { text: "彻底失去对生活的掌控感，周围的环境和人都陷入毫无规则的混乱之中。", attributes: ["架构师", "精工师"] }, { text: "被困在平庸里，一眼望到头，明明有野心却无法兑现任何世俗的成功。", attributes: ["实干派", "破局者"] }, { text: "被迫磨平所有的棱角，被强制套入世俗的模版，失去创作和思考的自由。", attributes: ["创想家", "钻研者"] }, { text: "无意中深深伤害了真正在乎的人，或者被自己所在的圈子彻底孤立和误解。", attributes: ["共情者", "号召者"] } ] },
  { id: 20, title: "当你决定去学习一项全新的复杂技能时，你的常规路径是？", options: [ { text: "先找一份最权威的教材或体系化的课程，制定好明确的阶段性学习计划。", attributes: ["架构师", "实干派"] }, { text: "先不急着动手，而是去深挖这项技能的历史演变和最底层的运转逻辑。", attributes: ["钻研者", "精工师"] }, { text: "不管三七二十一先上手乱摸索，把东西弄坏了再去查怎么修，在试错中顿悟。", attributes: ["创想家", "破局者"] }, { text: "立刻去寻找这个领域的大牛拜师，或者加入一个学习社群，通过交流来吸收。", attributes: ["共情者", "号召者"] } ] },
  { id: 21, title: "如果你在一场极其重要的公开演讲或汇报中彻底搞砸了，你会如何自处？", options: [ { text: "躲回自己的洞穴，像复盘凶案现场一样一帧帧分析自己到底错在哪，确保绝不二犯。", attributes: ["精工师", "钻研者"] }, { text: "迅速收起情绪，立刻起草一份止损方案，并用下一次更大的胜利来抹平这次失误。", attributes: ["实干派", "架构师"] }, { text: "找到最信任的人疯狂倾诉，释放完巨大的挫败感后，需要被抱抱才能重新振作。", attributes: ["共情者", "号召者"] }, { text: "表面尴尬一笑，甚至把这次失误编成一个绝妙的段子，用来在下一次社交中活跃气氛。", attributes: ["破局者", "创想家"] } ] },
  { id: 22, title: "被迫参加一场几百人的行业酒会，你会用什么策略度过这个夜晚？", options: [ { text: "站在边缘，像社会学家一样静静观察人群的流动和微妙的权力关系，很少主动开口。", attributes: ["钻研者", "创想家"] }, { text: "毫无压力地滑入人群中心，用幽默的破冰话术迅速攒起一个小圈子，成为焦点。", attributes: ["号召者", "共情者"] }, { text: "这是一场狩猎。带着极其明确的目的，只去结交那几个手握核心资源的关键人物。", attributes: ["实干派", "破局者"] }, { text: "只和一两个看着顺眼的人躲在角落，结果聊着聊着开始深度剖析行业的结构性缺陷。", attributes: ["架构师", "精工师"] } ] },
  { id: 23, title: "你最有可能在什么东西上冲动消费，交了“智商税”？", options: [ { text: "排版极度精美的手账本、时间管理软件的高级会员，幻想着能完美掌控人生。", attributes: ["架构师", "精工师"] }, { text: "半夜脑子一热买的奇葩玩具、冷门乐器，或者一张说走就走的未知的打折机票。", attributes: ["破局者", "创想家"] }, { text: "标题极其焦虑的“搞钱副业课”或者“十倍效率工具包”，总觉得买到就是赚到。", attributes: ["实干派", "钻研者"] }, { text: "为了感谢朋友随手买的贵重礼物，或者为了一次氛围感极佳的聚餐毫不犹豫地买单。", attributes: ["共情者", "号召者"] } ] },
  { id: 24, title: "在什么情况下，你会觉得“打破规则”不仅是可以接受的，甚至是必须的？", options: [ { text: "当这个规则极其愚蠢、低效，严重拖慢了团队拿结果的速度时。", attributes: ["实干派", "架构师"] }, { text: "当这个规则像紧箍咒一样，扼杀了一个极其惊艳的创意诞生时。", attributes: ["创想家", "破局者"] }, { text: "当这个规则过于冷血僵化，让某些处于弱势的人受到了极其不公的伤害时。", attributes: ["共情者", "号召者"] }, { text: "当这个规则在底层逻辑上就存在严重漏洞，而我已经想出了一套更完美的系统时。", attributes: ["精工师", "钻研者"] } ] },
  { id: 25, title: "每当夜深人静怀旧时，你最怀念过去的什么？", options: [ { text: "怀念那段可以不带任何功利心，为了一个微小的爱好废寝忘食钻研的纯粹时光。", attributes: ["钻研者", "精工师"] }, { text: "怀念那些没有经过任何计划、完全失控但又极其鲜活刺激的青春冒险。", attributes: ["破局者", "创想家"] }, { text: "怀念像学生时代那样，只要按部就班努力，就能获得明确分数和排名回报的确定感。", attributes: ["架构师", "实干派"] }, { text: "怀念过去那些可以彻夜长谈、毫无防备地交换灵魂深处秘密的真诚羁绊。", attributes: ["共情者", "号召者"] } ] },
  { id: 26, title: "如果看一部电影，你最容易深深共情并代入哪种类型的角色？", options: [ { text: "冷酷但极其高效的幕后操盘手，或者凭借完美逻辑将混乱拨乱反正的破局者。", attributes: ["架构师", "实干派"] }, { text: "游离于主流之外的孤狼专家，或者默默将一门手艺打磨到极致的偏执狂。", attributes: ["钻研者", "精工师"] }, { text: "总是不按常理出牌、看似疯癫实则拥有改变世界奇思妙想的叛逆天才。", attributes: ["破局者", "创想家"] }, { text: "用极强的人格魅力将团队凝聚在一起的精神领袖，或是承载着所有人伤痛的治愈者。", attributes: ["号召者", "共情者"] } ] },
  { id: 27, title: "如果要你说出一句大概率会被人反驳的“暴论”，最可能是哪句？", options: [ { text: "“大部分人所谓的痛苦和迷茫，只是因为他们太懒且缺乏执行力而已。”", attributes: ["架构师", "实干派"] }, { text: "“这个世界太吵了，真正伟大的智慧只诞生于绝对的孤独和隔绝之中。”", attributes: ["钻研者", "精工师"] }, { text: "“冰冷的逻辑毫无意义，只有情感的共鸣和直觉才能真正推动人类进化。”", attributes: ["共情者", "号召者"] }, { text: "“追求稳定是一场巨大的骗局，人必须不断主动打破安逸才能活下去。”", attributes: ["破局者", "创想家"] } ] },
  { id: 28, title: "终极问题：如果现在你获得了一整年完全不受打扰的带薪休假，外加一笔充足的启动资金，你最想把精力投入到哪里？（此题有8个选项）", options: [ { text: "孵化一个在脑海里盘旋已久的颠覆性创意，哪怕它看起来天马行空。", attributes: ["创想家", "创想家"] }, { text: "开发一套能极大提升某种行业效率的系统或工具，彻底改变无序的现状。", attributes: ["架构师", "架构师"] }, { text: "去做深度的弱势群体心理疗愈项目，或者打造一个极其温暖的互助社区。", attributes: ["共情者", "共情者"] }, { text: "找一个极其僻静的地方，针对一个冷门但深奥的课题进行闭关式的深度研究。", attributes: ["钻研者", "钻研者"] }, { text: "发起一场极具影响力的社会倡导活动，站在聚光灯下感染成千上万的人。", attributes: ["号召者", "号召者"] }, { text: "毫不犹豫地投入到一个高门槛的商业赛道，用这一年时间快速试错、拿下市场份额。", attributes: ["实干派", "实干派"] }, { text: "去世界上最具不确定性和挑战性的地方（如极寒之地或新兴创业荒漠）从零开始拓荒。", attributes: ["破局者", "破局者"] }, { text: "拜访某项顶级传统手艺的最后传人，花一年时间死磕，打磨出一件毫无瑕疵的绝美作品。", attributes: ["精工师", "精工师"] } ] }
];

export default function App() {
  const [stage, setStage] = useState<'welcome' | 'test' | 'loading' | 'result'>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    "创想家": 0, "架构师": 0, "共情者": 0, "钻研者": 0, "号召者": 0, "实干派": 0, "破局者": 0, "精工师": 0
  });
  const [finalResult, setFinalResult] = useState<string | null>(null);
  const [capturedPoster, setCapturedPoster] = useState<string | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const posterRef = useRef<HTMLDivElement>(null);

  const startTest = () => {
    setScores({ "创想家": 0, "架构师": 0, "共情者": 0, "钻研者": 0, "号召者": 0, "实干派": 0, "破局者": 0, "精工师": 0 });
    setCurrentQuestionIndex(0);
    setCapturedPoster(null);
    setLoadingProgress(0);
    setStage('test');
  };

  const handleOptionSelect = (attributes: string[]) => {
    setScores(prev => {
      const next = { ...prev };
      attributes.forEach(attr => {
        next[attr] = (next[attr] || 0) + 1;
      });
      return next;
    });

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      startLoading();
    }
  };

  const startLoading = () => {
    setStage('loading');
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 12;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          calculateResult();
        }, 600);
      }
      setLoadingProgress(Math.min(100, progress));
    }, 200);
  };

  const calculateResult = () => {
    setScores(currentScores => {
      let topTalent = '创想家';
      let maxScore = -1;

      Object.entries(currentScores).forEach(([talent, score]) => {
        if (score > maxScore) {
          maxScore = score;
          topTalent = talent;
        }
      });

      setFinalResult(topTalent);
      setStage('result');
      return currentScores;
    });
  };

  const matchRate = finalResult ? Math.min(99, 70 + (scores[finalResult] || 0)) : 0;
  const resultData = finalResult ? resultsData[finalResult] : null;
  const ResultIcon = resultData?.icon || Sparkles;

  const radarChartData = Object.entries(scores).map(([name, val]) => ({
    subject: name,
    value: Math.max(1, val) // Ensure displayable radar graph
  }));

  const handleCapturePoster = async () => {
    if (!posterRef.current) return;
    try {
      const canvas = await html2canvas(posterRef.current, {
        useCORS: true,
        backgroundColor: '#F5F5F4',
        scale: 2
      });
      setCapturedPoster(canvas.toDataURL('image/png'));
    } catch (err) {
      console.error('Poster generation failed', err);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800 font-sans tracking-tight overflow-x-hidden">
      <AnimatePresence mode="wait">
        
        {/* ================================= Welcome Page ================================= */}
        {stage === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen flex flex-col justify-between items-center p-8 bg-[#F5F5F4] relative"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(231,229,228,0.5),rgba(245,245,244,1))] z-0" />
            
            <div className="flex-1 flex flex-col justify-center items-center text-center z-10 max-w-sm">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 50 }}
              >
                <div className="inline-block px-3 py-1 mb-6 rounded-full bg-white/50 backdrop-blur-md border border-white/60 text-stone-500 text-xs tracking-wider">
                  ✦ ADVANCED PSYCHOLOGY ASSESSMENT
                </div>
                <h1 className="text-4xl font-extrabold mb-4 tracking-tight text-stone-900 leading-tight">
                  天赋测绘图谱
                </h1>
                <p className="text-stone-600 leading-relaxed font-light">
                  天赋不是某种具体技能，而是可被无限迁移的底层能力。
                </p>
              </motion.div>
            </div>

            <motion.div 
              className="z-10 w-full max-w-xs mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <button
                onClick={startTest}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-stone-900 text-white shadow-lg active:scale-95 transition-all text-sm font-medium tracking-wide"
              >
                开启天赋觉醒之旅
                <ChevronRight size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* ================================= Question Page ================================= */}
        {stage === 'test' && (
          <motion.div
            key="test"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col bg-[#F5F5F4] p-6 justify-between"
          >
            {/* 顶部极其纤细进度条 */}
            <div className="w-full h-1 bg-stone-200/60 rounded-full mb-8 overflow-hidden">
              <motion.div
                className="h-full bg-stone-800 rounded-full"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                layoutId="progressBar"
                transition={{ duration: 0.3 }}
              />
            </div>

            <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
              <motion.div
                key={currentQuestionIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className="flex flex-col flex-1 justify-center"
              >
                <div className="mb-4 text-stone-400 text-sm font-light">
                  QUESTION {currentQuestionIndex + 1} / {questions.length}
                </div>
                <h2 className="text-xl font-bold mb-10 text-stone-800 leading-snug">
                  {questions[currentQuestionIndex].title}
                </h2>

                <div className="space-y-4">
                  {questions[currentQuestionIndex].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(opt.attributes)}
                      className="w-full text-left p-5 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] active:scale-98 hover:bg-white/80 transition-all text-stone-700 text-sm leading-relaxed"
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* ================================= Loading Page ================================= */}
        {stage === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen flex flex-col justify-center items-center p-8 bg-[#F5F5F4] relative"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(231,229,228,0.4),rgba(245,245,244,1))] z-0" />
            
            <div className="z-10 w-full max-w-xs flex flex-col items-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-8 p-6 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-sm"
              >
                <Sparkles size={40} className="text-stone-400" />
              </motion.div>
              
              <h2 className="text-xl font-bold text-stone-800 mb-6 tracking-tight">
                正在生成你的天赋维度图谱
              </h2>
              
              <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden mb-3">
                <motion.div
                  className="h-full bg-stone-800 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress}%` }}
                />
              </div>
              
              <div className="text-stone-400 text-xs font-mono">
                {Math.round(loadingProgress)}%
              </div>
            </div>
          </motion.div>
        )}

        {/* ================================= Result Page ================================= */}
        {stage === 'result' && resultData && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center bg-[#F5F5F4] relative pb-10"
          >
            {/* 实物海报包裹区 */}
            <div
              ref={posterRef}
              className={`w-full max-w-md bg-stone-100 flex flex-col p-6 relative bg-gradient-to-b ${resultData.theme.gradient}`}
            >
              <div className="absolute inset-0 bg-white/20 z-0" />
              
              <div className="z-10 flex flex-col items-center pt-8 pb-4">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-white/60 text-stone-600 text-xs font-medium mb-4">
                  <Award size={14} />
                  契合度 {matchRate}%
                </div>
                
                <div className={`p-4 rounded-3xl ${resultData.theme.bgLight} ${resultData.theme.border} border mb-4 flex items-center justify-center`}>
                  <ResultIcon size={36} className={resultData.theme.accent} />
                </div>

                <h2 className="text-2xl font-black text-stone-800 mb-2">{finalResult}</h2>
                <div className="flex flex-wrap gap-2 justify-center mb-1">
                  {resultData.tags.map((tag: string) => (
                    <span key={tag} className="text-xs text-stone-500 bg-white/40 px-2 py-0.5 rounded-md border border-white/50">{tag}</span>
                  ))}
                </div>
                <p className="text-sm text-stone-500 text-center font-light mt-1 px-4">{resultData.title}</p>
              </div>

              {/* 八维雷达图卡片 */}
              <div className="z-10 w-full mb-5 bg-white/50 backdrop-blur-xl border border-white/60 rounded-3xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.03)] h-72">
                <h3 className="text-sm font-bold mb-1 text-stone-700">天赋维度图谱</h3>
                <ResponsiveContainer width="100%" height="90%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarChartData}>
                    <PolarGrid stroke="#e7e5e4" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#78716c', fontSize: 10 }} />
                    <Radar 
                      name="能力得分" 
                      dataKey="value" 
                      stroke={resultData.theme.chartColor} 
                      fill={resultData.theme.chartColor} 
                      fillOpacity={0.4} 
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* 灵魂羁绊卡片 */}
              <div className="z-10 w-full mb-5 grid grid-cols-2 gap-4">
                <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.03)]">
                  <div className="text-xs font-bold text-teal-800 mb-1.5 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-teal-500" />
                    灵魂搭档
                  </div>
                  <div className="font-bold text-stone-800 text-sm mb-1">{resultData.partner.name}</div>
                  <div className="text-xs text-stone-500 leading-snug">{resultData.partner.desc}</div>
                </div>
                <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.03)]">
                  <div className="text-xs font-bold text-rose-800 mb-1.5 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    宿命克星
                  </div>
                  <div className="font-bold text-stone-800 text-sm mb-1">{resultData.kryptonite.name}</div>
                  <div className="text-xs text-stone-500 leading-snug">{resultData.kryptonite.desc}</div>
                </div>
              </div>

              {/* 经典卡片：灵魂画像 */}
              <div className="z-10 w-full mb-5 bg-white/50 backdrop-blur-xl border border-white/60 rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)]">
                <div className="text-xs font-bold text-stone-400 mb-2 uppercase tracking-wide">灵魂画像 / The Inner Self</div>
                <div className="text-sm text-stone-700 leading-relaxed text-justify">
                  {resultData.analysis}
                </div>
              </div>

              {/* 经典卡片：高光与黑洞 */}
              <div className="z-10 w-full mb-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col justify-between">
                  <div className="text-xs font-bold text-stone-400 mb-3 uppercase tracking-wide">天赋高光 / Highlights</div>
                  <div className="text-xs text-stone-700 leading-relaxed space-y-2">
                    {resultData.strengths.split('\n').map((str: string, i: number) => (
                      <p key={i}>{str}</p>
                    ))}
                  </div>
                </div>
                <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col justify-between">
                  <div className="text-xs font-bold text-stone-400 mb-3 uppercase tracking-wide">能量黑洞 / Weaknesses</div>
                  <div className="text-xs text-stone-700 leading-relaxed space-y-2">
                    {resultData.weaknesses.split('\n').map((str: string, i: number) => (
                      <p key={i}>{str}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* 觉醒指南 */}
              <div className="z-10 w-full bg-white/50 backdrop-blur-xl border border-white/60 rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)]">
                <div className="text-xs font-bold text-stone-400 mb-2 uppercase tracking-wide">觉醒指南 / Path to Mastery</div>
                <div className="text-sm text-stone-700 leading-relaxed italic">
                  {resultData.advice}
                </div>
              </div>
            </div>

            {/* 操作面板 */}
            <div className="z-20 w-full max-w-md px-6 mt-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={startTest}
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-white border border-stone-200 text-stone-700 shadow-sm active:scale-95 transition-all text-xs font-medium"
                >
                  <RefreshCw size={14} />
                  重新测算
                </button>
                <button
                  onClick={handleCapturePoster}
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-stone-900 text-white shadow-md active:scale-95 transition-all text-xs font-medium"
                >
                  <Share2 size={14} />
                  保存并分享海报
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 图片蒙层弹出层 */}
      <AnimatePresence>
        {capturedPoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <div className="relative max-w-sm w-full bg-white rounded-3xl overflow-hidden flex flex-col max-h-[85vh] shadow-2xl">
              <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-white">
                <h3 className="text-sm font-bold text-stone-800 flex items-center gap-1">
                  <Info size={14} /> 长按图片保存
                </h3>
                <button onClick={() => setCapturedPoster(null)} className="text-stone-400 hover:text-stone-600">
                  <X size={18} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 bg-stone-50">
                <img src={capturedPoster} alt="Captured talent assessment" className="w-full h-auto rounded-lg shadow-md" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
