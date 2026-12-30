/* =====================================================
   config.js
   所有配置、密钥、日期、文案、常量都在这里改
   ===================================================== */

/* 1. Supabase（换回你自己的真实值） */
const SUPABASE = {
  url: "https://meavyvzfrdsfyldpctqf.supabase.co",
  key: "sb_publishable_vk0sARUs44MAXdvuT8V18w_9jpxM-pk",
};

/* 2. 日期配置 */
const CONFIG = {
  startDate: "2026-10-06",
  meetDate: "2026-09-06",
  countTodayAsFirstDay: true,
  events: [
    {
      name: "姐姐的生日",
      birthYear: 1996,
      lunar: { month: 2, day: 6 },
      emoji: "🎂",
    },
    {
      name: "乖乖的生日",
      birthYear: 2000,
      lunar: { month: 2, day: 29 },
      emoji: "🎂",
    },
    {
      name: "认识纪念日",
      date: "2026-09-06",
      emoji: "👋",
      anniversary: true,
    },
    {
      name: "在一起纪念日",
      date: "2026-10-06",
      emoji: "💕",
      anniversary: true,
    },
  ],
};

/* 3. 身份显示文案 */
const ROLE_LABELS = {
  '我': '姐姐',
  '她': '乖乖'
};

/* 4. 里程碑配置 */
const TOGETHER_MILESTONES = [
  1, 7, 14, 21, 30, 50, 66, 99, 100, 131, 200, 300, 365, 400, 500, 520,
  600, 700, 800, 900, 999, 1000, 1100, 1200, 1314, 1400, 1500,
  2000, 2500, 3000, 3650, 5000, 5200
];
const MEET_MILESTONES = [
  1, 30, 66, 100, 131, 200, 300, 365, 500, 520, 999, 1000, 1314, 1500, 2000
];
const STREAK_MILESTONES = [7, 14, 21, 30, 50, 66, 99, 100, 131, 200, 365];

/* 5. 背景音乐播放列表（多首） */
const MUSIC_PLAYLIST = [
  {
    id: 'world',
    title: '世界正中',
    artist: '陈粒',
    short: '正中',
    url: './music/world.mp3'
  },
  {
    id: 'meet',
    title: '遇见你的时候所有星星都落到我头上',
    artist: '高姗',
    short: '遇见',
    url: './music/meet.mp3'
  },
  {
    id: 'now',
    title: '现在现在',
    artist: '麻园诗人',
    short: '现在',
    url: './music/now.mp3'
  }
];

// 兼容旧引用
const MUSIC_URL = MUSIC_PLAYLIST[0].url;

/* 6. 每日情话 */
const QUOTES = [
  '今天也有好好喜欢你。',
  '姐姐和乖乖，要一直一直在一起。',
  '你在的时候，风都是甜的。',
  '想把所有温柔都留给乖乖。',
  '遇见你之后，每一天都值得期待。',
  '姐姐负责偏爱你，乖乖负责开心就好。',
  '不管过多久，你依然是我最想见的人。',
  '今天的喜欢，比昨天多一点点。',
  '和你在一起，普通的日子也会发光。',
  '想牵着你的手，走过很多很多个春夏秋冬。',
  '乖乖一出现，姐姐的世界就亮了。',
  '你是例外，也是偏爱。',
  '每天醒来第一件事，就是想你。',
  '想和你有很长很长的以后。',
  '你在我身边，我就什么都不怕。',
  '愿意把所有好运气都分给你。',
  '只要最后是你，晚一点也没关系。',
  '喜欢你这件事，我从不打算停。',
  '你是我认真挑选的家人。',
  '今天的姐姐，也比昨天更爱你。',
  '和乖乖待在一起，时间总是过得太快。',
  '想把每一天都过成我们的纪念日。',
  '你笑起来的样子，我永远看不腻。',
  '姐姐的偏爱，永远给乖乖留着。',
  '无论发生什么，我都站在你这边。',
  '想和你一起，把日子过成喜欢的样子。',
  '你一撒娇，姐姐就什么办法都没有了。',
  '你是我的今天，也是我的以后。',
  '希望我们一直都是彼此最坚定的选择。',
  '乖乖要一直开心，姐姐一直在。',
  '世界很大，但我只想和你回家。',
  '每次想到你，心里都是软的。',
  '喜欢不是一时兴起，是长长久久。',
  '想和你吃很多顿饭，看很多次日落。',
  '谢谢你来到我的生命里。',
  '姐姐会一直陪着你，岁岁年年。',
  '你在我这里，永远可以当小朋友。',
  '今天的愿望是：和乖乖一直在一起。',
  '和你在一起的每一天，都算数。',
  '我爱你，比昨天多一点，比明天少一点。'
];

/* 7. 每日恋爱刮刮乐奖励 */
const SCRATCH_REWARDS = [
  { text: '今天要对乖乖说 3 次喜欢你', sub: '截图存证 📸' },
  { text: '奶茶券 ×1', sub: '凭截图找姐姐兑现 🧋' },
  { text: '无条件抱抱一次', sub: '随时可用 🫂' },
  { text: '姐姐答应你一个小要求', sub: '不过分都行 ✨' },
  { text: '亲亲额头一次', sub: '今天有效 😘' },
  { text: '今天乖乖最大', sub: '姐姐听话一天 👑' },
  { text: '晚安故事 ×1', sub: '今晚讲给你听 🌙' },
  { text: '一起看一部电影', sub: '乖乖来挑 🎬' },
  { text: '给乖乖买个小零食', sub: '不许拒绝 🍬' },
  { text: '姐姐说十句夸夸', sub: '不重样 💬' },
  { text: '牵手散步 30 分钟', sub: '放下手机那种 🚶‍♀️' },
  { text: '乖乖点歌一首', sub: '姐姐来唱或一起听 🎵' },
  { text: '不生气券 ×1', sub: '姐姐不会凶你 🥺' },
  { text: '一起拍一张合照', sub: '今天要拍 🤳' },
  { text: '姐姐做一件家务', sub: '乖乖躺着 🛋️' },
  { text: '今天多亲你一下', sub: '补昨天的 💕' },
  { text: '陪乖乖聊到困', sub: '不许先睡 😴' },
  { text: '给乖乖挑一个小礼物', sub: '姐姐记着 🎁' },
  { text: '姐姐夸夸乖乖 5 分钟', sub: '认真的那种 🌸' },
  { text: '一次“随便你”特权', sub: '姐姐都答应 🎀' }
];

/* 8. 戳一戳文案：按谁戳谁区分 */
const POKE_MESSAGES_FROM_ME = [
  '姐姐戳了戳乖乖 👉👈',
  '乖乖，姐姐来抱抱你啦 🫂',
  '别躲，姐姐就是想戳你一下 💗',
  '乖乖在干嘛，姐姐想你了 🥺',
  '姐姐摸摸乖乖的头 🤍',
  '戳到一只可爱乖乖 🌷'
];

const POKE_MESSAGES_FROM_HER = [
  '乖乖戳了戳姐姐 👉👈',
  '姐姐收到啦，反手一个抱抱 🫂',
  '别戳啦，再戳姐姐就要抱你了！',
  '心动 +1 💓',
  '乖乖今天也很可爱 🌷',
  '收到乖乖的信号啦 📡'
];

/* 9. 农历数据与中文（1900–2100） */
const DAY = 86400000;
const lunarInfo = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
  0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,
  0x0d520
];
const CN_MONTHS = ['', '正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月'];
const CN_DAYS = [
  '', '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
];

/* 10. 今日心情 / 经期关怀 */
const MOOD_OPTIONS = [
  {
    key: 'happy',
    label: '开心',
    emoji: '😊',
    care: '乖乖开心，姐姐也开心 ✨'
  },
  {
    key: 'tired',
    label: '累',
    emoji: '🥱',
    care: '辛苦啦，今天早点休息，姐姐给你揉揉 🫂'
  },
  {
    key: 'miss',
    label: '想姐姐',
    emoji: '🥺',
    care: '姐姐也在想你，马上来抱你 💕'
  },
  {
    key: 'wronged',
    label: '委屈',
    emoji: '😢',
    care: '谁惹乖乖不开心了？姐姐站你这边 🥺'
  },
  {
    key: 'period',
    label: '生理期',
    emoji: '🩸',
    care: '乖乖生理期到啦，多喝热水、别吃冰，姐姐抱抱 🤗'
  },
  {
    key: 'hungry',
    label: '想吃东西',
    emoji: '🍰',
    care: '想吃什么？姐姐带你去 🍰'
  },
  {
    key: 'sleepy',
    label: '困困',
    emoji: '😴',
    care: '晚安乖乖，姐姐陪你睡 🌙'
  },
  {
    key: 'hug',
    label: '要抱抱',
    emoji: '🤗',
    care: '抱抱！抱紧一点 🫂'
  }
];

function getMoodOption(key){
  return MOOD_OPTIONS.find(m => m.key === key) || null;
}

/* 11. 主题 / 氛围配置 */
const THEMES = [
  {
    key: 'sweet',
    name: '粉紫甜心',
    emoji: '🌸',
    preview: 'linear-gradient(135deg,#ff8ab3,#a06bff)'
  },
  {
    key: 'cream',
    name: '奶油暖阳',
    emoji: '☀️',
    preview: 'linear-gradient(135deg,#ffb066,#ff6b8b)'
  },
  {
    key: 'mint',
    name: '薄荷微光',
    emoji: '🍃',
    preview: 'linear-gradient(135deg,#45d6b8,#7c8cff)'
  },
  {
    key: 'night',
    name: '静谧星空',
    emoji: '🌙',
    preview: 'linear-gradient(135deg,#3b3268,#b388ff)'
  }
];

/* 12. 今天吃什么 / 约会去哪转盘 */
const WHEEL_MODES = {
  food: {
    key: 'food',
    label: '今天吃什么',
    emoji: '🍚',
    defaults: [
      '火锅', '烤肉', '日料', '麻辣烫', '汉堡', '披萨',
      '炒菜', '面条', '饺子', '泰餐', '奶茶+小吃', '姐姐做/乖乖做'
    ]
  },
  date: {
    key: 'date',
    label: '约会去哪',
    emoji: '📍',
    defaults: [
      '看电视', '打本', '打麻将', '唱歌', '在家打游戏', '一起做饭', '接龙'
    ]
  }
};

/* 14. 情侣养成小树 / 恋爱等级 */
const TREE_LEVELS = [
  {
    level: 1,
    name: '爱的种子',
    emoji: '🌰',
    minExp: 0,
    desc: '刚刚埋下的小种子，等待一起发芽。'
  },
  {
    level: 2,
    name: '悄悄发芽',
    emoji: '🌱',
    minExp: 100,
    desc: '小芽冒出来啦，每天都要继续长大。'
  },
  {
    level: 3,
    name: '嫩绿幼苗',
    emoji: '🌿',
    minExp: 300,
    desc: '幼苗正在努力向上，离不开你们的陪伴。'
  },
  {
    level: 4,
    name: '小小树苗',
    emoji: '🪴',
    minExp: 800,
    desc: '枝叶渐渐舒展，已经有一棵小树的模样了。'
  },
  {
    level: 5,
    name: '开花小树',
    emoji: '🌸',
    minExp: 1500,
    desc: '树上开满了喜欢你的花。'
  },
  {
    level: 6,
    name: '结果爱情树',
    emoji: '🍎',
    minExp: 2500,
    desc: '结出了甜甜的果子，继续一起守护吧。'
  },
  {
    level: 7,
    name: '参天爱情树',
    emoji: '🌳✨',
    minExp: 4000,
    desc: '已经长成很大很大的树，岁岁年年都在一起。'
  }
];

const TREE_WATER_MESSAGES = [
  '给小树浇了一点水，它轻轻摇了摇叶子 🌿',
  '小树收到了你们的爱意，冒出一颗小星星 ✨',
  '乖乖和姐姐一起浇水，小树更精神了 💧',
  '小树说：今天也要一直一直在一起哦 💕',
  '阳光正好，小树悄悄长高了一点点 🌱'
];

/* 15. 姐姐的专属兑换券 */
const DEFAULT_COUPONS = [
  { title: '奶茶券 ×1', emoji: '🧋' },
  { title: '无条件抱抱一次', emoji: '🫂' },
  { title: '不生气券 ×1', emoji: '🥺' },
  { title: '周末约会券', emoji: '🎬' },
  { title: '姐姐无条件答应一次', emoji: '✨' },
  { title: '亲亲券 ×3', emoji: '😘' },
  { title: '甜品券 ×1', emoji: '🍰' },
  { title: '乖乖点歌券', emoji: '🎵' }
];

/* 16. 迷你唱片情话气泡 */
const RECORD_BUBBLES = [
  '这首歌想和乖乖一起听 🎵',
  '姐姐在偷偷想你哦 💗',
  '今天也最喜欢乖乖啦 🌸',
  '抱一下再继续听歌 🫂',
  '世界正中，刚好是你 ✨',
  '乖乖听到这里会不会笑 😊',
  '想把温柔都放进这首歌里 🎶',
  '想和乖乖一直一直在一起 💕',
  '姐姐的耳机分你一半 🎧',
  '不管听多少遍，还是想贴着你 🥰'
];

/* 17. 情侣翻牌配对小游戏 */
const MATCH_PAIRS = [
  { id: 'milktea', emoji: '🧋', label: '奶茶' },
  { id: 'hug', emoji: '🫂', label: '抱抱' },
  { id: 'cake', emoji: '🍰', label: '甜品' },
  { id: 'movie', emoji: '🎬', label: '电影' },
  { id: 'couple', emoji: '💑', label: '姐姐乖乖' },
  { id: 'tree', emoji: '🌱', label: '小树' },
  { id: 'coupon', emoji: '🎫', label: '兑换券' },
  { id: 'wheel', emoji: '🎡', label: '转盘' }
];

const MATCH_WIN_MESSAGES = [
  '全部配对成功！姐姐乖乖默契满分 💕',
  '翻牌通关啦，奖励一个抱抱 🫂',
  '好厉害，一看就是心有灵犀 ✨',
  '配对完成！今天也多喜欢姐姐一点 🌸',
  '记忆力和默契都在线，乖乖真棒 🥰'
];

/* 18. 每日恋爱抽签 / 今日运势签 */
const DAILY_FORTUNES = [
  {
    tier: '上上签',
    poem: '春风十里，不如身边有你。',
    good: '贴贴、喝奶茶、表达爱意',
    bad: '熬夜、冷战、嘴硬',
    color: '奶油粉',
    num: '6',
    task: '今天要主动抱乖乖一次，不许偷懒。'
  },
  {
    tier: '甜签',
    poem: '世界正中，刚好是你。',
    good: '听歌、散步、说想你',
    bad: '敷衍、生闷气',
    color: '蜜桃色',
    num: '5',
    task: '给乖乖发一句只属于今天的悄悄话。'
  },
  {
    tier: '心动签',
    poem: '每次看你，还是会心动。',
    good: '对视、牵手、夸夸',
    bad: '低头玩手机',
    color: '樱花粉',
    num: '2',
    task: '牵住乖乖的手 30 秒，再松开。'
  },
  {
    tier: '上签',
    poem: '岁岁年年，身边是你。',
    good: '做饭、看电影、靠肩膀',
    bad: '翻旧账、熬夜',
    color: '薄荷绿',
    num: '7',
    task: '和乖乖一起选一部今晚想看的电影。'
  },
  {
    tier: '好运签',
    poem: '今天也是被姐姐偏爱的一天。',
    good: '撒娇、吃甜品、拍照',
    bad: '不吃早饭、闹别扭',
    color: '奶黄色',
    num: '8',
    task: '拍一张今天的合照，记录此刻。'
  },
  {
    tier: '小吉签',
    poem: '普通的日子，也因为有你发光。',
    good: '分享日常、发语音',
    bad: '已读不回',
    color: '天空蓝',
    num: '3',
    task: '认真听乖乖讲一件今天发生的小事。'
  },
  {
    tier: '锦鲤签',
    poem: '好运正在朝你们跑来。',
    good: '许愿、计划约会、吃好吃的',
    bad: '犹豫、拖到明天',
    color: '香芋紫',
    num: '9',
    task: '一起定一个最近想去的地方。'
  },
  {
    tier: '中吉签',
    poem: '你在我身边，就是最好的安排。',
    good: '拥抱、聊天、早睡',
    bad: '熬夜、胡思乱想',
    color: '杏子色',
    num: '4',
    task: '睡前和乖乖说一声晚安。'
  },
  {
    tier: '上上签',
    poem: '喜欢你这件事，永远不嫌多。',
    good: '亲亲、表白、摸头',
    bad: '害羞、嘴硬',
    color: '玫瑰粉',
    num: '1',
    task: '今天至少夸乖乖三次，要具体哦。'
  },
  {
    tier: '甜签',
    poem: '想和你把每一天都过成纪念日。',
    good: '约会、吃蛋糕、拍照',
    bad: '迟到、敷衍',
    color: '奶油白',
    num: '10',
    task: '给乖乖准备一个小惊喜，哪怕很小。'
  },
  {
    tier: '心动签',
    poem: '你一出现，姐姐的世界就亮了。',
    good: '见面、拥抱、贴贴',
    bad: '冷战、不回消息',
    color: '星空紫',
    num: '11',
    task: '看着乖乖的眼睛说一次“我喜欢你”。'
  },
  {
    tier: '好运签',
    poem: '今天适合把温柔都给对方。',
    good: '耐心、倾听、投喂',
    bad: '催促、烦躁',
    color: '蜜柚橙',
    num: '12',
    task: '给乖乖剥一个水果或递一杯温水。'
  }
];

/* 19. 恋爱海报模板配置 */
const POSTER_THEMES = [
  {
    key: 'sweet',
    name: '粉紫甜心',
    emoji: '🌸',
    bgFrom: '#ffe6ef',
    bgMid: '#f3e7ff',
    bgTo: '#e6f0ff',
    accentFrom: '#ff6b9d',
    accentTo: '#a06bff',
    text: '#3d2c3e',
    sub: '#8a6b95',
    cardBg: 'rgba(255,255,255,0.72)',
    cardBorder: 'rgba(255,255,255,0.95)'
  },
  {
    key: 'cream',
    name: '奶油暖阳',
    emoji: '☀️',
    bgFrom: '#fff8ed',
    bgMid: '#ffeedd',
    bgTo: '#fdf0f5',
    accentFrom: '#ff9a62',
    accentTo: '#ff6b8b',
    text: '#4b372c',
    sub: '#855f4c',
    cardBg: 'rgba(255,252,246,0.85)',
    cardBorder: 'rgba(255,255,255,0.95)'
  },
  {
    key: 'mint',
    name: '薄荷微光',
    emoji: '🍃',
    bgFrom: '#e9fbf5',
    bgMid: '#e6f3ff',
    bgTo: '#f1ecff',
    accentFrom: '#35d0b2',
    accentTo: '#5b8cff',
    text: '#243f47',
    sub: '#496c78',
    cardBg: 'rgba(248,255,252,0.82)',
    cardBorder: 'rgba(255,255,255,0.95)'
  },
  {
    key: 'night',
    name: '静谧星空',
    emoji: '🌙',
    bgFrom: '#161428',
    bgMid: '#201b39',
    bgTo: '#2b1f45',
    accentFrom: '#ff7eb3',
    accentTo: '#b388ff',
    text: '#f3eeff',
    sub: '#a99bd0',
    cardBg: 'rgba(33,28,58,0.78)',
    cardBorder: 'rgba(255,255,255,0.14)'
  }
];

/* 20. 时间胶囊 / 给未来的信 */
const LETTER_QUICK_BUTTONS = [
  { label: '7天后', days: 7 },
  { label: '30天后', days: 30 },
  { label: '100天后', days: 100 },
  { label: '一周年', special: 'anniversary' }
];

const LETTER_LOCK_TIPS = [
  '有些话，要等到那一天才适合拆开。',
  '时间会替你们保管好这封信。',
  '还没到日子哦，先期待一下吧。',
  '这封信正在未来的某个日子等你们。'
];