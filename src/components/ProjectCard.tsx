import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import type { Project } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      style={toneStyle(p.accent)}
      className="soft group flex flex-col overflow-hidden p-3 transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-white/60">
        <Image
          src={p.cover}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
        {p.videos.length > 0 && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-xs text-white">
            <Play size={12} aria-hidden="true" fill="currentColor" />
            {p.videos.length > 1 ? "Promo + demo video" : "Demo video"}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <p className="text-sm" style={{ color: "var(--deep)" }}>
          {p.year} · {p.type.split(" · ")[0]}
        </p>
        <h3 className="mt-1 font-display text-2xl leading-tight">{p.short}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/75">{p.role}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.slice(0, 4).map((s) => (
            <li key={s} className="rounded-full bg-white/70 px-2.5 py-1 text-xs text-ink/80">
              {s}
            </li>
          ))}
        </ul>
        <span
          className="mt-5 inline-flex items-center gap-1.5 pt-1 text-sm font-medium"
          style={{ color: "var(--deep)" }}
        >
          Open project <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
