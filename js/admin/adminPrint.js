
// ===================== АДМИН — ПЕЧАТЬ =====================

import { getStudents } from '../state.js';

let initialized = false;

export function initAdminPrint() {

    const container =
        document.getElementById(
            'admin-print-content'
        );

    if (!container) {
        console.warn(
            '[AdminPrint] admin-print-content не найден.'
        );
        return;
    }

    renderAdminPrintInterface();
    initAdminPrintEvents();
    updateAdminPrintStats();

}


// ============================================================
// INTERFACE
// ============================================================

function renderAdminPrintInterface() {

    const container =
        document.getElementById(
            'admin-print-content'
        );

    if (!container) return;


    container.innerHTML = `

        <!-- ==================================================
             INFO
             ================================================== -->

        <div class="admin-print-info">

            <div class="admin-print-info-icon">
                🖨️
            </div>

            <div>

                <strong>
                    Отчёт класса
                </strong>

                <span>
                    Настройте содержимое документа,
                    затем откройте печать или скачайте PDF.
                </span>

            </div>

        </div>


        <!-- ==================================================
             SETTINGS
             ================================================== -->

        <div class="admin-card admin-print-settings">

            <div class="admin-card-header">

                <div>

                    <div class="admin-card-title">
                        Настройки отчёта
                    </div>

                    <div class="admin-card-description">
                        Выберите информацию, которая попадёт
                        в итоговый документ.
                    </div>

                </div>

            </div>


            <div class="admin-print-title-field">

                <label for="admin-print-title">
                    Заголовок документа
                </label>

                <input
                    id="admin-print-title"
                    type="text"
                    value="Отчёт: Рейтинг класса"
                    maxlength="120"
                    autocomplete="off"
                >

            </div>


            <div class="admin-print-options">

                <label class="admin-print-option">

                    <input
                        id="admin-print-opt-date"
                        type="checkbox"
                        checked
                    >

                    <span class="admin-print-option-check">
                        ✓
                    </span>

                    <span class="admin-print-option-text">

                        <strong>
                            Дата формирования
                        </strong>

                        <small>
                            Добавить дату и время создания отчёта
                        </small>

                    </span>

                </label>


                <label class="admin-print-option">

                    <input
                        id="admin-print-opt-emoji"
                        type="checkbox"
                        checked
                    >

                    <span class="admin-print-option-check">
                        ✓
                    </span>

                    <span class="admin-print-option-text">

                        <strong>
                            Эмодзи учеников
                        </strong>

                        <small>
                            Показывать аватар рядом с именем
                        </small>

                    </span>

                </label>


                <label class="admin-print-option">

                    <input
                        id="admin-print-opt-last"
                        type="checkbox"
                        checked
                    >

                    <span class="admin-print-option-check">
                        ✓
                    </span>

                    <span class="admin-print-option-text">

                        <strong>
                            Последнее действие
                        </strong>

                        <small>
                            Последнее начисление или списание баллов
                        </small>

                    </span>

                </label>


                <label class="admin-print-option">

                    <input
                        id="admin-print-opt-history"
                        type="checkbox"
                    >

                    <span class="admin-print-option-check">
                        ✓
                    </span>

                    <span class="admin-print-option-text">

                        <strong>
                            Вся история
                        </strong>

                        <small>
                            Полная история изменений каждого ученика
                        </small>

                    </span>

                </label>


                <label class="admin-print-option">

                    <input
                        id="admin-print-opt-sign"
                        type="checkbox"
                        checked
                    >

                    <span class="admin-print-option-check">
                        ✓
                    </span>

                    <span class="admin-print-option-text">

                        <strong>
                            Место для подписи
                        </strong>

                        <small>
                            Добавить строку для подписи учителя
                        </small>

                    </span>

                </label>

            </div>

        </div>


        <!-- ==================================================
             PREVIEW
             ================================================== -->

        <div class="admin-card admin-print-preview-card">

            <div class="admin-card-header">

                <div>

                    <div class="admin-card-title">
                        Предпросмотр
                    </div>

                    <div
                        id="admin-print-preview-meta"
                        class="admin-card-description"
                    >
                        Загрузка...
                    </div>

                </div>

            </div>


            <div class="admin-print-preview-wrapper">

                <div
                    id="admin-print-preview"
                    class="admin-print-preview"
                ></div>

            </div>

        </div>


        <!-- ==================================================
             ACTIONS
             ================================================== -->

        <div class="admin-print-actions">

            <button
                id="admin-print-open-btn"
                type="button"
                class="admin-btn admin-btn-secondary"
            >
                🖨️
                Открыть печать
            </button>


            <button
                id="admin-print-pdf-btn"
                type="button"
                class="admin-btn admin-btn-primary"
            >
                📄
                Скачать PDF
            </button>

        </div>

    `;

}


// ============================================================
// EVENTS
// ============================================================

function initAdminPrintEvents() {

    if (initialized) return;

    initialized = true;


    const optionIds = [
        'admin-print-title',
        'admin-print-opt-date',
        'admin-print-opt-emoji',
        'admin-print-opt-last',
        'admin-print-opt-history',
        'admin-print-opt-sign'
    ];


    optionIds.forEach(
        id => {

            const element =
                document.getElementById(id);

            if (!element) return;


            element.addEventListener(
                'input',
                updateAdminPrintPreview
            );


            element.addEventListener(
                'change',
                updateAdminPrintPreview
            );

        }
    );


    const printButton =
        document.getElementById(
            'admin-print-open-btn'
        );

    if (printButton) {

        printButton.addEventListener(
            'click',
            openBrowserPrint
        );

    }


    const pdfButton =
        document.getElementById(
            'admin-print-pdf-btn'
        );

    if (pdfButton) {

        pdfButton.addEventListener(
            'click',
            downloadPdf
        );

    }


    updateAdminPrintPreview();

}


// ============================================================
// PREVIEW
// ============================================================

function updateAdminPrintPreview() {

    const preview =
        document.getElementById(
            'admin-print-preview'
        );

    if (!preview) return;


    const students =
        getStudents();


    const title =
        document.getElementById(
            'admin-print-title'
        )?.value.trim()
        || 'Отчёт: Рейтинг класса';


    const showDate =
        document.getElementById(
            'admin-print-opt-date'
        )?.checked ?? true;


    const showEmoji =
        document.getElementById(
            'admin-print-opt-emoji'
        )?.checked ?? true;


    const showLast =
        document.getElementById(
            'admin-print-opt-last'
        )?.checked ?? true;


    const showHistory =
        document.getElementById(
            'admin-print-opt-history'
        )?.checked ?? false;


    const showSign =
        document.getElementById(
            'admin-print-opt-sign'
        )?.checked ?? true;


    const now =
        new Date();


    const dateText =
        `${now.toLocaleDateString('ru-RU')} · ` +
        `${now.toLocaleTimeString(
            'ru-RU',
            {
                hour: '2-digit',
                minute: '2-digit'
            }
        )}`;


    let html = `

        <div class="admin-print-paper">

            <div class="admin-print-paper-title">
                ${escapeHtml(title)}
            </div>

            ${
                showDate
                    ? `
                        <div class="admin-print-paper-date">
                            Сформировано: ${dateText}
                        </div>
                    `
                    : ''
            }


            <table>

                <thead>

                    <tr>

                        <th>
                            Место
                        </th>

                        <th>
                            Ученик
                        </th>

                        <th>
                            Баллы
                        </th>

                        ${
                            showLast
                                ? `
                                    <th>
                                        Последнее действие
                                    </th>
                                `
                                : ''
                        }

                        ${
                            showHistory
                                ? `
                                    <th>
                                        Вся история
                                    </th>
                                `
                                : ''
                        }

                    </tr>

                </thead>


                <tbody>

                    ${
                        students.length
                            ? students
                                .map(
                                    (student, index) =>
                                        createPreviewRow(
                                            student,
                                            index,
                                            {
                                                showEmoji,
                                                showLast,
                                                showHistory
                                            }
                                        )
                                )
                                .join('')
                            : `
                                <tr>
                                    <td
                                        colspan="${3 + Number(showLast) + Number(showHistory)}"
                                        class="admin-print-empty-row"
                                    >
                                        В классе пока нет учеников.
                                    </td>
                                </tr>
                            `
                    }

                </tbody>

            </table>


            ${
                showSign
                    ? `
                        <div class="admin-print-sign">
                            <span>
                                Подпись учителя
                            </span>

                            <div>
                                __________________
                                /
                                __________________
                                /
                            </div>
                        </div>
                    `
                    : ''
            }

        </div>

    `;


    preview.innerHTML = html;


    const meta =
        document.getElementById(
            'admin-print-preview-meta'
        );


    if (meta) {

        meta.textContent =
            `${students.length} ${getStudentPlural(students.length)} · ` +
            `${showHistory ? 'полная история включена' : 'краткий отчёт'}`;

    }

}


// ============================================================
// PREVIEW ROW
// ============================================================

function createPreviewRow(
    student,
    index,
    options
) {

    const {
        showEmoji,
        showLast,
        showHistory
    } = options;


    const name =
        showEmoji
            ? `${student.avatar || '😎'} ${student.name || 'Без имени'}`
            : student.name || 'Без имени';


    const history =
        Array.isArray(student.history)
            ? student.history
            : [];


    const last =
        history.length
            ? history[history.length - 1]
            : null;


    let html = `

        <tr>

            <td>
                <strong>
                    #${index + 1}
                </strong>
            </td>

            <td>
                ${escapeHtml(name)}
            </td>

            <td>
                <strong>
                    ${Number(student.score) || 0}
                </strong>
            </td>

    `;


    if (showLast) {

        html += `

            <td>

                ${
                    last
                        ? `
                            ${escapeHtml(
                                last.reason || 'Без причины'
                            )}

                            <span class="admin-print-delta ${
                                Number(last.delta) >= 0
                                    ? 'positive'
                                    : 'negative'
                            }">

                                ${
                                    Number(last.delta) >= 0
                                        ? '+'
                                        : ''
                                }${Number(last.delta) || 0}

                            </span>
                        `
                        : '—'
                }

            </td>

        `;

    }


    if (showHistory) {

        html += `

            <td>

                ${
                    history.length
                        ? history
                            .map(
                                item =>
                                    `${escapeHtml(
                                        item.reason || 'Без причины'
                                    )}
                                    <span class="admin-print-history-delta">
                                        (${Number(item.delta) >= 0 ? '+' : ''}${Number(item.delta) || 0})
                                    </span>`
                            )
                            .join('<br>')
                        : '—'
                }

            </td>

        `;

    }


    html += '</tr>';


    return html;

}


// ============================================================
// OPEN PRINT
// ============================================================

function openBrowserPrint() {

    /*
     * Синхронизируем старый print.js.
     * Его существующая печатная область уже используется
     * системой печати приложения.
     */

    syncLegacyPrintSettings();


    const title =
        document.getElementById(
            'admin-print-title'
        )?.value.trim()
        || 'Отчёт: Рейтинг класса';


    const oldTitle =
        document.title;


    document.title =
        title;


    window.print();


    setTimeout(
        () => {
            document.title =
                oldTitle;
        },
        1000
    );

}


// ============================================================
// PDF
// ============================================================

async function downloadPdf() {

    const button =
        document.getElementById(
            'admin-print-pdf-btn'
        );


    if (button) {

        button.disabled = true;

        button.innerHTML =
            '⏳ <span>Создаём PDF...</span>';

    }


    try {

        if (
            typeof html2pdf ===
            'undefined'
        ) {

            alert(
                'Модуль PDF не найден. Откроется обычная печать.'
            );

            syncLegacyPrintSettings();

            window.print();

            return;

        }


        const preview =
            document.querySelector(
                '#admin-print-preview .admin-print-paper'
            );


        if (!preview) {

            throw new Error(
                'Предпросмотр отчёта не найден.'
            );

        }


        const clone =
            preview.cloneNode(true);


        clone.style.width =
            '100%';

        clone.style.background =
            '#ffffff';

        clone.style.color =
            '#111827';

        clone.style.padding =
            '28px';


        const wrapper =
            document.createElement('div');


        wrapper.style.position =
            'fixed';

        wrapper.style.left =
            '-100000px';

        wrapper.style.top =
            '0';

        wrapper.style.width =
            '794px';

        wrapper.style.background =
            '#ffffff';

        wrapper.appendChild(
            clone
        );


        document.body.appendChild(
            wrapper
        );


        const title =
            document.getElementById(
                'admin-print-title'
            )?.value.trim()
            || 'Отчёт_Рейтинг_класса';


        await html2pdf()
            .set({

                margin: 8,

                filename:
                    `${sanitizeFilename(title)}.pdf`,

                image: {
                    type: 'jpeg',
                    quality: 0.98
                },

                html2canvas: {
                    scale: 2,
                    backgroundColor:
                        '#ffffff'
                },

                jsPDF: {
                    unit: 'mm',
                    format: 'a4',
                    orientation:
                        'portrait'
                }

            })
            .from(clone)
            .save();


        wrapper.remove();


    } catch (error) {

        console.error(
            '[AdminPrint] Ошибка создания PDF:',
            error
        );


        alert(
            '❌ Не удалось создать PDF.\n\n' +
            error.message
        );

    } finally {

        if (button) {

            button.disabled = false;

            button.innerHTML =
                '📄 <span>Скачать PDF</span>';

        }

    }

}


// ============================================================
// SYNC LEGACY PRINT.JS
// ============================================================

function syncLegacyPrintSettings() {

    const mappings = [

        [
            'admin-print-title',
            'print-opt-title'
        ],

        [
            'admin-print-opt-date',
            'print-opt-date'
        ],

        [
            'admin-print-opt-emoji',
            'print-opt-emoji'
        ],

        [
            'admin-print-opt-last',
            'print-opt-last'
        ],

        [
            'admin-print-opt-history',
            'print-opt-history'
        ],

        [
            'admin-print-opt-sign',
            'print-opt-sign'
        ]

    ];


    mappings.forEach(
        ([sourceId, targetId]) => {

            const source =
                document.getElementById(
                    sourceId
                );

            const target =
                document.getElementById(
                    targetId
                );


            if (!source || !target) {
                return;
            }


            if (
                target.type === 'checkbox'
            ) {

                target.checked =
                    source.checked;

            } else {

                target.value =
                    source.value;

            }


            target.dispatchEvent(
                new Event(
                    'input',
                    {
                        bubbles: true
                    }
                )
            );

        }
    );

}


// ============================================================
// HELPERS
// ============================================================

function sanitizeFilename(name) {

    return name
        .replace(/[<>:"/\\|?*]/g, '')
        .replace(/\s+/g, '_')
        .slice(0, 80)
        || 'Отчёт_Рейтинг_класса';

}


function getStudentPlural(number) {

    const n =
        Math.abs(number) % 100;

    const last =
        n % 10;


    if (
        n >= 11 &&
        n <= 19
    ) {
        return 'учеников';
    }


    if (last === 1) {
        return 'ученик';
    }


    if (
        last >= 2 &&
        last <= 4
    ) {
        return 'ученика';
    }


    return 'учеников';

}


