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
- Graphs section keeps the author's order: runs of consecutive plots share one grid; `kind:'html'` and `kind:'grid'` items break the run.
- Optional section titles/hints per page: `formulas.title`, `formulas.hint`, `graphsTitle`, `graphsHint` (empty string = no hint), `defsTitle`, `defsHint`.
- The "booklet" key under the formula map only appears if the page has at least one `booklet` item (CS has no booklet).
- Code blocks: `Atlas.code(source, title, lang)` — light C# highlighting; pass `'plain'` for assembly, SQL, Haskell, pseudo-code. Common indentation is stripped, so template literals can be indented. KaTeX ignores `<pre>`/`<code>`, so `$` in code is safe.
- `.cols2` = two-column responsive grid for side-by-side cards/code.
- Plot gotchas: shade `labelAt` must be `[x, y]`; use `\\lt` not `<` in maths inside HTML; write `{}^1_1` not `\\,^1_1`; label classes `l`/`r`/`t`/`b` anchor left/right/top/bottom; points `r` is in pixels; `params` with `fill` need `fillOpacity:1` for a solid fill.
- Maths palette: `acc` and `good` are both green — don't use them side by side.

## Worked exam questions (session 2)
- Each topic has `examples:[{title, marks, source, q, a, tip}], // end examples` — rendered on the "Exam practice" tab; solutions are hidden behind a button.
- `q`/`a` are template literals (double the backslashes); `tip` is single-quoted, so use ’ not ASCII apostrophes.
- `source` says what the question is modelled on, e.g. "In the style of Eduqas Component 2 (2023 Q6)". They are written in the style of real papers, not copied.
- Diagrams inside a question: inline `<svg class="exfig">` using `currentColor`.
- `content/ready.js` also holds `ATLAS_EXAMPLES` (question counts per topic, shown on home and subject pages) and `ATLAS_VERSION`. Bump the version when content changes, to bust caches.
- Every page has an `all` tab (`#/subject/topic/all`) that shows every section on one long page.
- g: OCR MEI uses 9.8, Eduqas uses 9.81.
- Further Maths mechanics is Y431 **Mechanics Minor**: no oblique impacts, no centre of mass by integration, no hanging laminas, no variable forces.
- Mobile: check every page at 390 px wide for sideways overflow. Long maths lines scroll inside their own box (`.ex-q p`, `.ex-sol p` have `overflow-x:auto`). `.ggwrap` needs `position:relative` or its absolutely placed children escape the scroll box.

## Status (end of session 1)
- All topic pages written: Physics 31, Further Maths (Y420, Y431, Y433, Y435), Maths 21, CS 23.
- CS section 4.13 (systematic approach) lives in the extras of `cs/abstraction`.
- CS `as` flags checked against the AS (section 3) part of the AQA spec.

## Flagged for checking (search for `CHECK(`)
- physics/capacitance — energy-stored practical method.
- physics/photons — EM spectrum wavelength boundaries.
- physics/practical-skills — definitions not in the Eduqas glossary.
- physics/energy-environment — two slips in the Eduqas glossary noted in `defsHint`.
- cs/assembly-io — AQA instruction table written from memory (the exam paper prints it).
