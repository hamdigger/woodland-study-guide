// Texas FFA Woodland Clinic Study Guide — All Study Content & Quiz Questions
// Global data object accessed by the app as window.WC_DATA

window.WC_DATA = {
  sections: [

    // =========================================================================
    // Q1 — Hardwood Identification
    // =========================================================================
    {
      id: 'q1',
      title: 'Q1 — Hardwood Identification',
      shortTitle: 'Hardwood ID',
      description: 'Identify 33 Texas hardwood species by leaf, bark, and form.',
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

          <div class="hardwood-species-card">
            <div class="species-image-label">Ash</div>
            <div class="species-id-pills">
              <span class="id-pill">Compound</span>
              <span class="id-pill">Opposite</span>
              <span class="id-pill">Smooth margin</span>
              <span class="id-pill id-pill-key">ONLY opposite + compound tree on the list</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/ash — opposite compound leaves showing multiple paired leaflets on branch</div>
              <div class="image-placeholder">IMAGE: hardwood/ash — winged seed clusters (samaras) and overall bark form</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Beech</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Toothed</span>
              <span class="id-pill id-pill-key">Smooth silver-gray bark; dead leaves retained in winter</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/beech — smooth silver-gray bark and toothed alternate leaves</div>
              <div class="image-placeholder">IMAGE: hardwood/beech — dead leaves retained on branches in winter (marcescence)</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Black Cherry</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Finely toothed</span>
              <span class="id-pill id-pill-key">Dark scaly bark with horizontal lenticels; cherry smell when scratched</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/black-cherry — dark scaly bark showing horizontal lenticels</div>
              <div class="image-placeholder">IMAGE: hardwood/black-cherry — finely toothed alternate leaves and small dark cherries</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Blackgum</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Smooth margin</span>
              <span class="id-pill id-pill-key">Brilliant red fall color; blocky alligator-hide bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/blackgum — brilliant red fall foliage on tree</div>
              <div class="image-placeholder">IMAGE: hardwood/blackgum — blocky alligator-hide bark pattern</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Black Walnut</div>
            <div class="species-id-pills">
              <span class="id-pill">Compound</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Toothed leaflets</span>
              <span class="id-pill id-pill-key">Missing terminal leaflet; large round nut; dark furrowed bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/black-walnut — compound leaf showing missing terminal leaflet at tip</div>
              <div class="image-placeholder">IMAGE: hardwood/black-walnut — large green husked walnuts and dark furrowed bark</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Black Willow</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Finely toothed</span>
              <span class="id-pill id-pill-key">Very narrow lance-shaped leaf; found near water; shaggy dark bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/black-willow — very narrow lance-shaped leaves along branch near water</div>
              <div class="image-placeholder">IMAGE: hardwood/black-willow — shaggy dark bark on trunk near streambank</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Cottonwood</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Toothed</span>
              <span class="id-pill id-pill-key">Triangular leaf with flattened stem; cottony seeds; deeply furrowed bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/cottonwood — triangular leaf showing flattened/twisted stem (petiole)</div>
              <div class="image-placeholder">IMAGE: hardwood/cottonwood — deeply furrowed bark and cottony seed release</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Dogwood</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Opposite</span>
              <span class="id-pill">Wavy / smooth margin</span>
              <span class="id-pill id-pill-key">Large white bracts in spring; blocky alligator bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/dogwood — large white bracts (spring bloom) on tree</div>
              <div class="image-placeholder">IMAGE: hardwood/dogwood — opposite oval leaves showing wavy margin and parallel veins</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Elm</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Toothed</span>
              <span class="id-pill id-pill-key">Asymmetric leaf base; zig-zag stem; interlaced flat-topped crown</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/elm — close-up of leaf showing clearly asymmetrical/lopsided base</div>
              <div class="image-placeholder">IMAGE: hardwood/elm — distinctive interlacing ridged bark and flat-topped crown</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Hawthorn</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Lobed / toothed</span>
              <span class="id-pill id-pill-key">Thorns on branches; small red berries; lobed leaves</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/hawthorn — sharp thorns clearly visible on branch</div>
              <div class="image-placeholder">IMAGE: hardwood/hawthorn — red berry clusters and lobed toothed leaves</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Hickory</div>
            <div class="species-id-pills">
              <span class="id-pill">Compound</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Toothed leaflets</span>
              <span class="id-pill id-pill-key">7–9 leaflets; hairy leaflets; shaggy or blocky bark depending on species</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/hickory — compound leaf with 7–9 leaflets showing hairy texture</div>
              <div class="image-placeholder">IMAGE: hardwood/hickory — shaggy peeling bark (Shagbark) or blocky bark (Mockernut)</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Holly</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Spiny / toothed</span>
              <span class="id-pill id-pill-key">Spiny leathery leaf; red berries; evergreen</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/holly — spiny leathery evergreen leaves with red berries</div>
              <div class="image-placeholder">IMAGE: hardwood/holly — smooth gray bark and overall shrub/tree form</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Hophornbeam</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Doubly toothed</span>
              <span class="id-pill id-pill-key">Hop-like fruit clusters; shreddy brown bark; muscle-like trunk</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/hophornbeam — papery hop-like fruit clusters hanging from branch</div>
              <div class="image-placeholder">IMAGE: hardwood/hophornbeam — shreddy brown bark on muscle-like trunk</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Hornbeam</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Doubly toothed</span>
              <span class="id-pill id-pill-key">Smooth blue-gray fluted muscle-like trunk; understory tree</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/hornbeam — smooth blue-gray fluted sinewy muscle-like trunk</div>
              <div class="image-placeholder">IMAGE: hardwood/hornbeam — doubly toothed alternate leaves on understory tree</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Magnolia</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Smooth margin</span>
              <span class="id-pill id-pill-key">Large thick waxy leaf; dark green above, rusty/fuzzy below; large flowers</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/magnolia — large thick waxy leaf showing rusty/fuzzy underside</div>
              <div class="image-placeholder">IMAGE: hardwood/magnolia — large white magnolia flower or cone-like fruit</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Maple</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Opposite</span>
              <span class="id-pill">Lobed</span>
              <span class="id-pill id-pill-key">Opposite palmate lobes; winged seed pairs (samaras)</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/maple — palmate lobed leaves showing opposite arrangement on twig</div>
              <div class="image-placeholder">IMAGE: hardwood/maple — paired winged samaras (helicopter seeds)</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Oak — Blackjack</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Lobed</span>
              <span class="id-pill id-pill-key">Duck-foot / T-shaped leaf; very broad at tip, narrow at base</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/blackjack-oak — distinctive duck-foot or T-shaped leaf, broad tip narrow base</div>
              <div class="image-placeholder">IMAGE: hardwood/blackjack-oak — dark rough bark and small acorn</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Oak — Post</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Lobed</span>
              <span class="id-pill id-pill-key">Cross-shaped leaf with large middle lobes; rough leathery texture</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/post-oak — cross-shaped leaf showing large middle lobes clearly</div>
              <div class="image-placeholder">IMAGE: hardwood/post-oak — rough leathery leaf texture and acorn</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Oak — Southern Red</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Pointed lobes</span>
              <span class="id-pill id-pill-key">Pointed bristle-tipped lobes; large acorn with flat shallow cap</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/southern-red-oak — pointed bristle-tipped lobes on large leaf</div>
              <div class="image-placeholder">IMAGE: hardwood/southern-red-oak — large acorn with flat shallow saucer-like cap</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Oak — Water</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Variable shape</span>
              <span class="id-pill id-pill-key">Multiple leaf shapes on same tree; found on wet sites</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/water-oak — multiple variable leaf shapes from a single branch</div>
              <div class="image-placeholder">IMAGE: hardwood/water-oak — spatula/duck-bill shaped leaves close-up</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Oak — White</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Rounded lobes</span>
              <span class="id-pill id-pill-key">Rounded lobe tips (no bristle); light gray blocky bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/white-oak — leaf showing clearly rounded (not pointed) lobe tips</div>
              <div class="image-placeholder">IMAGE: hardwood/white-oak — light gray blocky bark and acorn</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Persimmon</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Smooth margin</span>
              <span class="id-pill id-pill-key">Distinctive blocky dark bark in square plates; orange fruit in fall</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/persimmon — distinctive blocky dark bark broken into square plates</div>
              <div class="image-placeholder">IMAGE: hardwood/persimmon — orange persimmon fruit hanging on branches in fall</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Red Mulberry</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Toothed</span>
              <span class="id-pill id-pill-key">Rough sandpaper texture on top of leaf; variable shape; mulberry fruit</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/red-mulberry — leaf showing rough sandpaper texture on upper surface</div>
              <div class="image-placeholder">IMAGE: hardwood/red-mulberry — mulberry fruit clusters and variable leaf shapes</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">River Birch</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Doubly toothed</span>
              <span class="id-pill id-pill-key">Peeling papery salmon-pink to tan bark; found near streams</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/river-birch — peeling papery salmon-pink to tan bark on trunk</div>
              <div class="image-placeholder">IMAGE: hardwood/river-birch — doubly toothed alternate leaves near streambank</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Rusty Blackhaw</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Opposite</span>
              <span class="id-pill">Finely toothed</span>
              <span class="id-pill id-pill-key">Rusty hairs on leaf underside and stem; spongy / corky bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/rusty-blackhaw — underside of leaf showing rusty/reddish hairs</div>
              <div class="image-placeholder">IMAGE: hardwood/rusty-blackhaw — opposite finely toothed leaves and spongy corky bark</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sassafras</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Smooth margin</span>
              <span class="id-pill id-pill-key">3 leaf shapes on same tree (oval, mitten, 3-lobed); spicy smell</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/sassafras — branch showing all 3 leaf shapes side by side</div>
              <div class="image-placeholder">IMAGE: hardwood/sassafras — close-up of mitten-shaped and 3-lobed leaves</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sugarberry / Hackberry</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Toothed</span>
              <span class="id-pill id-pill-key">Asymmetric leaf base; distinctive warty corky bark ridges</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/hackberry — distinctive warty corky ridged bark</div>
              <div class="image-placeholder">IMAGE: hardwood/hackberry — leaf showing asymmetrical base (compare to Elm)</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sumac</div>
            <div class="species-id-pills">
              <span class="id-pill">Compound</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Toothed leaflets</span>
              <span class="id-pill id-pill-key">Red hairy berry cluster at branch tip</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/sumac — upright red hairy berry clusters (drupes) at branch tips</div>
              <div class="image-placeholder">IMAGE: hardwood/sumac — compound leaf with toothed leaflets and red fall color</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sweetbay</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Smooth margin</span>
              <span class="id-pill id-pill-key">White / silvery underside; semi-evergreen; spicy bay smell</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/sweetbay — leaf showing white/silvery underside contrasting with dark top</div>
              <div class="image-placeholder">IMAGE: hardwood/sweetbay — semi-evergreen leaves and small white flower</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sweetgum</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Finely toothed</span>
              <span class="id-pill id-pill-key">Star-shaped 5-lobed leaf; corky wing ridges on branches; spiky gum balls</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/sweetgum — distinctive star-shaped 5-lobed leaf</div>
              <div class="image-placeholder">IMAGE: hardwood/sweetgum — spiky gum ball fruit and corky wing ridges on twig</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sycamore</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Coarsely toothed</span>
              <span class="id-pill id-pill-key">Mottled white / gray / green peeling bark; large maple-like leaf; found near water</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/sycamore — mottled white, gray, and green peeling bark on upper trunk</div>
              <div class="image-placeholder">IMAGE: hardwood/sycamore — large maple-like leaf and round hanging seed ball near water</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Redbud</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Smooth margin</span>
              <span class="id-pill id-pill-key">Heart-shaped leaf; pink flowers on bare branches in early spring</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/redbud — pink/magenta flowers blooming directly on bare branches</div>
              <div class="image-placeholder">IMAGE: hardwood/redbud — heart-shaped alternate leaves in summer</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Yaupon</div>
            <div class="species-id-pills">
              <span class="id-pill">Simple</span>
              <span class="id-pill">Alternate</span>
              <span class="id-pill">Toothed</span>
              <span class="id-pill id-pill-key">Small leathery evergreen leaf; bright red berries; smooth gray bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: hardwood/yaupon — clusters of bright red berries on branches</div>
              <div class="image-placeholder">IMAGE: hardwood/yaupon — small toothed evergreen leaves and smooth gray bark</div>
            </div>
          </div>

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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Follow the 5-step sequence every time. Leaf arrangement (opposite vs. alternate) eliminates most species instantly. Compound vs. simple, then margin, then shape. Never guess — work the steps.</p>
</div>

<h3>Identification Checklist</h3>
<ol class="contest-steps">
  <li><strong>Leaf Arrangement</strong> — Opposite (paired on twig) or Alternate (staggered)? Only 5 species are opposite: Ash, Dogwood, Maple, Boxelder, Rusty Blackhaw. Everything else is alternate.</li>
  <li><strong>Simple or Compound?</strong> — Does a single leaflet detach to reveal a bud at the base? If yes = simple. If the entire leaf with all leaflets has one bud at its base = compound.</li>
  <li><strong>Leaf Margin</strong> — Entire (smooth), Serrate (toothed), or Lobed? This narrows the field quickly.</li>
  <li><strong>Leaf Shape &amp; Size</strong> — Match shape, texture, and any unique features (star shape, mitten shape, 3 shapes on one tree, missing terminal leaflet, etc.).</li>
  <li><strong>Confirm with one additional feature</strong> — Bark pattern, fruit/nut type, or twig characteristic. Do not skip confirmation.</li>
</ol>

<div class="contest-banner">
  <p><strong>Opposite Leaf Shortcut:</strong> If leaves are opposite, you have only 5 choices — Ash (compound), Dogwood (simple, wavy margin), Maple (simple, lobed), Boxelder (compound, 3–5 leaflets), or Rusty Blackhaw (simple, serrate). Eliminate by compound vs. simple first.</p>
</div>

<h3>Species Quick-Reference Table</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Species</th><th>Arrangement</th><th>Type</th><th>Margin</th><th>Key ID Feature</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Ash</strong></td><td>Opposite</td><td>Compound</td><td>Serrate</td><td>Opposite compound; 5–9 leaflets; diamond-bark pattern</td></tr>
      <tr><td><strong>Boxelder</strong></td><td>Opposite</td><td>Compound</td><td>Serrate/lobed</td><td>Opposite compound; only 3–5 leaflets; maple-like shape</td></tr>
      <tr><td><strong>Dogwood</strong></td><td>Opposite</td><td>Simple</td><td>Entire (wavy)</td><td>Opposite simple; curved parallel veins; wavy margin</td></tr>
      <tr><td><strong>Red Maple</strong></td><td>Opposite</td><td>Simple</td><td>Lobed/serrate</td><td>Opposite simple; 3 main lobes; red stems</td></tr>
      <tr><td><strong>Rusty Blackhaw</strong></td><td>Opposite</td><td>Simple</td><td>Serrate</td><td>Opposite simple; rust-colored leaf underside; stiff twigs</td></tr>
      <tr><td><strong>American Elm</strong></td><td>Alternate</td><td>Simple</td><td>Doubly serrate</td><td>Lopsided leaf base; rough sandpaper texture</td></tr>
      <tr><td><strong>American Holly</strong></td><td>Alternate</td><td>Simple</td><td>Spiny</td><td>Evergreen; stiff spiny teeth; red berries</td></tr>
      <tr><td><strong>Basswood</strong></td><td>Alternate</td><td>Simple</td><td>Serrate</td><td>Heart-shaped; lopsided base; large leaf</td></tr>
      <tr><td><strong>Black Cherry</strong></td><td>Alternate</td><td>Simple</td><td>Serrate</td><td>Fine incurved teeth; glands on petiole; bitter almond smell</td></tr>
      <tr><td><strong>Black Gum</strong></td><td>Alternate</td><td>Simple</td><td>Entire</td><td>Shiny dark green; brilliant red fall color; oval shape</td></tr>
      <tr><td><strong>Black Hickory</strong></td><td>Alternate</td><td>Compound</td><td>Serrate</td><td>7 leaflets; terminal leaflet largest; scaly dark bark</td></tr>
      <tr><td><strong>Black Walnut</strong></td><td>Alternate</td><td>Compound</td><td>Serrate</td><td>15–23 leaflets; MISSING terminal leaflet; round black nut</td></tr>
      <tr><td><strong>Blackjack Oak</strong></td><td>Alternate</td><td>Simple</td><td>Lobed</td><td>Duck-foot shaped leaf; wide at tip; 3 bristle-tipped lobes</td></tr>
      <tr><td><strong>Cedar Elm</strong></td><td>Alternate</td><td>Simple</td><td>Serrate</td><td>Smallest elm leaf; rough texture; corky winged twigs</td></tr>
      <tr><td><strong>Cherrybark Oak</strong></td><td>Alternate</td><td>Simple</td><td>Lobed</td><td>Deep U-shaped sinuses; cherry-like bark on young trees</td></tr>
      <tr><td><strong>Chinkapin Oak</strong></td><td>Alternate</td><td>Simple</td><td>Wavy-toothed</td><td>Large rounded teeth like chinkapin leaves; grey scaly bark</td></tr>
      <tr><td><strong>Eastern Cottonwood</strong></td><td>Alternate</td><td>Simple</td><td>Serrate</td><td>Triangular leaf; flattened petiole; white cottony seeds</td></tr>
      <tr><td><strong>Green Ash</strong></td><td>Opposite</td><td>Compound</td><td>Serrate</td><td>See Ash above; green twigs; leaflets less hairy than White Ash</td></tr>
      <tr><td><strong>Hackberry</strong></td><td>Alternate</td><td>Simple</td><td>Serrate</td><td>Lopsided base; 3 main veins from base; rough; wart-like bark</td></tr>
      <tr><td><strong>Mockernut Hickory</strong></td><td>Alternate</td><td>Compound</td><td>Serrate</td><td>7–9 leaflets; very fragrant when crushed; thick shaggy bark</td></tr>
      <tr><td><strong>Overcup Oak</strong></td><td>Alternate</td><td>Simple</td><td>Lobed</td><td>Acorn cup covers nearly entire acorn; leaf broadest near tip</td></tr>
      <tr><td><strong>Pecan</strong></td><td>Alternate</td><td>Compound</td><td>Serrate</td><td>11–17 leaflets; curved sickle shape; pecan nut; tan shaggy bark</td></tr>
      <tr><td><strong>Post Oak</strong></td><td>Alternate</td><td>Simple</td><td>Lobed</td><td>Cross-shaped (4 lobes forming a plus sign); thick leathery leaf</td></tr>
      <tr><td><strong>Red Oak</strong></td><td>Alternate</td><td>Simple</td><td>Lobed</td><td>Pointed bristle-tipped lobes; C-shaped sinuses; flat-topped acorn cap</td></tr>
      <tr><td><strong>River Birch</strong></td><td>Alternate</td><td>Simple</td><td>Doubly serrate</td><td>Triangular; peeling salmon/tan papery bark; diamond pattern</td></tr>
      <tr><td><strong>Sassafras</strong></td><td>Alternate</td><td>Simple</td><td>Entire/lobed</td><td>3 leaf shapes on SAME tree: oval, mitten (1 lobe), 3-lobed</td></tr>
      <tr><td><strong>Shagbark Hickory</strong></td><td>Alternate</td><td>Compound</td><td>Serrate</td><td>5 leaflets; distinctive shaggy peeling plates on bark</td></tr>
      <tr><td><strong>Shumard Oak</strong></td><td>Alternate</td><td>Simple</td><td>Lobed</td><td>Deep C-sinuses; bristle-tipped lobes; large leaf; similar to Cherrybark</td></tr>
      <tr><td><strong>Southern Magnolia</strong></td><td>Alternate</td><td>Simple</td><td>Entire</td><td>Evergreen; large glossy dark-green above, rusty-brown below</td></tr>
      <tr><td><strong>Sugarberry</strong></td><td>Alternate</td><td>Simple</td><td>Serrate</td><td>Very similar to Hackberry; narrower leaf; 3-veined from base</td></tr>
      <tr><td><strong>Sweetgum</strong></td><td>Alternate</td><td>Simple</td><td>Serrate/lobed</td><td>Star-shaped 5-pointed leaf; spiky gum ball fruit; corky ridges on twigs</td></tr>
      <tr><td><strong>Water Oak</strong></td><td>Alternate</td><td>Simple</td><td>Variable</td><td>3 different leaf shapes on same tree; duck-bill, spatula, 3-lobed</td></tr>
      <tr><td><strong>White Oak</strong></td><td>Alternate</td><td>Simple</td><td>Lobed</td><td>Rounded (no bristle tips) lobes; whitish leaf underside; light grey blocky bark</td></tr>
      <tr><td><strong>Willow Oak</strong></td><td>Alternate</td><td>Simple</td><td>Entire</td><td>Narrow willow-like leaf; single bristle tip; no lobes</td></tr>
    </tbody>
  </table>
</div>
      `,
      questions: [
        {
          id: 'q1-1',
          text: 'Which tree is the ONLY one on the Woodland Clinic list that has BOTH opposite AND compound leaves?',
          options: ['Black Walnut', 'Ash', 'Honeylocust', 'Maple'],
          correct: 1
        },
        {
          id: 'q1-2',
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
          id: 'q1-3',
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
          id: 'q1-4',
          text: 'Which vine has opposite, simple, lanceolate leaves with smooth margins and yellow flowers?',
          options: ['Honeysuckle', 'Greenbriar', 'Carolina Jessamine', 'Grape'],
          correct: 2
        },
        {
          id: 'q1-5',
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
          id: 'q1-6',
          text: 'Which tree has very narrow, willow-like leaves but is actually an oak?',
          options: ['Water Oak', 'Willow Oak', 'White Oak', 'Blackgum'],
          correct: 1
        },
        {
          id: 'q1-7',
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
          id: 'q1-8',
          text: 'Which shrub produces clusters of bright purple berries?',
          options: ['Rusty Blackhaw', 'Sparkleberry', 'Beautyberry', 'Yaupon'],
          correct: 2
        }
      ]
    },

    // =========================================================================
    // Q2 — Pine Identification
    // =========================================================================
    {
      id: 'q2',
      title: 'Q2 — Pine Identification',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Needles and cones are the fastest ID clues. Check needle length FIRST — it divides the 4 species into two groups immediately. Confirm with cone attachment and any one distinguishing feature.</p>
</div>

<h3>Identification Decision Tree</h3>
<div class="flowchart">
  <h4>Pine ID — Step by Step</h4>
  <div class="fc-question">STEP 1 — How long are the needles?</div>
  <div class="fc-arrow">↓</div>
  <div class="fc-branch">
    <div class="fc-label">REALLY LONG (10–18") → <strong>Longleaf Pine</strong></div>
    <div class="fc-result-yes">Confirm: snake-skin limb ends, long-stalked large waxy cone, needles in 3s</div>
  </div>
  <div class="fc-branch">
    <div class="fc-label">REALLY SHORT (3–5") → <strong>Shortleaf Pine</strong></div>
    <div class="fc-result-yes">Confirm: needles in tight ball-like clusters, short round cone with short stalk, needles in 2s</div>
  </div>
  <div class="fc-branch">
    <div class="fc-label">MODERATE (5–10") → Loblolly OR Slash — go to STEP 2</div>
    <div class="fc-question">STEP 2 — Is the cone attached directly to the branch with NO stem or stalk?</div>
    <div class="fc-branch">
      <div class="fc-label">YES — no stalk at all → <strong>Loblolly Pine</strong></div>
      <div class="fc-result-yes">Confirm: dark grey rough blocky bark, needles in 3s</div>
    </div>
    <div class="fc-branch">
      <div class="fc-label">NO — cone has a short stalk → <strong>Slash Pine</strong></div>
      <div class="fc-result-yes">Confirm: cone sometimes orange-colored and waxy, needles in 2–3s</div>
    </div>
  </div>
</div>

<h3>Quick Confirmation Table</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Feature</th><th>Longleaf</th><th>Shortleaf</th><th>Loblolly</th><th>Slash</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Needle Length</strong></td><td>10–18" (longest)</td><td>3–5" (shortest)</td><td>5–10"</td><td>5–10"</td></tr>
      <tr><td><strong>Needles/Bundle</strong></td><td>3</td><td>2</td><td>3</td><td>2–3</td></tr>
      <tr><td><strong>Cone Attachment</strong></td><td>Long stalk</td><td>Short stalk</td><td>NO stalk (direct)</td><td>Short stalk</td></tr>
      <tr><td><strong>Cone Texture</strong></td><td>Large, waxy</td><td>Short, round</td><td>Standard cone shape</td><td>Waxy, sometimes orange</td></tr>
      <tr><td><strong>Key Feature</strong></td><td>Snake-skin limb ends</td><td>Ball-like needle clusters</td><td>Dark grey blocky bark</td><td>Orange-tinted cones</td></tr>
    </tbody>
  </table>
</div>

<div class="contest-warning">
  <strong>Loblolly vs. Slash:</strong> The ONLY reliable field separator when needle length is similar is cone attachment. Loblolly cone sits flush to the branch — no stem. Slash cone has a visible short stalk. Check the cone first.
</div>
      `,
      questions: [
        {
          id: 'q2-1',
          text: 'Which pine has needles that are 10–18 inches long?',
          options: ['Shortleaf Pine', 'Loblolly Pine', 'Longleaf Pine', 'Slash Pine'],
          correct: 2
        },
        {
          id: 'q2-2',
          text: 'Which pine attaches its cones DIRECTLY to the branch with no stem or stalk?',
          options: ['Longleaf Pine', 'Shortleaf Pine', 'Slash Pine', 'Loblolly Pine'],
          correct: 3
        },
        {
          id: 'q2-3',
          text: 'A pine has needles 3–5 inches long that grow in clusters that look like balls. What species is it?',
          options: ['Longleaf Pine', 'Shortleaf Pine', 'Loblolly Pine', 'Slash Pine'],
          correct: 1
        },
        {
          id: 'q2-4',
          text: 'Which pine typically has 2–3 needles per bundle AND a waxy cone that can be orange-colored?',
          options: ['Longleaf Pine', 'Shortleaf Pine', 'Loblolly Pine', 'Slash Pine'],
          correct: 3
        },
        {
          id: 'q2-5',
          text: 'Loblolly Pine bark is usually described as:',
          options: ['White and smooth', 'Reddish and scaly', 'Dark grey and rough', 'Light tan and peeling'],
          correct: 2
        },
        {
          id: 'q2-6',
          text: 'Which two pines have 3 needles per bundle?',
          options: ['Longleaf and Shortleaf', 'Longleaf and Loblolly', 'Slash and Loblolly', 'Shortleaf and Slash'],
          correct: 1
        },
        {
          id: 'q2-7',
          text: 'The "snake skin-like limb ends" identify which pine?',
          options: ['Slash Pine', 'Loblolly Pine', 'Longleaf Pine', 'Shortleaf Pine'],
          correct: 2
        },
        {
          id: 'q2-8',
          text: 'Which two pines have a short stem or stalk on their cones?',
          options: ['Longleaf and Loblolly', 'Shortleaf and Slash', 'Longleaf and Slash', 'Loblolly and Shortleaf'],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q3 — Wood Identification
    // =========================================================================
    {
      id: 'q3',
      title: 'Q3 — Wood Identification',
      shortTitle: 'Wood ID',
      description: 'Identify 8 wood species from cross-section blocks.',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Check rays and pores FIRST — they divide the 8 species into groups instantly. A magnifier helps with pore depth on oaks. Write your answer before moving on; do not change it without a definitive reason.</p>
</div>

<h3>Identification Decision Tree</h3>
<div class="flowchart">
  <h4>Wood Block ID — Step by Step</h4>
  <div class="fc-question">STEP 1 — Are large rays visible (light-colored streaks radiating outward)?</div>
  <div class="fc-arrow">↓</div>
  <div class="fc-branch">
    <div class="fc-label">YES — large visible rays</div>
    <div class="fc-question">STEP 2 — Are large pores present? (Look for open tubes in the early wood)</div>
    <div class="fc-branch">
      <div class="fc-label">YES — large pores present</div>
      <div class="fc-question">STEP 3 — Are the pores HOLLOW (open tubes you can blow through)?</div>
      <div class="fc-branch">
        <div class="fc-label">YES — hollow open pores → <strong>Red Oak</strong></div>
        <div class="fc-result-yes">Confirm: deep open pores + large rays</div>
      </div>
      <div class="fc-branch">
        <div class="fc-label">NO — pores shallow/filled → <strong>White Oak</strong></div>
        <div class="fc-result-yes">Confirm: tyloses fill pores (waterproof) + large rays</div>
      </div>
    </div>
    <div class="fc-branch">
      <div class="fc-label">NO — no large pores (diffuse-porous or non-porous)</div>
      <div class="fc-result-yes">→ <strong>Eastern Redcedar</strong> (if vivid red heartwood) or Sweetgum (very plain)</div>
    </div>
  </div>
  <div class="fc-branch">
    <div class="fc-label">NO — no large visible rays → go to STEP 4</div>
    <div class="fc-question">STEP 4 — Are large pores present?</div>
    <div class="fc-branch">
      <div class="fc-label">YES — large ring-porous pattern</div>
      <div class="fc-result-yes">→ <strong>Elm</strong> (wavy fingerprint bands) or <strong>Hickory</strong> (dense freckles in dark bands)</div>
    </div>
    <div class="fc-branch">
      <div class="fc-label">NO — no large pores</div>
      <div class="fc-question">STEP 5 — Distinct growth rings? Resin canals?</div>
      <div class="fc-branch">
        <div class="fc-label">YES — distinct rings, possible resin canals → <strong>Southern Pine</strong></div>
        <div class="fc-result-yes">Confirm: sharp ring contrast, possible resin pockets</div>
      </div>
      <div class="fc-branch">
        <div class="fc-label">Dark chocolate heartwood with lighter sapwood → <strong>Black Walnut</strong></div>
        <div class="fc-result-yes">Confirm: two-tone coloring, diffuse-porous, no distinct rays</div>
      </div>
    </div>
  </div>
</div>

<h3>8-Species Reference Table</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Species</th><th>Rays</th><th>Pores</th><th>Key Feature</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>White Oak</strong></td><td>Large, prominent</td><td>Large, FILLED (shallow)</td><td>Waterproof — tyloses fill early-wood pores</td></tr>
      <tr><td><strong>Red Oak</strong></td><td>Large, prominent</td><td>Large, HOLLOW (open tubes)</td><td>Open pores — NOT waterproof</td></tr>
      <tr><td><strong>Sweetgum</strong></td><td>None visible</td><td>None (diffuse-porous)</td><td>Very plain — no rays, no pores, uniform texture</td></tr>
      <tr><td><strong>Hickory</strong></td><td>None visible</td><td>Large ring-porous</td><td>Dense freckles/dots visible in dark summerwood bands</td></tr>
      <tr><td><strong>Black Walnut</strong></td><td>None prominent</td><td>Small (semi-ring)</td><td>Dark chocolate heartwood, lighter sapwood — two-tone</td></tr>
      <tr><td><strong>Elm</strong></td><td>None prominent</td><td>Large ring-porous</td><td>Wavy fingerprint/tire-track pattern in growth ring bands</td></tr>
      <tr><td><strong>Southern Pine</strong></td><td>Fine (not large)</td><td>None (conifer — tracheids)</td><td>Distinct sharp growth rings; possible resin canals</td></tr>
      <tr><td><strong>Eastern Redcedar</strong></td><td>Fine</td><td>None (conifer)</td><td>Vivid RED heartwood, white sapwood, aromatic smell</td></tr>
    </tbody>
  </table>
</div>

<div class="contest-warning">
  <strong>Elm vs. Hickory:</strong> Both are ring-porous with no large rays. The difference: Elm has wavy/undulating bands that look like fingerprints or tire tracks. Hickory has straight bands with dense dark freckles (dots) in the summerwood. Look at the pattern shape, not just the pores.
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
    // Q4 — Wood Products
    // =========================================================================
    {
      id: 'q4',
      title: 'Q4 — Wood Products',
      shortTitle: 'Wood Products',
      description: 'Classify trees as Poles/Pilings, Sawlogs/Veneer, or Pulpwood/Fencepost.',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Always identify the HIGHEST value product the tree qualifies for. Start with DBH — 9.9" is NOT 10". Tagged trees meet the 6" minimum. Poles are the most restrictive — check all three requirements carefully.</p>
</div>

<h3>Classification Decision Tree</h3>
<div class="flowchart">
  <h4>Wood Products — Step by Step</h4>
  <div class="fc-question">STEP 1 — Measure DBH. Is it 10" or greater? (Measure carefully — 9.9" is NOT 10")</div>
  <div class="fc-arrow">↓</div>
  <div class="fc-branch">
    <div class="fc-label">NO — DBH under 10" (tagged trees meet 6" minimum)</div>
    <div class="fc-result-no">PULPWOOD / FENCEPOST — stop</div>
  </div>
  <div class="fc-branch">
    <div class="fc-label">YES — DBH is 10" or greater</div>
    <div class="fc-question">STEP 2 — Is it straight for at least 30 feet? Passes string test? No ring knots within 30 feet?</div>
    <div class="fc-branch">
      <div class="fc-label">YES — all three requirements met</div>
      <div class="fc-result-yes">POLES OR PILINGS — stop (highest value)</div>
    </div>
    <div class="fc-branch">
      <div class="fc-label">NO — fails any requirement</div>
      <div class="fc-question">STEP 3 — At least 1 log to a 6" top? Are knots/limbs NOT excessive?</div>
      <div class="fc-branch">
        <div class="fc-label">YES to both</div>
        <div class="fc-result-yes">SAWLOGS / VENEER LOGS — stop</div>
      </div>
      <div class="fc-branch">
        <div class="fc-label">NO — fails either requirement</div>
        <div class="fc-result-no">PULPWOOD / FENCEPOST — stop</div>
      </div>
    </div>
  </div>
</div>

<h3>Classification Requirements Table</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Criterion</th><th>Poles / Pilings</th><th>Sawlogs / Veneer</th><th>Pulpwood</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Min DBH</strong></td><td>10" — measure, do not guess</td><td>10" — measure, do not guess</td><td>Under 10" (min 6" if tagged)</td></tr>
      <tr><td><strong>Top diameter</strong></td><td>6" minimum</td><td>6" minimum</td><td>—</td></tr>
      <tr><td><strong>Height</strong></td><td>Straight for at least 30 ft (2 logs = 32 ft)</td><td>At least 1 log to 6" top</td><td>Less than 1 log</td></tr>
      <tr><td><strong>Straightness</strong></td><td>Must pass string test</td><td>No requirement</td><td>No requirement</td></tr>
      <tr><td><strong>Knots</strong></td><td>Relatively knot-free. NO ring knots within 30 ft</td><td>May have knots — not excessive</td><td>Excessively knotted OK</td></tr>
      <tr><td><strong>Ring knot</strong></td><td>Disqualifies for poles</td><td>Does not disqualify</td><td>—</td></tr>
      <tr><td><strong>String test</strong></td><td>Required</td><td>Not required</td><td>Not required</td></tr>
      <tr><td><strong>Value</strong></td><td>Highest value</td><td>Mid value</td><td>Lowest value</td></tr>
    </tbody>
  </table>
</div>

<div class="contest-warning">
  <strong>Ring knot rule:</strong> 3 or more knots within 1 vertical foot = ring knot = disqualifies for Poles/Pilings but NOT for Sawlogs. A ring knot does not drop a tree to pulpwood by itself — check log count and knot severity.
</div>
      `,
      questions: [
        {
          id: 'q4-1',
          text: 'A tree is 11" DBH, has 2 logs to a 6" top, and is perfectly straight with no ring knots. What is the highest-value product?',
          options: ['Pulpwood', 'Sawlogs/Veneer', 'Poles or Pilings', 'Cannot determine without more information'],
          correct: 2
        },
        {
          id: 'q4-2',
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
          id: 'q4-3',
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
          id: 'q4-4',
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
          id: 'q4-5',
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
          id: 'q4-6',
          text: 'Poles or Pilings require a minimum top diameter of:',
          options: ['4"', '5"', '6"', '8"'],
          correct: 2
        },
        {
          id: 'q4-7',
          text: 'If a tree is marked/tagged at the station, you can assume it meets a minimum DBH of:',
          options: ['10"', '8"', '6"', '4"'],
          correct: 2
        },
        {
          id: 'q4-8',
          text: 'A tree has excessively knotted limbs and cannot be considered a sawlog. It has 12" DBH. What should it be marked?',
          options: ['Sawlogs/Veneer', 'Poles/Pilings', 'Pulpwood', 'Nothing — it should not be marked'],
          correct: 2
        }
      ]
    },

    // =========================================================================
    // Q5 — Timber-Forage-Wildlife
    // =========================================================================
    {
      id: 'q5',
      title: 'Q5 — Timber-Forage-Wildlife',
      shortTitle: 'Timber-Forage-Wildlife',
      description: 'Rank wildlife preference for browse plants (1st, 2nd, 3rd choice).',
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
  
          <h3>Species Identification Reference</h3>
          <p style="color:var(--text-medium);margin-top:-0.5rem;margin-bottom:1rem;font-size:0.9rem;">All plants on the Q5 Timber-Forage-Wildlife list, listed alphabetically. Each card shows plant type, wildlife preference, and key ID features.</p>

          <div class="hardwood-species-card">
            <div class="species-image-label">Ash</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">1st Choice — ASHY</span>
              <span class="id-pill id-pill-key">Opposite + compound leaves; 5–9 leaflets; diamond-bark pattern on trunk</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Ash — opposite compound leaves with paired leaflets on branch</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Beautyberry</div>
            <div class="species-id-pills">
              <span class="id-pill">Shrub</span>
              <span class="id-pill">1st Choice — only 1st Choice shrub</span>
              <span class="id-pill id-pill-key">Vivid purple/magenta berry clusters wrapped tightly around stems; soft fuzzy leaves</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Beautyberry — bright purple berry clusters encircling the stem</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Beech</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Smooth silver-gray bark; toothed alternate leaf; dead leaves retained on branches in winter</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Beech — smooth silver-gray bark and toothed alternate leaves</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Blackberry / Dewberry</div>
            <div class="species-id-pills">
              <span class="id-pill">Vine</span>
              <span class="id-pill">1st Choice</span>
              <span class="id-pill id-pill-key">Thorny arching canes; compound leaves with 3–5 leaflets; black aggregate berries</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Blackberry/Dewberry — thorny canes with compound leaves and black berries</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Blackgum</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">Shiny alternate simple leaves; blocky alligator-hide bark; brilliant red fall color</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Blackgum — shiny leaves and blocky alligator-bark pattern</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Blackjack Oak</div>
            <div class="species-id-pills">
              <span class="id-pill">Oak — Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Duck-foot shaped leaf — wide and 3-lobed at tip, narrow at base; bristle-tipped lobes</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Blackjack Oak — distinctive duck-foot leaf shape</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Carolina Jessamine</div>
            <div class="species-id-pills">
              <span class="id-pill">Vine</span>
              <span class="id-pill">1st Choice</span>
              <span class="id-pill id-pill-key">Twining evergreen vine; opposite simple leaves; bright yellow trumpet-shaped flowers in early spring</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Carolina Jessamine — yellow trumpet flowers on twining vine</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Dogwood</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">Opposite simple leaves with strongly curved parallel veins; wavy margin; showy white spring flowers</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Dogwood — opposite oval leaves with curved parallel veins</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Eastern Redcedar</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree — Evergreen</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Scaly overlapping evergreen leaves; blue-gray waxy berries; aromatic; shreddy reddish-brown bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Eastern Redcedar — scaly evergreen foliage with blue-gray berry clusters</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Elm</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">Lopsided leaf base; doubly serrate margin; rough sandpaper texture; classic vase-shaped form</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Elm — lopsided leaf base and doubly-toothed margin</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Greenbriar</div>
            <div class="species-id-pills">
              <span class="id-pill">Vine</span>
              <span class="id-pill">1st Choice</span>
              <span class="id-pill id-pill-key">Thorny woody vine with tendrils; glossy heart-shaped simple leaves; clusters of blue-black berries</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Greenbriar — thorny vine with glossy heart-shaped leaves and dark berries</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Hawthorn</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">Long sharp thorns on branches and trunk; small serrate alternate leaves; clusters of red or orange berries (haws)</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Hawthorn — long thorns on branches with small leaves and red berry clusters</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Hickory</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Compound alternate; 5–9 leaflets (terminal largest); shaggy or scaly bark depending on species; nut enclosed in husk</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Hickory — compound leaf with terminal leaflet and shaggy bark</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Holly (American Holly)</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree — Evergreen</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Stiff spiny-toothed evergreen leaves; bright red berries in winter; smooth gray bark</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Holly — stiff spiny evergreen leaves with red berries</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Honeylocust</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">1st Choice — ASHY</span>
              <span class="id-pill id-pill-key">Large branched thorns on trunk; once or twice compound leaves; long flat twisted seedpods (up to 18")</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Honeylocust — large multi-branched thorns on trunk and long seedpods</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Hornbeam (American Hornbeam)</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Smooth blue-gray "muscular" fluted trunk; doubly serrate alternate leaf; hop-like fruit clusters</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Hornbeam — smooth fluted muscle-like gray trunk with alternate leaves</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Japanese Honeysuckle</div>
            <div class="species-id-pills">
              <span class="id-pill">Vine</span>
              <span class="id-pill">1st Choice</span>
              <span class="id-pill id-pill-key">Twining semi-evergreen vine; opposite simple oval leaves; white/yellow tubular flowers; very sweet fragrance</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Japanese Honeysuckle — twining vine with white-yellow flowers and opposite leaves</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Maple</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">Opposite leaves; Red Maple = 3-lobed simple with red stems; paired winged seeds (samaras)</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Maple — opposite 3-lobed leaves with red stems and paired samara seeds</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Muscadine Grape</div>
            <div class="species-id-pills">
              <span class="id-pill">Vine</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">High-climbing woody vine with tendrils; round toothed simple alternate leaves; dark round thick-skinned berries</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Muscadine Grape — woody vine with round alternate leaves and dark grape clusters</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Persimmon</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Distinctly blocky alligator-hide bark; simple oval alternate leaves; orange persimmon fruit in fall</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Persimmon — blocky alligator-bark pattern and orange fruit</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Post Oak</div>
            <div class="species-id-pills">
              <span class="id-pill">Oak — Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Cross-shaped (plus-sign) leaf with 4 main rounded lobes; thick leathery texture; alternate</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Post Oak — distinctive cross/plus-sign shaped leaf</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Rattan / Alabama Supplejack</div>
            <div class="species-id-pills">
              <span class="id-pill">Vine</span>
              <span class="id-pill">1st Choice</span>
              <span class="id-pill id-pill-key">Stout woody twining vine; simple alternate oval leaves; tough flexible stems; clusters of dark berries</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Rattan/Supplejack — thick woody twining vine with alternate oval leaves</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Red Mulberry</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">Alternate leaves, heart-shaped base, rough sandpaper texture above; leaves may be lobed or unlobed on same tree; mulberry fruit</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Red Mulberry — rough alternate leaves (lobed and unlobed) with mulberry fruit</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Rusty Blackhaw</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree / Shrub</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">Opposite simple serrate leaves with rust-colored underside; stiff rigid twigs; flat-topped white flower clusters</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Rusty Blackhaw — opposite leaves showing rust-colored underside</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sassafras</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">1st Choice — ASHY</span>
              <span class="id-pill id-pill-key">3 leaf shapes on SAME tree: oval, mitten (1 lobe), 3-lobed; aromatic when scratched; blue berry on red stalk</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Sassafras — branch showing all 3 leaf shapes (oval, mitten, 3-lobed)</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Southern Red Oak</div>
            <div class="species-id-pills">
              <span class="id-pill">Oak — Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Deep U or C-shaped sinuses; bristle-tipped lobes; large leaf; very similar to Shumard Oak — check bark and habitat</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Southern Red Oak — deeply lobed leaf with C-shaped sinuses and bristle tips</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sparkleberry / Huckleberry</div>
            <div class="species-id-pills">
              <span class="id-pill">Shrub</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Small oval alternate leaves; white urn-shaped flowers; shiny black berries; crooked multi-stemmed form</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Sparkleberry/Huckleberry — small shrub with shiny black berries and urn-shaped flowers</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sugarberry / Hackberry</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">3 veins from leaf base; lopsided base; rough texture; distinctive corky wart-like bark; dark purple berries</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Sugarberry/Hackberry — wart-corky bark and 3-veined alternate leaf</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sumac</div>
            <div class="species-id-pills">
              <span class="id-pill">Shrub / Small Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Compound alternate leaves; leaflets serrate; fuzzy red upright berry clusters (drupes); milky sap when cut</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Sumac — compound leaves and distinctive upright red berry cluster</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sweetbay</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree — Semi-Evergreen</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Magnolia relative; small white fragrant flowers; silver-white leaf underside; oblong simple alternate leaves</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Sweetbay — silvery-white leaf underside and small white magnolia-type flowers</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sweetgum</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Star-shaped 5-pointed alternate leaf; spiky gum-ball fruit; corky ridges on young twigs</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Sweetgum — 5-pointed star-shaped leaf and spiky gum-ball fruit</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Sycamore</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Mottled white, gray, and brown peeling bark — most distinctive of any East Texas tree; large palmate 3–5 lobed leaves</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Sycamore — distinctive mottled white and gray peeling bark pattern</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Virginia Creeper</div>
            <div class="species-id-pills">
              <span class="id-pill">Vine</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">5 leaflets radiating from single point (palmate compound); brilliant red fall color; blue-black berries on red stalks</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Virginia Creeper — 5-leaflet palmate compound leaf with red fall color</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Water Oak</div>
            <div class="species-id-pills">
              <span class="id-pill">Oak — Tree</span>
              <span class="id-pill">2nd Choice — "W" Oak</span>
              <span class="id-pill id-pill-key">Variable leaf shapes on same tree: duck-bill (spatula), 3-lobed, and oval — all with single bristle tip</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Water Oak — multiple leaf shapes (spatula, 3-lobed, oval) on same branch</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Wax Myrtle</div>
            <div class="species-id-pills">
              <span class="id-pill">Shrub / Small Tree</span>
              <span class="id-pill">3rd Choice</span>
              <span class="id-pill id-pill-key">Aromatic when crushed; semi-evergreen lance-shaped leaves; waxy blue-gray berry clusters; multi-stemmed</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Wax Myrtle — lance-shaped aromatic leaves and waxy blue-gray berry clusters</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">White Fringetree</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree / Large Shrub</span>
              <span class="id-pill">2nd Choice</span>
              <span class="id-pill id-pill-key">Opposite simple leaves; spectacular white fringe-like flower clusters in spring; small dark blue-black fruit</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: White Fringetree — showy white fringe-like flower clusters in spring</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">White Oak</div>
            <div class="species-id-pills">
              <span class="id-pill">Oak — Tree</span>
              <span class="id-pill">2nd Choice — "W" Oak</span>
              <span class="id-pill id-pill-key">Rounded lobes — NO bristle tips; whitish leaf underside; light gray blocky bark; broad spreading crown</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: White Oak — rounded (not bristle-tipped) lobes and light gray bark</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Willow Oak</div>
            <div class="species-id-pills">
              <span class="id-pill">Oak — Tree</span>
              <span class="id-pill">2nd Choice — "W" Oak</span>
              <span class="id-pill id-pill-key">Narrow willow-like leaf — no lobes, single bristle tip; small acorns; looks nothing like a typical oak leaf</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Willow Oak — narrow willow-like unlobed leaf with single bristle tip</div>
            </div>
          </div>

          <div class="hardwood-species-card">
            <div class="species-image-label">Yaupon</div>
            <div class="species-id-pills">
              <span class="id-pill">Tree / Shrub — Evergreen</span>
              <span class="id-pill">1st Choice — ASHY</span>
              <span class="id-pill id-pill-key">Evergreen; small oval serrate leaves; bright red berries; smooth gray bark; native holly relative</span>
            </div>
            <div class="image-grid">
              <div class="image-placeholder">IMAGE: Yaupon — small evergreen leaves and clusters of bright red berries</div>
            </div>
          </div>
        </div>
        </div>
      `,
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Read the station card carefully — landowner objective and site conditions determine ALL three rankings. The correct ranking is ALWAYS the one that best serves the stated objective. When in doubt, match the preference table exactly.</p>
</div>

<h3>Process Steps</h3>
<ol class="contest-steps">
  <li><strong>Read the landowner objective</strong> — Is the primary goal Timber production, Forage/grazing, or Wildlife habitat? This sets your ranking priority. Timber = open the canopy for pine. Forage = grasses and forbs in understory. Wildlife = mast-producing hardwoods + cover.</li>
  <li><strong>Read the site conditions</strong> — Note tree species present, stand density, and understory conditions. These determine which preference applies.</li>
  <li><strong>Assign 1st, 2nd, and 3rd choice</strong> — Use the preference cards below. Each option ranks one resource first; rank the others in the order that still advances the primary objective.</li>
</ol>

<div class="contest-warning">
  <strong>Common mistake:</strong> Do not rank by what you personally prefer. Rank by what best achieves the LANDOWNER'S stated objective. The landowner objective is always written on the station card.
</div>

<div class="contest-warning">
  <strong>All three must be ranked:</strong> You must assign 1st, 2nd, AND 3rd choice. Leaving a ranking blank is incorrect.
</div>

<h3>Preference Rankings</h3>
<div class="contest-cards">
  <div class="contest-card">
    <div class="contest-card-header choice-1">1st Choice — Timber</div>
    <div class="contest-card-body">
      <div class="contest-card-section">Objective: Maximize pine timber production</div>
      <div class="contest-card-section">Priority actions: Remove competing hardwoods; thin pines to proper spacing; maximize canopy opening for pine growth</div>
      <div class="contest-card-section">Wildlife = 2nd (mast trees retained as secondary benefit)</div>
      <div class="contest-card-section">Forage = 3rd (grasses benefit from light, but not primary goal)</div>
    </div>
  </div>
  <div class="contest-card">
    <div class="contest-card-header choice-2">1st Choice — Forage</div>
    <div class="contest-card-body">
      <div class="contest-card-section">Objective: Maximize grass and forb production for grazing</div>
      <div class="contest-card-section">Priority actions: Open canopy aggressively; remove trees that shade grass; encourage herbaceous understory</div>
      <div class="contest-card-section">Timber = 2nd (some pine retained for future value)</div>
      <div class="contest-card-section">Wildlife = 3rd (some cover retained but canopy stays open)</div>
    </div>
  </div>
  <div class="contest-card">
    <div class="contest-card-header choice-3">1st Choice — Wildlife</div>
    <div class="contest-card-body">
      <div class="contest-card-section">Objective: Maximize wildlife habitat (mast, cover, food)</div>
      <div class="contest-card-section">Priority actions: Retain mast-producing hardwoods (oak, hickory, pecan); maintain edge; provide cover and browse</div>
      <div class="contest-card-section">Forage = 2nd (openings benefit deer, turkey browse)</div>
      <div class="contest-card-section">Timber = 3rd (pine retained where it does not compete with wildlife trees)</div>
    </div>
  </div>
</div>
      `,
      questions: [
        {
          id: 'q5-1',
          text: 'What is Beautyberry\'s wildlife preference ranking?',
          options: ['First Choice', 'Second Choice', 'Third Choice', 'Not rated'],
          correct: 0
        },
        {
          id: 'q5-2',
          text: 'Virginia Creeper and Grape are both classified as:',
          options: ['First Choice vines', 'Second Choice vines', 'Third Choice', 'First Choice shrubs'],
          correct: 1
        },
        {
          id: 'q5-3',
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
          id: 'q5-4',
          text: 'Greenbriar vine is classified as which preference?',
          options: ['First Choice', 'Second Choice', 'Third Choice', 'Not on the list'],
          correct: 0
        },
        {
          id: 'q5-5',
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
          id: 'q5-6',
          text: 'How many trees (not vines or shrubs) are classified as First Choice?',
          options: ['2', '3', '4', '5'],
          correct: 2
        },
        {
          id: 'q5-7',
          text: 'Which of the following is a Second Choice tree (not vine, not oak)?',
          options: ['Sassafras', 'Honeysuckle', 'Beautyberry', 'Dogwood'],
          correct: 3
        },
        {
          id: 'q5-8',
          text: 'Carolina Jessamine is classified as:',
          options: ['First Choice', 'Second Choice', 'Third Choice', 'Not rated'],
          correct: 0
        }
      ]
    },

    // =========================================================================
    // Q6 — Tree Measurements and Volume
    // =========================================================================
    {
      id: 'q6',
      title: 'Q6 — Tree Measurements and Volume',
      shortTitle: 'Tree Volume',
      description: 'Measure DBH, count logs, and use the Doyle Log Rule to calculate board feet.',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Accuracy over speed. Two DBH readings at 90 degrees, then average. Never round up on log count — 3&#8542; logs = 3&#189; logs. Add up all 5 trees before writing your total.</p>
</div>

<h3>Process Steps</h3>
<ol class="contest-steps">
  <li><strong>Measure DBH</strong> — Hold cruising stick exactly 25" from eye at 4.5 feet from ground. On a slope, measure from the uphill side. On oval trees, start from the smallest side. Take two readings 90&deg; apart and average them. DBH is always even (10, 12, 14, 16...).</li>
  <li><strong>Count logs</strong> — Walk 1 chain (66 feet) from the tree. Hold stick vertically, 25" from eye, at stump height (1 foot). Count to the 6" top, a fork, or a ring knot in half-log increments. 3&#8542; logs = call it 3&#189; — never round up.</li>
  <li><strong>Look up board feet</strong> in the Doyle Log Rule table below using the DBH and log count.</li>
  <li><strong>Record board feet</strong> for each tree. After all 5 trees, add them up and write the total on your score sheet.</li>
</ol>

<div class="contest-warning">
  <strong>Critical rules:</strong> DBH is ALWAYS even (10, 12, 14...). Never use an odd number. Never round log count UP — always call it the lower half-log. On a slope, always measure from the uphill side. Cruising stick must be exactly 25" from eye for both measurements.
</div>

<h3>Doyle Log Rule — Board Feet</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>DBH</th><th>1 log</th><th>1&#189;</th><th>2 logs</th><th>2&#189;</th><th>3 logs</th><th>3&#189;</th><th>4 logs</th><th>4&#189;</th><th>5 logs</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>10"</strong></td><td>16</td><td>20</td><td>23</td><td>24</td><td>26</td><td>28</td><td>31</td><td>—</td><td>—</td></tr>
      <tr><td><strong>12"</strong></td><td>31</td><td>39</td><td>47</td><td>52</td><td>57</td><td>60</td><td>62</td><td>—</td><td>—</td></tr>
      <tr><td><strong>14"</strong></td><td>52</td><td>67</td><td>82</td><td>93</td><td>104</td><td>109</td><td>114</td><td>120</td><td>126</td></tr>
      <tr><td><strong>16"</strong></td><td>77</td><td>101</td><td>125</td><td>143</td><td>161</td><td>174</td><td>186</td><td>199</td><td>213</td></tr>
      <tr><td><strong>18"</strong></td><td>108</td><td>144</td><td>179</td><td>206</td><td>234</td><td>254</td><td>273</td><td>293</td><td>314</td></tr>
      <tr><td><strong>20"</strong></td><td>144</td><td>193</td><td>242</td><td>282</td><td>321</td><td>348</td><td>374</td><td>396</td><td>417</td></tr>
      <tr><td><strong>22"</strong></td><td>185</td><td>250</td><td>315</td><td>368</td><td>420</td><td>458</td><td>497</td><td>529</td><td>561</td></tr>
      <tr><td><strong>24"</strong></td><td>231</td><td>314</td><td>397</td><td>466</td><td>536</td><td>583</td><td>630</td><td>678</td><td>725</td></tr>
      <tr><td><strong>26"</strong></td><td>282</td><td>386</td><td>489</td><td>576</td><td>663</td><td>727</td><td>791</td><td>852</td><td>912</td></tr>
      <tr><td><strong>28"</strong></td><td>339</td><td>466</td><td>592</td><td>700</td><td>807</td><td>885</td><td>963</td><td>1040</td><td>1118</td></tr>
      <tr><td><strong>30"</strong></td><td>400</td><td>552</td><td>703</td><td>832</td><td>961</td><td>1055</td><td>1149</td><td>1248</td><td>1346</td></tr>
    </tbody>
  </table>
</div>
      `,
      questions: [
        {
          id: 'q6-1',
          text: 'At what height from the ground is DBH measured?',
          options: ['3.5 feet', '4 feet', '4.5 feet', '5 feet'],
          correct: 2
        },
        {
          id: 'q6-2',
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
          id: 'q6-3',
          text: 'A tree measures 3⅞ logs to a 6" top. You record this as:',
          options: ['4 logs', '3½ logs', '3¾ logs', '4½ logs'],
          correct: 1
        },
        {
          id: 'q6-4',
          text: 'Using the Doyle table, a 16" DBH tree with 2 logs is worth how many board feet?',
          options: ['101', '125', '143', '161'],
          correct: 1
        },
        {
          id: 'q6-5',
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
          id: 'q6-6',
          text: 'How far do you walk from the tree to count logs?',
          options: ['50 feet', '1 chain (66 feet)', '100 feet', '33 feet (½ chain)'],
          correct: 1
        },
        {
          id: 'q6-7',
          text: 'The cruising stick must be held exactly how far from the eye for both DBH and log count?',
          options: ['15 inches', '20 inches', '25 inches', '30 inches'],
          correct: 2
        },
        {
          id: 'q6-8',
          text: 'A 14" DBH tree with 3 logs — how many board feet?',
          options: ['93', '104', '109', '114'],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q7 — Site Index and Productivity
    // =========================================================================
    {
      id: 'q7',
      title: 'Q7 — Site Index and Productivity',
      shortTitle: 'Site Index',
      description: 'Measure tree height and count rings to determine site index.',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Always use the Loblolly Pine site index chart regardless of the pine species tagged. Measure to the very tip — not to a 6" top. Know your measurement method before the station.</p>
</div>

<h3>Process Steps</h3>
<ol class="contest-steps">
  <li><strong>Measure tree height</strong> using either the Blot-Out Method or the Hypsometer (cruising stick) Method. Measure to the very terminal tip of the tree.</li>
  <li><strong>Count the rings</strong> on the cross-section provided at the station. Each ring = 1 year of growth. Count carefully from the center outward.</li>
  <li><strong>Use the Site Index chart</strong> — Find the tree age on the left axis, slide right to the closest height value, and read the Site Index number at the top of that column.</li>
</ol>

<h3>Measurement Method Reference</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Step</th><th>Blot-Out Method</th><th>Hypsometer Method</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Setup</strong></td><td>Hold cruising stick at arm's length, end of stick on cheek just below eye, stick perfectly vertical</td><td>Pace exactly 100 feet from tree on level ground</td></tr>
      <tr><td><strong>Align</strong></td><td>Move toward or away from tree until stick height exactly equals tree height visually</td><td>Hold stick exactly 25" from eye, perfectly vertical</td></tr>
      <tr><td><strong>Measure</strong></td><td>Pace back to the tree — the number of paces = tree height in feet</td><td>Read tree height in inches on stick to nearest 1/4"</td></tr>
      <tr><td><strong>Calculate</strong></td><td>Distance back to tree = tree height</td><td>Inches on stick &times; 4 = height in feet (e.g. 17" &times; 4 = 68 ft)</td></tr>
      <tr><td><strong>Measure to</strong></td><td colspan="2">The very terminal tip of the tree — NOT to a 6" top</td></tr>
    </tbody>
  </table>
</div>

<div class="contest-warning">
  <strong>Key reminders:</strong> Hypsometer formula only works at exactly 100 feet. Use Loblolly Pine chart regardless of species. Measure to the very tip — not to the 6" top. Write down your height before counting rings so you do not lose it.
</div>
      `,
      questions: [
        {
          id: 'q7-1',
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
          id: 'q7-2',
          text: 'When using the hypsometer method, if the stick reads 15 inches at 100 feet from the tree, what is the tree\'s height?',
          options: ['15 feet', '45 feet', '60 feet', '75 feet'],
          correct: 2
        },
        {
          id: 'q7-3',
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
          id: 'q7-4',
          text: 'In the hypsometer method, you must stand exactly how far from the tree?',
          options: ['66 feet (1 chain)', '100 feet', '150 feet', '50 feet'],
          correct: 1
        },
        {
          id: 'q7-5',
          text: 'Site Index always uses which species\' growth chart, regardless of what pine is tagged?',
          options: ['Longleaf Pine', 'Shortleaf Pine', 'Slash Pine', 'Loblolly Pine'],
          correct: 3
        },
        {
          id: 'q7-6',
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
          id: 'q7-7',
          text: 'A stick reading of 18.25 inches at 100 feet equals what tree height?',
          options: ['68 feet', '70 feet', '73 feet', '76 feet'],
          correct: 2
        },
        {
          id: 'q7-8',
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
    // Q8 — Rate of Growth
    // =========================================================================
    {
      id: 'q8',
      title: 'Q8 — Rate of Growth',
      shortTitle: 'Rate of Growth',
      description: 'Determine if a pine is growing too fast, just right, or too slow by counting annual rings within a 1-inch line.',
      studyHTML: `
        <div class="study-section">
          <div class="key-concept">
            <h3>Key Concept: Annual Ring Growth Rate</h3>
            <p>Pine trees grow outward one ring per year. The number of rings within <strong>1 inch of radius</strong> tells us how fast the tree is growing. The target for well-managed East Texas pines is <strong>5–8 rings per inch</strong>. Too few rings means the stand is under-stocked (wasted space); too many rings means the stand is over-crowded (needs thinning).</p>
          </div>

          <h3>The Rule of Thumb</h3>
          <ul>
            <li>Measure the <strong>last 1 inch of radius</strong> (toward the outer edge — the most recent growth)</li>
            <li>Count every <strong>annual ring</strong> within that 1-inch line</li>
            <li>Each ring = 1 year of growth</li>
            <li>A 1-inch line will be marked on the lumber block or increment core at the contest station</li>
          </ul>

          <h3>Growth Rate Categories</h3>
          <div class="ref-table">
            <table>
              <thead>
                <tr>
                  <th>Rings in 1 Inch</th>
                  <th>Growth Rate</th>
                  <th>What It Means</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>0 – 4 rings</strong></td>
                  <td><strong>Too Fast</strong></td>
                  <td>Stand is under-stocked. Trees have too much room — wasted growing space. Lumber tends to warp, shrink, and have more knots and sapwood.</td>
                </tr>
                <tr>
                  <td><strong>5 – 8 rings</strong></td>
                  <td><strong>Just Right</strong></td>
                  <td>Optimum growth rate for East Texas pines. Stand is properly stocked. Good balance of timber production and lumber quality.</td>
                </tr>
                <tr>
                  <td><strong>9+ rings</strong></td>
                  <td><strong>Too Slow</strong></td>
                  <td>Stand is over-crowded. Trees are competing for sunlight, moisture, and nutrients. Needs selective thinning or TSI to release crowns.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Visual Examples</h3>

          <div class="species-image-group">
            <div class="species-image-label">Too Fast — 0 to 4 Rings per Inch</div>
            <div class="image-grid">
              <img src="images/rate-of-growth-too-fast.png"
                   alt="Cross-section showing widely spaced rings (Too Fast growth rate)"
                   style="width:100%;border-radius:8px;display:block;">
            </div>
            <p style="margin-top:0.5rem;color:var(--text-medium);font-size:0.9rem;">Wide spacing between rings — fewer than 5 rings in the 1-inch line. Indicates under-stocked stand with too much growing space per tree.</p>
          </div>

          <div class="species-image-group">
            <div class="species-image-label">Just Right — 5 to 8 Rings per Inch</div>
            <div class="image-grid">
              <img src="images/rate-of-growth-just-right.png"
                   alt="Cross-section showing moderately spaced rings (Just Right growth rate)"
                   style="width:100%;border-radius:8px;display:block;">
            </div>
            <p style="margin-top:0.5rem;color:var(--text-medium);font-size:0.9rem;">Moderate ring spacing — 5 to 8 rings in the 1-inch line. Indicates well-managed, properly stocked stand. Target growth rate for East Texas pines.</p>
          </div>

          <div class="species-image-group">
            <div class="species-image-label">Too Slow — 9 or More Rings per Inch</div>
            <div class="image-grid">
              <img src="images/rate-of-growth-too-slow.png"
                   alt="Cross-section showing tightly packed rings (Too Slow growth rate)"
                   style="width:100%;border-radius:8px;display:block;">
            </div>
            <p style="margin-top:0.5rem;color:var(--text-medium);font-size:0.9rem;">Tightly packed rings — 9 or more rings in the 1-inch line. Indicates over-crowded stand where competition is stunting diameter growth. Stand needs thinning.</p>
          </div>

          <div class="key-concept">
            <h3>Why It Matters</h3>
            <p>Rate of growth is the most direct way to evaluate past management. Foresters use this information to decide whether a stand needs <strong>thinning</strong> (too slow), no action (just right), or evaluation for under-stocking (too fast). The outer-most inch of radius is most important because it reflects <em>recent</em> management conditions.</p>
          </div>
        </div>
      `,
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> The 1-inch line is already marked on the sample. Count only the rings WITHIN that line — not the whole block. Start from one tick mark and count to the other. Write the number down, then look up the category.</p>
</div>

<h3>Two-Step Process</h3>
<ol class="contest-steps">
  <li><strong>Count the rings marked by the 1-inch line</strong> — A 1-inch line will be drawn on the lumber block, increment core, or cross-section. Count every annual ring (light + dark band pair = 1 ring) that falls within that 1-inch span. Count carefully — do not skip rings or count partial rings outside the marks.</li>
  <li><strong>Determine the growth rate category</strong> using the ring count:
    <div style="margin-top:0.75rem;">
      <div style="background:var(--accent-amber,#f59e0b);color:#000;padding:0.4rem 0.75rem;border-radius:6px;margin-bottom:0.5rem;font-weight:600;">0 – 4 rings = TOO FAST &nbsp;(Code: 1)</div>
      <div style="background:var(--accent-green,#16a34a);color:#fff;padding:0.4rem 0.75rem;border-radius:6px;margin-bottom:0.5rem;font-weight:600;">5 – 8 rings = JUST RIGHT &nbsp;(Code: 3)</div>
      <div style="background:var(--accent-blue,#2563eb);color:#fff;padding:0.4rem 0.75rem;border-radius:6px;font-weight:600;">9+ rings = TOO SLOW &nbsp;(Code: 2)</div>
    </div>
  </li>
</ol>

<div class="contest-warning">
  <strong>Answer code reminder (from Question Sheet):</strong> 1 = Too Fast &nbsp;|&nbsp; 2 = Too Slow &nbsp;|&nbsp; 3 = About Right. Write the CODE number on the answer sheet — not the words.
</div>
      `,
      questions: [
        {
          id: 'q8-1',
          text: 'A lumber block has 3 rings within the marked 1-inch line. What is the growth rate?',
          options: ['Too Slow', 'Just Right', 'Too Fast', 'Cannot be determined'],
          correct: 2
        },
        {
          id: 'q8-2',
          text: 'A pine cross-section shows 7 rings within the 1-inch line. What does this indicate?',
          options: ['The stand is over-crowded and needs thinning', 'The stand is properly managed and growing at the right rate', 'The stand is under-stocked with wasted growing space', 'The tree is diseased'],
          correct: 1
        },
        {
          id: 'q8-3',
          text: 'Which ring count per inch indicates a TOO SLOW growth rate?',
          options: ['0–4 rings', '5–8 rings', '9 or more rings', '3–6 rings'],
          correct: 2
        },
        {
          id: 'q8-4',
          text: 'What is the most common reason for a "too slow" growth rate in East Texas pines?',
          options: ['Poor site quality only', 'Over-crowding — the stand needs thinning', 'Under-stocking — too few trees per acre', 'Drought conditions'],
          correct: 1
        },
        {
          id: 'q8-5',
          text: 'At the contest, where on the block should you count the annual rings?',
          options: ['Anywhere on the block surface', 'In the very center of the block (heartwood)', 'Within the marked 1-inch line on the sample', 'On the outer bark edge only'],
          correct: 2
        },
        {
          id: 'q8-6',
          text: 'What does "1 inch of radius" mean when measuring growth rate?',
          options: ['The total diameter of the tree', '1 inch measured from the bark inward toward the center', '1 inch measured across the full cross-section', 'The length of the lumber block'],
          correct: 1
        },
        {
          id: 'q8-7',
          text: 'Fast-growth lumber (0–4 rings per inch) tends to have which characteristic?',
          options: ['Greater density and strength than slow-growth', 'More warping, shrinkage, knots, and sapwood', 'Tighter grain and better lumber quality', 'Higher market value per board foot'],
          correct: 1
        },
        {
          id: 'q8-8',
          text: 'A block shows 11 rings in the 1-inch line. Using the question sheet codes (1=Too Fast, 2=Too Slow, 3=About Right), what code goes on the answer sheet?',
          options: ['1', '2', '3', '4'],
          correct: 1
        }
      ]
    },

    // =========================================================================
    // Q9 — Selective Thinning
    // =========================================================================
    {
      id: 'q9',
      title: 'Q9 — Selective Thinning',
      shortTitle: 'Selective Thinning',
      description: 'Apply D+6 method and Crown Friction method to thinning decisions.',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Know BOTH methods cold — the station card tells you which method to apply. Apply only the stated method; do not mix the two. When using D+6, the math must be exact. When using Crown Friction, the visual check is the only criterion.</p>
</div>

<h3>Method 1 — D+6 (Diameter plus 6)</h3>
<div class="flowchart">
  <h4>D+6 Decision Process</h4>
  <div class="fc-question">STEP 1 — Measure DBH of the subject tree (in inches)</div>
  <div class="fc-arrow">↓</div>
  <div class="fc-question">STEP 2 — Add 6. This is the MINIMUM required spacing (in feet) to the nearest neighboring tree of the same or larger size.</div>
  <div class="fc-arrow">↓</div>
  <div class="fc-question">STEP 3 — Measure the actual distance to the nearest competing tree.</div>
  <div class="fc-arrow">↓</div>
  <div class="fc-branch">
    <div class="fc-label">Actual distance &lt; D+6 → trees are TOO CLOSE</div>
    <div class="fc-result-no">THIN — remove the lower-quality tree</div>
  </div>
  <div class="fc-branch">
    <div class="fc-label">Actual distance &ge; D+6 → adequate spacing</div>
    <div class="fc-result-yes">LEAVE — both trees have adequate space</div>
  </div>
</div>

<h3>Method 2 — Crown Friction</h3>
<div class="flowchart">
  <h4>Crown Friction Decision Process</h4>
  <div class="fc-question">STEP 1 — Look UP into the canopy. Are the crowns of neighboring trees touching or overlapping?</div>
  <div class="fc-arrow">↓</div>
  <div class="fc-branch">
    <div class="fc-label">Crowns TOUCHING or RUBBING — friction present</div>
    <div class="fc-result-no">THIN — remove the lower-quality tree to release crown space</div>
  </div>
  <div class="fc-branch">
    <div class="fc-label">Crowns NOT touching — clear space between crowns</div>
    <div class="fc-result-yes">LEAVE — crowns have adequate room</div>
  </div>
</div>

<h3>Tree Quality — Which Tree to Remove?</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Remove First (Lower Quality)</th><th>Leave (Higher Quality)</th></tr>
    </thead>
    <tbody>
      <tr><td>Crooked, leaning, or forked stem</td><td>Straight, single-stem tree</td></tr>
      <tr><td>Damaged, diseased, or dead top</td><td>Full healthy crown</td></tr>
      <tr><td>Smaller DBH (when quality is equal)</td><td>Larger DBH</td></tr>
      <tr><td>Excessive knots or limbs</td><td>Clean bole with self-pruned lower limbs</td></tr>
      <tr><td>Undesirable species for the objective</td><td>Desirable species for the objective</td></tr>
    </tbody>
  </table>
</div>

<div class="contest-warning">
  <strong>Key rule:</strong> You are thinning to IMPROVE the stand — always remove the lower-quality tree, not just any tree. If spacing is adequate under D+6 or crowns are not touching, do NOT thin — even if a tree looks poor.
</div>
      `,
      questions: [
        {
          id: 'q9-1',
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
          id: 'q9-2',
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
          id: 'q9-3',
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
          id: 'q9-4',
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
          id: 'q9-5',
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
          id: 'q9-6',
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
          id: 'q9-7',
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
          id: 'q9-8',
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
    // Q10 — Cull Tree Removal / TSI
    // =========================================================================
    {
      id: 'q10',
      title: 'Q10 — Cull Tree Removal / TSI',
      shortTitle: 'Cull / TSI',
      description: 'Determine Leave/Remove decisions and correct removal method for cull trees.',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Read the station card for landowner objectives AND market conditions. These two inputs together determine Leave/Remove. Never remove a tree without checking both. Know the "Magic 5" removal methods cold.</p>
</div>

<h3>Process Steps</h3>
<ol class="contest-steps">
  <li><strong>Read landowner objectives</strong> — What is the stated goal? Timber improvement, wildlife, forage, aesthetics? This determines which trees are "cull" trees that should be removed.</li>
  <li><strong>Check market conditions on the station card</strong> — Is there a stated market for the species? If the landowner can sell the tree, it changes the removal method (Cut vs. Deaden).</li>
  <li><strong>Decide: Leave or Remove?</strong> — A tree is removed when it is a cull that actively hurts the objective. A tree is left when it has value or does not conflict with the objective.</li>
</ol>

<div class="contest-banner">
  <p><strong>The Magic 5 — Removal Methods:</strong> (1) Cut and remove, (2) Cut and leave, (3) Injection deadening, (4) Basal bark treatment, (5) Hack and squirt. When a market exists = Cut. When no market = Deaden. Fire may be added to deadening when landowner objective includes it.</p>
</div>

<h3>Leave vs. Remove Decision</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Condition</th><th>Decision</th><th>Reason</th></tr>
    </thead>
    <tbody>
      <tr><td>Tree is desirable species, good form</td><td>LEAVE</td><td>Contributes to objective</td></tr>
      <tr><td>Tree is cull — undesirable species competing with crop trees</td><td>REMOVE</td><td>Suppressing desirable trees</td></tr>
      <tr><td>Tree is dead or dying</td><td>REMOVE (if hazard) or LEAVE (if wildlife snag)</td><td>Depends on objective</td></tr>
      <tr><td>Tree is mast-producing hardwood, wildlife objective</td><td>LEAVE</td><td>High wildlife value</td></tr>
      <tr><td>Tree is overtopping crop pines</td><td>REMOVE</td><td>Competing for light</td></tr>
    </tbody>
  </table>
</div>

<div class="contest-warning">
  <strong>3-inch rule:</strong> Trees under 3" DBH can be treated with basal bark (no hack needed). Trees 3" DBH and larger require hack-and-squirt or injection. Always check DBH before selecting method.
</div>

<h3>How to Remove — Method Selection</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Method</th><th>When to Use</th><th>Notes</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Cut and Remove</strong></td><td>Marketable species; landowner wants wood</td><td>Highest revenue; use when market exists</td></tr>
      <tr><td><strong>Cut and Leave</strong></td><td>No market; tree must come down; site allows</td><td>Slash left on site</td></tr>
      <tr><td><strong>Injection Deadening</strong></td><td>No market; tree too large to cut economically</td><td>Chemical injected into cuts around trunk</td></tr>
      <tr><td><strong>Basal Bark Treatment</strong></td><td>Trees under 3" DBH</td><td>Herbicide applied to bark at base — no cutting needed</td></tr>
      <tr><td><strong>Hack and Squirt</strong></td><td>Trees 3"+ DBH; no market; standing dead acceptable</td><td>Cuts made around trunk, herbicide applied to each cut</td></tr>
      <tr><td><strong>Deaden + Fire</strong></td><td>Any deadening method + prescribed burn objective</td><td>Fire added to dispose of slash or improve understory</td></tr>
    </tbody>
  </table>
</div>

<h3>Cut Criteria — Is It a Cull?</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Characteristic</th><th>Cull? (Remove)</th></tr>
    </thead>
    <tbody>
      <tr><td>Suppressing crop trees by overtopping</td><td>YES — remove</td></tr>
      <tr><td>Species with no timber, forage, or wildlife value for objective</td><td>YES — remove</td></tr>
      <tr><td>Diseased, severely damaged, or structurally hazardous</td><td>YES — remove (unless wildlife snag goal)</td></tr>
      <tr><td>Good form, desirable species, not competing</td><td>NO — leave</td></tr>
      <tr><td>Mast producer (oak, hickory) when wildlife is the objective</td><td>NO — leave</td></tr>
    </tbody>
  </table>
</div>
      `,
      questions: [
        {
          id: 'q10-1',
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
          id: 'q10-2',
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
          id: 'q10-3',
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
          id: 'q10-4',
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
          id: 'q10-5',
          text: 'For a crossties or pallet wood mill, what is the minimum DBH to "Cut" a tree?',
          options: ['6"', '10"', '12"', '14"'],
          correct: 3
        },
        {
          id: 'q10-6',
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
          id: 'q10-7',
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
          id: 'q10-8',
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
    // Q11 — Pine Regeneration
    // =========================================================================
    {
      id: 'q11',
      title: 'Q11 — Pine Regeneration',
      shortTitle: 'Pine Regeneration',
      description: 'Select site preparation methods and pine establishment strategy.',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Natural Reseeding is only correct for mixed pine/hardwood or mature pine stands WHEN landowner concerns are stated. Every other situation = Plant Seedlings.</p>
</div>

<h3>Process Steps</h3>
<ol class="contest-steps">
  <li><strong>Identify the land type</strong> — Open pasture/grassland, cutover stand, hardwood stand, or existing pine/mixed stand? This determines your site prep options.</li>
  <li><strong>Identify landowner concerns</strong> — Are any concerns stated? Concerns only matter for mixed pine/hardwood or mature pine stands. For all other land types, establishment is always Plant Seedlings.</li>
  <li><strong>Select site prep method(s)</strong> — Use the reference table. Cutover stands with heavy weeds/grass require BOTH hardwood control AND herbaceous weed control.</li>
  <li><strong>Select establishment method</strong> — Natural Reseeding ONLY for mixed pine/hardwood or mature pine stands WITH concerns stated. All other situations = Plant Seedlings.</li>
</ol>

<h3>Site Prep and Establishment Reference</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Land Type</th><th>Condition</th><th>Site Prep</th><th>Establishment</th></tr>
    </thead>
    <tbody>
      <tr><td>Open field / pasture</td><td>Any</td><td>Control Herbaceous Weeds</td><td>Plant Seedlings</td></tr>
      <tr><td>Cutover stand</td><td>Heavy grass/weed/vine cover</td><td>Control Hardwood Brush + Control Herbaceous Weeds</td><td>Plant Seedlings</td></tr>
      <tr><td>Cutover stand</td><td>Without heavy weeds/grass</td><td>Control Hardwood Brush and/or Trees</td><td>Plant Seedlings</td></tr>
      <tr><td>Hardwood stand</td><td>Any</td><td>Control Hardwood Brush and/or Trees</td><td>Plant Seedlings</td></tr>
      <tr><td>Mixed pine/hardwood OR mature pine</td><td>WITH landowner concerns stated</td><td>Selectively Harvest Pines for Reseeding + Control Hardwood Brush</td><td>Natural Reseeding</td></tr>
      <tr><td>Mixed pine/hardwood OR mature pine</td><td>WITHOUT landowner concerns</td><td>Harvest all trees + Control Hardwood Brush</td><td>Plant Seedlings</td></tr>
    </tbody>
  </table>
</div>

<div class="contest-warning">
  <strong>Natural Reseeding rule:</strong> Only on mixed pine/hardwood or mature pine stands, and ONLY when landowner concerns are explicitly stated. Any other combination = Plant Seedlings.
</div>
      `,
      questions: [
        {
          id: 'q11-1',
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
          id: 'q11-2',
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
          id: 'q11-3',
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
          id: 'q11-4',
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
          id: 'q11-5',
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
          id: 'q11-6',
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
          id: 'q11-7',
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
          id: 'q11-8',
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
    // Q12 — Site Management Concerns
    // =========================================================================
    {
      id: 'q12',
      title: 'Q12 — Site Management Concerns',
      shortTitle: 'Site Management',
      description: 'Identify site management concerns: erosion, seedling mortality, equipment limitations.',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Read the description carefully before marking anything. "None" is a valid and common answer. Never invent concerns — excessive wetness must be stated, and slope stakes must be mentioned.</p>
</div>

<h3>Evaluation Checklist</h3>
<ol class="contest-steps">
  <li><strong>Read the site description carefully</strong> — Excessive wetness must be explicitly stated or evidenced. Slope stakes must be mentioned. If not stated, those factors are NOT concerns.</li>
  <li><strong>Measure the hole depth</strong> — If less than 20 inches deep, excessive sand is NOT a concern. Sand must exceed 20 inches to be a factor.</li>
  <li><strong>Feel the soil</strong> — Does it ribbon out more than 1 inch? Is there a solid clay layer within the first 10 inches? If no to either, solid clay is NOT a concern.</li>
  <li><strong>Check for a solid rock layer</strong> in the first 10 inches. Must be a solid continuous layer — not just gravelly or rocky soil. No solid rock in the first 10 inches = rock is NOT a concern.</li>
  <li><strong>If no concerns found</strong> — Mark "No" for each management concern. None is a valid answer. Do not invent concerns.</li>
</ol>

<div class="contest-warning">
  <strong>Linkage rule:</strong> Seedling Mortality and Equipment Limitations are ALWAYS marked together — if you mark one, you must mark the other. EXCEPTION: Slope (&gt;15%) triggers Erosion Hazard + Equipment Limitations only, NOT Seedling Mortality.
</div>

<h3>Site Factor Matrix</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Management Concern</th><th>Excessive Sand &gt;20"</th><th>Solid Clay top 10"</th><th>Rock layer top 10"</th><th>Excessive Wetness</th><th>Slope &gt;15%</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Erosion Hazard</strong></td><td>—</td><td>—</td><td>—</td><td>—</td><td>&#10003; YES</td></tr>
      <tr><td><strong>Seedling Mortality</strong></td><td>&#10003; YES</td><td>&#10003; YES</td><td>&#10003; YES</td><td>&#10003; YES</td><td>—</td></tr>
      <tr><td><strong>Equipment Limitations</strong></td><td>&#10003; YES</td><td>&#10003; YES</td><td>&#10003; YES</td><td>&#10003; YES</td><td>&#10003; YES</td></tr>
    </tbody>
  </table>
</div>

<div class="contest-warning">
  <strong>Wetness indicators:</strong> Frequent flooding (must be stated), high water table, or grey clay within the top 30 inches of the soil profile. If none of these are mentioned — wetness is not a concern.
</div>
      `,
      questions: [
        {
          id: 'q12-1',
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
          id: 'q12-2',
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
          id: 'q12-3',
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
          id: 'q12-4',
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
          id: 'q12-5',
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
          id: 'q12-6',
          text: 'Excessive wetness can be indicated by grey clay within the top:',
          options: ['10 inches', '20 inches', '30 inches', '40 inches'],
          correct: 2
        },
        {
          id: 'q12-7',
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
          id: 'q12-8',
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
    // Q13 — Compass and Pacing
    // =========================================================================
    {
      id: 'q13',
      title: 'Q13 — Compass and Pacing',
      shortTitle: 'Compass & Pacing',
      description: 'Read compass bearings and calculate distances by pacing.',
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
      contestHTML: `
<div class="contest-banner">
  <p><strong>Contest Strategy:</strong> Know your feet-per-step BEFORE the contest starts — calculate it and write it on your hand or score sheet. Always let the compass fully settle. Always read from the same-color stake.</p>
</div>

<h3>Process Steps</h3>
<ol class="contest-steps">
  <li><strong>Before the contest</strong> — Pace a pre-measured baseline and count your steps. Two baseline options:
    <ul style="margin-top:0.5rem;">
      <li><strong>66-foot baseline (1 chain):</strong> Divide 66 by your step count. Example: 25 steps in 66 ft = 66 &divide; 25 = 2.64 ft/step.</li>
      <li><strong>100-foot baseline:</strong> Divide 100 by your step count. Example: 38 steps in 100 ft = 100 &divide; 38 = 2.63 ft/step.</li>
    </ul>
    Write your feet-per-step value down before the contest starts. Use whichever baseline length is available or easier to measure at your practice location.
  </li>
  <li><strong>At each compass station</strong> — Walk to the stake of the correct color. Allow the compass to fully settle before reading. Do not rush. Read the bearing and record it.</li>
  <li><strong>Pace the distance</strong> — Walk to the next stake, counting steps. On uneven terrain, pace in BOTH directions and average the step counts (not the distances), then convert to feet.</li>
  <li><strong>Calculate distance</strong> — Steps taken &times; feet-per-step = distance in feet. Example: 40 steps &times; 2.64 ft/step = 105.6 ft. Record as 106 ft (round to nearest foot).</li>
  <li><strong>Record your answer</strong> — Write the bearing and/or distance exactly as requested on the score sheet.</li>
</ol>

<h3>Key Formulas</h3>
<div class="ref-table">
  <table>
    <thead>
      <tr><th>Calculation</th><th>Formula</th><th>Example</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Feet per step</strong></td><td>66 &divide; steps in 66 ft<br>(or 100 &divide; steps in 100 ft)</td><td>66 &divide; 25 steps = 2.64 ft/step</td></tr>
      <tr><td><strong>Distance from steps</strong></td><td>Steps taken &times; feet-per-step</td><td>40 steps &times; 2.64 = 105.6 ft</td></tr>
      <tr><td><strong>Uneven terrain</strong></td><td>Average step counts (not distances), then convert</td><td>(24 + 26) &divide; 2 = 25 steps avg &times; 2.64 = 66 ft</td></tr>
    </tbody>
  </table>
</div>

<div class="contest-warning">
  <strong>Key rules:</strong> Always let compass fully settle before reading. Read from the same-color stake as your starting stake (red-to-red, blue-to-blue). On uneven terrain, average step counts first, THEN multiply by feet-per-step — do not average distances.
</div>
      `,
      questions: [
        {
          id: 'q13-1',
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
          id: 'q13-2',
          text: 'You take 30 steps to walk 66 feet. What is your feet per step?',
          options: ['1.98 feet', '2.00 feet', '2.20 feet', '2.50 feet'],
          correct: 2
        },
        {
          id: 'q13-3',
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
          id: 'q13-4',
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
          id: 'q13-5',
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
          id: 'q13-6',
          text: 'You walk 45 steps and your feet-per-step is 2.64. What is the distance?',
          options: ['105.6 feet', '118.8 feet', '92.4 feet', '88.0 feet'],
          correct: 0
        },
        {
          id: 'q13-7',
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
          id: 'q13-8',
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
