/* =====================================================
   utils.js
   农历换算、日期工具、格式化、下载等通用函数
   依赖 config.js 里的 DAY / lunarInfo / CN_MONTHS / CN_DAYS / ROLE_LABELS
   ===================================================== */

/* ---------- 农历换算 ---------- */
function leapMonth(y){ return lunarInfo[y - 1900] & 0xf; }

function leapDays(y){
  return leapMonth(y) ? ((lunarInfo[y - 1900] & 0x10000) ? 30 : 29) : 0;
}

function monthDays(y, m){
  return (lunarInfo[y - 1900] & (0x10000 >> m)) ? 30 : 29;
}

function lYearDays(y){
  let s = 348;
  for(let i = 0x8000; i > 0x8; i >>= 1){
    s += (lunarInfo[y - 1900] & i) ? 1 : 0;
  }
  return s + leapDays(y);
}

function lunar2solar(y, m, d, isLeap = false){
  let offset = 0;
  for(let i = 1900; i < y; i++) offset += lYearDays(i);

  const leap = leapMonth(y);
  for(let i = 1; i < m; i++){
    offset += monthDays(y, i);
    if(leap === i) offset += leapDays(y);
  }

  if(isLeap && leap === m) offset += monthDays(y, m);
  offset += Math.min(d, monthDays(y, m)) - 1;

  const dt = new Date(Date.UTC(1900, 0, 31) + offset * DAY);
  return {
    y: dt.getUTCFullYear(),
    m: dt.getUTCMonth() + 1,
    d: dt.getUTCDate()
  };
}

/* ---------- 日期工具 ---------- */
function toUTC(str){
  const [y, m, d] = str.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function todayUTC(){
  const n = new Date();
  return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
}

function diffDays(a, b){
  return Math.round((b - a) / DAY);
}

function nextOccurrence(str){
  const [, m, d] = str.split('-').map(Number);
  const y = new Date().getFullYear();
  let t = Date.UTC(y, m - 1, d);
  if(t < todayUTC()) t = Date.UTC(y + 1, m - 1, d);
  return t;
}

function nextLunarOccurrence(month, day, isLeap){
  const today = todayUTC();
  const sy = new Date().getFullYear();

  for(let i = 0; i < 3; i++){
    try{
      const s = lunar2solar(sy + i, month, day, !!isLeap);
      const t = Date.UTC(s.y, s.m - 1, s.d);
      if(t >= today) return t;
    }catch(e){}
  }
  return null;
}

function pad2(n){
  return String(n).padStart(2, '0');
}

function localDateStr(d = new Date()){
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function utcToDateStr(utc){
  const d = new Date(utc);
  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}

function fmtTime(iso){
  const d = new Date(iso);
  return `${d.getMonth() + 1}月${d.getDate()}日 ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function fmtDateCN(iso){
  const d = new Date(iso);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

function fmtDateTimeCN(iso){
  const d = new Date(iso);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

/* ---------- 通用小工具 ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

function truncateText(s, max = 36){
  const str = String(s ?? '');
  return str.length > max ? str.slice(0, max) + '…' : str;
}

function downloadFile(filename, content, mime){
  const blob = new Blob([content], { type: mime + ';charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    a.remove();
  }, 1000);
}

function roleLabel(role){
  return ROLE_LABELS[role] || role;
}

function hashDateStr(str){
  let h = 2166136261;
  for(let i = 0; i < str.length; i++){
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/* 获取在一起 / 认识天数等基础数据 */
function getCoupleStats(){
  const today = todayUTC();
  const [sy, sm, sd] = CONFIG.startDate.split('-').map(Number);

  const rawDays = diffDays(toUTC(CONFIG.startDate), today);
  const togetherDays = rawDays + (CONFIG.countTodayAsFirstDay ? 1 : 0);

  let meetRaw = null;
  let meetDays = null;

  if(CONFIG.meetDate){
    const [my, mm, md] = CONFIG.meetDate.split('-').map(Number);
    meetRaw = diffDays(toUTC(CONFIG.meetDate), today);
    meetDays = meetRaw + (CONFIG.countTodayAsFirstDay ? 1 : 0);
  }

  return { today, sy, sm, sd, rawDays, togetherDays, meetRaw, meetDays };
}