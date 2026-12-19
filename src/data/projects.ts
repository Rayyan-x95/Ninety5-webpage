export interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  longDescription: string;
  metric: string;
  metricLabel: string;
  color: string;
  accent: string;
  span?: "large" | "small";
  orange?: boolean;
  year: string;
  client: string;
  role: string;
  liveUrl?: string;
  githubUrl?: string;
  inHouse?: boolean;
  badge?: string;
  techStack?: string[];
  challenges: string[];
  solutions: string[];
  results: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "ujrat",
    category: "In-House SaaS Tool",
    title: "Ujrat — Free GST Invoicing & Zero-Fee UPI Payments Platform",
    description: "In-house platform for Indian freelancers and agencies: proposals, e-contracts, GST-compliant invoices (CGST/SGST/IGST), GSTR-1 CSV export, and direct zero-commission UPI collections.",
    longDescription: "Ujrat (أجرة - compensation / wage) is Ninety5's in-house platform for India's independent professionals and small agencies. It unifies the full client-billing workflow — proposals, e-contracts, and GST-compliant invoices — with direct UPI collections that settle payments straight into the freelancer's bank account at zero gateway commission. The GST engine inspects workspace state and the client's place of supply to apply the correct CGST + SGST or IGST split under SAC 998314, exports GSTR-1 CSV reports, and locks issued tax snapshots. Client handoff runs through zero-signup private portals: clients review proposals, accept contracts, view invoices, and receive files gated on payment — no account required.",
    metric: "0%",
    metricLabel: "Gateway Commission",
    color: "#232323",
    accent: "#2D80C3",
    span: "large",
    orange: true,
    year: "2025",
    client: "Ninety5 In-House Labs",
    role: "Product Design & Frontend Engineering",
    liveUrl: "https://ujrat.ninety5.in/",
    githubUrl: "https://github.com/rayyan-x95/ujrat",
    inHouse: true,
    badge: "Ninety5 In-House Product",
    techStack: ["React 19", "TypeScript", "Tailwind CSS", "jspdf", "Lucide Icons", "Vercel Edge"],
    challenges: [
      "Encoding India's GST logic: place-of-supply rules that split every invoice correctly into intra-state CGST + SGST or inter-state IGST, with SAC codes and immutable tax snapshots.",
      "Removing every signup barrier from client handoff: proposals, contract acceptance, invoice viewing, and file release behind a single private link.",
      "Keeping collections fee-free: routing money directly to the freelancer's UPI ID via dynamic QR codes and app links, with verifiable UTR references and clean GSTR-1 records."
    ],
    solutions: [
      "Engineered a GST calculator that derives the correct tax split from workspace state and place of supply, exports GSTR-1 CSV, and locks issued tax snapshots against edits.",
      "Built zero-auth client portals with payment-gated file release — one private link for everything clients need, no account ever required.",
      "Integrated dynamic UPI QR codes and app links with UTR verification, so settlements land directly in the freelancer's bank account with a 0% platform commission."
    ],
    results: [
      "100/100 Core Web Vitals score on the production build.",
      "Core workspace free forever — no subscription tiers and no per-client limits.",
      "Open-source GitHub repository; payments settle directly to the freelancer's UPI ID."
    ]
  },
  {
    id: "titan",
    category: "Life OS & Productivity PWA",
    title: "Titan — Offline-First Life OS & Productivity PWA",
    description: "In-house PWA built as a Life OS — routine trackers, goal milestones, deep work timers, and personal asset management.",
    longDescription: "Titan is Ninety5's flagship Life OS Progressive Web Application (PWA). Engineered for peak personal productivity and executive cognitive clarity, Titan unifies habit tracking, priority matrix workflows, time blocking, and personal asset management into a brutalist, distraction-free desktop and mobile interface. With full offline PWA service workers, instant IndexedDB synchronization, and sub-100ms response times, Titan provides a reliable daily command center.",
    metric: "100%",
    metricLabel: "Offline PWA Capable",
    color: "#0A1628",
    accent: "#E8603D",
    span: "large",
    year: "2025",
    client: "Ninety5 In-House Labs",
    role: "PWA Architecture & Product Design",
    liveUrl: "https://titan.ninety5.in/",
    githubUrl: "https://github.com/Rayyan-x95/Titan",
    inHouse: true,
    badge: "Ninety5 In-House Product",
    techStack: ["Next.js / PWA", "Service Workers", "TypeScript", "IndexedDB", "Tailwind CSS", "Framer Motion"],
    challenges: [
      "Engineering an offline-first service worker architecture that functions reliably across iOS, Android, and Desktop without internet connectivity.",
      "Designing a high-density, multi-dashboard Life OS interface that eliminates cognitive friction while managing complex daily routines.",
      "Building lightning-fast local state synchronization with sub-50ms query speeds on extensive personal logs."
    ],
    solutions: [
      "Implemented client-side PWA caching with background synchronization and IndexedDB local storage.",
      "Crafted a neo-brutalist dashboard architecture with keyboard-first shortcuts, command palettes, and custom theme presets.",
      "Optimized Web Vitals for 100/100 performance scores across mobile and desktop PWA install prompts."
    ],
    results: [
      "100% offline functionality across mobile Safari, Chrome, and desktop PWA installations.",
      "Sub-50ms local database query latency with zero cloud dependency requirements.",
      "Open-source GitHub repository serving power users and productivity-obsessed engineers."
    ]
  },
  {
    id: "atlas",
    category: "SaaS Platform",
    title: "Atlas — B2B Analytics Dashboard (Concept Study)",
    description: "Concept exploration: a brutalist, high-contrast analytics dashboard designed for real-time, multi-dimensional data at enterprise scale.",
    longDescription: "Atlas is an independent concept study — a specification for what a high-performance analytics engine could look like. We reimagined the data-visualization layer for teams sitting on massive datasets: a brutalist, high-contrast interface that prioritizes actionable insights over vanity metrics, with performance budgets for 1M+ data points. Unshipped spec work, shown as a capability demonstration — not a client engagement.",
    metric: "1M+",
    metricLabel: "Data points — spec target",
    color: "#232323",
    accent: "#2D80C3",
    span: "large",
    year: "2024",
    client: "Independent Concept Spec",
    role: "Product Design & Frontend Development",
    challenges: [
      "Visualizing multi-dimensional data sets in real-time.",
      "Ensuring sub-second dashboard load times with 1M+ data points.",
      "Simplifying complex administrative workflows for non-technical users."
    ],
    solutions: [
      "Implemented a custom SVG-based charting library for hardware acceleration.",
      "Developed a modular widget system for personalized dashboard views.",
      "Utilized Next.js Server Components for aggressive data fetching optimization."
    ],
    results: [
      "A documented design language for real-time, multi-dimensional analytics.",
      "Performance budgets defined: sub-second loads at 1M+ data points via SVG charting and server-driven fetching.",
      "Tokenized component architecture specified end-to-end, from Figma variables to React components."
    ]
  },
  {
    id: "bloom",
    category: "Mobile App",
    title: "Bloom — Wellness App (Concept Study)",
    description: "Concept exploration: a bold, high-contrast wellness app with conversational AI coaching — designed and specified, not shipped.",
    longDescription: "Bloom is an independent concept study for a wellness platform with AI-powered personalized health coaching. The goal was a mobile experience that feels calm yet energetic, breaking away from the typical 'soft' wellness aesthetic with a bold, high-contrast look that demands engagement and consistency. Unshipped spec work — a design-and-engineering demonstration, not a client engagement.",
    metric: "60fps",
    metricLabel: "Habit-animation target (spec)",
    color: "#0A1628",
    accent: "#E8603D",
    span: "small",
    orange: true,
    year: "2023",
    client: "Independent Concept Spec",
    role: "App Design & React Native Engineering",
    challenges: [
      "Integrating real-time biometric data from wearable devices.",
      "Designing an AI coaching interface that feels human and encouraging.",
      "Maintaining 60fps performance on complex habit-tracking animations."
    ],
    solutions: [
      "Built a custom bridge for Apple HealthKit and Google Fit integration.",
      "Developed a 'Conversational UI' framework for AI interactions.",
      "Optimized React Native Reanimated sequences for fluid biometric visualization."
    ],
    results: [
      "A complete conversational-UI framework for AI health coaching, specified screen by screen.",
      "HealthKit and Google Fit integration patterns documented for the spec.",
      "A 60fps motion system designed for complex habit-tracking animations."
    ]
  },
  {
    id: "forge",
    category: "Brand Identity",
    title: "Forge — Developer Tools (Concept Study)",
    description: "Concept study: a 'code-first' brand system for an open-source developer toolchain — monospaced identity, generative binary patterns, Brand API.",
    longDescription: "Forge is an independent brand concept for a developer toolchain — a specification for what an industrial-strength open-source identity could look like. The 'Code-First' design system was built to live in terminal windows and enterprise dashboards alike, unifying many sub-projects under one visual grammar. Unshipped spec work, shown as a capability demonstration.",
    metric: "15+",
    metricLabel: "Sub-projects unified (spec scope)",
    color: "#1A0828",
    accent: "#A78BFA",
    span: "small",
    year: "2024",
    client: "Independent Concept Spec",
    role: "Brand Strategy & Visual Identity",
    challenges: [
      "Creating a visual language that resonates with hardcore systems engineers.",
      "Ensuring the brand scales from CLI icons to global billboards.",
      "Consolidating 15+ sub-projects into one cohesive visual ecosystem."
    ],
    solutions: [
      "Developed a custom monospaced typeface for the primary wordmark.",
      "Built a generative pattern system based on binary code structures.",
      "Engineered an automated 'Brand API' for consistent UI implementation."
    ],
    results: [
      "A custom monospaced typeface and generative binary pattern system, specified for CLI-to-billboard scaling.",
      "A 'Brand API' architecture documented for consistent UI implementation across sub-projects.",
      "Identity consolidation approach specified for 15+ distinct open-source sub-projects."
    ]
  },
  {
    id: "orbit",
    category: "Web App",
    title: "Orbit — Project Management (Concept Study)",
    description: "Concept exploration: a modular project management suite designed for async, remote-first engineering teams — desktop-class speed, keyboard-first.",
    longDescription: "Orbit is an independent concept study: project management stripped of the bloat, designed for high-velocity engineering teams that prioritize speed, keyboard shortcuts, and deep Git integration. The spec engineers a web experience that feels like a desktop application. Unshipped spec work — not a client engagement.",
    metric: "Sub-2s",
    metricLabel: "Complex-board load budget (spec)",
    color: "#0A1A10",
    accent: "#34D399",
    span: "large",
    orange: true,
    year: "2023",
    client: "Independent Concept Spec",
    role: "Full Stack Engineering & UX Design",
    challenges: [
      "Eliminating UI lag in complex project boards with 500+ tasks.",
      "Designing a keyboard-only navigation system for power users.",
      "Implementing a robust offline-sync engine for distributed teams."
    ],
    solutions: [
      "Utilized virtualization and Canvas-based rendering for large boards.",
      "Created a command-palette-first navigation architecture.",
      "Engineered a conflict-resolution system using CRDTs for real-time collaboration."
    ],
    results: [
      "A sub-2-second load budget for 500+ task boards, via virtualization and canvas rendering.",
      "A CRDT-based conflict-resolution system specified for real-time collaboration.",
      "Command-palette-first navigation architecture documented for power users."
    ]
  }
];
