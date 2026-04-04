/**
 * app.js — Main router, navigation, and user management UI
 * Depends on: window.WC_DATA, window.Scores, window.Quiz, window.Print
 * Exposes: window.App
 */

(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const App = {
    currentUser: null,      // full user object
    currentSection: 'dashboard',
    currentMode: 'study',   // 'study' | 'quiz'
  };

  // ---------------------------------------------------------------------------
  // Utility helpers
  // ---------------------------------------------------------------------------

  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  /**
   * Returns a human-readable relative time string (e.g. "3 hours ago").
   * Falls back to formatted date if ts is null.
   */
  const relativeTime = (isoStr) => {
    if (!isoStr) return 'unknown';
    const diff = Date.now() - new Date(isoStr).getTime();
    const minutes = Math.floor(diff / 60_000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(isoStr).toLocaleDateString();
  };

  const formatDate = (isoStr) => {
    if (!isoStr) return '—';
    return new Date(isoStr).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  /**
   * Returns the average best score across all 13 sections for a user.
   * Only counts sections that have at least one attempt.
   */
  const averageBestScore = (user) => {
    if (!user || !user.scores) return null;
    const sectionIds = Object.keys(user.scores);
    const bests = sectionIds
      .map((id) => Scores.getBestScore(user.id, id))
      .filter((s) => s !== null);
    if (!bests.length) return null;
    return Math.round(bests.reduce((a, b) => a + b, 0) / bests.length);
  };

  /** Returns the section object from WC_DATA by id, or null. */
  const getSection = (id) => {
    if (!window.WC_DATA || !Array.isArray(window.WC_DATA.sections)) return null;
    return window.WC_DATA.sections.find((s) => s.id === id) ?? null;
  };

  /** Returns a CSS class based on numeric score. */
  const scoreClass = (score) => {
    if (score === null || score === undefined) return '';
    if (score >= 80) return 'score-great';
    if (score >= 60) return 'score-ok';
    return 'score-poor';
  };

  const progressBarHTML = (score) => {
    if (score === null || score === undefined) {
      return '<div class="progress-bar-wrap"><div class="progress-bar progress-none"></div></div>';
    }
    const cls = scoreClass(score);
    return `<div class="progress-bar-wrap" title="${score}%">
              <div class="progress-bar ${cls}" style="width:${score}%"></div>
            </div>`;
  };

  // ---------------------------------------------------------------------------
  // Session helpers
  // ---------------------------------------------------------------------------

  const SESSION_KEY = 'currentUserId';

  const getSessionUserId = () => sessionStorage.getItem(SESSION_KEY);
  const setSessionUserId = (id) => sessionStorage.setItem(SESSION_KEY, id);
  const clearSessionUserId = () => sessionStorage.removeItem(SESSION_KEY);

  // ---------------------------------------------------------------------------
  // User Selection Overlay
  // ---------------------------------------------------------------------------

  let _overlay = null;

  const buildOverlay = () => {
    const overlay = document.createElement('div');
    overlay.id = 'user-overlay';
    overlay.className = 'overlay';
    overlay.innerHTML = `
      <div class="overlay-panel" role="dialog" aria-modal="true" aria-labelledby="overlay-title">
        <h2 id="overlay-title" class="overlay-title">Who's studying today?</h2>
        <div id="overlay-user-list" class="overlay-user-list"></div>
        <div id="overlay-new-user-section" class="overlay-new-user-section">
          <button id="overlay-new-btn" class="btn btn-primary">+ New User</button>
          <div id="overlay-new-form" class="overlay-new-form hidden">
            <input id="overlay-name-input" type="text" maxlength="30"
                   placeholder="Enter name (max 30 chars)" class="overlay-name-input"
                   autocomplete="off" />
            <div id="overlay-name-error" class="overlay-error" role="alert"></div>
            <div class="overlay-form-actions">
              <button id="overlay-create-btn" class="btn btn-primary">Create</button>
              <button id="overlay-cancel-new-btn" class="btn btn-outline">Cancel</button>
            </div>
          </div>
        </div>
      </div>`;
    return overlay;
  };

  const renderUserList = () => {
    const list = document.getElementById('overlay-user-list');
    if (!list) return;

    const users = Scores.getUsers();

    if (!users.length) {
      list.innerHTML = '<p class="overlay-empty">No users yet. Create one to get started!</p>';
      return;
    }

    list.innerHTML = '';
    users.forEach((user) => {
      const avg = averageBestScore(user);
      const avgText = avg !== null ? `${avg}%` : 'No attempts yet';
      const lastText = user.lastActive ? `Last active: ${relativeTime(user.lastActive)}` : '';

      const row = document.createElement('div');
      row.className = 'overlay-user-row';
      row.innerHTML = `
        <button class="overlay-user-select" data-id="${esc(user.id)}" aria-label="Study as ${esc(user.name)}">
          <span class="overlay-user-name">${esc(user.name)}</span>
          <span class="overlay-user-meta">${lastText}</span>
          <span class="overlay-user-avg ${scoreClass(avg)}">${esc(avgText)}</span>
        </button>
        <button class="overlay-user-delete btn-icon" data-id="${esc(user.id)}"
                title="Delete ${esc(user.name)}" aria-label="Delete ${esc(user.name)}">✕</button>`;

      row.querySelector('.overlay-user-select').addEventListener('click', () => {
        selectUser(user.id);
      });

      row.querySelector('.overlay-user-delete').addEventListener('click', (e) => {
        e.stopPropagation();
        confirmDeleteUser(user.id, user.name);
      });

      list.appendChild(row);
    });
  };

  const showNewUserForm = () => {
    document.getElementById('overlay-new-form').classList.remove('hidden');
    document.getElementById('overlay-new-btn').classList.add('hidden');
    document.getElementById('overlay-name-input').focus();
  };

  const hideNewUserForm = () => {
    document.getElementById('overlay-new-form').classList.add('hidden');
    document.getElementById('overlay-new-btn').classList.remove('hidden');
    document.getElementById('overlay-name-input').value = '';
    document.getElementById('overlay-name-error').textContent = '';
  };

  const attemptCreateUser = () => {
    const input = document.getElementById('overlay-name-input');
    const errorEl = document.getElementById('overlay-name-error');
    const name = input.value;

    errorEl.textContent = '';
    try {
      const user = Scores.createUser(name);
      renderUserList();
      hideNewUserForm();
      selectUser(user.id);
    } catch (err) {
      errorEl.textContent = err.message;
      input.focus();
    }
  };

  const confirmDeleteUser = (id, name) => {
    // Inline confirmation: replace the row with a confirm prompt
    const list = document.getElementById('overlay-user-list');
    const rows = list.querySelectorAll('.overlay-user-row');
    rows.forEach((row) => {
      const selectBtn = row.querySelector('.overlay-user-select');
      if (selectBtn && selectBtn.dataset.id === id) {
        const confirm = document.createElement('div');
        confirm.className = 'overlay-delete-confirm';
        confirm.innerHTML = `
          <span>Delete <strong>${esc(name)}</strong>? All scores will be lost.</span>
          <button class="btn btn-danger btn-sm confirm-yes">Delete</button>
          <button class="btn btn-outline btn-sm confirm-no">Cancel</button>`;
        row.replaceWith(confirm);

        confirm.querySelector('.confirm-yes').addEventListener('click', () => {
          Scores.deleteUser(id);
          // If deleted user was in session, clear session
          if (getSessionUserId() === id) clearSessionUserId();
          renderUserList();
        });
        confirm.querySelector('.confirm-no').addEventListener('click', () => {
          renderUserList();
        });
      }
    });
  };

  const showUserOverlay = () => {
    if (!_overlay) {
      _overlay = buildOverlay();
      document.body.appendChild(_overlay);

      // Wire up static buttons
      _overlay.querySelector('#overlay-new-btn').addEventListener('click', showNewUserForm);
      _overlay.querySelector('#overlay-cancel-new-btn').addEventListener('click', hideNewUserForm);
      _overlay.querySelector('#overlay-create-btn').addEventListener('click', attemptCreateUser);
      _overlay.querySelector('#overlay-name-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') attemptCreateUser();
        if (e.key === 'Escape') hideNewUserForm();
      });
    }

    _overlay.classList.remove('hidden');
    renderUserList();
  };

  const hideUserOverlay = () => {
    if (_overlay) _overlay.classList.add('hidden');
  };

  const selectUser = (userId) => {
    const user = Scores.getUserById(userId);
    if (!user) return;
    App.currentUser = user;
    setSessionUserId(userId);
    Scores.updateLastActive(userId);
    hideUserOverlay();
    renderApp();
  };

  // ---------------------------------------------------------------------------
  // Header
  // ---------------------------------------------------------------------------

  const renderHeader = () => {
    const header = document.getElementById('app-header');
    if (!header) return;
    const userName = App.currentUser ? esc(App.currentUser.name) : '—';
    header.innerHTML = `
      <div class="header-left">
        <h1 class="header-brand">&#127794; Woodland Clinic Study Guide</h1>
      </div>
      <div class="header-center">
        <span class="header-user-label">Studying as: <strong>${userName}</strong></span>
        <button class="btn btn-sm btn-outline" id="switch-user-btn">Switch User</button>
      </div>
      <div class="header-right">
        <button class="btn btn-sm btn-outline" id="print-btn">&#128424; Print Scorecard</button>
      </div>`;

    document.getElementById('switch-user-btn').addEventListener('click', () => {
      clearSessionUserId();
      App.currentUser = null;
      showUserOverlay();
    });

    document.getElementById('print-btn').addEventListener('click', () => {
      if (window.Print && App.currentUser) {
        Print.open(App.currentUser);
      }
    });
  };

  // ---------------------------------------------------------------------------
  // Navigation / Tab Bar
  // ---------------------------------------------------------------------------

  const ALL_TABS = [
    { id: 'dashboard', label: 'Dashboard' },
    ...(() => {
      if (!window.WC_DATA || !Array.isArray(window.WC_DATA.sections)) {
        return Array.from({ length: 13 }, (_, i) => ({
          id: `q${i + 1}`,
          label: `Q${i + 1}`,
        }));
      }
      return window.WC_DATA.sections.map((s) => ({
        id: s.id,
        label: s.shortTitle || s.id.toUpperCase(),
      }));
    })(),
  ];

  const renderTabBar = () => {
    const nav = document.getElementById('app-nav');
    if (!nav) return;

    nav.innerHTML = '';
    ALL_TABS.forEach(({ id, label }) => {
      const btn = document.createElement('button');
      btn.className = `tab-btn${App.currentSection === id ? ' tab-active' : ''}`;
      btn.dataset.section = id;
      btn.textContent = label;
      btn.addEventListener('click', () => App.navigateTo(id));
      nav.appendChild(btn);
    });
  };

  // ---------------------------------------------------------------------------
  // Dashboard View
  // ---------------------------------------------------------------------------

  const renderDashboard = (containerEl) => {
    if (!App.currentUser) return;
    const user = App.currentUser;

    const sections = window.WC_DATA?.sections ?? [];

    // Summary table rows
    const tableRows = sections
      .map((section) => {
        const best = Scores.getBestScore(user.id, section.id);
        const last = Scores.getLastScore(user.id, section.id);
        const attempts = Scores.getAttempts(user.id, section.id);
        const bestText = best !== null ? `<span class="${scoreClass(best)}">${best}%</span>` : '—';
        const lastText = last !== null ? `<span class="${scoreClass(last)}">${last}%</span>` : '—';

        return `<tr>
          <td class="section-name-cell">${esc(section.shortTitle || section.id)}</td>
          <td class="score-cell">${bestText}</td>
          <td class="score-cell">${lastText}</td>
          <td class="attempts-cell">${attempts}</td>
          <td class="progress-cell">${progressBarHTML(best)}</td>
        </tr>`;
      })
      .join('');

    // Recent activity
    const activity = Scores.getRecentActivity(user.id, 10);
    const activityHTML = activity.length
      ? activity
          .map((entry) => {
            const section = getSection(entry.sectionId);
            const sectionLabel = section
              ? esc(section.shortTitle || entry.sectionId)
              : esc(entry.sectionId);
            return `<li class="activity-item">
              <span class="activity-section">${sectionLabel}</span>
              <span class="activity-score ${scoreClass(entry.score)}">${entry.score}%</span>
              <span class="activity-time">${relativeTime(entry.ts)}</span>
            </li>`;
          })
          .join('')
      : '<li class="activity-empty">No activity yet. Take a quiz to get started!</li>';

    containerEl.innerHTML = `
      <div class="dashboard-view">
        <div class="view-header">
          <h2>Your Progress Dashboard</h2>
          <button class="btn btn-primary" id="practice-all-btn">Practice All Sections</button>
        </div>

        <div class="dashboard-table-wrap">
          <table class="progress-table">
            <thead>
              <tr>
                <th>Section</th>
                <th>Best Score</th>
                <th>Last Score</th>
                <th>Attempts</th>
                <th>Progress</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>

        <div class="recent-activity">
          <h3>Recent Activity</h3>
          <ul class="activity-list">${activityHTML}</ul>
        </div>
      </div>`;

    document.getElementById('practice-all-btn').addEventListener('click', startPracticeAll);
  };

  // ---------------------------------------------------------------------------
  // Practice-All (mixed quiz)
  // ---------------------------------------------------------------------------

  const startPracticeAll = () => {
    const sections = window.WC_DATA?.sections ?? [];
    const QUESTIONS_PER_SECTION = 3;

    // Fisher-Yates on a fresh array
    const shuffle = (arr) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    const mixed = [];
    sections.forEach((section) => {
      const qs = shuffle(section.questions ?? []).slice(0, QUESTIONS_PER_SECTION);
      mixed.push(...qs);
    });

    const shuffledMixed = shuffle(mixed);

    const content = document.getElementById('app-content');
    content.innerHTML = `
      <div class="section-view">
        <div class="section-header">
          <h2>Practice All Sections</h2>
          <button class="btn btn-outline" id="back-to-dashboard-btn">← Back to Dashboard</button>
        </div>
        <div id="quiz-container" class="quiz-container"></div>
      </div>`;

    document.getElementById('back-to-dashboard-btn').addEventListener('click', () => {
      App.navigateTo('dashboard');
    });

    Quiz.start('practice-all', App.currentUser?.id, shuffledMixed);
    Quiz.renderQuestion(document.getElementById('quiz-container'));
  };

  // ---------------------------------------------------------------------------
  // Section View
  // ---------------------------------------------------------------------------

  const renderSection = (containerEl, sectionId) => {
    const section = getSection(sectionId);
    if (!section) {
      containerEl.innerHTML = `<p class="view-error">Section "${esc(sectionId)}" not found.</p>`;
      return;
    }

    containerEl.innerHTML = `
      <div class="section-view">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">${esc(section.title || section.shortTitle)}</h2>
            ${section.description ? `<p class="section-description">${esc(section.description)}</p>` : ''}
          </div>
          <div class="mode-toggle">
            <button class="btn mode-btn${App.currentMode === 'study' ? ' mode-active' : ''}"
                    id="study-mode-btn">&#128218; Study Mode</button>
            <button class="btn mode-btn${App.currentMode === 'contest' ? ' mode-active' : ''}"
                    id="contest-mode-btn">&#127942; Contest</button>
            <button class="btn mode-btn${App.currentMode === 'quiz' ? ' mode-active' : ''}"
                    id="quiz-mode-btn">&#9999;&#65039; Quiz Mode</button>
          </div>
        </div>

        <div id="section-content" class="section-content"></div>
      </div>`;

    document.getElementById('study-mode-btn').addEventListener('click', () => App.setMode('study'));
    document.getElementById('contest-mode-btn').addEventListener('click', () => App.setMode('contest'));
    document.getElementById('quiz-mode-btn').addEventListener('click', () => App.setMode('quiz'));

    renderSectionContent(section);
  };

  const renderSectionContent = (section) => {
    const content = document.getElementById('section-content');
    if (!content) return;

    if (App.currentMode === 'study') {
      content.innerHTML = `<div class="study-content">${section.studyHTML ?? '<p>No study content available.</p>'}</div>`;
    } else if (App.currentMode === 'contest') {
      content.innerHTML = `<div class="contest-content">${section.contestHTML ?? '<p>No contest content available for this section.</p>'}</div>`;
    } else {
      content.innerHTML = '<div id="quiz-container" class="quiz-container"></div>';
      Quiz.start(section.id, App.currentUser?.id);
      Quiz.renderQuestion(document.getElementById('quiz-container'));
    }
  };

  // ---------------------------------------------------------------------------
  // Main render dispatcher
  // ---------------------------------------------------------------------------

  const renderApp = () => {
    if (!App.currentUser) {
      showUserOverlay();
      return;
    }

    // Refresh user object from storage in case scores changed
    App.currentUser = Scores.getUserById(App.currentUser.id) ?? App.currentUser;

    renderHeader();
    renderTabBar();

    const content = document.getElementById('app-content');
    if (!content) return;

    if (App.currentSection === 'dashboard') {
      renderDashboard(content);
    } else {
      renderSection(content, App.currentSection);
    }
  };

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  App.navigateTo = (sectionId) => {
    App.currentSection = sectionId;
    App.currentMode = 'study'; // reset to study when changing sections
    Quiz.reset();

    // Update URL hash without triggering another render via hashchange
    _suppressHashChange = true;
    window.location.hash = sectionId;
    _suppressHashChange = false;

    renderApp();
  };

  App.setMode = (mode) => {
    if (mode !== 'study' && mode !== 'contest' && mode !== 'quiz') return;
    App.currentMode = mode;
    Quiz.reset();

    // Update mode toggle button states
    const studyBtn = document.getElementById('study-mode-btn');
    const contestBtn = document.getElementById('contest-mode-btn');
    const quizBtn = document.getElementById('quiz-mode-btn');
    if (studyBtn) studyBtn.classList.toggle('mode-active', mode === 'study');
    if (contestBtn) contestBtn.classList.toggle('mode-active', mode === 'contest');
    if (quizBtn) quizBtn.classList.toggle('mode-active', mode === 'quiz');

    // Re-render just the section content area
    if (App.currentSection !== 'dashboard') {
      const section = getSection(App.currentSection);
      if (section) renderSectionContent(section);
    }
  };

  let _suppressHashChange = false;

  const handleHashChange = () => {
    if (_suppressHashChange) return;
    const hash = window.location.hash.replace('#', '').trim();
    const validIds = ALL_TABS.map((t) => t.id);
    if (hash && validIds.includes(hash)) {
      App.currentSection = hash;
      App.currentMode = 'study';
      Quiz.reset();
      renderApp();
    }
  };

  // ---------------------------------------------------------------------------
  // Initialization
  // ---------------------------------------------------------------------------

  App.init = () => {
    // Determine initial section from URL hash
    const hash = window.location.hash.replace('#', '').trim();
    const validIds = ALL_TABS.map((t) => t.id);
    if (hash && validIds.includes(hash)) {
      App.currentSection = hash;
    } else {
      App.currentSection = 'dashboard';
    }

    // Check session for existing user
    const sessionId = getSessionUserId();
    if (sessionId) {
      const user = Scores.getUserById(sessionId);
      if (user) {
        App.currentUser = user;
        Scores.updateLastActive(user.id);
      }
    }

    window.addEventListener('hashchange', handleHashChange);

    if (App.currentUser) {
      renderApp();
    } else {
      // Render shell first so overlay has a backdrop
      renderHeader();
      showUserOverlay();
    }
  };

  // ---------------------------------------------------------------------------
  // Expose
  // ---------------------------------------------------------------------------

  window.App = App;

  // Auto-init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', App.init);
  } else {
    App.init();
  }
})();
