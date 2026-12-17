import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ImageIcon } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import Gallery from "@/components/Gallery";
import { engagements, projects } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export function generateStaticParams() {
  return engagements.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = engagements.find((x) => x.slug === slug);
  return { title: e ? `${e.name} — Nethmini Rathnayake` : "Industry" };
}

export default async function EngagementPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = engagements.find((x) => x.slug === slug);
  if (!e) notFound();
  const related = projects.find((p) => p.slug === e.relatedProject);

  return (
    <SiteShell current="/industry" accent={e.accent} accent2="sage">
      <section style={toneStyle(e.accent)} className="panel grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Link
            href="/industry"
            className="inline-flex items-center gap-1.5 text-sm"
            style={{ color: "var(--deep)" }}
          >
            <ArrowLeft size={15} aria-hidden="true" /> All co-operations, clients &amp; visits
          </Link>
          <p className="mt-5 text-sm" style={{ color: "var(--deep)" }}>
            {e.kind}
            {e.period ? ` · ${e.period}` : ""}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-[1.08] sm:text-5xl">{e.name}</h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink/80">{e.blurb}</p>
          {related && (
            <Link href={`/projects/${related.slug}`} className="btn btn-solid mt-6">
              See the project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
        {e.cover && (
          <div className="relative aspect-video overflow-hidden rounded-[28px] border-[6px] border-white bg-white shadow-[0_26px_40px_-24px_rgba(60,40,20,0.6)]">
            <Image
              src={e.cover}
              alt={`${e.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
              priority
            />
          </div>
        )}
      </section>

      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {e.details.map((d) => (
          <li key={d} style={toneStyle(e.accent)} className="cream-card flex gap-3 p-5 text-[15.5px] leading-relaxed text-ink/85">
            <span
              className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full"
              style={{ background: "var(--tint)", color: "var(--deep)" }}
            >
              <Check size={15} aria-hidden="true" />
            </span>
            <span>{d}</span>
          </li>
        ))}
      </ul>

      <section className="mt-8">
        <h2 className="font-display text-3xl">Photos</h2>
        <div className="mt-4" style={toneStyle(e.accent)}>
          {e.gallery.length > 0 ? (
            <Gallery images={e.gallery} />
          ) : (
            <div className="cream-card flex items-center gap-4 border-2 border-dashed border-black/10 p-6 text-ink/60 shadow-none">
              <ImageIcon size={26} aria-hidden="true" />
              <p>Photos from this collaboration will be added here.</p>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
