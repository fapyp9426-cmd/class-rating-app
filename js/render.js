import { icon } from './ui-icons.js';
import { confirmDialog } from './ui-dialogs.js';
// ===================== РЕНДЕР =====================

import {
  getStudents,
  getGlobalHistory
} from './state.js';

import {
  escapeHtml
} from './utils.js';

import {
  applySortMode
} from './sort.js';

import {
  getStudentEmoji,
  getStudentTitle,
  getStudentTitleColor,
  getStudentCardTheme,
  initStudentProfilesSync
} from './studentProfiles.js';

import {
  profilesCol,
  studentsCol,
  doc,
  getDocs,
  setDoc,
  deleteDoc
} from './firebase.js';

import {
  giveTitleChest,
  giveThemeChest
} from './rewards/chests.js';

import {
  getTitleById
} from './rewards/titles.js';

const podiumEl =
  document.getElementById(
    'podium'
  );

const studentsListEl =
  document.getElementById(
    'students-list'
  );

const searchInput =
  document.getElementById(
    'search-input'
  );

const totalStudentsEl =
  document.getElementById(
    'total-students'
  );

const selectStudent =
  document.getElementById(
    'select-student'
  );

const globalHistoryListEl =
  document.getElementById(
    'global-history-list'
  );

// ===================== ИСТОРИЯ НАЧИСЛЕНИЙ: ХЕЛПЕРЫ =====================

function pluralRu(n, forms) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}

function formatHistoryDate(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return '';
  const ms = n < 1e12 ? n * 1000 : n;
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return '';
  const date = d.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  const time = d.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit'
  });
  return `${date} · ${time}`;
}

function historyItemMarkup(item, options = {}) {
  const showName = Boolean(options.showName);
  const delta = Number(item.delta) || 0;
  const isPositive = delta > 0;
  const sign = isPositive ? '+' : '';
  const action = isPositive ? 'Начисление' : 'Списание';
  const reason = escapeHtml(item.reason || 'Причина не указана');
  const date = formatHistoryDate(
    item.createdAt || item.actionId || item.id
  );
  const name = escapeHtml(item.studentName || 'Ученик');
  const actionIcon = isPositive
    ? icon('arrow-up')
    : icon('arrow-down');
  const title = showName
    ? `${name} <span class="history-action">· ${action}</span>`
    : action;

  return `
    <div class="history-item-main">
      <div class="history-item-title">${actionIcon} ${title}</div>
      <span class="history-reason">${reason}</span>
      ${date
        ? `<div class="history-meta">${icon('clock')} ${escapeHtml(date)}</div>`
        : ''}
    </div>
    <span class="history-delta">${sign}${delta} б.</span>
  `;
}

function setHistoryCount(id, count) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = `${count} ${pluralRu(count, ['запись', 'записи', 'записей'])}`;
  }
}


const manageStudentsListEl =
  document.getElementById(
    'manage-students-list'
  );

const studentModal =
  document.getElementById(
    'student-modal'
  );


// ===================== СИНХРОНИЗАЦИЯ ПРОФИЛЕЙ =====================

// Когда emoji профиля изменился в Firebase,
// рейтинг автоматически перерисовывается.
initStudentProfilesSync(
  () => {

    renderPodium();
    renderStudentsList();
    renderSelectOptions();
    renderManageStudentsList();

  }
);


// ===================== РЕНДЕР ТОП-3 =====================

export function renderPodium() {

  const students =
    getStudents();

  podiumEl.innerHTML = '';

  const top3 =
    students.slice(0, 3);

  const places = [
    {
      place: 2,
      class: 'place-2'
    },
    {
      place: 1,
      class: 'place-1'
    },
    {
      place: 3,
      class: 'place-3'
    }
  ];


  places.forEach(p => {

    const student =
      top3[p.place - 1];

    if (!student) {
      return;
    }


    const card =
      document.createElement(
        'div'
      );

    card.className =
      `podium-card ${p.class}`;

    card.onclick =
      () =>
        openStudentHistory(
          student.id
        );


const title =
  getStudentTitle(student);

const titleColor =
  getStudentTitleColor(student);


    card.innerHTML = `
      <div class="podium-place">
        ${p.place}
      </div>

      <div class="podium-avatar-wrap">
        <div class="podium-avatar">
          ${escapeHtml(
            getStudentEmoji(student)
          )}
        </div>
      </div>

      <div class="podium-student-name">
        ${escapeHtml(
          student.name
        )}
      </div>

${
  title
    ? `
      <div
        class="podium-student-title"
        style="--title-color: ${titleColor || '#8b5cf6'};"
      >
        ${escapeHtml(title)}
      </div>
    `
    : ''
}

      <div class="podium-score">
        <span>
          ${student.score}
        </span>

        <small>
          баллов
        </small>
      </div>
    `;


    podiumEl.appendChild(
      card
    );
  });
}
// ===================== СПИСОК УЧЕНИКОВ =====================

export function renderStudentsList() {

  const students =
    getStudents();

  const query =
    searchInput.value
      .toLowerCase()
      .trim();

  studentsListEl.innerHTML = '';


  const sortedStudents =
    applySortMode(
      students
    );


  const filtered =
    sortedStudents.filter(
      student =>
        student.name
          .toLowerCase()
          .includes(query)
    );


  if (
    filtered.length === 0
  ) {

    studentsListEl.innerHTML =
      `<div class="empty-state">${icon('search')} Никого не найдено</div>`;

    return;
  }


  filtered.forEach(
    student => {

      const rank =
        students.findIndex(
          s =>
            s.id === student.id
        ) + 1;


      const lastAction =
        student.history &&
        student.history.length > 0
          ? student.history[
              student.history.length - 1
            ]
          : null;


      const card =
        document.createElement(
          'div'
        );

      card.className =
        'student-card';

      card.dataset.theme =
        getStudentCardTheme(
          student
        );

      card.onclick =
        () =>
          openStudentHistory(
            student.id
          );


      card.innerHTML = `
        <div class="student-info">

          <span class="rank-num">
            #${rank}
          </span>

          <span class="avatar">
            ${escapeHtml(
              getStudentEmoji(student)
            )}
          </span>

          <div>

            <div class="name">
              ${escapeHtml(
                student.name
              )}

              ${
                getStudentTitle(student)
                  ? `
                    <span
                      class="student-title"
                      style="--title-color: ${getStudentTitleColor(student) || '#8b5cf6'};"
                    >
                      ${escapeHtml(
                        getStudentTitle(student)
                      )}
                    </span>
                  `
                  : ''
              }
            </div>

            ${
              lastAction
                ? `
                  <div class="last-reason-tag">
                    ${icon('chat')}
                    ${escapeHtml(
                      lastAction.reason
                    )}
                    (
                    ${
                      lastAction.delta > 0
                        ? '+'
                        : ''
                    }${lastAction.delta}
                    )
                  </div>
                `
                : ''
            }

          </div>

        </div>

        <div class="score">
          ${student.score} б.
        </div>
      `;


      studentsListEl.appendChild(
        card
      );
    }
  );
}


if (searchInput) {

  searchInput.addEventListener(
    'input',
    renderStudentsList
  );

}
// ===================== SELECT УЧЕНИКА =====================

export function renderSelectOptions() {

  const students =
    getStudents();

  if (!selectStudent) {
    return;
  }

  selectStudent.innerHTML =
    '<option value="">-- Нажмите для выбора --</option>';


  students.forEach(
    student => {

      const option =
        document.createElement(
          'option'
        );

      option.value =
        student.id;

      option.textContent =
        `${getStudentEmoji(student)} ${student.name} (${student.score} б.)`;

      selectStudent.appendChild(
        option
      );
    }
  );
}


// ===================== ГЛОБАЛЬНАЯ ИСТОРИЯ =====================

export function renderGlobalHistory() {

  const globalHistory =
    getGlobalHistory();

  globalHistoryListEl.innerHTML =
    '';
  globalHistoryListEl.classList.add('history-timeline');

  setHistoryCount('global-history-count', globalHistory.length);

  if (
    globalHistory.length === 0
  ) {
    globalHistoryListEl.innerHTML =
      `<div class="history-empty">${icon('history')} История пока пуста</div>`;
    return;
  }

  globalHistory
    .slice(-5)
    .reverse()
    .forEach(item => {

      const div =
        document.createElement(
          'div'
        );

      const isPositive =
        Number(item.delta) > 0;

      div.className =
        `history-item ${
          isPositive
            ? 'positive'
            : 'negative'
        }`;

      div.innerHTML =
        historyItemMarkup(item, { showName: true });

      globalHistoryListEl.appendChild(
        div
      );
    });
}



// ===================== УПРАВЛЕНИЕ УЧЕНИКАМИ =====================

export function renderManageStudentsList() {

  const students =
    getStudents();

  if (
    !manageStudentsListEl
  ) {
    return;
  }

  manageStudentsListEl.innerHTML =
    '';


  if (
    students.length === 0
  ) {

    manageStudentsListEl.innerHTML =
      '<div style="color:#94a3b8;">Список учеников пуст.</div>';

    return;
  }


  students.forEach(
    student => {

      const item =
        document.createElement(
          'div'
        );

      item.className =
        'manage-item';


      item.innerHTML = `
        <div class="manage-item-info">

          <span data-keep-emoji style="font-size:20px;">
            ${escapeHtml(
              getStudentEmoji(student)
            )}
          </span>

          <strong>
            ${escapeHtml(
              student.name
            )}
          </strong>

          <span style="color:var(--accent-blue); font-weight:700;">
            (${student.score} б.)
          </span>

        </div>

        <div style="display:flex; gap:6px;">

          <button
            class="btn btn-secondary btn-sm"
            onclick="giveChestFromAdmin('${student.id}')"
            title="Выдать сундук титулов"
          >
            ${icon('gift')}
          </button>

          <button
            class="btn btn-secondary btn-sm"
            onclick="giveThemeChestFromAdmin('${student.id}')"
            title="Выдать сундук тем"
          >
            ${icon('palette')}
          </button>

          <button
            class="btn btn-secondary btn-sm"
            onclick="editStudent('${student.id}')"
          >
            ${icon('edit')}
          </button>

          <button
            class="btn btn-danger btn-sm"
            onclick="deleteStudent('${student.id}')"
          >
            ${icon('trash')}
          </button>

        </div>
      `;


      manageStudentsListEl.appendChild(
        item
      );
    }
  );
}


// ===================== ВЫДАЧА СУНДУКА ТИТУЛОВ =====================

async function giveChestFromAdmin(
  studentId
) {

  if (!studentId) {
    return;
  }

  try {

    const success =
      await giveTitleChest(
        studentId
      );

    if (!success) {

      alert(
        'Не удалось выдать сундук титулов.'
      );

      return;
    }


    const student =
      getStudents().find(
        student =>
          student.id === studentId
      );


    if (student) {

      alert(
        `🎁 Сундук титулов выдан ученику ${student.name}!`
      );

    }

  } catch (error) {

    console.error(
      'Ошибка выдачи сундука титулов:',
      error
    );

    alert(
      '❌ Произошла ошибка при выдаче сундука титулов.'
    );
  }
}


// ===================== ВЫДАЧА СУНДУКА ТЕМ =====================

async function giveThemeChestFromAdmin(
  studentId
) {

  if (!studentId) {
    return;
  }

  try {

    const newCount =
      await giveThemeChest(
        studentId
      );

    if (!newCount) {

      alert(
        'Не удалось выдать сундук тем.'
      );

      return;
    }


    const student =
      getStudents().find(
        student =>
          student.id === studentId
      );


    if (student) {

      alert(
        `🎨 Сундук тем выдан ученику ${student.name}!`
      );

    }

  } catch (error) {

    console.error(
      'Ошибка выдачи сундука тем:',
      error
    );

    alert(
      '❌ Произошла ошибка при выдаче сундука тем.'
    );
  }
}

// ===================== ИСТОРИЯ УЧЕНИКА =====================

export function openStudentHistory(
  studentId
) {

  const students =
    getStudents();

  const student =
    students.find(
      s =>
        s.id === studentId
    );

  if (!student) {
    return;
  }


  if (!student.history) {
    student.history = [];
  }


  document
    .getElementById(
      'student-modal-name'
    )
    .textContent =
    student.name;


  document
    .getElementById(
      'student-modal-avatar'
    )
    .textContent =
    getStudentEmoji(student);


  document
    .getElementById(
      'student-modal-score'
    )
    .textContent =
    `${student.score} очков`;


  const listEl =
    document.getElementById(
      'student-history-list'
    );

  listEl.innerHTML =
    '';
  listEl.classList.add('history-timeline');

  const history =
    student.history || [];

  const summaryEl =
    document.getElementById('student-history-summary');

  const lastItem =
    history[history.length - 1];

  const lastDelta =
    lastItem
      ? (Number(lastItem.delta) > 0 ? '+' : '') +
        (Number(lastItem.delta) || 0) + ' б.'
      : '—';

  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="history-summary-item">
        <span>Текущий счёт</span>
        <strong>${Number(student.score) || 0} б.</strong>
      </div>
      <div class="history-summary-item">
        <span>Всего записей</span>
        <strong>${history.length}</strong>
      </div>
      <div class="history-summary-item">
        <span>Последнее</span>
        <strong>${escapeHtml(lastDelta)}</strong>
      </div>
    `;
  }

  setHistoryCount('student-history-count', history.length);

  if (
    history.length === 0
  ) {

    listEl.innerHTML =
      `<div class="history-empty">${icon('sparkles')} Записей пока нет</div>`;

  } else {

    history
      .slice()
      .reverse()
      .forEach(
        item => {

          const isPositive =
            Number(item.delta) > 0;

          const div =
            document.createElement(
              'div'
            );

          div.className =
            `history-item ${
              isPositive
                ? 'positive'
                : 'negative'
            }`;

          div.innerHTML =
            historyItemMarkup(item);

          listEl.appendChild(
            div
          );
        }
      );
  }


  studentModal.classList.remove(
    'hidden'
  );
}


// ===================== ОБЩЕЕ КОЛИЧЕСТВО =====================

export function updateTotalStudents() {

  const students =
    getStudents();

  totalStudentsEl.textContent =
    `Учеников: ${students.length}`;
}

// ===================== ОЧИСТКА ЭМОДЗИ ПРОФИЛЕЙ =====================

async function normalizeProfileEmojis() {

  const confirmed =
    await confirmDialog(
      'Очистить эмодзи всех профилей?\n\n' +
      'У каждого профиля останется только один эмодзи.'
    );

  if (!confirmed) {
    return;
  }

  try {

    const snapshot =
      await getDocs(
        profilesCol
      );

    let changed = 0;

    for (
      const profileDoc of snapshot.docs
    ) {

      const data =
        profileDoc.data();

      const value =
        String(
          data.emoji || ''
        ).trim();

      if (!value) {
        continue;
      }

      const segments =
        typeof Intl.Segmenter === 'function'
          ? [
              ...new Intl.Segmenter(
                undefined,
                {
                  granularity: 'grapheme'
                }
              ).segment(value)
            ]
          : Array.from(value);

      const emoji =
        segments[0]?.segment || '';

      if (
        emoji &&
        emoji !== value
      ) {

        await setDoc(
          doc(
            profilesCol,
            profileDoc.id
          ),
          {
            emoji
          },
          {
            merge: true
          }
        );

        changed++;
      }
    }

    alert(
      `Готово!\nИзменено профилей: ${changed}`
    );

  } catch (error) {

    console.error(
      'Ошибка очистки эмодзи:',
      error
    );

    alert(
      '❌ Не удалось очистить эмодзи профилей.'
    );
  }
}

// ===================== ГЛОБАЛЬНЫЕ ФУНКЦИИ АДМИНКИ =====================

window.giveChestFromAdmin =
  giveChestFromAdmin;

window.giveThemeChestFromAdmin =
  giveThemeChestFromAdmin;

  // =====================================================
// ОДНОРАЗОВАЯ МИГРАЦИЯ ПРОФИЛЕЙ
// =====================================================

async function resetAllProfilesAndCompensate() {

  const confirmed = await confirmDialog(
    '⚠️ ПОЛНЫЙ СБРОС ПРОФИЛЕЙ\n\n' +
    'ВСЕ старые профили будут удалены.\n' +
    'Все старые титулы, темы и сундуки будут обнулены.\n\n' +
    'После этого каждый реальный ученик получит:\n' +
    '• 3 сундука титулов\n' +
    '• 0 сундуков тем\n' +
    '• стандартный эмодзи\n' +
    '• никаких титулов\n' +
    '• никаких тем\n\n' +
    'Продолжить?'
  );

  if (!confirmed) {
    return;
  }

  try {

    console.log(
      'Начинаем миграцию profiles...'
    );


    // ============================
    // 1. Получаем учеников
    // ============================

    const studentsSnapshot =
      await getDocs(studentsCol);

    const students =
      studentsSnapshot.docs.map(
        studentDoc => ({
          id: studentDoc.id,
          ...studentDoc.data()
        })
      );

    console.log(
      `Найдено учеников: ${students.length}`
    );


    // ============================
    // 2. Получаем старые профили
    // ============================

    const profilesSnapshot =
      await getDocs(profilesCol);

    console.log(
      `Старых профилей: ${profilesSnapshot.size}`
    );


    // ============================
    // 3. Удаляем ВСЕ старые профили
    // ============================

    for (
      const profileDoc
      of profilesSnapshot.docs
    ) {

      await deleteDoc(
        profileDoc.ref
      );

    }

    console.log(
      'Старые профили удалены.'
    );


    // ============================
    // 4. Создаём чистые профили
    // ============================

    for (
      const student
      of students
    ) {

      const profileRef =
        doc(
          profilesCol,
          student.id
        );


      await setDoc(
        profileRef,
        {
          studentId: student.id,

          emoji:
            student.avatar ||
            '😀',

          chests: {
            titles: 3,
            themes: 0
          },

          unlockedTitles: [],

          unlockedCardThemes: [],

          selectedTitle: null,

          selectedCardTheme: null
        }
      );


      console.log(
        `Создан профиль: ${student.id}`
      );

    }


    // ============================
    // 5. Готово
    // ============================

    console.log(
      'Миграция profiles завершена.'
    );

    alert(
      '✅ ПРОФИЛИ ПОЛНОСТЬЮ СБРОШЕНЫ!\n\n' +
      `Удалено старых профилей: ${profilesSnapshot.size}\n` +
      `Создано новых профилей: ${students.length}\n\n` +
      'Каждому ученику выдано 3 сундука титулов.'
    );


  } catch (error) {

    console.error(
      'Ошибка миграции profiles:',
      error
    );

    alert(
      '❌ Ошибка миграции.\n\n' +
      error.message
    );

  }
}


window.resetAllProfilesAndCompensate =
  resetAllProfilesAndCompensate;

// ===================== /РЕНДЕР =====================