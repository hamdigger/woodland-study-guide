/**
 * scores.js — User management and score persistence for Woodland Clinic Study Guide
 * Depends on: nothing (pure localStorage)
 * Exposes: window.Scores
 */

(() => {
  'use strict';

  const STORAGE_KEY = 'wc_users';
  const MAX_USERS = 20;
  const MAX_NAME_LENGTH = 30;
  const MAX_SCORES_KEPT = 5;

  // ---------------------------------------------------------------------------
  // UUID v4 (Math.random-based, no crypto needed)
  // ---------------------------------------------------------------------------
  const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  /**
   * Returns the canonical empty scores map for a new user.
   * Keys q1–q12 each start as an empty array.
   */
  const emptyScores = () => {
    const s = {};
    for (let i = 1; i <= 12; i++) {
      s[`q${i}`] = [];
    }
    return s;
  };

  // ---------------------------------------------------------------------------
  // Core load / save
  // ---------------------------------------------------------------------------

  const load = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { users: [] };
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.users)) return { users: [] };
      return parsed;
    } catch {
      return { users: [] };
    }
  };

  const save = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  // ---------------------------------------------------------------------------
  // User queries
  // ---------------------------------------------------------------------------

  const getUsers = () => {
    const data = load();
    return [...data.users].sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
    );
  };

  const getUserById = (id) => {
    const data = load();
    return data.users.find((u) => u.id === id) ?? null;
  };

  // ---------------------------------------------------------------------------
  // User mutations
  // ---------------------------------------------------------------------------

  const createUser = (name) => {
    const trimmed = (name ?? '').trim();

    if (!trimmed) {
      throw new Error('Name is required.');
    }
    if (trimmed.length > MAX_NAME_LENGTH) {
      throw new Error(`Name must be ${MAX_NAME_LENGTH} characters or fewer.`);
    }

    const data = load();

    if (data.users.length >= MAX_USERS) {
      throw new Error(
        `Maximum of ${MAX_USERS} users reached. Please delete a user before adding a new one.`
      );
    }

    const now = new Date().toISOString();
    const user = {
      id: generateUUID(),
      name: trimmed,
      created: now,
      scores: emptyScores(),
      lastActive: now,
    };

    data.users.push(user);
    save(data);
    return user;
  };

  const deleteUser = (id) => {
    const data = load();
    data.users = data.users.filter((u) => u.id !== id);
    save(data);
  };

  const updateLastActive = (id) => {
    const data = load();
    const user = data.users.find((u) => u.id === id);
    if (user) {
      user.lastActive = new Date().toISOString();
      save(data);
    }
  };

  // ---------------------------------------------------------------------------
  // Score mutations
  // ---------------------------------------------------------------------------

  /**
   * Adds a score entry to a user's section history.
   * Each entry is stored as { score, ts } (timestamp ISO string).
   * Only the last MAX_SCORES_KEPT entries are retained (newest first).
   *
   * @param {string} userId
   * @param {string} sectionId  e.g. 'q1'
   * @param {number} score      integer 0–100
   */
  const addScore = (userId, sectionId, score) => {
    if (typeof score !== 'number' || score < 0 || score > 100) {
      throw new Error('Score must be a number between 0 and 100.');
    }

    const data = load();
    const user = data.users.find((u) => u.id === userId);
    if (!user) throw new Error(`User ${userId} not found.`);

    if (!user.scores) user.scores = emptyScores();
    if (!Array.isArray(user.scores[sectionId])) {
      user.scores[sectionId] = [];
    }

    const entry = { score: Math.round(score), ts: new Date().toISOString() };

    // Prepend newest, keep only MAX_SCORES_KEPT
    user.scores[sectionId] = [entry, ...user.scores[sectionId]].slice(
      0,
      MAX_SCORES_KEPT
    );
    user.lastActive = new Date().toISOString();

    save(data);
  };

  // ---------------------------------------------------------------------------
  // Score queries
  // (Handles both legacy plain-number arrays and new { score, ts } arrays)
  // ---------------------------------------------------------------------------

  /**
   * Normalises a raw entry from storage into { score, ts }.
   */
  const normaliseEntry = (entry) => {
    if (typeof entry === 'number') return { score: entry, ts: null };
    return entry;
  };

  const getSectionEntries = (userId, sectionId) => {
    const user = getUserById(userId);
    if (!user || !user.scores || !Array.isArray(user.scores[sectionId])) {
      return [];
    }
    return user.scores[sectionId].map(normaliseEntry);
  };

  /**
   * Returns the highest score for a section, or null if no attempts.
   */
  const getBestScore = (userId, sectionId) => {
    const entries = getSectionEntries(userId, sectionId);
    if (!entries.length) return null;
    return Math.max(...entries.map((e) => e.score));
  };

  /**
   * Returns the most recent score (index 0) for a section, or null.
   */
  const getLastScore = (userId, sectionId) => {
    const entries = getSectionEntries(userId, sectionId);
    if (!entries.length) return null;
    return entries[0].score;
  };

  /**
   * Returns the number of recorded attempts for a section.
   */
  const getAttempts = (userId, sectionId) => {
    return getSectionEntries(userId, sectionId).length;
  };

  /**
   * Returns up to `limit` recent score entries across all sections,
   * sorted newest-first. Each entry is { sectionId, score, ts }.
   *
   * @param {string} userId
   * @param {number} [limit=10]
   * @returns {{ sectionId: string, score: number, ts: string|null }[]}
   */
  const getRecentActivity = (userId, limit = 10) => {
    const user = getUserById(userId);
    if (!user || !user.scores) return [];

    const allEntries = [];

    for (const sectionId of Object.keys(user.scores)) {
      const entries = user.scores[sectionId].map(normaliseEntry);
      for (const entry of entries) {
        allEntries.push({ sectionId, score: entry.score, ts: entry.ts });
      }
    }

    // Sort newest-first; entries without a timestamp sink to bottom
    allEntries.sort((a, b) => {
      if (!a.ts && !b.ts) return 0;
      if (!a.ts) return 1;
      if (!b.ts) return -1;
      return new Date(b.ts) - new Date(a.ts);
    });

    return allEntries.slice(0, limit);
  };

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  window.Scores = {
    load,
    save,
    getUsers,
    getUserById,
    createUser,
    deleteUser,
    updateLastActive,
    addScore,
    getBestScore,
    getLastScore,
    getAttempts,
    getRecentActivity,
  };
})();
