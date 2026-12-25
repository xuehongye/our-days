/* ========= 1. 只改 Supabase 这两行（换回你自己的真实值） ========= */
const SUPABASE = {
  url: "https://meavyvzfrdsfyldpctqf.supabase.co",
  key: "sb_publishable_vk0sARUs44MAXdvuT8V18w_9jpxM-pk",
};

/* ========= 2. 日期配置 ========= */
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

/* ========= 3. 身份显示文案 ========= */
const ROLE_LABELS = {
  我: "姐姐",
  她: "乖乖",
};
function roleLabel(role) {
  return ROLE_LABELS[role] || role;
}

/* ========= 4. 里程碑与情话配置 ========= */
const TOGETHER_MILESTONES = [
  1, 7, 14, 21, 30, 50, 66, 99, 100, 131, 200, 300, 365, 400, 500, 520, 600,
  700, 800, 900, 999, 1000, 1100, 1200, 1314, 1400, 1500, 2000, 2500, 3000,
  3650, 5000, 5200,
];
const MEET_MILESTONES = [
  1, 30, 66, 100, 131, 200, 300, 365, 500, 520, 999, 1000, 1314, 1500, 2000,
];
const STREAK_MILESTONES = [7, 14, 21, 30, 50, 66, 99, 100, 131, 200, 365];

const QUOTES = [
  "今天也有好好喜欢你。",
  "姐姐和乖乖，要一直一直在一起。",
  "你在的时候，风都是甜的。",
  "想把所有温柔都留给乖乖。",
  "遇见你之后，每一天都值得期待。",
  "姐姐负责偏爱你，乖乖负责开心就好。",
  "不管过多久，你依然是我最想见的人。",
  "今天的喜欢，比昨天多一点点。",
  "和你在一起，普通的日子也会发光。",
  "想牵着你的手，走过很多很多个春夏秋冬。",
  "乖乖一出现，姐姐的世界就亮了。",
  "你是例外，也是偏爱。",
  "每天醒来第一件事，就是想你。",
  "想和你有很长很长的以后。",
  "你在我身边，我就什么都不怕。",
  "愿意把所有好运气都分给你。",
  "只要最后是你，晚一点也没关系。",
  "喜欢你这件事，我从不打算停。",
  "你是我认真挑选的家人。",
  "今天的姐姐，也比昨天更爱你。",
  "和乖乖待在一起，时间总是过得太快。",
  "想把每一天都过成我们的纪念日。",
  "你笑起来的样子，我永远看不腻。",
  "姐姐的偏爱，永远给乖乖留着。",
  "无论发生什么，我都站在你这边。",
  "想和你一起，把日子过成喜欢的样子。",
  "你一撒娇，姐姐就什么办法都没有了。",
  "你是我的今天，也是我的以后。",
  "希望我们一直都是彼此最坚定的选择。",
  "乖乖要一直开心，姐姐一直在。",
  "世界很大，但我只想和你回家。",
  "每次想到你，心里都是软的。",
  "喜欢不是一时兴起，是长长久久。",
  "想和你吃很多顿饭，看很多次日落。",
  "谢谢你来到我的生命里。",
  "姐姐会一直陪着你，岁岁年年。",
  "你在我这里，永远可以当小朋友。",
  "今天的愿望是：和乖乖一直在一起。",
  "和你在一起的每一天，都算数。",
  "我爱你，比昨天多一点，比明天少一点。",
];

/* ---------- 农历表与换算 ---------- */
const DAY = 86400000;
const lunarInfo = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0,
  0x09ad0, 0x055d2, 0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540,
  0x0d6a0, 0x0ada2, 0x095b0, 0x14977, 0x04970, 0x0a4b0, 0x0b4b5, 0x06a50,
  0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970, 0x06566, 0x0d4a0,
  0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2,
  0x0a950, 0x0b557, 0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573,
  0x052b0, 0x0a9a8, 0x0e950, 0x06aa0, 0x0aea6, 0x0ab50, 0x04b60, 0x0aae4,
  0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0, 0x096d0, 0x04dd5,
  0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46,
  0x0ab60, 0x09570, 0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58,
  0x055c0, 0x0ab60, 0x096d5, 0x092e0, 0x0c960, 0x0d954, 0x0d4a0, 0x0da50,
  0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5, 0x0a950, 0x0b4a0,
  0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260,
  0x0ea65, 0x0d530, 0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0,
  0x1d0b6, 0x0d250, 0x0d520, 0x0dd45, 0x0b5a0, 0x056d0, 0x055b2, 0x049b0,
  0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0, 0x14b63, 0x09370,
  0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
  0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0,
  0x0a6d0, 0x055d4, 0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50,
  0x055a0, 0x0aba4, 0x0a5b0, 0x052b0, 0x0b273, 0x06930, 0x07337, 0x06aa0,
  0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160, 0x0e968, 0x0d520,
  0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,
  0x0d520,
];
function leapMonth(y) {
  return lunarInfo[y - 1900] & 0xf;
}
function leapDays(y) {
  return leapMonth(y) ? (lunarInfo[y - 1900] & 0x10000 ? 30 : 29) : 0;
}
function monthDays(y, m) {
  return lunarInfo[y - 1900] & (0x10000 >> m) ? 30 : 29;
}
function lYearDays(y) {
  let s = 348;
  for (let i = 0x8000; i > 0x8; i >>= 1) s += lunarInfo[y - 1900] & i ? 1 : 0;
  return s + leapDays(y);
}
function lunar2solar(y, m, d, isLeap = false) {
  let offset = 0;
  for (let i = 1900; i < y; i++) offset += lYearDays(i);
  const leap = leapMonth(y);
  for (let i = 1; i < m; i++) {
    offset += monthDays(y, i);
    if (leap === i) offset += leapDays(y);
  }
  if (isLeap && leap === m) offset += monthDays(y, m);
  offset += Math.min(d, monthDays(y, m)) - 1;
  const dt = new Date(Date.UTC(1900, 0, 31) + offset * DAY);
  return {
    y: dt.getUTCFullYear(),
    m: dt.getUTCMonth() + 1,
    d: dt.getUTCDate(),
  };
}
function toUTC(str) {
  const [y, m, d] = str.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}
function todayUTC() {
  const n = new Date();
  return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
}
function diffDays(a, b) {
  return Math.round((b - a) / DAY);
}
function nextOccurrence(str) {
  const [, m, d] = str.split("-").map(Number);
  const y = new Date().getFullYear();
  let t = Date.UTC(y, m - 1, d);
  if (t < todayUTC()) t = Date.UTC(y + 1, m - 1, d);
  return t;
}
function nextLunarOccurrence(month, day, isLeap) {
  const today = todayUTC(),
    sy = new Date().getFullYear();
  for (let i = 0; i < 3; i++) {
    try {
      const s = lunar2solar(sy + i, month, day, !!isLeap);
      const t = Date.UTC(s.y, s.m - 1, s.d);
      if (t >= today) return t;
    } catch (e) {}
  }
  return null;
}
const CN_MONTHS = [
  "",
  "正月",
  "二月",
  "三月",
  "四月",
  "五月",
  "六月",
  "七月",
  "八月",
  "九月",
  "十月",
  "冬月",
  "腊月",
];
const CN_DAYS = [
  "",
  "初一",
  "初二",
  "初三",
  "初四",
  "初五",
  "初六",
  "初七",
  "初八",
  "初九",
  "初十",
  "十一",
  "十二",
  "十三",
  "十四",
  "十五",
  "十六",
  "十七",
  "十八",
  "十九",
  "二十",
  "廿一",
  "廿二",
  "廿三",
  "廿四",
  "廿五",
  "廿六",
  "廿七",
  "廿八",
  "廿九",
  "三十",
];

/* ---------- 通用工具 ---------- */
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
function pad2(n) {
  return String(n).padStart(2, "0");
}
function localDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function utcToDateStr(utc) {
  const d = new Date(utc);
  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}
function fmtTime(iso) {
  const d = new Date(iso);
  return `${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function fmtDateCN(iso) {
  const d = new Date(iso);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}
function fmtDateTimeCN(iso) {
  const d = new Date(iso);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function truncateText(s, max = 36) {
  const str = String(s ?? "");
  return str.length > max ? str.slice(0, max) + "…" : str;
}
function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime + ";charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    a.remove();
  }, 1000);
}

/* ---------- 今日情话 ---------- */
let quoteIndex = Math.abs(Math.floor(todayUTC() / DAY)) % QUOTES.length;
function renderQuote() {
  document.getElementById("quoteText").textContent = `“${QUOTES[quoteIndex]}”`;
}
renderQuote();
document.getElementById("quoteBtn").onclick = () => {
  if (QUOTES.length <= 1) return;
  let next = quoteIndex;
  while (next === quoteIndex) next = Math.floor(Math.random() * QUOTES.length);
  quoteIndex = next;
  renderQuote();
};

/* ---------- 主卡片、里程碑与日期渲染 ---------- */
const today = todayUTC();
const [sy, sm, sd] = CONFIG.startDate.split("-").map(Number);
const rawDays = diffDays(toUTC(CONFIG.startDate), today);
const togetherDays = rawDays + (CONFIG.countTodayAsFirstDay ? 1 : 0);

if (rawDays < 0) {
  document.getElementById("heroLabel").textContent = "距离我们在一起还有";
  document.getElementById("days").textContent = -rawDays;
  document.getElementById("since").textContent =
    `将于 ${sy}年${sm}月${sd}日 开始`;
} else {
  document.getElementById("days").textContent = togetherDays;
  document.getElementById("since").textContent = `始于 ${sy}年${sm}月${sd}日`;
}

let meetDays = null;
if (CONFIG.meetDate) {
  const [my, mm, md] = CONFIG.meetDate.split("-").map(Number);
  const meetRaw = diffDays(toUTC(CONFIG.meetDate), today);
  meetDays = meetRaw + (CONFIG.countTodayAsFirstDay ? 1 : 0);
  if (meetRaw < 0) {
    document.getElementById("meet").textContent =
      `认识于 ${my}年${mm}月${md}日（还有 ${-meetRaw} 天）`;
  } else {
    document.getElementById("meet").textContent =
      `认识于 ${my}年${mm}月${md}日 · 第 ${meetDays} 天`;
  }
} else {
  document.getElementById("meet").style.display = "none";
}

function nextMilestoneInfo(currentDays, list) {
  if (currentDays === null || currentDays === undefined || currentDays < 1)
    return null;
  const hitToday = list.includes(currentDays);
  const next = hitToday
    ? currentDays
    : list.find((m) => m > currentDays) ||
      Math.ceil((currentDays + 1) / 1000) * 1000;
  const prev = [...list].reverse().find((m) => m < next) || 0;
  const remain = hitToday ? 0 : next - currentDays;
  const progress = hitToday
    ? 100
    : Math.min(100, Math.max(0, ((currentDays - prev) / (next - prev)) * 100));
  return { currentDays, hitToday, next, prev, remain, progress };
}

function nextMonthlyAnniversary() {
  if (todayUTC() < toUTC(CONFIG.startDate)) return null;
  const now = new Date();
  let y = now.getFullYear();
  let m = now.getMonth() + 1;
  const todayDay = now.getDate();
  const startDay = sd;

  let targetY = y,
    targetM = m;
  if (todayDay > startDay) {
    targetM++;
    if (targetM > 12) {
      targetM = 1;
      targetY++;
    }
  }

  const targetUTC = Date.UTC(targetY, targetM - 1, startDay);
  const remain = diffDays(todayUTC(), targetUTC);
  const months = (targetY - sy) * 12 + (targetM - sm);
  return {
    hitToday: remain === 0,
    remain,
    dateLabel: `${targetY}年${targetM}月${startDay}日`,
    months,
    progress:
      remain === 0 ? 100 : Math.max(0, 100 - Math.round((remain / 31) * 100)),
  };
}

const celebrateLines = [];

if (rawDays >= 0) {
  if (TOGETHER_MILESTONES.includes(togetherDays)) {
    document.getElementById("days").classList.add("milestone-today");
    celebrateLines.push(`🎉 今天是我们在一起的第 ${togetherDays} 天！`);
  }
  if (meetDays && MEET_MILESTONES.includes(meetDays)) {
    celebrateLines.push(`✨ 今天是我们认识的第 ${meetDays} 天！`);
  }
  const monthly = nextMonthlyAnniversary();
  if (monthly && monthly.hitToday && monthly.months > 0) {
    celebrateLines.push(
      `💕 今天是我们在一起第 ${monthly.months} 个月的整月纪念日！`,
    );
  }
}

(function renderMilestones() {
  const listEl = document.getElementById("milestoneList");
  const rowsHtml = [];

  if (rawDays >= 0) {
    const ms = nextMilestoneInfo(togetherDays, TOGETHER_MILESTONES);
    if (ms) {
      const right = ms.hitToday ? `今天达成 🎉` : `还差 ${ms.remain} 天`;
      rowsHtml.push(`
        <div class="ms-row">
          <div class="ms-top">
            <div class="ms-name">💞 在一起第 ${ms.next} 天</div>
            <div class="ms-right ${ms.hitToday ? "hit" : ""}">${right}</div>
          </div>
          <div class="ms-sub">当前第 ${ms.currentDays} 天 · 目标 ${ms.next} 天</div>
          <div class="ms-bar"><div class="ms-fill" style="width:${ms.progress}%"></div></div>
        </div>
      `);
    }

    if (meetDays && meetDays > 0) {
      const mms = nextMilestoneInfo(meetDays, MEET_MILESTONES);
      if (mms) {
        const right = mms.hitToday ? `今天达成 🎉` : `还差 ${mms.remain} 天`;
        rowsHtml.push(`
          <div class="ms-row">
            <div class="ms-top">
              <div class="ms-name">👋 认识第 ${mms.next} 天</div>
              <div class="ms-right ${mms.hitToday ? "hit" : ""}">${right}</div>
            </div>
            <div class="ms-sub">当前第 ${mms.currentDays} 天 · 目标 ${mms.next} 天</div>
            <div class="ms-bar"><div class="ms-fill" style="width:${mms.progress}%"></div></div>
          </div>
        `);
      }
    }

    const monthly = nextMonthlyAnniversary();
    if (monthly) {
      const right = monthly.hitToday
        ? `就是今天 💕`
        : `还有 ${monthly.remain} 天`;
      const sub = monthly.hitToday
        ? `今天是在一起第 ${monthly.months} 个月`
        : `下一次整月纪念日 · ${monthly.dateLabel}`;
      rowsHtml.push(`
        <div class="ms-row">
          <div class="ms-top">
            <div class="ms-name">📅 每月纪念日</div>
            <div class="ms-right ${monthly.hitToday ? "hit" : ""}">${right}</div>
          </div>
          <div class="ms-sub">${sub}</div>
          <div class="ms-bar"><div class="ms-fill" style="width:${monthly.progress}%"></div></div>
        </div>
      `);
    }
  } else {
    rowsHtml.push('<div class="empty">在一起后开始记录里程碑 ✨</div>');
  }

  listEl.innerHTML = rowsHtml.join("") || '<div class="empty">暂无里程碑</div>';
})();

function resolveEvent(ev) {
  let target, sub;
  if (ev.lunar) {
    target = nextLunarOccurrence(ev.lunar.month, ev.lunar.day, ev.lunar.leap);
    if (target === null) return null;
    const lunarLabel = `农历${CN_MONTHS[ev.lunar.month]}${CN_DAYS[ev.lunar.day]}`;
    let birth = "";
    if (ev.birthYear) {
      const b = lunar2solar(
        ev.birthYear,
        ev.lunar.month,
        ev.lunar.day,
        !!ev.lunar.leap,
      );
      birth = ` · 公历 ${b.y}年${b.m}月${b.d}日`;
    }
    sub = `${lunarLabel}${birth}`;
  } else {
    target = nextOccurrence(ev.date);
    const d = new Date(target);
    const label = `${d.getUTCMonth() + 1}月${d.getUTCDate()}日`;
    sub = label;
    if (ev.anniversary) {
      const startY = Number(ev.date.split("-")[0]);
      const yd = d.getUTCFullYear() - startY;
      sub =
        yd > 0
          ? `${d.getUTCFullYear()}年${label} · 第 ${yd} 周年`
          : `${d.getUTCFullYear()}年${label}`;
    }
  }
  const left = diffDays(todayUTC(), target);
  return { ...ev, target, left, sub };
}
const rows = CONFIG.events
  .map(resolveEvent)
  .filter(Boolean)
  .sort((a, b) => a.left - b.left);
rows.forEach((ev) => {
  if (ev.left === 0)
    celebrateLines.push(`${ev.emoji || "🎉"} 今天是「${ev.name}」！`);
});

document.getElementById("list").innerHTML = rows
  .map((ev) => {
    const leftLabel = ev.left === 0 ? "就是今天 🎉" : `还有 ${ev.left} 天`;
    return `<div class="item">
    <div>
      <div class="name">${ev.emoji || ""} ${ev.name}</div>
      <div class="sub">${ev.sub}</div>
    </div>
    <div class="right"><div class="days ${ev.left === 0 ? "today" : ""}">${leftLabel}</div></div>
  </div>`;
  })
  .join("");

if (celebrateLines.length) {
  const banner = document.getElementById("celebrateBanner");
  banner.style.display = "block";
  banner.innerHTML = celebrateLines.join("<br>");
}

/* =====================================================
   Supabase REST
   ===================================================== */
async function sb(
  table,
  { method = "GET", query = "", body = null, prefer = "" } = {},
) {
  if (!SUPABASE.url || !SUPABASE.key || SUPABASE.url.includes("你的项目")) {
    throw new Error("请先在代码里填写 SUPABASE.url 和 SUPABASE.key");
  }
  const headers = {
    apikey: SUPABASE.key,
    Authorization: `Bearer ${SUPABASE.key}`,
    "Content-Type": "application/json",
  };
  if (prefer) headers["Prefer"] = prefer;

  const res = await fetch(`${SUPABASE.url}/rest/v1/${table}${query}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  if (!res.ok) throw new Error(`${res.status} ${text}`);
  if (res.status === 204 || !text) return null;
  return JSON.parse(text);
}

/* =====================================================
   双人口令登录
   ===================================================== */
let ME = localStorage.getItem("couple_me") || "";
let LOGGED_IN =
  localStorage.getItem("couple_auth") === "1" && (ME === "我" || ME === "她");

const loginGate = document.getElementById("loginGate");
const appWrap = document.getElementById("appWrap");
const loginErr = document.getElementById("loginErr");
const loginPass = document.getElementById("loginPass");
const loginMe = document.getElementById("loginMe");
const loginHer = document.getElementById("loginHer");
const whoBadge = document.getElementById("whoBadge");

let loginRole = "我";
const urlWho = new URLSearchParams(location.search).get("who");
if (urlWho) {
  if (["她", "乖乖", "her", "2"].includes(urlWho)) loginRole = "她";
  else loginRole = "我";
}

function setLoginRole(role) {
  loginRole = role;
  loginMe.textContent = roleLabel("我");
  loginHer.textContent = roleLabel("她");
  loginMe.classList.toggle("active", role === "我");
  loginHer.classList.toggle("active", role === "她");
  loginPass.placeholder = `输入 ${roleLabel(role)} 的口令`;
}
setLoginRole(loginRole);
loginMe.onclick = () => setLoginRole("我");
loginHer.onclick = () => setLoginRole("她");

async function verifyPasscode(role, code) {
  return await sb("rpc/verify_passcode", {
    method: "POST",
    body: { p_role: role, p_code: code },
  });
}

async function doLogin() {
  const code = loginPass.value.trim();
  loginErr.style.display = "none";
  if (!code) {
    loginErr.style.display = "block";
    loginErr.textContent = "请输入口令";
    return;
  }
  const btn = document.getElementById("loginSubmit");
  btn.disabled = true;
  btn.textContent = "验证中…";
  try {
    const ok = await verifyPasscode(loginRole, code);
    if (ok !== true) {
      loginErr.style.display = "block";
      loginErr.textContent = "口令不对，再试试";
      return;
    }
    ME = loginRole;
    LOGGED_IN = true;
    localStorage.setItem("couple_me", ME);
    localStorage.setItem("couple_auth", "1");
    enterApp();
  } catch (e) {
    loginErr.style.display = "block";
    loginErr.textContent = "验证失败：" + e.message;
  } finally {
    btn.disabled = false;
    btn.textContent = "进入";
  }
}
document.getElementById("loginSubmit").onclick = doLogin;
loginPass.addEventListener("keydown", (e) => {
  if (e.key === "Enter") doLogin();
});

document.getElementById("logoutBtn").onclick = () => {
  localStorage.removeItem("couple_auth");
  LOGGED_IN = false;
  loginPass.value = "";
  loginErr.style.display = "none";
  showGate();
};

function showGate() {
  loginGate.classList.remove("hidden");
  appWrap.style.display = "none";
}

function enterApp() {
  loginGate.classList.add("hidden");
  appWrap.style.display = "flex";
  whoBadge.textContent = `当前：${roleLabel(ME)}`;
  loadMessages();
  loadWishes();
  loadCheckins();
  setTimeout(initFunCard, 0);
  requestAnimationFrame(() => {
    initAllStackCarousels();
  });
}

/* =====================================================
   留言板
   ===================================================== */
let latestMessages = [];
let messagesExpanded = false;
const msgList = document.getElementById("msgList");
const msgInput = document.getElementById("msgInput");
const msgErr = document.getElementById("msgErr");

function renderMessagesList() {
  if (!latestMessages.length) {
    msgList.innerHTML = '<div class="empty">还没有留言，写第一句吧 💌</div>';
    return;
  }

  const hasMore = latestMessages.length > 2;
  const listToShow =
    !messagesExpanded && hasMore ? latestMessages.slice(0, 2) : latestMessages;

  let html = listToShow
    .map(
      (m) => `
    <div class="msg" style="margin-top:10px">
      <div class="meta"><span>${esc(roleLabel(m.author))}</span><span>${fmtTime(m.created_at)}</span></div>
      <div class="text">${esc(m.content)}</div>
    </div>
  `,
    )
    .join("");

  if (hasMore) {
    const hiddenCount = latestMessages.length - 2;
    html += `
      <button class="btn btn-ghost" id="msgToggleBtn" style="width:100%;margin-top:10px">
        ${messagesExpanded ? "收起留言" : `展开更多留言（还有 ${hiddenCount} 条）`}
      </button>
    `;
  }

  msgList.innerHTML = html;

  const toggleBtn = document.getElementById("msgToggleBtn");
  if (toggleBtn) {
    toggleBtn.onclick = () => {
      messagesExpanded = !messagesExpanded;
      renderMessagesList();
    };
  }
}

async function loadMessages() {
  if (!LOGGED_IN) return;
  msgErr.style.display = "none";
  try {
    const data = await sb("messages", {
      query: "?select=*&order=created_at.desc&limit=50",
    });
    latestMessages = data || [];
    renderTodayStatus();
    renderMessagesList();
  } catch (e) {
    msgErr.style.display = "block";
    msgErr.textContent = "加载留言失败：" + e.message;
  }
}

document.getElementById("msgSend").onclick = async () => {
  const content = msgInput.value.trim();
  if (!content || !LOGGED_IN) return;
  const btn = document.getElementById("msgSend");
  btn.disabled = true;
  msgErr.style.display = "none";
  try {
    await sb("messages", {
      method: "POST",
      body: { author: ME, content },
      prefer: "return=minimal",
    });
    msgInput.value = "";
    messagesExpanded = false;
    await loadMessages();
  } catch (e) {
    msgErr.style.display = "block";
    msgErr.textContent = "发送失败：" + e.message;
  } finally {
    btn.disabled = false;
  }
};

/* =====================================================
   心愿清单
   ===================================================== */
let latestWishes = [];
const wishList = document.getElementById("wishList");
const wishInput = document.getElementById("wishInput");
const wishErr = document.getElementById("wishErr");
const wishProgressText = document.getElementById("wishProgressText");
const wishProgressBar = document.getElementById("wishProgressBar");

function updateWishProgress(total, doneCount) {
  wishProgressText.textContent = `${doneCount} / ${total}`;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  wishProgressBar.style.width = `${pct}%`;
}

async function loadWishes() {
  if (!LOGGED_IN) return;
  wishErr.style.display = "none";
  try {
    const data = await sb("wishes", {
      query: "?select=*&order=created_at.desc",
    });
    const list = data || [];
    latestWishes = list;
    const doneCount = list.filter((w) => w.done).length;
    updateWishProgress(list.length, doneCount);
    renderTodayStatus();

    if (!list.length) {
      wishList.innerHTML = '<div class="empty">还没有心愿，添加一条吧 ✨</div>';
      return;
    }

    const sorted = [...list].sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      if (a.done && b.done) {
        const ta = a.done_at ? new Date(a.done_at).getTime() : 0;
        const tb = b.done_at ? new Date(b.done_at).getTime() : 0;
        if (ta !== tb) return tb - ta;
      }
      const ca = a.created_at ? new Date(a.created_at).getTime() : 0;
      const cb = b.created_at ? new Date(b.created_at).getTime() : 0;
      return cb - ca;
    });

    wishList.innerHTML = sorted
      .map((w) => {
        let meta = `由 ${esc(roleLabel(w.author))} 添加`;
        if (w.done && w.done_at) {
          meta = `✓ ${fmtDateCN(w.done_at)} 完成`;
        }
        return `
        <div class="wish ${w.done ? "done" : ""}" data-id="${w.id}" style="margin-top:10px">
          <input type="checkbox" ${w.done ? "checked" : ""}>
          <div class="wbody">
            <div class="wtext">${esc(w.title)}</div>
            <div class="wmeta">${meta}</div>
          </div>
          <button class="del" title="删除">✕</button>
        </div>
      `;
      })
      .join("");

    wishList.querySelectorAll(".wish").forEach((el) => {
      const id = el.dataset.id;
      const checkbox = el.querySelector("input");
      const del = el.querySelector(".del");

      checkbox.onchange = async () => {
        try {
          await sb("wishes", {
            method: "PATCH",
            query: `?id=eq.${id}`,
            body: {
              done: checkbox.checked,
              done_at: checkbox.checked ? new Date().toISOString() : null,
            },
            prefer: "return=minimal",
          });
          await loadWishes();
        } catch (e) {
          checkbox.checked = !checkbox.checked;
          wishErr.style.display = "block";
          wishErr.textContent = "更新失败：" + e.message;
        }
      };

      del.onclick = async () => {
        try {
          await sb("wishes", {
            method: "DELETE",
            query: `?id=eq.${id}`,
            prefer: "return=minimal",
          });
          await loadWishes();
        } catch (e) {
          wishErr.style.display = "block";
          wishErr.textContent = "删除失败：" + e.message;
        }
      };
    });
  } catch (e) {
    wishErr.style.display = "block";
    wishErr.textContent = "加载心愿失败：" + e.message;
  }
}

document.getElementById("wishAdd").onclick = async () => {
  const title = wishInput.value.trim();
  if (!title || !LOGGED_IN) return;
  const btn = document.getElementById("wishAdd");
  btn.disabled = true;
  wishErr.style.display = "none";
  try {
    await sb("wishes", {
      method: "POST",
      body: { author: ME, title },
      prefer: "return=minimal",
    });
    wishInput.value = "";
    await loadWishes();
  } catch (e) {
    wishErr.style.display = "block";
    wishErr.textContent = "添加失败：" + e.message;
  } finally {
    btn.disabled = false;
  }
};

/* =====================================================
   双人打卡 + 连续天数 + 历史日历
   ===================================================== */
const checkGrid = document.getElementById("checkGrid");
const checkBtn = document.getElementById("checkBtn");
const checkNote = document.getElementById("checkNote");
const checkErr = document.getElementById("checkErr");
const checkHint = document.getElementById("checkHint");
const todayTitle = document.getElementById("todayTitle");
const statStreak = document.getElementById("statStreak");
const statMonth = document.getElementById("statMonth");
const statTotal = document.getElementById("statTotal");
const calTitle = document.getElementById("calTitle");
const calGrid = document.getElementById("calGrid");
const dayDetail = document.getElementById("dayDetail");
const calPrev = document.getElementById("calPrev");
const calNext = document.getElementById("calNext");

let allCheckins = [];
const nowDate = new Date();
let calYear = nowDate.getFullYear();
let calMonth = nowDate.getMonth() + 1;
let selectedDate = localDateStr();

function buildByDate(list) {
  const byDate = {};
  (list || []).forEach((r) => {
    if (!r || !r.date) return;
    if (!byDate[r.date]) byDate[r.date] = {};
    byDate[r.date][r.author] = r;
  });
  return byDate;
}

/* ---------- 今日状态小卡片 ---------- */
function renderTodayStatus() {
  const body = document.getElementById("todayStatusBody");
  if (!body) return;

  const todayStr = localDateStr();
  const byDate = buildByDate(allCheckins);
  const tMap = byDate[todayStr] || {};
  const hasMe = !!tMap["我"];
  const hasHer = !!tMap["她"];

  const totalWish = latestWishes.length;
  const doneWish = latestWishes.filter((w) => w.done).length;

  body.innerHTML = `
    <div class="today-line">
      <span class="today-text">
        <span class="status-pill ${hasMe ? "ok" : "no"}">${roleLabel("我")}${hasMe ? " ✅" : " 未打卡"}</span>
        <span class="status-pill ${hasHer ? "ok" : "no"}">${roleLabel("她")}${hasHer ? " ✅" : " 未打卡"}</span>
        <span class="hero-wish-chip">心愿 ${doneWish}/${totalWish}</span>
      </span>
    </div>
  `;
}

/* 新布局去掉了单独的刷新按钮，改为点击主卡片里的今日状态手动刷新 */
const todayStatusBodyEl = document.getElementById("todayStatusBody");
if (todayStatusBodyEl) {
  todayStatusBodyEl.style.cursor = "pointer";
  todayStatusBodyEl.title = "点击刷新";
  todayStatusBodyEl.onclick = async () => {
    await Promise.allSettled([loadMessages(), loadWishes(), loadCheckins()]);
  };
}

function renderToday(todayMap) {
  const date = localDateStr();
  todayTitle.textContent = `${date} · 今日打卡`;
  const mine = todayMap["我"];
  const hers = todayMap["她"];
  const iDone = ME === "我" ? !!mine : !!hers;

  checkGrid.innerHTML = `
    <div class="check-box ${mine ? "done" : ""}">
      <div class="who">${roleLabel("我")}</div>
      <div class="state">${mine ? "已打卡 ✅" : "未打卡"}</div>
      <div class="note">${mine && mine.note ? esc(mine.note) : ""}</div>
    </div>
    <div class="check-box ${hers ? "done" : ""}">
      <div class="who">${roleLabel("她")}</div>
      <div class="state">${hers ? "已打卡 ✅" : "未打卡"}</div>
      <div class="note">${hers && hers.note ? esc(hers.note) : ""}</div>
    </div>
  `;

  checkBtn.disabled = iDone;
  checkBtn.textContent = iDone ? "今天已打卡" : "打卡";
  checkNote.style.display = iDone ? "none" : "block";
  checkHint.textContent =
    mine && hers
      ? "今天你们俩都打卡啦 💕"
      : "双方都打卡算完整一天，连续天数会自动累计。";
}

function computeStats(byDate) {
  const todayStr = localDateStr();
  const monthPrefix = `${nowDate.getFullYear()}-${pad2(nowDate.getMonth() + 1)}`;

  let total = 0;
  let monthCount = 0;
  Object.keys(byDate).forEach((date) => {
    const m = byDate[date];
    if (m["我"] && m["她"]) {
      total++;
      if (date.startsWith(monthPrefix)) monthCount++;
    }
  });

  let streak = 0;
  let cursor = todayUTC();
  const tMap = byDate[todayStr];
  if (!(tMap && tMap["我"] && tMap["她"])) {
    cursor -= DAY;
  }
  while (true) {
    const dStr = utcToDateStr(cursor);
    const m = byDate[dStr];
    if (m && m["我"] && m["她"]) {
      streak++;
      cursor -= DAY;
    } else {
      break;
    }
  }

  statStreak.textContent = streak;
  statMonth.textContent = monthCount;
  statTotal.textContent = total;

  if (STREAK_MILESTONES.includes(streak)) {
    statStreak.classList.add("milestone-highlight");
    checkHint.textContent = `🎉 连续双人打卡已达成 ${streak} 天！`;
  } else {
    statStreak.classList.remove("milestone-highlight");
  }
}

function renderDayDetail(byDate) {
  const m = byDate[selectedDate] || {};
  const mine = m["我"];
  const hers = m["她"];

  const part = (role, rec) => {
    const label = roleLabel(role);
    if (!rec) return `${label}：未打卡`;
    return `${label}：已打卡${rec.note ? ` · “${esc(rec.note)}”` : ""}`;
  };

  dayDetail.innerHTML = `
    <div class="d-title">${selectedDate} 打卡记录</div>
    <div class="d-row">${part("我", mine)}</div>
    <div class="d-row">${part("她", hers)}</div>
  `;
}

function renderCalendar(byDate) {
  calTitle.textContent = `${calYear}年${calMonth}月`;
  const firstDay = new Date(calYear, calMonth - 1, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth, 0).getDate();
  const todayStr = localDateStr();

  let html = "";
  for (let i = 0; i < firstDay; i++) {
    html += '<div class="cal-cell empty"></div>';
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${calYear}-${pad2(calMonth)}-${pad2(d)}`;
    const m = byDate[dateStr] || {};
    const hasMe = !!m["我"];
    const hasHer = !!m["她"];
    const both = hasMe && hasHer;
    const half = (hasMe || hasHer) && !both;

    const cls = ["cal-cell"];
    if (dateStr === todayStr) cls.push("today");
    if (dateStr === selectedDate) cls.push("selected");
    if (both) cls.push("both");
    else if (half) cls.push("half");

    html += `<div class="${cls.join(" ")}" data-date="${dateStr}">
      <span>${d}</span>
      ${hasMe || hasHer ? '<span class="dot"></span>' : ""}
    </div>`;
  }

  calGrid.innerHTML = html;

  calGrid.querySelectorAll(".cal-cell[data-date]").forEach((el) => {
    el.onclick = () => {
      selectedDate = el.dataset.date;
      renderCalendar(byDate);
      renderDayDetail(byDate);
    };
  });
}

function renderAllCheckinUI() {
  const byDate = buildByDate(allCheckins);
  const todayStr = localDateStr();
  const todayMap = byDate[todayStr] || {};

  renderToday(todayMap);
  computeStats(byDate);
  renderCalendar(byDate);
  renderDayDetail(byDate);
  renderTodayStatus();
}

async function loadCheckins() {
  if (!LOGGED_IN) return;
  checkErr.style.display = "none";
  try {
    const data = await sb("checkins", {
      query: "?select=*&order=date.asc",
    });
    allCheckins = data || [];
    renderAllCheckinUI();
  } catch (e) {
    checkErr.style.display = "block";
    checkErr.textContent = "加载打卡失败：" + e.message;
    renderTodayStatus();
  }
}

checkBtn.onclick = async () => {
  if (!LOGGED_IN) return;
  checkErr.style.display = "none";
  const date = localDateStr();
  const note = checkNote.value.trim();
  checkBtn.disabled = true;
  try {
    await sb("checkins", {
      method: "POST",
      query: "?on_conflict=date,author",
      body: { date, author: ME, note },
      prefer: "resolution=merge-duplicates,return=minimal",
    });
    checkNote.value = "";
    await loadCheckins();
  } catch (e) {
    checkErr.style.display = "block";
    checkErr.textContent = "打卡失败：" + e.message;
    checkBtn.disabled = false;
  }
};

calPrev.onclick = () => {
  calMonth--;
  if (calMonth < 1) {
    calMonth = 12;
    calYear--;
  }
  const byDate = buildByDate(allCheckins);
  renderCalendar(byDate);
  renderDayDetail(byDate);
};
calNext.onclick = () => {
  calMonth++;
  if (calMonth > 12) {
    calMonth = 1;
    calYear++;
  }
  const byDate = buildByDate(allCheckins);
  renderCalendar(byDate);
  renderDayDetail(byDate);
};

/* =====================================================
   一键备份 / 导出
   ===================================================== */
const backupMsg = document.getElementById("backupMsg");
const backupErr = document.getElementById("backupErr");
const backupPreview = document.getElementById("backupPreview");

function setBackupMessage(text) {
  backupMsg.style.display = "block";
  backupMsg.textContent = text;
}
function clearBackupError() {
  backupErr.style.display = "none";
  backupErr.textContent = "";
}
function setBackupError(text) {
  backupErr.style.display = "block";
  backupErr.textContent = text;
}

async function fetchFullBackupData() {
  const [messages, wishes, checkins] = await Promise.all([
    sb("messages", { query: "?select=*&order=created_at.asc" }),
    sb("wishes", { query: "?select=*&order=created_at.asc" }),
    sb("checkins", { query: "?select=*&order=date.asc,author.asc" }),
  ]);
  return {
    messages: messages || [],
    wishes: wishes || [],
    checkins: checkins || [],
  };
}

function buildJsonBackup(data) {
  return JSON.stringify(
    {
      app: "our-days",
      version: 1,
      exportedAt: new Date().toISOString(),
      exportedBy: roleLabel(ME),
      config: CONFIG,
      summary: {
        togetherDays: rawDays >= 0 ? togetherDays : null,
        meetDays: meetDays !== null && meetDays > 0 ? meetDays : null,
      },
      messages: data.messages,
      wishes: data.wishes,
      checkins: data.checkins,
    },
    null,
    2,
  );
}

function buildReadableBackup(data) {
  const lines = [];
  lines.push("====================================");
  lines.push("我们在一起 · 数据备份记录");
  lines.push(`导出时间：${fmtDateTimeCN(new Date().toISOString())}`);
  lines.push(`当前身份：${roleLabel(ME)}`);
  lines.push(
    `在一起：${rawDays >= 0 ? `第 ${togetherDays} 天（始于 ${CONFIG.startDate}）` : `还有 ${-rawDays} 天`}`,
  );
  if (meetDays !== null) {
    lines.push(
      `认识：${meetDays > 0 ? `第 ${meetDays} 天（认识于 ${CONFIG.meetDate}）` : CONFIG.meetDate}`,
    );
  }
  lines.push("====================================");

  lines.push("");
  lines.push("【重要日子】");
  rows.forEach((ev) => {
    lines.push(
      `- ${ev.name}：${ev.sub}（${ev.left === 0 ? "就是今天" : "还有 " + ev.left + " 天"}）`,
    );
  });

  lines.push("");
  lines.push(`【留言板】（共 ${data.messages.length} 条）`);
  if (data.messages.length) {
    data.messages.forEach((m) => {
      lines.push(
        `[${fmtDateTimeCN(m.created_at)}] ${roleLabel(m.author)}：${m.content}`,
      );
    });
  } else {
    lines.push("（暂无留言）");
  }

  lines.push("");
  lines.push(
    `【心愿清单】（已完成 ${data.wishes.filter((w) => w.done).length} / 共 ${data.wishes.length}）`,
  );
  if (data.wishes.length) {
    data.wishes.forEach((w) => {
      const mark = w.done ? "✓" : "○";
      const doneText =
        w.done && w.done_at ? `（完成于 ${fmtDateTimeCN(w.done_at)}）` : "";
      lines.push(
        `${mark} ${w.title} · 由 ${roleLabel(w.author)} 添加${doneText}`,
      );
    });
  } else {
    lines.push("（暂无心愿）");
  }

  lines.push("");
  lines.push("【双人打卡明细】");
  const byDate = buildByDate(data.checkins);
  const allDates = Object.keys(byDate).sort();
  if (allDates.length) {
    allDates.forEach((date) => {
      const m = byDate[date];
      const meRec = m["我"];
      const herRec = m["她"];
      const meText = meRec
        ? `已打卡${meRec.note ? `（${meRec.note}）` : ""}`
        : "未打卡";
      const herText = herRec
        ? `已打卡${herRec.note ? `（${herRec.note}）` : ""}`
        : "未打卡";
      lines.push(
        `${date}：${roleLabel("我")} ${meText}；${roleLabel("她")} ${herText}`,
      );
    });
  } else {
    lines.push("（暂无打卡记录）");
  }

  return lines.join("\n");
}

async function withBackupButtons(fn) {
  const jsonBtn = document.getElementById("exportJsonBtn");
  const txtBtn = document.getElementById("exportTxtBtn");
  const copyBtn = document.getElementById("copyBackupBtn");
  jsonBtn.disabled = true;
  txtBtn.disabled = true;
  copyBtn.disabled = true;
  clearBackupError();
  try {
    await fn();
  } finally {
    jsonBtn.disabled = false;
    txtBtn.disabled = false;
    copyBtn.disabled = false;
  }
}

document.getElementById("exportJsonBtn").onclick = () =>
  withBackupButtons(async () => {
    try {
      const data = await fetchFullBackupData();
      const json = buildJsonBackup(data);
      const stamp = localDateStr();
      downloadFile(`我们在一起-备份-${stamp}.json`, json, "application/json");
      backupPreview.style.display = "block";
      backupPreview.value = json;
      setBackupMessage(
        "JSON 备份已生成。如果浏览器没弹出下载，可复制下方文本框内容保存。",
      );
    } catch (e) {
      setBackupError("导出 JSON 失败：" + e.message);
    }
  });

document.getElementById("exportTxtBtn").onclick = () =>
  withBackupButtons(async () => {
    try {
      const data = await fetchFullBackupData();
      const txt = buildReadableBackup(data);
      const stamp = localDateStr();
      downloadFile(`我们在一起-记录-${stamp}.txt`, txt, "text/plain");
      backupPreview.style.display = "block";
      backupPreview.value = txt;
      setBackupMessage(
        "TXT 记录已生成。如果浏览器没弹出下载，可复制下方文本框内容保存。",
      );
    } catch (e) {
      setBackupError("导出 TXT 失败：" + e.message);
    }
  });

document.getElementById("copyBackupBtn").onclick = () =>
  withBackupButtons(async () => {
    try {
      const data = await fetchFullBackupData();
      const txt = buildReadableBackup(data);
      backupPreview.style.display = "block";
      backupPreview.value = txt;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
        setBackupMessage("可读记录已复制到剪贴板。");
      } else {
        backupPreview.focus();
        backupPreview.select();
        document.execCommand("copy");
        setBackupMessage("可读记录已复制（兼容模式）。");
      }
    } catch (e) {
      setBackupError("复制失败：" + e.message);
    }
  });

/* ---------- 标签切换 ---------- */
document.querySelectorAll(".tab").forEach((btn) => {
  btn.onclick = () => {
    document
      .querySelectorAll(".tab")
      .forEach((b) => b.classList.remove("active"));
    document
      .querySelectorAll(".panel")
      .forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("panel-" + btn.dataset.tab).classList.add("active");
    if (btn.dataset.tab === "board") loadMessages();
    if (btn.dataset.tab === "wish") loadWishes();
    if (btn.dataset.tab === "checkin") loadCheckins();
  };
});

/* ---------- 自动刷新当前标签 ---------- */
function refreshActiveTab() {
  if (!LOGGED_IN || document.hidden) return;
  const active = document.querySelector(".tab.active");
  if (!active) return;
  const tab = active.dataset.tab;
  if (tab === "board") loadMessages();
  if (tab === "wish") loadWishes();
  if (tab === "checkin") loadCheckins();
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshActiveTab();
});
setInterval(refreshActiveTab, 15000);

/* =====================================================
   堆叠轮播：严格左中右三张 + 点击切换 + 拖动切换
   ===================================================== */
function initStackCarousel(container){
  if(!container) return;

  const getItems = () => Array.from(container.children).filter(el =>
    el.classList && (el.classList.contains('item') || el.classList.contains('ms-row'))
  );

  let items = getItems();
  container.classList.toggle('is-empty', !items.length);
  if(!items.length) return;

  if(container._stackInited){
    if(container._stackRelayout) container._stackRelayout();
    return;
  }
  container._stackInited = true;

  let current = 0;
  let dragX = 0;
  let isDragging = false;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastTime = 0;
  let velocity = 0;
  let moved = false;
  let downItem = null;
  let animTimer = null;

  function setAnimating(on){
    if(on){
      container.classList.add('is-animating');
      clearTimeout(animTimer);
      animTimer = setTimeout(() => {
        container.classList.remove('is-animating');
      }, 360);
    }else{
      clearTimeout(animTimer);
      container.classList.remove('is-animating');
    }
  }

  function renderStack(){
    const cw = container.clientWidth || 360;
    const step = Math.max(130, cw * 0.56);
    const dragFraction = dragX / step;

    items.forEach((el, i) => {
      // 只允许显示当前、左边一张、右边一张
      const indexDiff = i - current;
      if(Math.abs(indexDiff) > 1){
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        el.style.zIndex = '0';
        el.style.transform = 'translate(-50%, -50%) scale(.82)';
        el.classList.remove('is-active');
        return;
      }

      const rel = indexDiff + dragFraction;
      const abs = Math.abs(rel);

      // 拖动时远离中间的那张平滑淡出，避免半露在边缘
      const edgeFade = abs <= 0.85 ? 1 : Math.max(0, 1 - (abs - 0.85) * 1.6);

      const x = rel * (cw * 0.195);
      const y = Math.min(abs, 1.2) * 5;
      const scale = 1 - Math.min(abs, 1.2) * 0.12;
      const rotate = rel * 3.2;
      const opacity = (1 - Math.min(abs, 1.2) * 0.12) * edgeFade;

      const z = 30 - Math.round(Math.min(abs, 1.2) * 10);

      el.style.transform =
        `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) ` +
        `scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`;
      el.style.opacity = opacity.toFixed(2);
      el.style.zIndex = String(z);
      el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';

      el.classList.toggle('is-active', Math.abs(indexDiff) === 0 && abs < 0.35);
    });
  }

  function goTo(index, animate = true){
    const next = Math.max(0, Math.min(items.length - 1, index));
    if(next === current && dragX === 0) return;
    current = next;
    dragX = 0;
    if(animate) setAnimating(true);
    renderStack();
  }

  function cancelDrag(){
    isDragging = false;
    pointerId = null;
    dragX = 0;
    container.classList.remove('is-dragging');
    setAnimating(true);
    renderStack();
  }

  function onPointerDown(e){
    if(items.length <= 1) return;
    if(e.button !== undefined && e.button !== 0) return;

    setAnimating(false);
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    lastX = e.clientX;
    lastTime = performance.now();
    velocity = 0;
    dragX = 0;
    moved = false;

    downItem = e.target && e.target.closest
      ? e.target.closest('.item, .ms-row')
      : null;

    isDragging = true;
    container.classList.add('is-dragging');
    try{ container.setPointerCapture(pointerId); }catch(err){}
  }

  function onPointerMove(e){
    if(!isDragging || e.pointerId !== pointerId) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if(!moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10){
      cancelDrag();
      return;
    }

    if(!moved && (Math.abs(dx) > 8 || Math.abs(dy) > 8)){
      moved = true;
    }

    const now = performance.now();
    const dt = Math.max(1, now - lastTime);
    velocity = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastTime = now;

    let nextDrag = dx;
    if(current === 0 && nextDrag > 0) nextDrag *= 0.32;
    if(current === items.length - 1 && nextDrag < 0) nextDrag *= 0.32;

    dragX = nextDrag;
    renderStack();
  }

  function onPointerUp(e){
    if(!isDragging || (pointerId !== null && e.pointerId !== pointerId)) return;

    isDragging = false;
    pointerId = null;
    container.classList.remove('is-dragging');

    if(!moved){
      const targetItem = downItem;
      downItem = null;

      if(targetItem && targetItem.parentElement === container){
        const idx = items.indexOf(targetItem);
        if(idx >= 0 && idx !== current){
          goTo(idx, true);
          return;
        }
      }
      dragX = 0;
      setAnimating(true);
      renderStack();
      return;
    }

    downItem = null;

    const step = Math.max(130, (container.clientWidth || 360) * 0.56);
    const dragFraction = dragX / step;
    const flickLeft = velocity < -0.35;
    const flickRight = velocity > 0.35;

    if(dragFraction < -0.22 || flickLeft){
      goTo(current + 1, true);
    }else if(dragFraction > 0.22 || flickRight){
      goTo(current - 1, true);
    }else{
      dragX = 0;
      setAnimating(true);
      renderStack();
    }
  }

  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('pointermove', onPointerMove);
  container.addEventListener('pointerup', onPointerUp);
  container.addEventListener('pointercancel', onPointerUp);
  container.addEventListener('pointerleave', (e) => {
    if(isDragging && pointerId === e.pointerId) onPointerUp(e);
  });

  container.addEventListener('click', (e) => {
    if(moved) return;
    const item = e.target && e.target.closest ? e.target.closest('.item, .ms-row') : null;
    if(!item || item.parentElement !== container) return;
    const idx = items.indexOf(item);
    if(idx >= 0 && idx !== current){
      goTo(idx, true);
    }
  });

  function relayout(){
    items = getItems();
    container.classList.toggle('is-empty', !items.length);
    if(!items.length) return;
    if(current >= items.length) current = items.length - 1;
    renderStack();
  }

  container._stackRelayout = relayout;

  if('ResizeObserver' in window){
    const ro = new ResizeObserver(() => relayout());
    ro.observe(container);
  }
  window.addEventListener('resize', relayout);

  relayout();
  requestAnimationFrame(relayout);
  setTimeout(relayout, 80);
}

function initAllStackCarousels(){
  const listEl = document.getElementById('list');
  const msEl = document.getElementById('milestoneList');
  if(listEl) initStackCarousel(listEl);
  if(msEl) initStackCarousel(msEl);
}

function initAllStackCarousels(){
  const listEl = document.getElementById('list');
  const msEl = document.getElementById('milestoneList');
  if(listEl) initStackCarousel(listEl);
  if(msEl) initStackCarousel(msEl);
}

function initAllStackCarousels(){
  const listEl = document.getElementById('list');
  const msEl = document.getElementById('milestoneList');
  if(listEl) initStackCarousel(listEl);
  if(msEl) initStackCarousel(msEl);
}

function initAllStackCarousels() {
  const listEl = document.getElementById("list");
  const msEl = document.getElementById("milestoneList");
  if (listEl) initStackCarousel(listEl);
  if (msEl) initStackCarousel(msEl);
}

function initAllStackCarousels() {
  const listEl = document.getElementById("list");
  const msEl = document.getElementById("milestoneList");
  if (listEl) initStackCarousel(listEl);
  if (msEl) initStackCarousel(msEl);
}

/* =====================================================
   启动初始化（放在所有定义之后）
   ===================================================== */
if (LOGGED_IN) {
  enterApp();
} else {
  showGate();
}

/* ---------- 右上角背景音乐 ---------- */
const musicTrigger = document.getElementById("musicTrigger");
const musicPanel = document.getElementById("musicPanel");
const musicClose = document.getElementById("musicClose");
const bgMusic = document.getElementById("bgMusic");
const playBtn = document.getElementById("musicPlayBtn");
const pauseBtn = document.getElementById("musicPauseBtn");
const volumeSlider = document.getElementById("musicVolume");

if (musicTrigger && musicPanel && bgMusic) {
  const savedVol = localStorage.getItem("couple_music_vol");
  if (savedVol !== null) {
    volumeSlider.value = savedVol;
  }
  bgMusic.volume = Number(volumeSlider.value);

  function setMusicPanel(open) {
    musicPanel.classList.toggle("open", open);
  }

  musicTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    setMusicPanel(!musicPanel.classList.contains("open"));
  });

  if (musicClose) {
    musicClose.addEventListener("click", (e) => {
      e.stopPropagation();
      setMusicPanel(false);
    });
  }

  musicPanel.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  document.addEventListener("click", () => {
    setMusicPanel(false);
  });

  volumeSlider.addEventListener("input", (e) => {
    bgMusic.volume = Number(e.target.value);
    localStorage.setItem("couple_music_vol", e.target.value);
  });

  bgMusic.addEventListener("play", () => {
    musicTrigger.classList.add("playing");
    musicTrigger.textContent = "🎵 播放中";
  });

  bgMusic.addEventListener("pause", () => {
    musicTrigger.classList.remove("playing");
    musicTrigger.textContent = "🎵 音乐";
  });

  playBtn.addEventListener("click", () => {
    bgMusic.play().catch((err) => {
      console.warn("播放失败，可能是浏览器限制或音频地址无法访问:", err);
    });
  });

  pauseBtn.addEventListener("click", () => {
    bgMusic.pause();
  });
}

/* =====================================================
   每日恋爱刮刮乐 + 戳一戳
   ===================================================== */
const SCRATCH_REWARDS = [
  { text: "今天要对乖乖说 3 次喜欢你", sub: "截图存证 📸" },
  { text: "奶茶券 ×1", sub: "凭截图找姐姐兑现 🧋" },
  { text: "无条件抱抱一次", sub: "随时可用 🫂" },
  { text: "姐姐答应你一个小要求", sub: "不过分都行 ✨" },
  { text: "亲亲额头一次", sub: "今天有效 😘" },
  { text: "今天乖乖最大", sub: "姐姐听话一天 👑" },
  { text: "晚安故事 ×1", sub: "今晚讲给你听 🌙" },
  { text: "一起看一部电影", sub: "乖乖来挑 🎬" },
  { text: "给乖乖买个小零食", sub: "不许拒绝 🍬" },
  { text: "姐姐说十句夸夸", sub: "不重样 💬" },
  { text: "牵手散步 30 分钟", sub: "放下手机那种 🚶‍♀️" },
  { text: "乖乖点歌一首", sub: "姐姐来唱或一起听 🎵" },
  { text: "不生气券 ×1", sub: "姐姐不会凶你 🥺" },
  { text: "一起拍一张合照", sub: "今天要拍 🤳" },
  { text: "姐姐做一件家务", sub: "乖乖躺着 🛋️" },
  { text: "今天多亲你一下", sub: "补昨天的 💕" },
  { text: "陪乖乖聊到困", sub: "不许先睡 😴" },
  { text: "给乖乖挑一个小礼物", sub: "姐姐记着 🎁" },
  { text: "姐姐夸夸乖乖 5 分钟", sub: "认真的那种 🌸" },
  { text: "一次“随便你”特权", sub: "姐姐都答应 🎀" },
];

const POKE_MESSAGES = [
  "乖乖戳了戳姐姐 👉👈",
  "姐姐收到啦，反手一个抱抱 🫂",
  "别戳啦，再戳就要抱你了！",
  "心动 +1 💓",
  "姐姐在呢，怎么啦～",
  "戳一戳成功，姐姐笑了一下 😊",
  "再戳一下，姐姐就亲你哦 😘",
  "乖乖今天也很可爱 🌷",
  "姐姐摸摸头 🤍",
  "收到乖乖的信号啦 📡",
  "戳一下少一分想姐姐，多一分喜欢",
  "姐姐正在赶来抱你的路上 🏃‍♀️",
];

let funCardInited = false;

function hashDateStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getTodayScratchReward() {
  const dateStr = localDateStr();
  const idx = hashDateStr(dateStr) % SCRATCH_REWARDS.length;
  return SCRATCH_REWARDS[idx];
}

function setupScratchCanvas() {
  const wrap = document.getElementById("scratchWrap");
  const canvas = document.getElementById("scratchCanvas");
  if (!wrap || !canvas) return;

  const todayStr = localDateStr();
  const savedDate = localStorage.getItem("couple_scratch_date");
  const reward = getTodayScratchReward();

  document.getElementById("scratchRewardText").textContent = reward.text;
  document.getElementById("scratchRewardSub").textContent = reward.sub;

  if (savedDate === todayStr) {
    canvas.classList.add("revealed");
    return;
  }

  canvas.classList.remove("revealed");

  const rect = wrap.getBoundingClientRect();
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(1, Math.floor(rect.height));
  const dpr = window.devicePixelRatio || 1;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = "source-over";

  // 刮刮层渐变
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#ff9bbd");
  grad.addColorStop(0.5, "#c89bff");
  grad.addColorStop(1, "#ffb3c9");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // 小星光纹理
  ctx.fillStyle = "rgba(255,255,255,.22)";
  for (let i = 0; i < 26; i++) {
    const x = (i * 73) % width;
    const y = (i * 41) % height;
    ctx.beginPath();
    ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  // 提示文字
  ctx.fillStyle = "rgba(255,255,255,.95)";
  ctx.font =
    '700 15px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("👆 按住刮开今日小惊喜", width / 2, height / 2);

  let drawing = false;
  let lastX = 0,
    lastY = 0;
  let moveCount = 0;
  let revealed = false;

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (width / r.width),
      y: (e.clientY - r.top) * (height / r.height),
    };
  }

  function scratchLine(x1, y1, x2, y2) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 28;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x2, y2, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  function checkCleared() {
    if (revealed) return;
    const step = 10;
    let total = 0;
    let clear = 0;
    try {
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const w = canvas.width;
      const h = canvas.height;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const idx = (y * w + x) * 4 + 3;
          total++;
          if (img[idx] < 80) clear++;
        }
      }
    } catch (e) {
      return;
    }
    if (total > 0 && clear / total > 0.42) {
      revealed = true;
      finishScratch();
    }
  }

  function finishScratch() {
    localStorage.setItem("couple_scratch_date", localDateStr());
    canvas.classList.add("revealed");
    const rewardBox = document.getElementById("scratchReward");
    if (rewardBox) {
      rewardBox.style.animation = "celebratePulse .9s ease 2";
    }
    updateBlindBoxState();
  }

  canvas.onpointerdown = (e) => {
    if (revealed) return;
    drawing = true;
    canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
    const p = getPos(e);
    lastX = p.x;
    lastY = p.y;
    scratchLine(p.x, p.y, p.x, p.y);
  };

  canvas.onpointermove = (e) => {
    if (!drawing || revealed) return;
    const p = getPos(e);
    scratchLine(lastX, lastY, p.x, p.y);
    lastX = p.x;
    lastY = p.y;
    moveCount++;
    if (moveCount % 6 === 0) checkCleared();
  };

  function endDraw(e) {
    if (!drawing) return;
    drawing = false;
    checkCleared();
  }
  canvas.onpointerup = endDraw;
  canvas.onpointercancel = endDraw;
  canvas.onpointerleave = endDraw;
}

function getPokeCountToday() {
  const todayStr = localDateStr();
  const savedDate = localStorage.getItem("couple_poke_date");
  const savedCount = Number(localStorage.getItem("couple_poke_count") || "0");
  if (savedDate !== todayStr) return 0;
  return savedCount;
}

function setPokeCountToday(count) {
  localStorage.setItem("couple_poke_date", localDateStr());
  localStorage.setItem("couple_poke_count", String(count));
}

function renderPokeInfo() {
  const info = document.getElementById("pokeInfo");
  if (!info) return;
  const count = getPokeCountToday();
  if (count <= 0) {
    info.textContent = `今天还没戳过${roleLabel("我")}哦`;
  } else {
    info.textContent = `今天已经戳了 ${count} 下 💕`;
  }
}

function spawnPokeParticles() {
  const container = document.getElementById("pokeParticles");
  if (!container) return;
  const emojis = ["💗", "💖", "✨", "🌸", "💕", "🫧", "🎀"];
  const n = 6;
  for (let i = 0; i < n; i++) {
    const span = document.createElement("span");
    span.className = "poke-particle";
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const dx = (Math.random() * 120 - 60).toFixed(0) + "px";
    const rot = (Math.random() * 60 - 30).toFixed(0) + "deg";
    span.style.setProperty("--dx", dx);
    span.style.setProperty("--rot", rot);
    span.style.left = `calc(50% + ${(Math.random() * 40 - 20).toFixed(0)}px)`;
    span.style.animationDelay = i * 35 + "ms";
    container.appendChild(span);
    setTimeout(() => span.remove(), 1100);
  }
}

function bindPokeButton() {
  const btn = document.getElementById("pokeBtn");
  const bubble = document.getElementById("pokeBubble");
  if (!btn || !bubble) return;

  btn.onclick = () => {
    const count = getPokeCountToday() + 1;
    setPokeCountToday(count);
    renderPokeInfo();

    const msg = POKE_MESSAGES[Math.floor(Math.random() * POKE_MESSAGES.length)];
    bubble.textContent = msg;
    bubble.classList.add("show");
    clearTimeout(bindPokeButton._bubbleTimer);
    bindPokeButton._bubbleTimer = setTimeout(() => {
      bubble.classList.remove("show");
    }, 2000);

    spawnPokeParticles();

    if (navigator.vibrate) {
      try {
        navigator.vibrate(30);
      } catch (e) {}
    }
  };
}

function updateBlindBoxState() {
  const sub = document.getElementById("blindBoxSub");
  const btn = document.getElementById("openScratchBtn");
  if (!sub || !btn) return;

  const savedDate = localStorage.getItem("couple_scratch_date");
  if (savedDate === localDateStr()) {
    const reward = getTodayScratchReward();
    sub.textContent = `今日奖励：${reward.text}`;
    btn.textContent = "查看奖励";
  } else {
    sub.textContent = "点击刮开今日小惊喜";
    btn.textContent = "去刮开";
  }
}

function openScratchModal() {
  const modal = document.getElementById("scratchModal");
  if (!modal) return;
  modal.style.display = "flex";
  setTimeout(() => {
    setupScratchCanvas();
    updateBlindBoxState();
  }, 30);
}

function closeScratchModal() {
  const modal = document.getElementById("scratchModal");
  if (modal) modal.style.display = "none";
}

function initFunCard() {
  if (funCardInited) return;
  funCardInited = true;

  renderPokeInfo();
  bindPokeButton();
  updateBlindBoxState();

  const openBtn = document.getElementById("openScratchBtn");
  const closeBtn = document.getElementById("closeScratchBtn");
  const modal = document.getElementById("scratchModal");

  if (openBtn) openBtn.onclick = openScratchModal;
  if (closeBtn) closeBtn.onclick = closeScratchModal;

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeScratchModal();
    });
  }
}

/* ---------- 注册 Service Worker（离线缓存） ---------- */
if ('serviceWorker' in navigator) {
  if (navigator.serviceWorker.controller) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', {
      updateViaCache: 'none'
    }).then(reg => {
      reg.update().catch(() => {});
    }).catch(err => {
      console.warn('Service Worker 注册失败:', err);
    });
  });
}
