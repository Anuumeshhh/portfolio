// Portfolio structured data — projects, Python frameworks, tech stack, and terminal output

window.PortfolioData = {
  ORBIT_NODES: [
  { name: 'Python',     ring: 'outer', icon: 'python' },
  { name: 'FastAPI',    ring: 'outer', icon: 'fastapi' },
  { name: 'JavaScript', ring: 'outer', icon: 'javascript' },
  { name: 'PHP',        ring: 'outer', icon: 'php' },
  { name: 'Django',     ring: 'outer', icon: 'django' },
  { name: 'TensorFlow', ring: 'outer', icon: 'tensorflow' },
  { name: 'Flask',      ring: 'inner', icon: 'flask' },
  { name: 'HTML5',      ring: 'inner', icon: 'html5' },
  { name: 'CSS3',       ring: 'inner', icon: 'css3' },
  { name: 'Git',        ring: 'inner', icon: 'git' },
  ],

  ABOUT_LOGOS: [
  { name: 'Python',     icon: 'python' },
  { name: 'FastAPI',    icon: 'fastapi' },
  { name: 'Flask',      icon: 'flask' },
  { name: 'Django',     icon: 'django' },
  { name: 'Pydantic',   icon: 'pydantic' },
  { name: 'SQLAlchemy', icon: 'sqlalchemy' },
  { name: 'TensorFlow', icon: 'tensorflow' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'PHP',        icon: 'php' },
  { name: 'Node.js',    icon: 'nodejs' },
  { name: 'HTML5',      icon: 'html5' },
  { name: 'CSS3',       icon: 'css3' },
  ],

  PROJECTS: [
  {
    id: 'rapidaid',
    title: 'RapidAid',
    badge: 'SOS Hackathon',
    category: 'realtime',
    categoryLabel: 'Realtime & Backend',
    summary: 'Real-time emergency dispatch application built with FastAPI, WebSockets, and Leaflet mapping for live coordinate tracking and incident updates.',
    highlights: [
      'Built FastAPI REST endpoints and WebSocket channels to stream live dispatch status.',
      'Integrated Leaflet interactive maps to plot live field coordinates in real time.',
      'Configured CORS middleware and responsive JavaScript UI for multi-client sync.',
    ],
    tags: ['FastAPI', 'WebSockets', 'Leaflet', 'Python', 'JavaScript'],
    github: 'https://github.com/Anuumeshhh/rapidaid',
  },
  {
    id: 'imposter-game',
    title: 'Guess the Imposter',
    badge: 'Multiplayer Engine',
    category: 'realtime',
    categoryLabel: 'Realtime & Full-Stack',
    summary: 'Real-time multiplayer party game with synchronized game rooms, role assignment, and turn-based word mechanics over WebSockets.',
    highlights: [
      'Architected room lobbies, role assignment, and turn phases over WebSocket channels.',
      'Built a 1,000+ word dataset supporting single- and double-imposter game modes.',
      'Paired a Python backend state loop with an interactive JavaScript client UI.',
    ],
    tags: ['Python', 'FastAPI', 'WebSockets', 'JavaScript'],
    github: 'https://github.com/Anuumeshhh/imposter-game',
  },
  {
    id: 'signal-reader',
    title: 'Signal Reader',
    badge: 'Python Utility',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    summary: 'Python-based signal reading and parsing utility focused on clean data ingestion, structured processing, and reliable backend logic.',
    highlights: [
      'Built modular Python pipelines for reading and normalizing incoming signal data.',
      'Designed clean functions for parsing and validating structured payloads.',
      'Structured repository for easy integration into larger Python services.',
    ],
    tags: ['Python', 'Data Parsing', 'Backend'],
    github: 'https://github.com/Anuumeshhh/signal-reader',
  },
  {
    id: 'callanuu',
    title: 'CallAnuu',
    badge: 'Web App',
    category: 'fullstack',
    categoryLabel: 'Interactive UI',
    summary: 'Interactive web interface built with clean HTML, CSS, and JavaScript focused on responsive layout and smooth browser interactions.',
    highlights: [
      'Crafted responsive, mobile-friendly UI components with modern CSS.',
      'Implemented interactive DOM controls and clean client-side state handling.',
      'Optimized asset loading for fast browser rendering.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Interactive UI'],
    github: 'https://github.com/Anuumeshhh/CallAnuu',
  },
  ],

  SKILLS_DATA: [
  {
    title: 'Python Ecosystem & Frameworks',
    category: 'backend',
    items: [
      { name: 'Python',              icon: 'python',     pct: 90 },
      { name: 'FastAPI',             icon: 'fastapi',    pct: 88 },
      { name: 'Flask',               icon: 'flask',      pct: 82 },
      { name: 'Pydantic',            icon: 'pydantic',   pct: 84 },
      { name: 'Django',              icon: 'django',     pct: 75 },
      { name: 'SQLAlchemy / ORM',    icon: 'sqlalchemy', pct: 76 },
      { name: 'TensorFlow',          icon: 'tensorflow', pct: 72 },
    ],
  },
  {
    title: 'Backend Services & Cross-Origin',
    category: 'backend',
    items: [
      { name: 'WebSockets',          icon: 'websocket',  pct: 86 },
      { name: 'REST APIs & CORS',    icon: 'fastapi',    pct: 86 },
      { name: 'Node.js & Express',   icon: 'nodejs',     pct: 78 },
      { name: 'PHP',                 icon: 'php',        pct: 75 },
      { name: 'MySQL / SQLite',      icon: 'mysql',      pct: 76 },
      { name: 'JSON Data Pipelines', icon: 'python',     pct: 85 },
    ],
  },
  {
    title: 'Interactive UI & Frontend',
    category: 'frontend',
    items: [
      { name: 'HTML5',                icon: 'html5',      pct: 92 },
      { name: 'CSS3',                 icon: 'css3',       pct: 88 },
      { name: 'JavaScript (ES6+)',    icon: 'javascript', pct: 86 },
      { name: 'Interactive UI / DOM', icon: 'javascript', pct: 86 },
      { name: 'Tailwind CSS',         icon: 'tailwind',   pct: 84 },
      { name: 'Leaflet Maps',         icon: 'leaflet',    pct: 80 },
      { name: 'Fetch API & Async',    icon: 'javascript', pct: 84 },
    ],
  },
  {
    title: 'Cloud, Security & Tooling',
    category: 'cloud',
    items: [
      { name: 'Git & GitHub',         icon: 'git',        pct: 88 },
      { name: 'Vercel',               icon: 'vercel',     pct: 85 },
      { name: 'Render',               icon: 'render',     pct: 84 },
      { name: 'CORS & Env Config',    icon: 'python',     pct: 84 },
      { name: 'Uvicorn / ASGI',       icon: 'fastapi',    pct: 83 },
    ],
  },
  ],

  TYPING_ROLES: [
  'Full-Stack Web & Realtime Builder',
  'Python, FastAPI & Flask Developer',
  'Backend API & CORS Architect',
  'PHP & Node.js Developer',
  'TensorFlow & Data Builder',
  'Member @ Koshi Tech Circle',
  ],

  TERMINAL_COMMANDS: {
  whoami: `<span class="t-prompt">$</span> whoami
Anumesh Adhikari (Class 11 PCM)
Location: Itahari, Koshi Province, Nepal
Community: Member @ Koshi Tech Circle

<span class="t-prompt">$</span> status --availability
Ready for backend &amp; full-stack builds <span class="t-ok">[OK]</span>`,
  stack: `<span class="t-prompt">$</span> cat stack.json
{
  "python":   ["FastAPI (88%)", "Flask (82%)", "Pydantic (84%)",
               "Django (75%)", "SQLAlchemy (76%)", "TensorFlow (72%)"],
  "backend":  ["WebSockets (86%)", "REST &amp; CORS (86%)", "Node.js (78%)", "PHP (75%)"],
  "frontend": ["HTML5 (92%)", "CSS3 (88%)", "JavaScript (86%)",
               "Interactive UI (86%)", "Tailwind CSS (84%)", "Leaflet (80%)"],
  "cloud":    ["Git/GitHub (88%)", "Vercel (85%)", "Render (84%)"]
}`,
  repos: `<span class="t-prompt">$</span> gh repo list Anuumeshhh --limit 4
rapidaid        JavaScript/FastAPI   Realtime emergency dispatch
imposter-game   Python/WebSockets    1,000+ word multiplayer game
signal-reader   Python               Signal ingestion &amp; parser
CallAnuu        HTML/CSS/JS          Interactive web interface`
  }
};
