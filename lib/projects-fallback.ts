import type { ProjectDetail } from "./projects";

const defaults = {
  featured: false,
  publishedAt: null,
  updatedAt: null,
  privacyNote: null,
  coverImage: null,
  liveUrl: null,
  repoUrl: null,
  impact: null,
  challenge: null,
  highlights: [],
  gallery: []
};

export const fallbackProjects: ProjectDetail[] = [
  {
    ...defaults,
    id: "dartclip",
    slug: "dartclip",
    title: "DartClip",
    tagline: "Long-form video clipping studio with automated captioning and reframing.",
    summary: "Video clipping tool that transcribes recordings, surfaces highlight moments with LLM APIs, adds word-timed captions and exports reframed clips.",
    category: "personal",
    role: "Creator & Primary Engineer",
    client: null,
    period: null,
    projectStatus: "live",
    featured: true,
    sortOrder: 1,
    techStack: ["React", "TypeScript", "TanStack Start", "Vite", "NestJS", "Prisma", "PostgreSQL", "Redis", "Rust", "Tauri", "FFmpeg"],
    liveUrl: "https://dartclip.app",
    repoUrl: "https://github.com/renarchitec/clip-generator",
    overview: "DartClip turns long-form videos into short social clips without manual timeline scrubbing. The workspace handles ingestion, transcription, highlight selection, caption styling and final rendering.",
    solution: "Built as a pnpm/Turborepo workspace combining a TanStack Start studio, Vite landing site, NestJS and PostgreSQL backend with BullMQ queues, and a Rust/Tauri worker running FFmpeg and yt-dlp.",
    highlights: [
      "YouTube and Whisper transcription pipeline feeding OpenAI-compatible LLM moment selection",
      "Word-timed caption presets, active-speaker 9:16 reframing and split-screen layouts",
      "Monorepo spanning a TanStack Start studio, NestJS API, BullMQ jobs and Rust/Tauri media worker"
    ]
  },
  {
    ...defaults,
    id: "wfc-spot",
    slug: "wfc-spot",
    title: "WFC Spot",
    tagline: "Map-first directory of work-friendly cafes in Bali.",
    summary: "Location discovery app for remote workers to filter cafes by Wi-Fi, power outlets, air conditioning, pricing and opening hours.",
    category: "personal",
    role: "Creator & Primary Engineer",
    client: null,
    period: null,
    projectStatus: "live",
    featured: true,
    sortOrder: 2,
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MapLibre GL", "Supercluster", "Drizzle ORM", "PostgreSQL"],
    liveUrl: "https://wfcspot.com/bali",
    overview: "WFC Spot helps remote workers find practical workspaces across Bali instead of scrolling generic restaurant reviews. Each listing surfaces work-specific amenities alongside map coordinates.",
    solution: "Built with Next.js, React and MapLibre GL with Supercluster for dense map pins, backed by Drizzle ORM on PostgreSQL, S3-compatible media storage and a Telegram moderation workflow.",
    highlights: [
      "Clustered MapLibre GL markers with geocoding, routing and area guide pages",
      "Structured cafe profiles covering Wi-Fi, outlets, AC, pricing and hours",
      "Drizzle/PostgreSQL persistence, S3-compatible media storage and Telegram moderation"
    ]
  },
  {
    ...defaults,
    id: "loviseal",
    slug: "loviseal",
    title: "LoviSeal",
    tagline: "Digital wedding invitations with animated themes and RSVP management.",
    summary: "Multi-locale invitation platform where couples pick a theme, customize guest details, publish personalized links and track RSVPs.",
    category: "personal",
    role: "Creator & Primary Engineer",
    client: null,
    period: null,
    projectStatus: "live",
    featured: true,
    sortOrder: 3,
    techStack: ["Next.js", "React", "TypeScript", "Payload CMS", "PostgreSQL", "next-intl", "TanStack Query", "Three.js", "Lottie"],
    liveUrl: "https://wedding.rencraft.site",
    overview: "LoviSeal gives couples a structured way to create, preview and share digital wedding invitations without custom coding each event.",
    solution: "Built on Next.js, React, Payload CMS and PostgreSQL with next-intl routing, TanStack Form/Query for editing flows, S3-compatible storage and Three.js/Lottie animated templates.",
    highlights: [
      "Theme catalog with Three.js and Lottie animations and locale-aware invitation routes",
      "Create, edit and publish flow with personalized guest URLs and WhatsApp sharing",
      "Built-in RSVP collection, guest list management and message moderation"
    ]
  },
  {
    ...defaults,
    id: "kaffah-priority-finance",
    slug: "kaffah-priority-finance",
    title: "Kaffah Priority Finance",
    tagline: "Academic finance and mentor payroll portal for an education ERP.",
    summary: "Finance web interface covering registration payments, period totals, academic fee allocation, mentor payroll recaps and Excel exports.",
    category: "client",
    role: "Frontend Developer & Go Backend Contributor",
    client: "Kaffah Priority",
    period: null,
    projectStatus: "private",
    featured: true,
    sortOrder: 4,
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "TanStack Query", "TanStack Table", "Zustand", "Go", "PostgreSQL"],
    privacyNote: "All screenshots use 100% synthetic dummy data to protect client financial privacy.",
    overview: "Internal finance portal built for an education organization to track student registration payments, academic fee allocation and mentor payroll from one workspace.",
    solution: "Implemented the Next.js App Router frontend with TypeScript, Tailwind CSS, Radix UI, TanStack Query/Table, Zustand and next-intl, alongside contributions to the Go/Fiber and PostgreSQL API.",
    highlights: [
      "Registration payment reports with period totals across income, balance, debit, credit and profit",
      "Academic fee allocation views, mentor payroll recaps, Excel exports and role-based access control",
      "Next.js App Router frontend connected to a Go/Fiber and PostgreSQL API"
    ]
  },
  {
    ...defaults,
    id: "spendly",
    slug: "spendly",
    title: "Spendly",
    tagline: "Personal expense tracker with iPhone Shortcut receipt capture.",
    summary: "Offline-capable PWA and API that receives structured receipt data from an iPhone Shortcut for transaction filtering, analytics and recurring expense tracking.",
    category: "personal",
    role: "Creator & Full-Stack Engineer",
    client: null,
    period: null,
    projectStatus: "in-development",
    sortOrder: 5,
    techStack: ["React", "TanStack Start", "TypeScript", "Tailwind CSS", "Recharts", "Workbox PWA", "NestJS", "PostgreSQL"],
    overview: "Spendly removes manual receipt entry by pairing an iPhone Shortcut with a personal finance web app for reviewing, categorizing and analyzing daily expenses.",
    solution: "Built the frontend with React 19, TanStack Start/Router, Tailwind CSS, Recharts and Workbox PWA, backed by a NestJS and PostgreSQL service that validates and stores incoming receipt payloads.",
    highlights: [
      "iPhone Shortcut extracts structured receipt JSON with Apple Intelligence and posts directly to the API",
      "Transaction filtering, Recharts spending analytics, recurring expenses and retry/error review",
      "Offline-ready Workbox PWA frontend paired with a NestJS and PostgreSQL backend"
    ]
  },
  {
    ...defaults,
    id: "ruang-taktik",
    slug: "ruang-taktik",
    title: "Ruang Taktik",
    tagline: "Desktop football video studio with tactical tracking and telestrator tools.",
    summary: "Tauri desktop application combining broadcast camera gating, YOLOX-s player detection, telestrator overlays, storyboards and 16:9 or 9:16 export.",
    category: "personal",
    role: "Creator & Primary Engineer",
    client: null,
    period: null,
    projectStatus: "in-development",
    sortOrder: 6,
    techStack: ["Tauri", "React", "TypeScript", "Vite", "Tailwind CSS", "Rust", "Python", "OpenCV", "ONNX Runtime"],
    overview: "Ruang Taktik Video Studio helps football analysts turn match footage into annotated tactical breakdowns from a local desktop workspace.",
    solution: "Combined a React, TypeScript and Vite studio interface inside Tauri with a Rust local API and a Python/OpenCV/ONNX Runtime pipeline running YOLOX-s.",
    highlights: [
      "Main Broadcast Camera Gate filters playable match angles for tactical analysis",
      "Interactive timelines, telestrator arrows and spotlights, editable storyboards and ID/EN voiceover",
      "Local computer-vision pipeline using Python, OpenCV, ONNX Runtime and YOLOX-s with 16:9 and 9:16 export"
    ]
  },
  {
    ...defaults,
    id: "veesave",
    slug: "veesave",
    title: "VeeSave",
    tagline: "Automotive member and partner portal for vehicle services and accident referrals.",
    summary: "Web application supporting member and vehicle onboarding, partner workflows, billing and accident referral handoffs.",
    category: "client",
    role: "Frontend Developer",
    client: "VeeSave",
    period: null,
    projectStatus: "live",
    sortOrder: 7,
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "TanStack Form", "next-intl", "Google Maps", "Stripe"],
    liveUrl: "https://veesave.com",
    overview: "VeeSave connects vehicle owners with automotive service partners through member onboarding, incident referrals and partner portal workflows.",
    solution: "Contributed across landing, registration and partner screens using Next.js, React 19, TypeScript, Tailwind CSS, TanStack Form/Query, Google Maps and Stripe.",
    highlights: [
      "Public member and partner landing pages, registration flows and localized UI with next-intl",
      "Member and vehicle onboarding, partner dashboards and accident referral handoff workflows",
      "Integrated Google Maps, Stripe billing, Recharts views, Sentry monitoring and Mixpanel analytics"
    ]
  }
];
