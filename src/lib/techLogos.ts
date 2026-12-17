import {
  siArduino,
  siC,
  siDocker,
  siExpress,
  siFlask,
  siGit,
  siGithubactions,
  siJavascript,
  siJsonwebtokens,
  siJunit5,
  siKubernetes,
  siMysql,
  siNeon,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siRabbitmq,
  siRailway,
  siReact,
  siSpringboot,
  siSpringsecurity,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVitest,
} from "simple-icons";
import { projects } from "@/data/content";

export type Brand = { title: string; hex: string; path: string };
export type IconKey = "database" | "radio" | "plug" | "circuit" | "bug";
export type Logo = { label: string; brand?: Brand; icon?: IconKey };

const b = (label: string, brand: Brand, hex?: string): Logo => ({
  label,
  brand: hex ? { ...brand, hex } : brand,
});

/** keyed by the exact skill names used in content.ts */
const logos: Record<string, Logo> = {
  Python: b("Python", siPython),
  Java: b("Java", siOpenjdk, "E76F00"),
  JavaScript: b("JavaScript", siJavascript),
  TypeScript: b("TypeScript", siTypescript),
  SQL: { label: "SQL", icon: "database" },
  PHP: b("PHP", siPhp),
  C: b("C", siC, "4A6FA5"),
  React: b("React", siReact),
  "Next.js": b("Next.js", siNextdotjs),
  "Node.js": b("Node.js", siNodedotjs),
  "Express.js": b("Express", siExpress),
  Flask: b("Flask", siFlask),
  "Spring Boot": b("Spring Boot", siSpringboot),
  "Spring Security": b("Spring Security", siSpringsecurity),
  "WebSocket / STOMP": { label: "WebSocket", icon: "radio" },
  "Tailwind CSS": b("Tailwind", siTailwindcss),
  "REST APIs": { label: "REST APIs", icon: "plug" },
  JWT: b("JWT", siJsonwebtokens),
  PostgreSQL: b("PostgreSQL", siPostgresql),
  "Supabase (Row-Level Security)": b("Supabase", siSupabase),
  Neon: b("Neon", siNeon),
  MySQL: b("MySQL", siMysql),
  Docker: b("Docker", siDocker),
  Kubernetes: b("Kubernetes", siKubernetes),
  Git: b("Git", siGit),
  "GitHub Actions": b("GitHub Actions", siGithubactions),
  Nginx: b("Nginx", siNginx),
  RabbitMQ: b("RabbitMQ", siRabbitmq),
  Vercel: b("Vercel", siVercel),
  Railway: b("Railway", siRailway),
  "JUnit 5": b("JUnit 5", siJunit5),
  Vitest: b("Vitest", siVitest, "729B1B"),
  "Arduino Mega": b("Arduino", siArduino),
  "Sensor circuits": { label: "Sensors", icon: "circuit" },
  "PCB debugging": { label: "PCB debug", icon: "bug" },
};

export const getLogo = (name: string): Logo => logos[name] ?? { label: name };

/** words to look for in a project's stack and write-up */
const needles: Record<string, RegExp> = {
  Python: /python|flask/i,
  Java: /\bjava\b|java 21|spring/i,
  JavaScript: /javascript|html\/css\/js|react|next\.js|express/i,
  TypeScript: /typescript/i,
  SQL: /postgres|mysql|supabase|sql/i,
  PHP: /\bphp\b/i,
  C: /arduino/i,
  React: /\breact\b/i,
  "Next.js": /next\.js/i,
  "Node.js": /express|nest/i,
  "Express.js": /express/i,
  Flask: /flask/i,
  "Spring Boot": /spring boot/i,
  "WebSocket / STOMP": /websocket/i,
  "Tailwind CSS": /tailwind/i,
  "REST APIs": /rest api|rest apis|flask|express|spring/i,
  JWT: /jwt/i,
  PostgreSQL: /postgres/i,
  "Supabase (Row-Level Security)": /supabase/i,
  Neon: /neon/i,
  MySQL: /mysql/i,
  Docker: /docker/i,
  Kubernetes: /kubernetes/i,
  RabbitMQ: /rabbitmq/i,
  Vercel: /vercel/i,
  Railway: /railway/i,
  "Arduino Mega": /arduino/i,
  "Sensor circuits": /sensor/i,
  "PCB debugging": /pcb/i,
};

/** which of my projects mention this technology */
export function usedIn(name: string): { slug: string; name: string }[] {
  const re = needles[name];
  if (!re) return [];
  return projects
    .filter((p) => re.test([...p.stack, p.description, ...p.highlights].join(" ")))
    .map((p) => ({ slug: p.slug, name: p.short }));
}
