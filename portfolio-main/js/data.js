// Portfolio structured data — waypoints, projects, skills, milestones, and terminal output

window.PortfolioData = {
  WAYPOINTS: [
    {
      index: 0,
      id: 'arrival',
      mile: 'Mile 00',
      title: 'The Horizon Gate',
      shortName: 'Gate',
      subtitle: 'Departure Point',
      badge: 'Arrival',
      sealColor: 'gold',
      summary: 'Class 11 PCM student developer from Itahari, Nepal — building real-time web systems & backend APIs.'
    },
    {
      index: 1,
      id: 'workshop',
      mile: 'Mile 01',
      title: 'The Paper Workshop',
      shortName: 'Craft',
      subtitle: 'Toolkit & Dossier',
      badge: 'Stack',
      sealColor: 'kraft',
      summary: 'Python ecosystem, FastAPI & WebSocket backends, and interactive browser interfaces.'
    },
    {
      index: 2,
      id: 'rapidaid',
      mile: 'Mile 02',
      title: 'RapidAid Dispatch',
      shortName: 'RapidAid',
      subtitle: 'SOS Hackathon',
      badge: 'RapidAid',
      sealColor: 'sage',
      summary: 'Real-time emergency coordination with FastAPI, WebSockets, and live Leaflet mapping.'
    },
    {
      index: 3,
      id: 'imposter',
      mile: 'Mile 03',
      title: 'Multiplayer Pavilion',
      shortName: 'Arena',
      subtitle: 'Room Sync',
      badge: 'Imposter',
      sealColor: 'clay',
      summary: 'Guess the Imposter: synchronized party rooms, role assignment, and 1,000+ word engine over WebSockets.'
    },
    {
      index: 4,
      id: 'milestones',
      mile: 'Mile 04',
      title: 'Builder Observatory',
      shortName: 'Journey',
      subtitle: 'Milestones',
      badge: 'KTC',
      sealColor: 'slate',
      summary: 'Koshi Tech Circle collaboration, hackathon shipping, and Class 11 PCM foundations.'
    },
    {
      index: 5,
      id: 'archive',
      mile: 'Mile 05',
      title: 'The Guild Ledger',
      shortName: 'Archive',
      subtitle: 'Complete Ledger',
      badge: 'Projects',
      sealColor: 'gold',
      summary: 'All shipped builds: RapidAid, Guess the Imposter, Signal Reader, and CallAnuu.'
    },
    {
      index: 6,
      id: 'transmission',
      mile: 'Mile 06',
      title: 'Telegraph & Beacon',
      shortName: 'Beacon',
      subtitle: 'The Terminus',
      badge: 'Dispatch',
      sealColor: 'kraft',
      summary: 'Live CallAnuu message dispatch via ntfy.sh, interactive developer terminal, and GitHub links.'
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
