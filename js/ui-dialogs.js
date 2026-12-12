/* ===================== СТЕКЛЯННЫЕ ТОСТЫ И ДИАЛОГИ ===================== */
/* alert() заменяется тостом с SVG. confirm() в вызывающих модулях
   заменён на await confirmDialog(...), потому что нативный confirm()
   не умеет возвращать Promise и не поддерживает SVG. */

import { icon, iconizeText } from './ui-icons.js';

const TYPE_ICONS = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'error'
};

function detectType(message) {
  const text = String(message);
  if (/❌|Ошибка|Не удалось|ошибк/i.test(text)) return 'error';
  if (/✅|Успешно|Готово|сохранен|выдан|импортирован|сброшен/i.test(text)) return 'success';
  if (/⚠|ВНИМАНИЕ|ПОЛНЫЙ СБРОС|Удалить|Перегенерировать/i.test(text)) return 'warning';
  return 'info';
}

let toastHost = null;

function getToastHost() {
  if (toastHost && document.body.contains(toastHost)) return toastHost;
  toastHost = document.createElement('div');
  toastHost.className = 'ui-toast-host';
  toastHost.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastHost);
  return toastHost;
}

export function toast(message, options = {}) {
  const type = options.type || detectType(message);
  const duration = options.duration ?? 4200;

  const el = document.createElement('div');
  el.className = `ui-toast ui-toast--${type}`;
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  el.innerHTML = `
    <span class="ui-toast-icon">${icon(TYPE_ICONS[type] || 'info')}</span>
    <div class="ui-toast-text">${iconizeText(message)}</div>
    <button class="ui-toast-close" type="button" aria-label="Закрыть">${icon('close')}</button>
  `;

  const remove = () => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(18px)';
    setTimeout(() => el.remove(), 220);
  };

  el.querySelector('.ui-toast-close').addEventListener('click', remove);
  getToastHost().appendChild(el);
  setTimeout(remove, duration);
  return el;
}

export function confirmDialog(message, options = {}) {
  const {
    title = 'Подтвердите действие',
    confirmText = 'Продолжить',
    cancelText = 'Отмена',
    danger = false,
    kicker = 'ТРЕБУЕТСЯ ПОДТВЕРЖДЕНИЕ'
  } = options;

  return new Promise(resolve => {
    const overlay = document.createElement('div');
    overlay.className = 'ui-dialog-overlay';
    overlay.innerHTML = `
      <div class="ui-dialog" role="dialog" aria-modal="true" aria-labelledby="ui-dialog-title">
        <div class="ui-dialog-kicker">${kicker}</div>
        <h3 class="ui-dialog-title" id="ui-dialog-title">${iconizeText(title)}</h3>
        <div class="ui-dialog-message">${iconizeText(message).replace(/\n/g, '<br>')}</div>
        <div class="ui-dialog-actions">
          <button class="ui-dialog-btn" type="button" data-action="cancel">${icon('close')} ${iconizeText(cancelText)}</button>
          <button class="ui-dialog-btn ${danger ? 'ui-dialog-btn--danger' : 'ui-dialog-btn--confirm'}" type="button" data-action="confirm">${icon(danger ? 'warning' : 'check')} ${iconizeText(confirmText)}</button>
        </div>
      </div>
    `;

    let settled = false;
    const finish = value => {
      if (settled) return;
      settled = true;
      document.removeEventListener('keydown', onKey);
      overlay.remove();
      resolve(value);
    };

    const onKey = event => {
      if (event.key === 'Escape') finish(false);
    };

    overlay.addEventListener('click', event => {
      if (event.target === overlay) return finish(false);
      const action = event.target.closest('[data-action]')?.dataset.action;
      if (action === 'cancel') finish(false);
      if (action === 'confirm') finish(true);
    });

    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
    overlay.querySelector('[data-action="confirm"]').focus();
  });
}

if (typeof window !== 'undefined' && !window.__classRatingDialogsInstalled) {
  window.__classRatingDialogsInstalled = true;
  window.alert = message => toast(String(message ?? ''));
  window.classRatingToast = toast;
  window.classRatingConfirm = confirmDialog;
}
