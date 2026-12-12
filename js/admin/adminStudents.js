// ===================== АДМИН — УЧЕНИКИ =====================

import {
  addDoc,
  studentsCol
} from '../firebase.js';

import {
  getStudents
} from '../state.js';

import {
  escapeHtml
} from '../utils.js';

import {
  editStudent,
  deleteStudent
} from '../students.js';


// ===================== СОСТОЯНИЕ =====================

let searchQuery = '';


// ===================== ИНИЦИАЛИЗАЦИЯ =====================

export function initAdminStudents() {

  const container =
    document.getElementById(
      'admin-students-content'
    );

  if (!container) {
    console.warn(
      'admin-students-content не найден'
    );

    window.addEventListener(
  'students-updated',
  renderAdminStudentsList
);

    return;
  }


  renderAdminStudentsInterface();

  initAdminStudentsEvents();

  renderAdminStudentsList();

}


// ===================== ИНТЕРФЕЙС =====================

function renderAdminStudentsInterface() {

  const container =
    document.getElementById(
      'admin-students-content'
    );

  if (!container) {
    return;
  }


  container.innerHTML = `

    <!-- ДОБАВЛЕНИЕ -->

    <div class="admin-card">

      <div class="admin-card-title">
        Добавить ученика
      </div>

      <div class="admin-card-description">
        Новый ученик появится в рейтинге сразу после сохранения.
      </div>


      <form
        id="admin-add-student-form"
        class="admin-form-grid"
      >

        <div class="admin-field">

          <label for="admin-new-student-name">
            Имя
          </label>

          <input
            id="admin-new-student-name"
            type="text"
            placeholder="Например: Иван Иванов"
            maxlength="80"
            autocomplete="off"
            required
          >

        </div>


        <div class="admin-field">

          <label for="admin-new-student-avatar">
            Эмодзи
          </label>

          <input
            id="admin-new-student-avatar"
            type="text"
            value="😎"
            maxlength="8"
            autocomplete="off"
          >

        </div>


        <div class="admin-field">

          <label for="admin-new-student-score">
            Начальные баллы
          </label>

          <input
            id="admin-new-student-score"
            type="number"
            value="0"
            placeholder="0"
          >

        </div>


        <div class="admin-field full">

          <button
            id="admin-add-student-btn"
            class="admin-btn admin-btn-primary"
            type="submit"
          >
            👤 Добавить ученика
          </button>

        </div>

      </form>

    </div>


    <!-- СПИСОК -->

    <div class="admin-card">

      <div class="admin-card-header">

        <div>

          <div class="admin-card-title">
            Ученики класса
          </div>

          <div
            id="admin-students-count"
            class="admin-card-description"
          >
            Загрузка...
          </div>

        </div>

      </div>


      <div class="admin-students-search">

        <span class="admin-students-search-icon">
          🔎
        </span>

        <input
          id="admin-students-search"
          type="search"
          placeholder="Поиск ученика..."
          autocomplete="off"
        >

      </div>


      <div
        id="admin-students-list"
        class="admin-students-list"
      ></div>

    </div>

  `;

}


// ===================== СОБЫТИЯ =====================

function initAdminStudentsEvents() {

  const searchInput =
    document.getElementById(
      'admin-students-search'
    );


  if (searchInput) {

    searchInput.addEventListener(
      'input',
      event => {

        searchQuery =
          event.target.value
            .toLowerCase()
            .trim();

        renderAdminStudentsList();

      }
    );

  }


  const addForm =
    document.getElementById(
      'admin-add-student-form'
    );


  if (addForm) {

    addForm.addEventListener(
      'submit',
      handleAddStudent
    );

  }

}


// ===================== ДОБАВЛЕНИЕ УЧЕНИКА =====================

async function handleAddStudent(event) {

  event.preventDefault();


  const nameInput =
    document.getElementById(
      'admin-new-student-name'
    );

  const avatarInput =
    document.getElementById(
      'admin-new-student-avatar'
    );

  const scoreInput =
    document.getElementById(
      'admin-new-student-score'
    );


  if (
    !nameInput ||
    !avatarInput ||
    !scoreInput
  ) {
    return;
  }


  const name =
    nameInput.value.trim();


  if (!name) {

    alert(
      'Введите имя ученика.'
    );

    nameInput.focus();

    return;
  }


  const avatar =
    avatarInput.value.trim() ||
    '😎';


  const scoreValue =
    parseInt(
      scoreInput.value,
      10
    );


  const score =
    Number.isNaN(scoreValue)
      ? 0
      : scoreValue;


  const button =
    document.getElementById(
      'admin-add-student-btn'
    );


  if (button) {

    button.disabled = true;

    button.textContent =
      'Добавляем...';

  }


  try {

    await addDoc(
      studentsCol,
      {
        name,
        avatar,
        score,
        history: []
      }
    );


    nameInput.value = '';

    avatarInput.value =
      '😎';

    scoreInput.value =
      '0';


    alert(
      `✅ Ученик "${name}" добавлен!`
    );


  } catch (error) {

    console.error(
      'Ошибка добавления ученика:',
      error
    );


    alert(
      '❌ Ошибка добавления ученика:\n\n' +
      error.message
    );


  } finally {

    if (button) {

      button.disabled = false;

      button.textContent =
        '👤 Добавить ученика';

    }

  }

}


// ===================== СПИСОК УЧЕНИКОВ =====================

function renderAdminStudentsList() {

  const list =
    document.getElementById(
      'admin-students-list'
    );

  const countEl =
    document.getElementById(
      'admin-students-count'
    );


  if (!list) {
    return;
  }


  const students =
    getStudents();


  if (countEl) {

    countEl.textContent =
      `Всего учеников: ${students.length}`;

  }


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

      <div
        style="
          padding:30px 10px;
          text-align:center;
          color:#64748b;
          font-size:13px;
        "
      >
        ${
          searchQuery
            ? '🔎 Ученика не нашли.'
            : '👥 Список учеников пуст.'
        }
      </div>

    `;

    return;
  }


  list.innerHTML = '';


  filteredStudents.forEach(
    student => {

      const item =
        document.createElement(
          'div'
        );


      item.className =
        'admin-student-row';


      item.innerHTML = `

        <div class="admin-student-row-main">

          <div class="admin-student-row-avatar">
            ${escapeHtml(
              student.avatar ||
              '😎'
            )}
          </div>


          <div class="admin-student-row-info">

            <strong>
              ${escapeHtml(
                student.name
              )}
            </strong>

            <span>
              ${student.score} баллов
            </span>

          </div>

        </div>


        <div class="admin-student-row-actions">

          <button
            type="button"
            class="admin-btn admin-btn-secondary"
            data-student-action="edit"
            data-student-id="${student.id}"
          >
            ✏️
            <span>Изменить</span>
          </button>


          <button
            type="button"
            class="admin-btn admin-btn-danger"
            data-student-action="delete"
            data-student-id="${student.id}"
          >
            🗑️
            <span>Удалить</span>
          </button>

        </div>

      `;


      list.appendChild(
        item
      );

    }
  );


  bindStudentActions();

}


// ===================== ДЕЙСТВИЯ =====================

function bindStudentActions() {

  document
    .querySelectorAll(
      '[data-student-action]'
    )
    .forEach(
      button => {

        button.addEventListener(
          'click',
          async () => {

            const action =
              button.dataset.studentAction;

            const studentId =
              button.dataset.studentId;


            if (
              !action ||
              !studentId
            ) {
              return;
            }


            if (
              action === 'edit'
            ) {

              await editStudent(
                studentId
              );

              return;
            }


            if (
              action === 'delete'
            ) {

              await deleteStudent(
                studentId
              );

            }

          }
        );

      }
    );

}


// ===================== /АДМИН — УЧЕНИКИ =====================