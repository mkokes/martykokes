/**
 * Portfolio version of my agentic development workflow. The full runbook (ticket
 * anatomy, Jira state rules, routing labels) lives in my internal wiki — this is
 * the show-and-tell tour for the site.
 */

import codyAvatar from "../assets/workflow/avatars/cody.webp";
import sauronAvatar from "../assets/workflow/avatars/sauron.webp";
import mantisAvatar from "../assets/workflow/avatars/mantis.webp";
import picassoAvatar from "../assets/workflow/avatars/picasso.webp";
import revAvatar from "../assets/workflow/avatars/rev.webp";
import rubberDuckyAvatar from "../assets/workflow/avatars/rubber-ducky.webp";
import scoutAvatar from "../assets/workflow/avatars/scout.webp";
import sideshowAvatar from "../assets/workflow/avatars/sideshow.webp";

export const crewIntro =
  "My day-to-day looks different from most frontend engineers': I ship with a persistent crew of AI agents. Each one has a name, a defined role, its own memory of our projects, and a model chosen for the job it does — not one big model doing everything badly.";

export const workflowWikiNote =
  "The full runbook — ticket anatomy, board rules, routing labels — stays in my wiki. What's above is what it feels like from the outside.";

/**
 * Prose under the "How it runs" heading. It lives above the drawing and is the figure's
 * text equivalent — the rasters are decorative rasters with no alt, so this paragraph has
 * to carry the meaning on its own: name the transport, the machines, the one egress, and
 * what the dashed edges mean.
 */
export const tailnetDiagramProse =
  "Nothing is exposed to the internet. The phone runs the Hermes web client and reaches the workstation over the Tailscale tailnet — WireGuard, over HTTPS. The workstation runs the gateway and all eight agent profiles. Cloud models are called on OpenRouter; OpenRouter broadcasts a copy of every call to Langfuse for traces and cost. Local inference runs through a loopback LiteLLM tap on the workstation in front of the model server — llama.cpp serving Qwen 2.5 7B — which sends its own trace copy to Langfuse, tagged with the calling agent. Each specialist bot routes with an OpenRouter primary and an in-router model fallback, then falls to a Nous Portal model if OpenRouter itself fails (that fallback call is not traced); Sideshow runs local llama.cpp first, then the same Nous fallback. Dashed lines are copies of a call, not calls of their own.";

/** One line under the drawing. The paragraph above it carries the full explanation. */
export const tailnetDiagramCaption =
  "Only the workstation leaves the tailnet, and only for model calls — dashed lines are copies of calls sent to Langfuse, not requests of their own.";

export interface CrewMember {
  name: string;
  role: string;
  model: string;
  /** 256px rounded webp. Decorative — the name beside it carries the meaning. */
  avatar: string;
  description: string;
}

export const crew: CrewMember[] = [
  {
    name: "Sauron",
    role: "Orchestrator",
    model: "DeepSeek V4.1 Flash",
    avatar: sauronAvatar,
    description:
      "The front door. Takes requests from my phone or Slack, restates the ask, routes the work, owns the board and the wiki.",
  },
  {
    name: "Rubber Ducky",
    role: "Planner",
    model: "Gemini 4 Neon",
    avatar: rubberDuckyAvatar,
    description:
      "Turns a half-formed idea into a spec and a sliced backlog, and argues with me until the scope is sharp.",
  },
  {
    name: "Picasso",
    role: "Design",
    model: "Gemini 4 Hydrogen",
    avatar: picassoAvatar,
    description:
      "Turns specs into a contract Cody can build without inventing: UI states, design tokens, accessibility roles.",
  },
  {
    name: "Cody",
    role: "Implementer",
    model: "Gemini 4 Hydrogen",
    avatar: codyAvatar,
    description:
      "Writes the code and the tests, opens the pull request, and hands off with proof it runs.",
  },
  {
    name: "Mantis",
    role: "QA",
    model: "Gemini 3.8 Flash",
    avatar: mantisAvatar,
    description:
      "Tries to break it on a real preview before I ever look: flows, keyboard paths, console and network sweeps.",
  },
  {
    name: "Rev",
    role: "Auditor",
    model: "GLM 5.4",
    avatar: revAvatar,
    description:
      "Reviews the diff like a hostile senior engineer — and runs a different model family than Cody on purpose.",
  },
  {
    name: "Scout",
    role: "Research",
    model: "DeepSeek V4.1 Flash",
    avatar: scoutAvatar,
    description:
      "Answers the questions the rest of the crew would otherwise guess at: what already exists, what the docs actually say, who else does this — cited, not invented.",
  },
  {
    name: "Sideshow",
    role: "Offload",
    model: "Qwen 2.5 7B · Server",
    avatar: sideshowAvatar,
    description:
      "The intern: cron jobs, summaries, formatting. Runs on my dedicated Quadro M4000 llama.cpp server over Tailscale, so it costs nothing.",
  },
];

/**
 * Hero copy. It sits *after* `crew` so the agent count derives from the array instead of
 * being restated — the same drift that put "the other five" on Scout's card. The gate
 * count stays literal because only two things are approval gates: the third card in
 * `gates` is a refusal rule, not a gate, so `gates.length` would be the wrong number.
 */
export interface WorkflowHero {
  eyebrow: string;
  thesis: string;
  proof: string[];
}

export const workflowHero: WorkflowHero = {
  eyebrow: "Agentic workflow · live fleet",
  thesis: `I talk to one agent on my phone or Slack. ${crew.length} specialists spec, design, build, QA and audit the work — and two decisions still belong to me.`,
  proof: [`${crew.length} named agents`, "2 human gates", "Self-hosted M4000 offload"],
};

export interface Stage {
  step: string;
  title: string;
  owner: string;
  text: string;
}

export const stages: Stage[] = [
  {
    step: "1",
    title: "Intake",
    owner: "Sauron",
    text: "One sentence restating what I asked for, the questions that would make it wrong, and which kind of work this actually is — build, fix, review or research — before anything starts.",
  },
  {
    step: "2",
    title: "Spec",
    owner: "Rubber Ducky",
    text: "A gap analysis of what exists versus what I asked for, ranked by severity, before anything is written.",
  },
  {
    step: "3",
    title: "Plan",
    owner: "Rubber Ducky",
    text: "A phased roadmap and sliced tickets. Nothing gets created until I approve the shape.",
  },
  {
    step: "4",
    title: "Design",
    owner: "Picasso",
    text: "States, tokens and accessibility roles, so the build doesn't invent its own UI mid-flight.",
  },
  {
    step: "5",
    title: "Build",
    owner: "Cody",
    text: "Branch, code, tests, pull request. Failures here are cheap and boring, which is the point.",
  },
  {
    step: "6",
    title: "QA",
    owner: "Mantis",
    text: "Real preview, real flows, real console — the browser is the judge, not the ticket text.",
  },
  {
    step: "7",
    title: "Audit",
    owner: "Rev",
    text: "Security, data safety and regressions, on the diff itself rather than what the ticket claims.",
  },
  {
    step: "8",
    title: "Ship",
    owner: "Me",
    text: "I approve the merge, then the crew lands it, closes the board and updates the docs.",
  },
];

export interface Gate {
  title: string;
  text: string;
}

export const gates: Gate[] = [
  {
    title: "I approve the plan",
    text: "No tickets, no pages, no code until I say go. The crew returns a proposal and waits.",
  },
  {
    title: "I approve the merge",
    text: "A clean audit says nothing changed dangerously — not that the right thing changed. After the audit, I see the verdict, the diff summary and anything that drifted from the plan. Product code only: dependency bumps, docs and chores still ship on their own.",
  },
  {
    title: "Some things are refusals, not escalations",
    text: "No bot types a password, accepts terms of service, or quietly deletes a failing test to get green.",
  },
];

export interface Decision {
  title: string;
  text: string;
}

export const decisions: Decision[] = [
  {
    title: "Writer and auditor run different labs",
    text: "Cody builds on Google's Gemini 4 Hydrogen and Mantis QAs on the cheaper Gemini 3.8 Flash; Rev audits the diff on Z.ai's GLM 5.4 — a different lab from the one that wrote the code, so a defect that reads as fine to the writer looks wrong to the auditor.",
  },
  {
    title: "Cost is budgeted by role",
    text: "The models that take the most turns are the cheap ones: DeepSeek V4.1 Flash for the orchestrator and research, Gemini 3.8 Flash for QA. The design, build and planning turns run on Gemini 4 (Hydrogen and Neon), and only the audit's short verdicts touch GLM 5.4. Per turn that runs from about a tenth of a cent to a few cents — and a bad week shows up in one balance.",
  },
  {
    title: "The cheap work runs at home",
    text: "Scheduled jobs and summarisation run on the dedicated GPU server (llama.cpp, Qwen 2.5 7B) first, reached through a loopback LiteLLM tap that traces each call; when it is unavailable the work falls back to a cloud model.",
  },
  {
    title: "Failover is part of the design",
    text: "Each specialist runs two layers of fallback: every OpenRouter request carries an alternate model in the same call (a Google model can drop to GLM 5.4 or DeepSeek V4 Pro), and if OpenRouter itself fails the turn falls to DeepSeek V4.1 Flash on the Nous Portal. Sideshow inverts it: the local llama.cpp server first, then Nous. If a provider fails — or the balance runs out — the turn degrades to slower, not dead.",
  },
  {
    title: "Traces, not guesswork",
    text: "OpenRouter's Broadcast ships every cloud model call to Langfuse — no code changes, no per-agent wiring, and the request's user tag names the agent on each trace. Local model calls reach Langfuse through the LiteLLM tap in front of llama.cpp, tagged by the calling profile's key. Each traced turn carries latency, tokens and cost (a Nous Portal fallback call is not traced), so a bad week shows up in a chart instead of a hunch.",
  },
];

export const workflowOutro = [
  "This crew broke on its first real day: a provider's spend cap tripped mid-session and the fallback was pointed at a route with no credentials, so the turn died after three retries. The fix was one line per agent — and the failure mode now lives in the runbook next to the fix.",
  "That's the loop I actually like. The agents ship the features; when they break something, the postmortem is written before the next ticket starts.",
  "And this is the part I didn't expect: the process improves itself. A postmortem doesn't only produce a code fix, it produces a rule — and the rule gets written into the crew's own instructions, in one place, so every agent loads it on the next turn. “Never assume the fallback route has credentials” started as an outage. “Check a model name against the live config before it goes on a page” started as a stale line on this page. Several of the guardrails above exist because something broke without them.",
];

/** One lane of the pipeline diagram: the owner, its avatar, and the steps it owns. */
export type DiagramLane =
  | { id: string; name: string; avatar: string; human?: false }
  | { id: string; name: string; human: true };

export const diagramLanes: DiagramLane[] = [
  { id: "sauron", name: "Sauron", avatar: sauronAvatar },
  { id: "ducky", name: "Rubber Ducky", avatar: rubberDuckyAvatar },
  { id: "marty", name: "Marty", human: true },
  { id: "picasso", name: "Picasso", avatar: picassoAvatar },
  { id: "cody", name: "Cody", avatar: codyAvatar },
  { id: "mantis", name: "Mantis", avatar: mantisAvatar },
  { id: "rev", name: "Rev", avatar: revAvatar },
];

export interface DiagramNode {
  id: string;
  /** Id of the lane the node sits in. */
  lane: string;
  title: string;
  sub: string;
  /** Left offset in px inside the lane track, on the diagram's fixed canvas. */
  left: number;
  /** Human gates are filled lime rather than white. */
  human?: boolean;
}

export const diagramNodes: DiagramNode[] = [
  { id: "intake", lane: "sauron", title: "Intake", sub: "restate · route", left: 14 },
  { id: "close", lane: "sauron", title: "Close", sub: "merge · done", left: 844 },
  { id: "spec", lane: "ducky", title: "Spec", sub: "gap analysis", left: 172 },
  { id: "plan", lane: "ducky", title: "Plan", sub: "tickets · gates", left: 320 },
  {
    id: "appPlan",
    lane: "marty",
    title: "Approves plan",
    sub: "no writes yet",
    left: 320,
    human: true,
  },
  {
    id: "appMerge",
    lane: "marty",
    title: "Approves merge",
    sub: "after audit",
    left: 844,
    human: true,
  },
  { id: "design", lane: "picasso", title: "Design", sub: "tokens · states", left: 468 },
  { id: "build", lane: "cody", title: "Build", sub: "tests · PR", left: 616 },
  { id: "qa", lane: "mantis", title: "QA", sub: "preview run", left: 750 },
  { id: "audit", lane: "rev", title: "Audit", sub: "diff audit", left: 844 },
];
