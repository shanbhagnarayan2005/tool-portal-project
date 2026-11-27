# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only.
- No frameworks and no libraries that need installing.
- No build step: files open directly in a browser.

## Project Structure

Keep it simple as it grows:

```
/                     project root (this file lives here)
├── index.html        portal homepage
├── tools/            one page per tool (ohms-law.html is the first)
├── css/styles.css    shared styles and light/dark theme colors
└── js/
    ├── theme.js      shared light/dark theme toggle
    └── ohms-law.js   logic for the Ohm's law calculator
```

Add an `assets/` folder (images, fonts, icons) only when it is first needed.

Update this section whenever the layout changes.

## Key Requirements

1. Every page must be responsive and work on desktop, tablet, and phone.
2. Users can toggle between a light and a dark theme. The default is the light theme.
3. Text must stay easy to read, with good contrast, in both the light and the dark theme.

## Feature Plan

A web portal where visitors try small Electrical Engineering tools.

### Portal structure

- **Homepage (`index.html`):** site name, a short intro, a theme toggle, and one card per tool.
- **Opening a tool:** the visitor clicks a tool's card and lands on that tool's own page in `tools/`.
- **Getting back:** every tool page has a "Back to all tools" link to the homepage, plus the site name in the header.
- **Adding a new tool later:** add one page in `tools/`, one script in `js/`, and one card on the homepage. Nothing else should need to change.

### Phases

1. **Phase 1: portal + first tool.** The homepage and the Ohm's law calculator (any two of voltage, current, resistance in; the missing value and power out). Includes the light/dark toggle and responsive layout.
   - [x] Portal homepage with a placeholder "Tool 1 — coming soon" card that opens `tools/tool-1.html` and returns via "Back to all tools". Styling is simple and neutral until a visual design is chosen.
   - [x] Replaced the placeholder with the real Ohm's law calculator (`tools/ohms-law.html`). Plain units only (volts, amps, ohms, watts), with a short beginner-friendly explanation. Styling is still plain until a visual design is chosen.
2. **Phase 2: more tools.** Add further small Electrical Engineering tools, one at a time. To be decided later.
3. **Phase 3: polish.** To be decided later.

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes (new files or folders, restructuring, adding dependencies).
- Ask rather than guess when something is unclear.
