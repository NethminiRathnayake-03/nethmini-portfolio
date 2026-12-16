import SiteShell from "@/components/SiteShell";
import { hopingToLearn, skills } from "@/data/content";
import { toneStyle } from "@/lib/accents";
import type { Accent } from "@/data/content";

export const metadata = { title: "Key skills — Nethmini Rathnayake" };

const order: Accent[] = ["blue", "sage", "mustard", "clay", "plum"];

export default function SkillsPage() {
  return (
    <SiteShell current="/skills" accent="sage" accent2="mustard">
      <section style={toneStyle("sage")} className="panel p-7 text-center sm:p-10">
        <h1 className="font-display text-4xl sm:text-5xl">Key skills</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/75">
          What I use day to day, grouped by the kind of work it supports.
        </p>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {skills.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            style={toneStyle(order[i % order.length])}
            className="panel scroll-mt-24 p-7"
          >
            <h2 className="font-display text-2xl">{s.group}</h2>
            <p className="mt-2 text-ink/75">{s.blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.items.map((it) => (
                <li key={it} className="rounded-full bg-white/75 px-3 py-1.5 text-sm text-ink/85">
                  {it}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section style={toneStyle("plum")} className="panel p-7">
          <h2 className="font-display text-2xl">Next on my list</h2>
          <p className="mt-2 text-ink/75">Where I want to grow beyond the code.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {hopingToLearn.map((it) => (
              <li key={it} className="rounded-full bg-white/75 px-3 py-1.5 text-sm text-ink/85">
                {it}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </SiteShell>
  );
}
