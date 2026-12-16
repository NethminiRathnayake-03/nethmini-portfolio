import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { engagements } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export const metadata = { title: "Industry cooperation — Nethmini Rathnayake" };

export default function IndustryPage() {
  return (
    <SiteShell current="/industry" accent="sage" accent2="blue">
      <section style={toneStyle("sage")} className="panel p-6 sm:p-10">
        <div className="text-center">
          <h1 className="font-display text-4xl sm:text-5xl">Industry cooperation</h1>
          <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-[var(--solid)]" />
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
            Companies I&apos;ve visited, collaborated with and built for, from a six-month
            Industry Reconnaissance module to a live client project.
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
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <Building2 className="m-auto" />
                )}
              </div>
              <div className="px-3 pb-3 pt-4">
                <p className="text-sm" style={{ color: "var(--deep)" }}>
                  {e.kind}
                </p>
                <h2 className="mt-1 font-display text-2xl leading-tight">{e.name}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/75">{e.blurb}</p>
                <span
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium"
                  style={{ color: "var(--deep)" }}
                >
                  {e.gallery.length > 0 ? `${e.gallery.length} photos` : "Details"}{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
