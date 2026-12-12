// ===================== АДМИН-ПАНЕЛЬ =====================

import { initAdminScores } from './adminScores.js';
import { initAdminRewards } from './adminRewards.js';
import { initAdminStudents } from './adminStudents.js';
import { initAdminFeed } from './adminFeed.js';
import { initAdminData } from './adminData.js';
import { initAdminPrint } from './adminPrint.js';

const adminModal = document.getElementById('admin-modal');

const closeAdminModalBtn =
  document.getElementById('close-admin-modal-btn');

const adminNavItems =
  document.querySelectorAll('[data-admin-section]');

const adminSections =
  document.querySelectorAll('[data-admin-section-content]');

const mobileBackBtn =
  document.getElementById('admin-mobile-back');

const mobileSectionTitle =
  document.getElementById('admin-mobile-section-title');

const mobileSectionKicker =
  document.getElementById('admin-mobile-section-kicker');

const SECTION_INFO = {
  scores: {
    title: 'Баллы',
    kicker: 'РЕЙТИНГ'
  },

  rewards: {
    title: 'Награды',
    kicker: 'НАГРАДЫ'
  },

  students: {
    title: 'Ученики',
    kicker: 'КЛАСС'
  },

  feed: {
    title: 'Лента',
    kicker: 'КЛАССНАЯ ЛЕНТА'
  },

  data: {
    title: 'Данные',
    kicker: 'БЕЗОПАСНОСТЬ'
  },

  print: {
    title: 'Печать',
    kicker: 'ДОКУМЕНТЫ'
  }
};


// ===================== ОТКРЫТЬ =====================

export function openAdminPanel() {

  if (!adminModal) {
    console.warn('admin-modal не найден');
    return;
  }

  adminModal.classList.remove('hidden');

  showAdminSection('scores');
}


// ===================== ЗАКРЫТЬ =====================

export function closeAdminPanel() {

  if (!adminModal) {
    return;
  }

  adminModal.classList.add('hidden');

  document
    .querySelector('.admin-panel')
    ?.classList.remove(
      'admin-mobile-section-open'
    );
}


// ===================== ПЕРЕКЛЮЧЕНИЕ =====================

export function showAdminSection(sectionId) {

  if (!SECTION_INFO[sectionId]) {
    return;
  }

  adminNavItems.forEach(item => {

    item.classList.toggle(
      'active',
      item.dataset.adminSection === sectionId
    );

  });


  adminSections.forEach(section => {

    section.classList.toggle(
      'active',
      section.dataset.adminSectionContent === sectionId
    );

  });


  const info =
    SECTION_INFO[sectionId];


  if (mobileSectionTitle) {
    mobileSectionTitle.textContent =
      info.title;
  }


  if (mobileSectionKicker) {
    mobileSectionKicker.textContent =
      info.kicker;
  }


  document
    .querySelector('.admin-panel')
    ?.classList.add(
      'admin-mobile-section-open'
    );
}


// ===================== НАВИГАЦИЯ =====================

function initAdminNavigation() {

  adminNavItems.forEach(item => {

    item.addEventListener(
      'click',
      () => {

        const sectionId =
          item.dataset.adminSection;

        showAdminSection(
          sectionId
        );

      }
    );

  });


  if (closeAdminModalBtn) {

    closeAdminModalBtn.addEventListener(
      'click',
      closeAdminPanel
    );

  }


  if (mobileBackBtn) {

    mobileBackBtn.addEventListener(
      'click',
      () => {

        document
          .querySelector('.admin-panel')
          ?.classList.remove(
            'admin-mobile-section-open'
          );

      }
    );

  }

}


// ===================== ИНИЦИАЛИЗАЦИЯ =====================

export function initAdminPanel() {

  initAdminNavigation();

  initAdminScores();
  initAdminRewards();
  initAdminStudents();
  initAdminFeed();
  initAdminData();
  initAdminPrint();

}