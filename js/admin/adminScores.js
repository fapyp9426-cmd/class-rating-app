// ===================== АДМИН — БАЛЛЫ =====================

export function initAdminScores() {

  const container =
    document.getElementById(
      'admin-scores-content'
    );

  if (!container) {
    return;
  }


  container.innerHTML = `

    <div class="admin-card">

      <div class="admin-card-title">
        Изменить баллы
      </div>

      <div class="admin-card-description">
        Выберите ученика и измените его рейтинг.
      </div>

      <div class="admin-form-grid">

        <div class="admin-field">

          <label for="admin-score-student">
            Ученик
          </label>

          <select id="admin-score-student">
            <option value="">
              Выберите ученика
            </option>
          </select>

        </div>


        <div class="admin-field">

          <label for="admin-score-delta">
            Изменение
          </label>

          <input
            id="admin-score-delta"
            type="number"
            placeholder="Например: 5"
          >

        </div>


        <div class="admin-field full">

          <label for="admin-score-reason">
            Причина
          </label>

          <input
            id="admin-score-reason"
            type="text"
            placeholder="Например: ответ у доски"
          >

        </div>

      </div>


      <div class="admin-actions">

        <button
          class="admin-btn"
          type="button"
          data-score-preset="1"
        >
          +1
        </button>

        <button
          class="admin-btn"
          type="button"
          data-score-preset="5"
        >
          +5
        </button>

        <button
          class="admin-btn"
          type="button"
          data-score-preset="-1"
        >
          −1
        </button>

        <button
          class="admin-btn"
          type="button"
          data-score-preset="-2"
        >
          −2
        </button>

        <button
          class="admin-btn"
          type="button"
          data-score-preset="-5"
        >
          −5
        </button>

      </div>


      <div class="admin-actions">

        <button
          id="admin-apply-score"
          class="admin-btn admin-btn-primary"
          type="button"
        >
          ⚡ Применить изменение
        </button>

      </div>

    </div>


    <div class="admin-card">

      <div class="admin-card-title">
        Последние действия
      </div>

      <div class="admin-card-description">
        История изменений рейтинга.
      </div>

      <div id="admin-score-history">

        <div
          style="
            padding:20px;
            text-align:center;
            color:#64748b;
            font-size:12px;
          "
        >
          История загрузится автоматически.
        </div>

      </div>

    </div>

  `;


  initScorePresets();

}


function initScorePresets() {

  const deltaInput =
    document.getElementById(
      'admin-score-delta'
    );

  if (!deltaInput) {
    return;
  }


  document
    .querySelectorAll(
      '[data-score-preset]'
    )
    .forEach(button => {

      button.addEventListener(
        'click',
        () => {

          const value =
            Number(
              button.dataset.scorePreset
            );

          if (!Number.isFinite(value)) {
            return;
          }

          deltaInput.value =
            value;

        }
      );

    });

}