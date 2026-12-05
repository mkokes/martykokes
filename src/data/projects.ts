import casserollers from "../assets/projects/casserollers.webp";
import dflResolutions from "../assets/projects/dfl-resolutions.webp";
import fretomaton from "../assets/projects/fretomaton.webp";
import hexcalculator from "../assets/projects/hexcalculator.webp";
import marriage from "../assets/projects/marriage.webp";
import martysgarage from "../assets/projects/martysgarage.webp";
import segmentor from "../assets/projects/segmentor.webp";
import soteriaModel from "../assets/projects/soteria-model.webp";
import styleguideGenerator from "../assets/projects/styleguide-generator.webp";
import toolbox from "../assets/projects/toolbox.webp";
import tours from "../assets/projects/tours.webp";
import wouldbymarty from "../assets/projects/wouldbymarty.webp";

export interface Project {
  /** URL segment for the project's page, /projects/<slug>. */
  slug: string;
  name: string;
  blurb: string;
  tech: string[];
  /** Live site. Omit when there's nothing public to visit. */
  url?: string;
  /** Source repo. Omit when the repo is private. */
  repo?: string;
  image: string;
}

export interface Link {
  label: string;
  url: string;
}

export interface NowProject {
  name: string;
  status: string;
  tagline: string;
  url?: string;
  icon?: "cloud" | "mobile";
  story: string[];
  tech: string[];
  done: string[];
  next: string[];
  repos: Link[];
}

export const projectsIntro =
  "Things I build in my spare time, mostly for the people and hobbies I care about.";

// Ordered most technical first.
export const projects: Project[] = [
  {
    slug: "marriage",
    name: "Marriage",
    blurb:
      "The three-deck rummy of Dashain nights, rebuilt so family can play together wherever they are. Start a table, share a four-letter code, and you're in. Every house rule is configurable, and bots fill the empty seats.",
    tech: ["React", "TypeScript", "Cloudflare Workers", "Durable Objects", "WebSockets", "PWA"],
    url: "https://cards.martykokes.com",
    repo: "https://github.com/mkokes/marriage",
    image: marriage,
  },
  {
    slug: "styleguide-generator",
    name: "Styleguide Generator",
    blurb:
      "A step-by-step wizard for a brand's colors, type, spacing and rules. It checks every color pairing for contrast, previews the result live, and writes it all out as a STYLEGUIDE.md for AI coding agents plus CSS, Tailwind and design-token files. It's what styles this site.",
    tech: ["React", "TypeScript", "Ant Design", "OKLCH", "Design tokens", "PWA"],
    url: "https://mkokes.github.io/styleguide-generator/",
    repo: "https://github.com/mkokes/styleguide-generator",
    image: styleguideGenerator,
  },
  {
    slug: "segmentor",
    name: "Segmentor",
    blurb:
      "A studio for designing segmented and stave woodturned bowls and vases. Sculpt a vessel profile with Bezier curves, paint feature-ring patterns, preview the glue-up and turned shape in 3D, check wall clearances, and print kerf-accurate cut sheets and 1:1 shop templates offline.",
    tech: ["React", "TypeScript", "Three.js", "Vite", "PWA"],
    url: "https://segmentor.wouldbymarty.com",
    repo: "https://github.com/mkokes/segmentor",
    image: segmentor,
  },
  {
    slug: "dfl-resolutions",
    name: "DFL Resolutions",
    blurb:
      "A helper I built while volunteering for the DFL caucus. Upload photos or scans of handwritten resolution proposals, and Google Cloud Vision reads them. Reviewers correct the OCR draft side by side with the scan, then sort, edit and consolidate resolutions by category and export them to CSV. Every edit is versioned.",
    tech: ["React", "TypeScript", "TanStack Query", "Express", "PostgreSQL", "Google Cloud Vision"],
    image: dflResolutions,
  },
  {
    slug: "tours",
    name: "Tours",
    blurb:
      "360° photo albums of places I've been. Drag to look around, follow arrows from one panorama to the next, and see where each was taken on a small map. Drop photos straight off the camera into a folder and the build resizes them and strips their GPS data.",
    tech: ["TypeScript", "Photo Sphere Viewer", "Three.js", "Leaflet", "Vite", "PWA"],
    url: "https://tours.martykokes.com",
    repo: "https://github.com/mkokes/tours",
    image: tours,
  },
  {
    slug: "moped-toolbox",
    name: "Moped Toolbox",
    blurb:
      "Pocket calculators I wanted in the garage: pick your bike and sprockets to see engine RPM and top speed, or work out how much two-stroke oil goes in the tank. Works offline once it's on your phone.",
    tech: ["React", "Ant Design", "TypeScript", "Vite", "PWA"],
    url: "https://toolbox.martysgarage.info",
    repo: "https://github.com/mkokes/toolbox",
    image: toolbox,
  },
  {
    slug: "casserollers",
    name: "Casserollers",
    blurb:
      "The home of my Minneapolis moped gang. I moved it off WordPress to a fast static site with rally pages, a ride map, countdowns and calendar downloads, and kept every old link working.",
    tech: ["Astro", "TypeScript", "Leaflet", "GitHub Pages"],
    url: "https://casserollers.com",
    repo: "https://github.com/mkokes/casserollers",
    image: casserollers,
  },
  {
    slug: "fretomaton",
    name: "Fretomaton",
    blurb:
      "Printable fretboard templates for the guitars and ukuleles I build. Pick an instrument and scale length and it lays out every fret slot at true 1:1 scale, with bridge compensation for your string gauges. Works offline once installed.",
    tech: ["React", "TypeScript", "Tailwind CSS", "DaisyUI", "SVG", "PWA"],
    url: "https://fretamaton.wouldbymarty.com/",
    repo: "https://github.com/mkokes/Fretomaton",
    image: fretomaton,
  },
  {
    slug: "hexagon-tabletop-calculator",
    name: "Hexagon Tabletop Calculator",
    blurb:
      "A planner for my hexagon-tile tabletops. Set the table size, tile size and gap, and it works out how many hexagons to cut and how much epoxy to pour, with a live woodgrain preview of the layout.",
    tech: ["React", "TypeScript", "Ant Design", "SVG", "Vite"],
    url: "https://hexcalculator.wouldbymarty.com/",
    repo: "https://github.com/mkokes/hexcalculator",
    image: hexcalculator,
  },
  {
    slug: "soteria-model",
    name: "Soteria Model",
    blurb:
      "An open-source field guide and blueprint for community-owned mutual aid and protection networks. Built in English, Spanish, Somali and Arabic with printable Know Your Rights cards and offline PWA access so pages stay readable without a connection.",
    tech: ["Astro", "Starlight", "TypeScript", "PWA", "GitHub Pages"],
    url: "https://soteriamodel.com",
    repo: "https://github.com/mkokes/soteria-model",
    image: soteriaModel,
  },
  {
    slug: "martys-garage",
    name: "Marty's Garage",
    blurb:
      "My build logs, how-tos and reference tables from a garage full of vintage mopeds and small motorcycles. Migrated from WordPress, with full-text search and downloadable manuals.",
    tech: ["Astro", "MDX", "Pagefind", "GitHub Pages"],
    url: "https://martysgarage.info",
    repo: "https://github.com/mkokes/martysgarage-astro",
    image: martysgarage,
  },
  {
    slug: "would-by-marty",
    name: "Would? By Marty",
    blurb:
      "A landing page for my woodworking. A video hero shows the shop, and my latest Instagram posts are pulled in when the site rebuilds each day.",
    tech: ["React", "TypeScript", "Vite", "PWA", "GitHub Actions", "GitHub Pages"],
    url: "https://wouldbymarty.com",
    repo: "https://github.com/mkokes/wouldbymarty",
    image: wouldbymarty,
  },
];

export const now: NowProject[] = [
  {
    name: "ReceiptVault",
    status: "Live",
    tagline: "Snap a paper receipt, get a searchable archive.",
    url: "https://receiptvault.martykokes.com",
    icon: "cloud",
    story: [
      "ReceiptVault is a phone-first app for our household. Take a photo of a receipt (or several for a long one), and Amazon Textract pulls out the store, date, totals and line items into one shared archive we can search by store, date or amount.",
      "Really it's my excuse to build a real serverless AWS stack from end to end, on a budget of under $15 a month. The database pauses when nobody's using it, nothing sits in a VPC, and every piece is defined in Terraform.",
    ],
    tech: [
      "AWS Lambda",
      "API Gateway",
      "Textract",
      "Aurora Serverless v2",
      "Cognito",
      "S3 + CloudFront",
      "Terraform",
      "React",
      "TypeScript",
      "Vite",
      "PWA",
    ],
    done: [
      "Spec, data model & Terraform AWS stack",
      "API, Textract worker & currency-aware parsing",
      "Offline-resilient auth, sequential photo prep & upload queue",
      "Dual capture, zoom/pan lightbox, review inbox & filtered archive",
      "Deployed to AWS; 145 API & PWA tests passing",
    ],
    next: ["Merge & deploy offline/UX polish PRs", "End-to-end household testing"],
    repos: [
      { label: "API", url: "https://github.com/mkokes/receiptvault-api" },
      { label: "Infrastructure", url: "https://github.com/mkokes/receiptvault-infra" },
      { label: "Web", url: "https://github.com/mkokes/receiptvault-web" },
    ],
  },
  {
    name: "Hermitic",
    status: "Active",
    tagline: "Native Android client for talking to a self-hosted Hermes agent.",
    icon: "mobile",
    story: [
      "Hermitic is a native Android app for communicating remotely and securely with a self-hosted Hermes Agent instance over HTTPS, routed through a Cloudflare Tunnel with Cloudflare Access service tokens or mTLS client certificates.",
      "Secrets stay in the Android Keystore behind biometric lock, conversations cache locally in Room, and live runs stream over SSE with automatic drop recovery and inline tool-approval cards.",
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Room",
      "OkHttp",
      "SSE",
      "Hilt",
      "Android Keystore",
    ],
    done: [
      "Phase 1 core: Keystore vault, biometric lock & mTLS",
      "REST client, Room 2.7.1 cache & SSE drop reconciliation",
      "Streaming chat, tool timeline & inline Approve/Deny/Clarify cards",
      "E2E unit tests, R8 release hardening & local APK builds",
      "Cloudflare Tunnel + Access host setup guide",
    ],
    next: [
      "Phase 1.5: live API DTO/SSE replay sync, streaming Markdown & /steer",
      "Compose UI instrumented tests & emulator live-server smoke suite",
      "Multi-profile routing & daily-driver APK polish",
    ],
    repos: [{ label: "Android", url: "https://github.com/mkokes/hermitic" }],
  },
];
