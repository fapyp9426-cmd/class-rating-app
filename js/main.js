import './rework-styles.js';
// ===================== ТОЧКА ВХОДА =====================
import { onSnapshot, studentsCol, historyCol } from './firebase.js';
import { setStudents, setGlobalHistory } from './state.js';

import {
  renderPodium, renderStudentsList, renderSelectOptions,
  renderGlobalHistory, renderManageStudentsList, updateTotalStudents
} from './render.js';
import { initSort } from './sort.js';
import { initAutoSeason } from './seasons.js';
import { updatePrintPreview, initPrint } from './print.js';
import { editStudent, deleteStudent, setScorePreset, initStudentForms } from './students.js';
import { initBackup } from './backup.js';
import { initAuth } from './auth.js';
import { initUI } from './ui.js';
import {
  MAINTENANCE_MODE,
  initMaintenance
} from './maintenance.js';
import {
  initLoading,
  markDataReady,
  showLoadingError
} from './loading.js';
import { initNavigation } from './navigation.js';
import {
  initFeed,
  updateFeedTeacherUI
} from './feed.js';
import {
  initProfilePrototype
} from './profilePrototype.js';

// Экран загрузки показываем всегда. Он сам уйдёт, когда Firestore
// пришлёт первый успешный снимок данных (или покажет ошибку).
initLoading();
initMaintenance();

if (!MAINTENANCE_MODE) {

  function renderAll() {
    try {
      renderPodium();
      renderStudentsList();
      renderSelectOptions();
      renderGlobalHistory();
      renderManageStudentsList();
      updatePrintPreview();
      updateTotalStudents();
    } catch (err) {
      console.error('Ошибка внутри renderAll:', err);
    }
  }

  onSnapshot(studentsCol, snapshot => {
    const students = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
    students.sort((a, b) => b.score - a.score);
    setStudents(students);
    markDataReady('students', {
      docs: snapshot.docs.length,
      fromCache: snapshot.metadata?.fromCache
    });
    renderAll();
  }, err => {
    console.error('students onSnapshot error:', err);
    showLoadingError(
      'Не удалось загрузить учеников. Проверьте доступ к Firestore.',
      () => window.location.reload()
    );
  });

  onSnapshot(historyCol, snapshot => {
    const globalHistory = snapshot.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    setGlobalHistory(globalHistory);
    markDataReady('history', {
      docs: snapshot.docs.length,
      fromCache: snapshot.metadata?.fromCache
    });
    renderAll();
  }, err => {
    console.error('history onSnapshot error:', err);
    showLoadingError(
      'Не удалось загрузить историю. Проверьте доступ к Firestore.',
      () => window.location.reload()
    );
  });

  initSort(renderStudentsList);
  initPrint();
  initStudentForms();
  initBackup();
  initAuth(
    updatePrintPreview,
    updateFeedTeacherUI
  );
  initUI();
  initAutoSeason();
  initNavigation();
  initFeed();
  initProfilePrototype();

  // Функции для inline onclick в HTML.
  window.editStudent = editStudent;
  window.deleteStudent = deleteStudent;
  window.setScorePreset = setScorePreset;

} else {
  // В режиме обслуживания Firestore не грузим, но крутилку не оставляем.
  markDataReady('maintenance');
}
// ===================== /ТОЧКА ВХОДА =====================
