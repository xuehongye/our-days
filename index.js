/* =====================================================
   index.js
   业务逻辑：依赖 config.js + utils.js
   ===================================================== */

/* -----------------------------------------------------
   1. 今日情话
   ----------------------------------------------------- */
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

/* -----------------------------------------------------
   2. 主卡片 / 里程碑 / 重要日子
   ----------------------------------------------------- */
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
  const todayDay = now.getDate();
  const startDay = sd;

  let targetY = now.getFullYear();
  let targetM = now.getMonth() + 1;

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

/* 里程碑进度：成就条 */
(function renderMilestones() {
  const listEl = document.getElementById("milestoneList");
  const rowsHtml = [];

  const buildRow = ({ icon, title, right, sub, progress, hit }) => `
    <div class="ms-row ms-achieve ${hit ? "is-hit" : ""}">
      <div class="ach-top">
        <div class="ach-title">${icon} ${title}</div>
        <div class="ach-right ${hit ? "hit" : ""}">${right}</div>
      </div>
      <div class="ach-sub">${sub}</div>
      <div class="ach-bar">
        <div class="ach-fill" style="width:${progress}%"></div>
      </div>
    </div>
  `;

  if (rawDays >= 0) {
    const ms = nextMilestoneInfo(togetherDays, TOGETHER_MILESTONES);
    if (ms) {
      rowsHtml.push(
        buildRow({
          icon: "💞",
          title: `在一起第 ${ms.next} 天`,
          right: ms.hitToday ? "今天达成 🎉" : `还差 ${ms.remain} 天`,
          sub: `当前第 ${ms.currentDays} 天 · 目标 ${ms.next} 天`,
          progress: ms.progress,
          hit: ms.hitToday,
        }),
      );
    }

    if (meetDays && meetDays > 0) {
      const mms = nextMilestoneInfo(meetDays, MEET_MILESTONES);
      if (mms) {
        rowsHtml.push(
          buildRow({
            icon: "👋",
            title: `认识第 ${mms.next} 天`,
            right: mms.hitToday ? "今天达成 🎉" : `还差 ${mms.remain} 天`,
            sub: `当前第 ${mms.currentDays} 天 · 目标 ${mms.next} 天`,
            progress: mms.progress,
            hit: mms.hitToday,
          }),
        );
      }
    }

    const monthly = nextMonthlyAnniversary();
    if (monthly) {
      rowsHtml.push(
        buildRow({
          icon: "📅",
          title: "每月纪念日",
          right: monthly.hitToday ? "就是今天 💕" : `还有 ${monthly.remain} 天`,
          sub: monthly.hitToday
            ? `今天是在一起第 ${monthly.months} 个月`
            : `下一次整月纪念日 · ${monthly.dateLabel}`,
          progress: monthly.progress,
          hit: monthly.hitToday,
        }),
      );
    }
  } else {
    rowsHtml.push('<div class="empty">在一起后开始记录里程碑 ✨</div>');
  }

  listEl.innerHTML = rowsHtml.join("") || '<div class="empty">暂无里程碑</div>';
})();

/* 主舞台：点击大数字冒爱心 */
(function bindHeroDaysPop() {
  const daysEl = document.getElementById("days");
  const heroCard = document.getElementById("heroCard");
  if (!daysEl || !heroCard) return;

  daysEl.addEventListener("click", () => {
    const emojis = ["💗", "💖", "✨", "💕", "🌸"];
    for (let i = 0; i < 5; i++) {
      const span = document.createElement("span");
      span.className = "hero-pop";
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      span.style.setProperty(
        "--dx",
        (Math.random() * 70 - 35).toFixed(0) + "px",
      );
      span.style.left = `calc(50% + ${(Math.random() * 44 - 22).toFixed(0)}px)`;
      span.style.animationDelay = i * 40 + "ms";
      heroCard.appendChild(span);
      setTimeout(() => span.remove(), 950);
    }
    if (navigator.vibrate) {
      try {
        navigator.vibrate(20);
      } catch (e) {}
    }
  });
})();

/* 主舞台：下一个在一起里程碑细进度 */
(function renderHeroNextMilestone() {
  const box = document.getElementById("heroNext");
  const label = document.getElementById("heroNextLabel");
  const right = document.getElementById("heroNextRight");
  const fill = document.getElementById("heroNextFill");
  if (!box || !label || !right || !fill) return;
  if (rawDays < 0) return;

  const ms = nextMilestoneInfo(togetherDays, TOGETHER_MILESTONES);
  if (!ms) return;

  box.style.display = "block";
  if (ms.hitToday) {
    label.textContent = `💞 今天达成「在一起第 ${ms.next} 天」`;
    right.textContent = "就是今天 🎉";
    fill.style.width = "100%";
  } else {
    label.textContent = `💞 下一个里程碑：第 ${ms.next} 天`;
    right.textContent = `还差 ${ms.remain} 天`;
    fill.style.width = `${ms.progress}%`;
  }
})();

/* 重要日子：票根卡 */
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
  if (ev.left === 0) {
    celebrateLines.push(`${ev.emoji || "🎉"} 今天是「${ev.name}」！`);
  }
});

document.getElementById("list").innerHTML = rows
  .map((ev) => {
    const leftLabel = ev.left === 0 ? "就是今天 🎉" : `还有 ${ev.left} 天`;
    const topTag = ev.anniversary ? "纪念日" : "生日";

    return `
    <div class="item day-ticket ${ev.left === 0 ? "is-today" : ""}">
      <div class="ticket-band">
        <span>${topTag}</span>
        <span>${ev.emoji || "✨"}</span>
      </div>
      <div class="ticket-body">
        <div class="ticket-left">
          <div class="name">${ev.name}</div>
          <div class="sub">${ev.sub}</div>
        </div>
        <div class="ticket-right">
          <div class="days ${ev.left === 0 ? "today" : ""}">${leftLabel}</div>
        </div>
      </div>
    </div>
  `;
  })
  .join("");

if (celebrateLines.length) {
  const banner = document.getElementById("celebrateBanner");
  banner.style.display = "block";
  banner.innerHTML = celebrateLines.join("<br>");
}

/* -----------------------------------------------------
   3. Supabase REST
   ----------------------------------------------------- */
async function sb(
  table,
  { method = "GET", query = "", body = null, prefer = "" } = {},
) {
  if (!SUPABASE.url || !SUPABASE.key || SUPABASE.url.includes("你的项目")) {
    throw new Error("请先在 config.js 里填写 SUPABASE.url 和 SUPABASE.key");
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

/* -----------------------------------------------------
   4. 登录与身份
   ----------------------------------------------------- */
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
  resetPokeState();
  if(typeof resetLetterStateOnSwitch === 'function') resetLetterStateOnSwitch();
  showGate();
};

function showGate() {
  document.documentElement.classList.remove("is-logged-in");
  loginGate.classList.remove("hidden");
  appWrap.style.display = "none";
}

function enterApp() {
  document.documentElement.classList.add("is-logged-in");
  loginGate.classList.add("hidden");
  appWrap.style.display = "flex";
  whoBadge.textContent = `当前：${roleLabel(ME)}`;

  // 切换身份先清空上一个身份的戳戳统计
  resetPokeState();
  initFunCard();

  loadMessages();
  loadWishes();
  loadCheckins();
  loadMoods();
  loadPokes({ force: true });
  initTreeFeature();
  renderTreeHome();
  initCouponFeature();

  if (typeof initMatchFeature === "function") initMatchFeature();
  if (typeof renderFortuneEntry === "function") renderFortuneEntry();
  if (typeof resetLetterStateOnSwitch === "function") resetLetterStateOnSwitch();
  if (typeof initLetterFeature === "function") initLetterFeature();

  requestAnimationFrame(() => initAllStackCarousels());
}
/* -----------------------------------------------------
   5. 今日状态
   ----------------------------------------------------- */
const todayStatusBodyEl = document.getElementById("todayStatusBody");
if (todayStatusBodyEl) {
  todayStatusBodyEl.style.cursor = "pointer";
  todayStatusBodyEl.title = "点击刷新";
  todayStatusBodyEl.onclick = async () => {
    await Promise.allSettled([loadMessages(), loadWishes(), loadCheckins()]);
  };
}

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
  if (typeof renderTreeHome === "function") renderTreeHome();
}

/* -----------------------------------------------------
   6. 留言板
   ----------------------------------------------------- */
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

/* -----------------------------------------------------
   7. 心愿清单
   ----------------------------------------------------- */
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

/* -----------------------------------------------------
   8. 双人打卡 + 连续天数 + 历史日历
   ----------------------------------------------------- */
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
  if (!(tMap && tMap["我"] && tMap["她"])) cursor -= DAY;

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

  const part = (role, rec) => {
    const label = roleLabel(role);
    if (!rec) return `${label}：未打卡`;
    return `${label}：已打卡${rec.note ? ` · “${esc(rec.note)}”` : ""}`;
  };

  dayDetail.innerHTML = `
    <div class="d-title">${selectedDate} 打卡记录</div>
    <div class="d-row">${part("我", m["我"])}</div>
    <div class="d-row">${part("她", m["她"])}</div>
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
    const data = await sb("checkins", { query: "?select=*&order=date.asc" });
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

/* -----------------------------------------------------
   8.5 今日心情 / 经期关怀
   ----------------------------------------------------- */
let latestMoods = [];
const moodTodayBox = document.getElementById("moodTodayBox");
const moodCareBox = document.getElementById("moodCareBox");
const moodGrid = document.getElementById("moodGrid");
const moodErr = document.getElementById("moodErr");
const moodDateLabel = document.getElementById("moodDateLabel");

function renderMoodToday() {
  if (!moodTodayBox) return;

  const todayStr = localDateStr();
  if (moodDateLabel) moodDateLabel.textContent = todayStr;

  const meRec = latestMoods.find(
    (m) => m.date === todayStr && m.author === "我",
  );
  const herRec = latestMoods.find(
    (m) => m.date === todayStr && m.author === "她",
  );

  if (!meRec && !herRec) {
    moodTodayBox.innerHTML = `<div class="mood-empty">今天还没有记录心情，点下面选一个吧 💕</div>`;
    if (moodCareBox) {
      moodCareBox.style.display = "none";
    }
    return;
  }

  const buildRow = (role, rec) => {
    const opt = rec ? getMoodOption(rec.mood) : null;
    const label = roleLabel(role);
    if (!rec || !opt) {
      return `
        <div class="mood-current">
          <div class="mood-current-left">
            <span class="mood-current-name">${label}</span>
            <span class="mood-current-none">今天还没选</span>
          </div>
        </div>
      `;
    }
    return `
      <div class="mood-current ${role === "她" ? "is-her" : ""}">
        <div class="mood-current-left">
          <span class="mood-current-name">${label}</span>
          <span class="mood-current-pill">${opt.emoji} ${opt.label}</span>
        </div>
      </div>
    `;
  };

  moodTodayBox.innerHTML = buildRow("我", meRec) + buildRow("她", herRec);

  // 乖乖状态关怀提示优先显示
  const focusRec = herRec || meRec;
  const focusOpt = focusRec ? getMoodOption(focusRec.mood) : null;

  if (moodCareBox && focusOpt && focusOpt.care) {
    if (herRec) {
      moodCareBox.innerHTML = `${focusOpt.emoji} ${focusOpt.care}`;
      moodCareBox.style.display = "block";
    } else if (meRec && ME === "她") {
      moodCareBox.innerHTML = `${focusOpt.emoji} ${focusOpt.care}`;
      moodCareBox.style.display = "block";
    } else {
      moodCareBox.style.display = "none";
    }
  } else if (moodCareBox) {
    moodCareBox.style.display = "none";
  }
}

function renderMoodPicker() {
  if (!moodGrid) return;

  const todayStr = localDateStr();
  const myRec = latestMoods.find((m) => m.date === todayStr && m.author === ME);
  const myMood = myRec ? myRec.mood : "";

  moodGrid.innerHTML = MOOD_OPTIONS.map(
    (opt) => `
    <button class="mood-btn ${opt.key === myMood ? "active" : ""}" data-mood="${opt.key}">
      <span class="m-emoji">${opt.emoji}</span>
      <span>${opt.label}</span>
    </button>
  `,
  ).join("");

  moodGrid.querySelectorAll(".mood-btn").forEach((btn) => {
    btn.onclick = async () => {
      const moodKey = btn.dataset.mood;
      if (!moodKey || !LOGGED_IN) return;

      moodErr.style.display = "none";
      const today = localDateStr();

      try {
        await sb("moods", {
          method: "POST",
          query: "?on_conflict=date,author",
          body: { date: today, author: ME, mood: moodKey },
          prefer: "resolution=merge-duplicates,return=minimal",
        });
        await loadMoods();
      } catch (e) {
        moodErr.style.display = "block";
        moodErr.textContent = "保存心情失败：" + e.message;
      }
    };
  });
}

async function loadMoods() {
  if (!LOGGED_IN) return;
  if (moodErr) moodErr.style.display = "none";

  try {
    const data = await sb("moods", {
      query: "?select=*&order=date.desc&limit=30",
    });
    latestMoods = data || [];
    renderMoodToday();
    renderMoodPicker();
  } catch (e) {
    if (moodErr) {
      moodErr.style.display = "block";
      moodErr.textContent = "加载心情失败：" + e.message;
    }
  }
}

/* -----------------------------------------------------
   9. 备份与导出
   ----------------------------------------------------- */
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
    `在一起：${
      rawDays >= 0
        ? `第 ${togetherDays} 天（始于 ${CONFIG.startDate}）`
        : `还有 ${-rawDays} 天`
    }`,
  );
  if (meetDays !== null) {
    lines.push(
      `认识：${
        meetDays > 0
          ? `第 ${meetDays} 天（认识于 ${CONFIG.meetDate}）`
          : CONFIG.meetDate
      }`,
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

  jsonBtn.disabled = txtBtn.disabled = copyBtn.disabled = true;
  clearBackupError();

  try {
    await fn();
  } finally {
    jsonBtn.disabled = txtBtn.disabled = copyBtn.disabled = false;
  }
}

document.getElementById("exportJsonBtn").onclick = () =>
  withBackupButtons(async () => {
    try {
      const data = await fetchFullBackupData();
      const json = buildJsonBackup(data);
      downloadFile(
        `我们在一起-备份-${localDateStr()}.json`,
        json,
        "application/json",
      );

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
      downloadFile(`我们在一起-记录-${localDateStr()}.txt`, txt, "text/plain");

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

/* -----------------------------------------------------
   10. 标签切换与自动刷新
   ----------------------------------------------------- */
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

function refreshActiveTab() {
  if (!LOGGED_IN || document.hidden) return;
  if (typeof loadCoupons === "function") loadCoupons();
    if(typeof loadLetters === 'function') loadLetters();

  loadPokes();
  loadMoods();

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

/* -----------------------------------------------------
   12. 每日恋爱刮刮乐 + 戳一戳
   ----------------------------------------------------- */
let funCardInited = false;

function getTodayScratchReward() {
  const dateStr = localDateStr();
  return SCRATCH_REWARDS[hashDateStr(dateStr) % SCRATCH_REWARDS.length];
}

function updateBlindBoxState() {
  const sub = document.getElementById("blindBoxSub");
  const btn = document.getElementById("openScratchBtn");
  if (!sub || !btn) return;

  if (localStorage.getItem("couple_scratch_date") === localDateStr()) {
    const reward = getTodayScratchReward();
    sub.textContent = `今日奖励：${reward.text}`;
    btn.textContent = "查看奖励";
  } else {
    sub.textContent = "点击刮开今日小惊喜";
    btn.textContent = "去刮开";
  }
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

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#ff9bbd");
  grad.addColorStop(0.5, "#c89bff");
  grad.addColorStop(1, "#ffb3c9");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(255,255,255,.22)";
  for (let i = 0; i < 26; i++) {
    const x = (i * 73) % width;
    const y = (i * 41) % height;
    ctx.beginPath();
    ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(255,255,255,.95)";
  ctx.font =
    '700 15px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("👆 按住刮开今日小惊喜", width / 2, height / 2);

  let drawing = false;
  let lastX = 0;
  let lastY = 0;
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

  function finishScratch() {
    localStorage.setItem("couple_scratch_date", localDateStr());
    canvas.classList.add("revealed");

    const rewardBox = document.getElementById("scratchReward");
    if (rewardBox) rewardBox.style.animation = "celebratePulse .9s ease 2";

    updateBlindBoxState();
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
          total++;
          if (img[(y * w + x) * 4 + 3] < 80) clear++;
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

    if (++moveCount % 6 === 0) checkCleared();
  };

  function endDraw() {
    if (!drawing) return;
    drawing = false;
    checkCleared();
  }

  canvas.onpointerup = endDraw;
  canvas.onpointercancel = endDraw;
  canvas.onpointerleave = endDraw;
}

/* -----------------------------------------------------
   12.1 戳一戳（双人同步 + 今日次数统计 + 防竞态/防迟缓）
   ----------------------------------------------------- */
let latestPokes = [];
let pokeTodayCounts = { sent: 0, received: 0 };
let pokeCountDate = localDateStr();
let pokeReqSeq = 0;
let pendingPokePosts = 0;
let pokeSyncTimer = null;
let lastPokeSyncAt = 0;

function getPokeTarget() {
  return ME === "我" ? "她" : "我";
}

function getMyPokeMessages() {
  return ME === "我" ? POKE_MESSAGES_FROM_ME : POKE_MESSAGES_FROM_HER;
}

function persistPokeCounts() {
  const today = localDateStr();
  localStorage.setItem("couple_poke_date_" + ME, today);
  localStorage.setItem(
    "couple_poke_count_" + ME,
    String(pokeTodayCounts.sent || 0),
  );
  localStorage.setItem("couple_poke_recv_date_" + ME, today);
  localStorage.setItem(
    "couple_poke_recv_count_" + ME,
    String(pokeTodayCounts.received || 0),
  );
}

function restorePokeCountsFromCache() {
  const today = localDateStr();
  pokeCountDate = today;

  const sentDate = localStorage.getItem("couple_poke_date_" + ME);
  const recvDate = localStorage.getItem("couple_poke_recv_date_" + ME);

  pokeTodayCounts = {
    sent:
      sentDate === today
        ? Number(localStorage.getItem("couple_poke_count_" + ME) || 0)
        : 0,
    received:
      recvDate === today
        ? Number(localStorage.getItem("couple_poke_recv_count_" + ME) || 0)
        : 0,
  };
}

function getPokeCountToday() {
  return pokeTodayCounts.sent || 0;
}

function setPokeCountToday(count) {
  pokeTodayCounts.sent = Number(count) || 0;
  persistPokeCounts();
}

function getLocalTodayRangeIso() {
  const now = new Date();
  const start = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,
    0,
    0,
    0,
  );
  const end = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0,
    0,
  );
  return { startIso: start.toISOString(), endIso: end.toISOString() };
}

function resetPokeState() {
  latestPokes = [];
  pokeReqSeq++;
  pendingPokePosts = 0;
  lastPokeSyncAt = 0;

  clearTimeout(pokeSyncTimer);
  pokeSyncTimer = null;

  const bubble = document.getElementById("pokeBubble");
  if (bubble) bubble.classList.remove("show");

  restorePokeCountsFromCache();
  renderPokeInfo();
}

function computeTodayPokeCounts(list) {
  const today = localDateStr();
  if (pokeCountDate !== today) {
    pokeCountDate = today;
    pokeTodayCounts = { sent: 0, received: 0 };
  }

  const target = getPokeTarget();
  let sent = 0;
  let received = 0;

  (list || []).forEach((p) => {
    if (!p) return;
    if (p.from_author === ME && p.to_author === target) sent++;
    if (p.from_author === target && p.to_author === ME) received++;
  });

  // 用 max 防止慢响应把本地乐观次数顶下去
  pokeTodayCounts = {
    sent: Math.max(pokeTodayCounts.sent || 0, sent),
    received: Math.max(pokeTodayCounts.received || 0, received),
  };

  persistPokeCounts();
}

function renderPokeInfo() {
  const info = document.getElementById("pokeInfo");
  const btn = document.getElementById("pokeBtn");
  if (!info || !btn) return;

  const target = roleLabel(getPokeTarget());
  const { sent, received } = pokeTodayCounts;

  btn.textContent = `戳${target}`;

  if (sent === 0 && received === 0) {
    info.textContent = `今天还没戳过${target}哦`;
    return;
  }

  const parts = [];
  if (received > 0) parts.push(`${target}今天戳了你 ${received} 下`);
  if (sent > 0) parts.push(`你戳了${target} ${sent} 下`);

  info.textContent = parts.join(" · ");
}

function spawnPokeParticles() {
  const container = document.getElementById("pokeParticles");
  if (!container) return;

  const emojis = ["💗", "💖", "✨", "🌸", "💕", "🫧", "🎀"];

  for (let i = 0; i < 6; i++) {
    const span = document.createElement("span");
    span.className = "poke-particle";
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.setProperty(
      "--dx",
      (Math.random() * 120 - 60).toFixed(0) + "px",
    );
    span.style.setProperty(
      "--rot",
      (Math.random() * 60 - 30).toFixed(0) + "deg",
    );
    span.style.left = `calc(50% + ${(Math.random() * 40 - 20).toFixed(0)}px)`;
    span.style.animationDelay = i * 35 + "ms";
    container.appendChild(span);
    setTimeout(() => span.remove(), 1100);
  }
}

function showPokeBubble(text) {
  const bubble = document.getElementById("pokeBubble");
  if (!bubble) return;

  bubble.textContent = text;
  bubble.classList.add("show");

  clearTimeout(showPokeBubble._timer);
  showPokeBubble._timer = setTimeout(() => {
    bubble.classList.remove("show");
  }, 2200);
}

function schedulePokeSync(delay = 700) {
  clearTimeout(pokeSyncTimer);
  pokeSyncTimer = setTimeout(() => {
    loadPokes({ force: true });
  }, delay);
}

async function sendPoke() {
  if (!LOGGED_IN) return;

  const to = getPokeTarget();
  const roleAtClick = ME;
  const msgs = getMyPokeMessages();
  const message = msgs[Math.floor(Math.random() * msgs.length)];

  if (pokeCountDate !== localDateStr()) {
    pokeCountDate = localDateStr();
    pokeTodayCounts = { sent: 0, received: 0 };
  }

  // 本地立刻 +1，不等网络
  pokeTodayCounts.sent += 1;
  pendingPokePosts += 1;
  persistPokeCounts();
  renderPokeInfo();

  showPokeBubble(message);
  spawnPokeParticles();

  if (navigator.vibrate) {
    try {
      navigator.vibrate(30);
    } catch (e) {}
  }

  try {
    await sb("pokes", {
      method: "POST",
      body: {
        from_author: roleAtClick,
        to_author: to,
        message,
      },
      prefer: "return=minimal",
    });

    if (roleAtClick === ME && LOGGED_IN) {
      pendingPokePosts = Math.max(0, pendingPokePosts - 1);
      schedulePokeSync();
    }
  } catch (e) {
    if (roleAtClick === ME && LOGGED_IN) {
      pendingPokePosts = Math.max(0, pendingPokePosts - 1);
      pokeTodayCounts.sent = Math.max(0, pokeTodayCounts.sent - 1);
      persistPokeCounts();
      renderPokeInfo();
      showPokeBubble("网络不太好，戳一戳没送达 😢");
    }
    console.warn("发送戳一戳失败:", e);
  }
}

function bindPokeButton() {
  const btn = document.getElementById("pokeBtn");
  if (!btn) return;
  btn.onclick = sendPoke;
}

function triggerIncomingPoke(poke) {
  if (!poke) return;

  const fromLabel = roleLabel(poke.from_author);
  const text = poke.message || `${fromLabel}戳了戳你 💕`;

  showPokeBubble(`${fromLabel} 戳了你：${text}`);
  spawnPokeParticles();

  if (navigator.vibrate) {
    try {
      navigator.vibrate([25, 40, 25]);
    } catch (e) {}
  }

  const statusBody = document.getElementById("todayStatusBody");
  if (statusBody) {
    statusBody.style.transition = "box-shadow .3s ease";
    statusBody.style.boxShadow = "0 0 0 3px rgba(255,107,157,.45)";
    setTimeout(() => {
      statusBody.style.boxShadow = "";
    }, 900);
  }
}

async function loadPokes({ force = false } = {}) {
  if (!LOGGED_IN) return;

  const now = Date.now();
  if (!force && now - lastPokeSyncAt < 1200) return;
  lastPokeSyncAt = now;

  const seq = ++pokeReqSeq;
  const myRole = ME;

  try {
    const { startIso, endIso } = getLocalTodayRangeIso();
    const query =
      `?select=*` +
      `&created_at=gte.${encodeURIComponent(startIso)}` +
      `&created_at=lt.${encodeURIComponent(endIso)}` +
      `&order=id.desc`;

    const data = await sb("pokes", { query });

    if (seq !== pokeReqSeq || myRole !== ME || !LOGGED_IN) return;

    latestPokes = data || [];
    computeTodayPokeCounts(latestPokes);
    renderPokeInfo();

    const toMe = latestPokes.filter((p) => p.to_author === ME);
    if (!toMe.length) return;

    const key = "couple_last_poke_id_" + ME;
    const savedRaw = localStorage.getItem(key);
    const latestId = Number(toMe[0].id);

    if (savedRaw === null) {
      localStorage.setItem(key, String(latestId));
      return;
    }

    const lastId = Number(savedRaw);
    const incoming = toMe
      .filter((p) => Number(p.id) > lastId)
      .sort((a, b) => Number(a.id) - Number(b.id));

    if (incoming.length) {
      localStorage.setItem(key, String(latestId));
      triggerIncomingPoke(incoming[incoming.length - 1]);
    }
  } catch (e) {
    if (seq === pokeReqSeq && myRole === ME && LOGGED_IN) {
      renderPokeInfo();
    }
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
  if (!funCardInited) {
    funCardInited = true;

    bindPokeButton();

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

  // 每次进入页面/切换身份都要重新刷新
  renderPokeInfo();
  updateBlindBoxState();
}

/* -----------------------------------------------------
   13. 堆叠轮播（仅用于「重要的日子」）
   ----------------------------------------------------- */
function initStackCarousel(container) {
  if (!container) return;

  const getItems = () =>
    Array.from(container.children).filter(
      (el) =>
        el.classList &&
        (el.classList.contains("item") || el.classList.contains("ms-row")),
    );

  let items = getItems();
  container.classList.toggle("is-empty", !items.length);
  if (!items.length) return;

  if (container._stackInited) {
    if (container._stackRelayout) container._stackRelayout();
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

  function setAnimating(on) {
    if (on) {
      container.classList.add("is-animating");
      clearTimeout(animTimer);
      animTimer = setTimeout(
        () => container.classList.remove("is-animating"),
        360,
      );
    } else {
      clearTimeout(animTimer);
      container.classList.remove("is-animating");
    }
  }

  function renderStack() {
    const cw = container.clientWidth || 360;
    const step = Math.max(130, cw * 0.56);
    const dragFraction = dragX / step;

    items.forEach((el, i) => {
      const indexDiff = i - current;

      if (Math.abs(indexDiff) > 1) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        el.style.zIndex = "0";
        el.style.transform = "translate(-50%, -50%) scale(.82)";
        el.classList.remove("is-active");
        return;
      }

      const rel = indexDiff + dragFraction;
      const abs = Math.abs(rel);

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
      el.style.pointerEvents = opacity > 0.25 ? "auto" : "none";

      el.classList.toggle("is-active", Math.abs(indexDiff) === 0 && abs < 0.35);
    });
  }

  function goTo(index, animate = true) {
    const next = Math.max(0, Math.min(items.length - 1, index));
    if (next === current && dragX === 0) return;

    current = next;
    dragX = 0;

    if (animate) setAnimating(true);
    renderStack();
  }

  function cancelDrag() {
    isDragging = false;
    pointerId = null;
    dragX = 0;
    container.classList.remove("is-dragging");
    setAnimating(true);
    renderStack();
  }

  function onPointerDown(e) {
    if (items.length <= 1) return;
    if (e.button !== undefined && e.button !== 0) return;

    setAnimating(false);

    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    lastX = e.clientX;
    lastTime = performance.now();
    velocity = 0;
    dragX = 0;
    moved = false;

    downItem =
      e.target && e.target.closest ? e.target.closest(".item, .ms-row") : null;

    isDragging = true;
    container.classList.add("is-dragging");

    try {
      container.setPointerCapture(pointerId);
    } catch (err) {}
  }

  function onPointerMove(e) {
    if (!isDragging || e.pointerId !== pointerId) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
      cancelDrag();
      return;
    }

    if (!moved && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      moved = true;
    }

    const now = performance.now();
    const dt = Math.max(1, now - lastTime);
    velocity = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastTime = now;

    let nextDrag = dx;
    if (current === 0 && nextDrag > 0) nextDrag *= 0.32;
    if (current === items.length - 1 && nextDrag < 0) nextDrag *= 0.32;

    dragX = nextDrag;
    renderStack();
  }

  function onPointerUp(e) {
    if (!isDragging || (pointerId !== null && e.pointerId !== pointerId))
      return;

    isDragging = false;
    pointerId = null;
    container.classList.remove("is-dragging");

    if (!moved) {
      const targetItem = downItem;
      downItem = null;

      if (targetItem && targetItem.parentElement === container) {
        const idx = items.indexOf(targetItem);
        if (idx >= 0 && idx !== current) {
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

    if (dragFraction < -0.22 || flickLeft) {
      goTo(current + 1, true);
    } else if (dragFraction > 0.22 || flickRight) {
      goTo(current - 1, true);
    } else {
      dragX = 0;
      setAnimating(true);
      renderStack();
    }
  }

  container.addEventListener("pointerdown", onPointerDown);
  container.addEventListener("pointermove", onPointerMove);
  container.addEventListener("pointerup", onPointerUp);
  container.addEventListener("pointercancel", onPointerUp);
  container.addEventListener("pointerleave", (e) => {
    if (isDragging && pointerId === e.pointerId) onPointerUp(e);
  });

  container.addEventListener("click", (e) => {
    if (moved) return;

    const item =
      e.target && e.target.closest ? e.target.closest(".item, .ms-row") : null;

    if (!item || item.parentElement !== container) return;

    const idx = items.indexOf(item);
    if (idx >= 0 && idx !== current) goTo(idx, true);
  });

  function relayout() {
    items = getItems();
    container.classList.toggle("is-empty", !items.length);
    if (!items.length) return;

    if (current >= items.length) current = items.length - 1;
    renderStack();
  }

  container._stackRelayout = relayout;

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => relayout());
    ro.observe(container);
  }

  window.addEventListener("resize", relayout);

  relayout();
  requestAnimationFrame(relayout);
  setTimeout(relayout, 80);
}

function initAllStackCarousels() {
  const listEl = document.getElementById("list");
  if (listEl) initStackCarousel(listEl);
}

/* -----------------------------------------------------
   16. 主题 / 氛围切换
   ----------------------------------------------------- */
const themeTrigger = document.getElementById("themeTrigger");
const themePanel = document.getElementById("themePanel");
const themeClose = document.getElementById("themeClose");
const themeGrid = document.getElementById("themeGrid");

let currentTheme = localStorage.getItem("couple_theme") || "sweet";

function applyTheme(key) {
  if (!THEMES.some((t) => t.key === key)) key = "sweet";
  currentTheme = key;
  document.documentElement.setAttribute("data-theme", key);
  localStorage.setItem("couple_theme", key);

  const theme = THEMES.find((t) => t.key === key);
  if (themeTrigger && theme) {
    themeTrigger.textContent = `${theme.emoji} 主题`;
  }

  renderThemeGrid();
}

function renderThemeGrid() {
  if (!themeGrid) return;
  themeGrid.innerHTML = THEMES.map(
    (t) => `
    <button class="theme-option ${t.key === currentTheme ? "active" : ""}" data-theme-key="${t.key}">
      <span class="theme-swatch" style="background:${t.preview}"></span>
      <span>${t.emoji} ${t.name}</span>
    </button>
  `,
  ).join("");

  themeGrid.querySelectorAll(".theme-option").forEach((btn) => {
    btn.onclick = () => {
      applyTheme(btn.dataset.themeKey);
      setThemePanel(false);
    };
  });
}

function setThemePanel(open) {
  if (!themePanel) return;
  themePanel.classList.toggle("open", open);
  if (open) {
    // 打开主题面板时关闭音乐面板
    const mp = document.getElementById("musicPanel");
    if (mp) mp.classList.remove("open");
  }
}

if (themeTrigger && themePanel) {
  themeTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    setThemePanel(!themePanel.classList.contains("open"));
  });

  if (themeClose) {
    themeClose.addEventListener("click", (e) => {
      e.stopPropagation();
      setThemePanel(false);
    });
  }

  themePanel.addEventListener("click", (e) => e.stopPropagation());

  document.addEventListener("click", () => {
    setThemePanel(false);
  });
}

// 打开音乐面板时也关闭主题面板
if (musicTrigger) {
  musicTrigger.addEventListener(
    "click",
    () => {
      setThemePanel(false);
    },
    true,
  );
}

applyTheme(currentTheme);

/* -----------------------------------------------------
   17. 今天吃什么 / 约会去哪 转盘
   ----------------------------------------------------- */
const wheelState = {
  mode: "food",
  optionsByMode: { food: [], date: [] },
  currentRotation: 0,
  spinning: false,
};
const WHEEL_STORAGE_KEY = "couple_wheel_options_v1";
const WHEEL_COLORS = [
  "#ffd6e7",
  "#ffe8cc",
  "#e7dcff",
  "#d4f5e9",
  "#d6e8ff",
  "#ffd9d9",
  "#fff2bf",
  "#e2f0d9",
];

function loadWheelOptions() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(WHEEL_STORAGE_KEY) || "null");
  } catch (e) {}

  ["food", "date"].forEach((mode) => {
    const def = WHEEL_MODES[mode].defaults.slice();
    const arr = saved && Array.isArray(saved[mode]) ? saved[mode] : null;
    wheelState.optionsByMode[mode] =
      arr && arr.length >= 2 ? arr.slice(0, 12) : def;
  });
}

function saveWheelOptions() {
  try {
    localStorage.setItem(
      WHEEL_STORAGE_KEY,
      JSON.stringify(wheelState.optionsByMode),
    );
  } catch (e) {}
}

function getWheelOptions() {
  return wheelState.optionsByMode[wheelState.mode] || [];
}

function renderWheelTags() {
  const box = document.getElementById("wheelTags");
  if (!box) return;

  const opts = getWheelOptions();
  box.innerHTML = opts
    .map(
      (opt, i) => `
    <span class="wheel-tag">
      <span>${esc(opt)}</span>
      <button type="button" data-wheel-del="${i}" title="删除">✕</button>
    </span>
  `,
    )
    .join("");

  box.querySelectorAll("[data-wheel-del]").forEach((btn) => {
    btn.onclick = () => {
      if (wheelState.spinning) return;

      const idx = Number(btn.dataset.wheelDel);
      const arr = wheelState.optionsByMode[wheelState.mode];

      if (arr.length <= 2) {
        const res = document.getElementById("wheelResult");
        if (res) res.textContent = "至少保留 2 个选项哦";
        return;
      }

      arr.splice(idx, 1);
      saveWheelOptions();
      renderWheelTags();
      renderWheelCanvas();
    };
  });
}

function renderWheelCanvas() {
  const wrap = document.getElementById("wheelStage");
  const canvas = document.getElementById("wheelCanvas");
  if (!wrap || !canvas) return;

  const rect = wrap.getBoundingClientRect();
  const width = Math.floor(rect.width);
  const height = Math.floor(rect.height);
  if (width <= 0 || height <= 0) return;

  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(cx, cy) - 4;

  ctx.clearRect(0, 0, width, height);

  const opts = getWheelOptions();
  if (!opts.length) return;

  const slice = (Math.PI * 2) / opts.length;

  ctx.beginPath();
  ctx.arc(cx, cy, radius + 2, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();

  opts.forEach((opt, i) => {
    const start = -Math.PI / 2 + i * slice;
    const end = start + slice;
    const mid = start + slice / 2;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius - 2, start, end);
    ctx.closePath();
    ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(mid);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#4a3a52";

    const label = truncateText(opt, 5);
    const fontSize = label.length >= 5 ? 11 : 12.5;
    ctx.font = `700 ${fontSize}px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif`;
    ctx.fillText(label, radius - 14, 0);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,138,179,.35)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function updateWheelModeUI() {
  document.querySelectorAll(".wheel-mode-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.wheelMode === wheelState.mode);
  });

  const title = document.getElementById("wheelModalTitle");
  const mode = WHEEL_MODES[wheelState.mode];
  if (title && mode) {
    title.textContent = `${mode.emoji} ${mode.label}`;
  }

  const res = document.getElementById("wheelResult");
  if (res) res.textContent = "点下面按钮，让命运选一个 ✨";

  renderWheelTags();
  requestAnimationFrame(renderWheelCanvas);
}

function openWheelModal(mode) {
  const modal = document.getElementById("wheelModal");
  if (!modal) return;

  if (mode && WHEEL_MODES[mode]) wheelState.mode = mode;
  modal.style.display = "flex";
  updateWheelModeUI();
}

function closeWheelModal() {
  const modal = document.getElementById("wheelModal");
  if (modal) modal.style.display = "none";
}

function spinWheel() {
  if (wheelState.spinning) return;

  const opts = getWheelOptions();
  const res = document.getElementById("wheelResult");

  if (opts.length < 2) {
    if (res) res.textContent = "至少需要 2 个选项才能转哦";
    return;
  }

  const disc = document.getElementById("wheelDisc");
  const spinBtn = document.getElementById("wheelSpinBtn");
  if (!disc) return;

  wheelState.spinning = true;
  if (spinBtn) spinBtn.disabled = true;
  if (res) res.textContent = "转动中… 🌀";

  const idx = Math.floor(Math.random() * opts.length);
  const slice = 360 / opts.length;
  const targetMod = (360 - (((idx + 0.5) * slice) % 360)) % 360;
  const currentMod = ((wheelState.currentRotation % 360) + 360) % 360;
  const deltaMod = (targetMod - currentMod + 360) % 360;
  const extraTurns = 5 + Math.floor(Math.random() * 2);
  const jitter = (Math.random() - 0.5) * slice * 0.5;
  const nextRotation =
    wheelState.currentRotation + extraTurns * 360 + deltaMod + jitter;

  disc.style.transition = "transform 3.6s cubic-bezier(.15,.85,.2,1)";
  disc.style.transform = `rotate(${nextRotation}deg)`;
  wheelState.currentRotation = nextRotation;

  let finished = false;

  function finishSpin() {
    if (finished) return;
    finished = true;

    wheelState.spinning = false;
    if (spinBtn) spinBtn.disabled = false;

    const chosen = opts[idx];
    if (res) res.textContent = `✨ 就决定是：${chosen}！`;

    if (navigator.vibrate) {
      try {
        navigator.vibrate([30, 40, 30]);
      } catch (e) {}
    }
  }

  const onEnd = (e) => {
    if (e.target !== disc || e.propertyName !== "transform") return;
    disc.removeEventListener("transitionend", onEnd);
    finishSpin();
  };

  disc.addEventListener("transitionend", onEnd);
  setTimeout(finishSpin, 3800);
}

function addWheelOption() {
  const input = document.getElementById("wheelOptionInput");
  const res = document.getElementById("wheelResult");
  if (!input || wheelState.spinning) return;

  const val = input.value.trim();
  if (!val) return;

  const arr = wheelState.optionsByMode[wheelState.mode];

  if (arr.includes(val)) {
    if (res) res.textContent = "这个选项已经在转盘里啦";
    return;
  }

  if (arr.length >= 12) {
    if (res) res.textContent = "最多放 12 个选项哦";
    return;
  }

  arr.push(val);
  input.value = "";
  saveWheelOptions();
  renderWheelTags();
  renderWheelCanvas();
}

function initWheelFeature() {
  loadWheelOptions();

  const foodBtn = document.getElementById("openWheelFoodBtn");
  const dateBtn = document.getElementById("openWheelDateBtn");
  const closeBtn = document.getElementById("closeWheelBtn");
  const modal = document.getElementById("wheelModal");
  const spinBtn = document.getElementById("wheelSpinBtn");
  const hubBtn = document.getElementById("wheelHubBtn");
  const addBtn = document.getElementById("wheelAddOptionBtn");
  const optInput = document.getElementById("wheelOptionInput");

  if (foodBtn) foodBtn.onclick = () => openWheelModal("food");
  if (dateBtn) dateBtn.onclick = () => openWheelModal("date");
  if (closeBtn) closeBtn.onclick = closeWheelModal;

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeWheelModal();
    });
  }

  if (spinBtn) spinBtn.onclick = spinWheel;
  if (hubBtn) hubBtn.onclick = spinWheel;
  if (addBtn) addBtn.onclick = addWheelOption;

  if (optInput) {
    optInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") addWheelOption();
    });
  }

  document.querySelectorAll(".wheel-mode-btn").forEach((btn) => {
    btn.onclick = () => {
      if (wheelState.spinning) return;
      wheelState.mode = btn.dataset.wheelMode;
      updateWheelModeUI();
    };
  });

  window.addEventListener("resize", () => {
    if (modal && modal.style.display === "flex") {
      renderWheelCanvas();
    }
  });
}

initWheelFeature();

/* -----------------------------------------------------
   18. 情侣养成：恋爱小树 / 恋爱等级
   ----------------------------------------------------- */
const TREE_WATER_KEY = "couple_tree_water";

function getTreeWaterCountToday() {
  const savedDate = localStorage.getItem("couple_tree_water_date");
  const savedCount = Number(
    localStorage.getItem("couple_tree_water_count") || "0",
  );
  return savedDate === localDateStr() ? savedCount : 0;
}

function setTreeWaterCountToday(count) {
  localStorage.setItem("couple_tree_water_date", localDateStr());
  localStorage.setItem("couple_tree_water_count", String(count));
}

function getTreeGrowthData() {
  const stats = getCoupleStats();
  const together = stats.rawDays >= 0 ? stats.togetherDays : 0;

  // 双人打卡天数
  const byDate = buildByDate(allCheckins || []);
  let coupleCheckinDays = 0;
  Object.keys(byDate).forEach((d) => {
    const m = byDate[d];
    if (m && m["我"] && m["她"]) coupleCheckinDays++;
  });

  const doneWishes = (latestWishes || []).filter((w) => w.done).length;
  const messageCount = (latestMessages || []).length;

  const pokeTotal = (latestPokes || []).length;

  const expTogether = together * 10;
  const expCheckin = coupleCheckinDays * 15;
  const expWishes = doneWishes * 25;
  const expMessages = messageCount * 5;
  const expPokes = pokeTotal * 2;

  const totalExp =
    expTogether + expCheckin + expWishes + expMessages + expPokes;

  let currentLevel = TREE_LEVELS[0];
  let nextLevel = null;

  for (let i = 0; i < TREE_LEVELS.length; i++) {
    if (totalExp >= TREE_LEVELS[i].minExp) {
      currentLevel = TREE_LEVELS[i];
      nextLevel = TREE_LEVELS[i + 1] || null;
    } else {
      break;
    }
  }

  let progress = 100;
  let remainToNext = 0;

  if (nextLevel) {
    const span = nextLevel.minExp - currentLevel.minExp;
    const done = totalExp - currentLevel.minExp;
    progress = Math.max(0, Math.min(100, Math.round((done / span) * 100)));
    remainToNext = Math.max(0, nextLevel.minExp - totalExp);
  }

  return {
    totalExp,
    currentLevel,
    nextLevel,
    progress,
    remainToNext,
    breakdown: [
      { label: "在一起天数", value: `${together} 天`, exp: expTogether },
      {
        label: "双人打卡天数",
        value: `${coupleCheckinDays} 天`,
        exp: expCheckin,
      },
      { label: "完成心愿", value: `${doneWishes} 个`, exp: expWishes },
      { label: "留言数量", value: `${messageCount} 条`, exp: expMessages },
      { label: "戳一戳", value: `${pokeTotal} 次`, exp: expPokes },
    ],
  };
}

function renderTreeHome() {
  const data = getTreeGrowthData();
  const emoji = data.currentLevel.emoji;
  const name = data.currentLevel.name;

  const homeEmoji = document.getElementById("treeHomeEmoji");
  const homeLevel = document.getElementById("treeHomeLevel");
  const homeName = document.getElementById("treeHomeName");
  const homeExp = document.getElementById("treeHomeExp");
  const homeFill = document.getElementById("treeHomeExpFill");

  if (homeEmoji) homeEmoji.textContent = emoji;
  if (homeLevel) homeLevel.textContent = `Lv.${data.currentLevel.level}`;
  if (homeName) homeName.textContent = name;
  if (homeExp) {
    homeExp.textContent = data.nextLevel
      ? `成长值 ${data.totalExp} / ${data.nextLevel.minExp}`
      : `成长值 ${data.totalExp} · 已满级`;
  }
  if (homeFill) homeFill.style.width = `${data.progress}%`;

  renderTreeModal(data);
}

function renderTreeModal(data = getTreeGrowthData()) {
  const modal = document.getElementById("treeModal");
  if (!modal) return;

  const emojiEl = document.getElementById("treeModalEmoji");
  const levelEl = document.getElementById("treeModalLevel");
  const descEl = document.getElementById("treeModalDesc");
  const expText = document.getElementById("treeModalExpText");
  const nextText = document.getElementById("treeModalNextText");
  const fill = document.getElementById("treeModalExpFill");
  const list = document.getElementById("treeBreakdownList");

  if (emojiEl) emojiEl.textContent = data.currentLevel.emoji;
  if (levelEl)
    levelEl.textContent = `Lv.${data.currentLevel.level} · ${data.currentLevel.name}`;
  if (descEl) descEl.textContent = data.currentLevel.desc;

  if (expText) {
    expText.textContent = data.nextLevel
      ? `成长值 ${data.totalExp} / ${data.nextLevel.minExp}`
      : `成长值 ${data.totalExp} · 已满级`;
  }
  if (nextText) {
    nextText.textContent = data.nextLevel
      ? `距离下一阶段还差 ${data.remainToNext}`
      : "已经长成参天大树啦";
  }
  if (fill) fill.style.width = `${data.progress}%`;

  if (list) {
    list.innerHTML = data.breakdown
      .map(
        (item) => `
      <div class="tree-breakdown-row">
        <span>${esc(item.label)}（${esc(item.value)}）</span>
        <span>+${item.exp}</span>
      </div>
    `,
      )
      .join("");
  }
}

function spawnTreeSparkles() {
  const box = document.getElementById("treeSparkles");
  if (!box) return;

  const emojis = ["💧", "✨", "💗", "🌿"];
  for (let i = 0; i < 5; i++) {
    const span = document.createElement("span");
    span.className = "tree-sparkle";
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.setProperty("--dx", (Math.random() * 54 - 27).toFixed(0) + "px");
    span.style.animationDelay = i * 40 + "ms";
    box.appendChild(span);
    setTimeout(() => span.remove(), 1000);
  }
}

function waterTree() {
  const count = getTreeWaterCountToday();
  if (count >= 5) {
    // 仍然允许动画，只是不计数；也可以提示
  } else {
    setTreeWaterCountToday(count + 1);
  }

  const avatar = document.getElementById("treeHomeEmoji");
  if (avatar) {
    avatar.classList.remove("pop");
    void avatar.offsetWidth;
    avatar.classList.add("pop");
  }

  spawnTreeSparkles();

  if (navigator.vibrate) {
    try {
      navigator.vibrate(25);
    } catch (e) {}
  }

  const msg =
    TREE_WATER_MESSAGES[Math.floor(Math.random() * TREE_WATER_MESSAGES.length)];
  if (typeof showPokeBubble === "function") {
    showPokeBubble(msg);
  }
}

function openTreeModal() {
  const modal = document.getElementById("treeModal");
  if (!modal) return;
  renderTreeModal();
  modal.style.display = "flex";
}

function closeTreeModal() {
  const modal = document.getElementById("treeModal");
  if (modal) modal.style.display = "none";
}

function initTreeFeature() {
  const waterBtn = document.getElementById("treeWaterBtn");
  const openBtn = document.getElementById("openTreeModalBtn");
  const closeBtn = document.getElementById("closeTreeModalBtn");
  const modal = document.getElementById("treeModal");

  if (waterBtn) waterBtn.onclick = waterTree;
  if (openBtn) openBtn.onclick = openTreeModal;
  if (closeBtn) closeBtn.onclick = closeTreeModal;

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeTreeModal();
    });
  }

  renderTreeHome();
}

/* -----------------------------------------------------
   19. 姐姐的专属兑换券
   ----------------------------------------------------- */
let latestCoupons = [];
let couponPolling = false;

function getCouponStats(list) {
  const arr = list || [];
  return {
    total: arr.length,
    available: arr.filter((c) => c.status === "available").length,
    pending: arr.filter((c) => c.status === "pending").length,
    redeemed: arr.filter((c) => c.status === "redeemed").length,
  };
}

function renderCouponEntry() {
  const sub = document.getElementById("couponEntrySub");
  if (!sub) return;

  const s = getCouponStats(latestCoupons);
  if (!s.total) {
    sub.textContent = "还没有券，点开添加";
  } else if (s.pending > 0) {
    sub.textContent = `待兑现 ${s.pending} · 可用 ${s.available}`;
  } else {
    sub.textContent = `可用 ${s.available} · 已兑现 ${s.redeemed}`;
  }
}

function renderCouponList() {
  const listEl = document.getElementById("couponList");
  const seedBtn = document.getElementById("couponSeedBtn");
  const subEl = document.getElementById("couponModalSub");
  if (!listEl) return;

  const s = getCouponStats(latestCoupons);
  if (subEl) {
    subEl.textContent = `共 ${s.total} 张 · 可用 ${s.available} · 待兑现 ${s.pending} · 已兑现 ${s.redeemed}`;
  }
  if (seedBtn) {
    seedBtn.style.display = latestCoupons.length ? "none" : "block";
  }

  if (!latestCoupons.length) {
    listEl.innerHTML =
      '<div class="coupon-empty">还没有兑换券，可以点下面“放入默认券”或手动添加 🎫</div>';
    return;
  }

  const order = { pending: 0, available: 1, redeemed: 2 };
  const sorted = [...latestCoupons].sort((a, b) => {
    const oa = order[a.status] ?? 9;
    const ob = order[b.status] ?? 9;
    if (oa !== ob) return oa - ob;
    const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
    const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
    return tb - ta;
  });

  listEl.innerHTML = sorted
    .map((c) => {
      const status = c.status || "available";
      const statusText =
        status === "available"
          ? "可使用"
          : status === "pending"
            ? "待兑现"
            : "已兑现";

      let meta = `由 ${esc(roleLabel(c.created_by || "我"))} 放入`;
      if (status === "pending" && c.used_at) {
        meta = `乖乖已于 ${fmtDateCN(c.used_at)} 使用，等姐姐兑现`;
      } else if (status === "redeemed" && c.redeemed_at) {
        meta = `已于 ${fmtDateCN(c.redeemed_at)} 兑现 ✨`;
      }

      let actionHtml = "";
      if (status === "available") {
        if (ME === "她") {
          actionHtml = `<button class="btn" data-coupon-use="${c.id}">立即使用</button>`;
        } else {
          actionHtml = `<span class="hint">等乖乖来使用</span>`;
        }
      } else if (status === "pending") {
        if (ME === "我") {
          actionHtml = `<button class="btn" data-coupon-redeem="${c.id}">确认兑现</button>`;
        } else {
          actionHtml = `<span class="hint">等姐姐兑现中…</span>`;
        }
      } else {
        actionHtml = `<span class="hint">已兑现</span>`;
      }

      return `
      <div class="coupon-ticket ${status}" data-coupon-id="${c.id}">
        <div class="coupon-left">${esc(c.emoji || "🎫")}</div>
        <div class="coupon-body">
          <div class="coupon-top">
            <div class="coupon-title">${esc(c.title)}</div>
            <span class="coupon-status ${status}">${statusText}</span>
          </div>
          <div class="coupon-meta">${meta}</div>
          <div class="coupon-actions">
            <div>${actionHtml}</div>
            <button class="coupon-del" data-coupon-del="${c.id}" title="删除">✕</button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");

  listEl.querySelectorAll("[data-coupon-use]").forEach((btn) => {
    btn.onclick = () => updateCouponStatus(btn.dataset.couponUse, "pending");
  });

  listEl.querySelectorAll("[data-coupon-redeem]").forEach((btn) => {
    btn.onclick = () =>
      updateCouponStatus(btn.dataset.couponRedeem, "redeemed");
  });

  listEl.querySelectorAll("[data-coupon-del]").forEach((btn) => {
    btn.onclick = () => deleteCoupon(btn.dataset.couponDel);
  });
}

async function updateCouponStatus(id, nextStatus) {
  const err = document.getElementById("couponErr");
  if (err) err.style.display = "none";

  const body = { status: nextStatus };
  if (nextStatus === "pending") body.used_at = new Date().toISOString();
  if (nextStatus === "redeemed") body.redeemed_at = new Date().toISOString();

  try {
    await sb("coupons", {
      method: "PATCH",
      query: `?id=eq.${id}`,
      body,
      prefer: "return=minimal",
    });

    if (navigator.vibrate) {
      try {
        navigator.vibrate(25);
      } catch (e) {}
    }

    await loadCoupons({ force: true });
  } catch (e) {
    if (err) {
      err.style.display = "block";
      err.textContent = "操作失败：" + e.message;
    }
  }
}

async function deleteCoupon(id) {
  const err = document.getElementById("couponErr");
  if (err) err.style.display = "none";

  try {
    await sb("coupons", {
      method: "DELETE",
      query: `?id=eq.${id}`,
      prefer: "return=minimal",
    });
    await loadCoupons({ force: true });
  } catch (e) {
    if (err) {
      err.style.display = "block";
      err.textContent = "删除失败：" + e.message;
    }
  }
}

async function addCoupon() {
  const input = document.getElementById("couponTitleInput");
  const err = document.getElementById("couponErr");
  if (!input) return;

  const title = input.value.trim();
  if (!title) return;

  if (err) err.style.display = "none";

  try {
    await sb("coupons", {
      method: "POST",
      body: {
        title,
        emoji: "🎫",
        status: "available",
        created_by: ME,
      },
      prefer: "return=minimal",
    });
    input.value = "";
    await loadCoupons({ force: true });
  } catch (e) {
    if (err) {
      err.style.display = "block";
      err.textContent = "添加失败：" + e.message;
    }
  }
}

let couponSeeding = false;

async function seedDefaultCoupons() {
  const err = document.getElementById("couponErr");
  if (err) err.style.display = "none";

  if (couponSeeding) return;

  if (latestCoupons.length) {
    if (err) {
      err.style.display = "block";
      err.textContent = "已经有券啦，不需要再放入默认券";
    }
    return;
  }

  couponSeeding = true;
  try {
    for (const item of DEFAULT_COUPONS) {
      await sb("coupons", {
        method: "POST",
        body: {
          title: item.title,
          emoji: item.emoji,
          status: "available",
          created_by: "我",
        },
        prefer: "return=minimal",
      });
    }
    await loadCoupons({ force: true });
  } catch (e) {
    if (err) {
      err.style.display = "block";
      err.textContent = "放入默认券失败：" + e.message;
    }
  } finally {
    couponSeeding = false;
  }
}

let couponLastSyncAt = 0;

async function loadCoupons({ force = false } = {}) {
  if (!LOGGED_IN || couponPolling) return;

  const now = Date.now();
  if (!force && now - couponLastSyncAt < 1500) return;
  couponLastSyncAt = now;
  couponPolling = true;

  try {
    const data = await sb("coupons", {
      query: "?select=*&order=created_at.desc",
    });
    latestCoupons = data || [];
    renderCouponEntry();
    renderCouponList();
  } catch (e) {
    const err = document.getElementById("couponErr");
    if (err) {
      err.style.display = "block";
      err.textContent = "加载兑换券失败：" + e.message;
    }
    renderCouponEntry();
  } finally {
    couponPolling = false;
  }
}

function openCouponModal() {
  const modal = document.getElementById("couponModal");
  if (!modal) return;
  modal.style.display = "flex";
  loadCoupons({ force: true });
}

function closeCouponModal() {
  const modal = document.getElementById("couponModal");
  if (modal) modal.style.display = "none";
}

function initCouponFeature() {
  const openBtn = document.getElementById("openCouponBtn");
  const closeBtn = document.getElementById("closeCouponBtn");
  const addBtn = document.getElementById("couponAddBtn");
  const seedBtn = document.getElementById("couponSeedBtn");
  const titleInput = document.getElementById("couponTitleInput");
  const modal = document.getElementById("couponModal");

  if (openBtn) openBtn.onclick = openCouponModal;
  if (closeBtn) closeBtn.onclick = closeCouponModal;
  if (addBtn) addBtn.onclick = addCoupon;
  if (seedBtn) seedBtn.onclick = seedDefaultCoupons;

  if (titleInput) {
    titleInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") addCoupon();
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCouponModal();
    });
  }

  loadCoupons({ force: true });
}
/* -----------------------------------------------------
   音乐播放列表 + 右下角迷你唱片
   ----------------------------------------------------- */
(function initMusicAndVinyl() {
  const STORAGE_TRACK = "couple_music_track";
  const STORAGE_MODE = "couple_music_mode";
  const STORAGE_VOL = "couple_music_vol";

  const MODE_LABELS = {
    list: "🔁 列表循环",
    single: "🔂 单曲循环",
    shuffle: "🔀 随机播放",
  };
  const MODE_ORDER = ["list", "single", "shuffle"];

  const playlist =
    Array.isArray(MUSIC_PLAYLIST) && MUSIC_PLAYLIST.length
      ? MUSIC_PLAYLIST
      : [
          {
            id: "default",
            title: "世界正中",
            artist: "陈粒",
            short: "正中",
            url: MUSIC_URL || "./music.mp3",
          },
        ];

  let trackIndex = Number(localStorage.getItem(STORAGE_TRACK) || 0);
  if (
    !Number.isFinite(trackIndex) ||
    trackIndex < 0 ||
    trackIndex >= playlist.length
  ) {
    trackIndex = 0;
  }

  let playMode = localStorage.getItem(STORAGE_MODE) || "list";
  if (!MODE_ORDER.includes(playMode)) playMode = "list";

  const musicTrigger = document.getElementById("musicTrigger");
  const musicPanel = document.getElementById("musicPanel");
  const musicClose = document.getElementById("musicClose");
  const musicTitle = document.getElementById("musicTitle");
  const musicPlaylistEl = document.getElementById("musicPlaylist");
  const musicStatus = document.getElementById("musicStatus");
  const musicPlayBtn = document.getElementById("musicPlayBtn");
  const musicPauseBtn = document.getElementById("musicPauseBtn");
  const musicPrevBtn = document.getElementById("musicPrevBtn");
  const musicNextBtn = document.getElementById("musicNextBtn");
  const musicModeBtn = document.getElementById("musicModeBtn");
  const volumeSlider = document.getElementById("musicVolume");
  const bgMusic = document.getElementById("bgMusic");

  const vinylFloat = document.getElementById("vinylFloat");
  const vinylDiscBtn = document.getElementById("vinylDiscBtn");
  const vinylBubble = document.getElementById("vinylBubble");
  const vinylLabel = document.getElementById("vinylLabel");

  if (!bgMusic) {
    return;
  }

  let bubbleTimer = null;
  let hideBubbleTimer = null;
  let bubbleIndex = Math.floor(Math.random() * RECORD_BUBBLES.length);

  function getCurrentTrack() {
    return playlist[trackIndex] || playlist[0];
  }

  function updateMusicTitle() {
    const t = getCurrentTrack();
    if (musicTitle) {
      musicTitle.textContent = `${t.emoji || "🎵"} ${t.title} - ${t.artist}`;
    }
    if (vinylLabel) {
      vinylLabel.textContent = t.short || t.title.slice(0, 2);
    }
    if (musicModeBtn) {
      musicModeBtn.textContent = MODE_LABELS[playMode] || MODE_LABELS.list;
    }
    document.title = `我们在一起 · ${t.title}`;
  }

  function renderPlaylistUI() {
    if (!musicPlaylistEl) return;

    musicPlaylistEl.innerHTML = playlist
      .map((t, idx) => {
        const active = idx === trackIndex;
        const state = active ? (bgMusic.paused ? "已选中" : "播放中") : "";
        return `
        <button class="music-track-item ${active ? "active" : ""}" data-track-index="${idx}" type="button">
          <span class="track-main">
            ${t.emoji || "🎵"} ${esc(t.title)}
            <span class="track-artist">- ${esc(t.artist || "")}</span>
          </span>
          <span class="track-state">${state}</span>
        </button>
      `;
      })
      .join("");

    musicPlaylistEl.querySelectorAll("[data-track-index]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.trackIndex);
        if (idx === trackIndex) {
          togglePlay();
        } else {
          loadTrack(idx, true);
        }
      };
    });
  }

  function updatePlayButtons() {
    const playing = !bgMusic.paused && !bgMusic.ended;
    if (musicPlayBtn) {
      musicPlayBtn.textContent = playing ? "⏸ 暂停" : "▶ 播放";
    }
    if (musicTrigger) {
      musicTrigger.classList.toggle("playing", playing);
      musicTrigger.textContent = playing ? "🎵 播放中" : "🎵 音乐";
    }
    if (vinylFloat) {
      vinylFloat.classList.toggle("is-playing", playing);
    }
    renderPlaylistUI();
  }

  function updateStatusText(text) {
    if (musicStatus) musicStatus.textContent = text;
  }

  function showVinylBubble(text) {
    if (!vinylBubble) return;
    const msg = text || RECORD_BUBBLES[bubbleIndex % RECORD_BUBBLES.length];
    bubbleIndex++;
    vinylBubble.textContent = msg;
    vinylBubble.classList.add("show");
    clearTimeout(hideBubbleTimer);
    hideBubbleTimer = setTimeout(() => {
      vinylBubble.classList.remove("show");
    }, 2800);
  }

  function startBubbleLoop() {
    if (!vinylFloat) return;
    if (bubbleTimer) return;
    bubbleTimer = setInterval(() => {
      if (!bgMusic.paused && !bgMusic.ended) {
        showVinylBubble();
      }
    }, 16000);
  }

  function stopBubbleLoop() {
    clearInterval(bubbleTimer);
    bubbleTimer = null;
  }

  function syncVinylState() {
    const playing = !bgMusic.paused && !bgMusic.ended;
    if (vinylFloat) vinylFloat.classList.toggle("is-playing", playing);
    if (playing) startBubbleLoop();
    else stopBubbleLoop();
  }

  function loadTrack(index, autoPlay = false) {
    if (!playlist.length) return;
    if (index < 0) index = playlist.length - 1;
    if (index >= playlist.length) index = 0;

    trackIndex = index;
    localStorage.setItem(STORAGE_TRACK, String(trackIndex));

    const t = getCurrentTrack();
    bgMusic.src = t.url;
    bgMusic.loop = false;
    bgMusic.load();

    updateMusicTitle();
    renderPlaylistUI();
    updateStatusText("正在加载音频…");

    if (autoPlay) {
      bgMusic
        .play()
        .then(() => {
          updatePlayButtons();
          updateStatusText("正在播放");
        })
        .catch(() => {
          updatePlayButtons();
          updateStatusText("点击播放继续 🎵");
        });
    } else {
      updatePlayButtons();
    }
  }

  function togglePlay() {
    if (bgMusic.paused) {
      if (!bgMusic.src) {
        loadTrack(trackIndex, false);
      }
      bgMusic
        .play()
        .then(() => {
          updatePlayButtons();
          updateStatusText("正在播放");
        })
        .catch((err) => {
          updateStatusText(`播放失败：${err.message || "点击再试"}`);
        });
    } else {
      bgMusic.pause();
    }
  }

  function nextTrack(autoPlay = true) {
    if (playMode === "shuffle" && playlist.length > 1) {
      let next = trackIndex;
      while (next === trackIndex)
        next = Math.floor(Math.random() * playlist.length);
      loadTrack(next, autoPlay);
    } else {
      loadTrack((trackIndex + 1) % playlist.length, autoPlay);
    }
  }

  function prevTrack(autoPlay = true) {
    loadTrack((trackIndex - 1 + playlist.length) % playlist.length, autoPlay);
  }

  // 初始化音量
  const savedVol = localStorage.getItem(STORAGE_VOL);
  if (savedVol !== null && volumeSlider) volumeSlider.value = savedVol;
  bgMusic.volume = volumeSlider ? Number(volumeSlider.value) : 0.5;

  // 初始化第一首（或上次记住的曲目），但不自动播放
  loadTrack(trackIndex, false);
  updateMusicTitle();
  updatePlayButtons();

  // 事件绑定
  if (musicTrigger && musicPanel) {
    musicTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      musicPanel.classList.toggle("open");
      if (musicPanel.classList.contains("open")) {
        const tp = document.getElementById("themePanel");
        if (tp) tp.classList.remove("open");
      }
    });
  }

  if (musicClose) {
    musicClose.addEventListener("click", (e) => {
      e.stopPropagation();
      if (musicPanel) musicPanel.classList.remove("open");
    });
  }

  if (musicPanel) {
    musicPanel.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", () =>
      musicPanel.classList.remove("open"),
    );
  }

  if (musicPlayBtn) musicPlayBtn.onclick = togglePlay;
  if (musicPauseBtn) musicPauseBtn.onclick = () => bgMusic.pause();
  if (musicPrevBtn) musicPrevBtn.onclick = () => prevTrack(true);
  if (musicNextBtn) musicNextBtn.onclick = () => nextTrack(true);

  if (musicModeBtn) {
    musicModeBtn.onclick = () => {
      const i = MODE_ORDER.indexOf(playMode);
      playMode = MODE_ORDER[(i + 1) % MODE_ORDER.length];
      localStorage.setItem(STORAGE_MODE, playMode);
      updateMusicTitle();
      updateStatusText(`已切换：${MODE_LABELS[playMode]}`);
    };
  }

  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => {
      bgMusic.volume = Number(e.target.value);
      localStorage.setItem(STORAGE_VOL, e.target.value);
    });
  }

  bgMusic.addEventListener("play", () => {
    updatePlayButtons();
    updateStatusText("正在播放");
    syncVinylState();
    showVinylBubble();
  });

  bgMusic.addEventListener("pause", () => {
    updatePlayButtons();
    updateStatusText("已暂停");
    syncVinylState();
  });

  bgMusic.addEventListener("ended", () => {
    if (playMode === "single") {
      bgMusic.currentTime = 0;
      bgMusic.play().catch(() => {});
    } else {
      nextTrack(true);
    }
  });

  bgMusic.addEventListener("error", () => {
    const t = getCurrentTrack();
    updatePlayButtons();
    updateStatusText(`音频加载失败：${t.url}，检查文件是否上传`);
    syncVinylState();
  });

  // 右下角唱片点击：播放中则暂停，暂停则播当前
  if (vinylDiscBtn) {
    vinylDiscBtn.addEventListener("click", () => {
      if (bgMusic.paused) {
        togglePlay();
        showVinylBubble();
      } else {
        bgMusic.pause();
      }
    });
  }

  // 切回页面同步状态
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncVinylState();
  });

  syncVinylState();
})();

/* -----------------------------------------------------
   21. 情侣翻牌配对小游戏
   ----------------------------------------------------- */
(function initMatchModule() {
  const MATCH_BEST_KEY = "couple_match_best_v1";

  let deck = [];
  let flipped = [];
  let lockBoard = false;
  let matchedCount = 0;
  let moves = 0;
  let seconds = 0;
  let timerId = null;
  let started = false;
  let gameFinished = false;

  const matchModal = document.getElementById("matchModal");
  const matchGrid = document.getElementById("matchGrid");
  const matchMoves = document.getElementById("matchMoves");
  const matchTime = document.getElementById("matchTime");
  const matchBest = document.getElementById("matchBest");
  const matchMessage = document.getElementById("matchMessage");

  function getBestRecord() {
    try {
      return JSON.parse(localStorage.getItem(MATCH_BEST_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function saveBestRecord(rec) {
    try {
      localStorage.setItem(MATCH_BEST_KEY, JSON.stringify(rec));
    } catch (e) {}
  }

  function formatSeconds(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateBestText() {
    if (!matchBest) return;
    const best = getBestRecord();
    if (!best || !best.moves) {
      matchBest.textContent = "--";
    } else {
      matchBest.textContent = `${best.moves} 步`;
    }
  }

  function updateStatsUI() {
    if (matchMoves) matchMoves.textContent = String(moves);
    if (matchTime) matchTime.textContent = formatSeconds(seconds);
    updateBestText();
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimerIfNeeded() {
    if (started || gameFinished) return;
    started = true;
    timerId = setInterval(() => {
      if (gameFinished) return;
      seconds++;
      if (matchTime) matchTime.textContent = formatSeconds(seconds);
    }, 1000);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildDeck() {
    const cards = [];
    MATCH_PAIRS.forEach((pair) => {
      cards.push({ pairId: pair.id, emoji: pair.emoji, label: pair.label });
      cards.push({ pairId: pair.id, emoji: pair.emoji, label: pair.label });
    });
    return shuffle(cards);
  }

  function renderBoard() {
    if (!matchGrid) return;
    matchGrid.innerHTML = deck
      .map(
        (card, idx) => `
      <button class="match-card" data-match-idx="${idx}" type="button">
        <div class="match-card-inner">
          <div class="match-face match-back">💗</div>
          <div class="match-face match-front">
            <span class="m-emoji">${card.emoji}</span>
            <span class="m-label">${esc(card.label)}</span>
          </div>
        </div>
      </button>
    `,
      )
      .join("");

    matchGrid.querySelectorAll(".match-card").forEach((btn) => {
      btn.onclick = () => onCardClick(btn);
    });
  }

  function resetGameState() {
    stopTimer();
    deck = buildDeck();
    flipped = [];
    lockBoard = false;
    matchedCount = 0;
    moves = 0;
    seconds = 0;
    started = false;
    gameFinished = false;

    if (matchMessage) {
      matchMessage.classList.remove("win");
      matchMessage.textContent = "翻出两张一样的卡片，全部配对成功就通关啦";
    }

    updateStatsUI();
    renderBoard();
  }

  function onCardClick(btn) {
    if (lockBoard || gameFinished || !btn) return;
    if (btn.classList.contains("flipped") || btn.classList.contains("matched"))
      return;

    startTimerIfNeeded();
    btn.classList.add("flipped");

    const idx = Number(btn.dataset.matchIdx);
    flipped.push({ btn, idx });

    if (flipped.length === 2) {
      moves++;
      if (matchMoves) matchMoves.textContent = String(moves);

      const [a, b] = flipped;
      const cardA = deck[a.idx];
      const cardB = deck[b.idx];

      if (cardA.pairId === cardB.pairId) {
        // 配对成功
        a.btn.classList.add("matched");
        b.btn.classList.add("matched");
        matchedCount++;
        flipped = [];

        if (navigator.vibrate) {
          try {
            navigator.vibrate(20);
          } catch (e) {}
        }

        if (matchedCount === MATCH_PAIRS.length) {
          finishGame();
        }
      } else {
        // 配对失败
        lockBoard = true;
        a.btn.classList.add("wrong");
        b.btn.classList.add("wrong");

        setTimeout(() => {
          a.btn.classList.remove("flipped", "wrong");
          b.btn.classList.remove("flipped", "wrong");
          flipped = [];
          lockBoard = false;
        }, 620);
      }
    }
  }

  function finishGame() {
    gameFinished = true;
    stopTimer();

    const msg =
      MATCH_WIN_MESSAGES[Math.floor(Math.random() * MATCH_WIN_MESSAGES.length)];
    if (matchMessage) {
      matchMessage.textContent = msg;
      matchMessage.classList.add("win");
    }

    const best = getBestRecord();
    const isBetter =
      !best ||
      !best.moves ||
      moves < best.moves ||
      (moves === best.moves && seconds < (best.seconds || 9999));
    if (isBetter) {
      saveBestRecord({ moves, seconds, at: new Date().toISOString() });
    }
    updateBestText();

    if (navigator.vibrate) {
      try {
        navigator.vibrate([30, 40, 30]);
      } catch (e) {}
    }
  }

  function openMatchModal() {
    if (!matchModal) return;
    matchModal.style.display = "flex";
    resetGameState();
  }

  function closeMatchModal() {
    if (!matchModal) return;
    matchModal.style.display = "none";
    stopTimer();
  }

  function initMatchFeature() {
    updateBestText();

    const openBtn = document.getElementById("openMatchBtn");
    const closeBtn = document.getElementById("closeMatchBtn");
    const restartBtn = document.getElementById("matchRestartBtn");

    if (openBtn) openBtn.onclick = openMatchModal;
    if (closeBtn) closeBtn.onclick = closeMatchModal;
    if (restartBtn) {
      restartBtn.onclick = () => {
        resetGameState();
      };
    }

    if (matchModal) {
      matchModal.addEventListener("click", (e) => {
        if (e.target === matchModal) closeMatchModal();
      });
    }
  }

  window.initMatchFeature = initMatchFeature;
})();

/* -----------------------------------------------------
   22. 每日恋爱抽签 / 今日运势签
   ----------------------------------------------------- */
(function initFortuneModule() {
  const FORTUNE_DATE_KEY = "couple_fortune_date";

  const modal = document.getElementById("fortuneModal");
  const openBtn = document.getElementById("openFortuneBtn");
  const closeBtn = document.getElementById("closeFortuneBtn");
  const drawBtn = document.getElementById("fortuneDrawBtn");
  const tubeWrap = document.getElementById("fortuneTubeWrap");
  const tube = document.getElementById("fortuneTube");
  const resultCard = document.getElementById("fortuneResultCard");
  const entrySub = document.getElementById("fortuneEntrySub");

  let drawing = false;

  function getTodayFortune() {
    const dateStr = localDateStr();
    const seed = hashDateStr(dateStr + "|" + CONFIG.startDate);
    return DAILY_FORTUNES[seed % DAILY_FORTUNES.length];
  }

  function isFortuneDrawnToday() {
    return localStorage.getItem(FORTUNE_DATE_KEY) === localDateStr();
  }

  function markFortuneDrawnToday() {
    localStorage.setItem(FORTUNE_DATE_KEY, localDateStr());
  }

  function renderFortuneResult() {
    const f = getTodayFortune();
    if (!f) return;

    const tier = document.getElementById("fortuneTier");
    const poem = document.getElementById("fortunePoem");
    const good = document.getElementById("fortuneGood");
    const bad = document.getElementById("fortuneBad");
    const color = document.getElementById("fortuneColor");
    const num = document.getElementById("fortuneNum");
    const task = document.getElementById("fortuneTask");

    if (tier) tier.textContent = f.tier;
    if (poem) poem.textContent = `“${f.poem}”`;
    if (good) good.textContent = f.good;
    if (bad) bad.textContent = f.bad;
    if (color) color.textContent = f.color;
    if (num) num.textContent = f.num;
    if (task) task.textContent = f.task;

    if (tubeWrap) tubeWrap.classList.add("hidden");
    if (resultCard) {
      resultCard.style.display = "block";
      resultCard.style.animation = "none";
      void resultCard.offsetWidth;
      resultCard.style.animation = "";
    }
  }

  function updateFortuneEntry() {
    if (!entrySub) return;
    if (isFortuneDrawnToday()) {
      const f = getTodayFortune();
      entrySub.textContent = f
        ? `今日已抽：${f.tier} · 点击查看`
        : "今日已抽签";
    } else {
      entrySub.textContent = "今日签已备好 · 点击抽签";
    }
  }

  function showTubeStage() {
    if (tubeWrap) tubeWrap.classList.remove("hidden");
    if (resultCard) resultCard.style.display = "none";
    if (drawBtn) drawBtn.textContent = "摇一摇求签";
  }

  function showResultStage() {
    renderFortuneResult();
    if (drawBtn) drawBtn.textContent = "今日已抽 · 再摇一次";
  }

  function shakeAndDraw() {
    if (drawing) return;
    drawing = true;
    if (drawBtn) drawBtn.disabled = true;

    if (tubeWrap) tubeWrap.classList.remove("hidden");
    if (resultCard) resultCard.style.display = "none";
    if (drawBtn) drawBtn.textContent = "摇签中…";

    if (tube) {
      tube.classList.remove("shaking");
      void tube.offsetWidth;
      tube.classList.add("shaking");
    }

    if (navigator.vibrate) {
      try {
        navigator.vibrate([20, 40, 20]);
      } catch (e) {}
    }

    setTimeout(() => {
      markFortuneDrawnToday();
      renderFortuneResult();
      updateFortuneEntry();
      if (drawBtn) {
        drawBtn.disabled = false;
        drawBtn.textContent = "今日已抽 · 再摇一次";
      }
      drawing = false;
    }, 620);
  }

  function openFortuneModal() {
    if (!modal) return;
    modal.style.display = "flex";

    if (isFortuneDrawnToday()) {
      showResultStage();
    } else {
      showTubeStage();
    }
  }

  function closeFortuneModal() {
    if (!modal) return;
    modal.style.display = "none";
  }

  if (openBtn) openBtn.onclick = openFortuneModal;
  if (closeBtn) closeBtn.onclick = closeFortuneModal;
  if (drawBtn) drawBtn.onclick = shakeAndDraw;
  if (tube) {
    tube.onclick = () => {
      if (!drawing) shakeAndDraw();
    };
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeFortuneModal();
    });
  }

  window.renderFortuneEntry = updateFortuneEntry;
  updateFortuneEntry();
})();

/* -----------------------------------------------------
   23. 一键生成恋爱海报 / 截图卡
   ----------------------------------------------------- */
(function initPosterModule() {
  const modal = document.getElementById("posterModal");
  const openBtn = document.getElementById("openPosterBtn");
  const closeBtn = document.getElementById("closePosterBtn");
  const themeRow = document.getElementById("posterThemeRow");
  const previewImg = document.getElementById("posterPreviewImg");
  const canvas = document.getElementById("posterCanvas");
  const saveBtn = document.getElementById("posterSaveBtn");
  const refreshBtn = document.getElementById("posterRefreshBtn");
  const posterErr = document.getElementById("posterErr");

  if (!modal || !canvas || !previewImg) return;

  let selectedTheme =
    document.documentElement.getAttribute("data-theme") || "sweet";
  if (!POSTER_THEMES.some((t) => t.key === selectedTheme))
    selectedTheme = "sweet";

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawWrappedText(
    ctx,
    text,
    x,
    y,
    maxWidth,
    lineHeight,
    maxLines = 2,
  ) {
    const chars = Array.from(String(text || ""));
    let line = "";
    const lines = [];

    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = chars[i];
        if (lines.length >= maxLines) break;
      } else {
        line = test;
      }
    }
    if (line && lines.length < maxLines) {
      lines.push(line);
    }

    lines.forEach((ln, idx) => {
      let out = ln;
      if (
        idx === maxLines - 1 &&
        lines.length === maxLines &&
        chars.join("").length > lines.join("").length
      ) {
        out = out.slice(0, Math.max(0, out.length - 1)) + "…";
      }
      ctx.fillText(out, x, y + idx * lineHeight);
    });
  }

  function getPosterData() {
    const stats =
      typeof getCoupleStats === "function"
        ? getCoupleStats()
        : {
            rawDays: 0,
            togetherDays: 1,
            meetDays: null,
            sy: 2026,
            sm: 10,
            sd: 6,
          };

    const treeData =
      typeof getTreeGrowthData === "function" ? getTreeGrowthData() : null;

    const quote =
      typeof QUOTES !== "undefined" && QUOTES.length
        ? QUOTES[Math.abs(Math.floor(todayUTC() / DAY)) % QUOTES.length]
        : "今天也有好好喜欢你。";

    let fortune = null;
    if (
      typeof DAILY_FORTUNES !== "undefined" &&
      typeof hashDateStr === "function"
    ) {
      const seed = hashDateStr(localDateStr() + "|" + CONFIG.startDate);
      fortune = DAILY_FORTUNES[seed % DAILY_FORTUNES.length];
    }

    return {
      stats,
      treeData,
      quote,
      fortune,
      dateStr: localDateStr(),
    };
  }

  function drawPoster(themeKey) {
    const theme =
      POSTER_THEMES.find((t) => t.key === themeKey) || POSTER_THEMES[0];
    const data = getPosterData();
    const stats = data.stats;

    const W = 720;
    const H = 1080;
    canvas.width = W;
    canvas.height = H;

    const ctx = canvas.getContext("2d");

    // 背景渐变
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, theme.bgFrom);
    bgGrad.addColorStop(0.5, theme.bgMid);
    bgGrad.addColorStop(1, theme.bgTo);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 柔光圆形装饰
    const glow1 = ctx.createRadialGradient(120, 120, 10, 120, 120, 260);
    glow1.addColorStop(0, theme.accentFrom + "55");
    glow1.addColorStop(1, "transparent");
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    const glow2 = ctx.createRadialGradient(
      W - 90,
      H - 160,
      10,
      W - 90,
      H - 160,
      280,
    );
    glow2.addColorStop(0, theme.accentTo + "45");
    glow2.addColorStop(1, "transparent");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    // 角落小星星
    ctx.font = "28px sans-serif";
    ctx.globalAlpha = 0.85;
    ctx.fillText("✦", 62, 92);
    ctx.fillText("✧", W - 98, 128);
    ctx.fillText("✨", W - 110, H - 76);
    ctx.globalAlpha = 1;

    // 顶部小标签
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // 双人小徽章
    ctx.font =
      '600 22px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillStyle = theme.sub;
    ctx.fillText("姐姐  💗  乖乖", W / 2, 148);

    // 标题
    ctx.font =
      '800 46px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillStyle = theme.text;
    ctx.fillText("我们已经在一起", W / 2, 214);

    // 大数字（渐变文字）
    const daysNum = stats.rawDays >= 0 ? stats.togetherDays : -stats.rawDays;
    const numGrad = ctx.createLinearGradient(
      W / 2 - 160,
      250,
      W / 2 + 160,
      470,
    );
    numGrad.addColorStop(0, theme.accentFrom);
    numGrad.addColorStop(1, theme.accentTo);

    ctx.font =
      '900 190px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillStyle = numGrad;
    ctx.fillText(String(daysNum), W / 2, 356);

    // 单位
    ctx.font =
      '700 40px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillStyle = theme.accentFrom;
    ctx.fillText("天", W / 2, 468);

    // 日期行
    ctx.font =
      '600 22px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillStyle = theme.sub;
    ctx.fillText(`始于 ${stats.sy}年${stats.sm}月${stats.sd}日`, W / 2, 516);

    if (stats.meetDays !== null && stats.meetDays > 0) {
      ctx.fillText(`认识第 ${stats.meetDays} 天`, W / 2, 552);
    }

    // 中间信息卡
    const cardX = 66;
    const cardY = 598;
    const cardW = W - 132;
    const cardH = 268;

    roundRect(ctx, cardX, cardY, cardW, cardH, 32);
    ctx.fillStyle = theme.cardBg;
    ctx.fill();
    ctx.strokeStyle = theme.cardBorder;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    let rowY = cardY + 48;

    // 小树等级
    if (data.treeData && data.treeData.currentLevel) {
      const lv = data.treeData.currentLevel;
      ctx.font =
        '700 24px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillStyle = theme.text;
      ctx.fillText(
        `🌱 恋爱小树  Lv.${lv.level} · ${lv.name}`,
        cardX + 28,
        rowY,
      );
      rowY += 44;
    }

    // 今日运势
    if (data.fortune) {
      ctx.font =
        '700 23px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillStyle = theme.accentFrom;
      ctx.fillText(`🎐 今日签：${data.fortune.tier}`, cardX + 28, rowY);
      rowY += 38;

      ctx.font =
        '600 20px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillStyle = theme.sub;
      drawWrappedText(
        ctx,
        `“${data.fortune.poem}”`,
        cardX + 28,
        rowY,
        cardW - 56,
        28,
        2,
      );
      rowY += 64;
    } else {
      rowY += 6;
    }

    // 今日情话
    ctx.font =
      '700 20px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillStyle = theme.accentTo;
    ctx.fillText("💌 今日情话", cardX + 28, rowY);
    rowY += 32;

    ctx.font =
      '600 20px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillStyle = theme.text;
    drawWrappedText(
      ctx,
      `“${data.quote}”`,
      cardX + 28,
      rowY,
      cardW - 56,
      28,
      2,
    );

    // 底部日期与落款
    ctx.textAlign = "center";
    ctx.font =
      '700 22px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillStyle = theme.accentFrom;
    ctx.fillText("世界正中，刚好是你", W / 2, 926);

    ctx.font =
      '600 18px -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillStyle = theme.sub;
    ctx.fillText(`${data.dateStr} · Made with 💕`, W / 2, 966);

    // 生成预览图
    const dataUrl = canvas.toDataURL("image/png");
    previewImg.src = dataUrl;
    previewImg.dataset.posterUrl = dataUrl;

    // 重置下载按钮
    if (saveBtn) {
      saveBtn.disabled = false;
    }
    if (posterErr) posterErr.style.display = "none";
  }

  function renderPosterThemeChips() {
    if (!themeRow) return;
    themeRow.innerHTML = POSTER_THEMES.map(
      (t) => `
      <button class="poster-theme-chip ${t.key === selectedTheme ? "active" : ""}" data-poster-theme="${t.key}">
        ${t.emoji} ${t.name}
      </button>
    `,
    ).join("");

    themeRow.querySelectorAll("[data-poster-theme]").forEach((btn) => {
      btn.onclick = () => {
        selectedTheme = btn.dataset.posterTheme;
        renderPosterThemeChips();
        drawPoster(selectedTheme);
      };
    });
  }

  function openPosterModal() {
    if (!modal) return;
    modal.style.display = "flex";

    if (!themeRow.children.length) {
      renderPosterThemeChips();
    }

    // 首次打开或者切主题后
    setTimeout(() => {
      drawPoster(selectedTheme);
    }, 40);
  }

  function closePosterModal() {
    if (modal) modal.style.display = "none";
  }

  function savePoster() {
    try {
      const url = previewImg.dataset.posterUrl || canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `我们在一起-海报-${localDateStr()}.png`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 600);
    } catch (e) {
      if (posterErr) {
        posterErr.style.display = "block";
        posterErr.textContent = "保存失败，请长按图片手动保存";
      }
    }
  }

  if (openBtn)
    openBtn.onclick = () => {
      if (typeof loadMoods === "function" && LOGGED_IN) {
        /* 可选：刷新数据 */
      }
      openPosterModal();
    };

  if (closeBtn) closeBtn.onclick = closePosterModal;
  if (saveBtn) saveBtn.onclick = savePoster;
  if (refreshBtn) refreshBtn.onclick = () => drawPoster(selectedTheme);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePosterModal();
  });

  // 若主题变化时弹窗开着，同步一下海报默认主题
  const observer = new MutationObserver(() => {
    const cur = document.documentElement.getAttribute("data-theme") || "sweet";
    if (POSTER_THEMES.some((t) => t.key === cur)) {
      selectedTheme = cur;
      if (modal.style.display === "flex") {
        renderPosterThemeChips();
        drawPoster(selectedTheme);
      }
    }
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
})();

/* -----------------------------------------------------
   24. 时间胶囊 / 给未来的信
   ----------------------------------------------------- */
(function initLetterModule() {
  let latestLetters = [];
  let letterReqSeq = 0;
  let letterLastSyncAt = 0;
  let openedLetterIds = new Set();
  let letterWriting = false;

  const modal = document.getElementById("letterModal");
  const openBtn = document.getElementById("openLetterBtn");
  const closeBtn = document.getElementById("closeLetterBtn");
  const toggleWriteBtn = document.getElementById("toggleWriteLetterBtn");
  const formEl = document.getElementById("letterForm");
  const titleInput = document.getElementById("letterTitleInput");
  const dateInput = document.getElementById("letterDateInput");
  const quickRow = document.getElementById("letterQuickRow");
  const contentInput = document.getElementById("letterContentInput");
  const submitBtn = document.getElementById("letterSubmitBtn");
  const listEl = document.getElementById("letterList");
  const errEl = document.getElementById("letterErr");
  const entrySub = document.getElementById("letterEntrySub");
  const modalSub = document.getElementById("letterModalSub");

  if (!listEl) return;

  function setErr(msg) {
    if (!errEl) return;
    if (!msg) {
      errEl.style.display = "none";
      errEl.textContent = "";
    } else {
      errEl.style.display = "block";
      errEl.textContent = msg;
    }
  }

  function getDaysRemaining(unlockDateStr) {
    return diffDays(todayUTC(), toUTC(unlockDateStr));
  }

  function isUnlocked(letter) {
    return getDaysRemaining(letter.unlock_date) <= 0;
  }

  function getDefaultUnlockDate(days = 30) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return localDateStr(d);
  }

  function setUnlockDateByDays(days) {
    if (dateInput) dateInput.value = getDefaultUnlockDate(days);
  }

  function setUnlockDateAnniversary() {
    const stats = getCoupleStats();
    const now = new Date();
    const y = now.getFullYear();
    const startY = stats.sy;
    const targetY = y >= startY ? y : startY;
    const m = stats.sm;
    const d = stats.sd;
    const candidate = new Date(targetY, m - 1, d);
    if (candidate <= now) candidate.setFullYear(targetY + 1);
    if (dateInput) dateInput.value = localDateStr(candidate);
  }

  function resetLetterForm() {
    if (titleInput) titleInput.value = "";
    if (contentInput) contentInput.value = "";
    if (dateInput) dateInput.value = getDefaultUnlockDate(30);
    letterWriting = false;
    if (formEl) formEl.style.display = "none";
    if (toggleWriteBtn) toggleWriteBtn.textContent = "✍️ 写信";
    setErr("");
  }

  function renderQuickButtons() {
    if (!quickRow) return;
    quickRow.innerHTML = LETTER_QUICK_BUTTONS.map(
      (btn, idx) => `
      <button type="button" class="mini-btn" data-letter-quick="${idx}">${esc(btn.label)}</button>
    `,
    ).join("");

    quickRow.querySelectorAll("[data-letter-quick]").forEach((el) => {
      el.onclick = () => {
        const idx = Number(el.dataset.letterQuick);
        const cfg = LETTER_QUICK_BUTTONS[idx];
        if (!cfg) return;
        if (cfg.special === "anniversary") {
          setUnlockDateAnniversary();
        } else {
          setUnlockDateByDays(cfg.days);
        }
      };
    });
  }

  function updateLetterEntry() {
    if (!entrySub) return;
    const locked = latestLetters.filter((l) => !isUnlocked(l)).length;
    const unlocked = latestLetters.filter((l) => isUnlocked(l)).length;

    if (!latestLetters.length) {
      entrySub.textContent = "还没有信，写一封给未来吧";
    } else if (locked > 0) {
      entrySub.textContent = `锁着 ${locked} 封 · 已解锁 ${unlocked} 封`;
    } else {
      entrySub.textContent = `已解锁 ${unlocked} 封 · 点击查看`;
    }
  }

  function renderLetterList() {
    if (!listEl) return;

    if (modalSub) {
      const locked = latestLetters.filter((l) => !isUnlocked(l)).length;
      const unlocked = latestLetters.filter((l) => isUnlocked(l)).length;
      modalSub.textContent = `共 ${latestLetters.length} 封 · 锁着 ${locked} 封 · 已解锁 ${unlocked} 封`;
    }

    if (!latestLetters.length) {
      listEl.innerHTML =
        '<div class="letter-empty">还没有信，点右上角「✍️ 写信」封存一封给未来的信吧 💌</div>';
      return;
    }

    const lockedList = latestLetters
      .filter((l) => !isUnlocked(l))
      .sort((a, b) => toUTC(a.unlock_date) - toUTC(b.unlock_date));

    const unlockedList = latestLetters
      .filter((l) => isUnlocked(l))
      .sort((a, b) => toUTC(b.unlock_date) - toUTC(a.unlock_date));

    const sorted = [...lockedList, ...unlockedList];

    listEl.innerHTML = sorted
      .map((l) => {
        const unlocked = isUnlocked(l);
        const remain = getDaysRemaining(l.unlock_date);
        const authorLabel = roleLabel(l.author);
        const isOpenedNow = openedLetterIds.has(l.id) || !!l.opened_at;

        if (!unlocked) {
          const tip =
            LETTER_LOCK_TIPS[
              Math.abs(hashDateStr(String(l.id) + l.unlock_date)) %
                LETTER_LOCK_TIPS.length
            ];
          return `
          <div class="letter-item locked" data-letter-id="${l.id}">
            <div class="letter-head">
              <div class="letter-from">
                <span class="l-icon">🔒</span>
                <span>来自${esc(authorLabel)}的信</span>
              </div>
              <span class="letter-badge">还有 ${remain} 天</span>
            </div>
            <div class="letter-sub">将于 ${esc(l.unlock_date)} 解锁 · ${esc(tip)}</div>
          </div>
        `;
        }

        const badgeText = isOpenedNow ? "已读" : "已解锁";
        const badgeCls = isOpenedNow ? "read" : "unlocked";
        const icon = isOpenedNow ? "📖" : "✉️";

        let paperHtml = "";
        if (openedLetterIds.has(l.id)) {
          paperHtml = `
          <div class="letter-paper">
            <div class="letter-paper-title">${esc(l.title || "给未来的信")}</div>
            <div class="letter-paper-content">${esc(l.content)}</div>
            <div class="letter-paper-foot">
              —— ${esc(authorLabel)}<br>
              封存于 ${fmtDateCN(l.created_at)} · 解锁于 ${esc(l.unlock_date)}
            </div>
          </div>
        `;
        }

        return `
        <div class="letter-item ${openedLetterIds.has(l.id) ? "opened" : ""}" data-letter-id="${l.id}">
          <div class="letter-head">
            <div class="letter-from">
              <span class="l-icon">${icon}</span>
              <span>来自${esc(authorLabel)} · ${esc(l.title || "给未来的信")}</span>
            </div>
            <span class="letter-badge ${badgeCls}">${badgeText}</span>
          </div>
          <div class="letter-sub">解锁于 ${esc(l.unlock_date)}${l.opened_at ? ` · 首次打开 ${fmtDateCN(l.opened_at)}` : ""}</div>
          ${paperHtml}
          ${openedLetterIds.has(l.id) ? "" : `<button class="btn letter-open-btn" type="button" data-letter-open="${l.id}">拆开信封 💌</button>`}
          <button class="letter-del" type="button" data-letter-del="${l.id}">删除</button>
        </div>
      `;
      })
      .join("");

    listEl.querySelectorAll("[data-letter-open]").forEach((btn) => {
      btn.onclick = async () => {
        const id = btn.dataset.letterOpen;
        const letter = latestLetters.find((x) => String(x.id) === String(id));
        if (!letter) return;

        openedLetterIds.add(letter.id);
        renderLetterList();

        if (!letter.opened_at) {
          try {
            await sb("letters", {
              method: "PATCH",
              query: `?id=eq.${id}`,
              body: { opened_at: new Date().toISOString() },
              prefer: "return=minimal",
            });
            letter.opened_at = new Date().toISOString();
          } catch (e) {}
        }

        if (navigator.vibrate) {
          try {
            navigator.vibrate([20, 30, 20]);
          } catch (e) {}
        }
      };
    });

    listEl.querySelectorAll("[data-letter-del]").forEach((btn) => {
      btn.onclick = async () => {
        const id = btn.dataset.letterDel;
        setErr("");
        try {
          await sb("letters", {
            method: "DELETE",
            query: `?id=eq.${id}`,
            prefer: "return=minimal",
          });
          openedLetterIds.delete(Number(id));
          await loadLetters({ force: true });
        } catch (e) {
          setErr("删除失败：" + e.message);
        }
      };
    });
  }

  async function loadLetters({ force = false } = {}) {
    if (!LOGGED_IN) return;

    const now = Date.now();
    if (!force && now - letterLastSyncAt < 1500) return;
    letterLastSyncAt = now;

    const seq = ++letterReqSeq;
    const roleAtLoad = ME;

    try {
      const data = await sb("letters", {
        query: "?select=*&order=unlock_date.asc",
      });
      if (seq !== letterReqSeq || roleAtLoad !== ME || !LOGGED_IN) return;

      latestLetters = data || [];
      updateLetterEntry();
      renderLetterList();
    } catch (e) {
      setErr("加载信件失败：" + e.message);
      updateLetterEntry();
    }
  }

  async function submitLetter() {
    const title = (titleInput && titleInput.value.trim()) || "给未来的信";
    const content = contentInput ? contentInput.value.trim() : "";
    const unlockDate = dateInput ? dateInput.value : "";

    setErr("");

    if (!content) {
      setErr("信的内容不能为空哦");
      return;
    }
    if (!unlockDate) {
      setErr("请选择解锁日期");
      return;
    }

    const remain = getDaysRemaining(unlockDate);
    if (remain < 0) {
      setErr("解锁日期不能早于今天");
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "封存中…";
    }

    try {
      await sb("letters", {
        method: "POST",
        body: {
          author: ME,
          title,
          content,
          unlock_date: unlockDate,
        },
        prefer: "return=minimal",
      });

      resetLetterForm();
      await loadLetters({ force: true });

      if (navigator.vibrate) {
        try {
          navigator.vibrate([30, 40, 30]);
        } catch (e) {}
      }
    } catch (e) {
      setErr("封存失败：" + e.message);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "封存这封信 ✨";
      }
    }
  }

  function toggleLetterForm() {
    letterWriting = !letterWriting;
    if (formEl) {
      formEl.style.display = letterWriting ? "flex" : "none";
    }
    if (toggleWriteBtn) {
      toggleWriteBtn.textContent = letterWriting ? "收起" : "✍️ 写信";
    }
    if (letterWriting) {
      if (dateInput && !dateInput.value) {
        dateInput.value = getDefaultUnlockDate(30);
      }
      if (titleInput && !titleInput.value) {
        const target = ME === "我" ? "给未来的乖乖" : "给未来的姐姐";
        titleInput.placeholder = `信的主题，如：${target}`;
      }
    }
  }

  function openLetterModal() {
    if (!modal) return;
    modal.style.display = "flex";
    setErr("");
    if (!dateInput || !dateInput.value) {
      if (dateInput) dateInput.value = getDefaultUnlockDate(30);
    }
    renderLetterList();
    loadLetters({ force: true });
  }

  function closeLetterModal() {
    if (modal) modal.style.display = "none";
  }

  function resetLetterStateOnSwitch() {
    letterReqSeq++;
    letterLastSyncAt = 0;
    openedLetterIds.clear();
    resetLetterForm();
    updateLetterEntry();
  }

  // 事件
  if (openBtn) openBtn.onclick = openLetterModal;
  if (closeBtn) closeBtn.onclick = closeLetterModal;
  if (toggleWriteBtn) toggleWriteBtn.onclick = toggleLetterForm;
  if (submitBtn) submitBtn.onclick = submitLetter;

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLetterModal();
    });
  }

  renderQuickButtons();
  if (dateInput) dateInput.value = getDefaultUnlockDate(30);

  window.initLetterFeature = () => {
    resetLetterForm();
    updateLetterEntry();
    loadLetters({ force: true });
  };
  window.resetLetterStateOnSwitch = resetLetterStateOnSwitch;
  window.loadLetters = loadLetters;
})();

/* -----------------------------------------------------
   14. 启动初始化 & Service Worker
   ----------------------------------------------------- */
if (LOGGED_IN) {
  enterApp();
} else {
  showGate();
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js", {
        updateViaCache: "none",
      })
      .then((reg) => {
        reg.update().catch(() => {});
      })
      .catch((err) => {
        console.warn("Service Worker 注册失败:", err);
      });
  });
}
