# Images Directory

This directory holds photos used in the Woodland Clinic Study Guide. Add image files here and update the corresponding `image-placeholder` divs in `js/data.js` to use `<img>` tags.

## Q1 — Pine ID (2 images per species)

### Longleaf Pine
- `longleaf-needles.jpg` — Long needles (10–18") fanned out, showing length relative to hand
- `longleaf-limb-ends.jpg` — Snake-skin texture on limb ends / terminal bud detail

### Shortleaf Pine
- `shortleaf-needle-clusters.jpg` — Short needles (3–5") clustered into tight ball-like groups
- `shortleaf-cone.jpg` — Short round cone with short stalk

### Loblolly Pine
- `loblolly-cone-attachment.jpg` — Cone attached directly to branch with no stem or stalk
- `loblolly-bark.jpg` — Dark grey, rough, blocky bark pattern

### Slash Pine
- `slash-cone.jpg` — Waxy cone, showing orange coloring when present
- `slash-needle-bundle.jpg` — Needle bundle showing 2–3 needles per fascicle

## Q2 — Hardwood ID
- `ash-opposite-compound.jpg` — Ash compound opposite leaves showing paired leaflets
- `sassafras-three-shapes.jpg` — Branch showing all 3 leaf shapes on the same tree
- `black-walnut-no-terminal.jpg` — Compound leaf with missing terminal leaflet clearly visible
- `dogwood-opposite-leaves.jpg` — Opposite oval leaves with characteristic wavy margin

## Q3 — Wood Block ID
- `white-oak-block.jpg` — Large visible rays, shallow (non-hollow) pores
- `red-oak-block.jpg` — Large visible rays, deep hollow pores visible as open tubes
- `sweetgum-block.jpg` — Non-distinct rings, no rays, no pores — very plain
- `hickory-block.jpg` — Dense freckles/dots visible in dark summerwood bands
- `black-walnut-block.jpg` — Dark chocolate heartwood contrasting with lighter sapwood
- `elm-block.jpg` — Wavy fingerprint/tire-track pattern in growth ring bands
- `southern-pine-block.jpg` — Distinct growth rings, possible resin canals
- `eastern-redcedar-block.jpg` — Vivid red heartwood, white sapwood, aromatic

## Q5 — Selective Thinning
- `d-plus-6-diagram.jpg` — D+6 triangle diagram
- `crown-friction-diagram.jpg` — Touching vs. crowded crowns comparison

## Q6 — TSI / Cull Tree Removal
- `deadening-injection.jpg` — Injection deadening technique on a cull hardwood
- `station-card-example.jpg` — Station card showing landowner objectives and market info

## Q7 — Wood Products
- `string-test.jpg` — String test on a straight pine
- `ring-knot.jpg` — Ring knot pattern on a pine tree
- `excessively-knotted-tree.jpg` — Excessively knotted tree marked as pulpwood

## Q8 — Site Management Concerns
- `slope-stakes.jpg` — Slope stakes in the field indicating >15% slope
- `grey-clay-profile.jpg` — Grey clay soil profile in a soil pit

## Q10 — Site Index
- `blot-out-method.jpg` — Blot-out measurement method diagram
- `hypsometer-method.jpg` — Hypsometer method, person 100' from tree
- `site-index-chart.jpg` — Sample site index chart

## Q11 — Tree Volume
- `dbh-measurement.jpg` — Cruising stick held at 25" measuring DBH
- `log-counting.jpg` — Student counting logs from 1 chain distance

## Q12 — Compass and Pacing
- `compass-bearing.jpg` — Compass reading technique at a stake
- `pacing-distance.jpg` — Student pacing a measured distance

## Replacing a placeholder

Find the div in `js/data.js` and swap it for an img tag:

```html
<!-- Before -->
<div class="image-placeholder">IMAGE: Longleaf Pine — long needles...</div>

<!-- After -->
<img src="images/longleaf-needles.jpg"
     alt="Longleaf Pine long needles (10–18 inches)"
     style="width:100%;border-radius:8px;display:block;">
```
