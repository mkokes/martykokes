# Projects feature: laserbeakd promoted + ReceiptVault sash

> **Summary:** Replace the single `now[]` entry (ReceiptVault) with laserbeakd as the featured "What I'm working on now" project. Move ReceiptVault into the `projects[]` grid at index 2 with a corner "In Progress" sash on its card — pushing it into the Home top 3. Marriage moves from index 0 to index 3; its fields are untouched.

## Current state (verified 2026-12-21, branch `feat/projects-laserbeakd` at `3509a8b`)

| Fact               | Detail                                                                                                            |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `now[]` entry      | 1 entry: ReceiptVault, status `"Live"`, url `receiptvault.martykokes.com`, 3 repos                                |
| `projects[]` count | 12 entries (marriage … would-by-marty), ordered most technical first                                              |
| Home top-3         | `projects.slice(0, 3)` → styleguide-generator, segmentor, receiptvault (after the reshuffle)                      |
| Card morph         | `motion.div layoutId` → `InteractiveCard` → antd `Card` with `soft-card lift project-card`                        |
| Stretched link     | `::after` overlay at z-index 1; `.pills` and `.project-links` at z-index 2                                        |
| Cover              | `.project-cover` overflow hidden, aspect-ratio 8/5; parallax `scale(1.15)` + scroll drift                         |
| Cover images       | 12 × 800×500 `.webp` in `src/assets/projects/`; no `receiptvault.webp`, no `laserbeakd.webp`                      |
| Theme tokens       | lime `--color-primary` fill only with dark text; text accents use `--color-link`                                  |
| Motion guard       | `useMotionOk()` for scroll effects; `usePointerEffects()` for tilt/spotlight; `MotionConfig reducedMotion="user"` |
| Test thresholds    | 100% statements/branches/functions/lines; husky pre-push runs `lint`, `format:check`, `test:coverage`, `build`    |

## Required behaviour

1. **Home page "What I'm working on now"** shows laserbeakd with its status pill, tagline, story, tech, done/next lists, and repo links. No `url` link (laserbeakd has no public web UI).
2. **ReceiptVault appears in the projects grid** on `/projects` and in Home's "Past projects" top 3 (styleguide-generator, segmentor, receiptvault).
3. **ReceiptVault's card** shows a corner sash reading "In Progress". The sash does NOT appear on the `/projects/receiptvault` detail page.
4. **Only Marriage's array position changes** (index 0 → index 3); its fields are untouched. No other existing entry is modified.
5. **Light and dark themes** render the sash correctly using only the existing token system.
6. **`prefers-reduced-motion`** keeps the sash still. Motion-capable visitors see no animation on the sash (it's a static decoration; if picasso proposes an entrance animation, it must gate on `useMotionOk()`).
7. **All tests pass** at 100% coverage.

## Data model change

### `Project` interface (`src/data/projects.ts`)

Add one optional field:

```ts
export interface Project {
  // … existing fields unchanged …
  /** When set, the card shows a corner sash with this label. card-only — never on the detail page. */
  status?: "in-progress";
}
```

**Why a string-literal union and not a boolean:** `"in-progress"` is the only state today, but a union of string literals (`"in-progress" | "beta" | "archived"`) costs nothing extra and avoids a migration when the next state arrives. The label text is derived from the value: `"in-progress"` → `"In Progress"`.

**Why card-only:** Marty said "for its card." The detail page has no sash. If a future design pass wants it on the detail page, `ProjectCard` already owns the rendering decision.

### ReceiptVault as a `Project`

```ts
{
  slug: "receiptvault",
  name: "ReceiptVault",
  blurb: "Snap a paper receipt, get a searchable archive. A phone-first PWA backed by a serverless AWS stack — Textract reads the receipt, Lambda and Aurora Serverless v2 store the line items, and Cognito + S3/CloudFront keep everything secure and offline-resilient. Built as an end-to-end excuse to learn Terraform on a real AWS bill under $15 a month.",
  tech: ["React", "TypeScript", "Vite", "PWA", "AWS Lambda", "API Gateway", "Textract", "Aurora Serverless v2", "Cognito", "S3 + CloudFront", "Terraform"],
  url: "https://receiptvault.martykokes.com",
  repo: "https://github.com/mkokes/receiptvault-web",
  image: receiptvault,
  status: "in-progress",
}
```

**Repo decision — which single `repo` to link:** ReceiptVault has three repos (`receiptvault-api`, `receiptvault-infra`, `receiptvault-web`). The `Project` interface has ONE optional `repo: string`. Recommend linking the **web repo** (`receiptvault-web`) — it is the public-facing surface and the most relevant for a portfolio card. The detail page (`ProjectDetail.tsx`) renders only a single "GitHub" button from `p.repo`. Expanding to a `repos` list array on `Project` would require a `ProjectDetail` change, `ProjectCard` change, and test updates — scope it as a separate follow-up if Marty wants all three repos visible. **Default: single `repo` → `receiptvault-web`; flag as open question.**

### Position in `projects[]`

**Final order (Marty's call):** `[styleguide-generator, segmentor, receiptvault, marriage, dfl-resolutions, tours, moped-toolbox, casserollers, fretomaton, hexagon-tabletop-calculator, soteria-model, martys-garage, would-by-marty]`.

- ReceiptVault lands at **index 2** — in the Home top 3 alongside styleguide-generator and segmentor. Alternative: index 0 (head of list) if Marty wanted it first.
- Marriage moves from index 0 to **index 3** (just outside the top 3). Its fields are untouched — only its array position changes.

### `NowProject` interface (`src/data/projects.ts`)

Add one optional field:

```ts
export interface NowProject {
  // … existing fields unchanged …
  /** Optional project logo. When set, NowFeature renders it in place of the generic icon badge. */
  logo?: string;
}
```

The logo is a Vite-bundled import (same pattern as `Project.image`). When present, `NowFeature.tsx` renders `<img src={project.logo} alt="" className="now-logo" />` — decorative (`alt=""` means screen readers skip it; the project name heading is right next to it). When absent, the existing `.icon-badge` + `<CloudServerOutlined />` fallback renders.

### laserbeakd as the `now[]` entry (replaces ReceiptVault entirely)

```ts
export const now: NowProject[] = [
  {
    name: "Laserbeakd", // Q7 default: Title Case like every other card name
    status: "In development",
    tagline: "A laser engraver controller that an AI agent can drive.",
    logo: laserbeakdLogo,
    story: [
      "laserbeakd is a local device daemon that owns the GRBL serial port, the machine and material profiles, the job queue and the safety interlocks — and exposes everything to chat agents over MCP and to scripts over a local HTTP/JSON API. The user never leaves the chat: upload an image, and the agent processes it, shows a preview, and burns it after consent.",
      "It is built for a Hanboost T1 Pro on my desk — a 55×55 mm diode laser running GRBL 1.1h. The daemon handles vector artwork (SVG) and raster images (Pillow dither / potrace vectorize), fits everything to the bed, clamps power and feed to the machine's limits, and keeps an append-only, hash-chained audit trail of every gated action. The beam never fires outside a prepared, validated job, and abort is always live.",
    ],
    tech: ["Python", "pyserial", "GRBL", "MCP", "JSON-RPC", "Pillow", "potrace", "platformdirs"],
    done: [
      "Daemon core with loopback JSON-RPC 2.0 socket; 151 tests passing on the fake-serial harness",
      "MCP-over-stdio façade, loopback-only HTTP/JSON façade, CLI surface (serve, devices, grant)",
      "SVG + raster artwork pipeline (Pillow dither / potrace vectorize) → fitted G-code + preview.png + preflight issue list",
      "Safety model: read/design/machine access levels, single-use grants, stopped-sender watchdog, hash-chained audit.jsonl",
      "Post-QA hardening: fail-closed G-code validation, agent self-elevation blocked, session cleanup on abrupt disconnect",
    ],
    next: [
      "Live T1 Pro end-to-end burn (blocked: CH340 bridge disconnected at QA time — needs physical USB connection)",
      "Merge feat/mvp off the feature branch into main",
      "Harden the admin channel (defense-in-depth: F-1 from pre-merge audit)",
      "Post-MVP: calibration test grid for material-preset learning",
    ],
    repos: [{ label: "laserbeakd", url: "https://github.com/mkokes/laserbeakd" }],
  },
];
```

**No `url` field** — laserbeakd has no hosted web UI. The `NowFeature` component conditionally renders "Visit site" only when `project.url` is present (line 60 of `NowFeature.tsx`), so omitting it is safe.

## Component and CSS surface

### File-by-file change list

| File                                  | Change                                                                                                                                                                                                                                                                                  |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/projects.ts`                | Add `status?: "in-progress"` to `Project`; add `logo?: string` to `NowProject`; insert ReceiptVault at index 2, move Marriage to index 3; replace `now[]` entry with laserbeakd; import `laserbeakdLogo` from assets                                                                    |
| `src/components/NowFeature.tsx`       | Render `<img className="now-logo" alt="">` when `project.logo` set; fallback to existing `<span className="icon-badge"><CloudServerOutlined /></span>` when absent                                                                                                                      |
| `src/components/NowFeature.test.tsx`  | Add tests: logo renders when set (img.now-logo + empty alt); fallback icon renders when logo absent                                                                                                                                                                                     |
| `src/components/ProjectCard.tsx`      | Render sash when `p.status` is set; wire accessibility                                                                                                                                                                                                                                  |
| `src/components/ProjectCard.test.tsx` | Add tests: sash present/absent, accessible status text                                                                                                                                                                                                                                  |
| `src/pages/ProjectDetail.tsx`         | No change — sash is card-only                                                                                                                                                                                                                                                           |
| `src/index.css`                       | Add `.project-sash` class (constraints only in this spec; picasso designs it); add `position: relative` to `.project-morph` so an absolutely-positioned sash anchors to the card wrapper; add `.now-logo` class (52×52, `border-radius: 10px`, `border: 1px solid var(--color-border)`) |
| `src/assets/projects/`                | Add `receiptvault.webp` and `laserbeakd-logo.svg` (copied from `mkokes/laserbeakd:assets/logo.svg` at commit `bff33ef`)                                                                                                                                                                 |
| `src/data/projects.test.ts`           | Add new slugs to uniqueness + URL-safety assertion (auto-pass if slugs are valid)                                                                                                                                                                                                       |
| `src/pages/Projects.test.tsx`         | Heading list grows by 1; test asserts `.map((h) => h.textContent)` — adapts automatically                                                                                                                                                                                               |
| `src/pages/ProjectDetail.test.tsx`    | Uses `projects[1]` (now segmentor, was styleguide-generator); all assertions hold against segmentor's fields. Private-project test finds `dfl-resolutions` by `!p.url && !p.repo` — still at index 4, unchanged                                                                         |
| `src/components/NowFeature.test.tsx`  | Tests loop over `now` — adapt automatically to the new single entry; existing assertions for status, tagline, story, tech, done, next, repos all hold                                                                                                                                   |
| `src/pages/Home.test.tsx`             | No change — asserts heading "What I'm working on now" and "Past projects" exist                                                                                                                                                                                                         |

### Sash rendering in `ProjectCard.tsx`

The sash must live **inside** `motion.div.project-morph` (so it stays with the card) but **outside** `InteractiveCard` (so it does not tilt in 3D). It must sit **above** the stretched-link `::after` overlay (z-index 1) so it is visible, but must not swallow clicks — `pointer-events: none` on the sash element itself. Interactive children (like the "GitHub" link at z-index 2) must remain clickable; those sit inside the card body and are unaffected by the sash's pointer-events.

Accessibility: the card's accessible name comes from the `<Link>` title. The sash is decorative — add `aria-hidden="true"` on the sash `<div>` and a visually-hidden `<span className="sr-only">` (the `.sr-only` class already exists in `index.css` at line 180) containing the status text inside the card body, so screen readers announce it without breaking the stretched-link pattern.

Pseudocode placement in `ProjectCard`:

```
<motion.div className="project-morph" layoutId={ids.card}>
  {p.status && <div className="project-sash" aria-hidden="true">{derivedLabel(p.status)}</div>}
  <InteractiveCard>
    <Card ...>
      ...
      {p.status && <span className="sr-only">{derivedLabel(p.status)}</span>}
      ...
    </Card>
  </InteractiveCard>
</motion.div>
```

## Sash design brief for picasso

> **Constraints only — no geometry prescribed. Deliverable is CSS that satisfies every constraint at 375, 768, and 1440 px in both themes.**

| Constraint       | Detail                                                                                                                                                                                                                                                                                                                                          |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Stacking**     | Must render above the `stretched-link::after` overlay (z-index 1) and the `.project-cover` parallax clip; must NOT swallow clicks — `pointer-events: none` on the sash itself                                                                                                                                                                   |
| **Morph safety** | Must sit outside `InteractiveCard` (no 3D tilt) but inside `motion.div.project-morph` (travels with card during page morph). Decision: sash does NOT morph to the detail page — it is card-only, so it stays inside the morphing subtree and disappears when the card grows into the detail view (this is correct: the detail page has no sash) |
| **Colour**       | Lime `--color-primary` fill with dark text per the site's one sanctioned accent treatment. The sash must be legible in both light and dark themes — verify contrast of text against the lime fill in both modes                                                                                                                                 |
| **Text**         | "In Progress" in the site's body font, small enough to fit the corner without truncation at the narrowest card width (~280px at 375px viewport, after page padding and grid gap)                                                                                                                                                                |
| **Position**     | Corner of the card — top-right or top-left. Must not overlap the cover image's parallax clip area (the cover is above the card body in the DOM but the sash sits on the outer `.project-morph` wrapper — verify the cover's `overflow: hidden` does not clip the sash)                                                                          |
| **Motion**       | Static by default. If an entrance animation is proposed, gate on `useMotionOk()`. CSS-only animation still needs its own `@media (prefers-reduced-motion: reduce)` guard                                                                                                                                                                        |
| **Overflow**     | The card has `overflow: hidden`. The sash must not cause horizontal scrollbar at any breakpoint                                                                                                                                                                                                                                                 |
| **Dark theme**   | Text must remain dark on the lime fill in dark mode. Verify the sash's text colour is explicit and not inherited from `--color-text` (which is light in dark mode)                                                                                                                                                                              |

## Copy drafts

### ReceiptVault blurb (for projects[] card + detail page)

> "Snap a paper receipt, get a searchable archive. A phone-first PWA backed by a serverless AWS stack — Textract reads the receipt, Lambda and Aurora Serverless v2 store the line items, and Cognito + S3/CloudFront keep everything secure and offline-resilient. Built as an end-to-end excuse to learn Terraform on a real AWS bill under $15 a month."

### laserbeakd now[] content

See the data model section above. The two story paragraphs are first-person, show-and-tell portfolio tone. Every claim is grounded in the verified README: Hanboost T1 Pro, 55×55 mm, GRBL 1.1h, Python with uv, MCP + JSON-RPC loopback, Pillow/potrace artwork pipeline, access levels, single-use grants, watchdog, hash-chained audit trail.

## Asset plan

| Asset                 | What                                                                                                                                                                                                                                                                                                   | Who produces it                                                                                                                                                           | When                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `receiptvault.webp`   | 800×500 screenshot of the live ReceiptVault PWA (archive view or capture flow)                                                                                                                                                                                                                         | **Fleet produces it**: picasso or cody captures from `receiptvault.martykokes.com`, crops to 800×500, converts to `.webp`. Mantis can capture during QA if the app is up. | Before T2 (content change) |
| `laserbeakd-logo.svg` | 512×512 SVG logo: dark `#1E1E1E` background, white line-art beak/brow (stroke-width 14, round caps/joins), `#BAFF39` laser beam + starburst. **Source:** `mkokes/laserbeakd`, branch `feat/mvp`, commit `bff33ef`, `assets/logo.svg` — copy verbatim (keep the background rect; see logo brief below). | **Cody copies it** from the laserbeakd repo. If the upstream logo changes, re-copy from the same path.                                                                    | Before T2 (content change) |

### Logo brief (laserbeakd)

**Keep the `#1E1E1E` background rect.** On the light theme the dark tile is clearly visible; on the dark theme the near-black tile nearly matches the page background but the white line art and `#BAFF39` beam still read. The transparent variant (remove the rect) would make white strokes invisible against the light theme's near-white background — so the tile is necessary.

**Render element:** `<img src={project.logo} alt="" className="now-logo" />` inside `NowFeature.tsx` in place of the `.icon-badge` `<span>`.

**`.now-logo` CSS:** `width: 52px; height: 52px; border-radius: 10px; border: 1px solid var(--color-border); object-fit: contain; flex: none;`. The border frames the tile on dark backgrounds. The size matches the visual weight of the existing 44px circle icon badge plus its padding.

## Open questions for Marty

| #      | Question                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Default (proceed with this unless you say otherwise)                                                                                                                                                      |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Q1** | **ReceiptVault's `repo` field:** The `Project` interface has one optional `repo: string`, but ReceiptVault has three repos. Link only `receiptvault-web`? Or expand `Project` to support a `repos` list (scope-creep: would touch `ProjectCard`, `ProjectDetail`, `ProjectCard.test.tsx`, `ProjectDetail.test.tsx`)?                                                                                                                                                                                                                                                                   | **Single `repo` → `receiptvault-web`.** The detail page and card show one GitHub link. Expanding to multiple repos is a separate follow-up.                                                               |
| **Q2** | **"In Progress" label on ReceiptVault card vs its former "Live" status:** ReceiptVault's `now[]` entry had `status: "Live"`, but the ask is an "In Progress" sash on its card. The contradiction resolves naturally: the `now[]` entry is replaced entirely, and the card's sash reflects that ReceiptVault still has open work (offline/UX polish PRs, end-to-end household testing). Is "In Progress" the right label, or would you prefer something else (e.g. "Polishing")?                                                                                                        | **"In Progress"** — it matches the `status` union value and accurately describes the project's state.                                                                                                     |
| **Q3** | **laserbeakd's `status` pill label:** The draft says "In development." Alternatives: "MVP built," "Building," "Active." Which reads best on your portfolio?                                                                                                                                                                                                                                                                                                                                                                                                                            | **"In development"** — it's clear, not jargon, and fits the portfolio tone.                                                                                                                               |
| **Q4** | **laserbeakd's story paragraphs:** The two-paragraph draft above covers the architecture and the safety model. Too technical? Missing the "why I built it" angle?                                                                                                                                                                                                                                                                                                                                                                                                                      | **Ship the draft and edit after review.** Every claim is grounded in the verified README.                                                                                                                 |
| **Q5** | **laserbeakd `url` omission:** laserbeakd has no hosted web UI and no `url` field in its `now[]` entry. `NowFeature` handles missing `url` by skipping the "Visit site" button (line 60 conditional). Confirm this is correct.                                                                                                                                                                                                                                                                                                                                                         | **Correct — no url.** The repo link is the only public surface.                                                                                                                                           |
| **Q6** | **Sash position:** Top-right or top-left corner?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **Top-right** — it's the conventional corner for status badges and won't collide with the card's title (left-aligned).                                                                                    |
| **Q7** | **laserbeakd display name casing:** The repo and README use lower-case `laserbeakd`, but every other project name on the site is Title Case (`Marriage`, `Segmentor`, `ReceiptVault`). Use `"Laserbeakd"` for the `name` field so it matches the site's convention? Or keep `"laserbeakd"` to match the repo?                                                                                                                                                                                                                                                                          | **`"Laserbeakd"`** — Title Case matches every other project name on the site. The repo slug is lower-case; the display name is separate.                                                                  |
| **Q8** | **NowFeature logo vs icon badge:** laserbeakd's repository has a logo (`assets/logo.svg`, 512×512, dark `#1E1E1E` tile, white line-art + `#BAFF39` laser beam). The spec proposes: add optional `logo?: string` to `NowProject`, copy `laserbeakd-logo.svg` into the martykokes assets, render as a 52×52 `<img>` with a border in place of the generic `.icon-badge` + `<CloudServerOutlined />`. Keep the `#1E1E1E` background rect so the white art reads on light theme. Fallback: when `logo` is absent, the existing icon badge renders. Confirm the approach and the logo file? | **Copy the logo, keep the dark tile, render at 52×52 with `border: 1px solid var(--color-border)`.** The border frames the tile on dark backgrounds where the near-black tile nearly matches the page bg. |

## Explicit consequences of this change

1. **ReceiptVault's "Live" status disappears from the site.** Its former `now[]` entry is removed entirely. The only status a visitor sees is the "In Progress" sash on its projects-grid card.
2. **ReceiptVault's three repos collapse to one.** Only `receiptvault-web` appears as a GitHub link on the card and detail page. The `receiptvault-api` and `receiptvault-infra` repos are no longer linked anywhere on martykokes.com.

## Ticket breakdown

Marty's convention: Jira project SITE on his Atlassian site. Five tickets, ordered.

| #           | Title                                                                 | Owner      | Scope                                                                                                                                                                                                                                                                                                                                                                                                                         | Hands off                                                                                      |
| ----------- | --------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **SITE-XX** | Design: "In Progress" card sash                                       | `@picasso` | CSS-only corner sash on `.project-card` at 375/768/1440, light + dark themes, all constraints from the Sash design brief above. Deliver a single commit with the CSS change and a screenshot grid showing every breakpoint × theme combination.                                                                                                                                                                               | → `@cody` (a `.project-sash` class in `index.css` plus the DOM placement in `ProjectCard.tsx`) |
| **SITE-XX** | Content + data: laserbeakd now[] entry, ReceiptVault projects[] entry | `@cody`    | Update `src/data/projects.ts`: add `status` field to `Project`, insert ReceiptVault at index 2, move Marriage to index 3, replace `now[]` with laserbeakd entry (including `logo: laserbeakdLogo` import). Copy `laserbeakd-logo.svg` and `receiptvault.webp` into `src/assets/projects/`. All existing tests must still pass.                                                                                                | → `@cody` (sash ticket)                                                                        |
| **SITE-XX** | Sash component + CSS + tests                                          | `@cody`    | Render sash in `ProjectCard.tsx` per the placement pseudocode above. Add `.project-sash` CSS. Add tests: sash renders when `status` is set, absent when undefined, visually-hidden `.sr-only` status text present for screen readers. 100% branch coverage on the new conditional.                                                                                                                                            | → `@mantis` (QA)                                                                               |
| **SITE-XX** | Browser QA: 375/768/1440, dark theme, no overflow                     | `@mantis`  | Verify: (a) laserbeakd's now card renders correctly on Home, (b) ReceiptVault card shows "In Progress" sash on `/projects` but NOT on `/projects/receiptvault`, (c) no horizontal overflow at any breakpoint, (d) dark theme sash is legible (lime fill + dark text), (e) all links work (laserbeakd's repo, ReceiptVault's site + repo), (f) keyboard navigation: ReceiptVault card is reachable and operable via Tab/Enter. | → `@rev` (audit)                                                                               |
| **SITE-XX** | Pre-merge diff audit                                                  | `@rev`     | Diff the branch against `origin/master`. Verify: only the files listed in this spec are changed; only Marriage's array position changes (index 0 → 3, fields untouched); no other existing project entry is modified; the sash is card-only; `now[]` has exactly one entry (laserbeakd); the `projects[]` array has 13 entries with unique slugs; all test assertions still hold.                                             |

## Test plan and gate commands

### Existing tests — expected outcomes

| Test file                             | What changes                                                                                                                                                                                                                 | Expected result                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/projects.test.ts`           | 13 slugs instead of 12                                                                                                                                                                                                       | Passes — new slugs are unique and URL-safe                                                                                                                                                                                                                                                                                                     |
| `src/components/NowFeature.test.tsx`  | `now[]` replaced with laserbeakd                                                                                                                                                                                             | Passes — tests loop over `now`; asserts `project.name`, `status`, `tagline`, `story` paragraphs, `tech`, `done`/`next` lists, `repos` links. laserbeakd has no `url`, so `projectsWithUrls` will be `[]` and `siteLinks.length` will be `0` — test passes. `repos` assertion loops over `project.repos` — 1 entry for laserbeakd, test passes. |
| `src/components/ProjectCard.test.tsx` | `projects[0]` is now styleguide-generator (was marriage); all existing assertions hold (styleguide-generator has name, blurb, tech, url, repo, image). New test cases needed for sash. + NowFeature tests for logo/fallback. |
| `src/pages/Projects.test.tsx`         | Heading list grows by 1                                                                                                                                                                                                      | Passes — `.map((h) => h.textContent)` adapts to 13 names                                                                                                                                                                                                                                                                                       |
| `src/pages/Home.test.tsx`             | No assertions touch project count or names directly                                                                                                                                                                          | Passes unchanged                                                                                                                                                                                                                                                                                                                               |
| `src/pages/ProjectDetail.test.tsx`    | `projects[1]` is now segmentor (was styleguide-generator); all assertions hold against segmentor's fields. Private-project test finds `dfl-resolutions` by `!p.url && !p.repo` — still at index 4, unchanged                 |

### New tests required

**`ProjectCard.test.tsx` — add:**

1. **Sash renders when `status` is set:**
   - Render `<ProjectCard project={{ ...project, status: "in-progress" }} from="projects" />`
   - Assert: sash element visible with text "In Progress"
   - Assert: `.sr-only` span inside card body contains "In Progress"
2. **Sash absent when `status` is undefined:**
   - Render with a project that has no `status` field
   - Assert: no sash element, no `.sr-only` status span
3. **Sash is `aria-hidden`:**
   - Assert: sash element has `aria-hidden="true"`

**`NowFeature.test.tsx` — add:**

1. **laserbeakd has no "Visit site" link:**
   - Assert: `screen.queryByRole("link", { name: /Visit site/ })` is `null` (since laserbeakd is the only `now[]` entry and has no `url`)
2. **Logo renders when `logo` is set:**
   - Render NowFeature with a `now[]` entry that has `logo: "test-logo.svg"`
   - Assert: `<img className="now-logo" alt="">` is in the document; `<span className="icon-badge">` is NOT
3. **Icon badge renders when `logo` is absent:**
   - Render NowFeature with a `now[]` entry that has no `logo` field
   - Assert: `<span className="icon-badge">` with `<CloudServerOutlined />` is in the document; `<img className="now-logo">` is NOT

### Gate commands

```bash
cd "/c/Users/Marty/Documents/My Projects/martykokes"
npm run lint
npm run format:check
npm run test:coverage
npm run build
```

All four must exit 0. Coverage must remain at 100% statements/branches/functions/lines.

## Acceptance criteria

- [ ] `src/data/projects.ts`: `Project` has `status?: "in-progress"`; `NowProject` has `logo?: string`; ReceiptVault at index 2 with `status: "in-progress"`; Marriage at index 3 (position only change, fields untouched); `now[]` has exactly one entry: laserbeakd with `logo: laserbeakdLogo`
- [ ] `src/data/projects.ts`: laserbeakd's `now[]` entry has no `url` field
- [ ] `src/data/projects.ts`: ReceiptVault's `repo` points to `receiptvault-web`
- [ ] `src/assets/projects/receiptvault.webp` exists (placeholder accepted)
- [ ] `src/assets/projects/laserbeakd-logo.svg` exists (copied from `mkokes/laserbeakd:assets/logo.svg` at commit `bff33ef`)
- [ ] Home page renders laserbeakd under "What I'm working on now" with its logo (`<img className="now-logo">`), status pill "In development," story paragraphs, tech pills, done/next lists, and a single repo link to `mkokes/laserbeakd`. No "Visit site" button.
- [ ] Home page "Past projects" shows styleguide-generator, segmentor, receiptvault (new top 3)
- [ ] `/projects` page shows 13 project cards; ReceiptVault's card has a lime "In Progress" corner sash
- [ ] `/projects/receiptvault` detail page shows the project WITHOUT a sash
- [ ] Sash is `aria-hidden="true"`; a visually-hidden `.sr-only` span announces "In Progress" to screen readers
- [ ] Sash renders correctly in light and dark themes: lime `--color-primary` fill, dark text, legible contrast
- [ ] Laserbeakd logo renders correctly in both themes: `#1E1E1E` tile framed by `border: 1px solid var(--color-border)`, white line art and `#BAFF39` beam visible
- [ ] No horizontal overflow at 375 px, 768 px, or 1440 px viewport widths
- [ ] `prefers-reduced-motion: reduce` keeps the sash static
- [ ] All 13 project slugs are unique and match `^[a-z0-9]+(-[a-z0-9]+)*$`
- [ ] `npm run lint`, `npm run format:check`, `npm run test:coverage`, `npm run build` all exit 0 with 100% coverage
- [ ] Only Marriage's array position changes (index 0 → index 3); its fields are untouched. No other existing entry is modified.
