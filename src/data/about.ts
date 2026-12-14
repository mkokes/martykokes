export const aboutIntro = [
  "I'm a senior frontend engineer who builds web and mobile applications, mostly with React and TypeScript. I got here by an unusual route: I started in IT support and systems administration in 2000, moved into front-end development in 2010, and have been building for the web ever since.",
  "That mix means I care about the whole picture, from the design system and the build pipeline to how the thing gets deployed and supported.",
  "At BI Worldwide I build React and TypeScript platforms for Fortune 500 automotive clients, plus the component, authentication and tooling libraries they share. More and more of my work is engineering leverage: standardizing tooling across 30+ frontend repos, maintaining CI/CD templates, and putting AI coding agents to work on large migrations, code review and security patching.",
];

export interface WhatIDo {
  title: string;
  description: string;
  icon: "code" | "mobile" | "tool" | "cloud" | "api" | "robot";
}

export const whatIDo: WhatIDo[] = [
  {
    title: "Web applications",
    description: "React and TypeScript apps with Vite, Ant Design, Redux and solid test coverage.",
    icon: "code",
  },
  {
    title: "Mobile apps",
    description: "Cross-platform apps with React Native, Expo and Ionic.",
    icon: "mobile",
  },
  {
    title: "AI & agentic systems",
    description:
      "Autonomous agent runtimes (Hermes Agent, OpenCode, Claude Code), local model inference with Ollama and llama.cpp, and AI-accelerated workflows with Augment and Google AI Studio.",
    icon: "robot",
  },
  {
    title: "Shared libraries & tooling",
    description:
      "Component libraries, authentication libraries, shared lint and format configs, and GitLab CI/CD pipeline templates that teams reuse.",
    icon: "tool",
  },
  {
    title: "Backend & cloud",
    description:
      "Go services when the work calls for it, with Docker and Terraform on AWS, Google Cloud and Cloudflare.",
    icon: "cloud",
  },
  {
    title: "WordPress & headless CMS",
    description: "Custom themes and plugins, plus headless builds on the REST API and WP GraphQL.",
    icon: "api",
  },
];
