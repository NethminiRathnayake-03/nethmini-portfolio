"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bug,
  Cpu,
  Database,
  Globe,
  Plug,
  Radio,
  CircuitBoard,
  Code,
  Wrench,
  Sparkles,
} from "lucide-react";
import type { Brand, IconKey } from "@/lib/techLogos";

export type ExplorerItem = {
  name: string;
  label: string;
  brand?: Brand;
  icon?: IconKey;
  projects: { slug: string; name: string }[];
};
export type ExplorerGroup = {
  id: string;
  group: string;
  blurb: string;
  gradient: string;
  solid: string;
  deep: string;
  glyph: "code" | "globe" | "database" | "wrench" | "cpu";
  items: ExplorerItem[];
};

const glyphs = { code: Code, globe: Globe, database: Database, wrench: Wrench, cpu: Cpu };
const fallback = { database: Database, radio: Radio, plug: Plug, circuit: CircuitBoard, bug: Bug };

const luminance = (hex: string) => {
  const [r, g, bl] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
};

function Tile({
  item,
  active,
  deep,
  onPick,
}: {
  item: ExplorerItem;
  active: boolean;
  deep: string;
  onPick: () => void;
}) {
  const bright = item.brand ? luminance(item.brand.hex) > 0.8 : false;
  const Icon = item.icon ? fallback[item.icon] : null;
  const glow = item.brand ? `#${item.brand.hex}` : deep;

  return (
    <li className="flex w-[76px] flex-col items-center gap-1.5">
      <motion.button
        type="button"
        onClick={onPick}
        aria-pressed={active}
        aria-label={`${item.name}${item.projects.length ? `, used in ${item.projects.length} project${item.projects.length > 1 ? "s" : ""}` : ""}`}
        whileHover={{ y: -5, scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="grid h-[60px] w-[60px] place-items-center rounded-2xl outline-offset-4"
        style={{
          background: bright ? `#${item.brand!.hex}` : "#ffffff",
          boxShadow: active
            ? `0 0 0 3px ${deep}, 0 16px 26px -10px ${glow}aa`
            : "inset 0 2px 0 rgba(255,255,255,0.85), 0 12px 18px -10px rgba(60,40,20,0.55)",
        }}
      >
        {item.brand ? (
          <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true" fill={bright ? "#111" : `#${item.brand.hex}`}>
            <path d={item.brand.path} />
          </svg>
        ) : (
          Icon && <Icon className="h-7 w-7" style={{ color: deep }} strokeWidth={1.7} aria-hidden="true" />
        )}
      </motion.button>
      <span className="text-center text-[11px] font-medium leading-tight text-ink/75">{item.label}</span>
    </li>
  );
}

function GroupCard({ g, index }: { g: ExplorerGroup; index: number }) {
  const [picked, setPicked] = useState<ExplorerItem | null>(null);
  const Glyph = glyphs[g.glyph];

  return (
    <motion.section
      id={g.id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
      className="panel flex scroll-mt-28 flex-col p-6 sm:p-7"
      style={{ background: g.gradient, ["--solid" as string]: g.solid, ["--deep" as string]: g.deep }}
    >
      <span
        className="blob -right-8 -top-8 h-28 w-28 opacity-60"
        style={{ background: "rgba(255,255,255,0.55)" }}
      />
      <div className="relative flex items-start gap-4">
        <span
          className="grid h-14 w-14 shrink-0 place-items-center rounded-[20px] text-white shadow-[0_14px_22px_-10px_rgba(0,0,0,0.45),inset_0_2px_0_rgba(255,255,255,0.35)]"
          style={{ background: g.solid }}
        >
          <Glyph size={26} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-2xl leading-tight">{g.group}</h3>
            <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-medium" style={{ color: g.deep }}>
              {g.items.length} {g.items.length === 1 ? "tool" : "tools"}
            </span>
          </div>
          <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{g.blurb}</p>
        </div>
      </div>

      <div className="relative mt-6 rounded-3xl bg-white/45 p-4 shadow-[inset_0_2px_0_rgba(255,255,255,0.6)]">
        <ul className="flex flex-wrap gap-x-2 gap-y-4" aria-label={`${g.group} technologies`}>
          {g.items.map((item) => (
            <Tile
              key={item.name}
              item={item}
              deep={g.deep}
              active={picked?.name === item.name}
              onPick={() => setPicked((p) => (p?.name === item.name ? null : item))}
            />
          ))}
        </ul>
      </div>

      <div className="relative mt-4 min-h-[64px] rounded-2xl bg-white/70 px-4 py-3 text-sm" aria-live="polite">
        {picked ? (
          <>
            <p className="font-medium" style={{ color: g.deep }}>
              {picked.label}
            </p>
            {picked.projects.length > 0 ? (
              <p className="mt-1 flex flex-wrap items-center gap-1.5 text-ink/75">
                Used in
                {picked.projects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium text-white transition-transform hover:-translate-y-0.5"
                    style={{ background: g.solid }}
                  >
                    {p.name}
                  </Link>
                ))}
              </p>
            ) : (
              <p className="mt-1 text-ink/70">Part of my everyday toolkit.</p>
            )}
          </>
        ) : (
          <p className="flex items-center gap-2 text-ink/60">
            <Sparkles size={15} aria-hidden="true" /> Tap a logo to see where I&apos;ve used it.
          </p>
        )}
      </div>
    </motion.section>
  );
}

export default function SkillsExplorer({ groups }: { groups: ExplorerGroup[] }) {
  return (
    <div className="mt-6 grid gap-5 md:grid-cols-2">
      {groups.map((g, i) => (
        <GroupCard key={g.id} g={g} index={i} />
      ))}
    </div>
  );
}
