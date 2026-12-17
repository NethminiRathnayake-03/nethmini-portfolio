import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Project } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article style={toneStyle(p.accent)} className="cream-card group flex flex-col p-3">
      <Link href={`/projects/${p.slug}`} className="block" aria-label={`${p.short}: open project`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-black/5">
          <Image
            src={p.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={`object-cover ${p.coverFocus === "center" ? "object-center" : "object-top"} transition-transform duration-300 group-hover:scale-105`}
          />
          {p.videos.length > 0 && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-xs text-white">
              <Play size={12} aria-hidden="true" fill="currentColor" />
              {p.videos.length > 1 ? "Promo + demo" : "Demo video"}
            </span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <p className="text-sm" style={{ color: "var(--deep)" }}>
          {p.year} · {p.type.split(" · ")[0]}
        </p>
        <h3 className="mt-1 font-display text-2xl leading-tight">{p.short}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/75">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.slice(0, 4).map((s) => (
            <li key={s} className="rounded-full px-2.5 py-1 text-xs" style={{ background: "var(--tint)", color: "var(--deep)" }}>
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link href={`/projects/${p.slug}`} className="btn btn-solid !min-h-10 !px-5 !text-sm">
            View project
          </Link>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-10 !px-5 !text-sm">
              Code
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-10 !px-5 !text-sm">
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
