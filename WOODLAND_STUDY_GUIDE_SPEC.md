# Texas Woodland Clinic Interactive Study Guide
## Complete Build Specification for Claude Code

---

## Project Overview

Build a self-contained, locally-run interactive study guide for the Texas State FFA Woodland Clinic contest. The application runs entirely in the browser with no server required. All data is stored in localStorage. No external API calls. No hard-coded keys of any kind.

**Target users:** Multiple FFA students sharing a local machine  
**Primary source material:** Ted Thompson Woodland Clinic Presentation + Forestry Study Quick Sheet  
**Contest structure:** 13 "questions" (judged stations), each requiring both knowledge and applied skills

---

## File Structure

```
woodland-study-guide/
├── index.html
├── css/
│   ├── styles.css          # Main application styles
│   └── print.css           # Print-specific styles (B&W, 8.5x11)
├── js/
│   ├── app.js              # Router, navigation, user management, state
│   ├── data.js             # All study content, quiz questions, answer keys
│   ├── quiz.js             # Quiz engine: rendering, scoring, feedback
│   ├── scores.js           # Score persistence (localStorage), user profiles
│   └── print.js            # Print view generation
├── images/
│   └── README.md           # Placeholder list; all images loaded from GitHub URLs
└── README.md               # Setup and usage instructions
```

**Self-contained rule:** No npm, no build step, no CDN dependencies that could go offline. Use only vanilla HTML/CSS/JS. Google Fonts via `<link>` is acceptable as a graceful-degrading enhancement (app must still work without internet).

---

## Design Aesthetic

**Theme:** Natural / Forestry field guide — feels like a well-designed field manual, not a generic quiz app.

- **Color palette:**
  - Primary background: `#f5f0e8` (aged paper / cream)
  - Dark text / headers: `#1a2e1a` (deep forest green)
  - Accent: `#5a8a3c` (living green)
  - Highlight / alert: `#c17f2a` (bark amber)
  - Danger / wrong answer: `#8b2e2e` (deep red)
  - Correct answer: `#2e6e2e` (forest green)
  - Card backgrounds: `#ffffff`
  - Borders: `#c8b99a` (light tan)

- **Typography:**
  - Display/headings: `'Playfair Display'` (serif, authoritative, natural)
  - Body/UI: `'Source Sans 3'` (clean, readable at small sizes)
  - Monospace/data: `'Courier Prime'` (for tables and data)
  - Load via Google Fonts; fall back to Georgia / sans-serif / monospace

- **UI feel:** Field guide / textbook hybrid. Slight paper texture on backgrounds. Clean tab-based section navigation. No flashy animations — subtle, purposeful transitions only. Feels serious and educational.

- **Icons:** Use Unicode symbols and CSS shapes only. No icon libraries.

---

## User Management

### User Selection Screen
- Shown on first load and accessible via "Switch User" button at all times
- Displays a list of existing users stored in localStorage
- "New User" button → prompt for name (text input, max 30 chars, trimmed, required)
- After selecting or creating a user, store `currentUser` in sessionStorage
- Maximum 20 saved users; if limit reached, prompt to delete one before adding
- No passwords — name-based only
- User list sorted alphabetically

### Data Model (localStorage key: `wc_users`)
```json
{
  "users": [
    {
      "id": "uuid-v4-string",
      "name": "Jane Smith",
      "created": "ISO date string",
      "scores": {
        "q1": [88, 75, 100, 63, 90],
        "q2": [70, 85],
        ...
        "q13": []
      },
      "lastActive": "ISO date string"
    }
  ]
}
```
- `scores[qN]` stores last 5 quiz scores (0–100) for each question, newest first
- When a 6th score is added, drop the oldest

---

## Application Layout

### Header (always visible)
- Left: App title "🌲 Woodland Clinic Study Guide"
- Center: "Studying As:" label followed by the current user name displayed in **white or light grey text** (`#f0f0f0` or `#ffffff`) — the name must NOT use dark text as it is difficult to read against the header background; the "Switch User" button sits beside it
- Right: "Print Scorecard" button

### Main Navigation
- Horizontal scrollable tab bar with 13 tabs (Q1–Q13) + one "Dashboard" tab
- Active tab highlighted with accent color
- Tab labels: short names (e.g., "Pine ID", "Hardwood ID", "Wood Block", etc.)
- On mobile: tabs scroll horizontally; on desktop: all tabs fit or wrap to 2 rows

### Section Layout (each of Q1–Q12)
- Section title and brief description
- Two toggle buttons: **[ 📖 Study ]** and **[ ✏️ Quiz ]**
- Study Mode: renders content for that section
- Quiz Mode: renders the quiz for that section

### Dashboard (Q13 / Overview tab)
- Summary table: all 12 questions, last score, best score, # attempts
- Progress bar per question (best score)
- "Practice All" button → randomized mixed quiz across all sections
- Recent activity log

---

## Study Mode Content

Each section's Study Mode must include:

1. **Key Concept Summary** — prose explanation of what this station tests. The box has a colored heading and a styled body; **all body text inside the Key Concept box must use the same color as the box heading** (do NOT use dark/near-black body text inside this component — it is hard to read against the box background)
2. **Reference Tables** — formatted HTML tables for identification keys, criteria, etc.
3. **Decision Flowcharts** — CSS/HTML flowcharts (no JS libraries) for multi-step decisions
4. **Memory Tips** — highlighted tip boxes with mnemonics or tricks from the source material
5. **Image Placeholders** — styled placeholder divs with descriptive labels like `[IMAGE: Loblolly Pine cone, showing direct branch attachment]` — these will be replaced with GitHub-hosted images during development

**Study content must be accurate to the source material.** All data below is derived from the Ted Thompson Woodland Clinic Presentation and the Forestry Study Quick Sheet.

---

## The 13 Sections — Full Content Specification

---

### Q1 — Pine ID

**What's tested:** Identify 4 Texas pine species from physical characteristics.

#### Study Content

**Key rule:** There are only 4 pines to know.

**Identification Table:**

| Characteristic | Longleaf Pine | Shortleaf Pine | Loblolly Pine | Slash Pine |
|---|---|---|---|---|
| Needle Length | REALLY Long (10–18") | REALLY Short (3–5") | Moderate (5–10") | Moderate (5–10") |
| Needles per Bundle | 3 | 2 | 3 | 2–3 |
| Cone Size/Shape | Large and waxy | Short and round | Very "cone" shaped | Cone-shaped and waxy |
| Cone Attachment | Long stem/stalk | Short stem/stalk | Attached DIRECTLY to branch | Short stem/stalk |
| Distinguishing Feature | Snake skin-like limb ends | Needles in small clusters (look like balls of needles) | Bark usually dark grey and rough | Cones sometimes orange-colored |

**What to look for (from presentation):**
- Needle size
- Needles waxy or not waxy
- Cones stalked or not
- Cones waxy or papery
- Bud size and color

**Memory Tips:**
> 💡 **Longleaf = LONG needles, LONG stem on cone**
> 💡 **Shortleaf = SHORT needles, clustered into balls**
> 💡 **Loblolly = cone glued directly to branch (no stem)**
> 💡 **Slash = waxy cone, sometimes orange**

**Image Placeholders:**
- `[IMAGE: pine/longleaf_needles — Longleaf Pine needles close-up, ideally next to a ruler showing 10–18" length]`
- `[IMAGE: pine/longleaf_limbs — Longleaf Pine snake-skin like limb ends showing scaly, plated appearance of young branch tips]`
- `[IMAGE: pine/shortleaf_clusters — Shortleaf Pine showing ball-like needle cluster groupings on a branch]`
- `[IMAGE: pine/shortleaf_cone — Shortleaf Pine short, round papery cone with short stalk, next to hand or ruler for scale]`
- `[IMAGE: pine/loblolly_cone — Loblolly Pine cone attached DIRECTLY to branch with no stem or stalk visible]`
- `[IMAGE: pine/loblolly_bark — Loblolly Pine bark close-up showing dark grey, rough, blocky plated texture]`
- `[IMAGE: pine/slash_cone — Slash Pine waxy cone, ideally showing orange coloration if available]`
- `[IMAGE: pine/slash_needles — Slash Pine needles showing 2–3 per bundle arrangement at moderate 5–10" length]`

#### Quiz Questions (Q1)

**Q1-1.** Which pine has needles that are 10–18 inches long?
- A) Shortleaf Pine
- B) Loblolly Pine  
- C) Longleaf Pine ✓
- D) Slash Pine

**Q1-2.** Which pine attaches its cones DIRECTLY to the branch with no stem or stalk?
- A) Longleaf Pine
- B) Shortleaf Pine
- C) Slash Pine
- D) Loblolly Pine ✓

**Q1-3.** A pine has needles 3–5 inches long that grow in clusters that look like balls. What species is it?
- A) Longleaf Pine
- B) Shortleaf Pine ✓
- C) Loblolly Pine
- D) Slash Pine

**Q1-4.** Which pine typically has 2–3 needles per bundle AND a waxy cone that can be orange-colored?
- A) Longleaf Pine
- B) Shortleaf Pine
- C) Loblolly Pine
- D) Slash Pine ✓

**Q1-5.** Loblolly Pine bark is usually described as:
- A) White and smooth
- B) Reddish and scaly
- C) Dark grey and rough ✓
- D) Light tan and peeling

**Q1-6.** Which two pines have 3 needles per bundle?
- A) Longleaf and Shortleaf
- B) Longleaf and Loblolly ✓
- C) Slash and Loblolly
- D) Shortleaf and Slash

**Q1-7.** The "snake skin-like limb ends" identify which pine?
- A) Slash Pine
- B) Loblolly Pine
- C) Longleaf Pine ✓
- D) Shortleaf Pine

**Q1-8.** Which two pines have a short stem or stalk on their cones?
- A) Longleaf and Loblolly
- B) Shortleaf and Slash ✓
- C) Longleaf and Slash
- D) Loblolly and Shortleaf

---

### Q2 — Hardwood ID

**What's tested:** Identify hardwood trees by leaf, bark, and form characteristics.

#### Study Content

**What to look for:**
- Leaf shape
- Leaf margin (smooth, toothed, lobed)
- Leaf arrangement (alternate vs. opposite)
- Bark
- Tree form

**Species covered** (from source material):

| Species | Leaf Type | Leaf Arrangement | Key Identifier |
|---|---|---|---|
| **Ash** | Compound | **Opposite** | ONLY opposite + compound tree on the list |
| **Sassafras** | Simple (3 shapes on same tree: mitten, 3-lobed, oval) | Alternate | 3 different leaf shapes |
| **Honeylocust** | Compound, fine leaflets | Alternate | Large thorns on trunk |
| **Yaupon** | Simple, small, toothed | Alternate | Red berries, evergreen |
| **Beautyberry** (shrub) | Simple, toothed | Opposite | Clusters of bright purple berries |
| **Rattan** (vine) | Compound | Alternate | Climbing vine with thorns |
| **Blackberry/Dewberry** (vine) | Compound, 3–5 leaflets | Alternate | Thorny, blackberry fruit |
| **Carolina Jessamine** (vine) | Simple, lanceolate, smooth margin | Opposite | Yellow flowers, hairless |
| **Greenbriar** (vine) | Simple, heart-shaped | Alternate | Very thorny vine |
| **Honeysuckle** (vine) | Simple, oval | Opposite | Tubular flowers |
| **Virginia Creeper** (vine) | Compound, 5 leaflets | Alternate | 5-leaflet "hand" |
| **Grape** (vine) | Simple, lobed | Alternate | Tendrils, grape clusters |
| **Water Oak** | Simple, variable shape (spatula-like) | Alternate | Variable leaf shape |
| **White Oak** | Simple, rounded lobes | Alternate | Rounded (not pointed) lobe tips |
| **Willow Oak** | Simple, narrow/linear | Alternate | Willow-like narrow leaves on an oak |
| **Blackgum** | Simple, oval, entire margin | Alternate | Brilliant red fall color |
| **Dogwood** | Simple, oval, wavy margin | Opposite | Large white bracts in spring |
| **Elm** | Simple, asymmetrical base, toothed | Alternate | Unequal leaf base |
| **Hawthorn** | Simple, lobed, toothed | Alternate | Thorns, red berries |
| **Maple** | Simple, palmate lobes | Opposite | Opposite + lobed |
| **Red Mulberry** | Simple, variable, rough texture | Alternate | Rough sandpaper texture on top |
| **Rusty Blackhaw** | Simple, finely toothed | Opposite | Rusty hairs on leaf underside |
| **Hackberry** | Simple, asymmetrical base, toothed | Alternate | Warty bark, corky ridges |
| **Black Walnut** | Compound, lacking terminal leaflet | Alternate | No terminal leaflet |
| **White Fringetree** | Simple, entire margin | Opposite | Fringe-like white flowers |
| **Redbud** | Simple, heart-shaped | Alternate | Heart-shaped, pink flowers |
| **Sparkleberry** | Simple, small, leathery | Alternate | Retained berries |
| **Sumac** | Compound, toothed leaflets | Alternate | Red hairy berries in clusters |

**Memory Tips:**
> 💡 **Opposite leaves: "MAD Buck" = Maple, Ash, Dogwood, Buckeye** (and also Jessamine, Honeysuckle, Beautyberry, Rusty Blackhaw, White Fringetree)
> 💡 **Ash is the ONLY tree on the list that is BOTH opposite AND compound**
> 💡 **Sassafras is the ONLY tree with 3 different leaf shapes on the same tree**
> 💡 **Black Walnut compound leaf LACKS the terminal leaflet**

**Image Placeholders:**
- `[IMAGE: Ash — compound opposite leaves]`
- `[IMAGE: Sassafras — showing all 3 leaf shapes on one branch]`
- `[IMAGE: Black Walnut — compound leaf missing terminal leaflet]`
- `[IMAGE: Dogwood — opposite oval leaves with wavy margin]`

#### Quiz Questions (Q2)

**Q2-1.** Which tree is the ONLY one on the Woodland Clinic list that has BOTH opposite AND compound leaves?
- A) Black Walnut
- B) Ash ✓
- C) Honeylocust
- D) Maple

**Q2-2.** Sassafras is unique because:
- A) It has opposite leaves
- B) It has compound leaves with no terminal leaflet
- C) It has 3 different leaf shapes on the same tree ✓
- D) It has needles instead of broad leaves

**Q2-3.** Virginia Creeper is identified by having:
- A) 3 leaflets arranged alternately
- B) 5 leaflets arranged in a hand-like pattern ✓
- C) Opposite simple leaves with smooth margins
- D) Compound leaves with a missing terminal leaflet

**Q2-4.** Which vine has opposite, simple, lanceolate leaves with smooth margins and yellow flowers?
- A) Honeysuckle
- B) Greenbriar
- C) Carolina Jessamine ✓
- D) Grape

**Q2-5.** Black Walnut is distinguished from other compound-leaved trees by:
- A) Having opposite leaves
- B) Having very large leaflets
- C) Lacking the terminal leaflet ✓
- D) Having toothed leaflets with rusty hairs

**Q2-6.** Which tree has very narrow, willow-like leaves but is actually an oak?
- A) Water Oak
- B) Willow Oak ✓
- C) White Oak
- D) Blackgum

**Q2-7.** Dogwood has which of the following leaf characteristics?
- A) Alternate, compound leaves
- B) Opposite, oval leaves with a wavy margin ✓
- C) Alternate, heart-shaped leaves
- D) Opposite, lobed leaves like a maple

**Q2-8.** Which shrub produces clusters of bright purple berries and is a First Choice wildlife plant?
- A) Rusty Blackhaw
- B) Sparkleberry
- C) Beautyberry ✓
- D) Yaupon

---

### Q3 — Wood Block ID

**What's tested:** Identify wood species from a cross-section (wood block) by examining rays, pores, growth rings, color, and smell.

#### Study Content

**Key features to examine:**
1. **Rays** — visible lines radiating from center (large/visible vs. not visible)
2. **Pores** — holes visible in the wood (present or absent; hollow or not)
3. **Growth rings** — distinct or non-distinct
4. **Heartwood color** — especially for Black Walnut and Eastern Redcedar
5. **Smell** — Eastern Redcedar has distinctive aromatic smell

**Wood Block Identification Table:**

| Wood Species | Rays | Pores | Growth Rings | Other Features |
|---|---|---|---|---|
| **White Oak** | Large, visible | Shallow (not hollow) | Distinct | Rays are the key differentiator from Red Oak |
| **Red Oak** | Large, visible | Deep and HOLLOW | Distinct | Hollow pores = Red Oak |
| **Sweetgum** | NOT visible | NOT visible | Non-distinct | Nothing visible — very plain looking |
| **Hickory** | Not visible | Not visible | Distinct | Dense "freckles" in summerwood (dark ring), fewer freckles in springwood (light ring) |
| **Black Walnut** | NOT visible | NOT visible | Distinct | Dark chocolate-colored heartwood; may have white sapwood |
| **Elm** | NOT visible | NOT visible | Distinct | "Fingerprints" or "tire tracks" — wavy bands in growth rings |
| **Southern Pine** | NOT visible | NOT visible | Distinct | Growth rings are distinct; resin canals may be visible |
| **Eastern Redcedar** | NOT visible | NOT visible | Distinct | Reddish heartwood, white sapwood; aromatic smell |

**Decision Tree for Wood Block ID:**
```
Can you see RAYS (lines radiating from center)?
├── YES → Do pores appear deep/hollow?
│         ├── YES → RED OAK
│         └── NO  → WHITE OAK
└── NO  → Can you see distinct growth rings?
          ├── NO  → SWEETGUM
          └── YES → Does it have a distinctive color or pattern?
                    ├── Dark chocolate heartwood → BLACK WALNUT
                    ├── Reddish heartwood + aromatic smell → EASTERN REDCEDAR
                    ├── Wavy "fingerprint" bands in rings → ELM
                    ├── Dense freckles in dark rings → HICKORY
                    └── No special features → SOUTHERN PINE
```

**Memory Tips:**
> 💡 **Rays visible → Oak. Hollow pores → RED oak. Shallow pores → WHITE oak.**
> 💡 **Sweetgum = Nothing. No rays, no pores, no distinct rings.**
> 💡 **Elm = Tire tracks or fingerprints in the rings.**
> 💡 **Hickory = Freckles — dense dots in the dark (summer) wood.**
> 💡 **Black Walnut = Dark chocolate color. Smell it! (won't help, but the color is unmistakable.)**
> 💡 **Eastern Redcedar = Smell it! Red inside, white outside.**

**Image Placeholders:**
- `[IMAGE: White Oak block — large visible rays, shallow pores]`
- `[IMAGE: Red Oak block — large visible rays, deep hollow pores]`
- `[IMAGE: Sweetgum block — non-distinct rings, no rays, no pores]`
- `[IMAGE: Hickory block — freckles in summerwood visible]`
- `[IMAGE: Black Walnut block — dark chocolate heartwood]`
- `[IMAGE: Elm block — wavy fingerprint/tire-track bands]`
- `[IMAGE: Southern Pine block — distinct growth rings]`
- `[IMAGE: Eastern Redcedar block — red heartwood, white sapwood]`

#### Quiz Questions (Q3)

**Q3-1.** A wood block has large, visible rays AND deep, hollow pores. What species is it?
- A) White Oak
- B) Red Oak ✓
- C) Hickory
- D) Sweetgum

**Q3-2.** A wood block has NO visible rays, NO visible pores, and non-distinct growth rings. What species is it?
- A) Southern Pine
- B) Eastern Redcedar
- C) Sweetgum ✓
- D) Black Walnut

**Q3-3.** Which wood block would show "fingerprints" or "tire tracks" as wavy bands in the growth rings?
- A) Hickory
- B) Southern Pine
- C) Elm ✓
- D) Black Walnut

**Q3-4.** A wood block smells aromatic and has a reddish heartwood with white sapwood. What is it?
- A) Black Walnut
- B) Eastern Redcedar ✓
- C) Southern Pine
- D) Red Oak

**Q3-5.** The difference between White Oak and Red Oak on a wood block is:
- A) White Oak has no visible rays; Red Oak does
- B) White Oak has large visible rays; Red Oak does not
- C) Both have rays, but Red Oak's pores are deep and hollow; White Oak's are not ✓
- D) White Oak has darker heartwood than Red Oak

**Q3-6.** Which wood block species shows dense "freckles" in the dark (summer) wood rings?
- A) Elm
- B) Southern Pine
- C) Sweetgum
- D) Hickory ✓

**Q3-7.** Black Walnut is identified on a wood block primarily by:
- A) Large visible rays
- B) Hollow pores in summer wood
- C) Dark chocolate-colored heartwood ✓
- D) Non-distinct growth rings

**Q3-8.** Southern Pine wood block has:
- A) Distinct growth rings, no visible rays, no visible pores ✓
- B) Large visible rays and shallow pores
- C) Non-distinct growth rings
- D) Reddish heartwood and aromatic smell

---

### Q4 — Timber-Forage-Wildlife Relationship

**What's tested:** Assign the correct wildlife preference ranking (1st, 2nd, 3rd choice) to plant species, and correctly identify the species by number on the score sheet.

#### Study Content

**How the question works:**
- Plants are numbered on stakes in the field
- Each plant gets TWO numbers in boxes: top box = ID number, bottom box = preference number
- First Choice = 1, Second Choice = 2, Third Choice = 3

**First Choice Plants** (most valuable for wildlife):

*Vines (ALL vines are 1st choice EXCEPT Virginia Creeper and Grape):*
- Rattan
- Blackberry / Dewberry
- Carolina Jessamine
- Greenbriar
- Honeysuckle

*Trees (4 trees — remember "ASHY"):*
- **A**sh
- **S**assafras
- **H**oneylocust
- **Y**aupon

*Shrubs (1 shrub):*
- Beautyberry

**Second Choice Plants:**

*Vines (only 2):*
- Virginia Creeper
- Grape

*Oaks (the "W" oaks + White Fringetree):*
- Water Oak
- White Oak
- Willow Oak
- White Fringetree

*Trees (9 trees):*
- Blackgum
- Dogwood
- Elm
- Hawthorn
- Maple
- Red Mulberry
- Rusty Blackhaw
- Hackberry
- White Fringetree

**Third Choice:** Everything else not listed above

**Memory Tips:**
> 💡 **First Choice Vines = ALL vines EXCEPT Virginia Creeper and Grape**
> 💡 **First Choice Trees = "ASHY" — Ash, Sassafras, Honeylocust, Yaupon**
> 💡 **First Choice Shrub = Beautyberry (only one)**
> 💡 **Second Choice Vines = only 2: Virginia Creeper, Grape**
> 💡 **Second Choice Oaks = the "W" oaks (Water, White, Willow) + White Fringetree**
> 💡 **Second Choice Trees = 9 trees: Blackgum, Dogwood, Elm, Hawthorn, Maple, Red Mulberry, Rusty Blackhaw, Hackberry, White Fringetree**

**Quick Reference Chart:**

| Choice | Vines | Trees/Shrubs |
|---|---|---|
| **1st** | Rattan, Blackberry/Dewberry, Jessamine, Greenbriar, Honeysuckle | Ash, Sassafras, Honeylocust, Yaupon (trees); Beautyberry (shrub) |
| **2nd** | Virginia Creeper, Grape | Water/White/Willow Oak, White Fringetree; + Blackgum, Dogwood, Elm, Hawthorn, Maple, Red Mulberry, Rusty Blackhaw, Hackberry |
| **3rd** | — | Everything else |

#### Quiz Questions (Q4)

**Q4-1.** What is Beautyberry's wildlife preference ranking?
- A) First Choice ✓
- B) Second Choice
- C) Third Choice
- D) Not rated

**Q4-2.** Virginia Creeper and Grape are both classified as:
- A) First Choice vines
- B) Second Choice vines ✓
- C) Third Choice
- D) First Choice shrubs

**Q4-3.** Which memory trick helps you remember the 4 First Choice trees?
- A) "WHAM" — Water, Hawthorn, Ash, Maple
- B) "ASHY" — Ash, Sassafras, Honeylocust, Yaupon ✓
- C) "DOGS" — Dogwood, Oak, Grape, Sassafras
- D) "MASH" — Maple, Ash, Sweetgum, Honeylocust

**Q4-4.** Greenbriar vine is classified as which preference?
- A) First Choice ✓
- B) Second Choice
- C) Third Choice
- D) Not on the list

**Q4-5.** The "W" oaks that are Second Choice wildlife plants include:
- A) White Oak, Water Oak, Willow Oak ✓
- B) White Oak, Walnut Oak, Willow Oak
- C) Water Oak, Winged Elm, White Fringetree
- D) Willow Oak, White Oak, White Ash

**Q4-6.** How many trees (not vines or shrubs) are classified as First Choice?
- A) 2
- B) 3
- C) 4 ✓
- D) 5

**Q4-7.** Which of the following is a Second Choice tree (not vine, not oak)?
- A) Sassafras
- B) Honeysuckle
- C) Beautyberry
- D) Dogwood ✓

**Q4-8.** Carolina Jessamine is classified as:
- A) First Choice ✓
- B) Second Choice
- C) Third Choice
- D) Not rated

---

### Q5 — Selective Thinning

**What's tested:** Determine which trees to mark "Leave" or "Cut" using either the D+6 method or Crown Friction method.

#### Study Content

**Goal of Selective Thinning:**
> **"Leave the best, cut the worst, room to grow, and none to waste."**

**Two Methods:**

**1. D+6 Method**
- Designate a "Start Tree" (must be marked)
- Measure the DBH of the Start Tree
- Form a triangle with sides equal to (DBH + 6) feet
- Trees within the triangle area compete and one must be removed
- See the official handbook for full triangle construction details

**2. Crown Friction Method**
- Look up at the crown of each tree
- Ask: Is there room to grow in at least ONE direction?
- **Crowns touching = OK**
- **Crowded crowns (no room in any direction) = Cut**
- **Key principle: Leave the trees that will be worth MORE in 10 years**

**What to evaluate when deciding worth in 10 years:**

| Factor | Cut (poor prospects) | Leave (good prospects) |
|---|---|---|
| DBH | Small | Large |
| Knots | Excessively knotted | Clean or minimal knots |
| Straight | Excessively crooked | Straight |
| Fork | Forked low on stem | No fork OR forked very high (4.5–5 logs up) |
| Top | Dead or poor top | Good, live top |
| Blemish | Slab-sided, broken limb/fork | Clean bole |

**Memory Tips:**
> 💡 **D+6: The number 6 is added to the DBH to get the triangle side length**
> 💡 **Crown Friction: Touching = OK, Crowded = Cut**
> 💡 **A 16" tree forking at 4.5 logs is BETTER than a 10" tree with no fork — size matters**

**Image Placeholders:**
- `[IMAGE: D+6 triangle diagram showing Start Tree and triangle formation]`
- `[IMAGE: Example of crowded crowns vs. touching crowns from above]`

#### Quiz Questions (Q5)

**Q5-1.** What is the stated goal of selective thinning?
- A) Remove all small trees to give large trees room
- B) Leave the best, cut the worst, room to grow, and none to waste ✓
- C) Cut the largest trees first to maximize immediate revenue
- D) Remove all trees with any crown touching

**Q5-2.** In the D+6 method, what does the "6" represent?
- A) The number of trees allowed per acre
- B) 6 feet added to the DBH to determine triangle side length ✓
- C) 6 inches minimum DBH to keep a tree
- D) 6 logs minimum height for a crop tree

**Q5-3.** In the Crown Friction method, crowns that are TOUCHING (but not crowded) should be:
- A) Both cut
- B) One cut, one kept
- C) Left — touching is acceptable ✓
- D) Marked for evaluation next season

**Q5-4.** Which of the following tree conditions would most likely lead to a "Cut" decision?
- A) Large DBH with a fork at 4.5 logs
- B) Moderate DBH with a clean bole
- C) Small DBH with a dead or poor top ✓
- D) Touching crowns on a straight tree

**Q5-5.** A 16" DBH tree that forks at 4.5 logs vs. a 10" DBH tree with no fork — which is preferred?
- A) The 10" tree with no fork
- B) The 16" tree with the fork at 4.5 logs ✓
- C) Both are equal
- D) Neither; both should be cut

**Q5-6.** "Excessively crooked" is a reason to:
- A) Leave the tree (it won't compete for light)
- B) Cut the tree ✓
- C) Reclassify as pulpwood and leave
- D) Only relevant in the D+6 method

**Q5-7.** In the D+6 method, what tree must be identified first before any measurements?
- A) The largest tree
- B) The Start Tree ✓
- C) The tree with the most crown friction
- D) The tree with the best form

**Q5-8.** A "slab-sided" bole on a tree is considered a:
- A) Sign of excellent form
- B) Blemish that favors cutting ✓
- C) Feature only relevant for pulpwood
- D) Natural growth pattern that doesn't affect decisions

---

### Q6 — Cull Tree Removal / TSI (Timber Stand Improvement)

**What's tested:** For each of 5 samples (A–E representing different sites), decide: (1) Leave or Remove? (2) If remove: Cut, Deaden w/ chemicals, or Deaden w/ chemicals AND fire?

#### Study Content

**Critical Rule:** Each sample (A, B, C, D, E) is a DIFFERENT site. Do NOT mix methods across samples.

**Information Required Before Deciding:**
1. Landowner objectives
2. Available hardwood markets

**Decision Framework:**

**Step 1: Leave or Remove?**

*Landowner objective: "Maximum fiber production from pine"*
→ Remove EVERYTHING that competes with pine for sunlight, moisture, or nutrients
→ EXCEPT the "Magic 5": Redbud, Rusty Blackhaw, Dogwood, Sumac, Sparkleberry

*Landowner objective: "Optimum pine production with wildlife as secondary objective"*
→ Keep Magic 5 PLUS mast-producing trees AND den trees

**Step 2 (only if removing): How to remove?**

| Method | When to Use | Size Requirement |
|---|---|---|
| **Cut** | Harvest and sell — ONLY if hardwood mill is available | See below |
| **Deaden w/ chemicals** (injection or spraying) | Trees too small to sell, or no market | Trees LARGER than 3" DBH |
| **Deaden w/ chemicals AND/OR fire** | Smallest trees | Trees SMALLER than 3" DBH |

**Cut criteria by mill type:**

| Mill Available | Minimum DBH | Minimum Height |
|---|---|---|
| Crossties or pallet wood mill | 14" DBH | 1 log minimum |
| Pulpwood mill | 6" DBH | 1 log tall (to 4" top) |

**Rule:** If a tree cannot be Left AND cannot be Cut (sold), it must be killed. Choose Deaden based on size relative to 3" DBH.

**Important:** If the decision is "Leave," mark Leave and STOP. Do not mark any removal method.

**Memory Tips:**
> 💡 **Magic 5 (always leave under pine objectives): Redbud, Rusty Blackhaw, Dogwood, Sumac, Sparkleberry**
> 💡 **3" DBH is the critical threshold: LARGER = chemicals only; SMALLER = chemicals AND/OR fire**
> 💡 **"Cut" requires a market to be stated. No market info = can't Cut.**
> 💡 **Each sample = its own site. Don't bleed decisions across samples.**

**Image Placeholders:**
- `[IMAGE: Example of injection deadening technique on a cull tree]`
- `[IMAGE: Example station card showing landowner objectives and market info]`

#### Quiz Questions (Q6)

**Q6-1.** Each sample (A, B, C, D, E) at a TSI station represents:
- A) Five trees on the same site
- B) Five different species on one site
- C) Five different sites or areas ✓
- D) Five different removal methods to compare

**Q6-2.** The "Magic 5" trees that are always left under a maximum pine fiber objective are:
- A) Ash, Sassafras, Honeylocust, Yaupon, Beautyberry
- B) Redbud, Rusty Blackhaw, Dogwood, Sumac, Sparkleberry ✓
- C) Dogwood, Elm, Hawthorn, Maple, Blackgum
- D) Water Oak, White Oak, Willow Oak, Hackberry, Elm

**Q6-3.** A station note says "pulpwood mill available." A cull hardwood is 8" DBH and 1 log tall. The correct action is:
- A) Deaden with chemicals — too small to cut
- B) Leave it — it meets wildlife criteria
- C) Cut it — meets the 6" DBH and 1-log minimum for pulpwood ✓
- D) Deaden with chemicals and fire

**Q6-4.** A tree is 2.5" DBH and must be removed. What is the correct removal method?
- A) Cut and sell
- B) Deaden with chemicals (injection)
- C) Deaden with chemicals AND/OR fire ✓
- D) Leave — too small to matter

**Q6-5.** For a crossties or pallet wood mill, what is the minimum DBH to "Cut" a tree?
- A) 6"
- B) 10"
- C) 12"
- D) 14" ✓

**Q6-6.** If the decision for a sample is "Leave," you should:
- A) Also mark the removal method in case plans change
- B) Mark Leave and stop — do not mark any removal method ✓
- C) Mark Leave and also mark Deaden as a backup
- D) Mark Leave only if the Magic 5 criteria are met

**Q6-7.** Under the objective "Optimum pine production with wildlife as secondary objective," you should leave:
- A) Only the Magic 5 trees
- B) Magic 5 trees plus mast-producing and den trees ✓
- C) All hardwoods to maximize wildlife
- D) Nothing — clearcut for maximum pine production

**Q6-8.** A 4" DBH cull hardwood must be removed. No mill is available. The correct method is:
- A) Cut and burn on site
- B) Deaden with chemicals (injection or spraying) ✓
- C) Deaden with chemicals AND/OR fire
- D) Leave — too small to remove economically

---

### Q7 — Wood Products

**What's tested:** For each tree presented, determine the highest-value wood product it qualifies for: Poles/Pilings, Sawlogs/Veneer, or Pulpwood/Fencepost.

#### Study Content

**Product Hierarchy (highest to lowest value):**

**1. Poles or Pilings** (most valuable — must meet ALL criteria)
- Minimum 10" DBH
- Minimum 6" top diameter
- Straight for at least 30 feet (2 logs = 32 feet) — must pass the "string test"
- String test: Stand at base, place string in center at 30' height; string must stay between tree's edges all the way down
- Relatively knot-free
- NO ring knots within 30 feet (ring knot = 3 or more knots within 1 vertical foot)

**2. Sawlogs / Veneer Logs** (mid-value)
- Minimum 10" DBH (9.9" is NOT 10" — measure carefully, do not guess)
- At least 1 log in height to a 6" top
- May have knots and limbs but NOT excessive

**3. Pulpwood or Fencepost** (lowest value — everything else)
- Less than 10" DBH (minimum 6")
- Less than 1 log in height to a 6" top
- Excessively knotted or limbed
- Note: If a tree is marked/tagged at the station, it meets the minimum 6" DBH threshold

**Decision Flowchart:**
```
Is DBH ≥ 10"?
├── NO  → PULPWOOD or FENCEPOST
└── YES → Is it straight for 30'+ AND knot-free AND passes string test?
          ├── YES → POLES or PILINGS
          └── NO  → Is there at least 1 log to a 6" top?
                    ├── YES → Are knots/limbs excessive?
                    │         ├── YES → PULPWOOD (excessively knotted)
                    │         └── NO  → SAWLOGS / VENEER
                    └── NO  → PULPWOOD or FENCEPOST
```

**Memory Tips:**
> 💡 **Poles: 10" DBH, 6" top, straight 30 ft, no ring knots — the MOST restrictive**
> 💡 **Sawlogs: 10" DBH, 1 log, not excessive knots — the MIDDLE option**
> 💡 **Pulpwood: Everything that doesn't qualify for the above**
> 💡 **9.9" is NOT 10". Always measure; never guess.**
> 💡 **Ring knot = 3+ knots within 1 vertical foot = disqualifies poles**

**Image Placeholders:**
- `[IMAGE: Example of string test being performed on a straight pine]`
- `[IMAGE: Close-up of a ring knot pattern on a pine tree]`
- `[IMAGE: Example of excessively knotted tree marked as pulpwood]`

#### Quiz Questions (Q7)

**Q7-1.** A tree is 11" DBH, has 2 logs to a 6" top, and is perfectly straight with no ring knots. What is the highest-value product?
- A) Pulpwood
- B) Sawlogs/Veneer
- C) Poles or Pilings ✓
- D) Cannot determine without more information

**Q7-2.** A tree measures 9.9" DBH. What product does it qualify for?
- A) Sawlogs — close enough to 10"
- B) Poles — just under the limit
- C) Pulpwood or Fencepost ✓
- D) Veneer logs — same as sawlogs

**Q7-3.** What is a "ring knot" and why does it matter?
- A) A knot that forms a complete ring; disqualifies a tree as a sawlog
- B) Three or more knots within 1 vertical foot; disqualifies a tree as a pole ✓
- C) A single large knot; disqualifies the tree entirely
- D) A knot at the base of the tree; only affects pulpwood classification

**Q7-4.** The "string test" is used to determine:
- A) DBH measurement accuracy
- B) Whether a tree is straight enough for poles/pilings ✓
- C) The number of logs to a 6" top
- D) Whether knots are excessive for sawlogs

**Q7-5.** A tree has 14" DBH, 2.5 logs to a 6" top, and moderate (not excessive) knots. It is NOT straight for 30 feet. What is its product classification?
- A) Poles or Pilings
- B) Sawlogs / Veneer Logs ✓
- C) Pulpwood or Fencepost
- D) Cannot qualify for anything

**Q7-6.** Poles or Pilings require a minimum top diameter of:
- A) 4"
- B) 5"
- C) 6" ✓
- D) 8"

**Q7-7.** If a tree is marked/tagged at the station, you can assume it meets a minimum DBH of:
- A) 10"
- B) 8"
- C) 6" ✓
- D) 4"

**Q7-8.** A tree has excessively knotted limbs and cannot be considered a sawlog. It has 12" DBH. What should it be marked?
- A) Sawlogs/Veneer
- B) Poles/Pilings
- C) Pulpwood ✓
- D) Nothing — it should not be marked

---

### Q8 — Site Management Concerns

**What's tested:** Given site conditions, identify which management concerns apply: Erosion Hazard, Seedling Mortality, Equipment Limitations — or None.

#### Study Content

**Rule:** If no site limitations are seen or described → Mark "None"

**Site Factors and Their Concerns:**

| Management Concern | Excessive Sand >20" deep | Solid Clay layer in top 10" | Rock layer in top 10" | Excessive Wetness | Slope >15% |
|---|---|---|---|---|---|
| **Erosion Hazard** | | | | | ✓ |
| **Seedling Mortality** | ✓ | ✓ | ✓ | ✓ | |
| **Equipment Limitations** | ✓ | ✓ | ✓ | ✓ | ✓ |

**Critical Linkage Rule:**
> If you mark **Seedling Mortality**, you MUST also mark **Equipment Limitations** — and vice versa.
> **EXCEPT** when slope (>15%) is the ONLY concern — slope causes Equipment Limitations and Erosion Hazard but NOT Seedling Mortality.

**Excessive Wetness — specific indicators:**
- Frequent flooding (must be stated)
- High water table
- Poor drainage — grey clay within top 30" of surface
- **If no wetness information is given → do NOT mark wetness as a concern**

**Excessively Steep Slopes:**
- Slopes over 15%
- **Slope stakes MUST be present for slope to be a concern**

**Memory Tips:**
> 💡 **Slope alone = Erosion + Equipment Limitations (but NOT Seedling Mortality)**
> 💡 **Sand/Clay/Rock/Wetness = Seedling Mortality + Equipment Limitations (always paired)**
> 💡 **Wetness is invisible — must be explicitly stated or evidenced**
> 💡 **Slope stakes must be present to count slope as a concern**
> 💡 **"None" is a valid answer — don't invent concerns**

**Image Placeholders:**
- `[IMAGE: Example of slope stakes in the field indicating >15% slope]`
- `[IMAGE: Grey clay soil profile visible in a soil pit]`

#### Quiz Questions (Q8)

**Q8-1.** Slope over 15% causes which management concerns?
- A) Erosion Hazard only
- B) Seedling Mortality and Equipment Limitations
- C) Erosion Hazard and Equipment Limitations ✓
- D) All three: Erosion, Seedling Mortality, and Equipment Limitations

**Q8-2.** You observe solid clay in the top 10 inches of soil. Which concerns apply?
- A) Erosion Hazard only
- B) Seedling Mortality only
- C) Seedling Mortality and Equipment Limitations ✓
- D) All three concerns

**Q8-3.** If no site limitations are observed or described, what should you mark?
- A) Erosion Hazard as a precaution
- B) Equipment Limitations — always present
- C) None ✓
- D) Seedling Mortality — always a risk in Texas

**Q8-4.** The "linkage rule" states that if you mark Seedling Mortality, you must ALSO mark:
- A) Erosion Hazard
- B) Equipment Limitations ✓
- C) Both Erosion Hazard and Equipment Limitations
- D) Nothing — they are independent

**Q8-5.** For slope to be counted as a site management concern, what must be present?
- A) Slope greater than 10%
- B) Slope greater than 15% AND slope stakes must be present ✓
- C) Any visible slope on the site
- D) Slope stakes alone are sufficient

**Q8-6.** Excessive wetness can be indicated by grey clay within the top:
- A) 10 inches
- B) 20 inches
- C) 30 inches ✓
- D) 40 inches

**Q8-7.** Rock layer in the top 10 inches causes which concerns?
- A) Erosion Hazard and Equipment Limitations
- B) Seedling Mortality only
- C) Seedling Mortality and Equipment Limitations ✓
- D) Erosion Hazard, Seedling Mortality, and Equipment Limitations

**Q8-8.** When is Excessive Wetness considered a site concern?
- A) Any time the site is near a creek or river
- B) Only when explicitly stated through evidence of flooding, high water table, or grey clay ✓
- C) Always on bottomland sites
- D) Only when the site has been flooded in the last year

---

### Q9 — Pine Regeneration

**What's tested:** For a described piece of land, identify (1) the correct site preparation method(s) and (2) the establishment method for new pine trees.

#### Study Content

**This is a 2-part answer:**
1. What site prep is needed?
2. Plant Seedlings OR Natural Reseeding?

**Site Preparation and Establishment by Land Type:**

| Land Type | Condition | Site Prep Method | Establishment |
|---|---|---|---|
| Open field / pasture (grassland) | Any | Control Herbaceous Weeds | Plant Seedlings |
| Cutover stand | With heavy grass/weed/vine cover | Control Hardwood Brush + Control Herbaceous Weeds | Plant Seedlings |
| Cutover stand | Without heavy grass/weed/vine cover | Control Hardwood Brush and/or Trees | Plant Seedlings |
| Hardwood stand | Any | Control Hardwood Brush and/or Trees | Plant Seedlings |
| Low-quality mixed pine/hardwood OR mature pine stand | WITH any landowner concerns stated | Selectively Harvest Pines for Reseeding + Control Hardwood Brush and/or Trees | Natural Reseeding |
| Low-quality mixed pine/hardwood OR mature pine stand | WITHOUT any landowner concerns | Harvest all trees + Control Hardwood Brush and/or Trees | Plant Seedlings |

**Key Rule for Natural Reseeding:**
> Natural Reseeding is ONLY used on pine/hardwood mixed stands (or mature pine stands) WHEN there are concerns stated by the landowner.
> In all other cases → Plant Seedlings.

**Memory Tips:**
> 💡 **Natural Reseeding = Mixed pine stand + concerns present. Everything else = Plant Seedlings.**
> 💡 **Grassland = Herbaceous weed control (grass is the enemy of pine seedlings)**
> 💡 **Hardwood stand = Control the hardwood brush/trees**
> 💡 **Cutover with heavy weeds = Need BOTH hardwood control AND herbaceous weed control**

#### Quiz Questions (Q9)

**Q9-1.** An open pasture/grassland needs to be converted to pine. What is the site prep method?
- A) Selectively Harvest Pines for Reseeding
- B) Control Hardwood Brush and/or Trees
- C) Control Herbaceous Weeds ✓
- D) Harvest all trees

**Q9-2.** When is Natural Reseeding the correct establishment method?
- A) Always when there are existing pine trees present
- B) Only on mixed pine/hardwood stands WITH landowner concerns stated ✓
- C) On all cutover stands
- D) When the site is a pure hardwood stand

**Q9-3.** A cutover pine stand has heavy grass and vine cover. What site prep is needed?
- A) Control Herbaceous Weeds only
- B) Control Hardwood Brush only
- C) Control Hardwood Brush AND Control Herbaceous Weeds ✓
- D) Selectively Harvest Pines for Reseeding

**Q9-4.** A mature pine stand has no landowner concerns. What is the establishment method?
- A) Natural Reseeding
- B) Plant Seedlings ✓
- C) Either — no difference
- D) Natural Reseeding only if seed trees are present

**Q9-5.** A pure hardwood stand needs to be converted to pine. The site prep method is:
- A) Control Herbaceous Weeds
- B) Selectively Harvest Pines for Reseeding
- C) Control Hardwood Brush and/or Trees ✓
- D) Harvest all trees

**Q9-6.** A low-quality mixed pine/hardwood stand has concerns. What is the correct combination?
- A) Harvest all trees + Plant Seedlings
- B) Selectively Harvest Pines for Reseeding + Control Hardwood Brush + Natural Reseeding ✓
- C) Control Herbaceous Weeds + Plant Seedlings
- D) Control Hardwood Brush only + Natural Reseeding

**Q9-7.** Which of the following situations always results in "Plant Seedlings" as the establishment method?
- A) Mixed pine/hardwood stand with concerns
- B) Open pasture ✓
- C) Mature pine stand with concerns
- D) Pine/hardwood mixed stand without concerns (requires harvest all + seedlings) ✓ *(Note: Both B and D are correct — quiz engine should accept D as well)*

**Q9-8.** What makes a cutover stand different from a hardwood stand in terms of site prep?
- A) Cutover stands never need herbaceous weed control
- B) Cutover stands may need herbaceous weed control in addition to hardwood control if heavy weeds/grass are present ✓
- C) Hardwood stands require more site prep than cutover stands
- D) There is no difference in site prep between the two

---

### Q10 — Site Index

**What's tested:** Measure tree height using the cruising stick (hypsometer method or blot-out), count rings on a cross-section, then use the Site Index chart to determine the site productivity number.

#### Study Content

**What Site Index Measures:**
> Site Index = How tall (in feet) can a loblolly pine grow in 50 years on this site.
> Uses loblolly pine standards regardless of the actual pine species tagged.

**Step 1: Measure Tree Height**

*Method A: Blot-Out Method*
- Hold stick with outstretched arm, end of stick resting on cheek just below the eye
- Turn stick to EXACT vertical position
- Move back or forward until the stick height equals the tree height
- Once matched, pace back to the tree — that distance = tree height
- Measure to the VERY TOP (terminal tip), NOT to a 6" top

*Method B: Hypsometer Method (cruising stick)*
- Pace exactly 100 feet from the tree on level ground
- Hold stick exactly 25" from the eye in a vertical position
- Measure the height of the tree in inches to the nearest ¼"
- Each inch on the stick at 100' = 4 feet in actual height
- Formula: **Height = (stick measurement in inches) × 4**
- Example: 17" on stick × 4 = 68 feet
- Example: 18.25" × 4 = 73 feet

**Step 2: Count the Rings on the Cross-Section**
- Each ring = 1 year of growth
- Rings are provided on a cross-section sample at the station

**Step 3: Use the Site Index Chart**
- Find the tree's AGE on the left side of the chart
- Slide right to find the closest HEIGHT value
- Look at the top of that column for the SITE INDEX number
- Write that number on the score sheet

**Memory Tips:**
> 💡 **Hypsometer: (inches on stick) × 4 = height in feet (only works at exactly 100')**
> 💡 **Blot-out: distance back to tree = tree height**
> 💡 **Always measure to the VERY TIP — not to the 6" top**
> 💡 **Use Loblolly Pine chart regardless of species**

**Image Placeholders:**
- `[IMAGE: Diagram of blot-out method — person holding stick, lining up tree top]`
- `[IMAGE: Diagram of hypsometer method — person 100' from tree, reading stick]`
- `[IMAGE: Sample site index chart with age vs. height grid]`

#### Quiz Questions (Q10)

**Q10-1.** Site Index measures:
- A) The number of trees per acre
- B) How tall a loblolly pine can grow in 50 years on a given site ✓
- C) The average DBH of all trees on the site
- D) Annual timber revenue potential per acre

**Q10-2.** When using the hypsometer method, if the stick reads 15 inches at 100 feet from the tree, what is the tree's height?
- A) 15 feet
- B) 45 feet
- C) 60 feet ✓
- D) 75 feet

**Q10-3.** When using the blot-out method, the tree height equals:
- A) Half the distance back to the tree
- B) The length of the cruising stick
- C) The distance you paced back to the tree ✓
- D) The stick measurement multiplied by 4

**Q10-4.** In the hypsometer method, you must stand exactly how far from the tree?
- A) 66 feet (1 chain)
- B) 100 feet ✓
- C) 150 feet
- D) 50 feet

**Q10-5.** Site Index always uses which species' growth chart, regardless of what pine is tagged?
- A) Longleaf Pine
- B) Shortleaf Pine
- C) Slash Pine
- D) Loblolly Pine ✓

**Q10-6.** When measuring tree height for Site Index, you measure to:
- A) The first live branch
- B) The 6" top diameter point
- C) The very terminal tip of the tree ✓
- D) 4.5 feet above the ground (DBH height)

**Q10-7.** A stick reading of 18.25 inches at 100 feet equals what tree height?
- A) 68 feet
- B) 70 feet
- C) 73 feet ✓
- D) 76 feet

**Q10-8.** What two pieces of information are needed to use the Site Index chart?
- A) DBH and number of logs
- B) Tree height and tree age (ring count) ✓
- C) Species and DBH
- D) Tree age and number of logs

---

### Q11 — Tree Volume

**What's tested:** Measure 5 trees for DBH and number of logs, look up board feet in the Doyle Log Rule table, and report the total board feet for all 5 trees.

#### Study Content

**Two measurements needed per tree:**
1. **DBH** (Diameter at Breast Height) — measured at 4.5 feet
2. **Number of Logs** — measured in ½-log increments to a 6" top

**Measuring DBH:**
- Hold cruising stick exactly **25" from the eye**, at **4.5 feet from the ground**
- If on a slope → measure from the **uphill side**
- Hold stick **perpendicular** to your line of sight
- Do NOT move chin — move eyes only
- Trees are not always round:
  - If oval → start from the SMALLEST side
  - If round → any side
  - Measure a second time at **90° from first measurement**
  - Average the two readings
- If average is close to an odd number → measure again from different angles
- **Trees will NOT measure within ¼" of an odd DBH. If you get within ¼" of an odd number for your DBH, measure a different side. Round to the nearest even diameter.**

**Counting Logs:**
- Walk **1 chain (66 feet)** from the tree for a clear sightline
- Walk on level ground with good visibility; avoid obstructions
- Hold stick **vertically**, **25" from the eye**, at **stump height (1 foot)**
- Count complete ½ logs to the **6" top**, a fork, or a ring knot
- **3⅞ logs = called 3½ logs — do NOT round up**
- One log = 16 feet; ½ log = 8 feet

**Doyle Log Rule Volume Table (Board Feet):**

| DBH (in) | 1 log | 1½ logs | 2 logs | 2½ logs | 3 logs | 3½ logs | 4 logs | 4½ logs | 5 logs |
|---|---|---|---|---|---|---|---|---|---|
| 10 | 16 | 20 | 23 | 24 | 26 | 28 | 31 | — | — |
| 12 | 31 | 39 | 47 | 52 | 57 | 60 | 62 | — | — |
| 14 | 52 | 67 | 82 | 93 | 104 | 109 | 114 | 120 | 126 |
| 16 | 77 | 101 | 125 | 143 | 161 | 174 | 186 | 199 | 213 |
| 18 | 108 | 144 | 179 | 206 | 234 | 254 | 273 | 293 | 314 |
| 20 | 144 | 193 | 242 | 282 | 321 | 348 | 374 | 396 | 417 |
| 22 | 185 | 250 | 315 | 368 | 420 | 458 | 497 | 529 | 561 |
| 24 | 231 | 314 | 397 | 466 | 536 | 583 | 630 | 678 | 725 |
| 26 | 282 | 386 | 489 | 576 | 663 | 727 | 791 | 852 | 912 |
| 28 | 339 | 466 | 592 | 700 | 807 | 885 | 963 | 1040 | 1118 |
| 30 | 400 | 552 | 703 | 832 | 961 | 1055 | 1149 | 1248 | 1346 |

**Memory Tips:**
> 💡 **DBH: 25" from eye, 4.5' from ground, perpendicular — always average two readings 90° apart**
> 💡 **3⅞ logs = 3½, NOT 4. Never round UP.**
> 💡 **On a slope: always measure DBH from the uphill side**
> 💡 **Odd DBH numbers are never used — always even (10, 12, 14, 16...)**

**Image Placeholders:**
- `[IMAGE: Cruising stick held at 25" measuring DBH, showing correct position]`
- `[IMAGE: Student counting logs from 1 chain distance]`

#### Quiz Questions (Q11)

**Q11-1.** At what height from the ground is DBH measured?
- A) 3.5 feet
- B) 4 feet
- C) 4.5 feet ✓
- D) 5 feet

**Q11-2.** When measuring DBH on a slope, you measure from the:
- A) Downhill side
- B) Either side — slope doesn't matter
- C) Uphill side ✓
- D) Average of uphill and downhill measurements

**Q11-3.** A tree measures 3⅞ logs to a 6" top. You record this as:
- A) 4 logs
- B) 3½ logs ✓
- C) 3¾ logs
- D) 4½ logs

**Q11-4.** Using the Doyle table, a 16" DBH tree with 2 logs is worth how many board feet?
- A) 101
- B) 125 ✓
- C) 143
- D) 161

**Q11-5.** When measuring DBH on an oval tree, you start measuring from the:
- A) Largest side
- B) Smallest side ✓
- C) Either side — then average
- D) North-facing side

**Q11-6.** How far do you walk from the tree to count logs?
- A) 50 feet
- B) 1 chain (66 feet) ✓
- C) 100 feet
- D) 33 feet (½ chain)

**Q11-7.** The cruising stick must be held exactly how far from the eye for both DBH and log count?
- A) 15 inches
- B) 20 inches
- C) 25 inches ✓
- D) 30 inches

**Q11-8.** A 14" DBH tree with 3 logs — how many board feet?
- A) 93
- B) 104 ✓
- C) 109
- D) 114

---

### Q12 — Compass and Pacing

**What's tested:** Use a compass to follow bearings between stakes AND use pacing to calculate distances. Answer may require recording bearing, distance, or both.

#### Study Content

**Compass Rules:**
- Allow the compass to fully settle before taking a reading
- Walk to and READ the compass from the SAME COLOR stake (red to red, blue to blue, etc.)
- Do not rush the reading

**Pacing — How to Calculate Feet Per Step:**
- Walk 66 feet (1 chain) and count steps
- Divide: **66 ÷ number of steps = feet per step**
- Example: 25 steps in 66 feet → 66 ÷ 25 = **2.64 ft per step**
- Alternative formula seen in source: 100' / steps in 100'
  - 38 steps in 100': 100 ÷ 38 = 2.63 ft per step
- **Write down your feet-per-step at the START of the day — before the contest begins**

**Converting Steps to Distance:**
- **Distance = number of steps taken × feet per step**
- Example: 40 steps × 2.63 ft/step = 105.2 feet → record as 105 feet

**On Uneven Terrain:**
- Pace in BOTH directions between stakes
- Average the two step counts (not distances)
- Then convert the average step count to distance

**Memory Tips:**
> 💡 **Feet per step = 66 ÷ steps in 66 feet (or 100 ÷ steps in 100 feet)**
> 💡 **Always settle compass before reading**
> 💡 **Same color stake to same color stake**
> 💡 **Uneven terrain = pace both ways, average the steps**
> 💡 **Rushing = shorter steps = wrong distances**

**Image Placeholders:**
- `[IMAGE: Compass being held correctly for a bearing reading in the field]`
- `[IMAGE: Colored stakes on a contest course showing red-to-red navigation]`

#### Quiz Questions (Q12)

**Q12-1.** Before taking a compass bearing, you should:
- A) Walk quickly to the next stake and read immediately
- B) Allow the compass to fully settle ✓
- C) Average two quick readings
- D) Spin the compass housing to zero before each reading

**Q12-2.** A student takes 28 steps in 66 feet. What is their feet-per-step?
- A) 2.18
- B) 2.36 ✓
- C) 2.50
- D) 2.64

**Q12-3.** On a compass course, you always read the compass while standing at the:
- A) Halfway point between two stakes
- B) Same color stake you are walking TOWARD
- C) Same color stake you are walking FROM ✓
- D) Any stake — color doesn't matter

**Q12-4.** A student has 2.63 feet per step and takes 52 steps between two stakes. What is the distance?
- A) 130.5 feet
- B) 136.8 feet ✓
- C) 140.0 feet
- D) 143.2 feet

**Q12-5.** On uneven terrain between two stakes, you should:
- A) Only pace in one direction and add 10%
- B) Pace in both directions and average the step counts ✓
- C) Use the compass to estimate distance instead
- D) Skip pacing and estimate from the map

**Q12-6.** Why does rushing during pacing cause errors?
- A) It changes the compass reading
- B) It causes you to miss stakes
- C) Rushing shortens step length, resulting in incorrect distances ✓
- D) It has no effect — only step count matters

**Q12-7.** A student takes 35 steps in 66 feet. What is their feet per step (to 2 decimal places)?
- A) 1.89
- B) 1.94 ✓ (66 ÷ 35 = 1.886 ≈ 1.89 — see note)
- C) 2.00
- D) 2.11

*(Note for quiz engine: 66 ÷ 35 = 1.886, which rounds to 1.89. Accept 1.89 as correct.)*

**Q12-8.** What should a contestant write down BEFORE starting the compass course?
- A) The compass declination for the day
- B) The distance between the first two stakes
- C) Their feet-per-step measurement ✓
- D) The bearing to the first stake

---

### Q13 — Dashboard & Full Practice

**This section is the Dashboard view only (no static study content).**

**Dashboard shows:**
- Summary table: Q1–Q12, last score, best score, number of attempts, trend (up/down/same)
- Progress bars (0–100%) based on best score, color-coded:
  - 0–59%: red
  - 60–79%: amber
  - 80–89%: light green
  - 90–100%: dark green
- "Start Full Practice Quiz" button → randomized 24-question mixed quiz (2 from each section)
- "Print Scorecard" button → opens print view

---

## Quiz Engine Specification

### Question Rendering
- Display one question at a time
- Show all answer options as buttons (multiple choice) or a styled `<select>` dropdown
- All options appear every time — no randomization of which options appear (per spec)
- Randomize the ORDER of answer options on each quiz load
- Show question number and total (e.g., "Question 3 of 8")
- Show a progress bar across the top of the quiz

### Answering
- User clicks/selects an answer
- Immediately show feedback:
  - Correct: green highlight on correct option, "✓ Correct!" message
  - Incorrect: red highlight on selected option, green highlight on correct option, explanation text
- "Next Question" button appears after answering — not before
- No ability to go back to previous questions

### Scoring
- Score = (correct answers / total questions) × 100, rounded to nearest whole number
- Show final score screen with:
  - Score percentage and count (e.g., "7 / 8 correct — 87%")
  - List of missed questions with correct answers
  - "Try Again" button
  - "Back to Study" button
- On completion, save score to the current user's record for that question section

### Score History Display (per section)
- Show last 5 scores as small badge chips (most recent first)
- Show best score highlighted

---

## Print System

### Printable Scorecard
- Triggered by "Print Scorecard" button
- Opens a new browser tab or uses `window.print()` with print CSS
- Format: 8.5" × 11" paper, black and white only
- Content:
  - Header: "Texas Woodland Clinic — Study Guide Scorecard"
  - Student name and date printed
  - Table: Q1–Q12, Last Score, Best Score, # Attempts
  - Signature line at bottom
- No colors — grayscale only in print CSS

### Print CSS Rules (`print.css`)
```css
@media print {
  body { background: white; color: black; font-family: serif; }
  .no-print { display: none !important; }
  .print-only { display: block !important; }
  /* 8.5x11 page setup */
  @page { size: letter portrait; margin: 0.75in; }
  /* Force black and white */
  * { color: black !important; background: white !important; 
      border-color: black !important; }
}
```

---

## LocalStorage Schema Summary

**Key:** `wc_users`  
**Structure:** JSON object as described in User Management section  
**Version field:** Include `"schema_version": 1` for future migration support

**Key:** `wc_currentSession`  (sessionStorage, not localStorage)  
**Value:** `{ "userId": "uuid-string", "userName": "string" }`

---

## Images — GitHub Integration

All images will be hosted on GitHub and referenced by full URL in `data.js`:

```javascript
const IMAGES = {
  pine: {
    longleaf_needles: "https://raw.githubusercontent.com/[REPO]/main/images/pine/longleaf_needles.jpg",
    longleaf_limbs:   "https://raw.githubusercontent.com/[REPO]/main/images/pine/longleaf_limbs.jpg",
    shortleaf_clusters: "https://raw.githubusercontent.com/[REPO]/main/images/pine/shortleaf_clusters.jpg",
    shortleaf_cone:   "https://raw.githubusercontent.com/[REPO]/main/images/pine/shortleaf_cone.jpg",
    loblolly_cone:    "https://raw.githubusercontent.com/[REPO]/main/images/pine/loblolly_cone.jpg",
    loblolly_bark:    "https://raw.githubusercontent.com/[REPO]/main/images/pine/loblolly_bark.jpg",
    slash_cone:       "https://raw.githubusercontent.com/[REPO]/main/images/pine/slash_cone.jpg",
    slash_needles:    "https://raw.githubusercontent.com/[REPO]/main/images/pine/slash_needles.jpg",
  },
  // ... etc.
};
```

- Replace `[REPO]` with actual GitHub username/repo once established
- Image placeholders in study content render a styled div if image URL is empty string
- No API keys, no authentication — all images must be publicly accessible raw GitHub URLs

---

## README.md Contents

```markdown
# Texas Woodland Clinic Interactive Study Guide

## Setup
1. Clone or download this repository
2. Open `index.html` in a web browser — no server required
3. Works in Chrome, Firefox, Edge, and Safari

## First Use
- Click "New User" and enter your name
- Select a question section from the tab bar
- Use Study mode to review material, then Quiz mode to practice

## Multiple Users
- Click "Switch User" in the header to change users
- Each user's scores are saved independently

## Updating Images
- Edit `js/data.js` and update the URLs in the IMAGES object
- All images must be publicly accessible (GitHub raw URLs recommended)

## Print Scorecards
- Click "Print Scorecard" in the header
- Use your browser's print dialog to print to paper or PDF
```

---

## Development Phases

**Phase 1:** App shell — index.html, CSS framework, navigation, user management, router  
**Phase 2:** Study content for Q1–Q4 (Pine ID, Hardwood ID, Wood Block, Wildlife)  
**Phase 3:** Study content for Q5–Q8 (Selective Thinning, TSI, Wood Products, Site Management)  
**Phase 4:** Study content for Q9–Q12 (Regeneration, Site Index, Tree Volume, Compass/Pacing)  
**Phase 5:** Quiz engine, score persistence, dashboard, print system  
**Phase 6:** Polish, cross-browser testing, image placeholder system

---

*All content derived from: Ted Thompson Woodland Clinic Presentation (2021) and Forestry Study Quick Sheet. This application is for educational use by FFA members preparing for the Texas State Woodland Clinic contest.*
