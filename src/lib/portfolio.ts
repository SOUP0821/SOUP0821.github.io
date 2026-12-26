export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectCapture {
  src: string;
  alt: string;
  caption: string;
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
  gallery?: ProjectCapture[];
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
  openResumeTrack?: 'swe' | 'quant' | 'ds';
}

export interface TimelineItem {
  id: string;
  short: string;
  kind: 'internship' | 'education';
  role: string;
  org: string;
  period: string;
  year: string;
  location: string;
  focus: string;
  stack: string;
  tags: string[];
  summary: string;
  bullets: string[];
  results: ProjectMetric[];
  designColor: string;
  designColorLight: string;
  particleShape: 'voya' | 'callcare' | 'erudex';
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ResumeTrack {
  id: 'swe' | 'quant' | 'ds';
  label: string;
  coursework: string;
  skills: { group: string; val: string }[];
  experience: {
    org: string;
    location: string;
    role: string;
    period: string;
    bullets: string[];
  }[];
  projects: {
    name: string;
    period: string;
    stack: string;
    bullets: string[];
  }[];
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
      'Detects dialogue bubbles, floating text, and signs with YOLOv8m and RT-DETR (comic-hybrid), refined to tight line polygons by PP-OCRv5 DB.',
      'Reads text with manga-ocr (JA) and PaddleOCR (KO/ZH/EN), then translates locally with Hunyuan-MT (1.8B / 7B Q4_K_M via Ollama) and Chrome Translator API in Lite mode.',
      'Removes source text with LaMa Manga ONNX (0.49 std residual) or optional FLUX.2 Klein 4B diffusion (OpenCV Telea fallback), plus perspective lettering and a per-series SQLite glossary.',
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
    gallery: [
      {
        src: '/media/surface-reader.png',
        alt: 'RawT built-in chapter reader and extension sync screen',
        caption: 'RawT Reader mode for importing chapters and syncing with the Chrome extension',
      },
      {
        src: '/media/rawt-perspective.png',
        alt: 'RawT local perspective sign cleanup comparing OpenCV Telea, Manga LaMa, and Carve LaMa',
        caption: 'Perspective sign cleanup and lettering comparison on a raw Korean street sign',
      },
    ],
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
    openResumeTrack: 'swe',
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

export const WORK_EXPERIENCES: TimelineItem[] = [
  {
    id: 'exp-voya',
    short: 'Voya Financial',
    kind: 'internship',
    role: 'Software Engineering Intern, Workplace Innovation & Technology Engineering (WITE)',
    org: 'Voya Financial',
    period: 'Jun 2026 - Aug 2026',
    year: '2026',
    location: 'Remote',
    focus: 'Issue triage, release QA, enterprise AI evaluation, and ARB product pitch',
    stack: 'Root-cause triage · Release QA · Enterprise AI evaluation · ARB architecture',
    tags: ['Issue Triage', 'Release QA', 'Enterprise AI', 'Architecture Review'],
    summary:
      'Triaged internal user issues, ran pre-release QA across partner team apps, evaluated enterprise AI platforms hands-on, and built an Architecture Review Board pitch deck.',
    bullets: [
      'Triaged and resolved technical issues for internal users, tracing root causes and escalating defects to engineers.',
      'Tested applications built by our team and partner teams, logging bugs and verifying fixes before release.',
      'Evaluated enterprise AI platforms hands-on to judge whether adopting them delivered real value for the team.',
      'Created a finished pitch deck for an Architecture Review Board (ARB) presentation on a proposed product.',
    ],
    results: [
      { value: 'WITE Team', label: 'Workplace Innovation & Tech' },
      { value: 'Pre-release', label: 'Cross-team QA & fixes' },
      { value: 'ARB Pitch', label: 'Architecture Review deck' },
    ],
    designColor: '#8aaee0',
    designColorLight: '#2e5d9c',
    particleShape: 'voya',
  },
  {
    id: 'exp-callcare',
    short: 'CallCare24',
    kind: 'internship',
    role: 'Software Engineering Intern',
    org: 'CallCare24',
    period: 'Jun 2023 - Aug 2023',
    year: '2023',
    location: 'Remote',
    focus: 'Python scheduling models, automated CarePlans, and Node.js / MongoDB APIs',
    stack: 'Python · Node.js · MongoDB · Postman · Predictive Modeling',
    tags: ['Python', 'Node.js', 'MongoDB', 'Postman'],
    summary:
      'Built Python predictive models for appointment scheduling and patient CarePlans, and maintained Node.js, MongoDB, and Postman API workflows.',
    bullets: [
      'Developed Python predictive models for appointment scheduling and automated patient CarePlans.',
      'Managed backend database connectivity and API testing with Node.js, MongoDB, and Postman.',
    ],
    results: [
      { value: 'Python ML', label: 'Appointment & CarePlan modeling' },
      { value: 'Node + Mongo', label: 'Backend connectivity & persistence' },
      { value: 'Postman QA', label: 'End-to-end API endpoint testing' },
    ],
    designColor: '#76bea8',
    designColorLight: '#21735c',
    particleShape: 'callcare',
  },
  {
    id: 'exp-erudex',
    short: 'Erudex',
    kind: 'internship',
    role: 'Data Analytics Intern',
    org: 'Erudex',
    period: 'Jun 2022 - Aug 2022',
    year: '2022',
    location: 'Remote',
    focus: 'Tableau engagement dashboards and automated R / Python preprocessing pipelines',
    stack: 'R · Python · Tableau · Statistical Validation · ETL',
    tags: ['R', 'Python', 'Tableau', 'Data Pipelines'],
    summary:
      'Built Tableau engagement dashboards and automated statistical validation and preprocessing pipelines in R and Python.',
    bullets: [
      'Created Tableau dashboards to visualize user engagement trends and platform usage metrics.',
      'Used R and Python to validate statistical trends and automate data preprocessing pipelines.',
    ],
    results: [
      { value: 'Tableau', label: 'Engagement & usage dashboards' },
      { value: 'R & Python', label: 'Statistical validation scripts' },
      { value: 'Automated', label: 'Data preprocessing pipelines' },
    ],
    designColor: '#d6b16e',
    designColorLight: '#966b19',
    particleShape: 'erudex',
  },
];

export const EDUCATION_ITEM: TimelineItem = {
  id: 'exp-uw',
  short: 'UW-Madison',
  kind: 'education',
  role: 'B.S. in Data Science, Certificate in Computer Sciences',
  org: 'University of Wisconsin-Madison',
  period: '2023 - May 2027',
  year: '2027',
  location: 'UW-Madison',
  focus: 'Neural Networks, Computer Graphics, Machine Organization, Probability, Linear Algebra',
  stack: 'Data Science · Computer Sciences Certificate',
  tags: ['Neural Networks', 'Computer Graphics', 'Machine Organization', 'Probability'],
  summary:
    'Coursework in Neural Networks, Computer Graphics, Machine Organization, Data Structures, Data Science Modeling, Probability, and Linear Algebra.',
  bullets: [
    'Core coursework: Neural Networks, Computer Graphics, Machine Organization, Data Structures, Data Science Modeling.',
    'Quantitative foundations: Discrete Mathematics (Probability) and Linear Algebra.',
  ],
  results: [
    { value: 'B.S.', label: 'Data Science major' },
    { value: 'CS Cert', label: 'Computer Sciences certificate' },
    { value: 'May 2027', label: 'Expected graduation' },
  ],
  designColor: '#b8c4d9',
  designColorLight: '#36465e',
  particleShape: 'voya',
};

export const EXPERIENCE_TIMELINE: TimelineItem[] = [...WORK_EXPERIENCES, EDUCATION_ITEM];

export const CERTIFICATIONS = [
  { name: 'PCAP - Certified Associate in Python Programming', issuer: 'OpenEDG Python Institute' },
  { name: 'Oracle Certified Associate, Java SE Programmer', issuer: 'Oracle' },
  { name: 'Machine Learning & Generative AI Completion', issuer: 'Google Skills / DeepMind' },
];

export const RESUME_TRACKS: ResumeTrack[] = [
  {
    id: 'swe',
    label: 'Software Engineering',
    coursework: 'Neural Networks, Computer Graphics, Data Structures, Machine Organization, Data Science Modeling',
    skills: [
      { group: 'Languages', val: 'Python, Java, C/C++, Rust, TypeScript, JavaScript, SQL, Bash' },
      { group: 'Frameworks & Libraries', val: 'React, Next.js, Expo, Node.js, Three.js, PyTorch' },
      { group: 'Tools & Technologies', val: 'Linux, Git, Model Quantization & Abliteration, ComfyUI, Figma, Tableau' },
    ],
    experience: [
      {
        org: 'Voya Financial',
        location: 'Remote',
        role: 'Software Engineering Intern, Workplace Innovation & Technology Engineering (WITE)',
        period: 'Jun 2026 - Aug 2026',
        bullets: [
          'Triaged and resolved technical issues for internal users, tracing root causes and escalating defects to engineers.',
          'Tested applications built by our team and partner teams, logging bugs and verifying fixes before release.',
          'Tested enterprise AI platforms hands-on to judge whether adopting them was worth it for the team.',
          'Created a finished pitch deck for an Architecture Review Board (ARB) presentation on a proposed product.',
        ],
      },
      {
        org: 'CallCare24',
        location: 'Remote',
        role: 'Software Engineering Intern',
        period: 'Jun 2023 - Aug 2023',
        bullets: [
          'Developed Python based predictive models for appointment scheduling and automated patient CarePlans.',
          'Managed backend database connectivity and API testing utilizing Node.js, MongoDB, and Postman.',
        ],
      },
    ],
    projects: [
      {
        name: 'Manhwa Translation Tool (RawT)',
        period: 'May 2026 - Present',
        stack: 'Rust, Chrome Extension, OCR, LLMs, Inpainting',
        bullets: [
          'Built a tool that translates manhwa pages end to end using YOLOv8m + RT-DETR detection, PP-OCRv5, manga-ocr / PaddleOCR, and local Hunyuan-MT (1.8B / 7B Q4_K_M) or Chrome Translator API.',
          'Removed original text with LaMa Manga ONNX (optional FLUX.2 Klein 4B) or local image models with LoRAs, then fit the translation back with color and highlighting, plus a built-in reader and brush editor.',
          'Rewrote the project in Rust and added a Chrome extension that replaces pages on any website with the translation, or opens them in the app if it is installed.',
        ],
      },
      {
        name: 'LLM Optimization: Abliteration & Quantization',
        period: 'Nov 2025',
        stack: 'Python, PyTorch, HuggingFace',
        bullets: [
          'Used abliteration techniques to modify the behavior of Large Language Models and reduce refusals.',
          'Applied quantization (GGUF) to compress higher parameter models for efficient execution on consumer hardware.',
        ],
      },
      {
        name: 'Group Location Tracker',
        period: 'Aug 2026 - Present',
        stack: 'Expo, React, TypeScript, Three.js, Node.js, SQL',
        bullets: [
          'Building an app where users create and share groups, see each other\'s locations, and head to a shared destination using a 3D compass.',
          'Adding Bluetooth proximity so group members can find each other without cell signal.',
        ],
      },
      {
        name: 'Local Auto-Subtitle Generator',
        period: 'Jan 2026',
        stack: 'Python, OpenAI Whisper, HunyuanMT',
        bullets: [
          'Developed a local tool that generates and translates video captions automatically, keeping data private with no usage limits and running on lower end devices.',
          'Integrated OpenAI\'s Whisper for speech-to-text and HunyuanMT for fast local translation into multiple languages.',
        ],
      },
    ],
  },
  {
    id: 'quant',
    label: 'Quantitative Research',
    coursework: 'Discrete Mathematics (probability), Linear Algebra (in progress), Data Science Modeling, Neural Networks, Data Structures',
    skills: [
      { group: 'Languages', val: 'Python, SQL, R, Java, C/C++, Rust, TypeScript, JavaScript' },
      { group: 'Libraries', val: 'pandas, NumPy, SciPy, scikit-learn, PyTorch' },
      { group: 'Tools & Technologies', val: 'Linux, Git, Tableau' },
    ],
    experience: [
      {
        org: 'Voya Financial',
        location: 'Remote',
        role: 'Software Engineering Intern, Workplace Innovation & Technology Engineering (WITE)',
        period: 'Jun 2026 - Aug 2026',
        bullets: [
          'Triaged and resolved technical issues for internal users, tracing root causes and escalating defects to engineers.',
          'Tested applications built by our team and partner teams, logging bugs and verifying fixes before release.',
          'Tested enterprise AI platforms hands-on to judge whether adopting them was worth it for the team.',
          'Created a finished pitch deck for an Architecture Review Board (ARB) presentation on a proposed product.',
        ],
      },
      {
        org: 'CallCare24',
        location: 'Remote',
        role: 'Software Engineering Intern',
        period: 'Jun 2023 - Aug 2023',
        bullets: [
          'Developed Python based predictive models for appointment scheduling and automated patient CarePlans.',
          'Managed backend database connectivity and API testing utilizing Node.js, MongoDB, and Postman.',
        ],
      },
      {
        org: 'Erudex',
        location: 'Remote',
        role: 'Data Analytics Intern',
        period: 'Jun 2022 - Aug 2022',
        bullets: [
          'Created Tableau dashboards to visualize user engagement trends and platform usage metrics.',
          'Utilized R and Python to validate statistical trends and automate data preprocessing pipelines.',
        ],
      },
    ],
    projects: [
      {
        name: 'Options Desk: Pricer & Backtest',
        period: 'Oct 2026',
        stack: 'Python, NumPy, SciPy, PyTorch, pandas, scikit-learn',
        bullets: [
          'Built a Black-Scholes pricer for European options with Greeks and implied volatility, validated against textbook prices, finite differences, PyTorch autograd, and Monte Carlo (31 tests).',
          'Solved implied volatility for 58 of 59 SPX option quotes on a live chain, with call and put volatilities at the same strike differing by a median of 0.22 points.',
          'Backtested a SPY logistic regression signal on a fixed split (fit to 2014, tuned 2015-2018, scored once on 2019-2026) with turnover costs: 17.1% CAGR vs. 17.0% for buy-and-hold at 1 bp and 16.7% at 5 bp, so no reliable edge.',
        ],
      },
      {
        name: 'NLP Prediction Market Analysis',
        period: 'Apr 2026',
        stack: 'Python, pandas, FinBERT, Naive Bayes',
        bullets: [
          'Co-built a team pipeline (4 students) that scores news and social posts with FinBERT and a Naive Bayes baseline, weights them by view count, and aligns them with Kalshi market prices in 12-hour windows.',
          'Evaluated 11 Kalshi markets with directional accuracy and lead-lag analysis: sentiment mostly trailed price (7 of 11) and accuracy averaged about 43% (FinBERT) and 48% (Naive Bayes), with no reliable edge.',
        ],
      },
      {
        name: 'Manhwa Translation Tool (RawT)',
        period: 'May 2026 - Present',
        stack: 'Rust, Chrome Extension, OCR, LLMs, Inpainting',
        bullets: [
          'Built a tool that translates manhwa pages end to end using YOLOv8m + RT-DETR detection, PP-OCRv5, manga-ocr / PaddleOCR, Hunyuan-MT (1.8B / 7B Q4_K_M), and LaMa Manga ONNX cleanup.',
          'Rewrote it in Rust with a Chrome extension that replaces pages on any website with the translation.',
        ],
      },
    ],
  },
  {
    id: 'ds',
    label: 'Data Science & ML',
    coursework: 'Neural Networks, Data Science Modeling, Discrete Mathematics (probability), Linear Algebra (in progress), Data Structures',
    skills: [
      { group: 'Languages', val: 'Python, SQL, R, Rust, C/C++, TypeScript, Java, Bash' },
      { group: 'ML & AI', val: 'PyTorch, scikit-learn, ONNX Runtime, HuggingFace, YOLOv8m, RT-DETR, LaMa, Whisper, Hunyuan-MT, FinBERT' },
      { group: 'Data & Tools', val: 'pandas, NumPy, SciPy, Quantization (GGUF) & Abliteration, ComfyUI, Tableau, Linux, Git' },
    ],
    experience: [
      {
        org: 'Voya Financial',
        location: 'Remote',
        role: 'Software Engineering Intern, Workplace Innovation & Technology Engineering (WITE)',
        period: 'Jun 2026 - Aug 2026',
        bullets: [
          'Triaged and resolved technical issues for internal users, tracing root causes and escalating defects to engineers.',
          'Tested applications built by our team and partner teams, logging bugs and verifying fixes before release.',
          'Tested enterprise AI platforms hands-on to judge whether adopting them was worth it for the team.',
          'Created a finished pitch deck for an Architecture Review Board (ARB) presentation on a proposed product.',
        ],
      },
      {
        org: 'CallCare24',
        location: 'Remote',
        role: 'Software Engineering Intern',
        period: 'Jun 2023 - Aug 2023',
        bullets: [
          'Developed Python based predictive models for appointment scheduling and automated patient CarePlans.',
          'Managed backend database connectivity and API testing utilizing Node.js, MongoDB, and Postman.',
        ],
      },
      {
        org: 'Erudex',
        location: 'Remote',
        role: 'Data Analytics Intern',
        period: 'Jun 2022 - Aug 2022',
        bullets: [
          'Created Tableau dashboards to visualize user engagement trends and platform usage metrics.',
          'Utilized R and Python to validate statistical trends and automate data preprocessing pipelines.',
        ],
      },
    ],
    projects: [
      {
        name: 'Manhwa Translation Tool (RawT)',
        period: 'May 2026 - Present',
        stack: 'PyTorch, ONNX, YOLOv8m, RT-DETR, LaMa, Hunyuan-MT',
        bullets: [
          'Built a local CV/NLP pipeline using YOLOv8m + RT-DETR detection, PP-OCRv5, manga-ocr / PaddleOCR, and local Hunyuan-MT (1.8B / 7B Q4_K_M) for context-aware translation.',
          'Removed source lettering with LaMa Manga ONNX (0.49 std residual) and optional FLUX.2 Klein 4B diffusion, then re-typeset translated text in perspective.',
        ],
      },
      {
        name: 'NLP Prediction Market Analysis',
        period: 'Apr 2026',
        stack: 'Python, pandas, FinBERT, Naive Bayes',
        bullets: [
          'Co-built a team pipeline (4 students) scoring news and social posts with FinBERT and Naive Bayes, weighted by view count across 11 Kalshi markets in 12-hour windows.',
          'Evaluated directional accuracy (43% FinBERT, 48% Naive Bayes) and lead-lag correlation, finding sentiment trailed price in 7 of 11 markets.',
        ],
      },
      {
        name: 'LLM Optimization: Abliteration & Quantization',
        period: 'Nov 2025',
        stack: 'Python, PyTorch, HuggingFace, GGUF',
        bullets: [
          'Used activation orthogonalization (abliteration) to modify Large Language Model behavior and reduce refusals.',
          'Applied GGUF quantization (Q4_K_M / Q6_K) to compress higher parameter models for local consumer-GPU inference.',
        ],
      },
      {
        name: 'Local Auto-Subtitle Generator',
        period: 'Jan 2026',
        stack: 'Python, OpenAI Whisper, Hunyuan-MT',
        bullets: [
          'Integrated OpenAI Whisper (90+ source languages) with quantized 7B Q4_K_M Hunyuan-MT (33+ target languages) for private local transcription and SRT export.',
        ],
      },
    ],
  },
];
