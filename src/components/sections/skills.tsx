import SkillsExplorer, { type ExplorerGroup } from "@/components/SkillsExplorer";
import { getLogo, usedIn } from "@/lib/techLogos";
import { hopingToLearn, projects, skills } from "@/data/content";
import { toneStyle } from "@/lib/accents";
import { SectionHero, type Level } from "./shared";

const look: Record<string, Pick<ExplorerGroup, "gradient" | "solid" | "deep" | "glyph">> = {
  languages: { gradient: "linear-gradient(145deg,#cfe0f7,#e3d8fb)", solid: "#4f7bd0", deep: "#1f3f86", glyph: "code" },
  web: { gradient: "linear-gradient(145deg,#cdeedd,#d3f1f6)", solid: "#2f9e6e", deep: "#145a3b", glyph: "globe" },
  databases: { gradient: "linear-gradient(145deg,#fbeaa6,#ffd9b0)", solid: "#d19a1a", deep: "#6b4a05", glyph: "database" },
  tools: { gradient: "linear-gradient(145deg,#ffd9c2,#ffc9d9)", solid: "#e0653f", deep: "#7a2a10", glyph: "wrench" },
  embedded: { gradient: "linear-gradient(145deg,#e6d4f5,#cfd8fb)", solid: "#8a55c9", deep: "#43217a", glyph: "cpu" },
};

function TechRibbon() {
  const chips = skills
    .flatMap((s) => s.items)
    .map((name) => getLogo(name))
    .filter((l) => l.brand);
  return (
    <div className="ribbon mt-6" aria-hidden="true">
      <div className="ribbon-track">
        {[...chips, ...chips].map((l, i) => (
          <span
            key={i}
            className="mr-3 inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_12px_18px_-12px_rgba(60,40,20,0.6)]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill={`#${l.brand!.hex}`}>
              <path d={l.brand!.path} />
            </svg>
            {l.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection({ level = 1 }: { level?: Level }) {
  const total = skills.reduce((n, s) => n + s.items.length, 0);
  const groups: ExplorerGroup[] = skills.map((s) => ({
    id: s.id,
    group: s.group,
    blurb: s.blurb,
    ...look[s.id],
    items: s.items.map((name) => {
      const l = getLogo(name);
      return { name, label: l.label, brand: l.brand, icon: l.icon, projects: usedIn(name) };
    }),
  }));

  return (
    <>
      <SectionHero
        level={level}
        title="Key skills"
        sub="The tools I use day to day, grouped by the kind of work they support. Tap any logo to see which of my projects used it."
        gradient="linear-gradient(135deg,#cdeedd,#cfe0f7 52%,#e6d4f5)"
        solid="#2f9e6e"
        blobs={["#fbe9a0", "#ffc9d9", "#cfeccf"]}
        stats={[
          { n: total, t: "technologies", bg: "#cfeccf" },
          { n: skills.length, t: "skill areas", bg: "#d8d2f6" },
          { n: projects.length, t: "projects built", bg: "#f7e7a8" },
        ]}
      />
      <TechRibbon />
      <SkillsExplorer groups={groups} />
      <section style={toneStyle("plum")} className="panel mt-5 p-7">
        <h3 className="font-display text-2xl">Next on my list</h3>
        <p className="mt-2 text-ink/75">Where I want to grow beyond the code.</p>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {hopingToLearn.map((it, i) => (
            <li
              key={it}
              className="rounded-full px-4 py-2 text-sm shadow-[inset_0_2px_0_rgba(255,255,255,0.7),0_10px_16px_-10px_rgba(60,40,20,0.5)]"
              style={{ background: ["#cfeccf", "#f7e7a8", "#d8d2f6", "#ffd1de"][i % 4] }}
            >
              {it}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
