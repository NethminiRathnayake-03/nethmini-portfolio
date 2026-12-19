import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Camera } from "lucide-react";
import Reveal from "@/components/Reveal";
import { engagements } from "@/data/content";
import { accents } from "@/lib/accents";
import { SectionHero, type Level } from "./shared";

const visits = [
  { when: "Feb 2025", what: "Sysco LABS · Industry Visit 1.0", color: "#e0653f" },
  { when: "Jul 2025", what: "VitalHub Innovations Lab visit", color: "#4f7bd0" },
  { when: "2026", what: "Dart Global · project handover", color: "#2f9e6e" },
];

export function IndustrySection({ level = 1 }: { level?: Level }) {
  const photos = engagements.reduce((n, e) => n + e.gallery.length, 0);

  return (
    <>
      <SectionHero
        level={level}
        title={
          <>
            Industry Co-operations,
            <br className="hidden sm:block" /> Clients &amp; Visits
          </>
        }
        sub="Companies I've visited, collaborated with, and built for, from a six-month Industry Reconnaissance module to a live client project handed over in person."
        gradient="linear-gradient(135deg,#d4f0e1,#cfe6f7 52%,#e6e0fa)"
        solid="#2f9e6e"
        blobs={["#fbe9a0", "#ffc9d9", "#cfeccf"]}
        stats={[
          { n: engagements.length, t: "organisations", bg: "#cfeccf" },
          { n: photos, t: "photos", bg: "#d8d2f6" },
          { n: 6, t: "month module", bg: "#f7e7a8" },
        ]}
      >
        <ol className="relative mx-auto mt-9 grid max-w-3xl gap-3 sm:grid-cols-3" aria-label="Timeline of visits">
          {visits.map((v) => (
            <li key={v.what} className="rounded-3xl bg-white/65 p-4 text-left shadow-[inset_0_2px_0_rgba(255,255,255,0.8)]">
              <span className="flex items-center gap-2 text-sm font-medium" style={{ color: v.color }}>
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: v.color }} />
                {v.when}
              </span>
              <span className="mt-1 block text-[15px] leading-snug text-ink/80">{v.what}</span>
            </li>
          ))}
        </ol>
      </SectionHero>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {engagements.map((e, i) => {
          const a = accents[e.accent];
          return (
            <Reveal key={e.slug} delay={(i % 2) * 0.08}>
              <Link
                href={`/industry/${e.slug}`}
                style={{
                  background: `linear-gradient(165deg,#fffaf0 30%,${a.tint})`,
                  ["--solid" as string]: a.solid,
                  ["--deep" as string]: a.deep,
                }}
                className="cream-card group flex h-full flex-col p-3 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-black/5">
                  {e.cover ? (
                    <Image
                      src={e.cover}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <Building2 className="m-auto" />
                  )}
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-xs text-white">
                    <Camera size={12} aria-hidden="true" />
                    {e.gallery.length} photos
                  </span>
                  <span className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-medium text-white" style={{ background: a.solid }}>
                    {e.slug === "dart-global" ? "Client" : "Visit"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
                  <p className="text-sm" style={{ color: a.deep }}>
                    {e.kind}
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight">{e.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/75">{e.blurb}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium" style={{ color: a.deep }}>
                    Open <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
