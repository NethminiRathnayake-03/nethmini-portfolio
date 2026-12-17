import type { ComponentType } from "react";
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
import { Bug, CircuitBoard, Database, Plug, Radio } from "lucide-react";

type Brand = { title: string; hex: string; path: string };
type Entry = { label: string; brand?: Brand; icon?: ComponentType<{ className?: string; strokeWidth?: number }> };

const b = (label: string, brand: Brand, hex?: string): Entry => ({
  label,
  brand: hex ? { ...brand, hex } : brand,
});

/** keyed by the exact skill names used in content.ts */
const logos: Record<string, Entry> = {
  Python: b("Python", siPython),
  Java: b("Java", siOpenjdk, "E76F00"),
  JavaScript: b("JavaScript", siJavascript),
  TypeScript: b("TypeScript", siTypescript),
  SQL: { label: "SQL", icon: Database },
  PHP: b("PHP", siPhp),
  C: b("C", siC, "4A6FA5"),
  React: b("React", siReact),
  "Next.js": b("Next.js", siNextdotjs),
  "Node.js": b("Node.js", siNodedotjs),
  "Express.js": b("Express", siExpress),
  Flask: b("Flask", siFlask),
  "Spring Boot": b("Spring Boot", siSpringboot),
  "Spring Security": b("Spring Security", siSpringsecurity),
  "WebSocket / STOMP": { label: "WebSocket", icon: Radio },
  "Tailwind CSS": b("Tailwind", siTailwindcss),
  "REST APIs": { label: "REST APIs", icon: Plug },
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
  "Sensor circuits": { label: "Sensors", icon: CircuitBoard },
  "PCB debugging": { label: "PCB debug", icon: Bug },
};

const luminance = (hex: string) => {
  const [r, g, bl] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
};

export default function TechLogos({ items }: { items: string[] }) {
  const shown = items.map((name) => ({ name, e: logos[name] })).filter((x) => x.e);
  if (!shown.length) return null;

  return (
    <div className="mt-6 border-t border-ink/10 pt-5">
      <ul className="flex flex-wrap gap-x-3 gap-y-4" aria-label="Technology logos">
        {shown.map(({ name, e }) => {
          const bright = e.brand ? luminance(e.brand.hex) > 0.8 : false;
          const Icon = e.icon;
          return (
            <li key={name} className="flex w-[72px] flex-col items-center gap-1.5" title={name}>
              <span
                className="grid h-14 w-14 place-items-center rounded-2xl shadow-[inset_0_2px_0_rgba(255,255,255,0.8),0_12px_18px_-10px_rgba(60,40,20,0.55)]"
                style={{ background: bright ? `#${e.brand!.hex}` : "#ffffff" }}
              >
                {e.brand ? (
                  <svg viewBox="0 0 24 24" className="h-7 w-7" role="img" aria-label={e.brand.title} fill={bright ? "#111" : `#${e.brand.hex}`}>
                    <path d={e.brand.path} />
                  </svg>
                ) : (
                  Icon && <Icon className="h-6 w-6 text-[var(--deep)]" strokeWidth={1.7} />
                )}
              </span>
              <span className="text-center text-[11px] leading-tight text-ink/70">{e.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
