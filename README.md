# ML Roadmap 2025–26

> Python + Machine Learning — Beginner to Industry Ready
> Built for real-world impact. Not your average playlist.

---

## What is this?

A beautiful, interactive roadmap website for learning Python and Machine Learning — structured like a book, with 9 chapters, 18+ real-world projects, and the best free resources for each topic.

This is **not** a traditional tutorial list. Every chapter:
- Covers exactly what you need (no fluff)
- Ends with real-world projects that solve actual problems
- Links to the best free resources that actually teach the topic

---

## Project Structure

```
ml-roadmap/
├── index.html    — Main HTML, layout, nav, hero, footer
├── style.css     — Full design system: light/dark themes, typography, animations
├── main.js       — Rendering engine, interactivity, state, progress tracking
├── data.js       — All roadmap content: chapters, topics, projects, resources
└── README.md     — This file
```

---

## Features

| Feature | Detail |
|---|---|
| **Light / Dark theme** | Toggle in navbar, saved to localStorage |
| **Progress tracking** | Mark chapters complete, progress bar in nav |
| **Persistent state** | Completion saved to localStorage between sessions |
| **Scroll reveal** | Chapters animate in as you scroll |
| **Responsive** | Works on mobile, tablet, and desktop |
| **Interactive TOC** | Click any chapter to jump + auto-open |
| **Keyboard shortcut** | Press `Esc` to close all open chapters |
| **Zero dependencies** | Pure HTML + CSS + JS, no frameworks, no npm |

---

## How to Run

### Option 1 — Just open the file
```
Double-click index.html in your file explorer
```
Works instantly in any modern browser. No server needed.

### Option 2 — Local dev server (recommended)
```bash
# Python
python -m http.server 3000

# Node.js
npx serve .

# VS Code
Install "Live Server" extension → right-click index.html → "Open with Live Server"
```
Then visit: `http://localhost:3000`

---

## Roadmap Structure

| Chapter | Topic | Time |
|---|---|---|
| 00 | Mindset + Setup | 1 week |
| 01 | Python Foundations | 3 weeks |
| 02 | Math for ML | 3 weeks |
| 03 | Data Analysis + EDA | 3 weeks |
| 04 | Core ML Algorithms | 7 weeks |
| 05 | Model Evaluation + Optimization | 2 weeks |
| 06 | Deep Learning + NLP | 6 weeks |
| 07 | LLMs + AI Frontier | 4 weeks |
| 08 | Deploy + SQL + Git + Get Hired | 4 weeks |

**Total: 9 chapters · 18+ real-world projects · 6–10 months**

---

## Design Decisions

- **Fonts:** Syne (display/headings) + DM Mono (code/labels) + Instrument Serif (italic accent)
- **Colors:** Each phase has its own accent color — Foundation (purple), Data (green), ML (coral), Deep Learning (blue), Frontier (amber), Deploy (red)
- **Theme:** Industrial-editorial aesthetic. Dark mode default. Light mode is warm parchment, not harsh white.
- **Motion:** CSS-only animations. Scroll reveal on all chapters. Hero orbit rings. No heavy JS animation libraries.

---

## Customisation

### Adding a new chapter
Edit `data.js` and add a new object to the `CHAPTERS` array following the existing structure:

```js
{
  id: "ch9",
  num: "09",
  title: "Your New Chapter",
  time: "X weeks",
  phase: "frontier",          // foundation | data | ml | deep | frontier | deploy
  phaseLabel: "AI Frontier",
  accent: "#E8B84B",          // hex color for the accent bar + bullets
  tag: "Short tag here",
  intro: "One paragraph intro...",
  sections: [
    {
      label: "Section heading",
      topics: [
        { text: "Topic name", subs: ["sub-detail 1", "sub-detail 2"] }
      ]
    }
  ],
  projects: [
    {
      name: "Project name",
      desc: "What to build and why it matters.",
      tags: ["Tag1", "Tag2"]
    }
  ],
  resources: [
    { text: "Link text — description", url: "https://..." },
    { text: "YouTube: Channel — Video title", url: null }
  ]
}
```

### Changing colors / themes
All colors are CSS variables in `style.css` under `[data-theme="dark"]` and `[data-theme="light"]`.

---

## Philosophy

The projects in this roadmap are chosen because they:
1. Are relevant to India's real problems (agriculture, healthcare, education, governance)
2. Use publicly available datasets (Kaggle, data.gov.in, IMD, NFHS)
3. Can be deployed for free (HuggingFace Spaces, Streamlit Cloud, Render)
4. Are impressive on GitHub — not "Titanic survival prediction" for the 100th time

**The rule before moving chapters: push at least 2 projects to GitHub with a proper README.**

---

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, grid, flexbox, keyframe animations, IntersectionObserver scroll reveal
- **Vanilla JS** — no frameworks, no bundler, no npm
- **Google Fonts** — Syne, DM Mono, Instrument Serif (loaded via CDN)
- **localStorage** — theme preference and completion state

---

## License

MIT — use it, fork it, share it. If you build something cool with it, share it.

---

*Built to help people build things that matter.*
