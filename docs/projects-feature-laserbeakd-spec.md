# Projects feature: laserbeakd promoted + ReceiptVault sash

> **Summary:** Replace the single `now[]` entry (ReceiptVault) with laserbeakd as the featured "What I'm working on now" project. Move ReceiptVault into the `projects[]` grid with a corner "In Progress" sash on its card. Touch zero existing project entries.

## Current state (verified 2026-12-21, branch `feat/projects-laserbeakd` at `3509a8b`)

| Fact               | Detail                                                                                                            |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `now[]` entry      | 1 entry: ReceiptVault, status `"Live"`, url `receiptvault.martykokes.com`, 3 repos                                |
| `projects[]` count | 12 entries (marriage … would-by-marty), ordered most technical first                                              |
| Home top-3         | `projects.slice(0, 3)` → marriage, styleguide-generator, segmentor                                                |
| Card morph         | `motion.div layoutId` → `InteractiveCard` → antd `Card` with `soft-card lift project-card`                        |
| Stretched link     | `::after` overlay at z-index 1; `.pills` and `.project-links` at z-index 2                                        |
| Cover              | `.project-cover` overflow hidden, aspect-ratio 8/5; parallax `scale(1.15)` + scroll drift                         |
| Cover images       | 12 × 800×500 `.webp` in `src/assets/projects/`; no `receiptvault.webp`, no `laserbeakd.webp`                      |
| Theme tokens       | lime `--color-primary` fill only with dark text; text accents use `--color-link`                                  |
| Motion guard       | `useMotionOk()` for scroll effects; `usePointerEffects()` for tilt/spotlight; `MotionConfig reducedMotion="user"` |
| Test thresholds    | 100% statements/branches/functions/lines; husky pre-push runs `lint`, `format:check`, `test:coverage`, `build`    |

## Required behaviour

1. **Home page "What I'm working on now"** shows laserbeakd with its status pill, tagline, story, tech, done/next lists, and repo links. No `url` link (laserbeakd has no public web UI).
2. **ReceiptVault appears in the projects grid** on `/projects` (and Home's "Past projects" if it lands in the top 3 — it does not; see position recommendation).
3. **ReceiptVault's card** shows a corner sash reading "In Progress". The sash does NOT appear on the `/projects/receiptvault` detail page.
4. **All existing project entries are untouched** — no reordering, no content changes to the 12 existing entries.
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

Insert ReceiptVault at **index 3** (after `segmentor`, before `dfl-resolutions`). Rationale: it's a full AWS serverless stack with Terraform — more technically dense than DFL Resolutions. The Home page slice `projects.slice(0, 3)` stays `[marriage, styleguide-generator, segmentor]` — unchanged.

### laserbeakd as the `now[]` entry (replaces ReceiptVault entirely)

```ts
export const now: NowProject[] = [
  {
    name: "Laserbeakd", // Q7 default: Title Case like every other card name
    status: "In development",
    tagline: "A laser engraver controller that an AI agent can drive.",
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

| File                                  | Change                                                                                                                                                                                   |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/projects.ts`                | Add `status?: "in-progress"` to `Project`; insert ReceiptVault entry at index 3; replace `now[]` entry with laserbeakd                                                                   |
| `src/components/ProjectCard.tsx`      | Render sash when `p.status` is set; wire accessibility                                                                                                                                   |
| `src/components/ProjectCard.test.tsx` | Add tests: sash present/absent, accessible status text                                                                                                                                   |
| `src/pages/ProjectDetail.tsx`         | No change — sash is card-only                                                                                                                                                            |
| `src/index.css`                       | Add `.project-sash` class (constraints only in this spec; picasso designs it); add `position: relative` to `.project-morph` so an absolutely-positioned sash anchors to the card wrapper |
| `src/assets/projects/`                | Add `receiptvault.webp` (laserbeakd goes in `now[]` only — `NowProject` has no `image` field, so no `.webp` is needed for it)                                                            |
| `src/components/NowFeature.tsx`       | Replace hard-coded `<CloudServerOutlined />` icon with an optional `icon` field on `NowProject` (see open question Q8)                                                                   |
| `src/data/projects.test.ts`           | Add new slugs to uniqueness + URL-safety assertion (auto-pass if slugs are valid)                                                                                                        |
| `src/pages/Projects.test.tsx`         | Heading list grows by 1; test asserts `.map((h) => h.textContent)` — adapts automatically                                                                                                |
| `src/pages/ProjectDetail.test.tsx`    | No change needed — uses `projects[1]` (still styleguide-generator) and finds private project by `!p.url && !p.repo` (still dfl-resolutions); receiptvault has both url and repo          |
| `src/components/NowFeature.test.tsx`  | Tests loop over `now` — adapt automatically to the new single entry; existing assertions for status, tagline, story, tech, done, next, repos all hold                                    |
| `src/pages/Home.test.tsx`             | No change — asserts heading "What I'm working on now" and "Past projects" exist                                                                                                          |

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

| Asset               | What                                                                           | Who produces it                                                                                                                                                           | When                       |
| ------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `receiptvault.webp` | 800×500 screenshot of the live ReceiptVault PWA (archive view or capture flow) | **Fleet produces it**: picasso or cody captures from `receiptvault.martykokes.com`, crops to 800×500, converts to `.webp`. Mantis can capture during QA if the app is up. | Before T2 (content change) |

**laserbeakd needs no image asset:** it lives in `now[]` only — `NowProject` has no `image` field and `NowFeature` renders no screenshot. No `.webp` is imported or needed.

**Fallback for receiptvault.webp:** a solid `--color-surface` placeholder at 800×500 with the project name centred. This keeps the card renderable and tests passing if a live capture isn't ready at build time.

## Open questions for Marty

| #      | Question                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Default (proceed with this unless you say otherwise)                                                                                                                                                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Q1** | **ReceiptVault's `repo` field:** The `Project` interface has one optional `repo: string`, but ReceiptVault has three repos. Link only `receiptvault-web`? Or expand `Project` to support a `repos` list (scope-creep: would touch `ProjectCard`, `ProjectDetail`, `ProjectCard.test.tsx`, `ProjectDetail.test.tsx`)?                                                                                                                                                            | **Single `repo` → `receiptvault-web`.** The detail page and card show one GitHub link. Expanding to multiple repos is a separate follow-up.                                                                                                                                                        |
| **Q2** | **"In Progress" label on ReceiptVault card vs its former "Live" status:** ReceiptVault's `now[]` entry had `status: "Live"`, but the ask is an "In Progress" sash on its card. The contradiction resolves naturally: the `now[]` entry is replaced entirely, and the card's sash reflects that ReceiptVault still has open work (offline/UX polish PRs, end-to-end household testing). Is "In Progress" the right label, or would you prefer something else (e.g. "Polishing")? | **"In Progress"** — it matches the `status` union value and accurately describes the project's state.                                                                                                                                                                                              |
| **Q3** | **laserbeakd's `status` pill label:** The draft says "In development." Alternatives: "MVP built," "Building," "Active." Which reads best on your portfolio?                                                                                                                                                                                                                                                                                                                     | **"In development"** — it's clear, not jargon, and fits the portfolio tone.                                                                                                                                                                                                                        |
| **Q4** | **laserbeakd's story paragraphs:** The two-paragraph draft above covers the architecture and the safety model. Too technical? Missing the "why I built it" angle?                                                                                                                                                                                                                                                                                                               | **Ship the draft and edit after review.** Every claim is grounded in the verified README.                                                                                                                                                                                                          |
| **Q5** | **laserbeakd `url` omission:** laserbeakd has no hosted web UI and no `url` field in its `now[]` entry. `NowFeature` handles missing `url` by skipping the "Visit site" button (line 60 conditional). Confirm this is correct.                                                                                                                                                                                                                                                  | **Correct — no url.** The repo link is the only public surface.                                                                                                                                                                                                                                    |
| **Q6** | **Sash position:** Top-right or top-left corner?                                                                                                                                                                                                                                                                                                                                                                                                                                | **Top-right** — it's the conventional corner for status badges and won't collide with the card's title (left-aligned).                                                                                                                                                                             |
| **Q7** | **laserbeakd display name casing:** The repo and README use lower-case `laserbeakd`, but every other project name on the site is Title Case (`Marriage`, `Segmentor`, `ReceiptVault`). Use `"Laserbeakd"` for the `name` field so it matches the site's convention? Or keep `"laserbeakd"` to match the repo?                                                                                                                                                                   | **`"Laserbeakd"`** — Title Case matches every other project name on the site. The repo slug is lower-case; the display name is separate.                                                                                                                                                           |
| **Q8** | **NowFeature head icon:** The component hard-codes `<CloudServerOutlined />` which makes no sense for a local serial-port daemon. Replace with a per-project optional `icon` field on `NowProject` (defaults to `CloudServerOutlined` if unset)? Or keep one icon and pick a generic one?                                                                                                                                                                                       | **Add optional `icon` field to `NowProject`** (type: `React.ComponentType` or an icon key string). Default to `CloudServerOutlined` for backward compatibility; laserbeakd gets `ApiOutlined` (from `@ant-design/icons`). Cost: interface change + component branch + test coverage on both paths. |

## Explicit consequences of this change

1. **ReceiptVault's "Live" status disappears from the site.** Its former `now[]` entry is removed entirely. The only status a visitor sees is the "In Progress" sash on its projects-grid card.
2. **ReceiptVault's three repos collapse to one.** Only `receiptvault-web` appears as a GitHub link on the card and detail page. The `receiptvault-api` and `receiptvault-infra` repos are no longer linked anywhere on martykokes.com.

## Ticket breakdown

Marty's convention: Jira project SITE on his Atlassian site. Five tickets, ordered.

| #           | Title                                                                 | Owner      | Scope                                                                                                                                                                                                                                                                                                                                                                                                                         | Hands off                                                                                      |
| ----------- | --------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **SITE-XX** | Design: "In Progress" card sash                                       | `@picasso` | CSS-only corner sash on `.project-card` at 375/768/1440, light + dark themes, all constraints from the Sash design brief above. Deliver a single commit with the CSS change and a screenshot grid showing every breakpoint × theme combination.                                                                                                                                                                               | → `@cody` (a `.project-sash` class in `index.css` plus the DOM placement in `ProjectCard.tsx`) |
| **SITE-XX** | Content + data: laserbeakd now[] entry, ReceiptVault projects[] entry | `@cody`    | Update `src/data/projects.ts`: add `status` field to `Project`, insert ReceiptVault at index 3, replace `now[]` with laserbeakd entry. Add optional `icon` field to `NowProject`. Add `receiptvault.webp` (placeholder accepted) to `src/assets/projects/` and import it. All existing tests must still pass.                                                                                                                 | → `@cody` (sash ticket)                                                                        |
| **SITE-XX** | Sash component + CSS + tests                                          | `@cody`    | Render sash in `ProjectCard.tsx` per the placement pseudocode above. Add `.project-sash` CSS. Add tests: sash renders when `status` is set, absent when undefined, visually-hidden `.sr-only` status text present for screen readers. 100% branch coverage on the new conditional.                                                                                                                                            | → `@mantis` (QA)                                                                               |
| **SITE-XX** | Browser QA: 375/768/1440, dark theme, no overflow                     | `@mantis`  | Verify: (a) laserbeakd's now card renders correctly on Home, (b) ReceiptVault card shows "In Progress" sash on `/projects` but NOT on `/projects/receiptvault`, (c) no horizontal overflow at any breakpoint, (d) dark theme sash is legible (lime fill + dark text), (e) all links work (laserbeakd's repo, ReceiptVault's site + repo), (f) keyboard navigation: ReceiptVault card is reachable and operable via Tab/Enter. | → `@rev` (audit)                                                                               |
| **SITE-XX** | Pre-merge diff audit                                                  | `@rev`     | Diff the branch against `origin/master`. Verify: only the files listed in this spec are changed; no existing project entry is modified; the sash is card-only; `now[]` has exactly one entry (laserbeakd); the `projects[]` array has 13 entries with unique slugs; all test assertions still hold.                                                                                                                           | Merge to `master`                                                                              |

## Test plan and gate commands

### Existing tests — expected outcomes

| Test file                             | What changes                                                                                                                                          | Expected result                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/projects.test.ts`           | 13 slugs instead of 12                                                                                                                                | Passes — new slugs are unique and URL-safe                                                                                                                                                                                                                                                                                                     |
| `src/components/NowFeature.test.tsx`  | `now[]` replaced with laserbeakd                                                                                                                      | Passes — tests loop over `now`; asserts `project.name`, `status`, `tagline`, `story` paragraphs, `tech`, `done`/`next` lists, `repos` links. laserbeakd has no `url`, so `projectsWithUrls` will be `[]` and `siteLinks.length` will be `0` — test passes. `repos` assertion loops over `project.repos` — 1 entry for laserbeakd, test passes. |
| `src/components/ProjectCard.test.tsx` | Uses `projects[0]` (marriage) — unchanged. New test cases needed for sash                                                                             | Existing 5 tests pass unchanged. Need new tests (see below).                                                                                                                                                                                                                                                                                   |
| `src/pages/Projects.test.tsx`         | Heading list grows by 1                                                                                                                               | Passes — `.map((h) => h.textContent)` adapts to 13 names                                                                                                                                                                                                                                                                                       |
| `src/pages/Home.test.tsx`             | No assertions touch project count or names directly                                                                                                   | Passes unchanged                                                                                                                                                                                                                                                                                                                               |
| `src/pages/ProjectDetail.test.tsx`    | Uses `projects[1]` (styleguide-generator); private-project test finds `dfl-resolutions` by `!p.url && !p.repo` — ReceiptVault has both, doesn't match | Passes unchanged. New route `/projects/receiptvault` resolves correctly (tested implicitly by slug-resolution logic — `projects.find(x => x.slug === slug)`)                                                                                                                                                                                   |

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
   - (Existing test line 53 `screen.getAllByRole("link", { name: /Visit site/ })` will throw if no matches — it uses `getAllByRole` which errors on zero. Need to adjust: the test currently asserts `siteLinks.length === projectsWithUrls.length` where `projectsWithUrls` is `now.filter(p => p.url)`. Since laserbeakd has no url, `projectsWithUrls` is `[]`, so `getAllByRole` should return 0. Actually `getAllByRole` with zero matches returns `[]`, it doesn't throw. `getByRole` throws; `getAllByRole` returns `[]` for zero matches. So the test passes.)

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

- [ ] `src/data/projects.ts`: `Project` has `status?: "in-progress"`; ReceiptVault at index 3 with `status: "in-progress"`; `now[]` has exactly one entry: laserbeakd
- [ ] `src/data/projects.ts`: laserbeakd's `now[]` entry has no `url` field
- [ ] `src/data/projects.ts`: ReceiptVault's `repo` points to `receiptvault-web`
- [ ] `src/assets/projects/receiptvault.webp` exists (placeholder accepted; laserbeakd needs no `.webp` — it's `now[]`-only)
- [ ] Home page renders laserbeakd under "What I'm working on now" with status pill "In development," story paragraphs, tech pills, done/next lists, and a single repo link to `mkokes/laserbeakd`. No "Visit site" button.
- [ ] Home page "Past projects" shows marriage, styleguide-generator, segmentor (unchanged top 3)
- [ ] `/projects` page shows 13 project cards; ReceiptVault's card has a lime "In Progress" corner sash
- [ ] `/projects/receiptvault` detail page shows the project WITHOUT a sash
- [ ] Sash is `aria-hidden="true"`; a visually-hidden `.sr-only` span announces "In Progress" to screen readers
- [ ] Sash renders correctly in light and dark themes: lime `--color-primary` fill, dark text, legible contrast
- [ ] No horizontal overflow at 375 px, 768 px, or 1440 px viewport widths
- [ ] `prefers-reduced-motion: reduce` keeps the sash static
- [ ] All 13 project slugs are unique and match `^[a-z0-9]+(-[a-z0-9]+)*$`
- [ ] `npm run lint`, `npm run format:check`, `npm run test:coverage`, `npm run build` all exit 0 with 100% coverage
- [ ] No existing project entry is modified
