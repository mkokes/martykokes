export interface Job {
  company: string;
  title: string;
  start: string;
  end: string;
  highlights: string[];
}

export const experience: Job[] = [
  {
    company: "BI Worldwide",
    title: "Senior Frontend Engineer",
    start: "July 2021",
    end: "Present",
    highlights: [
      "Build and maintain multi-brand hub portals for Fortune 500 automotive clients, along with admin consoles and a call-center application (React, TypeScript, Ant Design, TanStack Query).",
      "Maintain the shared libraries behind roughly 30 frontend apps: a React component library with Storybook, an OIDC / AWS Cognito authentication library, fetch, form and reporting utilities, and shared lint, format and git-hook configs.",
      "Led org-wide tooling rollouts, including moving the frontend repos from ESLint to oxlint/oxfmt with a shared Husky config and upgrading 30 repos to TypeScript 6, with AI coding agents doing the per-repo work in parallel.",
      "Build and maintain shared GitLab CI/CD pipeline templates for frontend apps and backend services, including Kubernetes deploys through Kustomize.",
      "Write Go services when the work calls for it: a document OCR service on AWS Textract and S3, an AI assistant service with site-content search, tool-based answers and an evaluation suite, and a developer dashboard that pulls together Jira, GitLab and Confluence.",
      "Created the team's library of Claude Code skills, which automates merge requests, code review, security triage and patching, and documentation upkeep.",
      "Run weekly security triage and patching, and fixed external security-rating findings with CloudFront security headers and a Content Security Policy (Terraform).",
    ],
  },
  {
    company: "LuminFire",
    title: "Software Engineer",
    start: "November 2015",
    end: "July 2021",
    highlights: [
      "Developed custom WordPress themes and plugins based on client requirements.",
      "Built headless WordPress installations using the WordPress REST API and WP GraphQL.",
      "Integrated WordPress with external data sources using in-house tools and public APIs.",
      "Used React, React Native and Ionic to build web and mobile apps.",
      "Trained fellow developers.",
      "Gathered project requirements from clients and built estimates from discovery work.",
    ],
  },
  {
    company: "ECM Publishers, Inc.",
    title: "Front End Developer",
    start: "2010",
    end: "November 2015",
    highlights: [
      "Designed and built a custom responsive WordPress theme from scratch, used across all ECM News publications.",
      "Built an online classified-ads front end with a PHP MVC framework, HTML5, jQuery UI and CSS3 (The Ad Spider).",
      "Extended WordPress themes with JavaScript and jQuery for better navigation and animation.",
      "Migrated 11 content-heavy sites from Joomla to WordPress.",
      "Provided training, documentation and support to internal and external customers.",
    ],
  },
  {
    company: "Shamrock Mopeds",
    title: "Owner",
    start: "March 2010",
    end: "January 2011",
    highlights: [
      "Ran a side business with a friend restoring vintage scooters and mopeds.",
      "Did service and maintenance work for customers.",
    ],
  },
  {
    company: "ECM Publishers, Inc.",
    title: "IT Support Specialist",
    start: "2003",
    end: "2010",
    highlights: [
      "Maintained and supported desktops and servers.",
      "Consolidated three NT domains into a single Active Directory domain.",
      "Managed internal and external DNS.",
      "Worked across Linux, Unix, OS X, OS/400 and Windows.",
    ],
  },
  {
    company: "Interstate Companies, Inc.",
    title: "Helpdesk Level II",
    start: "2000",
    end: "2002",
    highlights: ["Provided tier II help desk support.", "Handled network administration tasks."],
  },
];

export const education = [
  {
    school: "Brown Institute",
    years: "1999–2001",
    detail: "PC/LAN program: DOS 6.22, networking technologies, Novell, Macintosh, Windows NT.",
  },
  {
    school: "Dunwoody Institute",
    years: "1996–1998",
    detail: "Electrical and electronic theory, electric motors, commercial and residential wiring.",
  },
];
