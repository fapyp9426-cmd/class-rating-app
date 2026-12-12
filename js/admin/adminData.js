
// ===================== АДМИН — ДАННЫЕ =====================

import {
    db,
    studentsCol,
    historyCol,
    doc,
    writeBatch,
    getDocs
} from '../firebase.js';

import {
    getStudents,
    getGlobalHistory
} from '../state.js';


let initialized = false;
let lastExportDate = null;


// ============================================================
// INIT
// ============================================================

export function initAdminData() {

    const container =
        document.getElementById(
            'admin-data-content'
        );

    if (!container) {
        console.warn(
            '[AdminData] admin-data-content не найден.'
        );
        return;
    }


    renderAdminDataInterface();
    initAdminDataEvents();
    updateDataStats();

}


// ============================================================
// INTERFACE
// ============================================================

function renderAdminDataInterface() {

    const container =
        document.getElementById(
            'admin-data-content'
        );

    if (!container) return;


    container.innerHTML = `


        <div class="admin-data-status">

            <div class="admin-data-status-icon">
                ✓
            </div>

            <div>

                <strong>
                    Данные синхронизированы
                </strong>

                <span>
                    Изменения автоматически сохраняются
                    в Firebase.
                </span>

            </div>

        </div>


        <!-- ==================================================
             STATISTICS
             ================================================== -->

        <div class="admin-data-stats">

            <div class="admin-data-stat">

                <div class="admin-data-stat-icon">
                    👥
                </div>

                <div>

                    <strong id="admin-data-students-count">
                        —
                    </strong>

                    <span>
                        учеников
                    </span>

                </div>

            </div>


            <div class="admin-data-stat">

                <div class="admin-data-stat-icon">
                    📜
                </div>

                <div>

                    <strong id="admin-data-history-count">
                        —
                    </strong>

                    <span>
                        записей истории
                    </span>

                </div>

            </div>


            <div class="admin-data-stat">

                <div class="admin-data-stat-icon">
                    💾
                </div>

                <div>

                    <strong id="admin-data-last-export">
                        Ещё не было
                    </strong>

                    <span>
                        последний экспорт
                    </span>

                </div>

            </div>

        </div>


        <!-- ==================================================
             BACKUP
             ================================================== -->

        <div class="admin-card admin-data-card">

            <div class="admin-data-card-icon backup">
                💾
            </div>

            <div class="admin-data-card-content">

                <div class="admin-card-title">
                    Резервная копия
                </div>

                <div class="admin-card-description">
                    Скачайте текущие данные класса одним
                    JSON-файлом. Его можно хранить на компьютере
                    или использовать для восстановления.
                </div>


                <div class="admin-data-actions">

                    <button
                        id="admin-export-json-btn"
                        type="button"
                        class="admin-btn admin-btn-primary"
                    >
                        <span>💾</span>
                        Скачать резервную копию
                    </button>

                </div>

            </div>

        </div>


        <!-- ==================================================
             IMPORT
             ================================================== -->

        <div class="admin-card admin-data-card">

            <div class="admin-data-card-icon import">
                📥
            </div>

            <div class="admin-data-card-content">

                <div class="admin-card-title">
                    Восстановление
                </div>

                <div class="admin-card-description">
                    Загрузите ранее созданный JSON-файл.
                    Текущие данные учеников будут заменены
                    данными из резервной копии.
                </div>


                <div class="admin-data-actions">

                    <button
                        id="admin-import-json-btn"
                        type="button"
                        class="admin-btn admin-btn-secondary"
                    >
                        <span>📥</span>
                        Выбрать файл
                    </button>

                    <input
                        id="admin-import-json-file"
                        type="file"
                        accept=".json,application/json"
                        hidden
                    >

                </div>


                <div
                    id="admin-import-hint"
                    class="admin-data-hint"
                >
                    Поддерживается формат JSON.
                </div>

            </div>

        </div>


        <!-- ==================================================
             DANGER ZONE
             ================================================== -->

        <div class="admin-data-danger">

            <div class="admin-data-danger-header">

                <div class="admin-data-danger-icon">
                    !
                </div>

                <div>

                    <strong>
                        Опасная зона
                    </strong>

                    <span>
                        Эти действия нельзя отменить.
                    </span>

                </div>

            </div>


            <div class="admin-data-danger-body">

                <div>

                    <strong>
                        Полный сброс данных
                    </strong>

                    <p>
                        Удаляет всех учеников и всю историю
                        изменений из Firebase.
                    </p>

                </div>


                <button
                    id="admin-reset-all-btn"
                    type="button"
                    class="admin-btn admin-btn-danger"
                >
                    🗑️
                    Сбросить всё
                </button>

            </div>

        </div>

    `;

}


// ============================================================
// EVENTS
// ============================================================

function initAdminDataEvents() {

    if (initialized) return;

    initialized = true;


    const exportButton =
        document.getElementById(
            'admin-export-json-btn'
        );

    const importButton =
        document.getElementById(
            'admin-import-json-btn'
        );

    const importFile =
        document.getElementById(
            'admin-import-json-file'
        );

    const resetButton =
        document.getElementById(
            'admin-reset-all-btn'
        );


    // ========================================================
    // EXPORT
    // ========================================================

    if (exportButton) {

        exportButton.addEventListener(
            'click',
            exportBackup
        );

    }


    // ========================================================
    // IMPORT BUTTON
    // ========================================================

    if (
        importButton &&
        importFile
    ) {

        importButton.addEventListener(
            'click',
            () => importFile.click()
        );


        importFile.addEventListener(
            'change',
            handleImport
        );

    }


    // ========================================================
    // RESET
    // ========================================================

    if (resetButton) {

        resetButton.addEventListener(
            'click',
            resetAllData
        );

    }

}


// ============================================================
// EXPORT
// ============================================================

function exportBackup() {

    const students =
        getStudents();

    const globalHistory =
        getGlobalHistory();


    const exportDate =
        new Date();


    const data = {

        version: 1,

        app: '8A Class App',

        exportDate:
            exportDate.toISOString(),

        students,

        globalHistory

    };


    const json =
        JSON.stringify(
            data,
            null,
            2
        );


    const blob =
        new Blob(
            [json],
            {
                type:
                    'application/json'
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement('a');


    link.href = url;


    link.download =
        `8a_class_backup_${formatFileDate(exportDate)}.json`;


    document.body.appendChild(link);

    link.click();

    link.remove();


    URL.revokeObjectURL(url);


    lastExportDate =
        exportDate;


    updateDataStats();


    showDataMessage(
        'Резервная копия успешно скачана.',
        'success'
    );

}


// ============================================================
// IMPORT
// ============================================================

async function handleImport(event) {

    const file =
        event.target.files?.[0];


    if (!file) return;


    try {

        const text =
            await file.text();


        const parsed =
            JSON.parse(text);


        if (
            !parsed ||
            !Array.isArray(parsed.students)
        ) {

            throw new Error(
                'Файл не содержит корректный список учеников.'
            );

        }


        const confirmed =
            confirm(
                'Восстановить данные из этой резервной копии?\n\n' +
                'Текущие данные учеников будут заменены.'
            );


        if (!confirmed) {
            event.target.value = '';
            return;
        }


        await importStudents(
            parsed.students
        );


        showDataMessage(
            'Данные успешно восстановлены.',
            'success'
        );


    } catch (error) {

        console.error(
            '[AdminData] Ошибка импорта:',
            error
        );


        alert(
            '❌ Не удалось восстановить данные.\n\n' +
            error.message
        );

    } finally {

        event.target.value = '';

    }

}


// ============================================================
// IMPORT STUDENTS
// ============================================================

async function importStudents(
    students
) {

    const existing =
        await getDocs(
            studentsCol
        );


    const deleteBatch =
        writeBatch(db);


    existing.forEach(
        student => {
            deleteBatch.delete(
                student.ref
            );
        }
    );


    await deleteBatch.commit();


    const addBatch =
        writeBatch(db);


    students.forEach(
        student => {

            const ref =
                doc(
                    studentsCol
                );


            addBatch.set(
                ref,
                {
                    name:
                        String(
                            student.name || 'Без имени'
                        ),

                    avatar:
                        student.avatar ||
                        '😎',

                    score:
                        Number(
                            student.score
                        ) || 0,

                    history:
                        Array.isArray(
                            student.history
                        )
                            ? student.history
                            : []
                }
            );

        }
    );


    if (students.length > 0) {
        await addBatch.commit();
    }

}


// ============================================================
// RESET
// ============================================================

async function resetAllData() {

    const firstConfirm =
        confirm(
            '⚠️ ПОЛНЫЙ СБРОС\n\n' +
            'Будут удалены ВСЕ ученики и ВСЯ история.\n\n' +
            'Продолжить?'
        );


    if (!firstConfirm) return;


    const secondConfirm =
        confirm(
            'Последнее предупреждение.\n\n' +
            'Это действие нельзя отменить.\n\n' +
            'Точно удалить всё?'
        );


    if (!secondConfirm) return;


    const button =
        document.getElementById(
            'admin-reset-all-btn'
        );


    if (button) {

        button.disabled = true;

        button.textContent =
            '⏳ Удаляем...';

    }


    try {

        const studentsSnap =
            await getDocs(
                studentsCol
            );

        const historySnap =
            await getDocs(
                historyCol
            );


        const batch =
            writeBatch(db);


        studentsSnap.forEach(
            student => {
                batch.delete(
                    student.ref
                );
            }
        );


        historySnap.forEach(
            history => {
                batch.delete(
                    history.ref
                );
            }
        );


        await batch.commit();


        showDataMessage(
            'Все данные класса удалены.',
            'success'
        );


    } catch (error) {

        console.error(
            '[AdminData] Ошибка сброса:',
            error
        );


        alert(
            '❌ Не удалось выполнить сброс.\n\n' +
            error.message
        );


    } finally {

        if (button) {

            button.disabled = false;

            button.innerHTML =
                '🗑️ Сбросить всё';

        }

    }

}


// ============================================================
// STATISTICS
// ============================================================

function updateDataStats() {

    const studentsCount =
        document.getElementById(
            'admin-data-students-count'
        );

    const historyCount =
        document.getElementById(
            'admin-data-history-count'
        );

    const lastExport =
        document.getElementById(
            'admin-data-last-export'
        );


    const students =
        getStudents();

    const history =
        getGlobalHistory();


    if (studentsCount) {

        studentsCount.textContent =
            students.length;

    }


    if (historyCount) {

        historyCount.textContent =
            history.length;

    }


    if (lastExport) {

        lastExport.textContent =
            lastExportDate
                ? lastExportDate.toLocaleTimeString(
                    'ru-RU',
                    {
                        hour: '2-digit',
                        minute: '2-digit'
                    }
                )
                : 'Ещё не было';

    }

}


// ============================================================
// MESSAGE
// ============================================================

function showDataMessage(
    message,
    type = 'success'
) {

    const container =
        document.getElementById(
            'admin-data-content'
        );

    if (!container) return;


    const oldMessage =
        container.querySelector(
            '.admin-data-message'
        );


    if (oldMessage) {
        oldMessage.remove();
    }


    const messageElement =
        document.createElement('div');


    messageElement.className =
        `admin-data-message ${type}`;


    messageElement.textContent =
        message;


    container.prepend(
        messageElement
    );


    setTimeout(
        () => {
            messageElement.remove();
        },
        3500
    );

}


// ============================================================
// HELPERS
// ============================================================

function formatFileDate(date) {

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, '0');

    const day =
        String(
            date.getDate()
        ).padStart(2, '0');


    const hours =
        String(
            date.getHours()
        ).padStart(2, '0');

    const minutes =
        String(
            date.getMinutes()
        ).padStart(2, '0');


    return `${year}-${month}-${day}_${hours}-${minutes}`;

}
