import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code, Medal, Trophy } from "lucide-react";
import Reveal from "@/components/Reveal";
import { awards, competitions } from "@/data/content";
import { accents, toneStyle } from "@/lib/accents";
import { SectionHero, type Level } from "./shared";

const slugIcon = { spark: Trophy, coderush: Code } as const;

export function CompetitionsSection({ level = 1 }: { level?: Level }) {
  const fit = competitions[0];
  const others = competitions.slice(1);
  const stack = [fit.gallery[0], fit.gallery[1], fit.gallery[2]];

  return (
    <>
      <SectionHero
        level={level}
        title={<>Competitions &amp; awards</>}
        sub="Exhibitions and contests at the University of Moratuwa where I got to build, demo and compete."
        gradient="linear-gradient(135deg,#ffe3c9,#fff0b8 52%,#ffd6e0)"
        solid="#e0653f"
        blobs={["#cfe0f3", "#fbe9a0", "#cfeccf"]}
        stats={[
          { n: competitions.length, t: "competitions", bg: "#ffd1de" },
          { n: 1, t: "selected exhibitor", bg: "#f7e7a8" },
          { n: fit.gallery.length, t: "exhibition photos", bg: "#cfe0f3" },
        ]}
      />

      {/* FIT Expo feature */}
      <Reveal className="mt-6">
        <section
          style={{ ...toneStyle("clay"), background: "linear-gradient(145deg,#ffd9c2,#ffe9b8)" }}
          className="panel grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr]"
        >
          <div>
            <p className="inline-block rounded-full bg-white/70 px-3 py-1 text-sm" style={{ color: "var(--deep)" }}>
              {fit.status} · 28 August 2025
            </p>
            <h3 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{fit.name}</h3>
            <p className="mt-2 text-ink/65">{fit.organizer}</p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/80">{fit.blurb}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/competitions/${fit.slug}`} className="btn btn-solid">
                See the photos <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/projects/smart-abacus" className="btn btn-ghost">
                The Smart Abacus project
              </Link>
            </div>
          </div>

          <Link href={`/competitions/${fit.slug}`} aria-label="Open the FIT Expo photos" className="group relative mx-auto block h-[300px] w-full max-w-[460px] sm:h-[340px]">
            {stack.map((img, i) => (
              <span
                key={img.src}
                className="absolute w-[58%] rounded-md bg-[#fbf6ea] p-2 pb-6 shadow-[0_20px_30px_-14px_rgba(60,30,10,0.6)] transition-transform duration-500"
                style={{
                  left: ["0%", "26%", "42%"][i],
                  top: ["6%", "22%", "0%"][i],
                  transform: `rotate(${[-7, 5, -2][i]}deg)`,
                  zIndex: i + 1,
                }}
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-sm">
                  <Image src={img.src} alt={img.alt} fill sizes="260px" className="object-cover object-center" />
                </span>
              </span>
            ))}
          </Link>
        </section>
      </Reveal>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {others.map((c, i) => {
          const Icon = slugIcon[c.slug as keyof typeof slugIcon] ?? Trophy;
          const a = accents[c.accent];
          return (
            <Reveal key={c.slug} delay={i * 0.08}>
              <Link
                href={`/competitions/${c.slug}`}
                style={{ background: `linear-gradient(145deg,${a.tint},#fffaf0)`, ["--solid" as string]: a.solid, ["--deep" as string]: a.deep }}
                className="panel group flex h-full flex-col p-7 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span
                  className="grid h-14 w-14 place-items-center rounded-[20px] text-white shadow-[0_14px_22px_-10px_rgba(0,0,0,0.4),inset_0_2px_0_rgba(255,255,255,0.35)]"
                  style={{ background: a.solid }}
                >
                  <Icon size={26} aria-hidden="true" />
                </span>
                <p className="mt-4 text-sm" style={{ color: a.deep }}>
                  {c.status}
                </p>
                <h3 className="mt-1 font-display text-3xl">{c.name}</h3>
                <p className="mt-1 text-sm text-ink/60">{c.organizer}</p>
                <p className="mt-3 leading-relaxed text-ink/75">{c.blurb}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium" style={{ color: a.deep }}>
                  Open <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-5">
        <section
          id="awards"
          className="panel p-7"
          style={{ background: "linear-gradient(145deg,#fbeaa6,#ffd9b0)", ["--solid" as string]: "#d19a1a" }}
        >
          <h3 className="font-display text-2xl">Awards &amp; achievements</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {awards.map((a) => (
              <li key={a} className="flex items-start gap-4 rounded-3xl bg-white/65 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#d19a1a] text-white">
                  <Medal size={20} aria-hidden="true" />
                </span>
                <span className="leading-relaxed text-ink/85">{a}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </>
  );
}
