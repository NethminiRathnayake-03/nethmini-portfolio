"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/content";
import type { Logo } from "@/lib/techLogos";
import ProjectCard from "@/components/ProjectCard";

export type ProjectItem = { p: Project; logos: Logo[]; tags: string[] };

const filters = [
  { id: "all", label: "All" },
  { id: "client", label: "Client work" },
  { id: "team", label: "Team" },
  { id: "solo", label: "Individual" },
  { id: "business", label: "Business" },
  { id: "video", label: "With videos" },
];

export default function ProjectsExplorer({ items }: { items: ProjectItem[] }) {
  const [f, setF] = useState("all");
  const shown = items.filter((i) => f === "all" || i.tags.includes(f));
  const count = (id: string) => items.filter((i) => id === "all" || i.tags.includes(id)).length;

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2.5">
        {filters
          .filter((x) => count(x.id) > 0)
          .map((x) => {
            const on = f === x.id;
            return (
              <button
                key={x.id}
                type="button"
                aria-pressed={on}
                onClick={() => setF(x.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  on
                    ? "bg-ink text-bg shadow-[0_12px_18px_-10px_rgba(0,0,0,0.6)]"
                    : "bg-white/80 text-ink/75 shadow-[inset_0_2px_0_#fff,0_8px_14px_-10px_rgba(60,40,20,0.5)] hover:-translate-y-0.5"
                }`}
              >
                {x.label}
                <span className={`ml-2 text-xs ${on ? "text-bg/70" : "text-ink/45"}`}>{count(x.id)}</span>
              </button>
            );
          })}
      </div>

      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {shown.map((i) => (
            <motion.div
              key={i.p.slug}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard p={i.p} logos={i.logos} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
