import Link from "next/link";
import { Briefcase, GraduationCap, Heart, Sparkles } from "lucide-react";
import CountUp from "@/components/CountUp";
import DocViewer from "@/components/DocViewer";
import Reveal from "@/components/Reveal";
import { activities, education, engagements, experience, interests, projects, skills } from "@/data/content";
import { toneStyle } from "@/lib/accents";

const journey = [
  {
    year: "2023",
    color: "#4f7bd0",
    tint: "#dbe6fa",
    items: ["Completed the Computer Science programme at NIBM (Mar to Jul)", "English Language & Public Speaking with the British Council"],
  },
  {
    year: "2024",
    color: "#2f9e6e",
    tint: "#d4f0e1",
    items: ["Started B.Sc. (Hons) in Information Technology and Management at the University of Moratuwa", "Python and Web Design courses with the Faculty of IT"],
  },
  {
    year: "2025",
    color: "#e0653f",
    tint: "#ffe0d3",
    items: [
      "Industry Visit 1.0 at Sysco LABS Sri Lanka (Feb)",
      "VitalHub Innovations Lab collaboration and visit (Jul)",
      "Exhibited Smart Abacus at FIT Expo 2025 (28 Aug)",
    ],
  },
  {
    year: "2026",
    color: "#8a55c9",
    tint: "#eadcf8",
    items: [
      "Built and handed over a performance system to Dart Global Logistics",
      "Shipped LexaSpeakAI, SwiftDrop, Vantage and JogyLink",
      "Software Development Intern at Auspify Technologies (Sep to Oct)",
    ],
  },
];

const pill =
  "rounded-full px-4 py-2 text-sm shadow-[inset_0_2px_0_rgba(255,255,255,0.7),0_10px_16px_-10px_rgba(60,40,20,0.5)]";

export function AboutDetails() {
  const techCount = skills.reduce((n, s) => n + s.items.length, 0);
  const stats = [
    { n: 3.67, d: 2, t: "CGPA out of 4.00", bg: "#cfeccf" },
    { n: projects.length, d: 0, t: "projects built", bg: "#d8d2f6" },
    { n: techCount, d: 0, t: "technologies", bg: "#f7e7a8" },
    { n: engagements.length, d: 0, t: "industry partners", bg: "#ffd1de" },
  ];
  const tints = ["#cfeccf", "#f7e7a8", "#d8d2f6", "#ffd1de", "#cfe0f3", "#ffdcc2", "#d4f0e1"];

  return (
    <div>
      <Reveal>
        <ul className="flex flex-wrap justify-center gap-3">
          {stats.map((x) => (
            <li key={x.t} className={pill} style={{ background: x.bg }}>
              <span className="font-display text-2xl">
                <CountUp to={x.n} decimals={x.d} />
              </span>
              <span className="ml-2 text-ink/75">{x.t}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* journey */}
      <Reveal className="mt-8">
        <section
          className="panel p-6 sm:p-10"
          style={{ background: "linear-gradient(150deg,#e7efff,#fbeaf3)", ["--solid" as string]: "#8a55c9" }}
        >
          <h3 className="text-center font-display text-3xl">My journey so far</h3>
          <ol className="relative mx-auto mt-8 max-w-3xl">
            <span
              className="absolute bottom-3 left-[27px] top-3 w-1 rounded-full"
              style={{ background: "linear-gradient(#4f7bd0,#2f9e6e,#e0653f,#8a55c9)" }}
              aria-hidden="true"
            />
            {journey.map((j, i) => (
              <li key={j.year} className="relative pb-7 pl-[78px] last:pb-0">
                <Reveal delay={i * 0.06}>
                  <span
                    className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-full font-display text-lg text-white shadow-[0_12px_18px_-8px_rgba(0,0,0,0.4),inset_0_2px_0_rgba(255,255,255,0.4)]"
                    style={{ background: j.color }}
                  >
                    {j.year.slice(2)}
                    <span className="sr-only">{j.year}</span>
                  </span>
                  <div className="rounded-3xl p-5 shadow-[inset_0_2px_0_rgba(255,255,255,0.8)]" style={{ background: j.tint }}>
                    <p className="font-display text-xl">{j.year}</p>
                    <ul className="mt-2 space-y-1.5 text-[15.5px] leading-relaxed text-ink/80">
                      {j.items.map((t) => (
                        <li key={t} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: j.color }} />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Reveal>
          <section
            className="panel h-full p-7"
            style={{ background: "linear-gradient(145deg,#cfe0f7,#e3d8fb)", ["--solid" as string]: "#4f7bd0" }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#4f7bd0] text-white">
                <GraduationCap size={22} aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl">Education</h3>
            </div>
            <ul className="mt-5 space-y-5">
              {education.map((e) => (
                <li key={e.school} className="rounded-3xl bg-white/60 p-4">
                  <p className="font-medium">{e.school}</p>
                  <p className="text-ink/75">{e.detail}</p>
                  {e.period && <p className="text-sm text-ink/60">{e.period}</p>}
                  {e.note && <p className="mt-2 inline-block rounded-full bg-[#cfeccf] px-3 py-1 text-sm">{e.note}</p>}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal delay={0.08}>
          <section
            id="internship"
            className="panel h-full scroll-mt-28 p-7"
            style={{ background: "linear-gradient(145deg,#fbeaa6,#ffd9b0)", ["--solid" as string]: "#d19a1a", ["--deep" as string]: "#6b4a05" }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#d19a1a] text-white">
                <Briefcase size={22} aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl">Industry experience</h3>
            </div>
            <ul className="mt-5 space-y-5">
              {experience.map((e) => (
                <li key={e.role} className="rounded-3xl bg-white/60 p-4">
                  <p className="font-medium">{e.role}</p>
                  <p className="text-ink/75">{e.org}</p>
                  <p className="text-sm text-ink/60">{e.period}</p>
                  <p className="mt-2 text-ink/80">{e.note}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <DocViewer title={`${e.doc.label} · ${e.org}`} file={e.doc.file} compact action="View internship letter" />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal className="md:col-span-2">
          <section style={toneStyle("sage")} className="panel p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl">Industry Co-operations, Clients &amp; Visits</h3>
              <Link href="/industry" className="text-sm underline underline-offset-4">
                See all visits &amp; photos
              </Link>
            </div>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {engagements.map((x) => (
                <li key={x.slug} className="cream-card p-5" style={toneStyle(x.accent)}>
                  <span className="mb-3 block h-1.5 w-10 rounded-full" style={{ background: "var(--solid)" }} />
                  <p className="font-medium">{x.name}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{x.blurb}</p>
                  <Link href={`/industry/${x.slug}`} className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
                    View photos
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal className="md:col-span-2">
          <section
            className="panel p-7"
            style={{ background: "linear-gradient(145deg,#f1ddf6,#ffe0e9)", ["--solid" as string]: "#b04fa0" }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#b04fa0] text-white">
                <Heart size={22} aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl">Beyond the screen</h3>
            </div>
            <ul className="mt-5 grid gap-3 md:grid-cols-3">
              {activities.map((c, i) => (
                <li key={c} className="rounded-3xl p-4 text-[15px] leading-relaxed text-ink/80" style={{ background: tints[(i * 2) % tints.length] }}>
                  {c}
                </li>
              ))}
            </ul>
            <h4 className="mt-6 flex items-center gap-2 font-medium">
              <Sparkles size={16} aria-hidden="true" /> Areas of interest
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {interests.map((it, i) => (
                <li key={it} className={pill} style={{ background: tints[i % tints.length] }}>
                  {it}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
