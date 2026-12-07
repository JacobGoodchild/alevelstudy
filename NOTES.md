# Notes for future sessions

Static site, no build step. GitHub Pages deploys from `main` via `.github/workflows/pages.yml`.

## Layout
- `index.html` – single-page app shell (hash routes: `#/`, `#/physics`, `#/physics/electric-fields`).
- `assets/js/app.js` – router + renderers (home, subject, topic sections).
- `assets/js/linkgrid.js` – boxes on a CSS grid joined by labelled SVG arrows (big picture + formula map).
- `assets/js/plot.js` – SVG plotter; every curve is sampled from a real JS function.
- `content/subjects.js` – the topic list for each subject (from the official specs), grouped by paper.
- `content/ready.js` – which topic pages are finished. Add `'subject/topic'` here when a page is written.
- `content/<subject>/<topic>.js` – one data file per topic: `Atlas.register('subject/topic', {...})`.

## Topic data shape
`intro`, `big {cols,nodes,links,note}`, `formulas {cols,groups[{title,items[{id,tex,label,src}]}],links,note}`,
`graphs [{kind:'grid'|'plot'|'html', ...}]`, `defs [{term,def,unit,ref}]`, `extras [{title,html}]`.
`src` is `booklet` (in the official formula/data booklet), `memorise` or `derived`.
Use `Atlas.CHECK('reason')` inside any HTML string to add a visible "check this" marker.
Maths in text: `$...$` (KaTeX auto-render). In JS strings remember to double the backslashes.

## Sources used (all current versions, downloaded Dec 2026)
- Eduqas A level Physics spec (A420QS) + Eduqas definitions document + data booklet (A420U20/30 1A).
- OCR H640 spec v3.1 (Aug 2026), OCR H645 spec v2.1 (Mar 2026), MEI H645 formulae booklet; H640 formulae are printed in each H640 question paper (from the H640 sample paper).
- AQA 7517 spec v1.6.

## Conventions
- Physics option (Component 3 Section B) is its own group `opt` in subjects.js, so it can be swapped.
- Testing: open `index.html` directly (file://) with Playwright; screenshot at 1280 and 390 wide.
