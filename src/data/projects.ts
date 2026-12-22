import casserollers from "../assets/projects/casserollers.webp";
import dflResolutions from "../assets/projects/dfl-resolutions.webp";
import fretomaton from "../assets/projects/fretomaton.webp";
import hexcalculator from "../assets/projects/hexcalculator.webp";
import laserbeakdLogo from "../assets/projects/laserbeakd-logo.svg";
import marriage from "../assets/projects/marriage.webp";
import martysgarage from "../assets/projects/martysgarage.webp";
import receiptvault from "../assets/projects/receiptvault.webp";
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
  /** When set, the card shows a corner sash with this label. card-only — never on the detail page. */
  status?: "in-progress";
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
  /** Optional project logo. When set, NowFeature renders it in place of the generic icon badge. */
  logo?: string;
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
    slug: "receiptvault",
    name: "ReceiptVault",
    blurb:
      "Snap a paper receipt, get a searchable archive. A phone-first PWA backed by a serverless AWS stack — Textract reads the receipt, Lambda and Aurora Serverless v2 store the line items, and Cognito + S3/CloudFront keep everything secure and offline-resilient. Built as an end-to-end excuse to learn Terraform on a real AWS bill under $15 a month.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "PWA",
      "AWS Lambda",
      "API Gateway",
      "Textract",
      "Aurora Serverless v2",
      "Cognito",
      "S3 + CloudFront",
      "Terraform",
    ],
    url: "https://receiptvault.martykokes.com",
    repo: "https://github.com/mkokes/receiptvault-web",
    image: receiptvault,
    status: "in-progress",
  },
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
    name: "Laserbeakd",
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
