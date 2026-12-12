---
name: redesign-plan
description: Design plan for Anumesh Adhikari portfolio redesign
metadata:
  type: project
---

# Redesign Plan: Anumesh Adhikari Portfolio

## Subject Matter
**Anumesh Adhikari** — Student developer from Itahari, Koshi Province, Nepal. FastAPI, WebSocket, Python, Node.js, PHP, TensorFlow full-stack developer. Building real-time emergency dispatch systems, multiplayer games, and backend APIs.

**Audience**: Tech recruiters, hiring managers, fellow developers, potential collaborators. Primary job: showcase skills and projects with distinctive visual identity.

## Why a Redesign is Needed
The current portfolio reads as generic "developer portfolio" — orbiting logos, particle canvas, typing animation are common templates. The client (Anumesh) has rejected cliché/templated looks. Need distinctive visual identity not mistaken for anyone else's.

## Design Principles (for uniqueness)

1. **Cyber-engineering meets Nepali craftsmanship** — Lean into the "cyber-engineering" theme but ground it in specific materials: circuit board textures, API response patterns, mixed with subtle Nepali textile motifs as subtle pattern accents (not obvious cultural clichés, but material-derived textures).

2. **Technical depth over decorative motion** — Motion serves information architecture, not just "fanciness". Orbiting constellations show tech stack relationships. Grid patterns reference circuit boards/data flows. Only one orchestrated load-in moment, no scattered hover effects on every card.

3. **Typography as structural element** — Not a neutral delivery vehicle. Orbitron for section headers (signals "tech/technical"). Inter for body (readable, workhorse). The type treatment itself is an active design element, not just content delivery.

4. **Palette derived from tech stack** — Colors come from actual technologies: FastAPI teal (#0891b2 → revised), Python's snake yellow-muted, PHP's sunset orange, TensorFlow's blue-green. Not arbitrary "brand colors."

5. **Layout encodes information** — Structural devices (borders, dividers, numbering) explain content hierarchy, not decorate it. Numbered markers only where content is genuinely sequential (milestones timeline).

## Color Token System (4-6 named hex values)

| Token | Hex | Role | Rationale |
|-------|-----|------|-----------|
| `--bg-light` | `#F0F4F8` | Light mode bg | Soft, tech-adjacent neutral; not warm cream #F4F1EA |
| `--bg-dark` | `#06080f` | Dark mode bg | Deep, not near-black; shows code comfortably |
| `--tech-teal` | `#0D94A1` | Primary accent | FastAPI/cyber-teal, distinct from Anthropic's #0891b2 |
| `--tech-purple` | `#D946EF` | Secondary accent | PHP/sunset purple, contrasts teal |
| `--tech-cyan` | `#67E8F9` | Highlight/glow | Interactions, focus states |
| `--text-primary` | `#0F172A` / `#E6F4F8` | Text | Legible in both modes |

## Type Scale & Face

- **Display/heading**: `Orbitron`, system UI — bold weights for section headers
- **Body**: `Inter`, 400/500/600 weights — one family, two roles
- **Code/mono**: `JetBrains Mono` for terminal displays, inline code
- **Type scale** (Elements of Typographic Style):
  - H1: Orbitron 64pt, 700, tracking-wide
  - H2: Orbitron 48pt, 600
  - H3: Orbitron 32pt, 500
  - Body: Inter 18pt, 400, line-height 1.5 (sans-serif)
  - Small: Inter 14pt, 500, line-height 1.4
  - Caption: Inter 12pt, 500, line-height 1.33

*No accent-coloring of single words in headlines. No all-caps labels. No 'WORD — fragment' patterns.*

## Layout Concept

**Light mode**: Left-aligned content max 80ch, generous margins. Grid overlay references circuit board trace patterns (subtle, not hairline rules). Orbiting logos rotate on different radii — faster inner, slower outer — mapping tech stack depth.

**Dark mode**: Full-bleed background, glassmorphism header. Content centered or left-aligned depending on section. Single orchestrated load-in animation: logos fade-in from orbit positions, one slide-up entrance sequence.

**ASCII wireframe key sections**:

```
HERO:
[LARGE HEADLINE] "Full-Stack Web & Realtime Builder"
[SUBHEAD] Student developer · Itahari, Nepal
[CTA BUTTON] View Projects

ABOUT:
┌─────────────────────────┐
│  ORBIT NODES constellation│
│  - Python (outer ring)    │
│  - JS (inner ring)        │
│  - FastAPI (glow)         │
└─────────────────────────┘

PROJECTS GRID:
[Project card]         [Project card]
  title                 title
  small tag + github    small tag + github
  summary excerpt       summary excerpt

SKILLS:
 Horizontal pills per category
  - Color bar shows pct
  - Inter, not monospace labels

TIMELINE (MILESTONES):
 Numbered only because it IS a sequence
  2020 → 2021 → 2022 → 2023 → 2024
```

## What I'm Avoiding (generic defaults)

❌ Warm cream background #F4F1EA
❌ Terracotta/clay accent #D97757 (AnthropaclInteractionAccent tell)
❌ Near-black #0B0B01 with acid-green
❌ Broadsheet hairline rules, zero border-radius
❌ Identical rounded cards with same shadow
❌ ALL-CAPS tracked eyebrow labels
❌ Middle-dot meta strings (A · B · C)
❌ 'WORD — fragment' with em dash
❌ Tinted near-black for "black"
❌ Monospace for small data labels
❌ '→' appended to button text
❌ Scatter of hover transitions on every element
❌ Multiple orchestrated moments — one load-in only

## Success Criteria (post-build)

- Responsive down to mobile
- Visible keyboard focus states
- Reduced motion respected (prefers-reduced-motion media query)
- Visually accessible contrast ratios
- Harmonious color palettes (no clashing tech colors)
- One memorable element, everything else quiet and disciplined