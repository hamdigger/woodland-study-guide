/**
 * print.js — Print scorecard functionality for Woodland Clinic Study Guide
 * Depends on: window.WC_DATA, window.Scores
 * Exposes: window.Print
 */

(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Utility helpers
  // ---------------------------------------------------------------------------

  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const formatDate = (isoStr) => {
    if (!isoStr) return '—';
    return new Date(isoStr).toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  /**
   * Returns a simple ASCII-style progress bar string.
   * e.g. score=75 → "[███████░░░] 75%"
   *
   * @param {number|null} score  0–100 or null
   * @param {number} [width=10] total bar cells
   */
  const asciiBar = (score, width = 10) => {
    if (score === null || score === undefined) return '[ — ]';
    const filled = Math.round((score / 100) * width);
    const empty = width - filled;
    return `[${'█'.repeat(filled)}${'░'.repeat(empty)}] ${score}%`;
  };

  /**
   * Computes the average best score for a user across all sections.
   * Only includes sections with at least one attempt.
   */
  const computeOverallAverage = (user) => {
    if (!user || !user.scores) return null;
    const bests = Object.keys(user.scores)
      .map((id) => Scores.getBestScore(user.id, id))
      .filter((s) => s !== null);
    if (!bests.length) return null;
    return Math.round(bests.reduce((a, b) => a + b, 0) / bests.length);
  };

  // ---------------------------------------------------------------------------
  // HTML generation
  // ---------------------------------------------------------------------------

  const buildPrintHTML = (user) => {
    const sections = window.WC_DATA?.sections ?? [];
    const printDate = formatDate(new Date().toISOString());
    const overall = computeOverallAverage(user);

    // Build table rows
    const tableRows = sections
      .map((section) => {
        const best = Scores.getBestScore(user.id, section.id);
        const attempts = Scores.getAttempts(user.id, section.id);
        const bar = asciiBar(best);
        const bestText = best !== null ? `${best}%` : '—';
        const attemptsText = attempts > 0 ? String(attempts) : '—';

        return `      <tr>
        <td class="col-section">${esc(section.shortTitle || section.title || section.id)}</td>
        <td class="col-score">${esc(bestText)}</td>
        <td class="col-attempts">${esc(attemptsText)}</td>
        <td class="col-bar"><span class="ascii-bar">${esc(bar)}</span></td>
      </tr>`;
      })
      .join('\n');

    const overallRow =
      overall !== null
        ? `<tr class="overall-row">
        <td class="col-section"><strong>Overall Average</strong></td>
        <td class="col-score"><strong>${overall}%</strong></td>
        <td class="col-attempts">—</td>
        <td class="col-bar"><span class="ascii-bar">${esc(asciiBar(overall))}</span></td>
      </tr>`
        : `<tr class="overall-row">
        <td class="col-section"><strong>Overall Average</strong></td>
        <td class="col-score" colspan="3"><em>No attempts recorded</em></td>
      </tr>`;

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Woodland Clinic Score Report — ${esc(user.name)}</title>
  <style>
    /* ----------------------------------------------------------------
       Print stylesheet — designed for B&W output.
       All colours are greyscale; no backgrounds.
    ---------------------------------------------------------------- */

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      font-family: 'Georgia', serif;
      font-size: 12pt;
      color: #000;
      background: #fff;
    }

    .report-wrapper {
      max-width: 720px;
      margin: 0 auto;
      padding: 2cm 1.5cm;
    }

    /* ----- Header ----- */
    .report-header {
      text-align: center;
      border-bottom: 2px solid #000;
      padding-bottom: 0.6em;
      margin-bottom: 1em;
    }

    .report-title {
      font-size: 20pt;
      font-weight: bold;
      letter-spacing: 0.02em;
    }

    .report-subtitle {
      font-size: 11pt;
      margin-top: 0.2em;
      color: #333;
    }

    /* ----- Meta info ----- */
    .report-meta {
      display: flex;
      justify-content: space-between;
      font-size: 11pt;
      margin-bottom: 1.5em;
      padding: 0.5em 0;
      border-bottom: 1px solid #999;
    }

    .report-meta .label {
      font-weight: bold;
    }

    /* ----- Score table ----- */
    .score-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 11pt;
      margin-bottom: 2em;
    }

    .score-table th,
    .score-table td {
      border: 1px solid #555;
      padding: 0.35em 0.6em;
      vertical-align: middle;
    }

    .score-table thead tr {
      background: #e8e8e8;
    }

    .score-table thead th {
      font-weight: bold;
      text-align: left;
    }

    .col-section  { width: 35%; }
    .col-score    { width: 12%; text-align: center; }
    .col-attempts { width: 12%; text-align: center; }
    .col-bar      { width: 41%; }

    .ascii-bar {
      font-family: 'Courier New', Courier, monospace;
      font-size: 10pt;
      letter-spacing: 0.01em;
    }

    .score-table tbody tr:nth-child(even) {
      background: #f4f4f4;
    }

    .overall-row {
      border-top: 2px solid #000;
    }

    .overall-row td {
      background: #e0e0e0 !important;
    }

    /* ----- Footer ----- */
    .report-footer {
      margin-top: 1.5em;
      font-size: 9pt;
      color: #666;
      text-align: center;
      border-top: 1px solid #bbb;
      padding-top: 0.6em;
    }

    /* ----- Print overrides ----- */
    @media print {
      html, body {
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0;
      }

      .report-wrapper {
        padding: 0;
        max-width: 100%;
      }

      /* Prevent page break inside a table row */
      tr {
        page-break-inside: avoid;
      }

      /* Force background printing for zebra rows */
      .score-table tbody tr:nth-child(even) {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        background: #f4f4f4 !important;
      }

      .score-table thead tr,
      .overall-row td {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
  </style>
</head>
<body>
  <div class="report-wrapper">

    <header class="report-header">
      <div class="report-title">Woodland Clinic Study Guide</div>
      <div class="report-subtitle">Score Report — Texas FFA</div>
    </header>

    <div class="report-meta">
      <div><span class="label">Student:</span> ${esc(user.name)}</div>
      <div><span class="label">Printed:</span> ${esc(printDate)}</div>
    </div>

    <table class="score-table">
      <thead>
        <tr>
          <th class="col-section">Section</th>
          <th class="col-score">Best Score</th>
          <th class="col-attempts">Attempts</th>
          <th class="col-bar">Progress</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
      <tfoot>
        ${overallRow}
      </tfoot>
    </table>

    <footer class="report-footer">
      Woodland Clinic Study Guide &mdash; Generated ${esc(printDate)}
    </footer>

  </div>

  <script>
    // Auto-trigger print dialog after the page has rendered.
    window.addEventListener('load', () => window.print());
  <\/script>
</body>
</html>`;
  };

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  /**
   * Opens a new browser window containing the formatted scorecard and
   * triggers the browser's print dialog.
   *
   * @param {Object} user  full user object from Scores.getUserById()
   */
  const open = (user) => {
    if (!user) {
      console.error('Print.open: no user provided');
      return;
    }

    const html = buildPrintHTML(user);

    const printWindow = window.open('', '_blank', 'width=820,height=700,scrollbars=yes');
    if (!printWindow) {
      alert(
        'Could not open the print window. Please allow pop-ups for this site and try again.'
      );
      return;
    }

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    // The print dialog is triggered by the <script> in the generated HTML
    // after 'load' fires in the new window. No additional action needed here.
  };

  // ---------------------------------------------------------------------------
  // Expose
  // ---------------------------------------------------------------------------

  window.Print = { open };
})();
