export interface ProjectSection {
  title: string;
  body: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface FeaturedProject {
  id: string;
  slug: string;
  idx: string;
  short: string;
  name: string;
  category: 'Systems & AI' | 'Quant & Data' | 'Mobile & 3D';
  role: string;
  tagline: string;
  summary: string;
  details: string[];
  architecture: ProjectSection[];
  results: ProjectMetric[];
  stack: string;
  tags: string[];
  period: string;
  year: string;
  previewImage: string;
  previewAlt: string;
  liveDemoLabel: string;
  designColor: string;
  particleShape: 'rawt' | 'options' | 'folio' | 'kalshi' | 'caption' | 'proximity';
  githubUrl?: string;
  metric: string;
}

export interface ArchiveRepo {
  title: string;
  summary: string;
  href: string;
  external: boolean;
  year: string;
  tag: string;
}

export interface TimelineItem {
  id: string;
  step: string;
  phase: string;
  role: string;
  org: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  scope: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SpxChainPoint {
  option: 'call' | 'put';
  strike: number;
  last: number;
  iv: number;
  delta: number;
  gamma: number;
  vega: number;
}

export const SITE_URL = 'https://soup0821.github.io';

export const PROFILE = {
  name: 'Saurya Nannapaneni',
  shortName: 'Saurya',
  handle: 'SOUP0821',
  email: 'saurya.nannapaneni@gmail.com',
  phone: '832-425-3112',
  githubUrl: 'https://github.com/SOUP0821',
  linkedinUrl: 'https://www.linkedin.com/in/saurya-nannapaneni',
  location: 'Madison, WI',
  university: 'University of Wisconsin-Madison',
  degree: 'B.S. in Data Science, Certificate in Computer Sciences',
  graduation: 'Expected May 2027',
  coursework: [
    'Neural Networks',
    'Computer Graphics',
    'Machine Organization',
    'Data Structures',
    'Data Science Modeling',
    'Discrete Mathematics (Probability)',
    'Linear Algebra',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Rust', 'Python', 'TypeScript', 'C / C++', 'Java', 'SQL', 'R'],
  },
  {
    label: 'Systems & Local AI',
    items: ['GPUI', 'ONNX Runtime', 'PyTorch', 'YOLO v8m', 'LaMa Inpainting', 'Whisper', 'SQLite', 'Chrome MV3'],
  },
  {
    label: 'Web, Mobile & Quant',
    items: ['React', 'Electron', 'Astro', 'Expo', 'Three.js', 'FastAPI', 'NumPy / SciPy', 'scikit-learn'],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'rawt',
    slug: 'rawt',
    idx: '01',
    short: 'RawT Studio',
    name: 'RawT Translation Studio',
    category: 'Systems & AI',
    role: 'Creator, Rust & ML Systems',
    tagline: 'End-to-end local manga and manhwa translation in Rust, GPUI, and ONNX.',
    summary:
      'Translates raw Korean, Japanese, and Chinese comic pages locally across six stages inside a 61 MB native Rust GPUI desktop studio and a Chrome MV3 live overlay extension.',
    details: [
      'Separates sound effects, signage, and speech bubbles with hybrid YOLO v8m + RT-DETR masks refined by PP-OCRv5 polygons.',
      'Removes source ink locally with 512x512 LaMa ONNX (std 0.49 residual) or local image models while preserving screentones.',
      'Rebuilt the desktop studio in native Rust GPUI (~61 MB binary, no Electron) alongside a Chrome MV3 extension over 127.0.0.1 loopback.',
    ],
    architecture: [
      {
        title: 'Hybrid detection and OCR routing',
        body: 'Combines YOLO v8m bubble masks and RT-DETR text regions with PP-OCRv5 polygons so dialogue, drawn SFX, and background signs follow separate cleanup and lettering rules.',
      },
      {
        title: 'Local LaMa ONNX inpainting',
        body: 'Runs a 512x512 LaMa ONNX pass locally to clear source strokes cleanly without blurring artwork edges or uploading chapter panels to remote servers.',
      },
      {
        title: 'Native Rust GPUI + Chrome MV3 bridge',
        body: 'Replaced a heavy browser shell with a 61 MB Rust GPUI studio backed by a per-series SQLite glossary, while the Chrome extension streams translated overlays live in-browser.',
      },
    ],
    results: [
      { value: '61 MB', label: 'Native Rust GPUI binary' },
      { value: '6 stages', label: 'End-to-end local pipeline' },
      { value: '0.49 std', label: 'LaMa ONNX cleanup residual' },
    ],
    stack: 'Rust · GPUI · Python · ONNX · Chrome MV3 · SQLite',
    tags: ['Rust', 'GPUI', 'ONNX', 'Chrome MV3'],
    period: 'May 2026 - Present',
    year: '2026',
    previewImage: '/media/surface-studio.png',
    previewAlt: 'RawT native Rust GPUI desktop translation studio interface',
    liveDemoLabel: 'Interactive drag-wipe comparison, 6-region LaMa ONNX cleanup, and surface captures',
    designColor: '#a594d9',
    particleShape: 'rawt',
    metric: '6 local stages · 61 MB Rust binary',
  },
  {
    id: 'options-desk',
    slug: 'options-desk',
    idx: '02',
    short: 'Options Desk',
    name: 'Options Desk: Pricer & Backtest',
    category: 'Quant & Data',
    role: 'Quantitative Developer',
    tagline: 'Black-Scholes-Merton pricer, live SPX volatility smile, and fixed-split SPY backtest.',
    summary:
      'Prices European options with analytical Greeks and implied volatility inversion verified against Hull textbook benchmarks, finite differences, PyTorch autograd (1e-14 error), and 200k-path Monte Carlo.',
    details: [
      'Solved implied volatility for 58 of 59 SPX option quotes (spot 7,623.68, 31 DTE) with a 0.22-point median call/put spread at matching strikes.',
      'Inverting the 7625 ATM call (144.40 last) yields 15.05% IV with 1e-13 round-trip residual; 300k-path Monte Carlo prices it at 144.25 (SE 0.27).',
      'Backtested an L2 logistic SPY signal on a strict holdout split (fit through 2014, tuned 2015-2018, scored once on 2019-2026): 17.12% CAGR vs 17.03% buy-and-hold at 1 bp and 16.65% at 5 bp.',
    ],
    architecture: [
      {
        title: 'Four-way numerical verification',
        body: 'Cross-checked closed-form prices and Greeks against Hull Example 15.6 (4.759422), central finite differences, PyTorch autograd (1e-14 max error), and 200k antithetic Monte Carlo paths across 31 automated tests.',
      },
      {
        title: 'Brent implied volatility solver',
        body: 'Inverted 58 of 59 live SPX 23 Oct 2026 quotes across strikes 6200 to 8400 with continuous carry inputs (r = 4.11%, q = 0.50%), confirming tight put-call parity.',
      },
      {
        title: 'Honest holdout evaluation',
        body: 'Evaluated an L2 logistic regime classifier on a frozen 2019-2026 holdout. Turnover costs at 5 bp erase the slim 1 bp lead over buy-and-hold, documenting no reliable edge.',
      },
    ],
    results: [
      { value: '31 / 31', label: 'Numerical verification tests' },
      { value: '58 / 59', label: 'SPX chain quotes inverted' },
      { value: '1e-14', label: 'Max autograd Greek residual' },
    ],
    stack: 'Python · NumPy · SciPy · PyTorch · pandas · scikit-learn',
    tags: ['Python', 'PyTorch', 'SciPy', 'Quant'],
    period: 'Oct 2026',
    year: '2026',
    previewImage: '/media/previews/options-desk.png',
    previewAlt: 'Options Desk analytical Black-Scholes pricer and live SPX implied volatility smile plot',
    liveDemoLabel: 'Live Black-Scholes-Merton pricer, clickable SPX IV smile, and 1 bp / 5 bp SPY backtest',
    designColor: '#7ea8dc',
    particleShape: 'options',
    githubUrl: 'https://github.com/SOUP0821/options-desk',
    metric: '31 tests · 58/59 SPX quotes solved',
  },
  {
    id: 'folio',
    slug: 'folio',
    idx: '03',
    short: 'Folio',
    name: 'Folio Local Workbench',
    category: 'Systems & AI',
    role: 'Creator, Desktop & UI Engineer',
    tagline: 'Local desktop app to open files, edit text and rich documents, and convert formats.',
    summary:
      'Electron and React 19 workbench uniting CodeMirror 6 (15+ languages), TipTap rich editing, PDF and DOCX preview, HEIF decoding, and local Pandoc and FFmpeg conversion.',
    details: [
      'Switches cleanly across Read, Edit, Split, and Pages modes based on detected file type and active local toolchains.',
      'Edits code, Markdown, JSON, DOCX, and images locally while preserving originals on non-lossless conversions.',
      'Integrates pdfjs-dist, pdf-lib, mammoth, xlsx, libheif-js, Pandoc, and FFmpeg behind a typed Electron IPC bridge.',
    ],
    architecture: [
      {
        title: 'File-aware mode router',
        body: 'Inspects file signatures and extensions on open to mount the right surface automatically: CodeMirror 6 split editing for Markdown and code, TipTap for DOCX, and canvas pages for PDF.',
      },
      {
        title: 'Non-destructive export safety',
        body: 'Writes direct in-place saves for plain text while emitting separate output files for lossy binary conversions so source DOCX and PDF documents stay intact.',
      },
      {
        title: 'Zero-upload local media pipeline',
        body: 'Decodes Apple HEIC photos natively via libheif-js and invokes local Pandoc and FFmpeg binaries through a typed Electron preload API.',
      },
    ],
    results: [
      { value: '15+', label: 'CodeMirror language modes' },
      { value: '0 uploads', label: 'Fully local IPC processing' },
      { value: '5 engines', label: 'Code, Rich, PDF, HEIF, Pandoc' },
    ],
    stack: 'TypeScript · Electron · React 19 · CodeMirror 6 · TipTap · Vite',
    tags: ['TypeScript', 'Electron', 'React 19', 'CodeMirror 6'],
    period: 'Nov 2026',
    year: '2026',
    previewImage: '/media/previews/folio.png',
    previewAlt: 'Folio Electron local desktop workbench showing split Markdown editor and document preview',
    liveDemoLabel: 'Interactive file-type capability and local conversion matrix',
    designColor: '#70b7c4',
    particleShape: 'folio',
    githubUrl: 'https://github.com/SOUP0821/folio',
    metric: '15+ languages · Local Pandoc + FFmpeg',
  },
  {
    id: 'kalshi-nlp',
    slug: 'kalshi-nlp',
    idx: '04',
    short: 'Kalshi NLP',
    name: 'NLP Prediction Market Analysis',
    category: 'Quant & Data',
    role: 'Co-author, NLP & Time-Series Pipeline',
    tagline: 'View-weighted FinBERT and Naive Bayes sentiment aligned against Kalshi market prices.',
    summary:
      'Co-built a 4-student pipeline scoring news and social posts with FinBERT and Naive Bayes, weighting posts by view count, and testing lead-lag correlation across 11 Kalshi markets.',
    details: [
      'Evaluated 11 Kalshi prediction markets using directional accuracy, mean absolute error, and cross-correlation lag shifts in 12-hour windows.',
      'Sentiment trailed price in 7 of 11 markets, with directional accuracy averaging 43% for FinBERT and 48% for Naive Bayes.',
      'Documented the null result clearly: public social sentiment mostly reacts to contract repricing rather than leading it.',
    ],
    architecture: [
      {
        title: 'View-weighted 12-hour aggregation',
        body: 'Weighted individual FinBERT and Naive Bayes sentiment scores by post view counts inside aligned 12-hour contract windows to reduce noise from low-reach chatter.',
      },
      {
        title: 'Cross-correlation lag sweep',
        body: 'Shifted sentiment series from -24h (lag -2) to +24h (lag +2) against Kalshi probability changes to test whether online mood predicts or follows price moves.',
      },
      {
        title: 'Baseline comparison and null result',
        body: 'A lightweight Naive Bayes baseline (48% directional accuracy) outperformed FinBERT (43%), and 7 of 11 markets peaked at negative lags.',
      },
    ],
    results: [
      { value: '11 markets', label: 'Kalshi contracts evaluated' },
      { value: '7 / 11', label: 'Markets where mood trailed price' },
      { value: '48% vs 43%', label: 'Naive Bayes vs FinBERT accuracy' },
    ],
    stack: 'Python · pandas · FinBERT · Naive Bayes · Kalshi Data',
    tags: ['Python', 'FinBERT', 'NLP', 'Time Series'],
    period: 'Apr 2026',
    year: '2026',
    previewImage: '/media/previews/kalshi-nlp.png',
    previewAlt: 'Kalshi NLP lead-lag alignment chart comparing market contract prices against FinBERT sentiment',
    liveDemoLabel: 'Interactive 12-hour lead-lag alignment explorer comparing FinBERT and Naive Bayes',
    designColor: '#d6b16e',
    particleShape: 'kalshi',
    githubUrl: 'https://github.com/SOUP0821/nlp-prediction-markets',
    metric: '11 Kalshi markets · 12h windows',
  },
  {
    id: 'auto-caption',
    slug: 'auto-caption',
    idx: '05',
    short: 'AutoCaption',
    name: 'Local Auto-Subtitle Generator',
    category: 'Systems & AI',
    role: 'Creator, Full-Stack & Local AI',
    tagline: 'Private local transcription and translation for video across 90+ source languages.',
    summary:
      'Pairs OpenAI Whisper (Tiny through Large-v3-Turbo) with 7B Q4_K_M quantized Hunyuan MT Chimera over FastAPI and FFmpeg for private local SRT generation.',
    details: [
      'Runs locally with CUDA acceleration or CPU fallback, avoiding cloud upload quotas and subscription limits.',
      'Includes an automated dependency installer, inline caption timing editor, real-time preview, and standard SRT export.',
      'Supports 90+ transcription languages via Whisper and 33+ target translation languages via quantized Hunyuan MT Chimera.',
    ],
    architecture: [
      {
        title: 'Two-stage local inference pipeline',
        body: 'Extracts audio tracks with FFmpeg, transcribes timestamps via OpenAI Whisper (39M to 809M parameters), and translates cue blocks with 4-bit quantized Hunyuan MT Chimera.',
      },
      {
        title: 'Memory-aware model switching',
        body: 'Lets users trade speed for accuracy between Tiny (~4.8 GB combined), Medium (~6.2 GB), and Large-v3-Turbo (~7.4 GB) depending on available VRAM.',
      },
      {
        title: 'Interactive SRT editing studio',
        body: 'FastAPI serves live cue updates to a React timing editor so creators fix names or split lines before exporting standard SRT files.',
      },
    ],
    results: [
      { value: '90+ langs', label: 'Whisper speech transcription' },
      { value: '33+ langs', label: 'HunyuanMT 7B Q4 translation' },
      { value: '~7.4 GB', label: 'Large-v3-turbo local footprint' },
    ],
    stack: 'Python · FastAPI · OpenAI Whisper · HunyuanMT · React · FFmpeg',
    tags: ['Python', 'Whisper', 'FastAPI', 'FFmpeg'],
    period: 'Jan 2026',
    year: '2026',
    previewImage: '/media/previews/auto-caption.png',
    previewAlt: 'AutoCaption local Whisper and HunyuanMT bilingual video subtitle editor interface',
    liveDemoLabel: 'Interactive Whisper model footprint and multilingual SRT cue preview',
    designColor: '#76bea8',
    particleShape: 'caption',
    githubUrl: 'https://github.com/SOUP0821/auto-caption',
    metric: '90+ languages · 7B Q4_K_M local MT',
  },
  {
    id: 'proximity',
    slug: 'proximity',
    idx: '06',
    short: 'Proximity',
    name: 'Group Location Tracker',
    category: 'Mobile & 3D',
    role: 'Mobile & 3D Graphics Engineer',
    tagline: 'Shared group navigation with a live 3D compass and offline Bluetooth proximity.',
    summary:
      'Cross-platform Expo and TypeScript mobile app where groups join shared rooms, steer toward teammates and pins with a Three.js 3D compass, and fall back to offline Bluetooth proximity.',
    details: [
      'Combines Expo Location, device magnetometers, and Three.js directional rendering to point users toward teammates and shared pins.',
      'Adds QR invite links, geo-integrity and altitude test suites, and Supabase-backed group state synchronization.',
      'Designed for trailheads and crowded venues where cellular data drops and local Bluetooth RSSI proximity takes over.',
    ],
    architecture: [
      {
        title: 'Sensor-fused 3D directional compass',
        body: 'Projects live GPS bearings and magnetometer heading into a smooth Three.js perspective ring so teammates stay oriented at a glance.',
      },
      {
        title: 'Graceful offline BLE fallback',
        body: 'Detects cellular loss and transitions the room view to local Bluetooth RSSI proximity readings while retaining cached destination pins.',
      },
      {
        title: 'QR rooms and geo verification',
        body: 'Generates instant room invite QR codes and validates distance, bearing, and elevation math with dedicated unit tests.',
      },
    ],
    results: [
      { value: '3D HUD', label: 'Three.js live heading compass' },
      { value: 'BLE Mesh', label: 'Zero-cell proximity fallback' },
      { value: 'iOS + Web', label: 'Expo React Native TypeScript' },
    ],
    stack: 'Expo · React Native · TypeScript · Three.js · Node.js · SQL',
    tags: ['Expo', 'TypeScript', 'Three.js', 'Bluetooth'],
    period: 'Aug 2026 - Present',
    year: '2026',
    previewImage: '/media/previews/proximity.png',
    previewAlt: 'Proximity mobile app showing Three.js 3D directional compass and offline Bluetooth mesh screens',
    liveDemoLabel: 'Interactive device heading compass and Cell Online / Offline BLE fallback preview',
    designColor: '#d68d7c',
    particleShape: 'proximity',
    metric: '3D compass · Offline BLE proximity',
  },
];

export const ARCHIVE_REPOS: ArchiveRepo[] = [
  {
    title: 'LLM Abliteration & GGUF Quantization',
    summary: 'PyTorch activation orthogonalization and Q4_K_M / Q6_K GGUF compression for consumer GPUs',
    href: '/resume?track=quant',
    external: false,
    year: '2025',
    tag: 'ML Systems',
  },
  {
    title: 'SOUP0821/Pinch-Extension',
    summary: 'Python scraper and visual image-search tool comparing product prices across retail sites',
    href: 'https://github.com/SOUP0821/Pinch-Extension',
    external: true,
    year: '2025',
    tag: 'Tooling',
  },
  {
    title: 'SOUP0821/IA',
    summary: 'Java floor-plan visualization software built for Computer Science Internal Assessment',
    href: 'https://github.com/SOUP0821/IA',
    external: true,
    year: '2024',
    tag: 'Java',
  },
  {
    title: 'SOUP0821/School-Programs',
    summary: 'Coursework implementations across algorithms, data structures, and statistical modeling',
    href: 'https://github.com/SOUP0821/School-Programs',
    external: true,
    year: '2024',
    tag: 'Coursework',
  },
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    id: 'exp-uw',
    step: '01',
    phase: 'UW-Madison',
    role: 'B.S. in Data Science, Certificate in Computer Sciences',
    org: 'University of Wisconsin-Madison',
    period: '2023 - May 2027',
    location: 'Madison, WI',
    summary:
      'Studying statistical modeling, neural networks, computer graphics, and systems foundations while building local-first developer software.',
    bullets: [
      'Core coursework: Neural Networks, Computer Graphics, Machine Organization, Data Structures, Data Science Modeling.',
      'Quantitative foundations: Discrete Mathematics (Probability) and Linear Algebra.',
    ],
    scope: ['Neural Networks', 'Computer Graphics', 'Machine Organization', 'Probability'],
  },
  {
    id: 'exp-voya',
    step: '02',
    phase: 'Voya Financial',
    role: 'Software Engineering Intern, Workplace Innovation & Technology Engineering',
    org: 'Voya Financial',
    period: 'Jun 2026 - Aug 2026',
    location: 'Remote',
    summary:
      'Worked across internal engineering support, pre-release application QA, hands-on evaluation of enterprise AI platforms, and an Architecture Review Board pitch.',
    bullets: [
      'Triaged and resolved technical issues for internal users, tracing root causes and escalating defects to engineers.',
      'Tested applications built by our team and partner teams, logging defects and verifying fixes before release.',
      'Evaluated enterprise AI platforms hands-on to judge whether adopting them delivered real value for the team.',
      'Built a finished pitch deck for an Architecture Review Board (ARB) presentation on a proposed product.',
    ],
    scope: ['Root-Cause Triage', 'Release QA', 'Enterprise AI Eval', 'ARB Pitch'],
  },
  {
    id: 'exp-callcare',
    step: '03',
    phase: 'CallCare24',
    role: 'Software Engineering Intern',
    org: 'CallCare24',
    period: 'Jun 2023 - Aug 2023',
    location: 'Remote',
    summary:
      'Built Python predictive models for clinical appointment scheduling and verified backend database connectivity and REST APIs.',
    bullets: [
      'Developed Python predictive models for appointment scheduling and automated patient CarePlans.',
      'Managed backend database connectivity and API testing with Node.js, MongoDB, and Postman.',
    ],
    scope: ['Python', 'Predictive Modeling', 'Node.js', 'MongoDB'],
  },
  {
    id: 'exp-erudex',
    step: '04',
    phase: 'Erudex',
    role: 'Data Analytics Intern',
    org: 'Erudex',
    period: 'Jun 2022 - Aug 2022',
    location: 'Remote',
    summary:
      'Built Tableau engagement dashboards and automated statistical preprocessing pipelines in R and Python.',
    bullets: [
      'Created Tableau dashboards to track user engagement trends and platform usage metrics.',
      'Used R and Python to validate statistical trends and automate data preprocessing pipelines.',
    ],
    scope: ['Tableau', 'R', 'Python', 'Statistics'],
  },
];

export const CERTIFICATIONS = [
  {
    name: 'PCAP - Certified Associate in Python Programming',
    issuer: 'OpenEDG Python Institute',
  },
  {
    name: 'Oracle Certified Associate, Java SE Programmer',
    issuer: 'Oracle',
  },
  {
    name: 'Machine Learning & Generative AI Completion',
    issuer: 'Google Skills / DeepMind',
  },
];

// Real Oct 23, 2026 SPX chain slice (Spot: 7623.68, 31 DTE, r = 4.11%, q = 0.50%)
export const SPX_SMILE_POINTS: SpxChainPoint[] = [
  { option: 'put', strike: 6200, last: 8.8, iv: 38.21, delta: -0.026, gamma: 0.00007, vega: 135.1 },
  { option: 'put', strike: 6500, last: 13.3, iv: 33.33, delta: -0.043, gamma: 0.00012, vega: 201.2 },
  { option: 'put', strike: 6800, last: 19.1, iv: 27.79, delta: -0.068, gamma: 0.00021, vega: 291.9 },
  { option: 'put', strike: 7000, last: 26.75, iv: 24.44, delta: -0.101, gamma: 0.00032, vega: 392.1 },
  { option: 'put', strike: 7200, last: 40.68, iv: 21.35, delta: -0.159, gamma: 0.00051, vega: 537.7 },
  { option: 'put', strike: 7400, last: 67.3, iv: 18.52, delta: -0.262, gamma: 0.00079, vega: 724.0 },
  { option: 'put', strike: 7550, last: 103.61, iv: 16.69, delta: -0.387, gamma: 0.00103, vega: 850.2 },
  { option: 'put', strike: 7625, last: 123.1, iv: 15.13, delta: -0.465, gamma: 0.00118, vega: 882.6 },
  { option: 'put', strike: 7700, last: 141.98, iv: 12.79, delta: -0.566, gamma: 0.00138, vega: 873.8 },
  { option: 'put', strike: 7850, last: 242.63, iv: 12.72, delta: -0.754, gamma: 0.00111, vega: 699.3 },
  { option: 'call', strike: 7550, last: 198.62, iv: 16.49, delta: 0.614, gamma: 0.00104, vega: 849.5 },
  { option: 'call', strike: 7625, last: 144.4, iv: 15.05, delta: 0.535, gamma: 0.00119, vega: 882.6 },
  { option: 'call', strike: 7650, last: 129.83, iv: 14.81, delta: 0.505, gamma: 0.00121, vega: 885.9 },
  { option: 'call', strike: 7700, last: 100.42, iv: 14.06, delta: 0.441, gamma: 0.00126, vega: 876.4 },
  { option: 'call', strike: 7775, last: 68.28, iv: 13.6, delta: 0.345, gamma: 0.00122, vega: 818.3 },
  { option: 'call', strike: 7850, last: 39.3, iv: 12.56, delta: 0.243, gamma: 0.00112, vega: 694.7 },
  { option: 'call', strike: 7950, last: 19.06, iv: 12.16, delta: 0.140, gamma: 0.00083, vega: 495.5 },
  { option: 'call', strike: 8100, last: 4.99, iv: 11.68, delta: 0.047, gamma: 0.00038, vega: 218.3 },
  { option: 'call', strike: 8300, last: 1.66, iv: 13.03, delta: 0.016, gamma: 0.00014, vega: 90.0 },
  { option: 'call', strike: 8400, last: 0.75, iv: 13.23, delta: 0.008, gamma: 0.00007, vega: 47.7 },
];

export const SPY_BACKTEST_ROWS = [
  { strategy: 'Buy & Hold', cost: '1 bp', cagr: '17.03%', vol: '19.18%', sharpe: '0.92', maxDd: '-33.72%', trades: '1', wealth: '3.40x' },
  { strategy: '12-1 Momentum', cost: '1 bp', cagr: '13.52%', vol: '17.33%', sharpe: '0.82', maxDd: '-33.72%', trades: '39', wealth: '2.69x' },
  { strategy: 'L2 Logistic', cost: '1 bp', cagr: '17.12%', vol: '18.39%', sharpe: '0.95', maxDd: '-31.45%', trades: '77', wealth: '3.42x' },
  { strategy: 'Buy & Hold', cost: '5 bp', cagr: '17.02%', vol: '19.18%', sharpe: '0.92', maxDd: '-33.72%', trades: '1', wealth: '3.40x' },
  { strategy: '12-1 Momentum', cost: '5 bp', cagr: '13.30%', vol: '17.33%', sharpe: '0.81', maxDd: '-33.72%', trades: '39', wealth: '2.64x' },
  { strategy: 'L2 Logistic', cost: '5 bp', cagr: '16.65%', vol: '18.39%', sharpe: '0.93', maxDd: '-31.51%', trades: '77', wealth: '3.32x' },
];
