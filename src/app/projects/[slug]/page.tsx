import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ImageIcon } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import VideoPlayer from "@/components/VideoPlayer";
import Gallery from "@/components/Gallery";
import { projects } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.short} — Nethmini Rathnayake` : "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = projects[idx];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <SiteShell current="/projects" accent={p.accent} accent2="blue">
      <section
        style={toneStyle(p.accent)}
        className="panel grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]"
      >
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm"
            style={{ color: "var(--deep)" }}
          >
            <ArrowLeft size={15} aria-hidden="true" /> All projects
          </Link>
          <p className="mt-5 text-sm" style={{ color: "var(--deep)" }}>
            {p.year} · {p.type}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-[1.08] sm:text-5xl">{p.name}</h1>
          <p className="mt-3 text-lg font-medium" style={{ color: "var(--deep)" }}>
            {p.role}
          </p>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink/80">{p.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full bg-white/75 px-3 py-1.5 text-sm text-ink/85">
                {s}
              </li>
            ))}
          </ul>

          {(p.live || p.repo) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid"
                >
                  Open live site <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  View code on GitHub
                </a>
              )}
            </div>
          )}
          {p.note && <p className="mt-4 text-sm text-ink/60">{p.note}</p>}
        </div>

        <div className="relative aspect-video overflow-hidden rounded-[26px] bg-white/60 shadow-[0_24px_40px_-24px_rgba(60,40,20,0.6)]">
          <Image
            src={p.cover}
            alt={`${p.short} preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className={`object-cover ${p.coverFocus === "center" ? "object-center" : "object-top"}`}
            priority
          />
        </div>
      </section>

      {p.videos.length > 0 && (
        <div className="mt-6">
          <VideoPlayer videos={p.videos} />
        </div>
      )}

      <section className="mt-6">
        <h2 className="font-display text-3xl">What I built</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {p.highlights.map((h) => (
            <li
              key={h}
              style={{ ...toneStyle(p.accent), ["--card" as string]: "#fffdf8" }}
              className="soft flex gap-3 !bg-[var(--card)] p-5 text-[15.5px] leading-relaxed text-ink/85"
            >
              <span
                className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full"
                style={{ background: "var(--tint)", color: "var(--deep)" }}
              >
                <Check size={15} aria-hidden="true" />
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl">Screens</h2>
        <div className="mt-4">
          {p.images.length > 0 ? (
            <Gallery images={p.images} fit={p.coverFocus === "center" ? "center" : "top"} />
          ) : (
            <div className="soft soft-white flex items-center gap-4 border-2 border-dashed border-black/10 p-6 text-ink/60 shadow-none">
              <ImageIcon size={26} aria-hidden="true" />
              <p>Screenshots for this project are on the way. The videos above show it running.</p>
            </div>
          )}
        </div>
      </section>

      <nav aria-label="More projects" className="mt-10 grid gap-3 sm:grid-cols-2">
        <Link
          href={`/projects/${prev.slug}`}
          style={toneStyle(prev.accent)}
          className="soft flex items-center gap-3 p-4 transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          <span>
            <span className="block text-xs text-ink/60">Previous</span>
            <span className="font-display text-lg">{prev.short}</span>
          </span>
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          style={toneStyle(next.accent)}
          className="soft flex items-center justify-end gap-3 p-4 text-right transition-transform hover:-translate-y-0.5"
        >
          <span>
            <span className="block text-xs text-ink/60">Next</span>
            <span className="font-display text-lg">{next.short}</span>
          </span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </nav>
    </SiteShell>
  );
}
