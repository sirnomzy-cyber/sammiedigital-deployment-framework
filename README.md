# SammieDigital Deployment Framework — SOP Site

A premium, single-page HTML documentation site presenting the SammieDigital
Deployment Framework (v1.0): the repeatable process for taking every client
project from discovery through launch and ongoing maintenance.

## File structure

```
sammiedigital-framework/
├── index.html      Full page markup and content (all 10 phases + reference sections)
├── style.css        Design system, layout, responsive rules, animations
├── script.js        Scrollspy, progress bar, reveal animations, checklists, copy buttons
├── assets/
│   └── favicon.svg  Brand mark favicon
└── README.md         This file
```

## Running it

No build step required. Open `index.html` directly in a browser, or serve the
folder with any static file server:

```
npx serve .
```

## Notes

- Built with vanilla HTML5, CSS3, and JavaScript only — no frameworks, no
  build tools, no dependencies beyond Google Fonts (Plus Jakarta Sans,
  JetBrains Mono).
- Checklist state (Phases 1, 7, 8, 9) persists for the browser session via
  `sessionStorage` and resets when the tab is closed.
- Fully responsive from desktop down to mobile, with a collapsible sidebar
  nav below 900px.
- Color system, typography, and content are all sourced directly from the
  original SammieDigital Deployment Framework document — nothing was
  omitted or summarized, only redesigned.

## Updating content

All copy lives in `index.html`. Each phase is a `<section>` with a matching
`id` (`#phase-1` … `#phase-10`) referenced by the sidebar nav in the same
file — update both together if you rename a section.
