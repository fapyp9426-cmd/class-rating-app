/* ===================== ЗИМНИЙ ЭКРАН ЗАГРУЗКИ ===================== */
/* Уходит по первому успешному снимку Firestore, а не по таймеру. */

import { icon } from './ui-icons.js';

const MIN_VISIBLE_MS = 700;
const FALLBACK_MS = 15000;

let initialized = false;
let ready = false;
let failed = false;
let startedAt = 0;
let fallbackTimer = null;
let retryHandler = () => window.location.reload();
const progressTimers = [];

const get = id => document.getElementById(id);

/* Минимальный экран загрузки: создаётся прямо из JS, если HTML ещё старый. */
function minimalLoaderHtml() {
  return `
    <div class="loader-snow" id="loader-snow" aria-hidden="true"></div>
    <div class="loader-minimal">
      <div class="loader-class-name">8А</div>
      <div class="loader-progress"><span id="loader-progress-bar"></span></div>
      <div class="loader-status" id="loader-status">Подключаемся к базе данных…</div>
      <div class="loader-error hidden" id="loader-error">
        <div class="loader-error-text" id="loader-error-text"></div>
        <button type="button" class="loader-retry" id="loader-retry">${icon('refresh')} Повторить</button>
      </div>
    </div>
  `;
}

const MINIMAL_LOADER_CSS = `
  body > #loading-overlay.loading-overlay {
    z-index: 99999 !important;
    display: flex !important;
    align-items: center;
    justify-content: center;
    background: radial-gradient(circle at 50% 20%, rgba(56,189,248,.16), transparent 38%),
                radial-gradient(circle at 20% 80%, rgba(139,92,246,.14), transparent 40%),
                linear-gradient(160deg, #07111f, #0b1020 55%, #160b1c) !important;
    overflow: hidden;
  }
  #loading-overlay .loading-spinner,
  #loading-overlay .loader-card,
  #loading-overlay .loader-hat-wrap,
  #loading-overlay .loader-orbit,
  #loading-overlay .loader-title,
  #loading-overlay .loader-hint,
  #loading-overlay .loader-error-icon { display: none !important; }
  #loading-overlay .loader-snow { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
  #loading-overlay .loader-snowflake {
    position: absolute; top: -12%; left: var(--left);
    width: var(--size); height: var(--size); border-radius: 50%;
    opacity: var(--opacity);
    background: radial-gradient(circle, #fff 0%, rgba(255,255,255,.65) 45%, rgba(255,255,255,0) 72%);
    animation: reworkLoaderFall var(--duration) linear var(--delay) infinite;
  }
  #loading-overlay .loader-snowflake--icon {
    display: grid; place-items: center; background: none; color: rgba(255,255,255,.72);
  }
  #loading-overlay .loader-snowflake--icon .ui-icon { width: 100%; height: 100%; stroke-width: 1.2; }
  @keyframes reworkLoaderFall {
    0% { transform: translate3d(0, -10vh, 0) rotate(0deg); }
    100% { transform: translate3d(var(--drift), 115vh, 0) rotate(360deg); }
  }
  #loading-overlay .loader-minimal {
    position: relative; z-index: 2;
    display: flex; flex-direction: column; align-items: center; gap: 26px;
    width: min(320px, calc(100% - 48px));
  }
  #loading-overlay .loader-class-name {
    font-size: clamp(68px, 14vw, 118px); font-weight: 800; line-height: .95; letter-spacing: -.07em;
    background: linear-gradient(100deg, #fff 10%, #bae6fd 45%, #ddd6fe 75%, #fbcfe8);
    -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 0 38px rgba(103,232,249,.35));
    animation: reworkLoaderPulse 2.8s ease-in-out infinite;
  }
  @keyframes reworkLoaderPulse {
    0%, 100% { transform: scale(1); opacity: .96; }
    50% { transform: scale(1.035); opacity: 1; }
  }
  #loading-overlay .loader-progress {
    width: 100%; height: 6px; margin: 0; border-radius: 999px;
    background: rgba(255,255,255,.12); box-shadow: inset 0 1px 2px rgba(0,0,0,.35); overflow: hidden;
  }
  #loading-overlay .loader-progress span {
    display: block; width: 12%; height: 100%; border-radius: inherit;
    background: linear-gradient(90deg, #67e8f9, #a78bfa, #fb7185);
    box-shadow: 0 0 18px rgba(103,232,249,.6);
    transition: width .55s cubic-bezier(.2,.8,.2,1);
  }
  #loading-overlay .loader-status {
    position: absolute !important; width: 1px !important; height: 1px !important;
    padding: 0 !important; margin: -1px !important; overflow: hidden !important;
    clip: rect(0,0,0,0) !important; white-space: nowrap !important; border: 0 !important;
  }
  #loading-overlay .loader-error { margin-top: 2px; text-align: center; }
  #loading-overlay .loader-error-text { margin: 0 0 12px; color: #fecaca; font-size: 13px; line-height: 1.5; }
  #loading-overlay .loader-retry {
    display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px;
    border-radius: 14px; border: 1px solid rgba(255,255,255,.18);
    background: rgba(255,255,255,.08); color: #fff; cursor: pointer; font-weight: 700;
  }
  #loading-overlay .loader-retry:hover { background: rgba(255,255,255,.15); }
  #loading-overlay.has-error .loader-progress span { background: linear-gradient(90deg, #fb7185, #ef4444); }
  @media (prefers-reduced-motion: reduce) {
    #loading-overlay .loader-class-name,
    #loading-overlay .loader-snowflake { animation: none !important; }
  }
`;

function ensureLoaderDom() {
  const overlay = get('loading-overlay');
  if (!overlay) return;

  if (!overlay.querySelector('.loader-minimal')) {
    overlay.innerHTML = minimalLoaderHtml();
  }

  if (!document.getElementById('minimal-loader-styles')) {
    const style = document.createElement('style');
    style.id = 'minimal-loader-styles';
    style.textContent = MINIMAL_LOADER_CSS;
    document.head.appendChild(style);
  }
}

function setStatus(text) {
  const el = get('loader-status');
  if (el) el.textContent = text;
}

function setProgress(value) {
  const bar = get('loader-progress-bar');
  if (bar) bar.style.width = `${Math.max(0, Math.min(100, value))}%`;
}

function clearTimers() {
  clearTimeout(fallbackTimer);
  progressTimers.forEach(clearTimeout);
  progressTimers.length = 0;
}

function createSnow() {
  const container = get('loader-snow');
  if (!container) return;

  container.innerHTML = '';
  const total = 46;

  for (let i = 0; i < total; i++) {
    const flake = document.createElement('span');
    const isIcon = i % 7 === 0;
    const size = isIcon ? 12 + Math.random() * 12 : 2 + Math.random() * 6;

    flake.className = `loader-snowflake${isIcon ? ' loader-snowflake--icon' : ''}`;
    flake.style.cssText = [
      `--left:${(Math.random() * 100).toFixed(2)}%`,
      `--size:${size.toFixed(1)}px`,
      `--duration:${(6 + Math.random() * 9).toFixed(1)}s`,
      `--delay:${(-Math.random() * 12).toFixed(1)}s`,
      `--drift:${(-50 + Math.random() * 100).toFixed(0)}px`,
      `--opacity:${(0.35 + Math.random() * 0.6).toFixed(2)}`
    ].join(';');

    if (isIcon) flake.innerHTML = icon('snowflake');
    container.appendChild(flake);
  }
}

function hide() {
  const overlay = get('loading-overlay');
  if (!overlay) return;

  overlay.classList.add('fade-out');
  document.body.removeAttribute('aria-busy');

  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 620);
}

export function initLoading() {
  if (initialized) return;
  initialized = true;
  startedAt = Date.now();

  const overlay = get('loading-overlay');
  if (!overlay) return;

  overlay.classList.remove('hidden', 'fade-out', 'has-error');
  document.body.setAttribute('aria-busy', 'true');

  ensureLoaderDom();
  createSnow();
  setStatus('Подключаемся к базе данных…');
  setProgress(14);

  progressTimers.push(setTimeout(() => !ready && setProgress(48), 800));
  progressTimers.push(setTimeout(() => !ready && setStatus('Загружаем учеников…'), 1100));
  progressTimers.push(setTimeout(() => !ready && setProgress(72), 2600));
  progressTimers.push(setTimeout(() => !ready && setStatus('Почти готово…'), 4200));

  fallbackTimer = setTimeout(() => {
    if (!ready) {
      showLoadingError('База данных не отвечает. Проверьте интернет и правила Firestore.');
    }
  }, FALLBACK_MS);

  const retryButton = get('loader-retry');
  if (retryButton) retryButton.onclick = () => retryHandler();
}

export function markDataReady(source = '', meta = {}) {
  if (ready || failed) return;

  // Firestore sometimes emits an empty cache snapshot first. Do not hide
  // the loader until we get real docs or a server-confirmed empty snapshot.
  const { docs = null, fromCache } = meta;
  if (docs === 0 && fromCache !== false) {
    setStatus('Ждём данные с сервера…');
    setProgress(58);
    return;
  }

  ready = true;
  clearTimers();

  const overlay = get('loading-overlay');
  const errorBox = get('loader-error');
  if (overlay) overlay.classList.remove('has-error');
  if (errorBox) errorBox.classList.add('hidden');

  if (source === 'maintenance') setStatus('Технический перерыв');
  else if (source === 'history') setStatus('История загружена');
  else setStatus('Данные загружены');

  setProgress(100);

  const wait = Math.max(0, MIN_VISIBLE_MS - (Date.now() - startedAt));
  setTimeout(hide, wait + 260);
}

export function showLoadingError(message, retry) {
  if (ready) return;
  failed = true;
  clearTimers();
  if (typeof retry === 'function') retryHandler = retry;

  const overlay = get('loading-overlay');
  const errorBox = get('loader-error');
  const errorText = get('loader-error-text');

  if (overlay) overlay.classList.add('has-error');
  if (errorText) errorText.textContent = message;
  if (errorBox) errorBox.classList.remove('hidden');

  setStatus('Не удалось загрузить данные');
  setProgress(100);
  document.body.removeAttribute('aria-busy');
}

export function resetLoadingError() {
  failed = false;
  const overlay = get('loading-overlay');
  const errorBox = get('loader-error');
  if (overlay) overlay.classList.remove('has-error');
  if (errorBox) errorBox.classList.add('hidden');
  markDataReady('retry');
}
