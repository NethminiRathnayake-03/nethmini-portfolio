import Image from "next/image";
import { Award, FileText, FileX } from "lucide-react";
import DocViewer from "@/components/DocViewer";
import Reveal from "@/components/Reveal";
import { certificates, experience } from "@/data/content";
import { SectionHero, type Level } from "./shared";

const certColors = [
  { bg: "linear-gradient(150deg,#d6e4fb,#e7dcfa)", solid: "#4f7bd0", deep: "#1f3f86" },
  { bg: "linear-gradient(150deg,#d4f0e1,#d3f1f6)", solid: "#2f9e6e", deep: "#145a3b" },
  { bg: "linear-gradient(150deg,#ffe0d3,#ffd1de)", solid: "#e0653f", deep: "#7a2a10" },
  { bg: "linear-gradient(150deg,#fbeaa6,#ffe0b8)", solid: "#d19a1a", deep: "#6b4a05" },
];

export function ExperienceSection({ level = 1 }: { level?: Level }) {
  const docs = certificates.length + experience.length;
  const uploaded = certificates.filter((c) => c.file).length + experience.filter((e) => e.doc.file).length;

  return (
    <>
      <SectionHero
        level={level}
        title={<>Experience &amp; certificates</>}
        sub="My industry internship and the courses behind it, with scans you can open and read."
        gradient="linear-gradient(135deg,#fbeaa6,#ffe0b8 50%,#ffd1de)"
        solid="#d19a1a"
        blobs={["#cfe0f3", "#d8d2f6", "#cfeccf"]}
        stats={[
          { n: experience.length, t: "internship", bg: "#f7e7a8" },
          { n: docs, t: "documents", bg: "#d8d2f6" },
          { n: uploaded, t: "ready to view", bg: "#cfeccf" },
        ]}
      />

      {experience.map((e) => (
        <Reveal key={e.role} className="mt-6">
          <article
            className="panel grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]"
            style={{ background: "linear-gradient(145deg,#ffe9b8,#ffd9c2)", ["--solid" as string]: "#d19a1a", ["--deep" as string]: "#6b4a05" }}
          >
            <div>
              <p className="inline-block rounded-full bg-white/70 px-3 py-1 text-sm" style={{ color: "var(--deep)" }}>
                Industry experience · {e.period}
              </p>
              <h3 className="mt-3 font-display text-4xl leading-tight">{e.role}</h3>
              <p className="mt-1 text-lg text-ink/75">{e.org}</p>
              <p className="mt-4 text-[17px] leading-relaxed text-ink/80">{e.note}</p>

              <ol className="mt-6 space-y-3">
                <li className="flex items-center gap-3 text-[15px]">
                  <span className="h-3 w-3 rounded-full bg-[#4f7bd0]" />
                  <span>
                    <b className="font-medium">29 Sep 2026</b> <span className="text-ink/65">· offer letter issued</span>
                  </span>
                </li>
                <li className="flex items-center gap-3 text-[15px]">
                  <span className="h-3 w-3 rounded-full bg-[#2f9e6e]" />
                  <span>
                    <b className="font-medium">Sep to Oct 2026</b> <span className="text-ink/65">· internship, working remotely</span>
                  </span>
                </li>
              </ol>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <DocViewer title={`${e.doc.label} · ${e.org}`} file={e.doc.file} action="View internship letter" />
              </div>
            </div>

            {e.doc.file && (
              <div className="mx-auto w-full max-w-[340px] -rotate-2 rounded-md bg-white p-2.5 shadow-[0_26px_40px_-18px_rgba(80,40,10,0.65)] transition-transform duration-500 hover:rotate-0">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                  <Image src={e.doc.file} alt={e.doc.label} fill sizes="340px" className="object-cover object-top" />
                </div>
              </div>
            )}
          </article>
        </Reveal>
      ))}

      <Reveal className="mt-8">
        <h3 id="certificates" className="scroll-mt-28 text-center font-display text-3xl">
          Certificates
        </h3>
      </Reveal>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {certificates.map((c, i) => {
          const k = certColors[i % certColors.length];
          return (
            <Reveal key={c.title} delay={(i % 2) * 0.08}>
              <li
                className="panel flex h-full list-none flex-col gap-4 p-5"
                style={{ background: k.bg, ["--solid" as string]: k.solid, ["--deep" as string]: k.deep }}
              >
                <div className="flex items-start gap-4">
                  {c.file ? (
                    <span className="relative block h-28 w-20 shrink-0 -rotate-3 overflow-hidden rounded-md border-4 border-white bg-white shadow-[0_14px_20px_-10px_rgba(0,0,0,0.5)]">
                      <Image src={c.file} alt="" fill sizes="80px" className="object-cover object-top" />
                    </span>
                  ) : (
                    <span className="grid h-28 w-20 shrink-0 place-items-center rounded-md border-2 border-dashed border-ink/25 bg-white/50 text-ink/45">
                      <FileX size={24} aria-hidden="true" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
                      style={{ background: k.solid }}
                    >
                      {c.file ? <Award size={12} aria-hidden="true" /> : <FileText size={12} aria-hidden="true" />}
                      {c.file ? "Scan available" : "Scan pending"}
                    </span>
                    <p className="mt-2 font-display text-xl leading-tight">{c.title}</p>
                    <p className="mt-1 text-sm text-ink/75">{c.issuer}</p>
                    <p className="text-sm text-ink/55">{c.period}</p>
                  </div>
                </div>
                <div className="mt-auto">
                  <DocViewer title={`${c.title} · ${c.issuer}`} file={c.file} />
                </div>
              </li>
            </Reveal>
          );
        })}
      </ul>
    </>
  );
}
