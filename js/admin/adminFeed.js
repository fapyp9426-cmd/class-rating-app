
// ===================== АДМИН — ЛЕНТА =====================

import {
    postsCol,
    onSnapshot,
    updateDoc,
    deleteDoc,
    doc
} from '../firebase.js';

import {
    escapeHtml
} from '../utils.js';

let posts = [];
let initialized = false;
let searchQuery = '';
let currentFilter = 'all';


// ============================================================
// INIT
// ============================================================

export function initAdminFeed() {

    const container =
        document.getElementById('admin-feed-content');

    if (!container) {
        console.warn(
            '[AdminFeed] admin-feed-content не найден.'
        );
        return;
    }

    renderAdminFeedInterface();
    initAdminFeedEvents();
    subscribeToPosts();

}


// ============================================================
// INTERFACE
// ============================================================

function renderAdminFeedInterface() {

    const container =
        document.getElementById('admin-feed-content');

    if (!container) return;


    container.innerHTML = `

        <div class="admin-card admin-feed-toolbar">

            <div class="admin-card-header">

                <div>

                    <div class="admin-card-title">
                        Управление публикациями
                    </div>

                    <div class="admin-card-description">
                        Редактируйте, удаляйте и закрепляйте
                        публикации классной ленты.
                    </div>

                </div>

            </div>


            <div class="admin-feed-controls">

                <div class="admin-feed-search">

                    <span class="admin-feed-search-icon">
                        🔎
                    </span>

                    <input
                        id="admin-feed-search"
                        type="search"
                        placeholder="Поиск публикации..."
                        autocomplete="off"
                    >

                </div>


                <select
                    id="admin-feed-filter"
                    class="admin-feed-filter"
                >

                    <option value="all">
                        Все публикации
                    </option>

                    <option value="news">
                        Новости
                    </option>

                    <option value="announcement">
                        Объявления
                    </option>

                    <option value="event">
                        События
                    </option>

                    <option value="wish">
                        Пожелания
                    </option>

                    <option value="pinned">
                        Закреплённые
                    </option>

                </select>

            </div>

        </div>


        <div
            id="admin-feed-list"
            class="admin-feed-list"
        ></div>

    `;

}


// ============================================================
// EVENTS
// ============================================================

function initAdminFeedEvents() {

    const searchInput =
        document.getElementById(
            'admin-feed-search'
        );

    if (searchInput) {

        searchInput.addEventListener(
            'input',
            event => {

                searchQuery =
                    event.target.value
                        .toLowerCase()
                        .trim();

                renderAdminFeedList();

            }
        );

    }


    const filter =
        document.getElementById(
            'admin-feed-filter'
        );

    if (filter) {

        filter.addEventListener(
            'change',
            event => {

                currentFilter =
                    event.target.value;

                renderAdminFeedList();

            }
        );

    }

}


// ============================================================
// FIREBASE
// ============================================================

function subscribeToPosts() {

    if (initialized) return;

    initialized = true;


    onSnapshot(
        postsCol,

        snapshot => {

            posts =
                snapshot.docs.map(
                    postDoc => ({
                        id: postDoc.id,
                        ...postDoc.data()
                    })
                );


            posts.sort(
                (a, b) =>
                    getPostTime(b) -
                    getPostTime(a)
            );


            renderAdminFeedList();

        },

        error => {

            console.error(
                '[AdminFeed] Ошибка загрузки публикаций:',
                error
            );


            const list =
                document.getElementById(
                    'admin-feed-list'
                );

            if (list) {

                list.innerHTML = `

                    <div class="admin-card">

                        <div
                            style="
                                color:#ef4444;
                                font-size:13px;
                                padding:8px 0;
                            "
                        >
                            Не удалось загрузить публикации.
                        </div>

                    </div>

                `;

            }

        }
    );

}


// ============================================================
// RENDER LIST
// ============================================================

function renderAdminFeedList() {

    const list =
        document.getElementById(
            'admin-feed-list'
        );

    if (!list) return;


    let filtered =
        posts.filter(
            post => {

                const title =
                    String(post.title || '')
                        .toLowerCase();

                const text =
                    String(post.text || '')
                        .toLowerCase();

                const matchesSearch =
                    !searchQuery ||
                    title.includes(searchQuery) ||
                    text.includes(searchQuery);


                if (!matchesSearch) {
                    return false;
                }


                if (currentFilter === 'pinned') {
                    return Boolean(post.pinned);
                }


                if (
                    currentFilter !== 'all' &&
                    (post.type || 'news') !== currentFilter
                ) {
                    return false;
                }


                return true;

            }
        );


    if (!filtered.length) {

        list.innerHTML = `

            <div class="admin-card admin-feed-empty">

                <div class="admin-feed-empty-icon">
                    📭
                </div>

                <strong>
                    Публикации не найдены
                </strong>

                <span>
                    ${
                        searchQuery
                            ? 'Попробуйте изменить запрос поиска.'
                            : 'В ленте пока нет публикаций.'
                    }
                </span>

            </div>

        `;

        return;

    }


    list.innerHTML = '';


    filtered.forEach(post => {

        list.appendChild(
            createAdminPostCard(post)
        );

    });


    bindPostActions();

}


// ============================================================
// POST CARD
// ============================================================

function createAdminPostCard(post) {

    const card =
        document.createElement('article');

    card.className =
        'admin-card admin-feed-post';


    const type =
        post.type || 'news';

    const typeData =
        getPostTypeData(type);


    const title =
        post.title || 'Без названия';

    const text =
        post.text || '';

    const author =
        post.authorName || 'Класс';

    const date =
        formatPostDate(
            post.createdAt
        );


    card.innerHTML = `

        <div class="admin-feed-post-header">

            <div class="admin-feed-post-main">

                <div
                    class="
                        admin-feed-post-type
                        ${typeData.className}
                    "
                >
                    ${typeData.icon}
                </div>


                <div class="admin-feed-post-info">

                    <div class="admin-feed-post-title-row">

                        <strong>
                            ${escapeHtml(title)}
                        </strong>

                        ${
                            post.pinned
                                ? `
                                    <span class="admin-feed-pin">
                                        Закреплено
                                    </span>
                                `
                                : ''
                        }

                    </div>


                    <div class="admin-feed-post-meta">

                        <span>
                            ${escapeHtml(author)}
                        </span>

                        <span>•</span>

                        <span>
                            ${escapeHtml(date)}
                        </span>

                        <span>•</span>

                        <span>
                            ${escapeHtml(
                                getPostTypeName(type)
                            )}
                        </span>

                    </div>

                </div>

            </div>


            <div class="admin-feed-post-actions">

                <button
                    type="button"
                    class="admin-btn admin-btn-secondary"
                    data-feed-action="edit"
                    data-post-id="${post.id}"
                >
                    ✏️
                    <span>Изменить</span>
                </button>


                <button
                    type="button"
                    class="admin-btn admin-btn-secondary"
                    data-feed-action="pin"
                    data-post-id="${post.id}"
                >
                    ${post.pinned ? '📌' : '📍'}
                    <span>
                        ${post.pinned ? 'Открепить' : 'Закрепить'}
                    </span>
                </button>


                <button
                    type="button"
                    class="admin-btn admin-btn-danger"
                    data-feed-action="delete"
                    data-post-id="${post.id}"
                >
                    🗑️
                    <span>Удалить</span>
                </button>

            </div>

        </div>


        <div class="admin-feed-post-body">

            ${
                text
                    ? escapeHtml(text)
                        .replace(/\n/g, '<br>')
                    : '<span class="admin-feed-no-text">Без текста</span>'
            }

        </div>

    `;


    return card;

}


// ============================================================
// ACTIONS
// ============================================================

function bindPostActions() {

    document
        .querySelectorAll('[data-feed-action]')
        .forEach(button => {

            button.addEventListener(
                'click',
                async () => {

                    const action =
                        button.dataset.feedAction;

                    const postId =
                        button.dataset.postId;


                    if (!action || !postId) {
                        return;
                    }


                    const post =
                        posts.find(
                            item =>
                                item.id === postId
                        );


                    if (!post) {
                        return;
                    }


                    if (action === 'edit') {

                        editPost(post);

                        return;

                    }


                    if (action === 'pin') {

                        await togglePin(
                            post,
                            button
                        );

                        return;

                    }


                    if (action === 'delete') {

                        await deletePost(
                            post,
                            button
                        );

                    }

                }
            );

        });

}


// ============================================================
// EDIT
// ============================================================

function editPost(post) {

    /*
     * Используем существующую модалку feed.js.
     * Никакой второй формы для публикаций не создаём.
     */

    const typeInput =
        document.getElementById(
            'feed-post-type'
        );

    const titleInput =
        document.getElementById(
            'feed-post-title'
        );

    const textInput =
        document.getElementById(
            'feed-post-text'
        );

    const modal =
        document.getElementById(
            'feed-create-modal'
        );

    const modalTitle =
        document.getElementById(
            'feed-create-title'
        );

    const submitButton =
        document.getElementById(
            'feed-create-submit'
        );


    if (
        !typeInput ||
        !titleInput ||
        !textInput ||
        !modal
    ) {

        alert(
            'Не удалось открыть редактор публикации.'
        );

        return;

    }


    typeInput.value =
        post.type || 'news';

    titleInput.value =
        post.title || '';

    textInput.value =
        post.text || '';


    if (modalTitle) {

        modalTitle.textContent =
            'Редактирование публикации';

    }


    if (submitButton) {

        const text =
            submitButton.querySelector('span');

        if (text) {
            text.textContent =
                'Сохранить изменения';
        }

    }


    /*
     * feed.js хранит editingPostId внутри своего модуля.
     * Поэтому здесь используем событие, которое feed.js
     * может обработать без дублирования Firebase-логики.
     */

    document.dispatchEvent(
        new CustomEvent(
            'admin-feed-edit',
            {
                detail: {
                    postId: post.id
                }
            }
        )
    );


    modal.classList.remove('hidden');

    modal.setAttribute(
        'aria-hidden',
        'false'
    );

    document.body.classList.add(
        'feed-modal-open'
    );


    setTimeout(
        () => titleInput.focus(),
        50
    );

}


// ============================================================
// PIN
// ============================================================

async function togglePin(post, button) {

    button.disabled = true;

    const oldText =
        button.innerHTML;


    button.innerHTML =
        '⏳ <span>Сохраняем...</span>';


    try {

        await updateDoc(
            doc(
                postsCol,
                post.id
            ),
            {
                pinned: !Boolean(post.pinned)
            }
        );

    } catch (error) {

        console.error(
            '[AdminFeed] Ошибка закрепления:',
            error
        );

        alert(
            'Не удалось изменить закрепление публикации.'
        );

        button.disabled = false;
        button.innerHTML = oldText;

    }

}


// ============================================================
// DELETE
// ============================================================

async function deletePost(post, button) {

    const confirmed =
        confirm(
            `Удалить публикацию «${post.title || 'Без названия'}»?\n\nЭто действие нельзя отменить.`
        );


    if (!confirmed) {
        return;
    }


    button.disabled = true;

    const oldText =
        button.innerHTML;

    button.innerHTML =
        '⏳ <span>Удаляем...</span>';


    try {

        await deleteDoc(
            doc(
                postsCol,
                post.id
            )
        );

    } catch (error) {

        console.error(
            '[AdminFeed] Ошибка удаления:',
            error
        );

        alert(
            'Не удалось удалить публикацию.'
        );

        button.disabled = false;
        button.innerHTML = oldText;

    }

}


// ============================================================
// TYPE DATA
// ============================================================

function getPostTypeData(type) {

    switch (type) {

        case 'announcement':

            return {
                className:
                    'feed-type-announcement',

                icon: '📢'
            };


        case 'event':

            return {
                className:
                    'feed-type-event',

                icon: '📅'
            };


        case 'wish':

            return {
                className:
                    'feed-type-wish',

                icon: '💬'
            };


        default:

            return {
                className:
                    'feed-type-news',

                icon: '📰'
            };

    }

}


function getPostTypeName(type) {

    switch (type) {

        case 'announcement':
            return 'Объявление';

        case 'event':
            return 'Событие';

        case 'wish':
            return 'Пожелание';

        default:
            return 'Новость';

    }

}


// ============================================================
// TIME
// ============================================================

function getPostTime(post) {

    if (!post.createdAt) {
        return 0;
    }


    if (
        typeof post.createdAt.toMillis ===
        'function'
    ) {

        return post.createdAt.toMillis();

    }


    if (
        post.createdAt instanceof Date
    ) {

        return post.createdAt.getTime();

    }


    if (
        typeof post.createdAt === 'number'
    ) {

        return post.createdAt;

    }


    return 0;

}


function formatPostDate(timestamp) {

    if (!timestamp) {
        return 'Недавно';
    }


    let date;


    if (
        typeof timestamp.toDate ===
        'function'
    ) {

        date =
            timestamp.toDate();

    } else if (
        timestamp instanceof Date
    ) {

        date =
            timestamp;

    } else if (
        typeof timestamp === 'number'
    ) {

        date =
            new Date(timestamp);

    } else {

        return 'Недавно';

    }


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return 'Недавно';

    }


    const now =
        new Date();


    const sameDay =
        date.getDate() === now.getDate() &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();


    if (sameDay) {

        return date.toLocaleTimeString(
            'ru-RU',
            {
                hour: '2-digit',
                minute: '2-digit'
            }
        );

    }


    return date.toLocaleDateString(
        'ru-RU',
        {
            day: 'numeric',
            month: 'long'
        }
    );

}
