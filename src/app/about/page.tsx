import Image from "next/image";
import Link from "next/link";
import { Download, MapPin } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import {
  activities,
  certifications,
  education,
  experience,
  industry,
  interests,
  profile,
} from "@/data/content";
import { toneStyle } from "@/lib/accents";

export const metadata = { title: "About — Nethmini Rathnayake" };

export default function AboutPage() {
  return (
    <SiteShell current="/about" accent="plum" accent2="sage">
      <section
        style={toneStyle("plum")}
        className="soft grid items-center gap-8 p-6 sm:p-10 md:grid-cols-[320px_1fr]"
      >
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-[28px] shadow-[0_24px_40px_-22px_rgba(60,40,20,0.6)]">
          <Image
            src={profile.photo}
            alt={`${profile.name} portrait`}
            fill
            sizes="320px"
            className="object-cover"
            priority
          />
        </div>
        <div>
          <h1 className="font-display text-4xl leading-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-2 text-lg font-medium" style={{ color: "var(--deep)" }}>
            {profile.role}
          </p>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink/80">{profile.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="pill" style={{ ["--tint" as string]: "#fff" }}>
              <MapPin size={14} aria-hidden="true" /> {profile.location}
            </span>
            <a href="/resume.pdf" download className="btn btn-solid">
              <Download size={16} aria-hidden="true" /> Download CV
            </a>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <section style={toneStyle("blue")} className="soft p-7">
          <h2 className="font-display text-2xl">Education</h2>
          <ul className="mt-4 space-y-5">
            {education.map((e) => (
              <li key={e.school}>
                <p className="font-medium">{e.school}</p>
                <p className="text-ink/75">{e.detail}</p>
                {e.period && <p className="text-sm text-ink/60">{e.period}</p>}
                {e.note && (
                  <p className="mt-1.5 inline-block rounded-full bg-white/75 px-3 py-1 text-sm">
                    {e.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section style={toneStyle("mustard")} className="soft p-7">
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

        <section style={toneStyle("sage")} className="soft p-7 md:col-span-2">
          <h2 className="font-display text-2xl">Industry engagement</h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {industry.map((x) => (
              <li key={x.org} className="rounded-3xl bg-white/70 p-5">
                <p className="font-medium">{x.org}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{x.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section style={toneStyle("clay")} className="soft p-7">
          <h2 className="font-display text-2xl">Certifications</h2>
          <ul className="mt-4 space-y-2.5 text-ink/80">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section style={toneStyle("plum")} className="soft p-7">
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

      <p className="mt-8 text-ink/70">
        Want to see the work?{" "}
        <Link href="/projects" className="underline underline-offset-4">
          Browse the projects
        </Link>
        .
      </p>
    </SiteShell>
  );
}
