import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { awards, competitions } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export const metadata = { title: "Competitions — Nethmini Rathnayake" };

export default function CompetitionsPage() {
  return (
    <SiteShell current="/competitions" accent="clay" accent2="blue">
      <section style={toneStyle("clay")} className="panel p-7 text-center sm:p-10">
        <h1 className="font-display text-4xl sm:text-5xl">Competitions &amp; awards</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/75">
          Exhibitions and contests at the University of Moratuwa where I got to build, demo and
          compete.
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
              <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-white/60">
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
              <h2 className="mt-1 font-display text-3xl leading-tight">{c.name}</h2>
              <p className="mt-2 leading-relaxed text-ink/75">{c.blurb}</p>
              <span
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium"
                style={{ color: "var(--deep)" }}
              >
                Open <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <section id="awards" style={toneStyle("mustard")} className="panel mt-6 p-7">
        <h2 className="font-display text-2xl">Awards &amp; achievements</h2>
        <ul className="mt-4 space-y-2.5 text-ink/85">
          {awards.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
