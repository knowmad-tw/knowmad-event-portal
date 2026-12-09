/* ============================================================
   knowmad-auth.js — knowmad-tw.github.io 全站共用登入模組
   v1.3.0 — 加 resetPassword()／changePassword()，登入畫面加「忘記密碼？」
   v1.1.0 — 登入畫面改為原地顯示，不再導轉到 AI 中心
   ------------------------------------------------------------
   純瀏覽器 ES module，不需要 npm、不需要 build step。
   直接放進專案根目錄，用 <script type="module"> 引入即可。

   為什麼能跨專案共用登入：
     Firebase Auth 的 session 是 "single host origin" —— 存在瀏覽器的
     IndexedDB（firebaseLocalStorageDb）裡，作用域是 origin，不含路徑。
     knowmad-tw.github.io/a/ 與 knowmad-tw.github.io/b/ 是同一個 origin，
     所以只要用同一組 firebaseConfig，登入狀態就自動互通。

   ⚠ 這是「介面上的登入」，不是存取控制。
     GitHub Pages 上的靜態檔（.md、.json、圖片）任何人知道網址就能直接
     下載，Firebase 擋不住。詳見 FIREBASE-AUTH.md 的「這擋不住什麼」。
   ============================================================ */

import { initializeApp, getApps }
  from 'https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js';
import {
  getAuth,
  connectAuthEmulator,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword,
  signOut,
} from 'https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js';

/* ============================================================
   1. 專案設定 —— 所有站台必須完全一致
   ------------------------------------------------------------
   換一組 apiKey 就等於換一個 session 空間，登入不會互通。
   apiKey 公開是 Firebase 的正常設計，不是外洩。
   ============================================================ */
export const firebaseConfig = {
  apiKey: 'AIzaSyDf46CTh4EyIfq71o9IEzVnNthWzrScGYA',
  authDomain: 'knowmad-ai-center.firebaseapp.com',
  projectId: 'knowmad-ai-center',
  storageBucket: 'knowmad-ai-center.firebasestorage.app',
  messagingSenderId: '835357315567',
  appId: '1:835357315567:web:324f109097fa5519fb261a',
  // Analytics 用；本模組不載入 Analytics，留著只是讓設定完整
  measurementId: 'G-XG25VWLW90',
};

/**
 * 站名，會顯示在登入畫面上。
 * 各站台載入本模組前可用 window.KNOWMAD_SITE_NAME 覆寫。
 */
const SITE_NAME =
  (typeof window !== 'undefined' && window.KNOWMAD_SITE_NAME) || '';

/** 登入畫面上的 logo（可用 window.KNOWMAD_LOGO_URL 覆寫；空字串則不顯示） */
const LOGO_URL =
  (typeof window !== 'undefined' && window.KNOWMAD_LOGO_URL) || '';

/* ============================================================
   2. 初始化
   ============================================================ */
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

// 本機要接 Auth 模擬器時，在載入本模組「之前」設好這個全域變數：
//   <script>window.KNOWMAD_AUTH_EMULATOR = 'http://127.0.0.1:9099';</script>
//   <script type="module" src="./knowmad-auth.js"></script>
// 正式站不要設，就會連正式專案。
if (typeof window !== 'undefined' && window.KNOWMAD_AUTH_EMULATOR) {
  connectAuthEmulator(auth, window.KNOWMAD_AUTH_EMULATOR, { disableWarnings: true });
}

let currentUser = null;
let isReady = false;
const listeners = new Set();

/**
 * Firebase 是「非同步」從 IndexedDB 還原登入狀態的。
 * 頁面剛載入的第一個 tick，auth.currentUser 一定是 null，
 * 即使使用者其實已經登入 —— 這是最常見的坑。
 * 所以任何「未登入」的判斷都必須等 ready 之後才做。
 */
export const authReady = new Promise((resolve) => {
  onAuthStateChanged(auth, (user) => {
    currentUser = user;
    if (!isReady) {
      isReady = true;
      resolve(user);
    }
    listeners.forEach((fn) => fn(user));
  });
});

/* ============================================================
   3. 對外 API
   ============================================================ */

/** 目前使用者（未 ready 前一律是 null，不要拿來判斷未登入） */
export function getCurrentUser() {
  return currentUser;
}

/** 登入狀態是否已還原完成 */
export function ready() {
  return isReady;
}

/**
 * 監聽登入狀態變化。會在 ready 時先觸發一次，之後每次登入／登出再觸發。
 * 同一個 origin 的其他分頁登出時，這裡也會收到 —— 多分頁自動同步。
 * @param {(user: object|null) => void} fn
 * @returns {() => void} 取消監聽
 */
export function watchAuth(fn) {
  listeners.add(fn);
  if (isReady) fn(currentUser);
  return () => listeners.delete(fn);
}

/**
 * 帳密登入。
 * @returns {Promise<{ok: boolean, user?: object, error?: string}>}
 *          error 是可以直接顯示給使用者的中文訊息
 */
export async function login(email, password) {
  const value = (email || '').trim();

  if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return { ok: false, error: '輸入正確的email格式' };
  }
  if (!password) {
    return { ok: false, error: '這個是必填項' };
  }

  try {
    const cred = await signInWithEmailAndPassword(auth, value, password);
    return { ok: true, user: cred.user };
  } catch (err) {
    return { ok: false, error: authErrorMessage(err) };
  }
}

/**
 * 寄密碼重設信。
 *
 * ⚠ 不論這個 email 有沒有註冊過，一律回 { ok: true }。
 *   跟登入把 wrong-password / user-not-found 收斂成同一句是同樣的理由：
 *   不能讓人拿這個入口去試探「哪些 email 是工作室的帳號」。
 *
 * @returns {Promise<{ok: boolean, error?: string}>}
 */
export async function resetPassword(email) {
  const value = (email || '').trim();

  if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return { ok: false, error: '輸入正確的email格式' };
  }

  try {
    await sendPasswordResetEmail(auth, value);
    return { ok: true };
  } catch (err) {
    // 這兩個等於「這個 email 沒有帳號」—— 照樣回成功，不告訴對方
    if (err?.code === 'auth/user-not-found' || err?.code === 'auth/invalid-email') {
      return { ok: true };
    }
    return { ok: false, error: authErrorMessage(err, '寄送重設信') };
  }
}

/**
 * 已登入狀態下改密碼。
 *
 * Firebase 對 updatePassword 有「近期登入」的要求，隔一陣子沒重登會丟
 * auth/requires-recent-login。所以這裡一律先用舊密碼 reauthenticate 一次，
 * 順便也就達成了「改密碼要先驗舊密碼」這件事。
 *
 * @returns {Promise<{ok: boolean, error?: string}>}
 */
export async function changePassword(currentPassword, newPassword) {
  const user = currentUser;
  if (!user?.email) {
    return { ok: false, error: '尚未登入' };
  }
  if (!currentPassword) {
    return { ok: false, error: '請輸入目前的密碼' };
  }
  if ((newPassword || '').length < 6) {
    return { ok: false, error: '密碼至少要 6 個字元' };
  }
  if (newPassword === currentPassword) {
    return { ok: false, error: '新密碼跟目前的密碼一樣' };
  }

  try {
    const cred = EmailAuthProvider.credential(user.email, currentPassword);
    await reauthenticateWithCredential(user, cred);
  } catch (err) {
    // 這裡錯就是舊密碼打錯，講清楚是「目前的密碼」錯，不要跟新密碼混淆
    const code = err?.code || '';
    if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
      return { ok: false, error: '目前的密碼不正確' };
    }
    return { ok: false, error: authErrorMessage(err, '驗證密碼') };
  }

  try {
    await updatePassword(user, newPassword);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: authErrorMessage(err, '修改密碼') };
  }
}

/** 登出。同 origin 的其他分頁會透過 watchAuth 自動同步。 */
export async function logout() {
  await signOut(auth);
}

/** 後端回 401（token 過期等）時呼叫：重新載入以回到登入畫面 */
export function redirectToLogin() {
  location.reload();
}

/**
 * 整頁保護：未登入就「在本頁」顯示登入畫面，不跳轉到別的站。
 * 會自動等待 Firebase 還原狀態，不會誤判。
 *
 * 因為 Firebase session 同 origin 共用，在這裡登入之後，
 * knowmad.tw 底下其他站台也會自動變成已登入。
 *
 * @param {object} [opts]
 * @param {string} [opts.siteName]  顯示在登入畫面上的站名
 * @param {string} [opts.logoUrl]   登入畫面的 logo
 * @param {string} [opts.site]      網站代號（例如 travel）：開放給朋友帳號的網站要帶，沒帶就只有員工進得來
 * @returns {Promise<object>} 登入成功的 user
 */
/**
 * 帳號角色（2026-11-09）：核心準則「能登入公司的帳號，一律是站主手動配置的」。
 * 角色在登入憑證的 custom claims（AI 中心 scripts/accounts.mjs 設）：
 *   staff＝員工，全部網站可進；guest＝朋友，只能進 sites 列的網站。沒設角色的舊帳號視同員工。
 * @returns {Promise<{role: string, sites: string[]}>}
 */
export async function accessOf(user) {
  if (!user) return { role: '', sites: [] };
  const r = await user.getIdTokenResult();
  return { role: r.claims.role || 'staff', sites: Array.isArray(r.claims.sites) ? r.claims.sites : [] };
}

export async function requireAuth(opts = {}) {
  let user = await authReady;
  if (!user) {
    user = await showLoginGate({
      login,
      resetPassword,
      siteName: opts.siteName || SITE_NAME,
      logoUrl: opts.logoUrl || LOGO_URL,
    });
  }
  /* 朋友帳號只放行開給他的網站（opts.site）；其他網站停在「沒有權限」，不回傳 user */
  const acc = await accessOf(user);
  if (acc.role === 'guest' && !(opts.site && acc.sites.includes(opts.site))) {
    showNoAccess(user, opts.siteName || SITE_NAME);
    return new Promise(() => {});
  }
  return user;
}

function showNoAccess(user, siteName) {
  injectStyle();
  const el = document.createElement('div');
  el.className = 'kn-gate';
  const em = String(user.email || '').replace(/[<>&"]/g, '');
  el.innerHTML = `<div class="kn-gate-card"><h1>沒有開放這個網站</h1>
    <p class="kn-gate-sub"><b>${em}</b> 目前沒有「${String(siteName).replace(/[<>&"]/g, '')}」的權限。需要的話請找站主開通。</p>
    <button type="button" class="kn-gate-link" data-kn-out>登出換帳號</button></div>`;
  el.querySelector('[data-kn-out]').addEventListener('click', async () => { await logout(); location.reload(); });
  document.body.appendChild(el);
}

/* ============================================================
   4. 登入畫面（純 DOM，不依賴框架）
   ------------------------------------------------------------
   ⚠ 這段跟 knowmad-mail-frontend/src/login-gate.js 是同一份實作，
     要改請兩邊一起改，否則各站的登入畫面會長得不一樣。
   ============================================================ */
const STYLE_ID = 'knowmad-login-gate-style'

const CSS = `
.kn-gate {
  position: fixed; inset: 0; z-index: 2147483000;
  display: flex; align-items: center; justify-content: center;
  padding: 24px;
  background: #f7f8fa;
  font-family: "Noto Sans TC", "Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #202220;
}
.kn-gate * { box-sizing: border-box; }
.kn-gate-card {
  width: 100%; max-width: 380px;
  padding: 36px 32px 28px;
  background: #fff;
  border: 1px solid #e3e5e8;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(35, 51, 99, 0.08);
  text-align: center;
}
.kn-gate-logo { width: 56px; height: 56px; margin: 0 auto 16px; display: block; object-fit: contain; }
.kn-gate h1 { margin: 0 0 6px; font-size: 20px; font-weight: 700; letter-spacing: 0.01em; }
.kn-gate-sub { margin: 0 0 24px; font-size: 14px; color: #5a5a5a; line-height: 1.6; }
.kn-gate-field { margin-bottom: 14px; text-align: left; }
.kn-gate-field label { display: block; margin-bottom: 6px; font-size: 13px; font-weight: 500; color: #5a5a5a; }
.kn-gate input {
  width: 100%; padding: 10px 12px;
  font-family: inherit; font-size: 15px; color: #202220;
  background: #fff; border: 1px solid #d4d7dc; border-radius: 8px;
  transition: border-color 0.15s ease;
}
.kn-gate input:focus { outline: none; border-color: #233363; box-shadow: 0 0 0 3px rgba(35, 51, 99, 0.1); }
.kn-gate input:disabled { background: #f2f3f5; color: #8a8a8a; }
.kn-gate input.is-error { border-color: #c8322e; }
.kn-gate-aside { display: flex; justify-content: flex-end; margin-top: 6px; }
.kn-gate-link {
  padding: 0; border: 0; background: none; cursor: pointer;
  font-family: inherit; font-size: 12px; color: #233363;
  text-decoration: underline; text-underline-offset: 3px;
}
.kn-gate-link:hover:not(:disabled) { opacity: 0.7; }
.kn-gate-link:disabled { opacity: 0.45; cursor: default; }
.kn-gate-status { min-height: 20px; margin: 4px 0 12px; font-size: 13px; text-align: left; line-height: 1.5; }
.kn-gate-status.is-error { color: #c8322e; }
.kn-gate-status.is-ok { color: #1f7a44; }
.kn-gate-btn {
  width: 100%; padding: 11px 16px;
  font-family: inherit; font-size: 15px; font-weight: 500; color: #fff;
  background: #233363; border: 1px solid #233363; border-radius: 8px;
  cursor: pointer; transition: opacity 0.15s ease;
}
.kn-gate-btn:hover:not(:disabled) { opacity: 0.88; }
.kn-gate-btn:disabled { opacity: 0.55; cursor: default; }
.kn-gate-note {
  margin: 20px 0 0; padding-top: 16px;
  border-top: 1px solid #eceef1;
  font-size: 12px; color: #8a8a8a; line-height: 1.7;
}
`

function injectStyle() {
  if (document.getElementById(STYLE_ID)) return
  const el = document.createElement('style')
  el.id = STYLE_ID
  el.textContent = CSS
  document.head.appendChild(el)
}

/**
 * 顯示登入畫面，登入成功後移除自己並 resolve。
 *
 * @param {object}   opts
 * @param {function} opts.login   (email, password) => Promise<{ok, user?, error?}>
 * @param {function} [opts.resetPassword] (email) => Promise<{ok, error?}>；有給才顯示「忘記密碼？」
 * @param {string}   [opts.siteName]  顯示在標題下方的站名
 * @param {string}   [opts.logoUrl]   logo 圖片網址，沒有就不顯示
 * @returns {Promise<object>} 登入成功的 user
 */
function showLoginGate({ login, resetPassword, siteName = '', logoUrl = '' } = {}) {
  injectStyle()

  return new Promise((resolve) => {
    const gate = document.createElement('div')
    gate.className = 'kn-gate'
    gate.innerHTML = `
      <div class="kn-gate-card">
        ${logoUrl ? `<img class="kn-gate-logo" src="${logoUrl}" alt="">` : ''}
        <h1>知識遊牧工作室</h1>
        <p class="kn-gate-sub">
          ${siteName ? siteName + '<br>' : ''}請使用工作室帳號登入。
        </p>
        <form novalidate>
          <div class="kn-gate-field">
            <label for="kn-gate-email">Email</label>
            <input id="kn-gate-email" type="email" autocomplete="username"
                   placeholder="you@knowmad.tw" required>
          </div>
          <div class="kn-gate-field">
            <label for="kn-gate-pass">密碼</label>
            <input id="kn-gate-pass" type="password" autocomplete="current-password" required>
            ${resetPassword ? `
            <div class="kn-gate-aside">
              <button class="kn-gate-link" type="button">忘記密碼？</button>
            </div>` : ''}
          </div>
          <p class="kn-gate-status" role="status"></p>
          <button class="kn-gate-btn" type="submit">登入</button>
        </form>
        <p class="kn-gate-note">
          登入狀態由 knowmad.tw 底下所有站台共用 —
          在這裡登入後，其他站也會自動視為已登入。
        </p>
      </div>`

    document.body.appendChild(gate)

    const form = gate.querySelector('form')
    const emailEl = gate.querySelector('#kn-gate-email')
    const passEl = gate.querySelector('#kn-gate-pass')
    const statusEl = gate.querySelector('.kn-gate-status')
    const btn = gate.querySelector('.kn-gate-btn')
    const resetEl = gate.querySelector('.kn-gate-link')
    let busy = false

    emailEl.focus()

    function setStatus(msg, kind) {
      statusEl.textContent = msg
      statusEl.className = 'kn-gate-status' + (kind ? ` is-${kind}` : '')
    }

    function setBusy(v, label) {
      busy = v
      emailEl.disabled = passEl.disabled = btn.disabled = v
      if (resetEl) resetEl.disabled = v
      btn.textContent = v ? (label || '登入中…') : '登入'
    }

    if (resetEl) {
      resetEl.addEventListener('click', async () => {
        if (busy) return

        emailEl.classList.remove('is-error')
        passEl.classList.remove('is-error')

        setBusy(true, '寄送中…')
        setStatus('寄送中…')

        const res = await resetPassword(emailEl.value)
        setBusy(false)

        if (!res.ok) {
          setStatus(res.error, 'error')
          emailEl.classList.add('is-error')
          return
        }
        // 有沒有這個帳號都是這句 —— resetPassword() 本身就不區分
        setStatus('重設信已寄出，請到信箱收信（可能被分到垃圾郵件匣）', 'ok')
      })
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault()
      if (busy) return

      emailEl.classList.remove('is-error')
      passEl.classList.remove('is-error')

      setBusy(true)
      setStatus('登入中…')

      const res = await login(emailEl.value, passEl.value)

      if (!res.ok) {
        setBusy(false)
        setStatus(res.error, 'error')
        // 格式問題標 email 欄，其餘一律當帳密錯誤標密碼欄
        if (res.error.includes('email')) emailEl.classList.add('is-error')
        else passEl.classList.add('is-error')
        return
      }

      setStatus('登入成功', 'ok')
      setTimeout(() => {
        gate.remove()
        resolve(res.user)
      }, 300)
    })
  })
}

/* ============================================================
   5. 錯誤訊息 —— 全站共用同一份，使用者看到的文案才會一致
   ============================================================ */
const ERROR_MESSAGES = {
  'auth/invalid-email': '輸入正確的email格式',
  'auth/missing-password': '這個是必填項',
  // 以下三個都回同一句：不告訴攻擊者「這個 email 有沒有註冊過」
  'auth/wrong-password': '帳號或密碼錯誤',
  'auth/user-not-found': '帳號或密碼錯誤',
  'auth/invalid-credential': '帳號或密碼錯誤',

  'auth/user-disabled': '這個帳號已被停用，請聯絡管理者',
  'auth/too-many-requests': '嘗試次數過多，請稍後再試',

  'auth/email-already-in-use': '這個 email 已經註冊過了',
  'auth/weak-password': '密碼至少要 6 個字元',
  'auth/operation-not-allowed': '這個登入方式尚未在 Firebase 啟用',

  // 密碼重設
  'auth/missing-email': '輸入正確的email格式',
  'auth/invalid-continue-uri': '重設信的返回網址設定錯誤',
  'auth/unauthorized-continue-uri': '重設信的返回網域未加入 Firebase 授權清單',

  'auth/network-request-failed': '連線失敗，請檢查網路',
  'auth/unauthorized-domain': '這個網域未加入 Firebase 授權清單',
  'auth/invalid-api-key': 'Firebase 設定錯誤（apiKey 無效）',
  'auth/configuration-not-found': 'Firebase 專案未啟用 Email/Password 登入',
};

/**
 * @param {unknown} err     Firebase 丟出來的錯誤
 * @param {string} [action] 認不得錯誤碼時的動作名稱，例如「寄送重設信」
 */
export function authErrorMessage(err, action = '登入') {
  const code = err?.code || '';
  return ERROR_MESSAGES[code] || `${action}失敗（${code || err?.message || '未知錯誤'}）`;
}
