import Image from "next/image";
import Link from "next/link";
import { Award, Building2, Download, FileText } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import SkillsExplorer, { type ExplorerGroup } from "@/components/SkillsExplorer";
import { getLogo, usedIn } from "@/lib/techLogos";
import DocViewer from "@/components/DocViewer";
import ContactForm from "@/components/ContactForm";
import {
  activities,
  awards,
  certificates,
  competitions,
  education,
  engagements,
  experience,
  hopingToLearn,
  interests,
  profile,
  projects,
  skills,
} from "@/data/content";
import { toneStyle } from "@/lib/accents";
import { Mail, MapPin, Phone, Trophy } from "lucide-react";

type Level = 1 | 2;
const H = ({ level, className, children }: { level: Level; className?: string; children: React.ReactNode }) =>
  level === 1 ? <h1 className={className}>{children}</h1> : <h2 className={className}>{children}</h2>;

const Rule = () => <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-[var(--solid)]" />;

/* ───────────── Hero ───────────── */
const heroPills = [
  { t: "Software Engineer Intern", bg: "#cfeccf" },
  { t: "Full-Stack & AI", bg: "#d8d2f6" },
  { t: profile.location, bg: "#f7e7a8" },
];

export function HeroSection({ level = 1 }: { level?: Level }) {
  return (
    <section style={toneStyle("pink")} className="panel p-6 sm:p-10 lg:p-14">
      <span className="blob right-[6%] top-[8%] h-16 w-16 bg-[#cfeccf]" />
      <span className="blob bottom-[10%] left-[3%] h-14 w-14 bg-[#fbe9a0]" />
      <span className="blob right-[2%] bottom-[14%] h-20 w-20 bg-[#d8d2f6]" />
      <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <H level={level} className="font-display text-5xl leading-[1.05] sm:text-6xl">
            Hi, I&apos;m
            <br />
            Nethmini
          </H>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/80">{profile.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/projects" className="btn !bg-ink !text-bg !border-ink">
              View my work
            </Link>
            <Link href="/contact" className="btn btn-ghost !text-ink !border-ink/40">
              Contact me
            </Link>
            <a href="/resume.pdf" download className="btn btn-ghost !text-ink !border-ink/40">
              <Download size={16} aria-hidden="true" /> CV
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {heroPills.map((p) => (
              <li
                key={p.t}
                className="rounded-full px-4 py-2 text-sm shadow-[inset_0_2px_0_rgba(255,255,255,0.7),0_10px_16px_-10px_rgba(60,40,20,0.5)]"
                style={{ background: p.bg }}
              >
                {p.t}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-[340px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[34px] border-[7px] border-white bg-white shadow-[0_30px_44px_-24px_rgba(90,30,60,0.6)]">
            <Image
              src={profile.photo}
              alt={`${profile.name} in a black blazer`}
              fill
              sizes="340px"
              className="object-cover object-[50%_20%]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── About details ───────────── */
export function AboutDetails() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <section style={toneStyle("blue")} className="panel p-7">
        <h2 className="font-display text-2xl">Education</h2>
        <ul className="mt-4 space-y-5">
          {education.map((e) => (
            <li key={e.school}>
              <p className="font-medium">{e.school}</p>
              <p className="text-ink/75">{e.detail}</p>
              {e.period && <p className="text-sm text-ink/60">{e.period}</p>}
              {e.note && <p className="mt-1.5 inline-block rounded-full bg-white/75 px-3 py-1 text-sm">{e.note}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section id="internship" style={toneStyle("mustard")} className="panel scroll-mt-28 p-7">
        <h2 className="font-display text-2xl">Industry experience</h2>
        <ul className="mt-4 space-y-5">
          {experience.map((e) => (
            <li key={e.role}>
              <p className="font-medium">{e.role}</p>
              <p className="text-ink/75">{e.org}</p>
              <p className="text-sm text-ink/60">{e.period}</p>
              <p className="mt-2 text-ink/80">{e.note}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <DocViewer title={`${e.doc.label} · ${e.org}`} file={e.doc.file} compact action="View internship letter" />
                <span className="text-sm text-ink/60">{e.doc.label}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section style={toneStyle("sage")} className="panel p-7 md:col-span-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl">Industry Co-operations, Clients, Explorations &amp; Visits</h2>
          <Link href="/industry" className="text-sm underline underline-offset-4">
            See all visits &amp; photos
          </Link>
        </div>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {engagements.map((x) => (
              <li key={x.slug} className="cream-card p-5">
                <p className="font-medium">{x.name}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{x.blurb}</p>
                <Link href={`/industry/${x.slug}`} className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
                  View photos
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section style={toneStyle("plum")} className="panel p-7 md:col-span-2">
        <h2 className="font-display text-2xl">Beyond the screen</h2>
        <ul className="mt-4 space-y-2.5 text-ink/80">
          {activities.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h3 className="mt-6 font-medium">Areas of interest</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {interests.map((it) => (
            <li key={it} className="rounded-full bg-white/75 px-3 py-1.5 text-sm">
              {it}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ───────────── Skills ───────────── */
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
  const stats = [
    { n: total, t: "technologies", bg: "#cfeccf" },
    { n: skills.length, t: "skill areas", bg: "#d8d2f6" },
    { n: projects.length, t: "projects built", bg: "#f7e7a8" },
  ];

  return (
    <>
      <section
        className="panel p-7 text-center sm:p-12"
        style={{ background: "linear-gradient(135deg,#cdeedd,#cfe0f7 52%,#e6d4f5)", ["--solid" as string]: "#2f9e6e" }}
      >
        <span className="blob left-[5%] top-[14%] h-14 w-14 bg-[#fbe9a0]" />
        <span className="blob right-[7%] top-[18%] h-20 w-20 bg-[#ffc9d9]" />
        <span className="blob bottom-[12%] right-[22%] h-10 w-10 bg-[#cfeccf]" />
        <H level={level} className="relative font-display text-4xl sm:text-6xl">
          Key skills
        </H>
        <Rule />
        <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
          The tools I use day to day, grouped by the kind of work they support. Tap any logo to see which of my
          projects used it.
        </p>
        <ul className="relative mt-7 flex flex-wrap justify-center gap-3">
          {stats.map((x) => (
            <li
              key={x.t}
              className="rounded-full px-5 py-2.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.7),0_12px_18px_-12px_rgba(60,40,20,0.5)]"
              style={{ background: x.bg }}
            >
              <span className="font-display text-2xl">{x.n}</span>
              <span className="ml-2 text-sm text-ink/75">{x.t}</span>
            </li>
          ))}
        </ul>
      </section>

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

/* ───────────── Projects ───────────── */
export function ProjectsSection({ level = 1 }: { level?: Level }) {
  return (
    <section style={toneStyle("plum")} className="panel p-6 sm:p-10">
      <div className="text-center">
        <H level={level} className="font-display text-4xl sm:text-5xl">
          My Projects
        </H>
        <Rule />
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
          Client systems, team platforms and solo products. Open any project to watch the video, see the screens
          and read what I owned.
        </p>
      </div>
      <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}

/* ───────────── Competitions ───────────── */
export function CompetitionsSection({ level = 1 }: { level?: Level }) {
  return (
    <>
      <section style={toneStyle("clay")} className="panel p-7 text-center sm:p-10">
        <H level={level} className="font-display text-4xl sm:text-5xl">
          Competitions &amp; awards
        </H>
        <Rule />
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
          Exhibitions and contests at the University of Moratuwa where I got to build, demo and compete.
        </p>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {competitions.map((c, i) => (
          <Link
            key={c.slug}
            href={`/competitions/${c.slug}`}
            style={toneStyle(c.accent)}
            className={`cream-card group flex flex-col overflow-hidden p-3 transition-transform hover:-translate-y-1 ${
              i === 0 ? "md:col-span-3 md:grid md:grid-cols-[1.2fr_1fr] md:items-center md:gap-6" : ""
            }`}
          >
            {c.cover ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-black/5">
                <Image
                  src={c.cover}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ) : (
              <div className="grid aspect-[16/7] place-items-center rounded-[22px] bg-white/60">
                <Trophy size={40} style={{ color: "var(--deep)" }} aria-hidden="true" />
              </div>
            )}
            <div className="px-3 pb-3 pt-4">
              <p className="text-sm" style={{ color: "var(--deep)" }}>
                {c.status}
              </p>
              <h3 className="mt-1 font-display text-3xl leading-tight">{c.name}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{c.blurb}</p>
              <span className="mt-4 inline-flex text-sm font-medium" style={{ color: "var(--deep)" }}>
                Open →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <section id="awards" style={toneStyle("mustard")} className="panel mt-6 p-7">
        <h3 className="font-display text-2xl">Awards &amp; achievements</h3>
        <ul className="mt-4 space-y-2.5 text-ink/85">
          {awards.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

/* ───────────── Industry ───────────── */
export function IndustrySection({ level = 1 }: { level?: Level }) {
  return (
    <section style={toneStyle("sage")} className="panel p-6 sm:p-10">
      <div className="text-center">
        <H level={level} className="font-display text-4xl sm:text-5xl">
          Industry Co-operations, Clients,<br className="hidden sm:block" /> Explorations &amp; Visits
        </H>
        <Rule />
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
          Companies I&apos;ve explored and visited, collaborated with, and built for, from a six-month Industry
          Reconnaissance module to a live client project handed over in person.
        </p>
      </div>
      <div className="mt-9 grid gap-6 md:grid-cols-2">
        {engagements.map((e) => (
          <Link
            key={e.slug}
            href={`/industry/${e.slug}`}
            style={toneStyle(e.accent)}
            className="cream-card group flex flex-col p-3 transition-transform hover:-translate-y-1"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-black/5">
              {e.cover ? (
                <Image
                  src={e.cover}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <Building2 className="m-auto" />
              )}
            </div>
            <div className="px-3 pb-3 pt-4">
              <p className="text-sm" style={{ color: "var(--deep)" }}>
                {e.kind}
              </p>
              <h3 className="mt-1 font-display text-2xl leading-tight">{e.name}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/75">{e.blurb}</p>
              <span className="mt-4 inline-flex text-sm font-medium" style={{ color: "var(--deep)" }}>
                {e.gallery.length > 0 ? `${e.gallery.length} photos →` : "Details →"}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Experience & certificates ───────────── */
export function ExperienceSection({ level = 1 }: { level?: Level }) {
  return (
    <>
      <section style={toneStyle("mustard")} className="panel p-6 sm:p-10">
        <div className="text-center">
          <H level={level} className="font-display text-4xl sm:text-5xl">
            Experience &amp; certificates
          </H>
          <Rule />
        </div>

        <div className="mt-9 grid gap-6">
          {experience.map((e) => (
            <article key={e.role} className="cream-card p-6 sm:p-7" style={toneStyle("mustard")}>
              <p className="text-sm" style={{ color: "var(--deep)" }}>
                Industry experience · {e.period}
              </p>
              <h3 className="mt-1 font-display text-3xl leading-tight">{e.role}</h3>
              <p className="mt-1 text-ink/75">{e.org}</p>
              <p className="mt-4 leading-relaxed text-ink/80">{e.note}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <DocViewer title={`${e.doc.label} · ${e.org}`} file={e.doc.file} action="View internship letter" />
                <span className="text-sm text-ink/60">{e.doc.label} · scan of the original</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="certificates" style={toneStyle("blue")} className="panel mt-6 scroll-mt-28 p-6 sm:p-10">
        <h3 className="font-display text-3xl">Certificates</h3>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {certificates.map((c) => (
            <li key={c.title} className="cream-card flex flex-col gap-4 p-5">
              <div className="flex items-start gap-4">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                  style={{ background: "var(--tint)", color: "var(--deep)" }}
                >
                  {c.file ? <Award size={22} aria-hidden="true" /> : <FileText size={22} aria-hidden="true" />}
                </span>
                <div>
                  <p className="font-display text-xl leading-tight">{c.title}</p>
                  <p className="mt-1 text-sm text-ink/75">{c.issuer}</p>
                  <p className="text-sm text-ink/55">{c.period}</p>
                </div>
              </div>
              <div className="mt-auto">
                <DocViewer title={`${c.title} · ${c.issuer}`} file={c.file} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/* ───────────── Contact ───────────── */
export function ContactSection({ level = 1 }: { level?: Level }) {
  const pills = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, bg: "#cfeccf" },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: Phone, bg: "#f7e7a8" },
    { label: "Location", value: profile.location, href: undefined, Icon: MapPin, bg: "#cfe0f3" },
  ];
  return (
    <section style={toneStyle("pink")} className="panel p-6 sm:p-10">
      <span className="blob left-[-30px] top-[40%] h-24 w-24 bg-white/40" />
      <span className="blob bottom-8 right-[-20px] h-20 w-20 bg-[#fbe9a0]/80" />
      <div className="relative text-center">
        <H level={level} className="font-display text-4xl sm:text-5xl">
          Get In Touch
        </H>
        <Rule />
      </div>

      <div className="relative mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h3 className="font-display text-3xl">Let&apos;s Connect</h3>
          <p className="mt-3 max-w-md text-[17px] leading-relaxed text-ink/80">
            I&apos;m open to software engineering and full-stack internships, and always happy to talk about
            interesting ideas. Feel free to reach out.
          </p>
          <ul className="mt-7 space-y-3">
            {pills.map(({ label, value, href, Icon, bg }) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/70">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wide text-ink/55">{label}</span>
                    <span className="block break-words text-[16px] font-medium">{value}</span>
                  </span>
                </>
              );
              const cls =
                "flex items-center gap-4 rounded-full px-4 py-3 shadow-[inset_0_2px_0_rgba(255,255,255,0.7),0_14px_22px_-14px_rgba(60,40,20,0.55)]";
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} className={`${cls} transition-transform hover:-translate-y-0.5`} style={{ background: bg }}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls} style={{ background: bg }}>
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              LinkedIn
            </a>
            <a href="/resume.pdf" download className="btn btn-ghost">
              <Download size={16} aria-hidden="true" /> Download CV
            </a>
          </div>
        </div>
        <ContactForm to={profile.email} />
      </div>
    </section>
  );
}
