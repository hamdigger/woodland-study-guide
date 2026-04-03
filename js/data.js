// Texas FFA Woodland Clinic Study Guide — All Study Content & Quiz Questions
// Global data object accessed by the app as window.WC_DATA

window.WC_DATA = {
  sections: [

    // =========================================================================
    // Q1 — Pine ID
    // =========================================================================
    {
      id: 'q1',
      title: 'Q1 — Pine ID',
      shortTitle: 'Pine ID',
      description: 'Identify 4 Texas pine species from physical characteristics.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: The 4 Texas Pines</h3>
            <p>You must identify <strong>Longleaf, Shortleaf, Loblolly, and Slash Pine</strong> using needle length, needles per bundle, cone size and attachment, and distinguishing bark/limb features. Focus on needles and cones first — they are the fastest clues.</p>
          </div>

          <h3>What to Look For</h3>
          <ul>
            <li>Needle size (length in inches)</li>
            <li>Needles waxy or not</li>
            <li>Number of needles per bundle (fascicle)</li>
            <li>Cone attachment: stalked vs. direct</li>
            <li>Cone texture: waxy vs. papery</li>
            <li>Bud size and color</li>
            <li>Bark appearance and limb tips</li>
          </ul>

          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Characteristic</th>
                  <th>Longleaf Pine</th>
                  <th>Shortleaf Pine</th>
                  <th>Loblolly Pine</th>
                  <th>Slash Pine</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Needle Length</strong></td>
                  <td>REALLY Long (10–18")</td>
                  <td>REALLY Short (3–5")</td>
                  <td>Moderate (5–10")</td>
                  <td>Moderate (5–10")</td>
                </tr>
                <tr>
                  <td><strong>Needles per Bundle</strong></td>
                  <td>3</td>
                  <td>2</td>
                  <td>3</td>
                  <td>2–3</td>
                </tr>
                <tr>
                  <td><strong>Cone Size / Shape</strong></td>
                  <td>Large and waxy</td>
                  <td>Short and round</td>
                  <td>Very "cone" shaped</td>
                  <td>Cone-shaped and waxy</td>
                </tr>
                <tr>
                  <td><strong>Cone Attachment</strong></td>
                  <td>Long stem / stalk</td>
                  <td>Short stem / stalk</td>
                  <td>Attached DIRECTLY to branch (no stem)</td>
                  <td>Short stem / stalk</td>
                </tr>
                <tr>
                  <td><strong>Distinguishing Feature</strong></td>
                  <td>Snake skin-like limb ends</td>
                  <td>Needles in small clusters (look like balls of needles)</td>
                  <td>Bark usually dark grey and rough</td>
                  <td>Cones sometimes orange-colored</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="species-image-group">
            <div class="species-image-label">Longleaf Pine</div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Longleaf Pine — long needles (10–18") fanned out, showing length relative to hand</div>
              <div class="image-placeholder">IMAGE: Longleaf Pine — snake-skin texture on limb ends / terminal bud detail</div>
            </div>
          </div>

          <div class="species-image-group">
            <div class="species-image-label">Shortleaf Pine</div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Shortleaf Pine — short needles (3–5") clustered into tight ball-like groups</div>
              <div class="image-placeholder">IMAGE: Shortleaf Pine — short round cone with short stalk</div>
            </div>
          </div>

          <div class="species-image-group">
            <div class="species-image-label">Loblolly Pine</div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Loblolly Pine — cone attached directly to branch with no stem or stalk</div>
              <div class="image-placeholder">IMAGE: Loblolly Pine — dark grey, rough, blocky bark pattern</div>
            </div>
          </div>

          <div class="species-image-group">
            <div class="species-image-label">Slash Pine</div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Slash Pine — waxy cone, showing orange coloring when present</div>
              <div class="image-placeholder">IMAGE: Slash Pine — needle bundle showing 2–3 needles per fascicle</div>
            </div>
          </div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>Longleaf</strong> = LONG needles (10–18"), LONG stem on cone, snake-skin limb ends</li>
              <li><strong>Shortleaf</strong> = SHORT needles (3–5"), needles clustered into balls</li>
              <li><strong>Loblolly</strong> = cone glued DIRECTLY to branch (no stem), dark grey rough bark</li>
              <li><strong>Slash</strong> = waxy cone, sometimes orange, 2–3 needles per bundle</li>
              <li>Needle bundles: Longleaf = 3, Shortleaf = 2, Loblolly = 3, Slash = 2–3</li>
              <li>Only Loblolly has cones with NO stalk at all</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q1-1',
          text: 'Which pine has needles that are 10–18 inches long?',
          options: ['Shortleaf Pine', 'Loblolly Pine', 'Longleaf Pine', 'Slash Pine'],
          correct: 2
        },
        {
          id: 'q1-2',
          text: 'Which pine attaches its cones DIRECTLY to the branch with no stem or stalk?',
          options: ['Longleaf Pine', 'Shortleaf Pine', 'Slash Pine', 'Loblolly Pine'],
          correct: 3
        },
        {
          id: 'q1-3',
          text: 'A pine has needles 3–5 inches long that grow in clusters that look like balls. What species is it?',
          options: ['Longleaf Pine', 'Shortleaf Pine', 'Loblolly Pine', 'Slash Pine'],
          correct: 1
        },
        {
          id: 'q1-4',
          text: 'Which pine typically has 2–3 needles per bundle AND a waxy cone that can be orange-colored?',
          options: ['Longleaf Pine', 'Shortleaf Pine', 'Loblolly Pine', 'Slash Pine'],
          correct: 3
        },
        {
          id: 'q1-5',
          text: 'Loblolly Pine bark is usually described as:',
          options: ['White and smooth', 'Reddish and scaly', 'Dark grey and rough', 'Light tan and peeling'],
          correct: 2
        },
        {
          id: 'q1-6',
          text: 'Which two pines have 3 needles per bundle?',
          options: ['Longleaf and Shortleaf', 'Longleaf and Loblolly', 'Slash and Loblolly', 'Shortleaf and Slash'],
          correct: 1
        },
        {
          id: 'q1-7',
          text: 'The "snake skin-like limb ends" identify which pine?',
          options: ['Slash Pine', 'Loblolly Pine', 'Longleaf Pine', 'Shortleaf Pine'],
          correct: 2
        },
        {
          id: 'q1-8',
          text: 'Which two pines have a short stem or stalk on their cones?',
          options: ['Longleaf and Loblolly', 'Shortleaf and Slash', 'Longleaf and Slash', 'Loblolly and Shortleaf'],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q2 — Hardwood ID
    // =========================================================================
    {
      id: 'q2',
      title: 'Q2 — Hardwood ID',
      shortTitle: 'Hardwood ID',
      description: 'Identify hardwood trees by leaf, bark, and form characteristics.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Hardwood Identification</h3>
            <p>Identify hardwoods by examining: <strong>leaf shape, leaf margin</strong> (smooth, toothed, lobed), <strong>leaf arrangement</strong> (alternate vs. opposite), <strong>bark texture</strong>, and <strong>overall tree/plant form</strong>. The fastest separators are leaf arrangement and leaf type (simple vs. compound).</p>
          </div>

          <div class="tip-box">
            <h4>Opposite Leaf Memory Trick: "MAD Buck"</h4>
            <p><strong>M</strong>aple · <strong>A</strong>sh · <strong>D</strong>ogwood · <strong>Buck</strong>eye</p>
            <p>Also opposite on this list: Carolina Jessamine, Honeysuckle, Beautyberry, Rusty Blackhaw, White Fringetree</p>
            <ul>
              <li><strong>Ash</strong> is the ONLY tree on the list that is BOTH opposite AND compound</li>
              <li><strong>Sassafras</strong> is the ONLY tree with 3 different leaf shapes on the same tree</li>
              <li><strong>Black Walnut</strong> compound leaf LACKS the terminal leaflet</li>
            </ul>
          </div>

          <h3>Species Identification Reference</h3>

          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Species</th>
                  <th>Leaf Type</th>
                  <th>Leaf Arrangement</th>
                  <th>Key Identifier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Ash</strong></td>
                  <td>Compound</td>
                  <td>Opposite</td>
                  <td>ONLY opposite + compound tree on the list</td>
                </tr>
                <tr>
                  <td><strong>Sassafras</strong></td>
                  <td>Simple (3 shapes: mitten, 3-lobed, oval)</td>
                  <td>Alternate</td>
                  <td>3 different leaf shapes on one tree</td>
                </tr>
                <tr>
                  <td><strong>Honeylocust</strong></td>
                  <td>Compound, fine leaflets</td>
                  <td>Alternate</td>
                  <td>Large thorns on trunk</td>
                </tr>
                <tr>
                  <td><strong>Yaupon</strong></td>
                  <td>Simple, small, toothed</td>
                  <td>Alternate</td>
                  <td>Red berries, evergreen</td>
                </tr>
                <tr>
                  <td><strong>Beautyberry</strong> (shrub)</td>
                  <td>Simple, toothed</td>
                  <td>Opposite</td>
                  <td>Clusters of bright purple berries</td>
                </tr>
                <tr>
                  <td><strong>Rattan</strong> (vine)</td>
                  <td>Compound</td>
                  <td>Alternate</td>
                  <td>Climbing vine with thorns</td>
                </tr>
                <tr>
                  <td><strong>Blackberry / Dewberry</strong> (vine)</td>
                  <td>Compound, 3–5 leaflets</td>
                  <td>Alternate</td>
                  <td>Thorny, blackberry fruit</td>
                </tr>
                <tr>
                  <td><strong>Carolina Jessamine</strong> (vine)</td>
                  <td>Simple, lanceolate, smooth margin</td>
                  <td>Opposite</td>
                  <td>Yellow flowers, hairless</td>
                </tr>
                <tr>
                  <td><strong>Greenbriar</strong> (vine)</td>
                  <td>Simple, heart-shaped</td>
                  <td>Alternate</td>
                  <td>Very thorny vine</td>
                </tr>
                <tr>
                  <td><strong>Honeysuckle</strong> (vine)</td>
                  <td>Simple, oval</td>
                  <td>Opposite</td>
                  <td>Tubular flowers</td>
                </tr>
                <tr>
                  <td><strong>Virginia Creeper</strong> (vine)</td>
                  <td>Compound, 5 leaflets</td>
                  <td>Alternate</td>
                  <td>5-leaflet "hand" pattern</td>
                </tr>
                <tr>
                  <td><strong>Grape</strong> (vine)</td>
                  <td>Simple, lobed</td>
                  <td>Alternate</td>
                  <td>Tendrils, grape clusters</td>
                </tr>
                <tr>
                  <td><strong>Water Oak</strong></td>
                  <td>Simple, variable shape (spatula-like)</td>
                  <td>Alternate</td>
                  <td>Variable leaf shape</td>
                </tr>
                <tr>
                  <td><strong>White Oak</strong></td>
                  <td>Simple, rounded lobes</td>
                  <td>Alternate</td>
                  <td>Rounded (not pointed) lobe tips</td>
                </tr>
                <tr>
                  <td><strong>Willow Oak</strong></td>
                  <td>Simple, narrow / linear</td>
                  <td>Alternate</td>
                  <td>Willow-like narrow leaves on an oak</td>
                </tr>
                <tr>
                  <td><strong>Blackgum</strong></td>
                  <td>Simple, oval, entire margin</td>
                  <td>Alternate</td>
                  <td>Brilliant red fall color</td>
                </tr>
                <tr>
                  <td><strong>Dogwood</strong></td>
                  <td>Simple, oval, wavy margin</td>
                  <td>Opposite</td>
                  <td>Large white bracts in spring</td>
                </tr>
                <tr>
                  <td><strong>Elm</strong></td>
                  <td>Simple, asymmetrical base, toothed</td>
                  <td>Alternate</td>
                  <td>Unequal leaf base</td>
                </tr>
                <tr>
                  <td><strong>Hawthorn</strong></td>
                  <td>Simple, lobed, toothed</td>
                  <td>Alternate</td>
                  <td>Thorns, red berries</td>
                </tr>
                <tr>
                  <td><strong>Maple</strong></td>
                  <td>Simple, palmate lobes</td>
                  <td>Opposite</td>
                  <td>Opposite + lobed leaves</td>
                </tr>
                <tr>
                  <td><strong>Red Mulberry</strong></td>
                  <td>Simple, variable, rough texture</td>
                  <td>Alternate</td>
                  <td>Rough sandpaper texture on top</td>
                </tr>
                <tr>
                  <td><strong>Rusty Blackhaw</strong></td>
                  <td>Simple, finely toothed</td>
                  <td>Opposite</td>
                  <td>Rusty hairs on leaf underside</td>
                </tr>
                <tr>
                  <td><strong>Hackberry</strong></td>
                  <td>Simple, asymmetrical base, toothed</td>
                  <td>Alternate</td>
                  <td>Warty bark, corky ridges</td>
                </tr>
                <tr>
                  <td><strong>Black Walnut</strong></td>
                  <td>Compound, lacking terminal leaflet</td>
                  <td>Alternate</td>
                  <td>No terminal leaflet</td>
                </tr>
                <tr>
                  <td><strong>White Fringetree</strong></td>
                  <td>Simple, entire margin</td>
                  <td>Opposite</td>
                  <td>Fringe-like white flowers</td>
                </tr>
                <tr>
                  <td><strong>Redbud</strong></td>
                  <td>Simple, heart-shaped</td>
                  <td>Alternate</td>
                  <td>Heart-shaped, pink flowers</td>
                </tr>
                <tr>
                  <td><strong>Sparkleberry</strong></td>
                  <td>Simple, small, leathery</td>
                  <td>Alternate</td>
                  <td>Retained berries</td>
                </tr>
                <tr>
                  <td><strong>Sumac</strong></td>
                  <td>Compound, toothed leaflets</td>
                  <td>Alternate</td>
                  <td>Red hairy berries in clusters</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="image-placeholder">IMAGE: Ash — compound opposite leaves showing paired leaflets</div>
          <div class="image-placeholder">IMAGE: Sassafras — branch showing all 3 leaf shapes (oval, mitten, 3-lobed) on the same tree</div>
          <div class="image-placeholder">IMAGE: Black Walnut — compound leaf with missing terminal leaflet clearly visible</div>
          <div class="image-placeholder">IMAGE: Dogwood — opposite oval leaves with characteristic wavy margin</div>

          <div class="tip-box">
            <h4>Quick-Fire Identifiers</h4>
            <ul>
              <li><strong>Only opposite + compound:</strong> Ash</li>
              <li><strong>3 leaf shapes on one tree:</strong> Sassafras</li>
              <li><strong>5 leaflets in hand pattern:</strong> Virginia Creeper</li>
              <li><strong>Purple berry clusters (shrub):</strong> Beautyberry</li>
              <li><strong>Sandpaper-rough leaf top:</strong> Red Mulberry</li>
              <li><strong>Warty/corky bark + asymmetrical base:</strong> Hackberry</li>
              <li><strong>No terminal leaflet (compound):</strong> Black Walnut</li>
              <li><strong>Narrow willow-like leaf on an oak:</strong> Willow Oak</li>
              <li><strong>Rounded lobe tips on oak:</strong> White Oak</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q2-1',
          text: 'Which tree is the ONLY one on the Woodland Clinic list that has BOTH opposite AND compound leaves?',
          options: ['Black Walnut', 'Ash', 'Honeylocust', 'Maple'],
          correct: 1
        },
        {
          id: 'q2-2',
          text: 'Sassafras is unique because:',
          options: [
            'It has opposite leaves',
            'It has compound leaves with no terminal leaflet',
            'It has 3 different leaf shapes on the same tree',
            'It has needles instead of broad leaves'
          ],
          correct: 2
        },
        {
          id: 'q2-3',
          text: 'Virginia Creeper is identified by having:',
          options: [
            '3 leaflets arranged alternately',
            '5 leaflets arranged in a hand-like pattern',
            'Opposite simple leaves with smooth margins',
            'Compound leaves with a missing terminal leaflet'
          ],
          correct: 1
        },
        {
          id: 'q2-4',
          text: 'Which vine has opposite, simple, lanceolate leaves with smooth margins and yellow flowers?',
          options: ['Honeysuckle', 'Greenbriar', 'Carolina Jessamine', 'Grape'],
          correct: 2
        },
        {
          id: 'q2-5',
          text: 'Black Walnut is distinguished from other compound-leaved trees by:',
          options: [
            'Having opposite leaves',
            'Having very large leaflets',
            'Lacking the terminal leaflet',
            'Having toothed leaflets with rusty hairs'
          ],
          correct: 2
        },
        {
          id: 'q2-6',
          text: 'Which tree has very narrow, willow-like leaves but is actually an oak?',
          options: ['Water Oak', 'Willow Oak', 'White Oak', 'Blackgum'],
          correct: 1
        },
        {
          id: 'q2-7',
          text: 'Dogwood has which leaf characteristics?',
          options: [
            'Alternate, compound leaves',
            'Opposite, oval leaves with a wavy margin',
            'Alternate, heart-shaped leaves',
            'Opposite, lobed leaves like a maple'
          ],
          correct: 1
        },
        {
          id: 'q2-8',
          text: 'Which shrub produces clusters of bright purple berries?',
          options: ['Rusty Blackhaw', 'Sparkleberry', 'Beautyberry', 'Yaupon'],
          correct: 2
        }
      ]
    },

    // =========================================================================
    // Q3 — Wood Block ID
    // =========================================================================
    {
      id: 'q3',
      title: 'Q3 — Wood Block ID',
      shortTitle: 'Wood Block ID',
      description: 'Identify wood species from a cross-section by examining rays, pores, growth rings, color, and smell.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Reading a Wood Block</h3>
            <p>Examine each wood block cross-section for five features: <strong>Rays</strong> (lines radiating from center), <strong>Pores</strong> (holes in the wood face), <strong>Growth rings</strong> (distinct or non-distinct), <strong>Heartwood color</strong>, and <strong>Smell</strong>. Work through them in order — rays first, then pores, then rings.</p>
          </div>

          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Wood Species</th>
                  <th>Rays</th>
                  <th>Pores</th>
                  <th>Growth Rings</th>
                  <th>Other Features</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>White Oak</strong></td>
                  <td>Large, visible</td>
                  <td>Shallow (not hollow)</td>
                  <td>Distinct</td>
                  <td>Rays are key differentiator from Red Oak</td>
                </tr>
                <tr>
                  <td><strong>Red Oak</strong></td>
                  <td>Large, visible</td>
                  <td>Deep and HOLLOW</td>
                  <td>Distinct</td>
                  <td>Hollow pores = Red Oak</td>
                </tr>
                <tr>
                  <td><strong>Sweetgum</strong></td>
                  <td>NOT visible</td>
                  <td>NOT visible</td>
                  <td>Non-distinct</td>
                  <td>Nothing visible — very plain looking</td>
                </tr>
                <tr>
                  <td><strong>Hickory</strong></td>
                  <td>Not visible</td>
                  <td>Not visible</td>
                  <td>Distinct</td>
                  <td>Dense "freckles" in summerwood (dark ring); fewer freckles in springwood (light ring)</td>
                </tr>
                <tr>
                  <td><strong>Black Walnut</strong></td>
                  <td>NOT visible</td>
                  <td>NOT visible</td>
                  <td>Distinct</td>
                  <td>Dark chocolate-colored heartwood; may have white sapwood</td>
                </tr>
                <tr>
                  <td><strong>Elm</strong></td>
                  <td>NOT visible</td>
                  <td>NOT visible</td>
                  <td>Distinct</td>
                  <td>"Fingerprints" or "tire tracks" — wavy bands in growth rings</td>
                </tr>
                <tr>
                  <td><strong>Southern Pine</strong></td>
                  <td>NOT visible</td>
                  <td>NOT visible</td>
                  <td>Distinct</td>
                  <td>Growth rings are distinct; resin canals may be visible</td>
                </tr>
                <tr>
                  <td><strong>Eastern Redcedar</strong></td>
                  <td>NOT visible</td>
                  <td>NOT visible</td>
                  <td>Distinct</td>
                  <td>Reddish heartwood, white sapwood; aromatic smell</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Decision Flowchart — Wood Block Identification</h3>
          <div class="flowchart">
            <div class="fc-node">Can you see RAYS?</div>
            <div class="fc-branch">
              <div class="fc-yes">
                <div class="fc-node">YES → Are pores deep and hollow?</div>
                <div class="fc-branch">
                  <div class="fc-yes">
                    <div class="fc-node result">YES → <strong>RED OAK</strong></div>
                  </div>
                  <div class="fc-no">
                    <div class="fc-node result">NO → <strong>WHITE OAK</strong></div>
                  </div>
                </div>
              </div>
              <div class="fc-no">
                <div class="fc-node">NO → Are growth rings distinct?</div>
                <div class="fc-branch">
                  <div class="fc-no">
                    <div class="fc-node result">NO → <strong>SWEETGUM</strong></div>
                  </div>
                  <div class="fc-yes">
                    <div class="fc-node">YES → Any special color, pattern, or smell?</div>
                    <div class="fc-branch">
                      <div class="fc-yes">
                        <div class="fc-node result">Dark chocolate heartwood → <strong>BLACK WALNUT</strong></div>
                        <div class="fc-node result">Reddish heartwood + aromatic smell → <strong>EASTERN REDCEDAR</strong></div>
                        <div class="fc-node result">Wavy "fingerprint" bands → <strong>ELM</strong></div>
                        <div class="fc-node result">Dense freckles in dark summer rings → <strong>HICKORY</strong></div>
                      </div>
                      <div class="fc-no">
                        <div class="fc-node result">No special features → <strong>SOUTHERN PINE</strong></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="image-placeholder">IMAGE: White Oak block — large visible rays radiating from center, shallow (non-hollow) pores</div>
          <div class="image-placeholder">IMAGE: Red Oak block — large visible rays, deep hollow pores visible as open tubes</div>
          <div class="image-placeholder">IMAGE: Sweetgum block — non-distinct rings, no rays, no pores — very plain appearance</div>
          <div class="image-placeholder">IMAGE: Hickory block — dense freckles/dots visible in dark summerwood bands</div>
          <div class="image-placeholder">IMAGE: Black Walnut block — dark chocolate heartwood contrasting with lighter sapwood</div>
          <div class="image-placeholder">IMAGE: Elm block — wavy fingerprint/tire-track pattern in growth ring bands</div>
          <div class="image-placeholder">IMAGE: Southern Pine block — distinct growth rings, possible resin canals</div>
          <div class="image-placeholder">IMAGE: Eastern Redcedar block — vivid red heartwood, white sapwood, aromatic</div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>Rays visible?</strong> → You have an Oak. Hollow pores → RED Oak. Shallow pores → WHITE Oak.</li>
              <li><strong>Sweetgum</strong> = Nothing. No rays, no pores, no distinct rings. Plain as plain gets.</li>
              <li><strong>Elm</strong> = Tire tracks / fingerprints in the rings.</li>
              <li><strong>Hickory</strong> = Freckles — dense dots concentrated in the dark (summer) wood.</li>
              <li><strong>Black Walnut</strong> = Dark chocolate color. Unmistakable.</li>
              <li><strong>Eastern Redcedar</strong> = Smell it! Red inside, white outside.</li>
              <li><strong>Southern Pine</strong> = The default "none of the above" with distinct rings.</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q3-1',
          text: 'A wood block has large, visible rays AND deep, hollow pores. What species is it?',
          options: ['White Oak', 'Red Oak', 'Hickory', 'Sweetgum'],
          correct: 1
        },
        {
          id: 'q3-2',
          text: 'A wood block has NO visible rays, NO visible pores, and non-distinct growth rings. What species is it?',
          options: ['Southern Pine', 'Eastern Redcedar', 'Sweetgum', 'Black Walnut'],
          correct: 2
        },
        {
          id: 'q3-3',
          text: 'Which wood block would show "fingerprints" or "tire tracks" as wavy bands in the growth rings?',
          options: ['Hickory', 'Southern Pine', 'Elm', 'Black Walnut'],
          correct: 2
        },
        {
          id: 'q3-4',
          text: 'A wood block smells aromatic and has a reddish heartwood with white sapwood. What is it?',
          options: ['Black Walnut', 'Eastern Redcedar', 'Southern Pine', 'Red Oak'],
          correct: 1
        },
        {
          id: 'q3-5',
          text: 'The difference between White Oak and Red Oak on a wood block is:',
          options: [
            'White Oak has no visible rays; Red Oak does',
            'White Oak has large visible rays; Red Oak does not',
            'Both have rays, but Red Oak\'s pores are deep and hollow; White Oak\'s are not',
            'White Oak has darker heartwood than Red Oak'
          ],
          correct: 2
        },
        {
          id: 'q3-6',
          text: 'Which wood block species shows dense "freckles" in the dark (summer) wood rings?',
          options: ['Elm', 'Southern Pine', 'Sweetgum', 'Hickory'],
          correct: 3
        },
        {
          id: 'q3-7',
          text: 'Black Walnut is identified on a wood block primarily by:',
          options: [
            'Large visible rays',
            'Hollow pores in summer wood',
            'Dark chocolate-colored heartwood',
            'Non-distinct growth rings'
          ],
          correct: 2
        },
        {
          id: 'q3-8',
          text: 'Southern Pine wood block has:',
          options: [
            'Distinct growth rings, no visible rays, no visible pores',
            'Large visible rays and shallow pores',
            'Non-distinct growth rings',
            'Reddish heartwood and aromatic smell'
          ],
          correct: 0
        }
      ]
    },

    // =========================================================================
    // Q4 — Timber-Forage-Wildlife Relationship
    // =========================================================================
    {
      id: 'q4',
      title: 'Q4 — Timber-Forage-Wildlife Relationship',
      shortTitle: 'Wildlife Ranking',
      description: 'Assign the correct wildlife preference ranking (1st, 2nd, 3rd choice) to plant species.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Wildlife Preference Rankings</h3>
            <p>Each plant at the station is assigned a wildlife preference: <strong>1st Choice, 2nd Choice, or 3rd Choice</strong>. Each staked plant gets two numbers — a plant ID number (top box) and a preference number (bottom box). 1st Choice = 1, 2nd Choice = 2, 3rd Choice = 3.</p>
          </div>

          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Preference</th>
                  <th>Category</th>
                  <th>Species</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowspan="3"><strong>1st Choice</strong></td>
                  <td>Vines (all EXCEPT Virginia Creeper &amp; Grape)</td>
                  <td>Rattan, Blackberry/Dewberry, Carolina Jessamine, Greenbriar, Honeysuckle</td>
                </tr>
                <tr>
                  <td>Trees — "ASHY"</td>
                  <td>Ash, Sassafras, Honeylocust, Yaupon</td>
                </tr>
                <tr>
                  <td>Shrubs</td>
                  <td>Beautyberry (the only 1st Choice shrub)</td>
                </tr>
                <tr>
                  <td rowspan="3"><strong>2nd Choice</strong></td>
                  <td>Vines (only 2)</td>
                  <td>Virginia Creeper, Grape</td>
                </tr>
                <tr>
                  <td>Oaks — "W" Oaks + White Fringetree</td>
                  <td>Water Oak, White Oak, Willow Oak, White Fringetree</td>
                </tr>
                <tr>
                  <td>Trees (9 trees)</td>
                  <td>Blackgum, Dogwood, Elm, Hawthorn, Maple, Red Mulberry, Rusty Blackhaw, Hackberry, White Fringetree</td>
                </tr>
                <tr>
                  <td><strong>3rd Choice</strong></td>
                  <td>Everything else</td>
                  <td>Any plant not listed in 1st or 2nd Choice</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>1st Choice Vines:</strong> ALL vines EXCEPT Virginia Creeper and Grape</li>
              <li><strong>1st Choice Trees — "ASHY":</strong> <u>A</u>sh · <u>S</u>assafras · <u>H</u>oneylocust · <u>Y</u>aupon</li>
              <li><strong>1st Choice Shrub:</strong> Beautyberry — the only one</li>
              <li><strong>2nd Choice Vines:</strong> Only 2 — Virginia Creeper and Grape</li>
              <li><strong>2nd Choice Oaks — "W" pattern:</strong> Water Oak, White Oak, Willow Oak (plus White Fringetree)</li>
              <li><strong>2nd Choice Trees:</strong> 9 trees — Blackgum, Dogwood, Elm, Hawthorn, Maple, Red Mulberry, Rusty Blackhaw, Hackberry, White Fringetree</li>
              <li><strong>3rd Choice:</strong> If it's not on the 1st or 2nd list, it's 3rd</li>
            </ul>
          </div>

          <h3>How the Station Works</h3>
          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Stake Box</th>
                  <th>Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Top Box</strong></td>
                  <td>Plant ID number (which plant it is)</td>
                </tr>
                <tr>
                  <td><strong>Bottom Box</strong></td>
                  <td>Preference number: 1 = 1st Choice, 2 = 2nd Choice, 3 = 3rd Choice</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q4-1',
          text: 'What is Beautyberry\'s wildlife preference ranking?',
          options: ['First Choice', 'Second Choice', 'Third Choice', 'Not rated'],
          correct: 0
        },
        {
          id: 'q4-2',
          text: 'Virginia Creeper and Grape are both classified as:',
          options: ['First Choice vines', 'Second Choice vines', 'Third Choice', 'First Choice shrubs'],
          correct: 1
        },
        {
          id: 'q4-3',
          text: 'Which memory trick helps you remember the 4 First Choice trees?',
          options: [
            '"WHAM" — Water, Hawthorn, Ash, Maple',
            '"ASHY" — Ash, Sassafras, Honeylocust, Yaupon',
            '"DOGS" — Dogwood, Oak, Grape, Sassafras',
            '"MASH" — Maple, Ash, Sweetgum, Honeylocust'
          ],
          correct: 1
        },
        {
          id: 'q4-4',
          text: 'Greenbriar vine is classified as which preference?',
          options: ['First Choice', 'Second Choice', 'Third Choice', 'Not on the list'],
          correct: 0
        },
        {
          id: 'q4-5',
          text: 'The "W" oaks that are Second Choice wildlife plants include:',
          options: [
            'White Oak, Water Oak, Willow Oak',
            'White Oak, Walnut Oak, Willow Oak',
            'Water Oak, Winged Elm, White Fringetree',
            'Willow Oak, White Oak, White Ash'
          ],
          correct: 0
        },
        {
          id: 'q4-6',
          text: 'How many trees (not vines or shrubs) are classified as First Choice?',
          options: ['2', '3', '4', '5'],
          correct: 2
        },
        {
          id: 'q4-7',
          text: 'Which of the following is a Second Choice tree (not vine, not oak)?',
          options: ['Sassafras', 'Honeysuckle', 'Beautyberry', 'Dogwood'],
          correct: 3
        },
        {
          id: 'q4-8',
          text: 'Carolina Jessamine is classified as:',
          options: ['First Choice', 'Second Choice', 'Third Choice', 'Not rated'],
          correct: 0
        }
      ]
    },

    // =========================================================================
    // Q5 — Selective Thinning
    // =========================================================================
    {
      id: 'q5',
      title: 'Q5 — Selective Thinning',
      shortTitle: 'Selective Thinning',
      description: 'Determine which trees to mark "Leave" or "Cut" using either the D+6 method or Crown Friction method.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Selective Thinning Goal</h3>
            <p><em>"Leave the best, cut the worst, room to grow, and none to waste."</em></p>
            <p>You are deciding which trees have the best future value and which are taking up space without contributing. Two methods are used: <strong>D+6</strong> and <strong>Crown Friction</strong>.</p>
          </div>

          <h3>Method 1: D+6</h3>
          <ul>
            <li>Designate a <strong>Start Tree</strong> (must be marked first)</li>
            <li>Measure the DBH of the Start Tree</li>
            <li>Form a triangle with sides equal to <strong>(DBH + 6) feet</strong></li>
            <li>Trees within the triangle area are competing — one must be removed</li>
            <li>The "6" is always added to the DBH to determine triangle side length</li>
          </ul>

          <div class="image-placeholder">IMAGE: D+6 triangle diagram — Start Tree at one point, triangle sides = DBH + 6 feet</div>

          <h3>Method 2: Crown Friction</h3>
          <ul>
            <li>Look UP at the crown of each tree</li>
            <li>Ask: Is there room to grow in at least ONE direction?</li>
            <li><strong>Crowns touching = OK</strong> — leave both</li>
            <li><strong>Crowded crowns (no room in any direction) = Cut</strong></li>
            <li>When deciding between two crowded trees — leave the one worth MORE in 10 years</li>
          </ul>

          <div class="image-placeholder">IMAGE: Crown friction — side-by-side comparison of touching (acceptable) crowns vs. crowded (cut) crowns viewed from below</div>

          <h3>Cut vs. Leave Factors</h3>
          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Factor</th>
                  <th>Cut (poor prospects)</th>
                  <th>Leave (good prospects)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>DBH</strong></td>
                  <td>Small</td>
                  <td>Large</td>
                </tr>
                <tr>
                  <td><strong>Knots</strong></td>
                  <td>Excessively knotted</td>
                  <td>Clean or minimal knots</td>
                </tr>
                <tr>
                  <td><strong>Straightness</strong></td>
                  <td>Excessively crooked</td>
                  <td>Straight bole</td>
                </tr>
                <tr>
                  <td><strong>Fork</strong></td>
                  <td>Forked low on stem</td>
                  <td>No fork OR forked very high (4.5–5 logs up)</td>
                </tr>
                <tr>
                  <td><strong>Top</strong></td>
                  <td>Dead or poor top</td>
                  <td>Good, live top</td>
                </tr>
                <tr>
                  <td><strong>Blemish</strong></td>
                  <td>Slab-sided, broken limb/fork</td>
                  <td>Clean bole</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>D+6:</strong> Always add 6 to DBH; designate Start Tree first</li>
              <li><strong>Crown Friction:</strong> Touching = OK. Crowded = Cut.</li>
              <li>A <strong>16" tree forking at 4.5 logs</strong> is BETTER than a 10" tree with no fork — size matters more than a high fork</li>
              <li>"Slab-sided" = blemish → favor cutting</li>
              <li>"Excessively crooked" → Cut it</li>
              <li>Dead or poor top → Cut it</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q5-1',
          text: 'What is the stated goal of selective thinning?',
          options: [
            'Remove all small trees to give large trees room',
            'Leave the best, cut the worst, room to grow, and none to waste',
            'Cut the largest trees first to maximize immediate revenue',
            'Remove all trees with any crown touching'
          ],
          correct: 1
        },
        {
          id: 'q5-2',
          text: 'In the D+6 method, what does the "6" represent?',
          options: [
            'The number of trees allowed per acre',
            '6 feet added to the DBH to determine triangle side length',
            '6 inches minimum DBH to keep a tree',
            '6 logs minimum height for a crop tree'
          ],
          correct: 1
        },
        {
          id: 'q5-3',
          text: 'In the Crown Friction method, crowns that are TOUCHING (but not crowded) should be:',
          options: [
            'Both cut',
            'One cut, one kept',
            'Left — touching is acceptable',
            'Marked for evaluation next season'
          ],
          correct: 2
        },
        {
          id: 'q5-4',
          text: 'Which of the following tree conditions would most likely lead to a "Cut" decision?',
          options: [
            'Large DBH with a fork at 4.5 logs',
            'Moderate DBH with a clean bole',
            'Small DBH with a dead or poor top',
            'Touching crowns on a straight tree'
          ],
          correct: 2
        },
        {
          id: 'q5-5',
          text: 'A 16" DBH tree that forks at 4.5 logs vs. a 10" DBH tree with no fork — which is preferred?',
          options: [
            'The 10" tree with no fork',
            'The 16" tree with the fork at 4.5 logs',
            'Both are equal',
            'Neither; both should be cut'
          ],
          correct: 1
        },
        {
          id: 'q5-6',
          text: '"Excessively crooked" is a reason to:',
          options: [
            'Leave the tree (it won\'t compete for light)',
            'Cut the tree',
            'Reclassify as pulpwood and leave',
            'Only relevant in the D+6 method'
          ],
          correct: 1
        },
        {
          id: 'q5-7',
          text: 'In the D+6 method, what tree must be identified first before any measurements?',
          options: [
            'The largest tree',
            'The Start Tree',
            'The tree with the most crown friction',
            'The tree with the best form'
          ],
          correct: 1
        },
        {
          id: 'q5-8',
          text: 'A "slab-sided" bole on a tree is considered a:',
          options: [
            'Sign of excellent form',
            'Blemish that favors cutting',
            'Feature only relevant for pulpwood',
            'Natural growth pattern that doesn\'t affect decisions'
          ],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q6 — Cull Tree Removal / TSI
    // =========================================================================
    {
      id: 'q6',
      title: 'Q6 — Cull Tree Removal / TSI',
      shortTitle: 'TSI / Cull Removal',
      description: 'For each of 5 samples (A–E), decide: Leave or Remove? If remove, choose the correct method.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: TSI Station Structure</h3>
            <p>Each sample (A, B, C, D, E) represents a <strong>completely different site</strong>. Do NOT carry decisions or methods across samples. Each is judged independently. You need <strong>two pieces of information</strong> before deciding: (1) Landowner objectives and (2) Available hardwood markets.</p>
          </div>

          <h3>Step 1: Leave or Remove?</h3>
          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Landowner Objective</th>
                  <th>What to Leave</th>
                  <th>What to Remove</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Maximum fiber production from pine</strong></td>
                  <td>The "Magic 5" only: Redbud, Rusty Blackhaw, Dogwood, Sumac, Sparkleberry</td>
                  <td>EVERYTHING that competes with pine (except Magic 5)</td>
                </tr>
                <tr>
                  <td><strong>Optimum pine production with wildlife as secondary objective</strong></td>
                  <td>Magic 5 PLUS mast-producing trees AND den trees</td>
                  <td>Everything else competing with pine</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="tip-box">
            <h4>The "Magic 5" — Always Leave Under Pine Objectives</h4>
            <p><strong>Redbud · Rusty Blackhaw · Dogwood · Sumac · Sparkleberry</strong></p>
            <p>These 5 species are always left alone, regardless of pine objective type.</p>
          </div>

          <h3>Step 2: If Removing — Which Method?</h3>
          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Method</th>
                  <th>When to Use</th>
                  <th>Condition</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Cut</strong></td>
                  <td>Harvest and sell</td>
                  <td>ONLY if a hardwood mill is available AND tree meets size minimums</td>
                </tr>
                <tr>
                  <td><strong>Deaden w/ chemicals</strong> (injection or spraying)</td>
                  <td>Trees LARGER than 3" DBH</td>
                  <td>No mill available; tree is too big for fire/chemical combo</td>
                </tr>
                <tr>
                  <td><strong>Deaden w/ chemicals AND/OR fire</strong></td>
                  <td>Trees SMALLER than 3" DBH</td>
                  <td>Small stems that can be treated with chemical spray + prescribed fire</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Cut Size Minimums</h3>
          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Mill Type</th>
                  <th>Minimum DBH</th>
                  <th>Minimum Height</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Crossties or Pallet Wood Mill</td>
                  <td>14" DBH</td>
                  <td>1 log minimum</td>
                </tr>
                <tr>
                  <td>Pulpwood Mill</td>
                  <td>6" DBH</td>
                  <td>1 log tall to 4" top</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="image-placeholder">IMAGE: Example of injection deadening technique being applied to a cull hardwood tree</div>
          <div class="image-placeholder">IMAGE: Example station card showing landowner objectives and market availability information</div>

          <div class="tip-box">
            <h4>Critical Rules</h4>
            <ul>
              <li><strong>Magic 5:</strong> Redbud, Rusty Blackhaw, Dogwood, Sumac, Sparkleberry — always leave</li>
              <li><strong>3" DBH is the threshold:</strong> LARGER = chemicals only; SMALLER = chemicals AND/OR fire</li>
              <li><strong>"Cut" requires a stated market.</strong> No market info = cannot select Cut</li>
              <li><strong>If decision is "Leave" — mark Leave and STOP.</strong> Do not also mark a removal method.</li>
              <li><strong>Each sample = its own site.</strong> Never mix methods between A, B, C, D, E.</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q6-1',
          text: 'Each sample (A, B, C, D, E) at a TSI station represents:',
          options: [
            'Five trees on the same site',
            'Five different species on one site',
            'Five different sites or areas',
            'Five different removal methods to compare'
          ],
          correct: 2
        },
        {
          id: 'q6-2',
          text: 'The "Magic 5" trees that are always left under a maximum pine fiber objective are:',
          options: [
            'Ash, Sassafras, Honeylocust, Yaupon, Beautyberry',
            'Redbud, Rusty Blackhaw, Dogwood, Sumac, Sparkleberry',
            'Dogwood, Elm, Hawthorn, Maple, Blackgum',
            'Water Oak, White Oak, Willow Oak, Hackberry, Elm'
          ],
          correct: 1
        },
        {
          id: 'q6-3',
          text: 'A station note says "pulpwood mill available." A cull hardwood is 8" DBH and 1 log tall. The correct action is:',
          options: [
            'Deaden with chemicals — too small to cut',
            'Leave it — it meets wildlife criteria',
            'Cut it — meets the 6" DBH and 1-log minimum for pulpwood',
            'Deaden with chemicals and fire'
          ],
          correct: 2
        },
        {
          id: 'q6-4',
          text: 'A tree is 2.5" DBH and must be removed. What is the correct removal method?',
          options: [
            'Cut and sell',
            'Deaden with chemicals (injection)',
            'Deaden with chemicals AND/OR fire',
            'Leave — too small to matter'
          ],
          correct: 2
        },
        {
          id: 'q6-5',
          text: 'For a crossties or pallet wood mill, what is the minimum DBH to "Cut" a tree?',
          options: ['6"', '10"', '12"', '14"'],
          correct: 3
        },
        {
          id: 'q6-6',
          text: 'If the decision for a sample is "Leave," you should:',
          options: [
            'Also mark the removal method in case plans change',
            'Mark Leave and stop — do not mark any removal method',
            'Mark Leave and also mark Deaden as a backup',
            'Mark Leave only if the Magic 5 criteria are met'
          ],
          correct: 1
        },
        {
          id: 'q6-7',
          text: 'Under the objective "Optimum pine production with wildlife as secondary objective," you should leave:',
          options: [
            'Only the Magic 5 trees',
            'Magic 5 trees plus mast-producing and den trees',
            'All hardwoods to maximize wildlife',
            'Nothing — clearcut for maximum pine production'
          ],
          correct: 1
        },
        {
          id: 'q6-8',
          text: 'A 4" DBH cull hardwood must be removed. No mill is available. The correct method is:',
          options: [
            'Cut and burn on site',
            'Deaden with chemicals (injection or spraying)',
            'Deaden with chemicals AND/OR fire',
            'Leave — too small to remove economically'
          ],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q7 — Wood Products
    // =========================================================================
    {
      id: 'q7',
      title: 'Q7 — Wood Products',
      shortTitle: 'Wood Products',
      description: 'Determine the highest-value wood product a tree qualifies for: Poles/Pilings, Sawlogs/Veneer, or Pulpwood/Fencepost.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Product Hierarchy</h3>
            <p>Always determine the <strong>highest-value product</strong> a tree qualifies for. Work from the top down: Poles first, then Sawlogs, then Pulpwood. A tree that meets pole requirements is classified as a pole — not as a sawlog even though it would also qualify for sawlogs.</p>
          </div>

          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Value Rank</th>
                  <th>Min DBH</th>
                  <th>Min Top Dia.</th>
                  <th>Height / Straightness</th>
                  <th>Knot Rules</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Poles / Pilings</strong></td>
                  <td>Highest</td>
                  <td>10"</td>
                  <td>6"</td>
                  <td>Straight for at least 30 ft (2 logs = 32 ft); must pass string test</td>
                  <td>Relatively knot-free; NO ring knots within 30 ft</td>
                </tr>
                <tr>
                  <td><strong>Sawlogs / Veneer</strong></td>
                  <td>Middle</td>
                  <td>10"</td>
                  <td>6"</td>
                  <td>At least 1 log in height to a 6" top</td>
                  <td>May have knots, but NOT excessive</td>
                </tr>
                <tr>
                  <td><strong>Pulpwood / Fencepost</strong></td>
                  <td>Lowest</td>
                  <td>6" (marked tree assumed)</td>
                  <td>—</td>
                  <td>Less than 10" DBH, or less than 1 log to 6" top</td>
                  <td>Excessively knotted / limbed</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Decision Flowchart — Wood Products</h3>
          <div class="flowchart">
            <div class="fc-node">Is DBH ≥ 10 inches?</div>
            <div class="fc-branch">
              <div class="fc-no">
                <div class="fc-node result">NO → <strong>PULPWOOD or FENCEPOST</strong></div>
              </div>
              <div class="fc-yes">
                <div class="fc-node">YES → Is it straight for 30+ ft, knot-free, AND passes string test?</div>
                <div class="fc-branch">
                  <div class="fc-yes">
                    <div class="fc-node result">YES → <strong>POLES or PILINGS</strong></div>
                  </div>
                  <div class="fc-no">
                    <div class="fc-node">NO → Is there at least 1 log to a 6" top?</div>
                    <div class="fc-branch">
                      <div class="fc-yes">
                        <div class="fc-node">YES → Are knots / limbs excessive?</div>
                        <div class="fc-branch">
                          <div class="fc-yes">
                            <div class="fc-node result">YES → <strong>PULPWOOD</strong> (excessively knotted)</div>
                          </div>
                          <div class="fc-no">
                            <div class="fc-node result">NO → <strong>SAWLOGS / VENEER</strong></div>
                          </div>
                        </div>
                      </div>
                      <div class="fc-no">
                        <div class="fc-node result">NO → <strong>PULPWOOD or FENCEPOST</strong></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h3>The String Test</h3>
          <ul>
            <li>Stand at the base of the tree</li>
            <li>Place the string at the center of the tree at 30 feet height</li>
            <li>The string must stay <strong>between the tree's edges all the way down</strong> to the base</li>
            <li>If the string goes outside the tree's edge at any point → tree fails → NOT a pole</li>
          </ul>

          <h3>Ring Knots</h3>
          <ul>
            <li>A ring knot = <strong>3 or more knots within 1 vertical foot</strong></li>
            <li>Ring knots within the bottom 30 feet <strong>disqualify a tree from pole classification</strong></li>
            <li>A single large knot does not make a ring knot</li>
          </ul>

          <div class="image-placeholder">IMAGE: String test being performed — person at base, string running from 30' height down to ground showing straight tree</div>
          <div class="image-placeholder">IMAGE: Close-up of a ring knot — 3+ knots within 1 vertical foot on pine bark</div>
          <div class="image-placeholder">IMAGE: Excessively knotted tree being marked as pulpwood at the station</div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>Poles:</strong> 10" DBH, 6" top, straight 30 ft, no ring knots — most restrictive</li>
              <li><strong>Sawlogs:</strong> 10" DBH, 1 log, not excessive knots — middle option</li>
              <li><strong>Pulpwood:</strong> Everything that doesn't qualify above (but must be ≥ 6" DBH if marked)</li>
              <li><strong>9.9" is NOT 10".</strong> Always measure; never estimate up.</li>
              <li><strong>Ring knot = 3+ knots in 1 vertical foot</strong> = pole disqualified</li>
              <li>Tagged/marked tree = assume at least 6" DBH minimum</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q7-1',
          text: 'A tree is 11" DBH, has 2 logs to a 6" top, and is perfectly straight with no ring knots. What is the highest-value product?',
          options: ['Pulpwood', 'Sawlogs/Veneer', 'Poles or Pilings', 'Cannot determine without more information'],
          correct: 2
        },
        {
          id: 'q7-2',
          text: 'A tree measures 9.9" DBH. What product does it qualify for?',
          options: [
            'Sawlogs — close enough to 10"',
            'Poles — just under the limit',
            'Pulpwood or Fencepost',
            'Veneer logs — same as sawlogs'
          ],
          correct: 2
        },
        {
          id: 'q7-3',
          text: 'What is a "ring knot" and why does it matter?',
          options: [
            'A knot that forms a complete ring; disqualifies a tree as a sawlog',
            'Three or more knots within 1 vertical foot; disqualifies a tree as a pole',
            'A single large knot; disqualifies the tree entirely',
            'A knot at the base of the tree; only affects pulpwood classification'
          ],
          correct: 1
        },
        {
          id: 'q7-4',
          text: 'The "string test" is used to determine:',
          options: [
            'DBH measurement accuracy',
            'Whether a tree is straight enough for poles/pilings',
            'The number of logs to a 6" top',
            'Whether knots are excessive for sawlogs'
          ],
          correct: 1
        },
        {
          id: 'q7-5',
          text: 'A tree has 14" DBH, 2.5 logs to a 6" top, and moderate (not excessive) knots. It is NOT straight for 30 feet. What is its product classification?',
          options: [
            'Poles or Pilings',
            'Sawlogs / Veneer Logs',
            'Pulpwood or Fencepost',
            'Cannot qualify for anything'
          ],
          correct: 1
        },
        {
          id: 'q7-6',
          text: 'Poles or Pilings require a minimum top diameter of:',
          options: ['4"', '5"', '6"', '8"'],
          correct: 2
        },
        {
          id: 'q7-7',
          text: 'If a tree is marked/tagged at the station, you can assume it meets a minimum DBH of:',
          options: ['10"', '8"', '6"', '4"'],
          correct: 2
        },
        {
          id: 'q7-8',
          text: 'A tree has excessively knotted limbs and cannot be considered a sawlog. It has 12" DBH. What should it be marked?',
          options: ['Sawlogs/Veneer', 'Poles/Pilings', 'Pulpwood', 'Nothing — it should not be marked'],
          correct: 2
        }
      ]
    },

    // =========================================================================
    // Q8 — Site Management Concerns
    // =========================================================================
    {
      id: 'q8',
      title: 'Q8 — Site Management Concerns',
      shortTitle: 'Site Concerns',
      description: 'Given site conditions, identify which management concerns apply: Erosion Hazard, Seedling Mortality, Equipment Limitations — or None.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Three Possible Concerns</h3>
            <p>For each site, determine which of these apply: <strong>Erosion Hazard</strong>, <strong>Seedling Mortality</strong>, and/or <strong>Equipment Limitations</strong>. If you see no site limitations → mark <strong>None</strong>. Do not invent concerns that aren't evidenced.</p>
          </div>

          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Management Concern</th>
                  <th>Excessive Sand &gt;20" deep</th>
                  <th>Solid Clay layer in top 10"</th>
                  <th>Rock layer in top 10"</th>
                  <th>Excessive Wetness</th>
                  <th>Slope &gt;15%</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Erosion Hazard</strong></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td>✓</td>
                </tr>
                <tr>
                  <td><strong>Seedling Mortality</strong></td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                  <td></td>
                </tr>
                <tr>
                  <td><strong>Equipment Limitations</strong></td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>The Critical Linkage Rule</h3>
          <div class="tip-box">
            <h4>Linkage Rule</h4>
            <ul>
              <li>If you mark <strong>Seedling Mortality</strong>, you MUST also mark <strong>Equipment Limitations</strong></li>
              <li>If you mark <strong>Equipment Limitations</strong>, you MUST also mark <strong>Seedling Mortality</strong> — UNLESS slope is the only concern</li>
              <li><strong>Slope ONLY exception:</strong> Slope (>15%) causes Equipment Limitations and Erosion Hazard, but NOT Seedling Mortality</li>
            </ul>
          </div>

          <h3>Site Factor Details</h3>
          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Site Factor</th>
                  <th>Rules for Counting as a Concern</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Slope &gt;15%</strong></td>
                  <td>Slope stakes MUST be present. Slope without stakes = don't count it. Gives: Erosion Hazard + Equipment Limitations (NOT Seedling Mortality)</td>
                </tr>
                <tr>
                  <td><strong>Excessive Wetness</strong></td>
                  <td>Must be explicitly stated or evidenced: frequent flooding, high water table, poor drainage, or grey clay within top 30" of surface. If no wetness info → do NOT mark wetness.</td>
                </tr>
                <tr>
                  <td><strong>Excessive Sand &gt;20" deep</strong></td>
                  <td>Causes both Seedling Mortality and Equipment Limitations</td>
                </tr>
                <tr>
                  <td><strong>Solid Clay in top 10"</strong></td>
                  <td>Causes both Seedling Mortality and Equipment Limitations</td>
                </tr>
                <tr>
                  <td><strong>Rock layer in top 10"</strong></td>
                  <td>Causes both Seedling Mortality and Equipment Limitations</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="image-placeholder">IMAGE: Slope stakes in the field indicating greater than 15% slope — stakes must be physically present</div>
          <div class="image-placeholder">IMAGE: Grey clay soil profile visible in a soil pit — indicating excessive wetness</div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>Slope alone:</strong> Erosion + Equipment Limitations (but NOT Seedling Mortality)</li>
              <li><strong>Sand / Clay / Rock / Wetness:</strong> Seedling Mortality + Equipment Limitations (always paired)</li>
              <li><strong>Wetness is invisible</strong> — must be explicitly stated or evidenced</li>
              <li><strong>Slope stakes must be present</strong> to count slope as a concern</li>
              <li><strong>"None" is a valid answer</strong> — don't invent concerns that aren't there</li>
              <li>Grey clay within top 30" = evidence of wetness</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q8-1',
          text: 'Slope over 15% causes which management concerns?',
          options: [
            'Erosion Hazard only',
            'Seedling Mortality and Equipment Limitations',
            'Erosion Hazard and Equipment Limitations',
            'All three: Erosion, Seedling Mortality, and Equipment Limitations'
          ],
          correct: 2
        },
        {
          id: 'q8-2',
          text: 'You observe solid clay in the top 10 inches of soil. Which concerns apply?',
          options: [
            'Erosion Hazard only',
            'Seedling Mortality only',
            'Seedling Mortality and Equipment Limitations',
            'All three concerns'
          ],
          correct: 2
        },
        {
          id: 'q8-3',
          text: 'If no site limitations are observed or described, what should you mark?',
          options: [
            'Erosion Hazard as a precaution',
            'Equipment Limitations — always present',
            'None',
            'Seedling Mortality — always a risk in Texas'
          ],
          correct: 2
        },
        {
          id: 'q8-4',
          text: 'The "linkage rule" states that if you mark Seedling Mortality, you must ALSO mark:',
          options: [
            'Erosion Hazard',
            'Equipment Limitations',
            'Both Erosion Hazard and Equipment Limitations',
            'Nothing — they are independent'
          ],
          correct: 1
        },
        {
          id: 'q8-5',
          text: 'For slope to be counted as a site management concern, what must be present?',
          options: [
            'Slope greater than 10%',
            'Slope greater than 15% AND slope stakes must be present',
            'Any visible slope on the site',
            'Slope stakes alone are sufficient'
          ],
          correct: 1
        },
        {
          id: 'q8-6',
          text: 'Excessive wetness can be indicated by grey clay within the top:',
          options: ['10 inches', '20 inches', '30 inches', '40 inches'],
          correct: 2
        },
        {
          id: 'q8-7',
          text: 'Rock layer in the top 10 inches causes which concerns?',
          options: [
            'Erosion Hazard and Equipment Limitations',
            'Seedling Mortality only',
            'Seedling Mortality and Equipment Limitations',
            'Erosion Hazard, Seedling Mortality, and Equipment Limitations'
          ],
          correct: 2
        },
        {
          id: 'q8-8',
          text: 'When is Excessive Wetness considered a site concern?',
          options: [
            'Any time the site is near a creek or river',
            'Only when explicitly stated through evidence of flooding, high water table, or grey clay',
            'Always on bottomland sites',
            'Only when the site has been flooded in the last year'
          ],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q9 — Pine Regeneration
    // =========================================================================
    {
      id: 'q9',
      title: 'Q9 — Pine Regeneration',
      shortTitle: 'Pine Regeneration',
      description: 'Identify the correct site preparation method(s) and establishment method for new pine trees.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Two-Part Answer</h3>
            <p>Every Pine Regeneration question requires TWO answers: <strong>(1) What site prep is needed?</strong> and <strong>(2) Plant Seedlings OR Natural Reseeding?</strong> Natural Reseeding is rare — it only applies in one specific situation.</p>
          </div>

          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Land Type</th>
                  <th>Condition</th>
                  <th>Site Prep Method</th>
                  <th>Establishment</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Open field / Pasture (grassland)</strong></td>
                  <td>Any condition</td>
                  <td>Control Herbaceous Weeds</td>
                  <td>Plant Seedlings</td>
                </tr>
                <tr>
                  <td><strong>Cutover stand</strong></td>
                  <td>WITH heavy grass/weed/vine cover</td>
                  <td>Control Hardwood Brush + Control Herbaceous Weeds</td>
                  <td>Plant Seedlings</td>
                </tr>
                <tr>
                  <td><strong>Cutover stand</strong></td>
                  <td>WITHOUT heavy grass/weed/vine cover</td>
                  <td>Control Hardwood Brush and/or Trees</td>
                  <td>Plant Seedlings</td>
                </tr>
                <tr>
                  <td><strong>Hardwood stand</strong></td>
                  <td>Any condition</td>
                  <td>Control Hardwood Brush and/or Trees</td>
                  <td>Plant Seedlings</td>
                </tr>
                <tr>
                  <td><strong>Low-quality mixed pine/hardwood OR mature pine stand</strong></td>
                  <td>WITH landowner concerns stated</td>
                  <td>Selectively Harvest Pines for Reseeding + Control Hardwood Brush and/or Trees</td>
                  <td>Natural Reseeding</td>
                </tr>
                <tr>
                  <td><strong>Low-quality mixed pine/hardwood OR mature pine stand</strong></td>
                  <td>WITHOUT landowner concerns</td>
                  <td>Harvest all trees + Control Hardwood Brush and/or Trees</td>
                  <td>Plant Seedlings</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Decision Flowchart — Pine Regeneration</h3>
          <div class="flowchart">
            <div class="fc-node">What type of land is it?</div>
            <div class="fc-branch">
              <div class="fc-yes">
                <div class="fc-node">Open Pasture / Grassland</div>
                <div class="fc-node result">→ Control Herbaceous Weeds + <strong>Plant Seedlings</strong></div>
              </div>
              <div class="fc-yes">
                <div class="fc-node">Pure Hardwood Stand</div>
                <div class="fc-node result">→ Control Hardwood Brush/Trees + <strong>Plant Seedlings</strong></div>
              </div>
              <div class="fc-yes">
                <div class="fc-node">Cutover Stand — Heavy Weeds/Grass?</div>
                <div class="fc-branch">
                  <div class="fc-yes">
                    <div class="fc-node result">YES → Control Hardwood Brush AND Control Herbaceous Weeds + <strong>Plant Seedlings</strong></div>
                  </div>
                  <div class="fc-no">
                    <div class="fc-node result">NO → Control Hardwood Brush/Trees + <strong>Plant Seedlings</strong></div>
                  </div>
                </div>
              </div>
              <div class="fc-yes">
                <div class="fc-node">Mixed Pine/Hardwood OR Mature Pine — Landowner Concerns?</div>
                <div class="fc-branch">
                  <div class="fc-yes">
                    <div class="fc-node result">YES → Selectively Harvest Pines for Reseeding + Control Hardwood Brush + <strong>Natural Reseeding</strong></div>
                  </div>
                  <div class="fc-no">
                    <div class="fc-node result">NO → Harvest All Trees + Control Hardwood Brush + <strong>Plant Seedlings</strong></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>Natural Reseeding</strong> = Mixed pine stand + landowner concerns present. That's the ONLY time.</li>
              <li><strong>Grassland</strong> = Herbaceous weed control (grass is the enemy of pine seedlings)</li>
              <li><strong>Hardwood stand</strong> = Control the hardwood brush/trees</li>
              <li><strong>Cutover with heavy weeds</strong> = Need BOTH hardwood control AND herbaceous weed control</li>
              <li>Everything else → Plant Seedlings</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q9-1',
          text: 'An open pasture/grassland needs to be converted to pine. What is the site prep method?',
          options: [
            'Selectively Harvest Pines for Reseeding',
            'Control Hardwood Brush and/or Trees',
            'Control Herbaceous Weeds',
            'Harvest all trees'
          ],
          correct: 2
        },
        {
          id: 'q9-2',
          text: 'When is Natural Reseeding the correct establishment method?',
          options: [
            'Always when there are existing pine trees present',
            'Only on mixed pine/hardwood stands WITH landowner concerns stated',
            'On all cutover stands',
            'When the site is a pure hardwood stand'
          ],
          correct: 1
        },
        {
          id: 'q9-3',
          text: 'A cutover pine stand has heavy grass and vine cover. What site prep is needed?',
          options: [
            'Control Herbaceous Weeds only',
            'Control Hardwood Brush only',
            'Control Hardwood Brush AND Control Herbaceous Weeds',
            'Selectively Harvest Pines for Reseeding'
          ],
          correct: 2
        },
        {
          id: 'q9-4',
          text: 'A mature pine stand has no landowner concerns. What is the establishment method?',
          options: [
            'Natural Reseeding',
            'Plant Seedlings',
            'Either — no difference',
            'Natural Reseeding only if seed trees are present'
          ],
          correct: 1
        },
        {
          id: 'q9-5',
          text: 'A pure hardwood stand needs to be converted to pine. The site prep method is:',
          options: [
            'Control Herbaceous Weeds',
            'Selectively Harvest Pines for Reseeding',
            'Control Hardwood Brush and/or Trees',
            'Harvest all trees'
          ],
          correct: 2
        },
        {
          id: 'q9-6',
          text: 'A low-quality mixed pine/hardwood stand has landowner concerns. What is the correct combination?',
          options: [
            'Harvest all trees + Plant Seedlings',
            'Selectively Harvest Pines for Reseeding + Control Hardwood Brush + Natural Reseeding',
            'Control Herbaceous Weeds + Plant Seedlings',
            'Control Hardwood Brush only + Natural Reseeding'
          ],
          correct: 1
        },
        {
          id: 'q9-7',
          text: 'Which of the following situations always results in "Plant Seedlings" as the establishment method?',
          options: [
            'Mixed pine/hardwood stand with concerns',
            'Open pasture',
            'Mature pine stand with concerns',
            'Both B and D are correct'
          ],
          correct: 1
        },
        {
          id: 'q9-8',
          text: 'What makes a cutover stand different from a hardwood stand in terms of site prep?',
          options: [
            'Cutover stands never need herbaceous weed control',
            'Cutover stands may need herbaceous weed control in addition to hardwood control if heavy weeds/grass are present',
            'Hardwood stands require more site prep than cutover stands',
            'There is no difference in site prep between the two'
          ],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q10 — Site Index
    // =========================================================================
    {
      id: 'q10',
      title: 'Q10 — Site Index',
      shortTitle: 'Site Index',
      description: 'Measure tree height, count growth rings, then use the Site Index chart to determine site productivity.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: What Site Index Measures</h3>
            <p>Site Index = how tall (in feet) a <strong>loblolly pine</strong> can grow in <strong>50 years</strong> on a given site. Always use the Loblolly Pine growth chart regardless of what pine species is tagged at the station. Higher Site Index = more productive site.</p>
          </div>

          <h3>Step 1: Measure Tree Height</h3>

          <h4>Method A — Blot-Out Method</h4>
          <ul>
            <li>Hold a stick with your arm fully outstretched, end of stick resting on cheek just below the eye</li>
            <li>Turn stick to EXACT vertical position</li>
            <li>Move back or forward until the top and bottom of the stick line up exactly with the top and bottom of the tree</li>
            <li>Once lined up, turn 90° and pace to a point that lines up with your stick top</li>
            <li>Pace back to the tree — that distance = tree height</li>
            <li>Measure to the VERY TOP (terminal tip), NOT to a 6" top</li>
          </ul>

          <div class="image-placeholder">IMAGE: Blot-out method diagram — person holding stick at arm's length, lining up stick height with tree height, then pacing back to tree</div>

          <h4>Method B — Hypsometer Method (Cruising Stick)</h4>
          <ul>
            <li>Pace exactly <strong>100 feet</strong> from the tree on level ground</li>
            <li>Hold stick exactly <strong>25 inches</strong> from the eye in a vertical position</li>
            <li>Measure the height of the tree in inches to the nearest ¼"</li>
            <li><strong>Formula: Height = (stick measurement in inches) × 4</strong></li>
            <li>Example: 17" on stick × 4 = 68 feet; 18.25" × 4 = 73 feet</li>
          </ul>

          <div class="image-placeholder">IMAGE: Hypsometer method — person standing exactly 100 feet from tree, holding cruising stick 25 inches from eye, reading tree height in inches on stick</div>

          <h3>Step 2: Count the Rings</h3>
          <p>Each ring on the cross-section = 1 year of growth. Count carefully from the center outward.</p>

          <h3>Step 3: Use the Site Index Chart</h3>
          <ol>
            <li>Find the tree's <strong>AGE</strong> on the left axis</li>
            <li>Slide right to the closest <strong>HEIGHT</strong> column</li>
            <li>Read the <strong>SITE INDEX</strong> number at the top of that column</li>
          </ol>

          <div class="image-placeholder">IMAGE: Sample Site Index chart showing age (left axis) vs. height (columns), with Site Index numbers across the top</div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>Hypsometer formula:</strong> (inches on stick) × 4 = height in feet — only works at EXACTLY 100 feet</li>
              <li><strong>Blot-out:</strong> distance paced back to tree = tree height</li>
              <li><strong>Always measure to the VERY TIP</strong> — not to the 6" top</li>
              <li><strong>Always use Loblolly Pine chart</strong> regardless of species</li>
              <li>18.25 inches on stick × 4 = 73 feet</li>
              <li>15 inches on stick × 4 = 60 feet</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q10-1',
          text: 'Site Index measures:',
          options: [
            'The number of trees per acre',
            'How tall a loblolly pine can grow in 50 years on a given site',
            'The average DBH of all trees on the site',
            'Annual timber revenue potential per acre'
          ],
          correct: 1
        },
        {
          id: 'q10-2',
          text: 'When using the hypsometer method, if the stick reads 15 inches at 100 feet from the tree, what is the tree\'s height?',
          options: ['15 feet', '45 feet', '60 feet', '75 feet'],
          correct: 2
        },
        {
          id: 'q10-3',
          text: 'When using the blot-out method, the tree height equals:',
          options: [
            'Half the distance back to the tree',
            'The length of the cruising stick',
            'The distance you paced back to the tree',
            'The stick measurement multiplied by 4'
          ],
          correct: 2
        },
        {
          id: 'q10-4',
          text: 'In the hypsometer method, you must stand exactly how far from the tree?',
          options: ['66 feet (1 chain)', '100 feet', '150 feet', '50 feet'],
          correct: 1
        },
        {
          id: 'q10-5',
          text: 'Site Index always uses which species\' growth chart, regardless of what pine is tagged?',
          options: ['Longleaf Pine', 'Shortleaf Pine', 'Slash Pine', 'Loblolly Pine'],
          correct: 3
        },
        {
          id: 'q10-6',
          text: 'When measuring tree height for Site Index, you measure to:',
          options: [
            'The first live branch',
            'The 6" top diameter point',
            'The very terminal tip of the tree',
            '4.5 feet above the ground (DBH height)'
          ],
          correct: 2
        },
        {
          id: 'q10-7',
          text: 'A stick reading of 18.25 inches at 100 feet equals what tree height?',
          options: ['68 feet', '70 feet', '73 feet', '76 feet'],
          correct: 2
        },
        {
          id: 'q10-8',
          text: 'What two pieces of information are needed to use the Site Index chart?',
          options: [
            'DBH and number of logs',
            'Tree height and tree age (ring count)',
            'Species and DBH',
            'Tree age and number of logs'
          ],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q11 — Tree Volume
    // =========================================================================
    {
      id: 'q11',
      title: 'Q11 — Tree Volume',
      shortTitle: 'Tree Volume',
      description: 'Measure DBH and number of logs for 5 trees, look up board feet in the Doyle Log Rule table, and total the board feet.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Two Measurements Per Tree</h3>
            <p>For each of 5 trees, you need: <strong>(1) DBH</strong> — diameter at breast height (4.5 feet from ground) and <strong>(2) Number of Logs</strong> — counted in ½-log increments to a 6" top. Then use the Doyle Log Rule table to find board feet. Add up all 5 trees for the total.</p>
          </div>

          <h3>Measuring DBH</h3>
          <ul>
            <li>Hold cruising stick exactly <strong>25 inches</strong> from the eye</li>
            <li>Hold at <strong>4.5 feet</strong> from the ground (breast height)</li>
            <li>If on a slope → measure from the <strong>uphill side</strong></li>
            <li>Hold stick perpendicular to your line of sight</li>
            <li>Do NOT move your chin — move eyes only</li>
            <li><strong>Oval trees:</strong> Start from the SMALLEST side; measure a second time at 90°; average the two readings</li>
            <li><strong>Round trees:</strong> Start from any side; measure a second time at 90°; average the two readings</li>
            <li>Odd DBH numbers (11", 13", 15"...) are never used — always even numbers (10, 12, 14, 16...)</li>
            <li>Trees will <strong>NOT</strong> measure within ¼" of an odd DBH. If you get within ¼" of an odd number, measure a different side. Round to the nearest even diameter.</li>
          </ul>

          <div class="image-placeholder">IMAGE: Cruising stick held at 25 inches from eye, positioned at 4.5 feet height on tree, showing correct perpendicular position</div>

          <h3>Counting Logs</h3>
          <ul>
            <li>Walk <strong>1 chain (66 feet)</strong> from the tree for a clear sightline</li>
            <li>Hold stick vertically, <strong>25 inches</strong> from the eye, at stump height (1 foot)</li>
            <li>Count complete ½-log increments to the 6" top, a fork, or a ring knot</li>
            <li><strong>3⅞ logs = called 3½ logs</strong> — do NOT round up. Always round DOWN.</li>
            <li>One full log = 16 feet; one half-log = 8 feet</li>
          </ul>

          <div class="image-placeholder">IMAGE: Student at 1 chain (66 feet) distance counting logs with cruising stick at stump height</div>

          <h3>Doyle Log Rule Volume Table (Board Feet)</h3>
          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>DBH</th>
                  <th>1 log</th>
                  <th>1½ logs</th>
                  <th>2 logs</th>
                  <th>2½ logs</th>
                  <th>3 logs</th>
                  <th>3½ logs</th>
                  <th>4 logs</th>
                  <th>4½ logs</th>
                  <th>5 logs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>10"</strong></td>
                  <td>16</td>
                  <td>20</td>
                  <td>23</td>
                  <td>24</td>
                  <td>26</td>
                  <td>28</td>
                  <td>31</td>
                  <td>—</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td><strong>12"</strong></td>
                  <td>31</td>
                  <td>39</td>
                  <td>47</td>
                  <td>52</td>
                  <td>57</td>
                  <td>60</td>
                  <td>62</td>
                  <td>—</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td><strong>14"</strong></td>
                  <td>52</td>
                  <td>67</td>
                  <td>82</td>
                  <td>93</td>
                  <td>104</td>
                  <td>109</td>
                  <td>114</td>
                  <td>120</td>
                  <td>126</td>
                </tr>
                <tr>
                  <td><strong>16"</strong></td>
                  <td>77</td>
                  <td>101</td>
                  <td>125</td>
                  <td>143</td>
                  <td>161</td>
                  <td>174</td>
                  <td>186</td>
                  <td>199</td>
                  <td>213</td>
                </tr>
                <tr>
                  <td><strong>18"</strong></td>
                  <td>108</td>
                  <td>144</td>
                  <td>179</td>
                  <td>206</td>
                  <td>234</td>
                  <td>254</td>
                  <td>273</td>
                  <td>293</td>
                  <td>314</td>
                </tr>
                <tr>
                  <td><strong>20"</strong></td>
                  <td>144</td>
                  <td>193</td>
                  <td>242</td>
                  <td>282</td>
                  <td>321</td>
                  <td>348</td>
                  <td>374</td>
                  <td>396</td>
                  <td>417</td>
                </tr>
                <tr>
                  <td><strong>22"</strong></td>
                  <td>185</td>
                  <td>250</td>
                  <td>315</td>
                  <td>368</td>
                  <td>420</td>
                  <td>458</td>
                  <td>497</td>
                  <td>529</td>
                  <td>561</td>
                </tr>
                <tr>
                  <td><strong>24"</strong></td>
                  <td>231</td>
                  <td>314</td>
                  <td>397</td>
                  <td>466</td>
                  <td>536</td>
                  <td>583</td>
                  <td>630</td>
                  <td>678</td>
                  <td>725</td>
                </tr>
                <tr>
                  <td><strong>26"</strong></td>
                  <td>282</td>
                  <td>386</td>
                  <td>489</td>
                  <td>576</td>
                  <td>663</td>
                  <td>727</td>
                  <td>791</td>
                  <td>852</td>
                  <td>912</td>
                </tr>
                <tr>
                  <td><strong>28"</strong></td>
                  <td>339</td>
                  <td>466</td>
                  <td>592</td>
                  <td>700</td>
                  <td>807</td>
                  <td>885</td>
                  <td>963</td>
                  <td>1040</td>
                  <td>1118</td>
                </tr>
                <tr>
                  <td><strong>30"</strong></td>
                  <td>400</td>
                  <td>552</td>
                  <td>703</td>
                  <td>832</td>
                  <td>961</td>
                  <td>1055</td>
                  <td>1149</td>
                  <td>1248</td>
                  <td>1346</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>DBH:</strong> 25" from eye, 4.5' from ground, perpendicular — always average two readings 90° apart</li>
              <li><strong>3⅞ logs = 3½ logs</strong> — NEVER round up. Always round down to the nearest ½ log.</li>
              <li><strong>On a slope:</strong> always measure DBH from the uphill side</li>
              <li><strong>Odd DBH numbers are never used</strong> — always even: 10, 12, 14, 16, 18, 20...</li>
              <li>Log count distance = 1 chain = 66 feet</li>
              <li>DBH distance from eye = 25 inches (same for both measurements)</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q11-1',
          text: 'At what height from the ground is DBH measured?',
          options: ['3.5 feet', '4 feet', '4.5 feet', '5 feet'],
          correct: 2
        },
        {
          id: 'q11-2',
          text: 'When measuring DBH on a slope, you measure from the:',
          options: [
            'Downhill side',
            'Either side — slope doesn\'t matter',
            'Uphill side',
            'Average of uphill and downhill measurements'
          ],
          correct: 2
        },
        {
          id: 'q11-3',
          text: 'A tree measures 3⅞ logs to a 6" top. You record this as:',
          options: ['4 logs', '3½ logs', '3¾ logs', '4½ logs'],
          correct: 1
        },
        {
          id: 'q11-4',
          text: 'Using the Doyle table, a 16" DBH tree with 2 logs is worth how many board feet?',
          options: ['101', '125', '143', '161'],
          correct: 1
        },
        {
          id: 'q11-5',
          text: 'When measuring DBH on an oval tree, you start measuring from the:',
          options: [
            'Largest side',
            'Smallest side',
            'Either side — then average',
            'North-facing side'
          ],
          correct: 1
        },
        {
          id: 'q11-6',
          text: 'How far do you walk from the tree to count logs?',
          options: ['50 feet', '1 chain (66 feet)', '100 feet', '33 feet (½ chain)'],
          correct: 1
        },
        {
          id: 'q11-7',
          text: 'The cruising stick must be held exactly how far from the eye for both DBH and log count?',
          options: ['15 inches', '20 inches', '25 inches', '30 inches'],
          correct: 2
        },
        {
          id: 'q11-8',
          text: 'A 14" DBH tree with 3 logs — how many board feet?',
          options: ['93', '104', '109', '114'],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q12 — Compass and Pacing
    // =========================================================================
    {
      id: 'q12',
      title: 'Q12 — Compass and Pacing',
      shortTitle: 'Compass & Pacing',
      description: 'Use a compass to follow bearings between stakes and use pacing to calculate distances.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Compass + Pacing Together</h3>
            <p>At this station you follow compass bearings between colored stakes AND use your personal pacing rate to measure distances. Both skills must be practiced and calibrated <strong>before the contest begins</strong>. Know your feet-per-step rate before you start.</p>
          </div>

          <h3>Compass Rules</h3>
          <ul>
            <li><strong>Allow the compass to fully settle</strong> before taking a reading — do not rush</li>
            <li><strong>Same color stake rule:</strong> Walk to and read the compass from the SAME COLOR stake (red to red, blue to blue, etc.)</li>
            <li>Do not jostle or tilt the compass while the needle is settling</li>
          </ul>

          <div class="image-placeholder">IMAGE: Compass showing correct technique for reading a bearing at a colored stake — needle settled, reading taken from same color stake</div>

          <h3>Pacing — Calculating Feet Per Step</h3>
          <ul>
            <li>Walk 66 feet (1 chain) and count your steps</li>
            <li><strong>Formula: Feet per step = 66 ÷ number of steps</strong></li>
            <li>Example: 25 steps in 66 feet → 66 ÷ 25 = 2.64 ft per step</li>
            <li>Alternative baseline — use 100 feet: 100 ÷ steps in 100 ft</li>
            <li>Example: 38 steps in 100 ft → 100 ÷ 38 = 2.63 ft per step</li>
            <li><strong>Write down your feet-per-step at the START of the day — before the contest begins</strong></li>
          </ul>

          <div class="image-placeholder">IMAGE: Student pacing a measured baseline distance to calibrate their personal feet-per-step rate</div>

          <h3>Converting Steps to Distance</h3>
          <ul>
            <li><strong>Formula: Distance = number of steps × feet per step</strong></li>
            <li>Example: 40 steps × 2.63 ft/step = 105.2 feet → record as 105 feet</li>
          </ul>

          <h3>Pacing on Uneven Terrain</h3>
          <ul>
            <li>Pace in <strong>BOTH directions</strong> between the two stakes</li>
            <li><strong>Average the two step counts</strong> (not the distances)</li>
            <li>Then convert the averaged step count to distance using your feet-per-step</li>
          </ul>

          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Scenario</th>
                  <th>Steps Taken</th>
                  <th>Feet per Step</th>
                  <th>Distance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Level terrain</td>
                  <td>40 steps</td>
                  <td>2.63 ft/step</td>
                  <td>105.2 ft → 105 ft</td>
                </tr>
                <tr>
                  <td>Uneven terrain (direction 1)</td>
                  <td>42 steps</td>
                  <td>—</td>
                  <td rowspan="2">Average steps first: (42 + 38) ÷ 2 = 40 steps → 40 × 2.63 = 105 ft</td>
                </tr>
                <tr>
                  <td>Uneven terrain (direction 2)</td>
                  <td>38 steps</td>
                  <td>—</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="tip-box">
            <h4>Memory Tips</h4>
            <ul>
              <li><strong>Feet per step = 66 ÷ steps in 66 feet</strong> (or 100 ÷ steps in 100 feet)</li>
              <li><strong>Always settle compass before reading</strong> — never rush the needle</li>
              <li><strong>Same color stake:</strong> red-to-red, blue-to-blue — always</li>
              <li><strong>Uneven terrain:</strong> average step COUNTS, then convert to distance</li>
              <li><strong>Know your feet-per-step BEFORE the contest starts</strong></li>
              <li>045° bearing = Northeast (45° clockwise from North)</li>
            </ul>
          </div>
        </div>
      `,
      questions: [
        {
          id: 'q12-1',
          text: 'How do you calculate your feet per step using a 66-foot baseline?',
          options: [
            'Multiply 66 × steps taken',
            'Divide 66 by the number of steps taken',
            'Divide steps taken by 100',
            'Multiply steps by 2.5 and add 6'
          ],
          correct: 1
        },
        {
          id: 'q12-2',
          text: 'You take 30 steps to walk 66 feet. What is your feet per step?',
          options: ['1.98 feet', '2.00 feet', '2.20 feet', '2.50 feet'],
          correct: 2
        },
        {
          id: 'q12-3',
          text: 'When taking a compass bearing at a station, you should:',
          options: [
            'Hurry to read before the needle drifts',
            'Allow the compass to fully settle before reading',
            'Take two readings and average them',
            'Read from whichever side of the stake is easiest to access'
          ],
          correct: 1
        },
        {
          id: 'q12-4',
          text: 'The "same color stake" rule means:',
          options: [
            'All stakes at a station must be the same color',
            'Walk to and read the compass from the same color stake (red to red, blue to blue)',
            'Only red stakes require compass readings',
            'Color doesn\'t matter — any stake can be read'
          ],
          correct: 1
        },
        {
          id: 'q12-5',
          text: 'On uneven terrain, when pacing between two stakes, you should:',
          options: [
            'Only pace downhill for accuracy',
            'Pace in both directions, then average the step counts (not distances)',
            'Add 10% to your step count to account for terrain',
            'Use the uphill step count only'
          ],
          correct: 1
        },
        {
          id: 'q12-6',
          text: 'You walk 45 steps and your feet-per-step is 2.64. What is the distance?',
          options: ['105.6 feet', '118.8 feet', '92.4 feet', '88.0 feet'],
          correct: 0
        },
        {
          id: 'q12-7',
          text: 'When should you calculate and record your feet-per-step?',
          options: [
            'At the first pacing station of the contest',
            'After completing the first few stations as a warm-up',
            'Before the contest begins',
            'Feet-per-step is given to you at the contest'
          ],
          correct: 2
        },
        {
          id: 'q12-8',
          text: 'A compass bearing reading of 045° means:',
          options: [
            'Due West',
            'Due North',
            'Northeast (45 degrees from North)',
            'Southwest'
          ],
          correct: 2
        }
      ]
    }

  ] // end sections
}; // end window.WC_DATA
