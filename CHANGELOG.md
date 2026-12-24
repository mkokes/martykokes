# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- A Tailscale architecture diagram on `/workflow` in its own "How it runs: phone, workstation, server" section (after the pipeline), with the explanation as prose under the heading and a one-line caption under the drawing: phone (Hermes web client), workstation (gateway + 8 profiles) and model server (llama.cpp) inside one tailnet boundary, with the single egress to OpenRouter and OpenRouter's Broadcast to Langfuse. Built with the `diagram-design` skill in the Kokes skin, shipped as light **and** dark rasters selected by theme. Replaces the old model-routing SVG.
- A "How I build with a crew of agents" page at `/workflow`: the AI-agent development workflow in show-and-tell form — the seven-agent crew with their models, the eight-stage pipeline (with the swimlane diagram), the two human gates, why each model was chosen, and the first outage story. Linked from the header and mobile menu as "Workflow".

- Scout joins the crew as the research agent: cited answers to the questions the other five would otherwise guess at (what already exists, what the docs say, who else does this). New Scout avatar on the crew card.

- Segmentor and Soteria Model project cards (with Segmentor featured in the top three on the home page).
- GPL-3.0-or-later license (`LICENSE`).
- Tours project card, linking to the 360° photo albums at tours.martykokes.com.
- Tours link in the header and mobile menu, pointing to tours.martykokes.com, which uses the same navigation.
- A page for each project at `/projects/<slug>`. Clicking a project card morphs the card into its page, and Back morphs it back into place, returning you to where you were on the list.
- Animations with [Motion](https://motion.dev): your name spells itself out letter by letter on the home page; sections reveal part by part as they scroll in; tech and skill pills pop in and wobble on hover; project and "What I do" cards tilt toward the mouse with a lime glare and lit border; project screenshots drift with scroll; the Experience timeline draws itself as you scroll; a lime bar under the header shows scroll progress; pages slide between each other; and the header's current-page dot slides between links. Visitors who prefer reduced motion get fades without movement, and tilt and parallax are off for them and on touch screens.

### Changed

- The `/workflow` page now reflects the current fleet: Rubber Ducky runs Gemini 4 Neon and Cody runs Gemini 4 Hydrogen; the fallback card and architecture prose describe the two-layer chain (an in-router OpenRouter model fallback, then Nous Portal — the old three-hop Ollama chain is gone); the cost card quotes per-turn rates from the OpenRouter ledger instead of an unmeasured per-feature figure; and the tracing card and architecture diagram include the loopback LiteLLM tap that sends local-model traces to Langfuse alongside OpenRouter's Broadcast.
- The `/workflow` page now opens with a hero: a one-line thesis and a three-item proof strip (8 named agents · 2 human gates · self-hosted M4000 offload), instead of a flat heading over three equal-weight paragraphs. The paragraph about the crew's names and per-role models moved into the crew section it introduces, and the runbook caveat moved to the page footer. Scout's card no longer claims a crew count ("the rest of the crew") so it cannot drift again.
- Corrected the Langfuse claim on the `/workflow` page. It was framed as "Cody and Rev are trialling Langfuse"; traces actually arrive via OpenRouter's account-wide **Broadcast** feature, which needs no code changes and no per-agent wiring, and covers every model call in the fleet. The decision card, the routing diagram's labels and its screen-reader text now say that.
- The `/workflow` page's "When it breaks" section now makes the self-improving part explicit: a postmortem produces a rule that goes into the crew's own instructions, loaded by every agent on its next turn — with two concrete examples ("never assume the fallback route has credentials", "check a model name against the live config before it goes on a page").
- The orchestrator is **Sauron** on the `/workflow` page (and in the swimlane diagram's lane labels and screen-reader text), matching the agent's actual name. "Hermes" is the software it runs on; the card had been using the software's name for the agent. Avatar asset renamed to `sauron.webp`.
- Re-optimised the crew's models for cost and independent review: cloud inference now runs entirely through OpenRouter with one local model behind each agent, so a provider outage — or an empty balance — degrades to slow instead of dead. Cody is on DeepSeek V4 Pro, Rev on GLM 5.4 (deliberately a different model family from the one writing the code), Picasso on Gemini 4 Hydrogen, Mantis on Gemini 3.8 Flash, and Rubber Ducky on DeepSeek V4 Pro.
- Removed Hermitic from the home page's "What I'm working on now" section — the Android client is no longer being pursued.
- Rebuilt the `/workflow` pipeline figure as a live swimlane diagram rather than a screenshot: it scales to the page, follows the light/dark theme, and labels each owner's lane with their avatar. The crew cards on the same page show those avatars too.
- Updated ReceiptVault progress on the home page with offline/UX polish PRs and its AWS deploy status.
- Updated ReceiptVault status on the home page to Live (`receiptvault.martykokes.com`) after its first AWS deploy.
- Updated Would? By Marty tech stack (PWA and GitHub Pages instead of Turborepo) and refreshed project screenshots for Would? By Marty, Tours and Fretomaton.
- New home page intro: "Developer by trade, maker by nature", covering software, AI, mechanical projects, electronics and woodworking.

## [1.0.0] - 2026-10-28

### Added

- React + Ant Design resume site, replacing the old WordPress site.
- Multipage routing (Home, About, Experience, Projects, Contact) with a Formspree contact form and 100% test coverage enforced in CI.
- Profile photo in the home page hero.
- Installable PWA: maskable and iOS icons, manifest shortcuts and offline caching.
- Projects page with screenshot cards, plus "What I'm working on now" and "Past projects" sections on the home page.
- Fretomaton in the projects list.
- README, AGENTS.md, CLAUDE.md and this changelog.

### Changed

- Visual refresh: warm sage palette, Fraunces headings with Inter body text, restyled header, cards and timeline.
- Site is served from the domain root at martykokes.com.
- The home page's "View more projects" link is now a button below the project cards.
- The theme toggle is now a Light / System / Dark control that defaults to System.

### Removed

- The "My sites" section is no longer shown.

[Unreleased]: https://github.com/mkokes/martykokes/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/mkokes/martykokes/releases/tag/v1.0.0
