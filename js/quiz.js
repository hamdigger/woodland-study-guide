/**
 * quiz.js — Quiz engine for Woodland Clinic Study Guide
 * Depends on: window.WC_DATA, window.Scores
 * Exposes: window.Quiz
 */

(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Internal state
  // ---------------------------------------------------------------------------

  let _sectionId = null;
  let _userId = null;
  let _questions = [];     // shuffled question objects for this session
  let _currentIdx = 0;
  let _answers = [];       // [{ answerGiven: number|null, correct: bool }]
  let _answered = false;   // has the current question been answered?

  // ---------------------------------------------------------------------------
  // Utilities
  // ---------------------------------------------------------------------------

  /** Fisher-Yates shuffle — returns a new shuffled array */
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /** Returns the WC_DATA section object for the given sectionId, or null. */
  const getSection = (id) => {
    if (!window.WC_DATA || !Array.isArray(window.WC_DATA.sections)) return null;
    return window.WC_DATA.sections.find((s) => s.id === id) ?? null;
  };

  /** Escapes HTML special chars to prevent XSS in question/option text. */
  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const LABELS = ['A', 'B', 'C', 'D'];

  // ---------------------------------------------------------------------------
  // Quiz lifecycle
  // ---------------------------------------------------------------------------

  /**
   * Initialises a new quiz session for `sectionId` and `userId`.
   * Questions are pulled from WC_DATA and shuffled.
   *
   * @param {string} sectionId  e.g. 'q1' or the special 'practice-all' id
   * @param {string} userId
   * @param {Object[]} [overrideQuestions]  pre-built question array (for mixed quiz)
   */
  const start = (sectionId, userId, overrideQuestions) => {
    _sectionId = sectionId;
    _userId = userId;
    _currentIdx = 0;
    _answers = [];
    _answered = false;

    if (overrideQuestions) {
      _questions = overrideQuestions;
      return;
    }

    const section = getSection(sectionId);
    if (!section || !Array.isArray(section.questions)) {
      console.error(`Quiz.start: no questions found for section "${sectionId}"`);
      _questions = [];
      return;
    }

    _questions = shuffle(section.questions);
    // Pre-fill answers array
    _answers = _questions.map(() => ({ answerGiven: null, correct: false }));
  };

  // ---------------------------------------------------------------------------
  // Rendering — question
  // ---------------------------------------------------------------------------

  /**
   * Renders the current question into `containerEl`.
   *
   * @param {HTMLElement} containerEl
   */
  const renderQuestion = (containerEl) => {
    containerEl.innerHTML = '';

    if (!_questions.length) {
      containerEl.innerHTML =
        '<p class="quiz-error">No questions available for this section.</p>';
      return;
    }

    const q = _questions[_currentIdx];
    const total = _questions.length;
    const questionNum = _currentIdx + 1;

    const progress = document.createElement('div');
    progress.className = 'quiz-progress';
    progress.innerHTML = `
      <span class="quiz-progress-label">Question ${questionNum} of ${total}</span>
      <div class="quiz-progress-bar-wrap">
        <div class="quiz-progress-bar" style="width:${((questionNum - 1) / total) * 100}%"></div>
      </div>`;

    const questionText = document.createElement('p');
    questionText.className = 'quiz-question-text';
    // Support both q.text (spec) and q.question (legacy)
    questionText.textContent = q.text ?? q.question ?? '';

    const optionsList = document.createElement('div');
    optionsList.className = 'quiz-options';

    (q.options ?? []).forEach((optionText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'answer-btn';
      btn.dataset.idx = idx;
      btn.innerHTML = `<span class="answer-label">${LABELS[idx]}</span> ${esc(optionText)}`;
      btn.addEventListener('click', () => {
        if (_answered) return;
        const result = submitAnswer(idx);
        renderFeedback(containerEl, result);
      });
      optionsList.appendChild(btn);
    });

    containerEl.appendChild(progress);
    containerEl.appendChild(questionText);
    containerEl.appendChild(optionsList);
  };

  // ---------------------------------------------------------------------------
  // Answer submission
  // ---------------------------------------------------------------------------

  /**
   * Processes an answer selection.
   *
   * @param {number} optionIdx  0-based index of the chosen option
   * @returns {{ correct: boolean, correctIdx: number, explanation: string }}
   */
  const submitAnswer = (optionIdx) => {
    if (_answered) {
      console.warn('Quiz.submitAnswer called after question already answered.');
      return;
    }

    const q = _questions[_currentIdx];
    // Support both q.correct (spec) and q.answer (legacy)
    const correctIdx = q.correct ?? q.answer ?? 0;
    const correct = optionIdx === correctIdx;

    _answers[_currentIdx] = { answerGiven: optionIdx, correct };
    _answered = true;

    return {
      correct,
      correctIdx,
      explanation: q.explanation ?? '',
    };
  };

  // ---------------------------------------------------------------------------
  // Rendering — feedback
  // ---------------------------------------------------------------------------

  /**
   * Highlights correct/wrong answers and shows explanation + next button.
   *
   * @param {HTMLElement} containerEl  same container passed to renderQuestion
   * @param {{ correct: boolean, correctIdx: number, explanation: string }} result
   */
  const renderFeedback = (containerEl, result) => {
    const buttons = containerEl.querySelectorAll('.answer-btn');

    buttons.forEach((btn) => {
      btn.classList.add('answer-disabled');
      btn.disabled = true;

      const idx = parseInt(btn.dataset.idx, 10);
      if (idx === result.correctIdx) {
        btn.classList.add('answer-correct');
      } else if (idx === _answers[_currentIdx].answerGiven && !result.correct) {
        btn.classList.add('answer-wrong');
      }
    });

    // Feedback banner
    const feedback = document.createElement('div');
    feedback.className = `quiz-feedback ${result.correct ? 'quiz-feedback-correct' : 'quiz-feedback-wrong'}`;

    const statusText = result.correct ? '✓ Correct!' : '✗ Incorrect';
    const correctOptionText =
      _questions[_currentIdx].options?.[result.correctIdx] ?? '';

    feedback.innerHTML = `
      <div class="quiz-feedback-status">${statusText}</div>
      ${
        !result.correct
          ? `<div class="quiz-feedback-answer">
               Correct answer: <strong>${LABELS[result.correctIdx]}. ${esc(correctOptionText)}</strong>
             </div>`
          : ''
      }
      ${
        result.explanation
          ? `<div class="quiz-feedback-explanation">${esc(result.explanation)}</div>`
          : ''
      }`;

    const isLastQuestion = _currentIdx === _questions.length - 1;
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-primary quiz-next-btn';
    nextBtn.textContent = isLastQuestion ? 'See Results' : 'Next Question';
    nextBtn.addEventListener('click', () => {
      const { done } = next();
      if (done) {
        renderResults(containerEl, _userId);
      } else {
        renderQuestion(containerEl);
      }
    });

    feedback.appendChild(nextBtn);
    containerEl.appendChild(feedback);
  };

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  /**
   * Advances to the next question.
   * @returns {{ done: boolean }}
   */
  const next = () => {
    _answered = false;
    if (_currentIdx < _questions.length - 1) {
      _currentIdx++;
      return { done: false };
    }
    return { done: true };
  };

  // ---------------------------------------------------------------------------
  // Score calculation
  // ---------------------------------------------------------------------------

  /**
   * Calculates final score as an integer 0–100.
   * @returns {number}
   */
  const getScore = () => {
    if (!_answers.length) return 0;
    const correct = _answers.filter((a) => a.correct).length;
    return Math.round((correct / _answers.length) * 100);
  };

  // ---------------------------------------------------------------------------
  // Rendering — results
  // ---------------------------------------------------------------------------

  /**
   * Renders the final results screen and saves the score.
   *
   * @param {HTMLElement} containerEl
   * @param {string} userId
   */
  const renderResults = (containerEl, userId) => {
    const score = getScore();
    const correct = _answers.filter((a) => a.correct).length;
    const total = _answers.length;

    // Save score (skip for practice-all since it uses multiple section ids)
    if (_sectionId && _sectionId !== 'practice-all' && userId) {
      try {
        Scores.addScore(userId, _sectionId, score);
      } catch (err) {
        console.error('Quiz.renderResults: failed to save score', err);
      }
    }

    const emoji = score >= 80 ? '🌲' : score >= 60 ? '🌿' : '🍂';
    const scoreClass =
      score >= 80 ? 'score-great' : score >= 60 ? 'score-ok' : 'score-poor';

    // Build per-question breakdown
    const breakdownRows = _answers
      .map((ans, i) => {
        const q = _questions[i];
        const icon = ans.correct ? '✓' : '✗';
        const rowClass = ans.correct ? 'breakdown-correct' : 'breakdown-wrong';
        return `<tr class="${rowClass}">
          <td>${i + 1}</td>
          <td>${esc(q.question)}</td>
          <td class="breakdown-icon">${icon}</td>
        </tr>`;
      })
      .join('');

    containerEl.innerHTML = `
      <div class="quiz-results">
        <div class="results-score-wrap">
          <div class="results-emoji">${emoji}</div>
          <div class="results-score ${scoreClass}">${score}%</div>
          <div class="results-summary">${correct} of ${total} correct</div>
        </div>

        <div class="results-breakdown">
          <h3>Question Breakdown</h3>
          <table class="breakdown-table">
            <thead>
              <tr><th>#</th><th>Question</th><th>Result</th></tr>
            </thead>
            <tbody>${breakdownRows}</tbody>
          </table>
        </div>

        <div class="results-actions">
          <button class="btn btn-secondary" id="quiz-try-again-btn">Try Again</button>
          <button class="btn btn-outline" id="quiz-back-btn">Back to Study</button>
        </div>
      </div>`;

    // Wire up buttons — callers (App) may override these, but we provide defaults
    containerEl.querySelector('#quiz-try-again-btn').addEventListener('click', () => {
      start(_sectionId, _userId);
      renderQuestion(containerEl);
    });

    containerEl.querySelector('#quiz-back-btn').addEventListener('click', () => {
      // Signal to App to switch to study mode; fall back to a no-op if App unavailable
      if (window.App && typeof window.App.setMode === 'function') {
        window.App.setMode('study');
      }
    });
  };

  // ---------------------------------------------------------------------------
  // Reset
  // ---------------------------------------------------------------------------

  const reset = () => {
    _sectionId = null;
    _userId = null;
    _questions = [];
    _currentIdx = 0;
    _answers = [];
    _answered = false;
  };

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  window.Quiz = {
    start,
    renderQuestion,
    submitAnswer,
    renderFeedback,
    next,
    getScore,
    renderResults,
    reset,
  };
})();
