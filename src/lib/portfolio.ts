export interface ProjectMetric {
  value: string;
  label: string;
}

export interface FeaturedProject {
  id: string;
  slug: string;
  short: string;
  name: string;
  category: 'Systems & AI' | 'Quant & Data' | 'Mobile & 3D';
  role: string;
  tagline: string;
  summary: string;
  notes: string[];
  results: ProjectMetric[];
  stack: string;
  tags: string[];
  period: string;
  year: string;
  previewDark: string;
  previewLight: string;
  previewAlt: string;
  extraImage?: { src: string; alt: string; caption: string };
  liveDemoLabel: string;
  designColor: string;
  designColorLight: string;
  particleShape: 'rawt' | 'folio' | 'caption' | 'options' | 'kalshi' | 'proximity';
  githubUrl?: string;
  metric: string;
}

export interface ArchiveRepo {
  title: string;
  summary: string;
  href: string;
  external: boolean;
  year: string;
  stack: string;
}

export interface TimelineItem {
  id: string;
  role: string;
  org: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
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
  location: 'Houston, TX',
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
    items: ['Python', 'Rust', 'TypeScript', 'JavaScript', 'C / C++', 'Java', 'Swift', 'SQL', 'R', 'Bash'],
  },
  {
    label: 'Local AI & ML',
    items: [
      'PyTorch',
      'ONNX Runtime',
      'YOLO v8m',
      'RT-DETR',
      'PaddleOCR',
      'LaMa Inpainting',
      'OpenAI Whisper',
      'HunyuanMT',
      'GGUF Quantization',
      'Model Abliteration',
      'HuggingFace',
      'ComfyUI',
      'LoRAs',
      'FinBERT',
      'llama.cpp',
    ],
  },
  {
    label: 'Systems & Desktop',
    items: [
      'GPUI (Rust)',
      'Electron',
      'Chrome MV3',
      'WebView2',
      'SQLite',
      'Ed25519 / ML-DSA-65',
      'ESP32-S3 / PlatformIO',
      'FFmpeg',
      'Pandoc',
      'Linux',
      'Git',
    ],
  },
  {
    label: 'Web, Mobile & 3D',
    items: [
      'React 19',
      'Next.js',
      'Astro',
      'Expo',
      'React Native',
      'SwiftUI',
      'Three.js',
      'WebGL / GLSL',
      'GSAP',
      'Lenis',
      'Tailwind CSS',
      'CodeMirror 6',
      'TipTap',
      'FastAPI',
      'Node.js',
      'Supabase',
      'MongoDB',
      'Figma',
    ],
  },
  {
    label: 'Quant & Data',
    items: [
      'NumPy',
      'SciPy',
      'pandas',
      'scikit-learn',
      'Black-Scholes & Greeks',
      'Brent IV Inversion',
      'Antithetic Monte Carlo',
      'PyTorch Autograd',
      'Time-Series Lead-Lag',
      'Naive Bayes',
      'Tableau',
      'Postman',
    ],
  },
];

// Ordered cleanly to match /design sidebar order 1-to-1
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'rawt',
    slug: 'rawt',
    short: 'RawT Studio',
    name: 'RawT Translation Studio',
    category: 'Systems & AI',
    role: 'Creator',
    tagline: 'Local comic and manhwa translator built with Rust GPUI, ONNX, and a Chrome MV3 overlay.',
    summary:
      'Translates Korean, Japanese, and Chinese comic pages locally across detection, OCR, glossary-backed translation, LaMa ONNX cleanup, and lettering. Rebuilt the desktop app in Rust 2024 with GPUI (~61 MB binary, bundled rusqlite, Ed25519 + ML-DSA-65 signing) alongside a Chrome extension that translates pages live in the browser.',
    notes: [
      'Separates dialogue bubbles, drawn sound effects, and street signs using YOLO v8m and RT-DETR masks refined by PP-OCRv5 polygons.',
      'Removes source text locally with 512x512 LaMa ONNX (0.49 std residual) or local image models with LoRAs without blurring screentones.',
      'Typesets translated text back in perspective with color matching, a built-in reader, brush editor, and per-series SQLite glossary.',
    ],
    results: [
      { value: '61 MB', label: 'Native Rust GPUI binary' },
      { value: '6 stages', label: 'Local end-to-end pipeline' },
      { value: '0.49 std', label: 'LaMa ONNX cleanup residual' },
    ],
    stack: 'Rust · GPUI · Python · ONNX · Chrome MV3 · SQLite',
    tags: ['Rust', 'GPUI', 'ONNX', 'Chrome MV3'],
    period: 'May 2026 - Present',
    year: '2026',
    previewDark: '/media/previews/rawt-dark.png',
    previewLight: '/media/previews/rawt-light.png',
    previewAlt: 'RawT native Rust GPUI desktop studio window',
    extraImage: {
      src: '/media/rawt-perspective.png',
      alt: 'RawT local perspective sign cleanup comparing OpenCV Telea, Manga LaMa, and Carve LaMa',
      caption: 'Perspective sign cleanup and lettering comparison on a raw Korean street sign',
    },
    liveDemoLabel: 'Drag the divider to compare raw Korean vs RawT output, or switch to LaMa cleanup',
    designColor: '#a594d9',
    designColorLight: '#654fb5',
    particleShape: 'rawt',
    metric: '61 MB Rust GPUI binary · 6 local stages',
  },
  {
    id: 'folio',
    slug: 'folio',
    short: 'Folio',
    name: 'Folio',
    category: 'Systems & AI',
    role: 'Creator',
    tagline: 'Local desktop file viewer, editor, and converter built with Electron, React 19, and CodeMirror 6.',
    summary:
      'Opens code, Markdown, JSON, DOCX, PDF, spreadsheets, HEIC photos, video, and audio locally without uploading files. Routes each file type to CodeMirror 6 (15 languages), TipTap, pdfjs-dist / pdf-lib, docx-preview, libheif-js, or local Pandoc and FFmpeg conversion.',
    notes: [
      'Supports direct in-place saving for plain text and code while exporting separate copies for lossy conversions so source DOCX and PDF files stay untouched.',
      'Includes collapsible side docks for file history, outline headings, PDF image stamping, and quick dark/light paper modes.',
      'Built on Electron 45, React 19, TypeScript, Vite 8, and a typed IPC bridge.',
    ],
    results: [
      { value: '15 langs', label: 'CodeMirror 6 grammars' },
      { value: '0 uploads', label: 'Local IPC processing' },
      { value: '9 groups', label: 'Text, PDF, DOCX, HEIC, Media' },
    ],
    stack: 'TypeScript · Electron · React 19 · CodeMirror 6 · TipTap · Pandoc · FFmpeg',
    tags: ['TypeScript', 'Electron', 'React 19', 'CodeMirror 6'],
    period: 'Nov 2026',
    year: '2026',
    previewDark: '/media/previews/folio-dark.png',
    previewLight: '/media/previews/folio-light.png',
    previewAlt: 'Folio desktop workbench showing split Markdown editor and document preview',
    liveDemoLabel: 'Select a file type to inspect view modes, local engine, and export behavior',
    designColor: '#70b7c4',
    designColorLight: '#1d6c7a',
    particleShape: 'folio',
    githubUrl: 'https://github.com/SOUP0821/folio',
    metric: '15 languages · Local Pandoc & FFmpeg',
  },
  {
    id: 'auto-caption',
    slug: 'auto-caption',
    short: 'AutoCaption',
    name: 'AutoCaption',
    category: 'Systems & AI',
    role: 'Creator',
    tagline: 'Local video transcription and subtitle translation with OpenAI Whisper and HunyuanMT.',
    summary:
      'Pairs OpenAI Whisper (Tiny through Large-v3-Turbo) with 7B Q4_K_M quantized Hunyuan MT Chimera over FastAPI and FFmpeg so videos can be transcribed, edited, translated, and exported as SRT privately on local hardware.',
    notes: [
      'Runs on consumer GPUs with CUDA or falls back to CPU with no external upload limits or API fees.',
      'Includes an interactive dependency installer, inline cue timing editor, live preview, and standard SRT export.',
      'Handles 90+ transcription languages through Whisper and 33+ target languages via quantized HunyuanMT.',
    ],
    results: [
      { value: '90+ langs', label: 'Whisper speech input' },
      { value: '33+ langs', label: 'HunyuanMT 7B Q4 output' },
      { value: '~7.4 GB', label: 'Large-v3-turbo VRAM budget' },
    ],
    stack: 'Python · FastAPI · OpenAI Whisper · HunyuanMT · React · FFmpeg',
    tags: ['Python', 'Whisper', 'HunyuanMT', 'FFmpeg'],
    period: 'Jan 2026',
    year: '2026',
    previewDark: '/media/previews/auto-caption-dark.png',
    previewLight: '/media/previews/auto-caption-light.png',
    previewAlt: 'AutoCaption Whisper and HunyuanMT video subtitle studio',
    liveDemoLabel: 'Switch Whisper sizes and output languages to inspect memory footprint and SRT cues',
    designColor: '#76bea8',
    designColorLight: '#21735c',
    particleShape: 'caption',
    githubUrl: 'https://github.com/SOUP0821/auto-caption',
    metric: '90+ languages · Local 7B Q4_K_M',
  },
  {
    id: 'options-desk',
    slug: 'options-desk',
    short: 'Options Desk',
    name: 'Options Desk',
    category: 'Quant & Data',
    role: 'Creator',
    tagline: 'Black-Scholes-Merton pricer, live SPX volatility smile solver, and fixed-split SPY backtest.',
    summary:
      'Prices European options with analytical Greeks and Brent implied volatility inversion checked four ways: Hull textbook examples, central finite differences, PyTorch autograd (1e-14 max error), and 200k-path antithetic Monte Carlo across 31 pytest checks.',
    notes: [
      'Solved implied volatility for 58 of 59 live SPX 23 Oct 2026 quotes (spot 7,623.68, 31 DTE) with a 0.22-point median call/put spread at matching strikes.',
      'Inverting the 7625 ATM call (144.40 last) yields 15.05% IV with 1e-13 round-trip residual; 300k-path Monte Carlo prices it at 144.25 (SE 0.27).',
      'Fixed-split SPY logistic backtest (fit to 2014, tuned 2015-2018, scored once on 2019-2026) returned 17.12% CAGR vs 17.03% buy-and-hold at 1 bp and 16.65% at 5 bp, showing no reliable edge.',
    ],
    results: [
      { value: '31 / 31', label: 'Pytest numerical checks' },
      { value: '58 / 59', label: 'SPX quotes inverted' },
      { value: '1e-14', label: 'Max autograd Greek error' },
    ],
    stack: 'Python · NumPy · SciPy · PyTorch · pandas · scikit-learn',
    tags: ['Python', 'PyTorch', 'SciPy', 'Quant'],
    period: 'Oct 2026',
    year: '2026',
    previewDark: '/media/previews/options-desk-dark.png',
    previewLight: '/media/previews/options-desk-light.png',
    previewAlt: 'Options Desk analytical pricer and live SPX implied volatility smile plot',
    liveDemoLabel: 'Adjust spot, strike, vol, and DTE live, inspect the SPX IV smile, or compare 1 bp vs 5 bp',
    designColor: '#7ea8dc',
    designColorLight: '#2b5d9e',
    particleShape: 'options',
    githubUrl: 'https://github.com/SOUP0821/options-desk',
    metric: '31 tests · 58/59 SPX quotes solved',
  },
  {
    id: 'kalshi-nlp',
    slug: 'kalshi-nlp',
    short: 'Kalshi NLP',
    name: 'NLP Prediction Market Analysis',
    category: 'Quant & Data',
    role: 'Co-author (4-person team)',
    tagline: 'View-weighted FinBERT and Naive Bayes sentiment tested against 11 Kalshi markets.',
    summary:
      'Co-built a pipeline that scores news and social posts with FinBERT and a Naive Bayes baseline, weights scores by view count, and aligns them against Kalshi contract probabilities across 12-hour windows.',
    notes: [
      'Tested lag correlations from -24h to +24h across 11 Kalshi contracts to check whether public mood leads or follows price.',
      'Sentiment trailed market repricing in 7 of 11 markets, with directional accuracy averaging 43% for FinBERT and 48% for Naive Bayes.',
      'Documented the null result: public social sentiment mostly reacts after prediction markets already move.',
    ],
    results: [
      { value: '11 markets', label: 'Kalshi contracts tested' },
      { value: '7 / 11', label: 'Markets where mood trailed' },
      { value: '48% vs 43%', label: 'Naive Bayes vs FinBERT' },
    ],
    stack: 'Python · pandas · FinBERT · Naive Bayes · Kalshi Data',
    tags: ['Python', 'FinBERT', 'NLP', 'Time Series'],
    period: 'Apr 2026',
    year: '2026',
    previewDark: '/media/previews/kalshi-nlp-dark.png',
    previewLight: '/media/previews/kalshi-nlp-light.png',
    previewAlt: 'Kalshi NLP lead-lag alignment plot comparing contract prices and FinBERT sentiment',
    liveDemoLabel: 'Shift lag windows (-2 to +2) and switch between FinBERT and Naive Bayes',
    designColor: '#d6b16e',
    designColorLight: '#966b19',
    particleShape: 'kalshi',
    githubUrl: 'https://github.com/SOUP0821/nlp-prediction-markets',
    metric: '11 Kalshi markets · 12h windows',
  },
  {
    id: 'proximity',
    slug: 'proximity',
    short: 'Proximity',
    name: 'Proximity',
    category: 'Mobile & 3D',
    role: 'Creator',
    tagline: 'Privacy-first peer radar app in Expo and React Native with a brass 3D compass and BLE fallback.',
    summary:
      'Mobile app for shareable friend circles with Live, Fuzzy, and Ghost privacy modes, a magnetometer-driven 3D compass instrument with four faces (Night field, Harbor, Ember, Moss), QR circle invites, and offline Bluetooth proximity fallback when cell service drops.',
    notes: [
      'Built with Expo Router, React Native, TypeScript, Supabase Realtime, Expo Location, Expo Sensors, and haptics.',
      'Includes seven dedicated test suites for haversine geometry, altitude math, location integrity, invite links, and unit formatting.',
      'Adapts UI feel per platform: translucent blurred HUD chrome on iOS and elevated crisp surfaces on Android.',
    ],
    results: [
      { value: '7 suites', label: 'Geo, altitude & link tests' },
      { value: '4 faces', label: 'Night, Harbor, Ember, Moss' },
      { value: 'BLE + GPS', label: 'Offline proximity fallback' },
    ],
    stack: 'Expo · React Native · TypeScript · Supabase · Three.js · Bluetooth',
    tags: ['Expo', 'React Native', 'TypeScript', 'Three.js'],
    period: 'Aug 2026 - Present',
    year: '2026',
    previewDark: '/media/previews/proximity-dark.png',
    previewLight: '/media/previews/proximity-light.png',
    previewAlt: 'Proximity Night Field 3D brass compass and offline Bluetooth circle radar screens',
    liveDemoLabel: 'Rotate heading and toggle between GPS online and offline BLE fallback',
    designColor: '#e4b84a',
    designColorLight: '#b5841f',
    particleShape: 'proximity',
    metric: '3D compass · Offline BLE proximity',
  },
];

export const ARCHIVE_REPOS: ArchiveRepo[] = [
  {
    title: 'Cam Ask',
    summary: 'ESP32-S3 Wi-Fi camera firmware (PlatformIO) paired with a SwiftUI iOS 18 Lock Screen widget that sends frames to vision models',
    href: 'https://github.com/SOUP0821',
    external: true,
    year: '2026',
    stack: 'ESP32-S3 · C++ · SwiftUI',
  },
  {
    title: 'Pathwalk',
    summary: 'OpenStreetMap walking-route simulator in Python and Windows WebView2 with system tray mode and iOS developer location streaming',
    href: 'https://github.com/SOUP0821',
    external: true,
    year: '2026',
    stack: 'Python · WebView2 · OSM',
  },
  {
    title: 'LLM Abliteration & GGUF Quantization',
    summary: 'Activation orthogonalization in PyTorch and GGUF Q4_K_M / Q6_K compression for consumer GPUs',
    href: '/resume?track=swe',
    external: false,
    year: '2025',
    stack: 'PyTorch · HuggingFace · GGUF',
  },
  {
    title: 'SOUP0821/Pinch-Extension',
    summary: 'Python scraper and visual image-search extension comparing product prices across retail sites',
    href: 'https://github.com/SOUP0821/Pinch-Extension',
    external: true,
    year: '2025',
    stack: 'Python · Chrome Extension',
  },
  {
    title: 'SOUP0821/IA',
    summary: 'Java floor-plan visualization software built for Computer Science Internal Assessment',
    href: 'https://github.com/SOUP0821/IA',
    external: true,
    year: '2024',
    stack: 'Java',
  },
  {
    title: 'SOUP0821/School-Programs',
    summary: 'Coursework implementations across algorithms, data structures, and statistical modeling',
    href: 'https://github.com/SOUP0821/School-Programs',
    external: true,
    year: '2024',
    stack: 'Java · Python · C',
  },
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    id: 'exp-voya',
    role: 'Software Engineering Intern, Workplace Innovation & Technology Engineering (WITE)',
    org: 'Voya Financial',
    period: 'Jun 2026 - Aug 2026',
    location: 'Remote',
    summary:
      'Triaged internal user issues, ran pre-release QA across partner team apps, evaluated enterprise AI platforms hands-on, and built an Architecture Review Board pitch deck.',
    bullets: [
      'Triaged and resolved technical issues for internal users, tracing root causes and escalating defects to engineers.',
      'Tested applications built by our team and partner teams, logging bugs and verifying fixes before release.',
      'Evaluated enterprise AI platforms hands-on to judge whether adopting them delivered real value for the team.',
      'Created a finished pitch deck for an Architecture Review Board (ARB) presentation on a proposed product.',
    ],
  },
  {
    id: 'exp-callcare',
    role: 'Software Engineering Intern',
    org: 'CallCare24',
    period: 'Jun 2023 - Aug 2023',
    location: 'Remote',
    summary:
      'Built Python predictive models for appointment scheduling and patient CarePlans, and maintained Node.js, MongoDB, and Postman API workflows.',
    bullets: [
      'Developed Python predictive models for appointment scheduling and automated patient CarePlans.',
      'Managed backend database connectivity and API testing with Node.js, MongoDB, and Postman.',
    ],
  },
  {
    id: 'exp-erudex',
    role: 'Data Analytics Intern',
    org: 'Erudex',
    period: 'Jun 2022 - Aug 2022',
    location: 'Remote',
    summary:
      'Built Tableau engagement dashboards and automated statistical validation and preprocessing pipelines in R and Python.',
    bullets: [
      'Created Tableau dashboards to visualize user engagement trends and platform usage metrics.',
      'Used R and Python to validate statistical trends and automate data preprocessing pipelines.',
    ],
  },
  {
    id: 'exp-uw',
    role: 'B.S. in Data Science, Certificate in Computer Sciences',
    org: 'University of Wisconsin-Madison',
    period: '2023 - May 2027',
    location: 'UW-Madison',
    summary:
      'Coursework in Neural Networks, Computer Graphics, Machine Organization, Data Structures, Data Science Modeling, Probability, and Linear Algebra.',
    bullets: [
      'Core coursework: Neural Networks, Computer Graphics, Machine Organization, Data Structures, Data Science Modeling.',
      'Quantitative foundations: Discrete Mathematics (Probability) and Linear Algebra.',
    ],
  },
];

export const CERTIFICATIONS = [
  { name: 'PCAP - Certified Associate in Python Programming', issuer: 'OpenEDG Python Institute' },
  { name: 'Oracle Certified Associate, Java SE Programmer', issuer: 'Oracle' },
  { name: 'Machine Learning & Generative AI Completion', issuer: 'Google Skills / DeepMind' },
];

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
