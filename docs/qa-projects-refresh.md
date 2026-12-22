# QA Report — Projects refresh: laserbeakd now card + ReceiptVault "In Progress" sash

- **Task:** T4 (`t_180a669c`) · mantis
- **Branch / commit:** `feat/projects-laserbeakd` @ `3ecba57`
- **Date:** 2026-12-22
- **Browser:** Chromium 1248 (Playwright-core, headless) driven against `http://localhost:5199` (`vite` dev server for this repo, live source)
- **Viewports:** 375×812, 768×812, 1440×900 (plus 1440×812 sanity for the sash geometry sweep)
- **Themes:** `prefers-color-scheme: light` and `dark` (`<html data-theme>` verified `light` / `dark`)
- **Method:** real DOM measurement (`getBoundingClientRect`, `getComputedStyle`, `document.documentElement.scrollWidth/clientWidth`, `elementFromPoint`, CDP `Accessibility.getFullAXTree`) plus real mouse/keyboard input and viewport screenshots. Nothing below is eyeballed-only.
- **Console/page errors captured during every pass:** **0** (`console.error`, `pageerror`, failed requests — none).

## Verdict: PASS — 0 defects

All seven verification areas pass with measured evidence. No blockers, no majors, no minors.

---

## 1. Home — "What I'm working on now" shows Laserbeakd

Measured on `/` at 1440×900, light and dark:

| Check                    | Result                                                                                                                                                                                                                                                                                                                      |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Section heading `h2#now` | `"What I'm working on now"`                                                                                                                                                                                                                                                                                                 |
| Card `h3`                | `"Laserbeakd"` + pill `"In development"` (`.now-status`)                                                                                                                                                                                                                                                                    |
| Tagline                  | `"A laser engraver controller that an AI agent can drive."`                                                                                                                                                                                                                                                                 |
| Story paragraphs         | **2** (`div.ant-typography` in the card body; lengths 356 and 414 chars, starting "laserbeakd is a local device daemon…" and "It is built for a Hanboost T1 Pro…")                                                                                                                                                          |
| Tech pills               | **8**: Python, pyserial, GRBL, MCP, JSON-RPC, Pillow, potrace, platformdirs                                                                                                                                                                                                                                                 |
| Done list                | heading `DONE`, **5** items (`ul[aria-label="Laserbeakd done"]`)                                                                                                                                                                                                                                                            |
| Up next list             | heading `UP NEXT`, **4** items (`ul[aria-label="Laserbeakd up next"]`)                                                                                                                                                                                                                                                      |
| Repo link                | **1**: text `laserbeakd repo` → `https://github.com/mkokes/laserbeakd`                                                                                                                                                                                                                                                      |
| "Visit site"             | **absent** (`/Visit site/i.test(card.innerText) === false`)                                                                                                                                                                                                                                                                 |
| Logo tile `.now-logo`    | `<img class="now-logo" alt="" src="data:image/svg+xml,…viewBox='0 0 512 512' width='512' height='512'…">`; `complete: true`, `naturalWidth: 512`, `naturalHeight: 512` (no broken image); rendered `52×52`, `border-radius: 10px`, `object-fit: contain`; `border: 1px solid rgb(217,217,217)` light / `rgb(72,72,72)` dark |
| Icon badge fallback      | absent (correct — logo present, no `.icon-badge`)                                                                                                                                                                                                                                                                           |

Logo asset served by Vite: HTTP `200`, `content-type: image/svg+xml`, 1,449 bytes, `viewBox="0 0 512 512" width="512" height="512"`. Dark-theme screenshot confirms the `#1E1E1E` tile + white beak + `#BAFF39` beam read correctly with the token border framing it.

**Screenshots:**

- `C:\Users\Marty\AppData\Local\hermes\kanban\boards\martykokes\workspaces\t_180a669c\qa\screenshots\home-1440-light.png`
- `C:\Users\Marty\AppData\Local\hermes\kanban\boards\martykokes\workspaces\t_180a669c\qa\screenshots\home-1440-dark.png`
- `C:\Users\Marty\AppData\Local\hermes\kanban\boards\martykokes\workspaces\t_180a669c\qa\screenshots\home-now-card-1440-light.png`
- `C:\Users\Marty\AppData\Local\hermes\kanban\boards\martykokes\workspaces\t_180a669c\qa\screenshots\home-now-card-375-light.png`

## 2. Home — "Past projects" top 3

Measured on `/`:

| Position | Title                | Sash                               |
| -------- | -------------------- | ---------------------------------- |
| 1        | Styleguide Generator | no                                 |
| 2        | Segmentor            | no                                 |
| 3        | ReceiptVault         | **yes — "IN PROGRESS", top-right** |

- Exactly **3** cards in the Home Past-projects grid; **Marriage is absent** from Home.
- ReceiptVault sash bounding box relative to its card wrapper: `top −14.1px`, `right −14.1px` (rotated AABB extending 14.1px past the card corner by design; 14.1 < the page's 16px gutter).
- Screenshot: `C:\Users\Marty\AppData\Local\hermes\kanban\boards\martykokes\workspaces\t_180a669c\qa\screenshots\home-past-projects-1440-light.png`

## 3. `/projects` and `/projects/receiptvault`

Measured on `/projects` at 1440 (identical at 375 / 768):

- **13** `.project-morph` cards, titles in spec order: Styleguide Generator, Segmentor, ReceiptVault, Marriage, DFL Resolutions, Tours, Moped Toolbox, Casserollers, Fretomaton, Hexagon Tabletop Calculator, Soteria Model, Marty's Garage, Would? By Marty.
- Cards with `.project-sash`: **1** — ReceiptVault (`"IN PROGRESS"`).
- Cards without sash: **12** — every other card.
- ReceiptVault card `.sr-only` text: `["In Progress"]`; every other card: `[]`.

`/projects/receiptvault`:

- Renders in light and dark: `h1` = `"ReceiptVault"`, `.project-detail-body` present, cover image `complete: true`, `naturalWidth: 800`, `naturalHeight: 500`.
- `.project-sash` count: **0** (no sash on detail, both themes).
- Detail action buttons: `Visit site` → `https://receiptvault.martykokes.com`, `GitHub` → `https://github.com/mkokes/receiptvault-web`.
- Screenshots:
  - `…\qa\screenshots\projects-1440-light.png`
  - `…\qa\screenshots\projects-1440-dark.png`
  - `…\qa\screenshots\detail-receiptvault-1440-light.png`
  - `…\qa\screenshots\detail-receiptvault-1440-dark.png`

## 4. Sash behaviour (stacking, pointer events, colour, clipping, morph)

All values from `getComputedStyle` / `getBoundingClientRect` in the live page:

| Property                         | Measured (light)                                                                                                                                                               | Measured (dark)                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| `background-color`               | `rgb(186, 255, 57)` (lime `--color-primary`)                                                                                                                                   | `rgb(186, 255, 57)` (same)                         |
| `color`                          | `rgb(36, 36, 36)` (dark `--color-on-primary`)                                                                                                                                  | `rgb(36, 36, 36)` (same, explicit — not inherited) |
| Contrast ratio (computed WCAG)   | **12.9 : 1**                                                                                                                                                                   | **12.9 : 1**                                       |
| `z-index` / `position`           | `2` / `absolute`                                                                                                                                                               | `2` / `absolute`                                   |
| Stretched-link `::after` overlay | `position: absolute; z-index: 1` (sash is above it)                                                                                                                            | same                                               |
| `pointer-events`                 | `none`                                                                                                                                                                         | `none`                                             |
| `aria-hidden` on sash div        | `"true"`                                                                                                                                                                       | `"true"`                                           |
| Box                              | 124×20 px, `transform: rotate(45deg)` → AABB 101.8×101.8 px                                                                                                                    | same                                               |
| Text fit                         | `"IN PROGRESS"` measured width **82.08 px** vs 104 px usable clip-path run → fits, no truncation; `scrollWidth 124 === clientWidth 124`, `scrollHeight 20 === clientHeight 20` | same                                               |
| Clipping ancestors               | **none** (no ancestor with non-visible `overflow-x/y` between sash and `<html>`)                                                                                               | none                                               |
| Fully in viewport                | 1440: `1136.3 → 1238.1` ≤ 1440 · 768: `288.3 → 390.1` ≤ 768 · 375: `271.3 → 373.1` ≤ 375                                                                                       | same                                               |

**Hit-testing / pointer-events:** `document.elementFromPoint` at the sash centre and two diagonal points returns `A.stretched-link` ("ReceiptVault") — the sash never receives the pointer.

**Real click tests (1440 light):**

- Real mouse click at the sash centre `(1187, 147)` → navigated `/projects` → `/projects/receiptvault`; detail `h1` `"ReceiptVault"`, `sashCount: 0`. **Click-through works.**
- Real click on the ReceiptVault card's `GitHub` link → popup opened to `https://github.com/mkokes/receiptvault-web`, current page stayed `/projects`. **GitHub link works.**

**Card → detail morph:** clicking the card body navigates to `/projects/receiptvault`. At +120 ms the detail `.project-detail` is present and the morph wrapper is still transitioning (1 `.project-sash` still travelling with the card subtree, as designed); at +1020 ms the detail page is settled (`h1 "ReceiptVault"`, cover 800×500 complete, `sashCount: 0`). No console errors or unhandled rejections during the transition. Screenshots:

- mid-morph: `…\qa\screenshots\morph-mid-1440-light.png`
- end state: `…\qa\screenshots\detail-receiptvault-1440-light-morph-end.png`

**Sash viewport close-ups (real page render incl. page gutter):**

- `…\qa\screenshots\projects-viewport-receiptvault-375-light.png`
- `…\qa\screenshots\projects-viewport-receiptvault-375-dark.png`
- `…\qa\screenshots\projects-viewport-receiptvault-768-light.png`
- `…\qa\screenshots\projects-viewport-receiptvault-768-dark.png`
- `…\qa\screenshots\projects-viewport-receiptvault-1440-light.png`
- `…\qa\screenshots\projects-viewport-receiptvault-1440-dark.png`
- `…\qa\screenshots\projects-1440-light.png`
- `…\qa\screenshots\projects-1440-dark.png`
- `…\qa\screenshots\projects-card-receiptvault-1440-light.png`
- `…\qa\screenshots\projects-card-receiptvault-1440-dark.png`

_Note:_ standalone element screenshots of the card are cropped to the card's own box, so the 14.1px overhang into the page gutter is cut in those crops; the viewport screenshots above show the sash complete. At 375 the sash's right edge is at x = 373.1 on a 375px viewport (still fully visible, 1.9px clear of the viewport edge).

## 5. Horizontal overflow — 375 / 768 / 1440 × light / dark × 3 routes

Every combination measured `document.documentElement.scrollWidth === clientWidth` (and `body.scrollWidth` equal too); zero offending elements found:

| Width | Theme | `/` scroll/client | `/projects` scroll/client | `/projects/receiptvault` scroll/client |
| ----- | ----- | ----------------- | ------------------------- | -------------------------------------- |
| 375   | light | 375 / 375 ✅      | 375 / 375 ✅              | 375 / 375 ✅                           |
| 375   | dark  | 375 / 375 ✅      | 375 / 375 ✅              | 375 / 375 ✅                           |
| 768   | light | 768 / 768 ✅      | 768 / 768 ✅              | 768 / 768 ✅                           |
| 768   | dark  | 768 / 768 ✅      | 768 / 768 ✅              | 768 / 768 ✅                           |
| 1440  | light | 1440 / 1440 ✅    | 1440 / 1440 ✅            | 1440 / 1440 ✅                         |
| 1440  | dark  | 1440 / 1440 ✅    | 1440 / 1440 ✅            | 1440 / 1440 ✅                         |

18 / 18 route × viewport × theme checks pass. Full-page scroll-through was performed before each measurement (lazy images loaded).

**Screenshots (evidence):**

- `…\qa\screenshots\home-375-light.png`, `home-375-dark.png`, `home-768-light.png`, `home-768-dark.png`, `home-1440-light.png`, `home-1440-dark.png`
- `…\qa\screenshots\projects-375-light.png`, `projects-375-dark.png`, `projects-768-light.png`, `projects-768-dark.png`, `projects-1440-light.png`, `projects-1440-dark.png`

## 6. `prefers-reduced-motion: reduce`

Measured on `/projects` with Chromium emulated `prefers-reduced-motion: reduce` (`matchMedia(...).matches === true`):

- `.project-sash`: `transition: none`, `transition-duration: 0s`; `animation-name: none`, `animation-duration: 0s`.
- Rest transform: `matrix(0.707107, 0.707107, -0.707107, 0.707107, 0, 0)` (rotate 45°).
- Hover over the ReceiptVault card for 300 ms: transform **unchanged** — `transformStableOnHover: true`. The sash is static.
- Screenshot: `…\qa\screenshots\reduced-motion-projects-1440-light.png`

Control (no-preference): the sash is still static at rest (`animation-name: none`) and does not move on desktop hover either; its only transition is the 150 ms `transform` shared with the no-tilt hover fallback, guarded by the `@media (prefers-reduced-motion: reduce)` rule. No sash entrance animation.

## 7. Keyboard + accessibility tree

Measured on `/projects` at 1440 light:

- **Tab order:** ReceiptVault's stretched card link receives focus after **17 Tab presses** from `body` (trail: brand → Home/About/Experience/Projects/Workflow/Tours/Contact → theme switcher → Styleguide Generator card + Visit site + GitHub → Segmentor card + Visit site → **ReceiptVault**).
- **Focus indicator:** `outline: rgb(124, 140, 67) solid 3px; outline-offset: 1px` on the focused link, visible rect `x 923.66, y 435.84, 130.75×28`. Screenshot: `…\qa\screenshots\keyboard-focus-receiptvault-1440-light.png`
- **Enter:** pressing `Enter` on the focused ReceiptVault link navigated to `http://localhost:5199/projects/receiptvault`; resulting `h1` = `"ReceiptVault"`.
- **Accessibility tree (CDP `Accessibility.getFullAXTree`):**
  - `StaticText` node `"In Progress"` — `ignored: false` (with its `InlineTextBox` child) → the `.sr-only` status text is in the AX tree.
  - `link` node `"ReceiptVault"` present (card link accessible name).
  - The visual `.project-sash` div has `aria-hidden="true"`, so it is correctly excluded from the AX tree; the `.sr-only` span is `1×1`, `clip-path: inset(50%)`, `overflow: hidden`, `position: absolute`.

---

## Testing notes

- Dev server: `vite` on port **5199** (started by the upstream implementation stage in this repo) was already running; Vite's `command-lock` plugin rejects a second dev server for the same project, so QA ran against that dev server (same repo, live source, HMR). Port listening PID 21884 was terminated at the end of QA as the task requires.
- "Past projects" on Home shows the first 3 grid items; card component is shared between Home and `/projects`, so both were exercised.
- Not in scope / not tested: external destinations themselves (`receiptvault.martykokes.com`, GitHub pages load), PWA/service-worker behavior (dev mode disables the SW), other routes (`/about`, `/experience`, `/workflow`, `/contact`).
- Raw machine-readable run data: `C:\Users\Marty\AppData\Local\hermes\kanban\boards\martykokes\workspaces\t_180a669c\qa\results.json`, `results2.json`, `results3.json`.
