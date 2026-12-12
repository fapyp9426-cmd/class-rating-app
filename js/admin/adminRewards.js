// ===================== АДМИН — НАГРАДЫ =====================

import {
  profilesCol,
  onSnapshot
} from '../firebase.js';

import {
  getStudents
} from '../state.js';

import {
  escapeHtml
} from '../utils.js';

import {
  giveTitleChest,
  giveThemeChest
} from '../rewards/chests.js';

import {
  getTitleById
} from '../rewards/titles.js';

import {
  CARD_THEMES
} from '../rewards/themes.js';


// ===================== СОСТОЯНИЕ =====================

let initialized = false;

let profiles = new Map();

let searchQuery = '';


// ===================== ИНИЦИАЛИЗАЦИЯ =====================

export function initAdminRewards() {

  const container =
    document.getElementById(
      'admin-rewards-content'
    );

  if (!container) {
    console.warn(
      'admin-rewards-content не найден'
    );

    return;
  }


  renderRewardsInterface();


  initRewardsEvents();


  subscribeProfiles();

}


// ===================== ИНТЕРФЕЙС =====================

function renderRewardsInterface() {

  const container =
    document.getElementById(
      'admin-rewards-content'
    );

  if (!container) {
    return;
  }


  container.innerHTML = `

    <div class="admin-card admin-rewards-toolbar">

      <div class="admin-card-header">

        <div>

          <div class="admin-card-title">
            Выдача наград
          </div>

          <div class="admin-card-description">
            Выдавайте ученикам сундуки с случайными титулами
            и темами карточек.
          </div>

        </div>

      </div>


      <div class="admin-rewards-search">

        <span class="admin-rewards-search-icon">
          🔎
        </span>

        <input
          id="admin-rewards-search"
          type="search"
          placeholder="Поиск ученика..."
          autocomplete="off"
        >

      </div>

    </div>


    <div
      id="admin-rewards-list"
      class="admin-rewards-list"
    ></div>

  `;

}


// ===================== СОБЫТИЯ =====================

function initRewardsEvents() {

  const searchInput =
    document.getElementById(
      'admin-rewards-search'
    );


  if (searchInput) {

    searchInput.addEventListener(
      'input',
      event => {

        searchQuery =
          event.target.value
            .toLowerCase()
            .trim();

        renderRewardsList();

      }
    );

  }

}


// ===================== FIREBASE ПРОФИЛИ =====================

function subscribeProfiles() {

  if (initialized) {
    return;
  }

  initialized = true;


  onSnapshot(
    profilesCol,

    snapshot => {

      profiles.clear();


      snapshot.forEach(
        profileDoc => {

          const data =
            profileDoc.data();


          profiles.set(
            profileDoc.id,
            {
              studentId:
                profileDoc.id,

              emoji:
                data.emoji || '😀',

              chests: {
                titles:
                  Number(
                    data.chests?.titles
                  ) || 0,

                themes:
                  Number(
                    data.chests?.themes
                  ) || 0
              },

              unlockedTitles:
                Array.isArray(
                  data.unlockedTitles
                )
                  ? data.unlockedTitles
                  : [],

              unlockedCardThemes:
                Array.isArray(
                  data.unlockedCardThemes
                )
                  ? data.unlockedCardThemes
                  : [],

              selectedTitle:
                data.selectedTitle ||
                null,

              selectedCardTheme:
                data.selectedCardTheme ||
                null
            }
          );

        }
      );


      renderRewardsList();

    },

    error => {

      console.error(
        'Ошибка синхронизации наград:',
        error
      );


      const list =
        document.getElementById(
          'admin-rewards-list'
        );


      if (list) {

        list.innerHTML = `

          <div class="admin-card">

            <div
              style="
                color:#ef4444;
                font-size:13px;
              "
            >
              Не удалось загрузить профили учеников.
            </div>

          </div>

        `;

      }

    }
  );

}


// ===================== РЕНДЕР СПИСКА =====================

function renderRewardsList() {

  const list =
    document.getElementById(
      'admin-rewards-list'
    );

  if (!list) {
    return;
  }


  const students =
    getStudents();


  const filteredStudents =
    students.filter(
      student =>
        student.name
          .toLowerCase()
          .includes(searchQuery)
    );


  if (
    filteredStudents.length === 0
  ) {

    list.innerHTML = `

      <div class="admin-card">

        <div
          style="
            text-align:center;
            padding:24px 10px;
            color:#64748b;
            font-size:13px;
          "
        >
          ${searchQuery
            ? '🔎 Ученика не нашли.'
            : '👥 Ученики не найдены.'
          }
        </div>

      </div>

    `;

    return;
  }


  list.innerHTML = '';


  filteredStudents.forEach(
    student => {

      const profile =
        profiles.get(
          student.id
        );


      const data =
        profile || {
          emoji:
            student.avatar || '😀',

          chests: {
            titles: 0,
            themes: 0
          },

          unlockedTitles: [],
          unlockedCardThemes: [],

          selectedTitle: null,
          selectedCardTheme: null
        };


      const selectedTitle =
        data.selectedTitle
          ? getTitleById(
              data.selectedTitle
            )
          : null;


      const selectedTheme =
        data.selectedCardTheme
          ? CARD_THEMES.find(
              theme =>
                theme.id ===
                data.selectedCardTheme
            )
          : null;


      const card =
        document.createElement(
          'div'
        );


      card.className =
        'admin-card admin-reward-student';


      card.innerHTML = `

        <div class="admin-reward-student-header">

          <div class="admin-reward-student-main">

            <div class="admin-reward-avatar">
              ${escapeHtml(
                data.emoji ||
                student.avatar ||
                '😀'
              )}
            </div>


            <div>

              <div class="admin-reward-student-name">
                ${escapeHtml(
                  student.name
                )}
              </div>

              <div class="admin-reward-student-score">
                ${student.score} баллов
              </div>

            </div>

          </div>


          <div class="admin-reward-stats">

            <div class="admin-reward-stat">

              <span class="admin-reward-stat-icon">
                🏆
              </span>

              <div>

                <strong>
                  ${
                    data.unlockedTitles.length
                  }
                </strong>

                <small>
                  титулов
                </small>

              </div>

            </div>


            <div class="admin-reward-stat">

              <span class="admin-reward-stat-icon">
                🎨
              </span>

              <div>

                <strong>
                  ${
                    data.unlockedCardThemes.length
                  }
                </strong>

                <small>
                  тем
                </small>

              </div>

            </div>

          </div>

        </div>


        <div class="admin-reward-current">

          <div class="admin-reward-current-item">

            <span>
              Титул
            </span>

            <strong
              ${
                selectedTitle
                  ? `style="color:${selectedTitle.color};"`
                  : ''
              }
            >
              ${
                selectedTitle
                  ? escapeHtml(
                      selectedTitle.name
                    )
                  : 'Не выбран'
              }
            </strong>

          </div>


          <div class="admin-reward-current-item">

            <span>
              Тема
            </span>

            <strong>
              ${
                selectedTheme
                  ? escapeHtml(
                      selectedTheme.name ||
                      selectedTheme.id
                    )
                  : 'Стандартная'
              }
            </strong>

          </div>

        </div>


        <div class="admin-reward-chests">

          <div class="admin-reward-chest">

            <div class="admin-reward-chest-info">

              <div class="admin-reward-chest-icon title">
                🎁
              </div>

              <div>

                <strong>
                  Сундук титулов
                </strong>

                <span>
                  ${
                    data.chests.titles
                  }
                  ${
                    getPlural(
                      data.chests.titles,
                      'сундук',
                      'сундука',
                      'сундуков'
                    )
                  }
                </span>

              </div>

            </div>


            <button
              type="button"
              class="admin-btn admin-btn-primary admin-reward-give-btn"
              data-reward-action="title"
              data-student-id="${student.id}"
            >
              + Выдать
            </button>

          </div>


          <div class="admin-reward-chest">

            <div class="admin-reward-chest-info">

              <div class="admin-reward-chest-icon theme">
                🎨
              </div>

              <div>

                <strong>
                  Сундук тем
                </strong>

                <span>
                  ${
                    data.chests.themes
                  }
                  ${
                    getPlural(
                      data.chests.themes,
                      'сундук',
                      'сундука',
                      'сундуков'
                    )
                  }
                </span>

              </div>

            </div>


            <button
              type="button"
              class="admin-btn admin-btn-primary admin-reward-give-btn"
              data-reward-action="theme"
              data-student-id="${student.id}"
            >
              + Выдать
            </button>

          </div>

        </div>

      `;


      list.appendChild(
        card
      );

    }
  );


  bindRewardButtons();

}


// ===================== КНОПКИ ВЫДАЧИ =====================

function bindRewardButtons() {

  document
    .querySelectorAll(
      '[data-reward-action]'
    )
    .forEach(
      button => {

        button.addEventListener(
          'click',
          async () => {

            const studentId =
              button.dataset.studentId;

            const action =
              button.dataset.rewardAction;


            if (
              !studentId ||
              !action
            ) {
              return;
            }


            const student =
              getStudents().find(
                item =>
                  item.id ===
                  studentId
              );


            if (!student) {
              return;
            }


            button.disabled =
              true;


            const oldText =
              button.textContent;


            button.textContent =
              'Выдаём...';


            try {

              let result;


              if (
                action === 'title'
              ) {

                result =
                  await giveTitleChest(
                    studentId
                  );

              } else if (
                action === 'theme'
              ) {

                result =
                  await giveThemeChest(
                    studentId
                  );

              }


              if (!result) {

                throw new Error(
                  'Не удалось выдать сундук.'
                );

              }


              // onSnapshot профилей сам
              // перерисует карточку.


            } catch (error) {

              console.error(
                'Ошибка выдачи награды:',
                error
              );


              alert(
                '❌ Не удалось выдать сундук.\n\n' +
                error.message
              );


              button.disabled =
                false;

              button.textContent =
                oldText;

            }

          }
        );

      }
    );

}


// ===================== СКЛОНЕНИЕ =====================

function getPlural(
  number,
  one,
  few,
  many
) {

  const n =
    Math.abs(
      Number(number)
    ) % 100;


  const last =
    n % 10;


  if (
    n >= 11 &&
    n <= 19
  ) {
    return many;
  }


  if (last === 1) {
    return one;
  }


  if (
    last >= 2 &&
    last <= 4
  ) {
    return few;
  }


  return many;

}


// ===================== /АДМИН — НАГРАДЫ =====================