import {
  competitions,
  engagements,
  profile,
  projects,
  skills,
  type Accent,
} from "@/data/content";

export type IconName =
  | "user"
  | "code"
  | "globe"
  | "database"
  | "wrench"
  | "cpu"
  | "trophy"
  | "mail"
  | "rocket"
  | "building";

export type WallCard = {
  id: string;
  kind: "project" | "about" | "skill" | "competition" | "contact" | "industry" | "photo" | "experience" | "certificate";
  tag: string;
  title: string;
  blurb: string;
  accent: Accent;
  icon: IconName;
  image?: string;
  /** which part of a tall image to show on the card */
  focus?: "top" | "center";
  chips?: string[];
  href: string;
  cta: string;
  /** which string the card hangs from, and its centre as % of stage width */
  string: string;
  cx: number;
  /** resting tilt in degrees */
  r: number;
};

/** Strings across the wall. x/y are % of the stage; sag is % of stage height. */
export const strings = [
  { id: "a", x1: 0.5, x2: 90, y0: 5, sag: 1.0 },
  { id: "b", x1: 0.5, x2: 90, y0: 21.9, sag: 1.0 },
  { id: "cl", x1: 0.5, x2: 33, y0: 38.8, sag: 1.0 },
  { id: "cr", x1: 62, x2: 91, y0: 38.8, sag: 1.0 },
  { id: "dl", x1: 9, x2: 21, y0: 55.7, sag: 1.0 },
  { id: "dr", x1: 72, x2: 91, y0: 55.7, sag: 1.0 },
];

export const CARD_W = 8.8;
const cx = (i: number) => 5.0 + i * 9.9;
/** the cluster to the right of the screen */
const rx = (i: number) => 67.0 + i * 9.7;
const tilts = [-2.2, 1.6, -1.2, 2.3, -1.7, 1.2, -2.4, 1.9, -1.4];

type Draft = Omit<WallCard, "string" | "cx" | "r">;

const projectDrafts: Draft[] = projects.map((p) => ({
  id: p.slug,
  kind: "project",
  tag: `Project · ${p.year}`,
  title: p.short,
  blurb: p.description,
  accent: p.accent,
  icon: "rocket",
  image: p.cover,
  focus: p.coverFocus ?? "top",
  chips: p.stack.slice(0, 4),
  href: `/projects/${p.slug}`,
  cta: "View project",
}));
const P = Object.fromEntries(projectDrafts.map((d) => [d.id, d]));

const sk = Object.fromEntries(skills.map((s) => [s.id, s]));
const skill = (id: string, icon: IconName, accent: Accent): Draft => ({
  id: `skill-${id}`,
  kind: "skill",
  tag: "Key skills",
  title: sk[id].group,
  blurb: sk[id].blurb,
  accent,
  icon,
  chips: sk[id].items,
  href: `/skills#${id}`,
  cta: "View skills",
});

const comp = Object.fromEntries(competitions.map((c) => [c.slug, c]));
const competition = (slug: string, chips: string[]): Draft => ({
  id: slug,
  kind: "competition",
  tag: "Competition",
  title: comp[slug].short,
  blurb: comp[slug].blurb,
  accent: comp[slug].accent,
  icon: "trophy",
  image: comp[slug].cover,
  focus: "center",
  chips,
  href: `/competitions/${slug}`,
  cta: "View competition",
});

const eng = Object.fromEntries(engagements.map((e) => [e.slug, e]));
const industry = (slug: string, title: string, chips: string[]): Draft => ({
  id: `industry-${slug}`,
  kind: "industry",
  tag: slug === "dart-global" ? "Client work" : "Industry",
  title,
  blurb: eng[slug].blurb,
  accent: eng[slug].accent,
  icon: "building",
  image: eng[slug].cover,
  focus: "center",
  chips,
  href: `/industry/${slug}`,
  cta: "View photos & details",
});

const snap = (
  id: string,
  title: string,
  image: string,
  blurb: string,
  href: string,
  tag: string,
  accent: Accent
): Draft => ({
  id,
  kind: "photo",
  tag,
  title,
  blurb,
  accent,
  icon: "building",
  image,
  focus: "center",
  href,
  cta: "Open the photos",
});

const about: Draft = {
  id: "about",
  kind: "about",
  tag: "About me",
  title: "Hi, I'm Nethmini",
  blurb:
    "IT & Management undergraduate at the University of Moratuwa. I like owning things end to end, from database schema to live infrastructure, and from sensor to server.",
  accent: "plum",
  icon: "user",
  image: profile.photo,
  focus: "top",
  chips: ["CGPA 3.67", "Dean's List", "Auspify intern"],
  href: "/about",
  cta: "View about me",
};

const contact: Draft = {
  id: "contact",
  kind: "contact",
  tag: "Get in touch",
  title: "Contact",
  blurb:
    "Open to software engineering and full-stack internships. Send a message or email me directly.",
  accent: "sage",
  icon: "mail",
  chips: [profile.email],
  href: "/contact",
  cta: "Get in touch",
};

const fitTeam = snap(
  "snap-fit-team",
  "Team at FIT Expo",
  "/photos/projects/fitexpo/fit-2.jpg",
  "The Smart Abacus team at the FIT Expo 2025 exhibition.",
  "/competitions/fit-expo-2025",
  "Snapshot · FIT Expo",
  "clay"
);

const dartHandover = snap(
  "snap-dart-handover",
  "Dart Global handover",
  "/photos/industry/dart-global/handover-team.jpg",
  "Handing the system over at Dart Global Sri Lanka to the HR manager, who was the project owner, and their technical team.",
  "/industry/dart-global",
  "Client photo · Dart Global",
  "sage"
);

const experienceCard: Draft = {
  id: "experience",
  kind: "experience",
  tag: "Industry experience",
  title: "Auspify intern",
  blurb:
    "Software Development Intern at Auspify Technologies (remote), September to October 2026. You can view the internship letter.",
  accent: "mustard",
  icon: "building",
  image: "/certs/auspify-internship-letter.jpg",
  focus: "top",
  chips: ["Software Development Intern", "Sep – Oct 2026"],
  href: "/experience",
  cta: "View experience & letter",
};

const certificatesCard: Draft = {
  id: "certificates",
  kind: "certificate",
  tag: "Certificates",
  title: "Certificates",
  blurb: "NIBM Computer Science and my other courses. Open any certificate to view it.",
  accent: "blue",
  icon: "trophy",
  image: "/certs/nibm-computer-science.jpg",
  focus: "top",
  chips: ["NIBM", "Python", "British Council", "Web Design"],
  href: "/experience#certificates",
  cta: "View certificates",
};

const rows: { string: string; cards: [Draft, number][] }[] = [
  {
    string: "a",
    cards: [
      [P["dart-global-pms"], cx(0)],
      [P["lexaspeakai"], cx(1)],
      [P["swiftdrop"], cx(2)],
      [P["vantage"], cx(3)],
      [P["jogylink"], cx(4)],
      [P["smart-abacus"], cx(5)],
      [P["inkwell"], cx(6)],
      [dartHandover, cx(7)],
      [fitTeam, cx(8)],
    ],
  },
  {
    string: "b",
    cards: [
      [about, cx(0)],
      [skill("languages", "code", "blue"), cx(1)],
      [skill("web", "globe", "sage"), cx(2)],
      [skill("databases", "database", "mustard"), cx(3)],
      [skill("tools", "wrench", "clay"), cx(4)],
      [skill("embedded", "cpu", "plum"), cx(5)],
      [competition("fit-expo-2025", ["Selected exhibitor", "Smart Abacus"]), cx(6)],
      [competition("spark", ["Participant", "E&TE, UoM"]), cx(7)],
      [competition("coderush", ["Participant", "INTECS, Faculty of IT"]), cx(8)],
    ],
  },
  {
    string: "cl",
    cards: [
      [industry("vitalhub", "VitalHub Lab", ["Industry Reconnaissance", "6-month module"]), cx(0)],
      [industry("sysco-labs", "Sysco LABS", ["Industry Visit 1.0"]), cx(1)],
      [industry("avantrio", "Avantrio", ["Startup insights"]), cx(2)],
    ],
  },
  {
    string: "cr",
    cards: [
      [industry("dart-global", "Dart Global", ["25-country client", "Project handover"]), rx(0)],
      [experienceCard, rx(1)],
      [
        snap(
          "snap-fit-kids",
          "Young testers",
          "/photos/projects/smart-abacus/07-child-testing.jpg",
          "A young visitor trying the Smart Abacus at FIT Expo.",
          "/competitions/fit-expo-2025",
          "Snapshot · FIT Expo",
          "clay"
        ),
        rx(2),
      ],
    ],
  },
  {
    string: "dl",
    cards: [
      [
        snap(
          "snap-abacus-presenting",
          "Presenting Smart Abacus",
          "/photos/projects/smart-abacus/03-presenting-1.jpg",
          "Showing school groups how the abacus responds to every bead.",
          "/competitions/fit-expo-2025",
          "Snapshot · FIT Expo",
          "clay"
        ),
        cx(1),
      ],
    ],
  },
  { string: "dr", cards: [[certificatesCard, rx(1)], [contact, rx(2)]] },
];

export const wallCards: WallCard[] = rows.flatMap((row) =>
  row.cards.map(([d, x], i) => ({
    ...d,
    string: row.string,
    cx: x,
    r: tilts[(Math.round(x) + i) % tilts.length],
  }))
);
