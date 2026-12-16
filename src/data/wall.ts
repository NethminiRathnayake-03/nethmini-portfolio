import {
  competitions,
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
  | "rocket";

export type WallCard = {
  id: string;
  kind: "project" | "about" | "skill" | "competition" | "contact";
  tag: string;
  title: string;
  blurb: string;
  accent: Accent;
  icon: IconName;
  image?: string;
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
  { id: "s1", x1: 1.5, x2: 98.5, y0: 6.4, sag: 1.3 },
  { id: "s2l", x1: 2, x2: 37, y0: 29.2, sag: 1.2 },
  { id: "s2r", x1: 63, x2: 98, y0: 29.2, sag: 1.2 },
  { id: "s3l", x1: 1.5, x2: 26, y0: 52.2, sag: 1.1 },
  { id: "s3r", x1: 70, x2: 98.5, y0: 52.2, sag: 1.1 },
];

export const CARD_W = 9.6;

const projectCx = (i: number) => 8.2 + i * 13.9;
const tilt = [-2.2, 1.6, -1.2, 2.4, -1.8, 1.2, -2.4];

const projectIcons: IconName[] = ["rocket", "rocket", "rocket", "rocket", "rocket", "cpu", "rocket"];

const projectCards: WallCard[] = projects.map((p, i) => ({
  id: p.slug,
  kind: "project",
  tag: `Project · ${p.year}`,
  title: p.short,
  blurb: p.description,
  accent: p.accent,
  icon: projectIcons[i],
  image: p.cover,
  chips: p.stack.slice(0, 4),
  href: `/projects/${p.slug}`,
  cta: "View project",
  string: "s1",
  cx: projectCx(i),
  r: tilt[i % tilt.length],
}));

const skillById = Object.fromEntries(skills.map((s) => [s.id, s]));
const skillCard = (
  id: string,
  icon: IconName,
  accent: Accent,
  string: string,
  cx: number,
  r: number
): WallCard => ({
  id: `skill-${id}`,
  kind: "skill",
  tag: "Key skills",
  title: skillById[id].group,
  blurb: skillById[id].blurb,
  accent,
  icon,
  chips: skillById[id].items,
  href: `/skills#${id}`,
  cta: "View skills",
  string,
  cx,
  r,
});

const comp = Object.fromEntries(competitions.map((c) => [c.slug, c]));

export const wallCards: WallCard[] = [
  ...projectCards,

  {
    id: "about",
    kind: "about",
    tag: "About me",
    title: "Hi, I'm Nethmini",
    blurb:
      "IT & Management undergraduate at the University of Moratuwa. I like owning things end to end, from database schema to live infrastructure, and from sensor to server.",
    accent: "plum",
    icon: "user",
    image: profile.photo,
    chips: ["CGPA 3.67", "Dean's List", "Auspify intern"],
    href: "/about",
    cta: "View about me",
    string: "s2l",
    cx: 7.2,
    r: -2,
  },
  skillCard("languages", "code", "blue", "s2l", 18.7, 1.5),
  skillCard("web", "globe", "sage", "s2l", 30.2, -1.6),

  {
    id: "fit-expo-2025",
    kind: "competition",
    tag: "Competition",
    title: comp["fit-expo-2025"].short,
    blurb: comp["fit-expo-2025"].blurb,
    accent: "clay",
    icon: "trophy",
    image: comp["fit-expo-2025"].cover,
    chips: ["Selected exhibitor", "Smart Abacus"],
    href: "/competitions/fit-expo-2025",
    cta: "View competition",
    string: "s2r",
    cx: 70.2,
    r: 1.8,
  },
  {
    id: "spark",
    kind: "competition",
    tag: "Competition",
    title: comp["spark"].short,
    blurb: comp["spark"].blurb,
    accent: "blue",
    icon: "trophy",
    chips: ["Participant", "E&TE, UoM"],
    href: "/competitions/spark",
    cta: "View competition",
    string: "s2r",
    cx: 81.7,
    r: -1.4,
  },
  {
    id: "coderush",
    kind: "competition",
    tag: "Competition",
    title: comp["coderush"].short,
    blurb: comp["coderush"].blurb,
    accent: "sage",
    icon: "trophy",
    chips: ["Participant", "INTECS, Faculty of IT"],
    href: "/competitions/coderush",
    cta: "View competition",
    string: "s2r",
    cx: 93.2,
    r: 2,
  },

  skillCard("databases", "database", "mustard", "s3l", 7.2, 1.8),
  skillCard("tools", "wrench", "clay", "s3l", 18.7, -1.8),
  skillCard("embedded", "cpu", "plum", "s3r", 76.5, -1.5),

  {
    id: "contact",
    kind: "contact",
    tag: "Say hello",
    title: "Contact",
    blurb:
      "Open to software engineering and full-stack internships. Email is the quickest way to reach me.",
    accent: "sage",
    icon: "mail",
    chips: [profile.email],
    href: "/contact",
    cta: "View contact",
    string: "s3r",
    cx: 88,
    r: 1.6,
  },
];
