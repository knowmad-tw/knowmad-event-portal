/* ============================================================
   活動報名中心：前台（首頁、報名表）與後台（admin/）共用（2026-12-09 取代 Google 表單）
   ------------------------------------------------------------
   資料存在 knowmad-ai-center 的 Firestore：
   - event_portal_events/{eventId}：前台活動卡片、報名開關（公開讀、員工寫）
   - event_signups/{id}：報名資料
       報名表（不登入）：只能新增，欄位照 firestore.rules 寫死，該場 signupOpen 要是 true；
       id = sha256(eventId|email 小寫)，同一人同一場再送一次會被擋 → 當成「已經收過」。
       後台（公司帳號）：讀、改狀態與備註、手動加潛在參加者（id m-xxxx）、匯入 Google 表單 CSV。
   rules 正本在 AI 中心 repo 的 firestore.rules（event_portal_events／event_signups 那兩段），兩邊欄位要一起改；
   測試矩陣：AI 中心 scripts/check-event-signups-rules.cjs。
   ============================================================ */
import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js';
import {
  getFirestore, doc, setDoc, getDoc, getDocs, updateDoc, deleteDoc, collection, query, where, serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js';

/* 跟 knowmad-auth.js 同一組（全站共用，不要改） */
const firebaseConfig = {
  apiKey: 'AIzaSyDf46CTh4EyIfq71o9IEzVnNthWzrScGYA',
  authDomain: 'knowmad-ai-center.firebaseapp.com',
  projectId: 'knowmad-ai-center',
  storageBucket: 'knowmad-ai-center.firebasestorage.app',
  messagingSenderId: '835357315567',
  appId: '1:835357315567:web:324f109097fa5519fb261a',
};
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const db = getFirestore(app);
const COL = 'event_signups';

export const EVENT = { id: 'claude-code-coaching', title: '意願調查：Claude Code AI 陪跑課' };

/* ── 活動（前台卡片） ── */
const EV_COL = 'event_portal_events';
export const EVENT_STATUS = [
  { k: 'upcoming', label: '即將公告', where: 'upcoming' },
  { k: 'survey', label: '收集意願中', where: 'upcoming' },
  { k: 'open', label: '報名中', where: 'upcoming' },
  { k: 'full', label: '已額滿', where: 'upcoming' },
  { k: 'ended', label: '已結束', where: 'past' },
];
export const EVENT_TAGS = ['意願調查', '營隊', '工作坊', '講座', '線上直播', '社群聚會'];

/* 資料庫還沒有任何活動時，前台照這份顯示（也是後台「建立預設活動」的內容） */
export const DEFAULT_EVENTS = [{
  id: 'claude-code-coaching',
  title: '意願調查：Claude Code AI 陪跑課',
  tag: '意願調查',
  status: 'ended',          // 2026-12-14 結束：填過的人已加進實戰課名單
  signupOpen: false,
  summary: '帶一小群人直接升級進入「高階 AI 工作流程」，全日實體手把手。先留下資料，開課時第一個通知你。',
  dateText: '依大家的回覆安排',
  placeText: '台北（實體）',
  link: 'forms/audience-survey.html',
  linkLabel: '留下資料',
  sort: 10,
}];

/* 職場 AI Agent 實戰課第一梯（12-13 從「AI Agent 營隊・體驗班」改名）（2027/1/16）：只收名字＋Email，繳費走轉帳（後台記「已繳費」）
   capacity／fee／seatsTaken 存在活動文件上；seatsTaken 是後台算好寫回的「已錄取人數」，前台只看得到數字、看不到人 */
export const CAMP = {
  id: 'ai-agent-camp-01',
  title: '職場 AI Agent 實戰課（第一梯）',
  tag: '工作坊',
  status: 'open',
  signupOpen: true,
  summary: '小班陪跑的入門班，一天做出你自己的 AI Agent。十五堂課從 Claude Cowork 開始，再進終端機用 Claude Code，最後用 GitHub 存檔；講師彭其捷整天在現場。',
  dateText: '預計 2027 年 1 月',  // 簡易版期間；正式頁上線、日期確定再改
  placeText: '台北（實體，場地待定）',
  link: 'events/ai-agent-camp-simple.html',  // 簡易版：正式頁上線改回 events/ai-agent-camp.html（資料庫 link 也要改）
  linkLabel: '看介紹、報名',
  capacity: 10,
  fee: 2500,
  seatsTaken: 0,
  sort: 5,
};

/** 連結只收站內頁面與 https，擋掉 javascript: 之類 */
export const safeLink = (u) => /^(https:\/\/|forms\/|events\/|#)/.test(u || '') ? u : '';

export async function listEvents() {
  const snap = await getDocs(collection(db, EV_COL));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.sort ?? 99) - (b.sort ?? 99));
}
export async function getEvent(id) {
  const s = await getDoc(doc(db, EV_COL, id));
  return s.exists() ? { id: s.id, ...s.data() } : null;
}
export async function saveEvent(id, data) {
  await setDoc(doc(db, EV_COL, id), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}
export async function removeEvent(id) {
  await deleteDoc(doc(db, EV_COL, id));
}

/* AI 使用等級 L1–L10（彭其捷課堂投票用的那一套） */
export const LEVELS = [
  '我今天第一次用',
  '曾經用過 1～5 次',
  '每週好像都會想到要用',
  '每天、甚至每小時都在用',
  '公司沒提供，我也願意每月付費用 AI',
  '用過 Claude Cowork、Claude Code 這類工具',
  '串接過 LLM 的 API',
  '用過 Claude Code 這類 CLI 工具',
  '做過 LLM 應用服務',
  '有能力／經驗建置 LLM Loop Engineering',
];

export const CITIES = [
  '台北市', '新北市', '基隆市', '桃園市', '新竹市', '新竹縣', '苗栗縣', '台中市', '彰化縣', '南投縣', '雲林縣',
  '嘉義市', '嘉義縣', '台南市', '高雄市', '屏東縣', '宜蘭縣', '花蓮縣', '台東縣', '澎湖縣', '金門縣', '連江縣', '海外',
];

export const SOURCES = ['知識遊牧 IG', '彭其捷個人臉書', '彭其捷老師上課時聽到的', '朋友介紹', '其他'];

/* 名單頁的狀態（潛在 → 邀請 → 有興趣 → 確定 → 出席） */
export const STATUSES = [
  { k: 'prospect', label: '潛在', color: '#8a8f98' },
  { k: 'invited', label: '已邀請', color: '#6A9BB7' },
  { k: 'interested', label: '已填表', color: '#146C94' },
  { k: 'confirmed', label: '確定參加', color: '#233363' },
  { k: 'waitlist', label: '候補', color: '#b7791f' },
  { k: 'attended', label: '已出席', color: '#2e7d4f' },
  { k: 'declined', label: '這次不行', color: '#C63F31' },
];

export async function signupId(eventId, email) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${eventId}|${email.trim().toLowerCase()}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** 報名表送出。回傳 'ok'，或 'exists'（同一個 Email 已經填過）。其他錯誤往外丟。 */
export async function saveSignup(id, data) {
  try {
    await setDoc(doc(db, COL, id), { ...data, createdAt: serverTimestamp() });
    return 'ok';
  } catch (err) {
    // 文件已存在時，setDoc 會變成 update，rules 不准 → permission-denied；欄位前端已驗過，所以當成已填過
    if (err && err.code === 'permission-denied') return 'exists';
    throw err;
  }
}

/* ── 以下只有後台（公司帳號登入）用 ── */
export async function listSignups(eventId) {
  const ref = collection(db, COL);
  const snap = await getDocs(eventId ? query(ref, where('eventId', '==', eventId)) : ref);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
export function newManualId() {
  const a = new Uint8Array(8); crypto.getRandomValues(a);
  return 'm-' + [...a].map((b) => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('');
}
export async function putSignup(id, data) {
  await setDoc(doc(db, COL, id), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}
export async function patchSignup(id, data) {
  await updateDoc(doc(db, COL, id), { ...data, updatedAt: serverTimestamp() });
}
export async function removeSignup(id) {
  await deleteDoc(doc(db, COL, id));
}
