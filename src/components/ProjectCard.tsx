"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Project } from "@/data/content";
import type { Logo } from "@/lib/techLogos";
import { accents, toneStyle } from "@/lib/accents";

export default function ProjectCard({ p, logos = [] }: { p: Project; logos?: Logo[] }) {
  const a = accents[p.accent];
  return (
    <article
      style={{ ...toneStyle(p.accent), background: `linear-gradient(165deg,#fffaf0 35%, ${a.tint})` }}
      className="cream-card group flex h-full flex-col overflow-hidden p-3 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5"
    >
      <Link href={`/projects/${p.slug}`} className="block" aria-label={`${p.short}: open project`}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-black/5">
          <Image
            src={p.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={`object-cover ${p.coverFocus === "center" ? "object-center" : "object-top"} transition-transform duration-500 group-hover:scale-105`}
          />
          <span
            className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-medium text-white"
            style={{ background: a.solid }}
          >
            {p.year}
          </span>
          {p.videos.length > 0 && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-xs text-white">
              <Play size={12} aria-hidden="true" fill="currentColor" />
              {p.videos.length > 1 ? "Promo + demo" : "Demo video"}
            </span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <p className="text-sm" style={{ color: a.deep }}>
          {p.type.split(" · ")[0]}
        </p>
        <h3 className="mt-1 font-display text-2xl leading-tight">{p.short}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/75">{p.description}</p>

        {logos.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Built with">
            {logos.map((l) => (
              <li
                key={l.label}
                title={l.label}
                className="grid h-9 w-9 place-items-center rounded-xl bg-white shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_8px_12px_-8px_rgba(60,40,20,0.6)] transition-transform duration-200 hover:-translate-y-1"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" role="img" aria-label={l.label} fill={`#${l.brand!.hex}`}>
                  <path d={l.brand!.path} />
                </svg>
              </li>
            ))}
          </ul>
        )}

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
