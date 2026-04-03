# Woodland Clinic Study Guide

An interactive, self-contained browser-based study guide for the **Texas State FFA Woodland Clinic** contest.

## Features

- **12 Study Sections** (Q1–Q12) covering all Woodland Clinic contest stations
- **Study Mode** with reference tables, decision flowcharts, memory tips, and image placeholders
- **Quiz Mode** with 8 questions per section, instant feedback, and scoring
- **Dashboard** with progress tracking, best scores, and recent activity
- **Multiple Users** — up to 20 student profiles stored locally
- **Score History** — last 5 attempts per section, newest first
- **Print Scorecard** — generates a printable B&W progress report
- **No internet required** — all data stored in browser localStorage
- **No installation** — just open `index.html` in any modern browser

## Quick Start

1. Download or clone this folder to a local machine
2. Open `woodland-study-guide/index.html` in a modern web browser (Chrome, Firefox, Edge, Safari)
3. Create a student profile and start studying!

> **Note:** Works best in Chrome or Edge. No server, no npm, no build step required.

## Contest Sections Covered

| Tab | Topic | Key Skills |
|-----|-------|------------|
| Q1 | Pine ID | Identify 4 Texas pine species by needles, cones, bark |
| Q2 | Hardwood ID | Identify 25+ hardwood species by leaf, bark, form |
| Q3 | Wood Block ID | Identify 8 wood species from cross-sections |
| Q4 | Timber-Forage-Wildlife | Wildlife preference rankings (1st, 2nd, 3rd choice) |
| Q5 | Selective Thinning | D+6 method and Crown Friction method decisions |
| Q6 | TSI / Cull Tree Removal | Leave/Remove decisions; Cut, Deaden, or Deaden+Fire |
| Q7 | Wood Products | Classify trees as Poles, Sawlogs, or Pulpwood |
| Q8 | Site Management Concerns | Erosion, Seedling Mortality, Equipment Limitations |
| Q9 | Pine Regeneration | Site prep methods and establishment (seedlings vs. reseeding) |
| Q10 | Site Index | Height measurement, ring count, site productivity |
| Q11 | Tree Volume | DBH, log count, Doyle Log Rule lookup |
| Q12 | Compass & Pacing | Compass bearings, pacing calculations |

## File Structure

```
woodland-study-guide/
├── index.html          # Main application entry point
├── css/
│   ├── styles.css      # Main application styles (field guide theme)
│   └── print.css       # Print-specific styles (B&W, 8.5x11)
├── js/
│   ├── scores.js       # User management and score persistence (localStorage)
│   ├── data.js         # All study content and quiz questions
│   ├── quiz.js         # Quiz engine: rendering, scoring, feedback
│   ├── print.js        # Print view generation
│   └── app.js          # Router, navigation, user management UI
├── images/
│   └── README.md       # Image placeholder list and replacement instructions
└── README.md           # This file
```

## Multiple Users

- Up to 20 student profiles can be created
- Each profile tracks individual quiz scores separately
- Profiles are stored in `localStorage` under the key `wc_users`
- No passwords — name-based identification only
- To clear all data: open browser DevTools → Application → Local Storage → delete `wc_users`

## Source Material

Content is based on:
- **Ted Thompson Woodland Clinic Presentation**
- **Forestry Study Quick Sheet**

All study content is specific to Texas FFA Woodland Clinic contest rules and judging criteria.

## Adding Real Images

See `images/README.md` for a complete list of planned images and instructions for replacing placeholder divs with actual photos.

## Browser Compatibility

Requires a modern browser with support for:
- ES6+ JavaScript (let/const, arrow functions, template literals)
- localStorage
- CSS Grid and Flexbox
- CSS Custom Properties (variables)

Tested on: Chrome 100+, Firefox 100+, Edge 100+, Safari 15+
