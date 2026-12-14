export interface TravelStop {
  id: string;
  name: string;
  kind: 'State' | 'Union Territory';
  region: string;
  accent: string;
  marker: {x: number; y: number};
  labelOffset: {x: number; y: number};
  polygon: string;
  note: string;
}

export interface TechItem {
  name: string;
  category: 'Backend & APIs' | 'AI & Agents' | 'Databases & Infra' | 'Frontend & BaaS';
  accent: 'lime' | 'pink' | 'orange' | 'blue';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  url: string | null;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  accentColor: string;
  gradientClass: string;
  motif: 'sql' | 'cache' | 'fit' | 'track' | 'campus' | 'clock' | 'lighthouse' | 'navratri';
}

export interface GrowthTheme {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  glow: string;
  promptQuestion: string;
}

export const TRAVEL_STOPS: TravelStop[] = [
  {
    id: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    kind: 'State',
    region: 'Western Himalayas',
    accent: '#2E7DFF',
    marker: {x: 182, y: 117},
    labelOffset: {x: -14, y: -16},
    polygon: '164,93 190,87 214,107 212,127 192,143 164,127 154,107',
    note: 'High-altitude passes, pine valleys, and crisp mountain air.',
  },
  {
    id: 'uttarakhand',
    name: 'Uttarakhand',
    kind: 'State',
    region: 'Garhwal & Kumaon',
    accent: '#C8FF00',
    marker: {x: 209, y: 147},
    labelOffset: {x: 16, y: -10},
    polygon: '209,123 233,129 254,145 237,174 216,176 194,156 190,141',
    note: 'River foothills, quiet trails, and Himalayan horizons.',
  },
  {
    id: 'delhi',
    name: 'Delhi',
    kind: 'Union Territory',
    region: 'National Capital Territory',
    accent: '#FF2D8D',
    marker: {x: 182, y: 179},
    labelOffset: {x: 16, y: -6},
    polygon: '176,174 188,174 189,184 176,184',
    note: 'Fast-moving crossroads of heritage, transit, and late-night conversations.',
  },
  {
    id: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    kind: 'State',
    region: 'Indo-Gangetic Plains',
    accent: '#FF6B2B',
    marker: {x: 252, y: 215},
    labelOffset: {x: 14, y: -10},
    polygon: '190,143 201,156 231,176 288,200 320,228 299,273 273,255 205,269 196,216 184,182 182,166',
    note: 'Timeless riverbanks, historic cities, and deep cultural roots.',
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    kind: 'State',
    region: 'Northwestern India',
    accent: '#FF2D8D',
    marker: {x: 156, y: 214},
    labelOffset: {x: -16, y: -12},
    polygon: '120,150 141,160 171,188 199,216 175,269 130,291 90,263 53,238 38,214 75,188',
    note: 'Sandstone forts, desert highways, and golden twilight skies.',
  },
  {
    id: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    kind: 'State',
    region: 'Central India',
    accent: '#2E7DFF',
    marker: {x: 186, y: 288},
    labelOffset: {x: 14, y: 14},
    polygon: '201,216 209,238 231,248 286,263 269,301 244,325 164,327 126,311 137,263 173,236',
    note: 'Lakes, plateau roads, and the geographic heart of the country.',
  },
  {
    id: 'gujarat',
    name: 'Gujarat',
    kind: 'State',
    region: 'Western Coast',
    accent: '#C8FF00',
    marker: {x: 96, y: 293},
    labelOffset: {x: -18, y: 16},
    polygon: '62,265 94,261 130,297 117,341 102,349 96,319 86,317 55,335 26,309 51,295 13,277',
    note: 'Vibrant coastlines, festive nights, and unmistakable western warmth.',
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    kind: 'State',
    region: 'Deccan & Konkan',
    accent: '#FF6B2B',
    marker: {x: 118, y: 374},
    labelOffset: {x: 16, y: 14},
    polygon: '100,349 128,315 188,325 246,323 243,376 175,408 117,440 107,404 100,372',
    note: 'Monsoon hills, coastal energy, and nonstop momentum.',
  },
];

// Accurate equirectangular-projected silhouette of India (lon 68..97.5, lat 6.5..37.2 -> 600x640)
export const INDIA_OUTLINE_PATH =
  'M 175 8 L 212 34 L 231 61 L 226 91 L 209 101 L 216 123 L 252 141 L 237 176 L 291 202 L 348 222 L 387 218 L 397 190 L 402 210 L 419 214 L 453 196 L 489 182 L 532 168 L 562 192 L 521 228 L 509 263 L 478 313 L 451 293 L 451 248 L 421 232 L 393 218 L 389 253 L 404 309 L 384 321 L 344 358 L 297 400 L 256 436 L 237 465 L 241 493 L 222 570 L 189 594 L 164 558 L 137 497 L 118 446 L 109 414 L 100 374 L 100 345 L 88 319 L 55 335 L 26 309 L 13 277 L 53 238 L 38 214 L 56 196 L 113 154 L 120 143 L 133 119 L 147 105 L 118 61 L 113 20 Z';

export const TECH_STACK: TechItem[] = [
  {name: 'Python', category: 'Backend & APIs', accent: 'lime'},
  {name: 'FastAPI', category: 'Backend & APIs', accent: 'blue'},
  {name: 'Django', category: 'Backend & APIs', accent: 'pink'},
  {name: 'Flask', category: 'Backend & APIs', accent: 'orange'},
  {name: 'REST APIs', category: 'Backend & APIs', accent: 'lime'},
  {name: 'MongoDB', category: 'Databases & Infra', accent: 'lime'},
  {name: 'MySQL', category: 'Databases & Infra', accent: 'blue'},
  {name: 'PostgreSQL', category: 'Databases & Infra', accent: 'blue'},
  {name: 'Redis', category: 'Databases & Infra', accent: 'pink'},
  {name: 'AWS', category: 'Databases & Infra', accent: 'orange'},
  {name: 'Docker', category: 'Databases & Infra', accent: 'blue'},
  {name: 'Celery', category: 'Databases & Infra', accent: 'lime'},
  {name: 'LangChain', category: 'AI & Agents', accent: 'pink'},
  {name: 'LangGraph', category: 'AI & Agents', accent: 'orange'},
  {name: 'RAG', category: 'AI & Agents', accent: 'lime'},
  {name: 'Agentic AI', category: 'AI & Agents', accent: 'pink'},
  {name: 'Text-to-SQL', category: 'AI & Agents', accent: 'blue'},
  {name: 'Gemini API', category: 'AI & Agents', accent: 'blue'},
  {name: 'OpenAI API', category: 'AI & Agents', accent: 'lime'},
  {name: 'SQLAlchemy', category: 'Backend & APIs', accent: 'orange'},
  {name: 'SQLGlot', category: 'AI & Agents', accent: 'orange'},
  {name: 'ChromaDB', category: 'Databases & Infra', accent: 'pink'},
  {name: 'React', category: 'Frontend & BaaS', accent: 'blue'},
  {name: 'Supabase', category: 'Frontend & BaaS', accent: 'lime'},
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agentic-rag-text-to-sql',
    index: '01',
    title: 'Agentic RAG Text-to-SQL Analytics',
    url: null,
    category: 'Agentic AI · Analytics Engine',
    description:
      'An autonomous natural-language analytics workflow that retrieves schema context, validates dialects with AST parsing, and turns plain questions into verifiable SQL insights.',
    highlights: [
      'Multi-step agent graph with schema-aware retrieval',
      'Dialect validation and safety checks before execution',
      'Interactive natural-language to chart & table synthesis',
    ],
    stack: ['LangGraph', 'Agentic AI', 'Text-to-SQL', 'SQLGlot', 'SQLAlchemy', 'FastAPI'],
    accentColor: '#C8FF00',
    gradientClass: 'from-[#C8FF00]/20 via-[#2E7DFF]/15 to-[#120822]',
    motif: 'sql',
  },
  {
    id: 'rag-cache-lab',
    index: '02',
    title: 'RAG Cache Lab',
    url: 'https://rag-cache-lab-ui.onrender.com/',
    category: 'AI Systems · Semantic Caching',
    description:
      'An interactive workbench for exploring semantic caching layers, retrieval latency patterns, and vector similarity thresholds in modern RAG pipelines.',
    highlights: [
      'Visualizes cache hit vs. miss retrieval paths',
      'Explores vector embeddings and Redis-backed speedups',
      'Live interactive UI deployed for experimentation',
    ],
    stack: ['RAG', 'Redis', 'ChromaDB', 'Python', 'React'],
    accentColor: '#2E7DFF',
    gradientClass: 'from-[#2E7DFF]/25 via-[#C8FF00]/10 to-[#120822]',
    motif: 'cache',
  },
  {
    id: 'jobfit-ai',
    index: '03',
    title: 'JobFit AI',
    url: 'https://jobfit-ai.hariom-v.chatgpt.site/',
    category: 'AI Assistant · Career Clarity',
    description:
      'Evaluates role alignment by mapping skills, experience gaps, and tailored recommendations into clear, actionable guidance.',
    highlights: [
      'Structured skill-to-role matching analysis',
      'Identifies high-leverage preparation priorities',
      'Focused conversational workflow for clarity',
    ],
    stack: ['OpenAI API', 'Agentic AI', 'Prompt Architecture'],
    accentColor: '#FF2D8D',
    gradientClass: 'from-[#FF2D8D]/25 via-[#FF6B2B]/15 to-[#120822]',
    motif: 'fit',
  },
  {
    id: 'jobtrack-ai',
    index: '04',
    title: 'JobTrack AI',
    url: 'https://jobtrack-ai-hari.ai.studio/',
    category: 'Productivity · AI Tracker',
    description:
      'A streamlined intelligent tracker designed to organize applications, follow-ups, and preparation notes in one distraction-free space.',
    highlights: [
      'Clean pipeline view for active applications',
      'AI-assisted summaries and next-step prompts',
      'Fast, responsive interface built for daily momentum',
    ],
    stack: ['Gemini API', 'React', 'TypeScript'],
    accentColor: '#FF6B2B',
    gradientClass: 'from-[#FF6B2B]/25 via-[#FF2D8D]/15 to-[#120822]',
    motif: 'track',
  },
  {
    id: 'campus-club-events',
    index: '05',
    title: 'Campus Club Events Manager',
    url: 'https://build-deploy-76da5c.netlify.app/',
    category: 'Full-Stack Web · Community',
    description:
      'A centralized event coordination platform helping student clubs publish schedules, manage RSVPs, and keep campus communities synchronized.',
    highlights: [
      'Event discovery, scheduling, and registration flows',
      'Clean mobile-friendly cards for quick campus browsing',
      'Built for effortless club organizer updates',
    ],
    stack: ['React', 'REST APIs', 'Supabase'],
    accentColor: '#C8FF00',
    gradientClass: 'from-[#C8FF00]/20 via-[#FF6B2B]/15 to-[#120822]',
    motif: 'campus',
  },
  {
    id: 'stillpoint-planner',
    index: '06',
    title: 'Stillpoint Planner',
    url: 'https://varmahari.github.io/stillpoint-countdown/',
    category: 'Minimalist Tool · Focus',
    description:
      'A calm countdown and milestone planner created to anchor long-term focus and turn distant deadlines into quiet daily awareness.',
    highlights: [
      'Distraction-free countdowns for meaningful milestones',
      'Crisp typography and instant browser load',
      'Designed around stillness rather than notification noise',
    ],
    stack: ['React', 'JavaScript', 'CSS Motion'],
    accentColor: '#2E7DFF',
    gradientClass: 'from-[#2E7DFF]/25 via-[#FF2D8D]/10 to-[#120822]',
    motif: 'clock',
  },
  {
    id: 'echopoint-lighthouse',
    index: '07',
    title: 'ECHOPOINT: The Last Lighthouse',
    url: 'https://echopoint-last-lighthouse.onrender.com/',
    category: 'Interactive Experience · Storytelling',
    description:
      'An atmospheric web experience blending coastal mystery, interactive narrative choices, and evocative visual pacing.',
    highlights: [
      'Immersive story-driven exploration in the browser',
      'Moody lighting, soundscape mood, and branching beats',
      'Crafted end-to-end as a playable creative experiment',
    ],
    stack: ['React', 'Interactive Narrative', 'Web Animation'],
    accentColor: '#FF2D8D',
    gradientClass: 'from-[#FF2D8D]/25 via-[#2E7DFF]/20 to-[#120822]',
    motif: 'lighthouse',
  },
  {
    id: 'navratri-sticker-pack',
    index: '08',
    title: 'Navratri Sticker Pack',
    url: 'https://kinder-plow-95157960.figma.site/',
    category: 'Visual Design · Cultural Craft',
    description:
      'A joyful, high-energy digital sticker collection celebrating the colors, rhythm, and festive spirit of Navratri.',
    highlights: [
      'Expressive custom vector illustrations and motifs',
      'Vibrant festive palette built to share with friends',
      'Playful visual storytelling beyond pure code',
    ],
    stack: ['Figma', 'Illustration', 'Visual Identity'],
    accentColor: '#FF6B2B',
    gradientClass: 'from-[#FF6B2B]/25 via-[#C8FF00]/15 to-[#120822]',
    motif: 'navratri',
  },
];

export const GROWTH_THEMES: GrowthTheme[] = [
  {
    index: '01',
    title: 'Product thinking',
    subtitle: 'Starting from the human friction',
    description:
      'Shifting from "Can I build this feature?" to "Does this genuinely solve the moment?" — designing clearer flows, sharper defaults, and simpler experiences.',
    accent: '#C8FF00',
    glow: 'rgba(200, 255, 0, 0.22)',
    promptQuestion: 'What actually makes someone return tomorrow?',
  },
  {
    index: '02',
    title: 'End-to-end building',
    subtitle: 'From raw idea to live URL',
    description:
      'Connecting backend architecture, vector pipelines, caching layers, UI polish, and deployment into cohesive products people can open and use right away.',
    accent: '#FF2D8D',
    glow: 'rgba(255, 45, 141, 0.22)',
    promptQuestion: 'How do all the pieces feel together in the browser?',
  },
  {
    index: '03',
    title: 'Continuous learning',
    subtitle: 'Staying curious as tools evolve',
    description:
      'Treating every unfamiliar stack—agentic graphs, SQL AST parsers, or visual storytelling—as an invitation to experiment in the open and keep shipping.',
    accent: '#2E7DFF',
    glow: 'rgba(46, 125, 255, 0.22)',
    promptQuestion: 'What happens if I test this assumption today?',
  },
];
