# Anumesh Adhikari — Developer Portfolio

A responsive, fully interactive developer portfolio built with **vanilla HTML5, CSS3, and JavaScript** — no frameworks, no build step. Inspired by modern cyber-engineering aesthetics with glassmorphism, orbiting tech-stack visualizer, and dark/light theme.

---

## ⚡ Features

- **Dark / Light Theme** with localStorage persistence and smooth transitions
- **Orbiting Language Logo Constellation** replacing traditional profile photos — hoverable SVG icons for Python, JavaScript, PHP, C++, FastAPI, Arduino, and more
- **Typing Animation** cycling through developer roles
- **Project Showcase** with category filters (Web & Realtime, Hardware & Robotics, Creative) and detail modals
- **Tech Stack Matrix** with categorized skill pills and inline SVG icons
- **Milestones Timeline** highlighting leadership, hackathons, and builds
- **Terminal-style Contact Card** with a `whoami` / `cat stack.json` preview
- **Scroll-spy Navigation** with active state highlighting
- **Scroll-triggered Entrance Animations** (IntersectionObserver)
- **Responsive Design** — mobile menu drawer, fluid grids, optimized for all screen sizes
- **Copy GitHub Handle** button with clipboard API

---

## 🚀 How to Run

### Method 1: Just Open It

Double-click `index.html` or open it in any browser. Everything is static — no server required.

### Method 2: Local Server (optional)

```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```

Then open **http://localhost:8000**

---

## 📁 File Structure

```
portfolio/
├── index.html   # Semantic HTML structure — all sections
├── style.css    # Full CSS theme — dark/light mode, glassmorphism, orbit animations
├── script.js    # Interactive engine — orbit nodes, typing, filters, modal, scroll animations
└── README.md    # This file
```

---

## 🛠️ Tech Stack

| Layer       | Technologies                                              |
|-------------|-----------------------------------------------------------|
| **Markup**  | HTML5 with semantic sections and ARIA attributes          |
| **Styling** | CSS3 — custom properties, glassmorphism, responsive grid  |
| **Logic**   | Vanilla JavaScript — no dependencies                      |
| **Fonts**   | Inter, JetBrains Mono, Orbitron (via Google Fonts CDN)    |

---

## 📝 Customization

- **Personal info**: Edit `index.html` — name, location, bio text in hero and about sections
- **Projects**: Edit `PROJECTS` array in `script.js`
- **Skills**: Edit `SKILLS_DATA` array in `script.js`
- **Typing roles**: Edit `TYPING_ROLES` array in `script.js`
- **Orbit logos**: Edit `ORBIT_NODES` and `ABOUT_LOGOS` arrays in `script.js`
- **Theme colors**: Edit CSS custom properties in `:root` and `html.dark` in `style.css`

---

Built by **Anumesh Adhikari** ([@Anuumeshhh](https://github.com/Anuumeshhh)) · Itahari, Nepal
