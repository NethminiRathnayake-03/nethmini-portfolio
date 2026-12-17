export const profile = {
  name: "Nethmini Rathnayake",
  role: "Software Engineer Intern · Full-Stack & AI",
  tagline:
    "I turn real problems into software people actually use — from database schema to live infrastructure, and from circuit to code when the system is physical.",
  summary:
    "Curious by nature and driven by the satisfaction of seeing an idea go live, I'm an IT & Management undergraduate at the University of Moratuwa. I love turning real problems into software that people genuinely use. Collaborative and always learning, I'm eager to join a team where I can grow, contribute and go beyond what is expected.",
  location: "Colombo, Sri Lanka",
  email: "nethzrathnayake@gmail.com",
  phone: "+94 77 570 3702",
  photo: "/photos/nethmini-coat.jpg",
  portrait: "/photos/nethmini-laptop.png",
  links: {
    github: "https://github.com/NethminiRathnayake-03",
    linkedin: "https://linkedin.com/in/nethmini-rathnayake-31934b34b",
  },
};

export const education = [
  {
    school: "University of Moratuwa",
    detail: "B.Sc. (Hons) in Information Technology and Management",
    period: "2024 – Present",
    note: "CGPA 3.67 / 4.00 · Dean's List awardee (Semester 2)",
  },
  {
    school: "G.C.E. Advanced Level",
    detail: "Physical Science stream — Combined Mathematics, Physics, Chemistry",
  },
];

export type Doc = { label: string; file?: string };

export const experience: {
  role: string;
  org: string;
  period: string;
  note: string;
  doc: Doc;
}[] = [
  {
    role: "Software Development Intern",
    org: "Auspify Technologies (Remote)",
    period: "Sep 2026 – Oct 2026",
    note: "Completed assigned technical tasks, research and project activities within set deadlines.",
    doc: { label: "Internship offer letter", file: "/certs/auspify-internship-letter.jpg" },
  },
];

export const industry = [
  {
    org: "VitalHub Innovations Lab",
    note: "Six-month industry collaboration (Industry Reconnaissance module): healthcare technology, software practices and company culture.",
  },
  {
    org: "Sysco LABS Sri Lanka",
    note: "Industry interaction on engineering practices, workplace culture and teamwork.",
  },
  {
    org: "Avantrio",
    note: "Corporate insights into the startup journey and innovation.",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  period: string;
  /** leave undefined until the scan is uploaded */
  file?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Computer Science",
    issuer: "National Institute of Business Management (NIBM)",
    period: "Mar 2023 – Jul 2023",
    file: "/certs/nibm-computer-science.jpg",
  },
  {
    title: "Python for Beginners",
    issuer: "Faculty of IT, University of Moratuwa",
    period: "2024",
  },
  {
    title: "English Language & Public Speaking",
    issuer: "British Council",
    period: "Apr 2023 – Aug 2023",
  },
  {
    title: "Web Design for Beginners",
    issuer: "Faculty of IT, University of Moratuwa",
    period: "2024",
  },
];

export const activities = [
  "Member, Rotaract Club and Leo Club; former member, AIESEC",
  "School swimming team; selected for the University swimming team",
  "Technical write-ups on architecture, trade-offs and debugging",
];

export const interests = [
  "AI/ML engineering",
  "Software engineering",
  "IoT & embedded systems",
  "Full-stack development",
  "Backend development",
  "Frontend development",
  "QA engineering",
];

export type SkillGroup = {
  id: string;
  group: string;
  blurb: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    id: "languages",
    group: "Languages",
    blurb: "The languages I reach for across web, backend and embedded work.",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "PHP", "C"],
  },
  {
    id: "web",
    group: "Web & frameworks",
    blurb: "Full-stack web with secure, real-time APIs.",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "Flask",
      "Spring Boot",
      "Spring Security",
      "WebSocket / STOMP",
      "Tailwind CSS",
      "REST APIs",
      "JWT",
    ],
  },
  {
    id: "databases",
    group: "Databases",
    blurb: "Schema design first, then access rules that hold up in production.",
    items: ["PostgreSQL", "Supabase (Row-Level Security)", "Neon", "MySQL"],
  },
  {
    id: "tools",
    group: "Tools & platforms",
    blurb: "Shipping, testing and running what I build.",
    items: [
      "Docker",
      "Kubernetes",
      "Git",
      "GitHub Actions",
      "Nginx",
      "RabbitMQ",
      "Vercel",
      "Railway",
      "JUnit 5",
      "Vitest",
    ],
  },
  {
    id: "embedded",
    group: "Embedded",
    blurb: "Circuits and sensors, down to debugging the PCB.",
    items: ["Arduino Mega", "Sensor circuits", "PCB debugging"],
  },
];

export const hopingToLearn = [
  "Consumer solutions design",
  "Product management",
  "Consumer psychology",
  "Product research methods",
];

export type Accent = "sage" | "clay" | "blue" | "mustard" | "plum" | "pink";

export type ProjectVideo = {
  label: string;
  src: string;
  poster: string;
  caption: string;
  /** width / height of the encoded file; defaults to 16 / 9 */
  ratio?: string;
};

export type Project = {
  slug: string;
  year: string;
  name: string;
  short: string;
  role: string;
  type: string;
  accent: Accent;
  stack: string[];
  description: string;
  highlights: string[];
  cover: string;
  /** which part of a tall cover image to show */
  coverFocus?: "top" | "center";
  images: { src: string; alt: string }[];
  videos: ProjectVideo[];
  live?: string;
  repo?: string;
  note?: string;
};

const projectsRaw: Project[] = [
  {
    slug: "dart-global-pms",
    year: "2026",
    name: "Digital Employee Performance Management System",
    short: "Dart Global PMS",
    role: "Global Template Management module",
    type: "Team of 5 · Client: Dart Global Logistics Inc.",
    accent: "blue",
    stack: ["Python (Flask)", "Next.js", "TypeScript", "Supabase (PostgreSQL)", "APScheduler"],
    description:
      "A role-based performance management system for a 25-country aviation and logistics client, supporting a 6-tier hierarchy from Global Admin to Employee.",
    highlights: [
      "Designed and built the Global Template Management module end to end: creation, assignment, freeze management, history and variants.",
      "Real-time filtering dashboard with a live appraisal-cycle timeline and freeze-state indicators across the hierarchy.",
      "Appraisal cycle management with automated deadline notifications.",
      "Designed the core database schema and configured 40+ real templates with 400+ assignment rules from client data.",
    ],
    cover: "/photos/projects/pms/01-hq-dashboard.png",
    images: [
      "01-hq-dashboard",
      "02-template-management",
      "03-my-team",
      "04-appraisal-cycle",
      "05-login",
      "06-my-performance",
      "07-potential-assessment",
      "08-evaluate-team-member",
      "09-dashboard-map",
    ].map((f, i) => ({
      src: `/photos/projects/pms/${f}.png`,
      alt: `Dart Global PMS screenshot ${i + 1}`,
    })),
    videos: [
      {
        label: "Promo",
        src: "/videos/dartglobal-promo.mp4",
        poster: "/videos/dartglobal-promo.jpg",
        caption: "A 70-second introduction to the performance management system.",
      },
      {
        label: "Demo",
        src: "/videos/dartglobal-demo.mp4",
        poster: "/videos/dartglobal-demo.jpg",
        ratio: "1080 / 810",
        caption:
          "Walkthrough of template creation, assignment, the team view and performance reports.",
      },
    ],
    repo: "https://github.com/madhusiva19/pms",
    note: "Client system: live access is restricted, so the videos show it running. Handed over to Dart Global Sri Lanka.",
  },
  {
    slug: "swiftdrop",
    year: "2026",
    name: "SwiftDrop",
    short: "SwiftDrop",
    role: "Live Tracking & Status Updating module",
    type: "Team of 10 · Courier booking & live parcel tracking",
    accent: "clay",
    stack: [
      "Java 21",
      "Spring Boot",
      "React",
      "TypeScript",
      "PostgreSQL",
      "RabbitMQ",
      "WebSocket / STOMP",
      "Docker",
      "Kubernetes",
    ],
    description:
      "A courier platform where customers book a parcel in seconds and watch every status change live. I owned the tracking module: the parcel lifecycle, live updates and the public tracking page.",
    highlights: [
      "Owned the parcel status lifecycle: Created → Picked Up → In Transit → Out for Delivery → Delivered / Failed, with enforced transition rules and a full status history.",
      "Published status events to RabbitMQ and pushed live updates over WebSocket/STOMP to tracking pages, courier details and the route map.",
      "Built a public tracking API that hides personal data, plus a mobile-friendly React tracking page with a live timeline.",
      "Tested status rules, privacy and WebSocket security with 49 automated tests (96.8% instruction coverage).",
      "The platform covers five user roles, Google sign-in and an AI assistant, deployed with Docker Compose and Kubernetes.",
    ],
    cover: "/videos/swiftdrop-promo.jpg",
    images: Array.from({ length: 12 }, (_, i) => ({
      src: `/photos/projects/swiftdrop/${String(i + 1).padStart(2, "0")}.jpg`,
      alt: `SwiftDrop screenshot ${i + 1}`,
    })),
    videos: [
      {
        label: "Promo",
        src: "/videos/swiftdrop-promo.mp4",
        poster: "/videos/swiftdrop-promo.jpg",
        caption: "A 50-second look at booking, live tracking and the privacy-first public link.",
      },
      {
        label: "Demo",
        src: "/videos/swiftdrop-demo.mp4",
        poster: "/videos/swiftdrop-demo.jpg",
        caption: "Project walkthrough, with my live tracking module in action.",
      },
    ],
  },
  {
    slug: "jogylink",
    year: "2026",
    name: "JogyLink — Jogy Sweets",
    short: "JogyLink",
    role: "Business management system for Jogy Products, Hikkaduwa",
    type: "Business project · website, admin panel and van POS",
    accent: "mustard",
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    description:
      "One system to run a sweets business: stock, expiry dates, prices, credit and orders, moving the day-to-day from paper notebooks and phone calls onto a single screen.",
    highlights: [
      "Three kinds of users, three doors in: the owner's admin website, a worker POS app on the van, and a public customer website.",
      "First-expiry-first-out stock: every batch is tracked and the oldest stock is always sold first.",
      "Set the wholesale price once and the website price follows automatically through a markup rule that can never undercut a shop.",
      "The POS keeps working offline and never loses or doubles a sale when it reconnects.",
      "Secure sign-in with lockout after five tries, one-click PDF reports, and 700+ automated tests across three apps on one shared codebase.",
    ],
    cover: "/videos/jogylink-promo.jpg",
    images: Array.from({ length: 12 }, (_, i) => ({
      src: `/photos/projects/jogylink/${String(i + 1).padStart(2, "0")}.jpg`,
      alt: `JogyLink screenshot ${i + 1}`,
    })),
    videos: [
      {
        label: "Promo",
        src: "/videos/jogylink-promo.mp4",
        poster: "/videos/jogylink-promo.jpg",
        caption: "From notebooks to one system, in six short steps.",
      },
      {
        label: "Demo",
        src: "/videos/jogylink-demo.mp4",
        poster: "/videos/jogylink-demo.jpg",
        ratio: "1280 / 618",
        caption: "A scroll through the admin website, the expiry simulator and the pricing rule.",
      },
    ],
  },
  {
    slug: "vantage",
    year: "2026",
    name: "Vantage",
    short: "Vantage 3D",
    role: "Immersive 3D shopping platform",
    type: "Individual project",
    accent: "plum",
    stack: ["Next.js", "TypeScript", "Flask", "PostgreSQL (Neon)", "Framer Motion", "model-viewer"],
    description:
      "A full-stack 3D e-commerce platform where customers view products in 3D, place them in AR through their phone camera, and recolor them live before purchase.",
    highlights: [
      "Complete purchase flow (session auth, cart, checkout, order history) on Flask REST APIs backed by PostgreSQL.",
      "Motion-driven, immersive UI with Next.js and Framer Motion: custom cursor, scroll-triggered animation, animated page transitions.",
      "Real-time 3D rendering and AR placement through Google's model-viewer, with live material and color editing.",
      "Deployed on Vercel and Neon, resolving cross-domain authentication and CORS in production.",
    ],
    cover: "/photos/projects/vantage/hero.png",
    images: [
      "01-home",
      "02-shop",
      "03-product",
      "04-cart",
      "05-orders",
      "06-color-config",
      "07-ar-view",
      "08-onboarding",
    ].map((f, i) => ({
      src: `/photos/projects/vantage/${f}.png`,
      alt: `Vantage screenshot ${i + 1}`,
    })),
    videos: [
      {
        label: "Promo",
        src: "/videos/vantage-promo.mp4",
        poster: "/videos/vantage-promo.jpg",
        caption: "A short promo with voice-over for the 3D and AR shopping platform.",
      },
      {
        label: "Demo",
        src: "/videos/vantage-demo.mp4",
        poster: "/videos/vantage-demo.jpg",
        caption: "Browsing in 3D, placing a product in AR and recoloring it live before checkout.",
      },
    ],
    live: "https://frontend-kappa-sepia-51.vercel.app",
    repo: "https://github.com/NethminiRathnayake-03/Immersive-3D-Virtual-Marketplace",
  },
  {
    slug: "lexaspeakai",
    year: "2026",
    name: "LexaSpeakAI",
    short: "LexaSpeakAI",
    role: "Production AI English coaching platform",
    type: "Individual project",
    accent: "sage",
    stack: ["Next.js", "TypeScript", "Express.js", "Supabase (PostgreSQL)", "Gemini API", "Claude API", "Tailwind CSS"],
    description:
      "A production AI coaching platform shipped as two independently deployed services that share one Supabase database secured with Row-Level Security and JWT authentication.",
    highlights: [
      "Multi-provider LLM chain (Gemini → Claude → rule-based fallback) for real-time grammar correction and AI-graded assessments that degrades gracefully when an API fails.",
      "CEFR-aligned 5-level curriculum across 8 practice modes, with AI roleplay and audio coaching.",
      "Next.js on Vercel and an Express.js API on Railway, with CORS, SSR hydration and API quota exhaustion resolved in production.",
      "Direct and group messaging authorized through PostgreSQL Row-Level Security.",
    ],
    cover: "/photos/projects/lexaspeak/01-dashboard.png",
    images: [
      "01-dashboard",
      "02-write",
      "03-conversations",
      "04-conversation-chat",
      "05-vocabulary",
      "06-write-feedback",
      "07-listen",
      "08-summary",
      "09-speak-feedback",
    ].map((f, i) => ({
      src: `/photos/projects/lexaspeak/${f}.png`,
      alt: `LexaSpeakAI screenshot ${i + 1}`,
    })),
    videos: [
      {
        label: "Promo",
        src: "/videos/lexaspeak-promo.mp4",
        poster: "/videos/lexaspeak-promo.jpg",
        ratio: "1280 / 960",
        caption: "A short promo with voice-over for the AI English coaching platform.",
      },
      {
        label: "Demo",
        src: "/videos/lexaspeak-demo.mp4",
        poster: "/videos/lexaspeak-demo.jpg",
        caption: "A walkthrough of the practice modes, AI feedback and the learning dashboard.",
      },
    ],
    live: "https://lexa-speak-ai.vercel.app",
    repo: "https://github.com/NethminiRathnayake-03/LexaSpeakAI",
  },
  {
    slug: "smart-abacus",
    year: "2025",
    name: "Smart Abacus (AbacusGenius)",
    short: "Smart Abacus",
    role: "Microcontroller-based project (IS1901)",
    type: "Team of 5 · Selected for FITExpo 2025",
    accent: "clay",
    stack: ["Arduino Mega", "Hall Effect sensors", "ESP8266", "DFPlayer Mini", "HTML/CSS/JS", "MQTT"],
    description:
      "An electric abacus that pairs physical bead movement with real-time digital feedback to teach children arithmetic, with a companion web app.",
    highlights: [
      "Designed a Hall Effect sensor bead-counting mechanism, replacing an unreliable magnet and iron-ball design.",
      "Owned the audio-visual and control subsystem: DFPlayer Mini audio, LED feedback and button input.",
      "Diagnosed and fixed a short-circuit on the custom PCB that had disabled the Arduino board.",
      "Built a companion web app that talks to the device over MQTT through an ESP8266.",
    ],
    cover: "/photos/projects/smart-abacus/06-product-clean.jpg",
    coverFocus: "center",
    images: [
      "06-product-clean",
      "07-child-testing",
      "03-presenting-1",
      "01-product",
      "02-presenter-badge",
      "04-presenting-2",
    ].map((f, i) => ({
      src: `/photos/projects/smart-abacus/${f}.jpg`,
      alt: `Smart Abacus photo ${i + 1}`,
    })),
    videos: [],
  },
  {
    slug: "inkwell",
    year: "2026",
    name: "Inkwell",
    short: "Inkwell",
    role: "Personal full-stack blogging platform",
    type: "Individual project",
    accent: "plum",
    stack: ["PHP", "MySQL", "HTML/CSS/JS"],
    description:
      "A blogging platform with auth and full CRUD, followed by a complete security, feature and UI overhaul after launch.",
    highlights: [
      "Hardened against stored XSS, moved destructive actions to CSRF-protected POST and added rate-limited logins.",
      "Comments and likes over AJAX, cover-image uploads, categories and tags, paginated search, and a redesigned dark-mode UI.",
      "Upgrade-safe SQL migrations that preserved existing user data.",
      "Managed live infrastructure end to end: port conflicts, expired hosting and database migration.",
    ],
    cover: "/photos/projects/inkwell/hero.png",
    images: [
      "01-home",
      "02-new-story",
      "03-edit-story",
      "04-stories",
      "05-story-view",
      "06-story-detail",
      "07-comments",
    ].map((f, i) => ({
      src: `/photos/projects/inkwell/${f}.png`,
      alt: `Inkwell screenshot ${i + 1}`,
    })),
    videos: [],
    live: "https://nethzblog.42web.io",
    repo: "https://github.com/NethminiRathnayake-03/InkWell",
  },
];

const projectOrder = [
  "dart-global-pms",
  "lexaspeakai",
  "swiftdrop",
  "vantage",
  "jogylink",
  "smart-abacus",
  "inkwell",
];
export const projects: Project[] = projectOrder.map(
  (slug) => projectsRaw.find((p) => p.slug === slug)!
);

export type Competition = {
  slug: string;
  name: string;
  short: string;
  status: string;
  organizer: string;
  accent: Accent;
  blurb: string;
  details: string[];
  cover?: string;
  gallery: { src: string; alt: string }[];
  relatedProject?: string;
};

const fitExpoNew = [1, 2, 3, 4].map((n) => ({
  src: `/photos/projects/fitexpo/fit-${n}.jpg`,
  alt: `FIT Expo 2025 photo ${n}`,
}));
const fitExpoAbacus = [
  "06-product-clean",
  "03-presenting-1",
  "07-child-testing",
  "01-product",
  "04-presenting-2",
  "02-presenter-badge",
].map((f) => ({
  src: `/photos/projects/smart-abacus/${f}.jpg`,
  alt: "Smart Abacus at FIT Expo 2025",
}));

export const competitions: Competition[] = [
  {
    slug: "fit-expo-2025",
    name: "FITExpo 2025",
    short: "FIT Expo 2025",
    status: "Selected exhibitor",
    organizer: "Faculty of Information Technology, University of Moratuwa",
    accent: "clay",
    blurb:
      "Selected to exhibit Smart Abacus (AbacusGenius), an electric abacus that teaches children arithmetic with real-time feedback.",
    details: [
      "Exhibited on Day 1 (28 August 2025), Batch 23, at the Faculty of IT exhibition.",
      "Smart Abacus uses Hall Effect sensors for bead counting, a web app over MQTT, and audio and LED feedback.",
      "School groups and fellow students tried it hands-on and watched the beads respond in real time.",
    ],
    cover: "/photos/projects/smart-abacus/06-product-clean.jpg",
    // the first six: team, product, presenting, young tester, working at the stand, product close-up
    gallery: [
      fitExpoNew[1],
      fitExpoAbacus[0],
      fitExpoAbacus[1],
      fitExpoAbacus[2],
      fitExpoNew[0],
      fitExpoAbacus[3],
      fitExpoNew[2],
      fitExpoNew[3],
      fitExpoAbacus[4],
      fitExpoAbacus[5],
    ],
    relatedProject: "smart-abacus",
  },
  {
    slug: "spark",
    name: "SPARK",
    short: "SPARK",
    status: "Participant",
    organizer: "Department of Electronic & Telecommunication Engineering, University of Moratuwa",
    accent: "blue",
    blurb: "Took part in SPARK, the competition run by the Department of Electronic & Telecommunication Engineering.",
    details: ["Participant, University of Moratuwa."],
    gallery: [],
  },
  {
    slug: "coderush",
    name: "CodeRush",
    short: "CodeRush",
    status: "Participant",
    organizer: "INTECS, Faculty of Information Technology, University of Moratuwa",
    accent: "sage",
    blurb: "Took part in CodeRush, the coding competition organized by INTECS at the Faculty of IT.",
    details: ["Participant, University of Moratuwa."],
    gallery: [],
  },
];

export const awards = [
  "Dean's List awardee — Semester 2, Level 1, University of Moratuwa.",
  "Selected for FITExpo 2025 with Smart Abacus (AbacusGenius).",
];

export type Engagement = {
  slug: string;
  name: string;
  kind: string;
  period?: string;
  accent: Accent;
  blurb: string;
  details: string[];
  cover?: string;
  gallery: { src: string; alt: string }[];
  relatedProject?: string;
};

const ind = (org: string, items: [string, string][]) =>
  items.map(([f, alt]) => ({ src: `/photos/industry/${org}/${f}.jpg`, alt }));

const engagementsRaw: Engagement[] = [
  {
    slug: "vitalhub",
    name: "VitalHub Innovations Lab",
    kind: "Industry collaboration · Industry Reconnaissance module",
    period: "Six-month module · on-site visit in July 2025",
    accent: "blue",
    blurb:
      "A six-month industry collaboration through the Industry Reconnaissance module, exploring healthcare technology, software development practices and company culture.",
    details: [
      "Visited the VitalHub Innovations Lab and met the team in person.",
      "Briefed by the team in their boardroom, with online sessions running alongside the visit.",
      "Explored healthcare technology, software development practices and company culture.",
    ],
    cover: "/photos/industry/vitalhub/group.jpg",
    gallery: ind("vitalhub", [
      ["group", "Group photo with the VitalHub team"],
      ["signage", "VitalHub Innovations Lab signage"],
      ["briefing", "Briefing in the VitalHub boardroom"],
      ["team-selfie", "Team selfie at the VitalHub office"],
      ["lounge", "VitalHub break area"],
      ["table-tennis", "Table tennis at VitalHub"],
      ["online-session", "Online session with the VitalHub team"],
    ]),
  },
  {
    slug: "sysco-labs",
    name: "Sysco LABS Sri Lanka",
    kind: "Industry interaction · Industry Visit 1.0",
    period: "February 2025",
    accent: "clay",
    blurb:
      "An industry visit for insights into engineering practices, workplace culture and teamwork at Sysco LABS Sri Lanka.",
    details: [
      "Joined Industry Visit 1.0 with fellow students from the Faculty of IT.",
      "Sat in on the Sysco LABS overview session in their boardroom.",
      "Learned how engineering teams work together day to day.",
    ],
    cover: "/photos/industry/sysco-labs/group-visit.jpg",
    gallery: ind("sysco-labs", [
      ["group-visit", "Industry Visit 1.0 group photo at Sysco LABS"],
      ["overview-session", "Sysco LABS overview session"],
      ["boardroom", "The Sysco LABS boardroom"],
      ["selfie", "Selfie with fellow visitors at Sysco LABS"],
      ["visitor-badge", "Sysco LABS visitor badge"],
      ["mug", "Sysco LABS mug on the boardroom table"],
    ]),
  },
  {
    slug: "avantrio",
    name: "Avantrio",
    kind: "Industry corporate insights",
    accent: "plum",
    blurb:
      "A corporate visit to learn about the startup journey and innovation, with time to talk to the team.",
    details: [
      "Met the Avantrio team and heard how the company grew from an idea.",
      "Learned what innovation looks like inside a startup.",
    ],
    cover: "/photos/industry/avantrio/meeting.jpg",
    gallery: ind("avantrio", [
      ["meeting", "Meeting at the Avantrio office"],
      ["gift", "Presenting a thank-you gift to the Avantrio team"],
      ["lounge", "The Avantrio lounge"],
      ["nook", "A quiet corner at Avantrio"],
    ]),
  },
  {
    slug: "dart-global",
    name: "Dart Global Logistics Inc.",
    kind: "Client collaboration · Project handover",
    period: "Performance management system, 2026",
    accent: "sage",
    blurb:
      "Built a performance management system for Dart Global Logistics, then handed it over in person at their Sri Lanka office to the HR manager, Mr. Buddhika, who was the project owner, and to their technical team.",
    details: [
      "Team of 5 delivering the system for a 25-country aviation and logistics client.",
      "Handover at Dart Global Sri Lanka with the project owner (the HR manager) and the company's software team.",
      "I owned the Global Template Management module end to end and configured 40+ real templates with 400+ assignment rules.",
    ],
    cover: "/photos/industry/dart-global/handover-group.jpg",
    gallery: ind("dart-global", [
      ["handover-group", "Project handover with the Dart Global HR manager and team"],
      ["handover-team", "The project team at the Dart Global Sri Lanka office"],
      ["handover-selfie", "Team selfie after the handover at Dart Global"],
    ]),
    relatedProject: "dart-global-pms",
  },
];

const engagementOrder = ["vitalhub", "dart-global", "sysco-labs", "avantrio"];
export const engagements: Engagement[] = engagementOrder.map(
  (slug) => engagementsRaw.find((e) => e.slug === slug)!
);
