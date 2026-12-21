// All site copy and content in one place. Claims follow the portfolio handoff
// (Portfolio/MD files/Portfolio.md): status labels, figures and wording rules.

export const person = {
  name: 'Alejandro Cortés',
  role: 'Data & AI engineer',
  email: 'alex.cortes.i10@gmail.com',
  github: 'https://github.com/alexcortes18',
  linkedin: 'https://www.linkedin.com/in/alejandro-izaguirre-225b42157',
}

export const nav = [
  { to: '/', label: 'Journey', end: true },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/photography', label: 'Photography' },
]

export const titles = {
  '/': ['Alejandro Cortés · Data & AI engineer', 'From industrial automation in Honduras to a master’s in Taiwan, and now data and AI for healthcare.'],
  '/work': ['Work · Alejandro Cortés', 'Power BI reporting, report automation, a CPT code model in production, and AI assistant prototypes for clinical teams.'],
  '/about': ['About · Alejandro Cortés', 'Engineer from San Pedro Sula, Honduras. Four years in Taiwan, a camera and a 125 cc scooter.'],
  '/photography': ['Photography · Alejandro Cortés', 'Photographs from four years in Taiwan, and a few from Honduras and Spain.'],
}

// ---------------- Covers ----------------
// Faded photo behind the top of every page. Day covers sit under the cream veil, night covers under the dark one.
// pos = object-position; tone 'sepia' warms a night photo for the day theme.
export const covers = {
  day: [
    { src: '/frames/fav/ny-manhattan-bridge.webp', title: 'Manhattan Bridge, New York', pos: '50% 35%' },
    { src: '/frames/dongmen.webp', title: 'Dongmen Market, Taipei', pos: '50% 40%', tone: 'sepia' },
    { src: '/frames/fav/alishan-train.webp', title: 'Alishan Forest Railway, Taiwan', pos: '30% 50%' },
    { src: '/frames/fav/ny-brooklyn-bridge.webp', title: 'Brooklyn Bridge, New York', pos: '50% 55%' },
    { src: '/frames/picks/liberty-under-clouds.webp', title: 'Liberty under clouds, New York', pos: '50% 50%' },
    { src: '/frames/picks/rainbow-in-the-falls.webp', title: 'Pulhapanzak, Honduras', pos: '40% 50%' },
    { src: '/frames/picks/taipei-101-in-the-clouds.webp', title: 'Taipei 101 from Elephant Mountain', pos: '50% 45%' },
    { src: '/frames/picks/forest-railway-in-mist.webp', title: 'Alishan in the mist, Taiwan', pos: '50% 50%' },
    { src: '/frames/picks/osaka-castle-in-autumn.webp', title: 'Osaka Castle, Japan', pos: '50% 50%' },
    { src: '/frames/picks/metropolis-on-gran-via.webp', title: 'Gran Vía, Madrid', pos: '50% 40%' },
    { src: '/frames/fav/ny-reservoir.webp', title: 'The Reservoir, Central Park', pos: '50% 50%' },
    { src: '/frames/picks/inside-the-oculus.webp', title: 'The Oculus, New York', pos: '50% 40%' },
    { src: '/frames/picks/a-tanker-in-the-miraflores-locks.webp', title: 'Miraflores Locks, Panama', pos: '50% 50%' },
  ],
  night: [
    { src: '/frames/dongmen.webp', title: 'Dongmen Market, Taipei', pos: '50% 40%' },
    { src: '/frames/fav/ny-skyline.webp', title: 'Manhattan at sunset', pos: '50% 60%' },
    { src: '/frames/picks/sun-sinking-into-the-strait.webp', title: 'Sunset over the strait, Kaohsiung', pos: '50% 55%' },
    { src: '/frames/picks/golden-hour-over-jakarta.webp', title: 'Golden hour over Jakarta', pos: '50% 50%' },
    { src: '/frames/fav/ny-lanterns.webp', title: 'Lanterns after dark, New York', pos: '50% 40%' },
    { src: '/frames/fav/ny-dusk-street.webp', title: 'Dusk between the towers, New York', pos: '50% 45%' },
  ],
}

// ---------------- Journey ----------------
export const hero = {
  kicker: 'Healthcare data & AI · Honduras ↔ Taiwan',
  lede: 'Data analyst and AI engineer. I build reporting tools, models and AI assistants for healthcare teams, after starting as a mechatronics engineer in Honduras and spending four years in Taiwan.',
  proof: [
    ['In production', 'CPT code suggestion model'],
    ['In use', '~20 Power BI reports, 550K+ encounters'],
    ['Prototype', 'RAG and text-to-SQL clinical assistant'],
  ],
  facts: [
    ['Now', 'Data & AI, US healthcare company'],
    ['Education', 'M.S., National Tsing Hua University · B.S. Mechatronics, UNITEC'],
    ['Taiwan', 'Four years · work permit'],
    ['Languages', 'Spanish · English · basic Mandarin'],
  ],
}

// stop ids match src/map/geo.js stops; place drives the accent colour
export const chapters = [
  {
    id: 'honduras', stop: 'sps', place: 'hn', where: 'Honduras', when: '2018–2021',
    title: 'Learning how real systems behave',
    body: 'After studying mechatronics at UNITEC, I worked as a project engineer at Ingea, an industrial automation company. I migrated PLC controls for production lines and deployed Schneider power metering: meters feeding a SQL database, with dashboards and billing reports on top.',
    took: 'Data started for me with energy meters. A report is only useful if people trust where its numbers come from.',
    image: '/about/alexhigh.webp', caption: 'On a production floor in Honduras', focus: '50% 28%',
  },
  {
    id: 'hsinchu', stop: 'hsinchu', place: 'hsc', where: 'Hsinchu, Taiwan', when: '2021',
    title: 'A new field, far from home',
    body: 'In September 2021 I moved to Taiwan for a master’s in Information Systems and Applications at National Tsing Hua University (清華大學). It was my first time living so far from my family. Databases, data mining and NLP gave me a new direction.',
    took: 'Changing fields meant going back to fundamentals: how data is stored, queried and modeled.',
    image: '/frames/dorm_view.webp', caption: 'The view from my dorm, Hsinchu',
  },
  {
    id: 'taipei', stop: 'taipei', place: 'tpe', where: 'Taipei, Taiwan', when: 'Summer 2022',
    title: 'Data engineering in industry',
    body: 'I interned with IBM’s Data Transformation Team in Taiwan. I wrote Python on AWS Lambda to orchestrate Glue batch jobs, and Redshift stored procedures that turned transactions into customer behavior indicators.',
    took: 'A pipeline is a product too. People downstream depend on every job finishing correctly.',
    image: '/frames/taipei1.webp', caption: 'Taipei 101 on a grey afternoon', focus: '50% 38%',
  },
  {
    id: 'research', stop: 'hsinchu', place: 'hsc', where: 'Hsinchu, Taiwan', when: '2022–2023',
    title: 'Research, then teaching',
    body: 'My thesis tested whether emotional entropy and informational coverage can help detect bias in product reviews. I coauthored a TAAI 2022 paper on summarization, was a teaching assistant for Advanced Database Systems and graduated with a 4.27/4.3 GPA. Afterwards I taught English in Hsinchu and Zhubei.',
    took: 'Research taught me to ask what a number really measures. Teaching taught me to explain it in plain words.',
    image: '/about/alex_tainan.webp', caption: 'Presenting our TAAI 2022 paper',
  },
  {
    id: 'healthcare', stop: 'sps', place: 'hn', where: 'San Pedro Sula, Honduras', when: 'Since 2025',
    title: 'Back home, building for healthcare',
    body: 'In 2025 I returned to Honduras and joined a US healthcare company. I build reports and automation, a CPT code model now in production, and AI assistant prototypes.',
    took: 'The factory-floor habit still holds: follow the system from its inputs to the people who use it, and keep a person in charge of the decision.',
    image: '/work/powerbi/01-clinical-operations.webp', caption: 'Clinical Operations report (fictional data)', shot: true,
    link: ['/work', 'See the work'],
  },
]

// ---------------- Work ----------------
export const stats = [
  ['~20', 'Power BI reports built with SQL, data modeling and DAX'],
  ['550K+', 'clinical encounters across those reports'],
  ['93.7%', 'of suggested CPT codes matched billed codes on 12,676 held-out notes'],
  ['10+ hrs', 'staff time saved a week (estimated) by report automation'],
]

export const pbiViews = [
  ['Operations', 'Clinical Operations', 'Pick a visit type, spot a dip in daily visits, then find the facilities behind it.'],
  ['Operations', 'Facility Encounter Volume | Weekly', 'Compare facilities week by week to spot changes in workload.'],
  ['Operations', 'Operations Report', 'Compare monthly visits, billed encounters and payments.'],
  ['Operations', 'Clinical Instability Review', 'An Isolation Forest scores encounters on 17 features — vital signs, their change for the patient, and diagnoses — and flags unusual ones for review. A signal to look, never a diagnosis.'],
  ['Operations', 'Clinical Instability Review', 'Each dot is an encounter. Points past either threshold go to priority review, and the table shows why each was flagged.'],
  ['Operations', 'Forecasting Encounters', 'A 30-day forecast per facility, refreshed daily. Ridge regression handles weekday and holiday effects; pretrained TimesFM 2.5 forecasts the rest, with an 80% range.'],
  ['Remote monitoring', 'Patient Follow-up List', 'Compare measured days with the two monitoring targets and see which technician owns each follow-up.'],
  ['Remote monitoring', 'All Patients Vital Signals by Facility', 'Compare oxygen-saturation trends by patient at one facility (invented readings).'],
  ['Census & QA', 'Census Overview', 'Separate visits that never took place from documentation that is still open.'],
  ['Census & QA', 'Providers’ Encounter Analysis', 'Compare provider workloads and status counts.'],
  ['Census & QA', 'QAs’ Hours Analysis', 'Separate QA review time from the wait between upload and completion.'],
  ['Census & QA', 'Encounter Detail', 'Filter by date, facility or code to inspect the encounters behind the totals.'],
  ['Census & QA', 'Late Notes Dashboard', 'Find pending notes by provider, service date and facility.'],
  ['Billing & finance', 'Revenue Cycle KPIs', 'Compare monthly payments and the most common denial reasons.'],
  ['Billing & finance', 'State–Provider Encounters', 'Drill down from a state to the facility, visit type and provider behind a charge or payment.'],
  ['Billing & finance', 'USA Encounter Overview', 'Explore visit volume by state, then filter the table below.'],
].map(([group, title, caption], i) => {
  const slug = ['clinical-operations', 'weekly-volume', 'operations-report', 'instability-review', 'instability-detail', 'forecasting', 'follow-up-list', 'vital-signs', 'census-overview', 'provider-encounters', 'qa-hours', 'encounter-detail', 'late-notes', 'revenue-kpis', 'state-provider', 'encounter-map'][i]
  return { group, title, caption, src: `/work/powerbi/${String(i + 1).padStart(2, '0')}-${slug}.webp` }
})

export const assistantViews = [
  ['Overview', 'One place to ask', 'Ask about encounter data or clinical notes in one chat. The router picks the source.', 'overview'],
  ['Data agent', 'Counting patients', 'The SQL agent counts distinct patients, even when someone had several visits. The query is one click away.', 'data-agent1'],
  ['Data agent', 'Comparing visit trends', 'Monthly visits by type. The chart is checked against the result, and the unfinished month is flagged.', 'data-agent2'],
  ['Data agent', 'Ranking facilities', 'Each bar is a facility’s total visits; colors show the mix of visit types.', 'data-agent3'],
  ['RAG', 'Reading the source', 'Each citation opens the passage behind the answer. Only cited sources are shown.', 'rag1'],
  ['RAG', 'Filtering by facility and date', 'The assistant shows the filters it applied and separates reported symptoms from denials.', 'rag2'],
  ['Router', 'Out of scope', 'Questions outside visits and notes get a short explanation of what the app can answer.', 'out-of-scope'],
].map(([group, title, caption, f]) => ({ group, title, caption, src: `/work/assistant/${f}.webp` }))

export const cptChecks = [
  { group: 'Decision 1.1', title: 'Selected level too high', caption: 'The provider chose 99310. The note supports 99309, and the outlined panel lists what’s missing.', src: '/work/cpt/too-high.webp' },
  { group: 'Decision 1.1', title: 'Selected level too low', caption: 'The provider chose 99307. The outlined findings may support 99309; the provider can keep 99307.', src: '/work/cpt/too-low.webp' },
]

export const projects = [
  { id: 'cpt', title: 'CPT code prediction', chip: 'In production', thumb: '/work/cpt/after.webp' },
  { id: 'assistant', title: 'Clinical assistant: RAG and data agent', chip: 'Prototype', thumb: '/work/assistant/data-agent2.webp' },
  { id: 'power-bi', title: 'Power BI reporting', chip: 'In use', thumb: '/work/powerbi/01-clinical-operations.webp' },
  { id: 'automation', title: 'Report automation', chip: 'In use', thumb: '/work/powerbi/07-follow-up-list.webp' },
  { id: 'voice', title: 'Voice assistant', chip: 'Prototype', thumb: '/work/voice/poster.webp' },
]

export const earlier = [
  ['Industrial automation', 'Ingea, Honduras · 2018–2021', 'Migrated a cement-block line to a new PLC with HMI, built PLC control for a textile roller, and deployed Schneider Power Monitoring Expert feeding a SQL database, dashboards and billing reports.'],
  ['Research', 'NTHU · 2021–2023', 'Thesis on product-review bias detection. Coauthor, “Introducing Simplicity in Document Summarization by Leveraging Coreference and Pseudo-Summary,” TAAI 2022.'],
  ['Course projects', 'NTHU', 'EEG emotion classification (random forest and CNN, 97% accuracy) and wafer-defect classification with CNNs on imbalanced classes.', ['https://github.com/alexcortes18/bci-emotion-classification', 'EEG notebooks']],
  ['Data engineering intern', 'IBM Taiwan · summer 2022', 'Python on AWS Lambda orchestrating Glue jobs, and Redshift procedures for customer behavior indicators.'],
  ['AI trainer', 'Outlier · 2024–2025', 'Evaluated AI-generated code and wrote test cases.'],
]

// ---------------- About ----------------
export const principles = [
  ['Check what the number means', 'Billing labels carry habits, so the next version of my CPT model checks the note against the AMA rules instead of copying past billing.'],
  ['Keep a person in charge', 'The CPT tools suggest; the clinician decides. The instability report flags encounters for review; it never diagnoses.'],
  ['Show the evidence', 'Answers cite their passages, the SQL is one click away, and CPT suggestions show what raised their score.'],
  ['Label the stage honestly', 'Prototypes stay labeled as prototypes until they are tested in production.'],
]

// ---------------- Photography ----------------
// Alex's favourites (the Wallpapers folder) lead the gallery. place: null = not sure where; shown only under All.
export const favorites = [
  ['ny-manhattan-bridge', 'Manhattan Bridge from DUMBO', 'New York'], ['alishan-train', 'The Alishan Forest Railway', 'Taiwan'],
  ['ny-brooklyn-bridge', 'Brooklyn Bridge and Lower Manhattan', 'New York'], ['hsinchu-sunset', 'Sunset in Hsinchu', 'Taiwan'],
  ['ny-skyline', 'Manhattan at sunset', 'New York'], ['ny-chinatown', 'Chinatown from above', 'New York'],
  ['alishan-forest', 'Alishan in the mist', 'Taiwan'], ['ny-subway', 'Train coming in', 'New York'],
  ['ny-reservoir', 'The Reservoir, Central Park', 'New York'], ['neon-ci', '次, in neon', null],
  ['ny-elevated', 'The elevated platform', 'New York'], ['ny-looking-up', 'Looking up in Manhattan', 'New York'],
  ['pier', 'Off the pier, north coast', 'Taiwan'], ['ny-dusk-street', 'Dusk between the towers', 'New York'],
  ['ny-lanterns', 'Lanterns after dark', 'New York'], ['last-light', 'Last light on the water', null],
  ['ny-skyline-2', 'The skyline, a minute later', 'New York'], ['ny-spring', 'Spring green', 'New York'],
  ['ny-plane', 'A plane at dusk', 'New York'],
].map(([name, title, place]) => ({ src: `/frames/fav/${name}.webp`, title, place, fav: true }))

// Thirty more, voted on by ten review agents across Alex's camera folders (Dec 2026).
export const picks = [
  ['rainbow-in-the-falls', 'Rainbow in the falls', 'Pulhapanzak, Honduras', 'Honduras'],
  ['arcade-light-and-shadow', 'Arcade light and shadow', 'Aranjuez, Spain', 'Spain'],
  ['sagrada-familia-through-the-trees', 'Sagrada Família through the trees', 'Barcelona, Spain', 'Spain'],
  ['liberty-under-clouds', 'Liberty under clouds', 'New York Harbor', 'New York'],
  ['hieroglyphic-stairway-in-gold', 'Hieroglyphic Stairway in gold', 'Copán Ruinas, Honduras', 'Honduras'],
  ['metropolis-on-gran-via', 'Metropolis on Gran Vía', 'Madrid, Spain', 'Spain'],
  ['stilt-elephants-at-sea', 'Stilt elephants at sea', 'Phu Quoc, Vietnam', 'Vietnam'],
  ['osaka-castle-in-autumn', 'Osaka Castle in autumn', 'Osaka, Japan', 'Japan'],
  ['golden-hour-over-jakarta', 'Golden hour over Jakarta', 'Jakarta, Indonesia', 'Indonesia'],
  ['inside-the-oculus', 'Inside the Oculus', 'Lower Manhattan', 'New York'],
  ['forest-railway-in-mist', 'Forest railway in mist', 'Alishan, Taiwan', 'Taiwan'],
  ['sun-sinking-into-the-strait', 'Sun sinking into the strait', 'Kaohsiung, Taiwan', 'Taiwan'],
  ['a-tanker-in-the-miraflores-locks', 'A tanker in the Miraflores Locks', 'Panama Canal, Panama', 'Panama'],
  ['red-cube-downtown', 'Red cube downtown', 'Financial District', 'New York'],
  ['panama-city-towers', 'Panama City towers', 'Panama City, Panama', 'Panama'],
  ['chandelier-in-a-jewelled-dome', 'Chandelier in a jewelled dome', 'Aranjuez, Spain', 'Spain'],
  ['red-flag-on-the-beach', 'Red flag on the beach', 'Yilan, Taiwan', 'Taiwan'],
  ['cliffs-and-breaking-surf', 'Cliffs and breaking surf', 'Kaohsiung, Taiwan', 'Taiwan'],
  ['deer-in-nara-park', 'Deer in Nara Park', 'Nara, Japan', 'Japan'],
  ['tunnel-of-stars', 'Tunnel of stars', 'Cijin, Kaohsiung, Taiwan', 'Taiwan'],
  ['kaohsiung-through-the-arch', 'Kaohsiung through the arch', 'Kaohsiung, Taiwan', 'Taiwan'],
  ['corridor-of-red-lanterns', 'Corridor of red lanterns', 'Fengyuan, Taichung, Taiwan', 'Taiwan'],
  ['arches-facing-the-sea', 'Arches facing the sea', 'Kaohsiung, Taiwan', 'Taiwan'],
  ['taipei-101-in-the-clouds', 'Taipei 101 in the clouds', 'Elephant Mountain, Taipei', 'Taiwan'],
  ['the-great-tree-of-copan', 'The great tree of Copán', 'Copán Ruinas, Honduras', 'Honduras'],
  ['dragon-lantern-at-night', 'Dragon lantern at night', 'Fengyuan, Taichung, Taiwan', 'Taiwan'],
  ['pink-bikes-of-kota-tua', 'Pink bikes of Kota Tua', 'Kota Tua, Jakarta, Indonesia', 'Indonesia'],
  ['light-rays-over-nanliao', 'Light rays over Nanliao', 'Nanliao, Hsinchu, Taiwan', 'Taiwan'],
  ['hammocks-under-the-palms', 'Hammocks under the palms', 'Caribbean coast, Honduras', 'Honduras'],
  ['manhattan-bridge-from-below', 'Manhattan Bridge from below', 'Brooklyn', 'New York'],
].map(([name, title, where, place]) => ({ src: `/frames/picks/${name}.webp`, title, where, place }))

const archive = [
  ['dongmen', 'Dongmen Market', 'Taiwan'], ['rail', 'This is Taiwan', 'Taiwan'], ['archive-22', 'The Alishan railway', 'Taiwan'],
  ['umbrellas', 'Taichung umbrellas', 'Taiwan'], ['jiufen', 'Jiufen', 'Taiwan'], ['taroko', 'Taroko', 'Taiwan'],
  ['archive-05', 'A sign in Taiwan', 'Taiwan'], ['yehliu', 'Yehliu', 'Taiwan'], ['heping', 'Heping Island, Keelung', 'Taiwan'],
  ['taipei2', 'Raohe Night Market', 'Taiwan'], ['xiaoliuqiu', 'Xiaoliuqiu at sunset', 'Taiwan'], ['taipei3', 'Taipei from above', 'Taiwan'],
  ['taichung', 'Rainbow Village, Taichung', 'Taiwan'], ['kenting', 'Kenting', 'Taiwan'],
  ['archive-00', 'Market alley', 'Taiwan'], ['archive-02', 'Neon after dark', 'Taiwan'], ['archive-04', 'Night market', 'Taiwan'],
  ['archive-06', 'By the water', 'Taiwan'], ['archive-07', 'The lighthouse', 'Taiwan'], ['archive-08', 'Along the green coast', 'Taiwan'],
  ['archive-09', 'Sunset at sea', 'Taiwan'], ['archive-10', 'Into the trees', 'Taiwan'],
  ['archive-11', 'Waiting for the train', 'Taiwan'], ['archive-12', 'Under the umbrellas', 'Taiwan'], ['archive-14', 'Looking up in Taichung', 'Taiwan'],
  ['archive-17', 'Alishan streets', 'Taiwan'], ['archive-19', 'Alishan forest', 'Taiwan'], ['archive-25', 'A Tainan street', 'Taiwan'],
  ['archive-28', 'Tainan street corner', 'Taiwan'], ['archive-29', 'Window light', 'Taiwan'],
  ['falls', 'Pulhapanzak', 'Honduras'], ['archive-32', 'Pulhapanzak cascades', 'Honduras'], ['archive-35', 'Among the trees', 'Honduras'],
  ['archive-38', 'The valley at Pulhapanzak', 'Honduras'],
  ['archive-39', 'Afternoon sun', 'Spain'], ['archive-40', 'A quiet square', 'Spain'], ['archive-43', 'Look up', 'Spain'],
].map(([name, title, place]) => ({ src: `/frames/${name}.webp`, title, place }))

export const photos = [...favorites, ...picks, ...archive]

const pick = (list, names) => names.map(n => list.find(p => p.src.includes(`/${n}.webp`)))
export const series = [
  { id: 'new-york', title: 'New York', note: 'Three days in May 2026, with a Canon EOS 700D.', items: pick(favorites, ['ny-manhattan-bridge', 'ny-brooklyn-bridge', 'ny-skyline', 'ny-chinatown', 'ny-reservoir', 'ny-subway', 'ny-elevated', 'ny-looking-up', 'ny-dusk-street', 'ny-lanterns']) },
  { id: 'afield', title: 'Further afield', note: 'Spain, Japan, Vietnam, Indonesia, Panama and home.', items: pick(picks, ['arcade-light-and-shadow', 'osaka-castle-in-autumn', 'stilt-elephants-at-sea', 'golden-hour-over-jakarta', 'a-tanker-in-the-miraflores-locks', 'rainbow-in-the-falls', 'sagrada-familia-through-the-trees', 'deer-in-nara-park', 'hieroglyphic-stairway-in-gold', 'metropolis-on-gran-via']) },
  { id: 'coast', title: 'Coastlines', note: 'Taiwan, from the north coast to Xiaoliuqiu.', items: pick(archive, ['yehliu', 'heping', 'archive-08', 'archive-09', 'kenting', 'xiaoliuqiu']) },
]
