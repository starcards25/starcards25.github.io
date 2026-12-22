// 2026 Topps Chrome Update Series Baseball: social slide content.
// Odds are Topps' published odds, rounded into "1 per X cases/boxes" form.
// Box keys: hobby, jumbo, fdi (First Day Issue), mega, value, delight. null = not in that box.

const set = {
  name: '2026 Topps Chrome Update Series',
  sport: 'Baseball',
  release: 'Released Dec 9, 2026',
};

const boxNames = {
  hobby: 'Hobby',
  jumbo: 'Jumbo',
  fdi: 'First Day Issue',
  delight: 'Delight',
  mega: 'Mega',
  value: 'Value',
};
const boxOrder = ['hobby', 'jumbo', 'fdi', 'delight', 'mega', 'value'];

const boxes = {
  hobby:   { packs: '20 packs × 4 cards', autos: '1 auto', numbered: '~1.6 numbered', inserts: '~10 inserts' },
  jumbo:   { packs: '12 packs × 11 cards', autos: '2 autos', numbered: '~3.9 numbered', inserts: '~14 inserts' },
  fdi:     { packs: '12 packs × 11 cards', autos: '3 autos, 1 is Molten Mercury /20', numbered: '~6.4 numbered', inserts: '~14 inserts' },
  delight: { packs: '1 pack × 12 cards', autos: '2 autos', numbered: '~3.1 numbered', inserts: '~2 inserts' },
  mega:    { packs: '6 packs × 7 cards', autos: 'Auto ~1 in 9 boxes', numbered: 'Numbered ~1 in 2 boxes', inserts: '~5 inserts' },
  value:   { packs: '7 packs × 4 cards', autos: 'Auto ~1 in 13 boxes', numbered: 'Numbered ~1 in 3 boxes', inserts: '~5 inserts' },
};

// Base card parallels found in every format. Hobby odds shown.
const rainbow = [
  { name: 'Refractor', run: '—', odds: '~7 per box', color: 'linear-gradient(135deg,#e0e6ef,#9aa7bb,#f4f7fb)' },
  { name: 'Yellow', run: '/275', odds: '1 in 6.5 boxes', color: '#fdd835' },
  { name: 'Pink', run: '/250', odds: '1 in 5 boxes', color: '#f48fb1' },
  { name: 'Aqua', run: '/199', odds: '1 in 6.5 boxes', color: '#26c6da', lava: true },
  { name: 'Blue', run: '/150', odds: '1 in 9 boxes', color: '#1e88e5', lava: true },
  { name: 'Green', run: '/99', odds: '~1 per case', color: '#43a047', lava: true },
  { name: 'Purple', run: '/75', odds: '1 in 17 boxes', color: '#8e24aa', lava: true },
  { name: '75th Anniversary', run: '/75', odds: '1 in 17 boxes', color: 'linear-gradient(135deg,#c9a227,#fff3c4,#c0c7d2)', isNew: true },
  { name: 'Gold', run: '/50', odds: '~1 per 2 cases', color: '#d4af37', lava: true },
  { name: 'White', run: '/30', odds: '~1 per 4 cases', color: '#f5f5f5' },
  { name: 'Orange', run: '/25', odds: '~1 per 4 cases', color: '#fb8c00', lava: true },
  { name: 'Black', run: '/10', odds: '~1 per 11 cases', color: '#0b0b0f', lava: true },
  { name: 'Frozen', run: '/5', odds: '~1 per 13 cases', color: 'linear-gradient(135deg,#e1f5fe,#81d4fa,#ffffff)' },
  { name: 'Red', run: '/5', odds: '~1 per 22 cases', color: '#e53935', lava: true },
  { name: 'SuperFractor', run: '1/1', odds: '~1 per 109 cases', color: 'conic-gradient(from 0deg,#b8860b,#fff1a8,#d4af37,#fff8d6,#b8860b)' },
];

const exclusives = [
  { box: 'hobby', items: ['Prism Refractor', 'Negative Refractor'] },
  { box: 'jumbo', label: 'Jumbo + First Day Issue', items: ['Wave Refractors', 'Aqua /199 down to Red /5'] },
  { box: 'fdi', label: 'First Day Issue only', items: ['Molten Mercury /13 (2 per box)', 'Molten Mercury Auto /20 (1 per box)'] },
  { box: 'delight', items: ['Geometric Refractors', 'Green /99 down to Red /5'] },
  { box: 'mega', items: ['X-Fractors', 'Blue /150 down to Black /10'] },
  { box: 'value', items: ['Raywave Refractors', 'Red White & Blue', 'Baseball Seams'] },
];

// Each case hit gets a photo slot: photos/<slug>.(jpg|png|webp)
const caseHits = [
  {
    slug: 'topps-chrome-expose', name: 'Topps Chrome Expose', tier: 'The rarest case hit', cards: 30,
    credit: 'Card image: @swishbreaks on Instagram',
    photos: [{ file: 'topps-chrome-expose', cap: 'Ketel Marte · numbered 01/10' }],
    blurb: 'Every copy is serial numbered to /10 or less.',
    chase: 'Judge · Soto · Wood · Griffin · McGonigle',
    parallels: ['Refractor /10', 'Red /5', 'SuperFractor 1/1'],
    odds: { hobby: '1 per 62 cases', jumbo: '1 per 59 cases', fdi: '1 in 424 boxes', delight: '1 in 826 boxes', mega: null, value: null },
  },
  {
    slug: 'helix', name: 'Helix', tier: 'Case hit', cards: 10,
    credit: 'Card image: @swishbreaks on Instagram',
    photos: [{ file: 'helix', cap: 'Ronald Acuña Jr.' }],
    blurb: 'Sideways design wrapped in rainbow chrome ribbons. No plain version.',
    chase: 'Murakami · Bazzana · Ichiro · Griffey Jr.',
    parallels: ['Refractor', 'SuperFractor 1/1'],
    odds: { hobby: '1 per 44 cases', jumbo: '1 per 26 cases', fdi: '1 in 126 boxes', delight: '1 in 151 boxes', mega: '1 per 124 cases', value: '1 per 121 cases' },
  },
  {
    slug: 'alter-ego-super-heroes', name: 'Alter Ego Super Heroes', tier: 'Case hit', cards: 10,
    credit: 'Card images: @Topps on X',
    photos: [{ file: 'alter-ego-harper', cap: 'Bryce Harper "Bam Bam"', badge: 'OUR CHASE' }, { file: 'alter-ego-anthony', cap: 'Roman Anthony "Roman Empire"' }],
    blurb: 'Comic-book art: each player drawn as his own superhero.',
    chase: 'Trout · Griffey Jr. · Ortiz · Rivera · Harper',
    parallels: ['Refractor', 'SuperFractor 1/1'],
    odds: { hobby: '1 per 37 cases', jumbo: '1 per 21 cases', fdi: '1 in 126 boxes', delight: '1 in 246 boxes', mega: '1 per 124 cases', value: '1 per 97 cases' },
  },
  {
    slug: 'major-league-minis', name: 'Major League Minis', tier: 'Case hit', cards: 10,
    credit: 'Card image: @swishbreaks on Instagram',
    photos: [{ file: 'major-league-minis', cap: 'Aaron Judge' }],
    blurb: 'Bobblehead style: big heads, tiny bodies.',
    parallels: ['Refractor', 'Black /10', 'Red /5', 'SuperFractor 1/1'],
    odds: { hobby: '1 per 15 cases', jumbo: '1 per 9 cases', fdi: '1 in 42 boxes', delight: '1 in 56 boxes', mega: '1 per 35 cases', value: '1 per 40 cases' },
  },
  {
    slug: 'mickey-and-friends-away-jersey', name: 'Mickey & Friends', tier: 'Case hit · Away Jersey', cards: 30,
    credit: 'Photo: eBay seller listing, shared by @Topps on X',
    photos: [{ file: 'mickey-and-friends-away-jersey', cap: 'Mickey Mouse Brewers SuperFractor 1/1' }],
    blurb: 'Mickey, Goofy and Donald suited up in MLB away uniforms.',
    parallels: ['Black /10', 'Red /5', 'SuperFractor 1/1'],
    odds: { hobby: '1 per 12 cases', jumbo: '1 per 7 cases', fdi: '1 in 42 boxes', delight: '1 in 82 boxes', mega: '1 per 41 cases', value: '1 per 32 cases' },
  },
  {
    slug: 'cupfractor', name: 'Cupfractor Variation', tier: 'Case hit', cards: 12,
    credit: 'Card image: @swishbreaks on Instagram',
    photos: [{ file: 'cupfractor', cap: 'Drake Baldwin' }],
    blurb: 'Base card variation for last year\u2019s All-Star Rookie Cup team, with Rookie Cup logos behind the player.',
    parallels: ['Gold /50', 'Orange /25', 'Black /10', 'Red /5', 'Rose Gold 1/1'],
    odds: { hobby: '1 per 9 cases', jumbo: '1 per 22 cases', fdi: '1 in 131 boxes', delight: '1 in 97 boxes', mega: '1 per 41 cases', value: '1 per 76 cases' },
  },
];

// Grouped slides: three case hits each.
const groups = [
  {
    title: 'Hobby-side case hits',
    credit: 'Card images: @swishbreaks on Instagram',
    kicker: 'Hobby · Jumbo · Delight · First Day Issue only',
    items: [
      { slug: 'locked-in', cap: 'Paul Skenes', name: 'Locked In', note: 'No parallels', odds: { hobby: '1 per 3 cases', jumbo: '1 per 4 cases', fdi: '1 in 21 boxes', delight: '1 in 24 boxes' } },
      { slug: 'radiating-rookies', cap: 'Payton Tolle RC', name: 'Radiating Rookies', note: 'Rookies only · SuperFractor 1/1', odds: { hobby: '1 per 2 cases', jumbo: '1 per 2 cases', fdi: '1 in 16 boxes', delight: '1 in 12 boxes' } },
      { slug: 'shadow-etch', cap: 'Kyle Tucker', name: 'Shadow Etch', note: 'Gold /50 down to SuperFractor 1/1', odds: { hobby: '1 per 2 cases', jumbo: '1 per 2 cases', fdi: '1 in 16 boxes', delight: '1 in 12 boxes' } },
    ],
  },
  {
    title: 'Retail-only case hits',
    credit: 'Card images: @swishbreaks on Instagram',
    kicker: 'Mega · Value boxes only',
    items: [
      { slug: 'celebracion', cap: 'Athletics, 1/1 shown', name: 'Celebracion', note: 'Green /99 down to SuperFractor 1/1', odds: { mega: '1 per 3 cases', value: '1 per 3 cases' } },
      { slug: 'paradox', cap: 'James Wood', name: 'Paradox', note: 'SuperFractor 1/1', odds: { mega: '1 per 4 cases', value: '1 per 4 cases' } },
      { slug: 'glass-canvas', cap: 'Juan Soto', name: 'Glass Canvas', note: 'SuperFractor 1/1', odds: { mega: '1 per 17 cases', value: '1 per 16 cases' } },
    ],
  },
];

// Real pulls from STAR Cards retail rips. Photos come from the website's images/pulls folder.
const pulls = {
  inserts: {
    title: 'Inserts we pulled from retail',
    kicker: 'From our Mega & Value rips',
    items: [
      { img: 'konnor-griffin-wrecking-crew', player: 'Konnor Griffin RC', card: 'Wrecking Crew', odds: '~1 per Mega or Value box' },
      { img: 'aaron-judge-autumn', player: 'Aaron Judge', card: 'Autumn Ascensions', odds: '~1 per Mega or Value box' },
      { img: 'sal-stewart-diamond', player: 'Sal Stewart RC', card: 'Diamond Impact', odds: '~1 per Mega or Value box' },
      { img: 'howard-schwarber-past-present', player: 'Ryan Howard / Kyle Schwarber', card: 'Past to Present', odds: '1 in 2 Mega or Value boxes' },
    ],
    note: 'Wrecking Crew, Autumn Ascensions and Diamond Impact also come in Green /99, Purple /75 and Gold /50.',
  },
  hits: {
    title: 'Parallels & autos we pulled',
    kicker: 'From our Mega & Value rips',
    items: [
      { img: 'ryan-ward-gold-rc', player: 'Ryan Ward RC', card: 'Gold X-Fractor /50', note: 'Mega exclusive', odds: { mega: '1 in 37 boxes' } },
      { img: 'cole-wilcox-aqua-auto', player: 'Cole Wilcox RC', card: 'Aqua Refractor Auto /199', note: 'Rookie autograph', odds: { mega: 'Any auto ~1 in 9 boxes', value: 'Any auto ~1 in 13 boxes' } },
      { img: 'ryan-weiss-blue-auto', player: 'Ryan Weiss RC', card: 'Blue Refractor Auto /150', note: 'Rookie autograph', odds: { mega: 'Any auto ~1 in 9 boxes', value: 'Any auto ~1 in 13 boxes' } },
    ],
  },
};

// Retail-only insert, shown with Topps preview images.
const retailInsert = {
  name: 'Chromatic Cornerstones', cards: 25,
  kicker: 'Retail-only insert · 25 cards',
  blurb: 'Rookies and stars framed in rainbow chrome. Only in Mega and Value boxes.',
  credit: 'Card images: @Topps on X',
  photos: [{ file: 'cc-misiorowski', cap: 'Jacob Misiorowski RC' }, { file: 'cc-mcgonigle', cap: 'Kevin McGonigle RC', sub: 'AL Rookie of the Year' }, { file: 'cc-wetherholt', cap: 'JJ Wetherholt RC' }],
  parallels: ['Green /99', 'Purple /75', 'Gold /50', 'Orange /25', 'Black /10', 'Red /5', 'SuperFractor 1/1'],
  odds: { mega: '1 in 10 boxes', value: '1 in 20 boxes' },
};

// Base short prints (SSP variations). Same odds for both sets.
const shortPrints = {
  title: 'Short prints',
  kicker: 'Hidden in the base set · 10 cards each',
  credit: 'Card images: @swishbreaks on Instagram',
  blurb: 'Look like base, but with a different photo. Check the code on the back: ASG ends in 338, Rookie ends in 340.',
  photos: [
    { file: 'ssp-asg-harper', cap: 'All-Star Game SSP · Bryce Harper' },
    { file: 'ssp-rookie-mcgonigle', cap: 'Rookie SSP · Kevin McGonigle', sub: 'AL Rookie of the Year' },
  ],
  chips: ['All-Star Game SSP: Harper · Soto · Trout · Murakami', 'Rookie SSP: Murakami · Bazzana · McGonigle'],
  note: 'Odds below are for any one card in each 10-card set.',
  odds: { hobby: '1 per 22 cases', jumbo: '1 per 53 cases', fdi: '1 in 315 boxes', delight: '1 in 233 boxes', mega: '1 per 98 cases', value: '1 per 182 cases' },
};

// The biggest autograph hits.
const bigHits = {
  title: 'The biggest hits',
  kicker: 'Autographs worth the rip',
  credit: 'Card images: @Topps on X',
  items: [
    { file: 'debut-patch-murakami', name: 'MLB Debut Patch Autographs', note: 'Every card is a 1/1 · 197 rookies · pulled as a redemption · Murakami shown', badge: 'OUR CHASE',
      odds: { hobby: '1 per 114 cases', jumbo: '1 per 86 cases', fdi: '1 in 684 boxes', delight: '1 per 149 cases', mega: '1 per 5,000 cases', value: '1 per 3,571 cases' } },
    { file: 'dual-auto-alonso-ripken', name: 'Dual Autographs', note: '28 cards · numbered /25, plus Black /10, Red /5, SuperFractor 1/1 · Alonso & Ripken shown',
      odds: { hobby: '1 per 22 cases', jumbo: '1 per 17 cases', fdi: '1 in 133 boxes', delight: '1 per 29 cases', mega: '1 per 980 cases', value: '1 per 735 cases' } },
  ],
};

module.exports = { shortPrints, retailInsert, bigHits, pulls, set, boxNames, boxOrder, boxes, rainbow, exclusives, caseHits, groups };
