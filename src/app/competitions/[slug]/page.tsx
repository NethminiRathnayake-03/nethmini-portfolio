import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import Gallery from "@/components/Gallery";
import { competitions, projects } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export function generateStaticParams() {
  return competitions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = competitions.find((x) => x.slug === slug);
  return { title: c ? `${c.name} — Nethmini Rathnayake` : "Competition" };
}

export default async function CompetitionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = competitions.find((x) => x.slug === slug);
  if (!c) notFound();
  const related = projects.find((p) => p.slug === c.relatedProject);

  return (
    <SiteShell current="/competitions" accent={c.accent} accent2="blue">
      <section
        style={toneStyle(c.accent)}
        className="soft grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]"
      >
        <div>
          <Link
            href="/competitions"
            className="inline-flex items-center gap-1.5 text-sm"
            style={{ color: "var(--deep)" }}
          >
            <ArrowLeft size={15} aria-hidden="true" /> All competitions
          </Link>
          <p className="mt-5 text-sm" style={{ color: "var(--deep)" }}>
            {c.status}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-[1.08] sm:text-5xl">{c.name}</h1>
          <p className="mt-2 text-ink/70">{c.organizer}</p>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink/80">{c.blurb}</p>
          {related && (
            <Link href={`/projects/${related.slug}`} className="btn btn-solid mt-6">
              See the project: {related.short} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
        {c.cover && (
          <div className="relative aspect-[16/11] overflow-hidden rounded-[26px] bg-white/60 shadow-[0_24px_40px_-24px_rgba(60,40,20,0.6)]">
            <Image
              src={c.cover}
              alt={`${c.name} photo`}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
              priority
            />
          </div>
        )}
      </section>

      <section className="mt-6">
        <ul className="grid gap-4 md:grid-cols-3">
          {c.details.map((d) => (
            <li
              key={d}
              style={{ ["--card" as string]: "#fffdf8" }}
              className="soft !bg-[var(--card)] p-5 text-[15.5px] leading-relaxed text-ink/85"
            >
              {d}
            </li>
          ))}
        </ul>
      </section>

      {c.gallery.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-3xl">Photos from the exhibition</h2>
          <div className="mt-4">
            <Gallery images={c.gallery} columns="sm:grid-cols-3 lg:grid-cols-4" />
          </div>
        </section>
      )}
    </SiteShell>
  );
}
