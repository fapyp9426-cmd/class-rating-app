/* ===================== ЕДИНЫЕ SVG-ИКОНКИ ===================== */
/* Инлайн-спрайт + автозамена эмодзи в интерфейсе.
   Эмодзи учеников и пользовательский контент НЕ трогаем. */

const SPRITE_HTML = "<svg id=\"ui-icon-sprite\" class=\"svg-sprite\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" style=\"position:absolute;width:0;height:0;overflow:hidden\"><symbol id=\"i-bolt\" viewBox=\"0 0 24 24\"><path d=\"M13 2 4 14h7l-1 8 9-12h-7l1-8Z\" fill=\"currentColor\" stroke=\"none\"/></symbol>\n<symbol id=\"i-trophy\" viewBox=\"0 0 24 24\"><path d=\"M7 4h10v5a5 5 0 0 1-10 0V4Z\"/><path d=\"M7 6H4v2a4 4 0 0 0 3 3.8\"/><path d=\"M17 6h3v2a4 4 0 0 1-3 3.8\"/><path d=\"M12 14v4\"/><path d=\"M8 20h8\"/><path d=\"M9 18h6\"/></symbol>\n<symbol id=\"i-chart\" viewBox=\"0 0 24 24\"><path d=\"M4 20V10\"/><path d=\"M10 20V4\"/><path d=\"M16 20v-7\"/><path d=\"M22 20H2\"/></symbol>\n<symbol id=\"i-teacher\" viewBox=\"0 0 24 24\"><path d=\"M3 5h18v12H3z\"/><path d=\"M8 21h8\"/><path d=\"M12 17v4\"/><circle cx=\"9\" cy=\"10\" r=\"1.6\"/><path d=\"M13 9h4\"/><path d=\"M13 13h3\"/></symbol>\n<symbol id=\"i-search\" viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"m16 16 4 4\"/></symbol>\n<symbol id=\"i-sort\" viewBox=\"0 0 24 24\"><path d=\"M7 4v16\"/><path d=\"m3 8 4-4 4 4\"/><path d=\"M17 20V4\"/><path d=\"m13 16 4 4 4-4\"/></symbol>\n<symbol id=\"i-hash\" viewBox=\"0 0 24 24\"><path d=\"M5 9h14\"/><path d=\"M4 15h14\"/><path d=\"M10 3 8 21\"/><path d=\"M16 3l-2 18\"/></symbol>\n<symbol id=\"i-text\" viewBox=\"0 0 24 24\"><path d=\"M5 19 11 5h2l6 14\"/><path d=\"M7.5 14h9\"/><path d=\"M4 21h16\"/></symbol>\n<symbol id=\"i-key\" viewBox=\"0 0 24 24\"><circle cx=\"8\" cy=\"12\" r=\"4\"/><path d=\"M12 12h9\"/><path d=\"M17 12v4\"/><path d=\"M20 12v3\"/></symbol>\n<symbol id=\"i-graduation\" viewBox=\"0 0 24 24\"><path d=\"m2 9 10-5 10 5-10 5-10-5Z\"/><path d=\"M6 11v5c3 2 9 2 12 0v-5\"/><path d=\"M22 9v6\"/></symbol>\n<symbol id=\"i-plus\" viewBox=\"0 0 24 24\"><path d=\"M12 5v14\"/><path d=\"M5 12h14\"/></symbol>\n<symbol id=\"i-settings\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21h-4v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-2.8-2.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3v-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 2.8-2.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V3h4v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 2.8 2.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1H21v4h-.1a1.7 1.7 0 0 0-1.5 1Z\"/></symbol>\n<symbol id=\"i-save\" viewBox=\"0 0 24 24\"><path d=\"M5 3h12l4 4v14H3V3h2Z\"/><path d=\"M7 3v6h9V3\"/><path d=\"M7 21v-8h10v8\"/></symbol>\n<symbol id=\"i-printer\" viewBox=\"0 0 24 24\"><path d=\"M7 8V3h10v5\"/><path d=\"M5 8h14a2 2 0 0 1 2 2v7h-4v4H7v-4H3v-7a2 2 0 0 1 2-2Z\"/><path d=\"M17 13h.01\"/></symbol>\n<symbol id=\"i-undo\" viewBox=\"0 0 24 24\"><path d=\"M9 7 4 12l5 5\"/><path d=\"M4 12h10a6 6 0 0 1 0 12\"/></symbol>\n<symbol id=\"i-download\" viewBox=\"0 0 24 24\"><path d=\"M12 3v12\"/><path d=\"m7 10 5 5 5-5\"/><path d=\"M4 20h16\"/></symbol>\n<symbol id=\"i-warning\" viewBox=\"0 0 24 24\"><path d=\"M12 3 2 20h20L12 3Z\"/><path d=\"M12 9v5\"/><path d=\"M12 17h.01\"/></symbol>\n<symbol id=\"i-file\" viewBox=\"0 0 24 24\"><path d=\"M6 3h8l4 4v14H6V3Z\"/><path d=\"M14 3v5h4\"/><path d=\"M9 12h6\"/><path d=\"M9 16h6\"/></symbol>\n<symbol id=\"i-history\" viewBox=\"0 0 24 24\"><path d=\"M3 12a9 9 0 1 0 3-6.7\"/><path d=\"M3 4v5h5\"/><path d=\"M12 7v5l3 2\"/></symbol>\n<symbol id=\"i-user\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/></symbol>\n<symbol id=\"i-gift\" viewBox=\"0 0 24 24\"><path d=\"M3 10h18v11H3V10Z\"/><path d=\"M2 7h20v3H2z\"/><path d=\"M12 7v14\"/><path d=\"M12 7C9 7 7 6 7 4.5A2.5 2.5 0 0 1 12 4a2.5 2.5 0 0 1 5 .5C17 6 15 7 12 7Z\"/></symbol>\n<symbol id=\"i-palette\" viewBox=\"0 0 24 24\"><path d=\"M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 0-4H12a2 2 0 0 1 0-4h6a3 3 0 0 0 3-3 9 9 0 0 0-9-7Z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"9.5\" cy=\"7\" r=\"1\"/><circle cx=\"14\" cy=\"6.5\" r=\"1\"/><circle cx=\"17.5\" cy=\"9\" r=\"1\"/></symbol>\n<symbol id=\"i-sparkles\" viewBox=\"0 0 24 24\"><path d=\"m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z\"/><path d=\"m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z\"/><path d=\"M5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6L5 16Z\"/></symbol>\n<symbol id=\"i-refresh\" viewBox=\"0 0 24 24\"><path d=\"M20 12a8 8 0 1 1-2.3-5.7\"/><path d=\"M20 4v5h-5\"/></symbol>\n<symbol id=\"i-check\" viewBox=\"0 0 24 24\"><path d=\"m4 12 5 5L20 6\"/></symbol>\n<symbol id=\"i-snowflake\" viewBox=\"0 0 24 24\"><path d=\"M12 2v20\"/><path d=\"m4 6 16 12\"/><path d=\"m20 6-16 12\"/><path d=\"M9 4l3 3 3-3\"/><path d=\"M9 20l3-3 3 3\"/></symbol>\n<symbol id=\"i-flower\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"2.2\"/><path d=\"M12 10c-2-4-6-3-6 0 0 2 3 3 6 2Z\"/><path d=\"M14 12c4-2 5-6 2-6-2 0-3 3-2 6Z\"/><path d=\"M12 14c2 4 6 3 6 0 0-2-3-3-6-2Z\"/><path d=\"M10 12c-4 2-5 6-2 6 2 0 3-3 2-6Z\"/></symbol>\n<symbol id=\"i-sun\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"M4.9 4.9l1.4 1.4\"/><path d=\"M17.7 17.7l1.4 1.4\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"M4.9 19.1l1.4-1.4\"/><path d=\"M17.7 6.3l1.4-1.4\"/></symbol>\n<symbol id=\"i-leaf\" viewBox=\"0 0 24 24\"><path d=\"M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-6 11-16Z\"/><path d=\"M4 20c3-5 7-8 12-10\"/></symbol>\n<symbol id=\"i-cake\" viewBox=\"0 0 24 24\"><path d=\"M4 11h16v9H4v-9Z\"/><path d=\"M4 15c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2\"/><path d=\"M8 8V5\"/><path d=\"M12 8V4\"/><path d=\"M16 8V5\"/><path d=\"M8 3v1\"/><path d=\"M12 2v1\"/><path d=\"M16 3v1\"/></symbol>\n<symbol id=\"i-party\" viewBox=\"0 0 24 24\"><path d=\"M3 21 12 12\"/><path d=\"M14 4c3 1 5 3 6 6\"/><path d=\"m9 8 7 7\"/><path d=\"M5 4h.01\"/><path d=\"M19 16h.01\"/><path d=\"M4 12h.01\"/><path d=\"M12 3h.01\"/><path d=\"M17 10h.01\"/></symbol>\n<symbol id=\"i-chat\" viewBox=\"0 0 24 24\"><path d=\"M20 11.5a7.5 7.5 0 0 1-8 7.5 8.4 8.4 0 0 1-4-.9L4 20l1.2-3.5A7.4 7.4 0 0 1 4.5 12 7.5 7.5 0 0 1 12 4.5a7.5 7.5 0 0 1 8 7Z\"/></symbol>\n<symbol id=\"i-edit\" viewBox=\"0 0 24 24\"><path d=\"M4 20h4l10-10-4-4L4 16v4Z\"/><path d=\"m13 7 4 4\"/><path d=\"M14 4l6 6\"/></symbol>\n<symbol id=\"i-trash\" viewBox=\"0 0 24 24\"><path d=\"M4 7h16\"/><path d=\"M9 7V4h6v3\"/><path d=\"M6 7l1 14h10l1-14\"/><path d=\"M10 11v6\"/><path d=\"M14 11v6\"/></symbol>\n<symbol id=\"i-lock\" viewBox=\"0 0 24 24\"><rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/><path d=\"M12 15v2\"/></symbol>\n<symbol id=\"i-error\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m9 9 6 6\"/><path d=\"m15 9-6 6\"/></symbol>\n<symbol id=\"i-success\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12 3 3 5-6\"/></symbol>\n<symbol id=\"i-info\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5\"/><path d=\"M12 8h.01\"/></symbol>\n<symbol id=\"i-close\" viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12\"/><path d=\"M18 6 6 18\"/></symbol>\n<symbol id=\"i-logout\" viewBox=\"0 0 24 24\"><path d=\"M10 4H5v16h5\"/><path d=\"M14 8l4 4-4 4\"/><path d=\"M8 12h10\"/></symbol>\n<symbol id=\"i-login\" viewBox=\"0 0 24 24\"><path d=\"M10 4H5v16h5\"/><path d=\"m14 8 4 4-4 4\"/><path d=\"M18 12H8\"/></symbol>\n<symbol id=\"i-dino\" viewBox=\"0 0 24 24\"><path d=\"M4 17c1-5 4-8 9-8h4l3-3v4l-2 2v5h-4v-3H9v3H4Z\"/><path d=\"M16 9h.01\"/><path d=\"M7 17v3\"/><path d=\"M14 17v3\"/></symbol>\n<symbol id=\"i-arrow-up\" viewBox=\"0 0 24 24\"><path d=\"M12 20V5\"/><path d=\"m6 11 6-6 6 6\"/></symbol>\n<symbol id=\"i-arrow-right\" viewBox=\"0 0 24 24\"><path d=\"M4 12h16\"/><path d=\"m14 6 6 6-6 6\"/></symbol>\n<symbol id=\"i-shield\" viewBox=\"0 0 24 24\"><path d=\"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z\"/><path d=\"m9 12 2 2 4-4\"/></symbol>\n<symbol id=\"i-fire\" viewBox=\"0 0 24 24\"><path d=\"M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 3-4 5-1-1-1-3 0-5-4 2-6 6-6 10 0 4 3 7 7 7Z\"/><path d=\"M12 22c2 0 3-1.5 3-3.5 0-2-1.5-3-2-4-.5 1-1 1.5-2 2-1 1-1 3.5 1 5.5Z\"/></symbol>\n<symbol id=\"i-star\" viewBox=\"0 0 24 24\"><path d=\"m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z\"/></symbol>\n<symbol id=\"i-calendar\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M8 3v4\"/><path d=\"M16 3v4\"/><path d=\"M4 10h16\"/><path d=\"M8 14h3\"/></symbol>\n<symbol id=\"i-heart\" viewBox=\"0 0 24 24\"><path d=\"M20 11.5a7.5 7.5 0 0 1-8 7.5 8.4 8.4 0 0 1-4-.9L4 20l1.2-3.5A7.4 7.4 0 0 1 4.5 12 7.5 7.5 0 0 1 12 4.5a7.5 7.5 0 0 1 8 7Z\"/></symbol>\n<symbol id=\"i-news\" viewBox=\"0 0 24 24\"><path d=\"M5 5.5A2.5 2.5 0 0 1 7.5 3h9A2.5 2.5 0 0 1 19 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18.5z\"/><path d=\"M8.5 8h7\"/><path d=\"M8.5 12h7\"/><path d=\"M8.5 16h4\"/></symbol>\n<symbol id=\"i-moon\" viewBox=\"0 0 24 24\"><path d=\"M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z\"/></symbol>\n<symbol id=\"i-cloud\" viewBox=\"0 0 24 24\"><path d=\"M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 2A3.5 3.5 0 0 0 7 18Z\"/></symbol>\n<symbol id=\"i-minus\" viewBox=\"0 0 24 24\"><path d=\"M5 12h14\"/></symbol>\n<symbol id=\"i-arrow-down\" viewBox=\"0 0 24 24\"><path d=\"M12 4v16\"/><path d=\"m6 14 6 6 6-6\"/></symbol>\n<symbol id=\"i-clock\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></symbol>\n<symbol id=\"i-nav-feed\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"6\" fill=\"currentColor\" opacity=\".10\" stroke=\"none\"/><path d=\"M7 8h10M7 12h7M7 16h4\"/><circle cx=\"17\" cy=\"16\" r=\"1.2\" fill=\"currentColor\" stroke=\"none\"/></symbol>\n<symbol id=\"i-nav-rating\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"6\" fill=\"currentColor\" opacity=\".10\" stroke=\"none\"/><path d=\"M5 19h14\"/><rect x=\"6\" y=\"12\" width=\"3.5\" height=\"7\" rx=\"1\"/><rect x=\"10.2\" y=\"8\" width=\"3.5\" height=\"11\" rx=\"1\"/><rect x=\"14.5\" y=\"11\" width=\"3.5\" height=\"8\" rx=\"1\"/><path d=\"m12 4 .8 1.7 1.9.2-1.4 1.3.4 1.8-1.7-.9-1.7.9.4-1.8-1.4-1.3 1.9-.2Z\"/></symbol>\n<symbol id=\"i-nav-birthdays\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"6\" fill=\"currentColor\" opacity=\".10\" stroke=\"none\"/><path d=\"M5 11h14v8H5z\"/><path d=\"M4 11h16v3H4z\"/><path d=\"M8 8V5M12 8V4M16 8V5\"/><path d=\"M8 3v1M12 2v1M16 3v1\"/></symbol>\n<symbol id=\"i-nav-profile\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"6\" fill=\"currentColor\" opacity=\".10\" stroke=\"none\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M7 18a5 5 0 0 1 10 0\"/></symbol>\n<symbol id=\"i-nav-settings\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"6\" fill=\"currentColor\" opacity=\".10\" stroke=\"none\"/><path d=\"M5 7h8M17 7h2M5 12h3M12 12h7M5 17h9M18 17h1\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><circle cx=\"10\" cy=\"12\" r=\"2\"/><circle cx=\"16\" cy=\"17\" r=\"2\"/></symbol></svg>";
const EMOJI_MAP = {"👩‍🏫": "teacher", "⚡": "bolt", "🏆": "trophy", "📊": "chart", "🔍": "search", "⇅": "sort", "🔢": "hash", "🔤": "text", "🔑": "key", "🎓": "graduation", "➕": "plus", "⚙️": "settings", "💾": "save", "🖨️": "printer", "↩️": "undo", "📥": "download", "⚠️": "warning", "⚠": "warning", "📄": "file", "📜": "file", "👤": "user", "🎁": "gift", "🎨": "palette", "✦": "sparkles", "✨": "sparkles", "💫": "sparkles", "↻": "refresh", "✓": "check", "❄": "snowflake", "❄️": "snowflake", "❅": "snowflake", "❆": "snowflake", "✿": "flower", "🌸": "flower", "🌺": "flower", "☀": "sun", "☀️": "sun", "🍂": "leaf", "🍁": "leaf", "🍃": "leaf", "🎂": "cake", "🎉": "party", "💬": "chat", "✏️": "edit", "🗑️": "trash", "🔒": "lock", "🔐": "lock", "😇": "sparkles", "❌": "error", "✅": "success", "⏭️": "arrow-right", "🦖": "dino", "🛡": "shield", "↑": "arrow-up", "🔥": "fire", "💥": "fire", "⭐": "star", "📈": "chart", "📉": "chart", "📅": "calendar", "❤️": "heart", "🌙": "moon", "☁️": "cloud", "✧": "sparkles"};
const EMOJI_PATTERN_SRC = "👩‍🏫|⚙️|🖨️|↩️|⚠️|❄️|☀️|✏️|🗑️|⏭️|❤️|☁️|⚡|🏆|📊|🔍|⇅|🔢|🔤|🔑|🎓|➕|💾|📥|⚠|📄|📜|👤|🎁|🎨|✦|✨|💫|↻|✓|❄|❅|❆|✿|🌸|🌺|☀|🍂|🍁|🍃|🎂|🎉|💬|🔒|🔐|😇|❌|✅|🦖|🛡|↑|🔥|💥|⭐|📈|📉|📅|🌙|✧";
const EMOJI_RE_G = new RegExp(EMOJI_PATTERN_SRC, 'g');
const EMOJI_RE_TEST = new RegExp(EMOJI_PATTERN_SRC);
const HARD_EXCLUDE = "[data-keep-emoji],input,textarea,select,option,script,style,title,svg,.avatar,.avatar-lg,.podium-avatar,.birthday-row-avatar,.birthday-next-avatar,.student-profile-card-emoji,.student-profile-theme-preview-avatar,.student-profile-chest-theme-preview-avatar,.student-profile-emoji-btn,.student-profile-emojis,.student-profile-custom-emoji,.student-title,.podium-student-title,.student-profile-card-title,.title-selection-name,.last-reason-tag,.feed-post-text,.feed-post-title,.feed-post-author,.student-name,.podium-student-name,.name,.birthday-row-name,.birthday-next-name,.student-profile-card-name,.history-reason,.history-item,.history-timeline,.history-entry,.history-summary,.history-panel,.reason,[contenteditable=\"true\"]";

export function ensureSprite() {
  if (typeof document === 'undefined') return;
  if (!document.getElementById('ui-icon-sprite')) {
    document.body.insertAdjacentHTML('afterbegin', SPRITE_HTML);
  }
}

export function icon(name, className = 'ui-icon') {
  ensureSprite();
  return `<svg class="${className}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function iconizeText(value) {
  return escapeHtml(value).replace(EMOJI_RE_G, match => icon(EMOJI_MAP[match]));
}

function isExcluded(element) {
  if (!element || !element.closest) return false;
  return Boolean(element.closest(HARD_EXCLUDE));
}

export function hydrateIcons(root = document) {
  ensureSprite();

  const target = root && root.nodeType === Node.TEXT_NODE
    ? root.parentElement
    : root;

  if (!target) return;
  if (![Node.ELEMENT_NODE, Node.DOCUMENT_NODE, Node.DOCUMENT_FRAGMENT_NODE].includes(target.nodeType)) return;

  const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !EMOJI_RE_TEST.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
      if (isExcluded(node.parentElement)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  for (const node of nodes) {
    const wrapper = document.createElement('span');
    wrapper.innerHTML = iconizeText(node.nodeValue);
    node.replaceWith(...wrapper.childNodes);
  }
}

let observerStarted = false;

function startObserver() {
  if (observerStarted || typeof MutationObserver === 'undefined') return;
  observerStarted = true;

  const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      if (mutation.type === 'characterData') {
        const parent = mutation.target.parentElement;
        if (parent) hydrateIcons(parent);
        continue;
      }

      mutation.addedNodes.forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE) hydrateIcons(node);
        else if (node.nodeType === Node.TEXT_NODE && node.parentElement) hydrateIcons(node.parentElement);
      });
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
}

function boot() {
  hydrateIcons(document);
  startObserver();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

export { EMOJI_MAP };
