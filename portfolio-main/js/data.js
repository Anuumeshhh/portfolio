// Portfolio structured data — waypoints, projects, skills, milestones, and terminal output

window.PortfolioData = {
  WAYPOINTS: [
    {
      index: 0,
      id: 'arrival',
      mile: 'Stop 00',
      title: 'Itahari Basecamp',
      shortName: 'Basecamp',
      subtitle: 'Starting Line',
      badge: 'Intro',
      sealColor: 'gold',
      summary: 'Computer Science student, chess enthusiast, and web & bot developer from Itahari.'
    },
    {
      index: 1,
      id: 'workshop',
      mile: 'Stop 01',
      title: 'The Dev Rig',
      shortName: 'Dev Rig',
      subtitle: 'Tools & Stack',
      badge: 'Stack',
      sealColor: 'kraft',
      summary: 'Python services, real-time WebSocket rooms, and responsive browser UIs.'
    },
    {
      index: 2,
      id: 'rapidaid',
      mile: 'Stop 02',
      title: 'RapidAid Hub',
      shortName: 'RapidAid',
      subtitle: 'Emergency Dispatch',
      badge: 'Hackathon',
      sealColor: 'sage',
      summary: 'Live emergency coordination with real-time coordinate tracking and interactive maps.'
    },
    {
      index: 3,
      id: 'imposter',
      mile: 'Stop 03',
      title: 'Game Lobby',
      shortName: 'Lobby',
      subtitle: 'Multiplayer Sync',
      badge: 'Game',
      sealColor: 'clay',
      summary: 'Guess the Imposter: synchronized party rooms, hidden roles, and 1,000+ word decks.'
    },
    {
      index: 4,
      id: 'milestones',
      mile: 'Stop 04',
      title: 'Checkpoint Log',
      shortName: 'Checkpoints',
      subtitle: 'Milestones',
      badge: 'Timeline',
      sealColor: 'slate',
      summary: 'Hackathon builds, multiplayer engines, Python utilities, and academic foundations.'
    },
    {
      index: 5,
      id: 'archive',
      mile: 'Stop 05',
      title: 'Code Vault',
      shortName: 'Vault',
      subtitle: 'All Projects',
      badge: 'Builds',
      sealColor: 'gold',
      summary: 'Full collection of shipped repositories: RapidAid, Guess the Imposter, Signal Reader, and CallAnuu.'
    },
    {
      index: 6,
      id: 'transmission',
      mile: 'Stop 06',
      title: 'Signal Post',
      shortName: 'Contact',
      subtitle: 'Reach Out',
      badge: 'Ping',
      sealColor: 'kraft',
      summary: 'Send a live ping via CallAnuu, email anuumeshh@gmail.com, or browse GitHub.'
    }
  ],

  PROJECTS: [
    {
      id: 'rapidaid',
      code: '001 // Active',
      title: 'RapidAid',
      badge: 'FastAPI · WebSockets',
      badgeVariant: 'sage',
      category: 'realtime',
      categoryLabel: 'Realtime & Backend',
      summary: 'Real-time emergency dispatch application built with FastAPI, WebSockets, and Leaflet mapping for live coordinate tracking and incident updates.',
      highlights: [
        'Built FastAPI REST endpoints and WebSocket channels to stream live dispatch status.',
        'Integrated Leaflet interactive maps to plot live field coordinates in real time.',
        'Configured CORS middleware and responsive JavaScript UI for multi-client sync.'
      ],
      tags: ['FastAPI', 'WebSockets', 'Leaflet', 'Python', 'JavaScript'],
      github: 'https://github.com/Anuumeshhh/rapidaid'
    },
    {
      id: 'imposter-game',
      code: '002 // Active',
      title: 'Guess the Imposter',
      badge: 'Python · WebSockets',
      badgeVariant: 'clay',
      category: 'realtime',
      categoryLabel: 'Multiplayer Engine',
      summary: 'Real-time multiplayer party game with synchronized game rooms, role assignment, and turn-based word mechanics over WebSockets.',
      highlights: [
        'Architected room lobbies, role assignment, and turn phases over WebSocket channels.',
        'Built a 1,000+ word dataset supporting single- and double-imposter game modes.',
        'Paired a Python backend state loop with an interactive JavaScript client UI.'
      ],
      tags: ['Python', 'FastAPI', 'WebSockets', 'JavaScript'],
      github: 'https://github.com/Anuumeshhh/imposter-game'
    },
    {
      id: 'signal-reader',
      code: '003 // Utility',
      title: 'Signal Reader',
      badge: 'Python · Parsing',
      badgeVariant: 'slate',
      category: 'backend',
      categoryLabel: 'Backend & Data',
      summary: 'Python-based signal reading and parsing utility focused on clean data ingestion, structured processing, and reliable backend logic.',
      highlights: [
        'Built modular Python pipelines for reading and normalizing incoming signal data.',
        'Designed clean functions for parsing and validating structured payloads.',
        'Structured repository for easy integration into larger Python services.'
      ],
      tags: ['Python', 'Data Parsing', 'Backend'],
      github: 'https://github.com/Anuumeshhh/signal-reader'
    },
    {
      id: 'callanuu',
      code: '004 // Web App',
      title: 'CallAnuu',
      badge: 'HTML · CSS · JS',
      badgeVariant: 'kraft',
      category: 'fullstack',
      categoryLabel: 'Interactive UI',
      summary: 'Interactive web interface built with clean HTML, CSS, and JavaScript focused on responsive layout, ntfy.sh dispatch, and smooth browser interactions.',
      highlights: [
        'Crafted responsive, mobile-friendly UI components with modern CSS.',
        'Connected FastAPI /send relay to ntfy.sh with SlowAPI rate limiting.',
        'Optimized asset loading for fast browser rendering.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'FastAPI'],
      github: 'https://github.com/Anuumeshhh/CallAnuu'
    }
  ],

  MILESTONES: [
    {
      id: 'ktc',
      name: 'Koshi Tech Circle',
      place: 'Koshi Province, Nepal',
      badge: 'Community',
      impact: 'Collaborating on web builds & code reviews',
      detail: 'Active member of Koshi Tech Circle — collaborating on web projects, sharing backend architecture knowledge, participating in code reviews, and shipping group builds.'
    },
    {
      id: 'rapidaid',
      name: 'RapidAid Prototype',
      place: 'SOS Hackathon',
      badge: 'Hackathon Build',
      impact: 'Live coordinates + WebSocket dispatch',
      detail: 'Built a real-time emergency coordination app using FastAPI, WebSockets, and Leaflet interactive maps to stream live field coordinates and incident updates.'
    },
    {
      id: 'imposter',
      name: 'Guess the Imposter',
      place: 'Python + JS',
      badge: 'Multiplayer',
      impact: '1,000+ word room-sync engine',
      detail: 'Architected synchronized game rooms, role assignment, and turn loops over WebSockets backed by a 1,000+ word dataset with single- and double-imposter modes.'
    },
    {
      id: 'signal',
      name: 'Signal Reader',
      place: 'Python Tooling',
      badge: 'Data Utility',
      impact: 'Structured signal ingestion pipeline',
      detail: 'Built a Python-based signal reading and parsing utility focused on clean data ingestion, structured processing, and reliable backend logic.'
    },
    {
      id: 'callanuu',
      name: 'CallAnuu Portal',
      place: 'Full-Stack Relay',
      badge: 'Web Application',
      impact: 'Real-time ntfy.sh message delivery',
      detail: 'Designed and shipped an interactive dispatch portal backed by FastAPI, Pydantic validation, and rate-limited ntfy.sh delivery.'
    },
    {
      id: 'academics',
      name: 'Class 11 PCM',
      place: 'Itahari, Nepal',
      badge: 'Academics',
      impact: 'Physics, Chemistry & Mathematics',
      detail: 'Building a strong analytical foundation in mathematics and physics while shipping full-stack software projects and contributing to the local developer community.'
    }
  ],

  DOORS: [
    {
      id: 'web',
      num: 'DOOR 01',
      label: 'WEB & REALTIME',
      title: 'Web Apps & Live Sync',
      summary: 'Full-stack browser systems built with clean REST contracts, WebSocket rooms, and responsive interactive UIs.',
      items: ['RapidAid Dispatch', 'CallAnuu Portal', 'Leaflet Live Maps'],
      tags: ['Python', 'WebSockets', 'JavaScript', 'HTML5 / CSS3']
    },
    {
      id: 'bots',
      num: 'DOOR 02',
      label: 'BOTS & GAMES',
      title: 'Multiplayer & Bot Engines',
      summary: 'Room-synchronized party games, turn-based word loops, and automated notification relays built for live players.',
      items: ['Guess the Imposter', '1,000+ Word Engine', 'ntfy.sh Relay'],
      tags: ['WebSockets', 'Node.js', 'Game State Sync', 'Automation']
    },
    {
      id: 'data',
      num: 'DOOR 03',
      label: 'PYTHON & DATA',
      title: 'Data Pipelines & ML',
      summary: 'Modular Python utilities for structured signal parsing, payload validation, and machine learning experimentation.',
      items: ['Signal Reader', 'JSON Data Pipelines', 'TensorFlow Studies'],
      tags: ['Python', 'Pydantic', 'SQLAlchemy', 'TensorFlow']
    },
    {
      id: 'awards',
      num: 'DOOR 04',
      label: 'ACHIEVEMENTS',
      title: 'Hackathons & Chess',
      summary: 'Competition-tested prototyping under time pressure alongside competitive chess strategy and problem solving.',
      items: ['SOS Hackathon Winner', 'RapidAid Prototype', 'Competitive Chess'],
      tags: ['01× Hackathon Won', 'Rapid Prototyping', 'Chess']
    }
  ],

  TERMINAL_COMMANDS: {
    whoami: `<span class="t-prompt">$</span> whoami
Anumesh Adhikari (Class 11 PCM)
Location: Itahari, Koshi Province, Nepal (इटहरी, नेपाल)
Community: Member @ Koshi Tech Circle

<span class="t-prompt">$</span> status --availability
Ready for backend &amp; full-stack builds <span class="t-ok">[OK]</span>`,
    stack: `<span class="t-prompt">$</span> cat stack.json
{
  "python":   ["FastAPI (88%)", "Flask (82%)", "Pydantic (84%)", "Django (75%)", "TensorFlow (72%)"],
  "backend":  ["WebSockets (86%)", "REST &amp; CORS (86%)", "Node.js (78%)", "PHP (75%)", "MySQL (76%)"],
  "frontend": ["HTML5 (92%)", "CSS3 (88%)", "JavaScript (86%)", "Tailwind CSS (84%)", "Leaflet (80%)"],
  "cloud":    ["Git/GitHub (88%)", "Vercel (85%)", "Render (84%)", "Uvicorn/ASGI (83%)"]
}`,
    repos: `<span class="t-prompt">$</span> gh repo list Anuumeshhh --limit 4
rapidaid        JavaScript/FastAPI   Realtime emergency dispatch
imposter-game   Python/WebSockets    1,000+ word multiplayer game
signal-reader   Python               Signal ingestion &amp; parser
CallAnuu        HTML/CSS/JS          Interactive dispatch portal`
  }
};
