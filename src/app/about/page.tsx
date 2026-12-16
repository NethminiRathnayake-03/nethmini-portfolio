import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import {
  activities,
  certifications,
  education,
  engagements,
  experience,
  interests,
  profile,
} from "@/data/content";
import { toneStyle } from "@/lib/accents";

export const metadata = { title: "About — Nethmini Rathnayake" };

const heroPills = [
  { t: "Software Engineer Intern", bg: "#cfeccf" },
  { t: "Full-Stack & AI", bg: "#d8d2f6" },
  { t: profile.location, bg: "#f7e7a8" },
];

export default function AboutPage() {
  return (
    <SiteShell current="/about" accent="pink" accent2="plum">
      <section style={toneStyle("pink")} className="panel p-6 sm:p-10 lg:p-14">
        <span className="blob right-[6%] top-[8%] h-16 w-16 bg-[#cfeccf]" />
        <span className="blob bottom-[10%] left-[3%] h-14 w-14 bg-[#fbe9a0]" />
        <span className="blob right-[2%] bottom-[14%] h-20 w-20 bg-[#d8d2f6]" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="font-display text-5xl leading-[1.05] sm:text-6xl">
              Hi, I&apos;m
              <br />
              Nethmini
            </h1>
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

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <section style={toneStyle("blue")} className="panel p-7">
          <h2 className="font-display text-2xl">Education</h2>
          <ul className="mt-4 space-y-5">
            {education.map((e) => (
              <li key={e.school}>
                <p className="font-medium">{e.school}</p>
                <p className="text-ink/75">{e.detail}</p>
                {e.period && <p className="text-sm text-ink/60">{e.period}</p>}
                {e.note && (
                  <p className="mt-1.5 inline-block rounded-full bg-white/75 px-3 py-1 text-sm">{e.note}</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section style={toneStyle("mustard")} className="panel p-7">
          <h2 className="font-display text-2xl">Experience</h2>
          <ul className="mt-4 space-y-5">
            {experience.map((e) => (
              <li key={e.role}>
                <p className="font-medium">{e.role}</p>
                <p className="text-ink/75">{e.org}</p>
                <p className="text-sm text-ink/60">{e.period}</p>
                <p className="mt-2 text-ink/80">{e.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section style={toneStyle("sage")} className="panel p-7 md:col-span-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl">Industry cooperation</h2>
            <Link href="/industry" className="text-sm underline underline-offset-4">
              See all visits &amp; photos
            </Link>
          </div>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {engagements
              .filter((e) => e.slug !== "dart-global")
              .map((x) => (
                <li key={x.slug} className="cream-card p-5">
                  <p className="font-medium">{x.name}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{x.blurb}</p>
                  <Link
                    href={`/industry/${x.slug}`}
                    className="mt-3 inline-block text-sm font-medium underline underline-offset-4"
                  >
                    View photos
                  </Link>
                </li>
              ))}
          </ul>
        </section>

        <section style={toneStyle("clay")} className="panel p-7">
          <h2 className="font-display text-2xl">Certifications</h2>
          <ul className="mt-4 space-y-2.5 text-ink/80">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section style={toneStyle("plum")} className="panel p-7">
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
    </SiteShell>
  );
}
