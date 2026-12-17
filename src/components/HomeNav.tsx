"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

const items = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "competitions", label: "Competitions" },
  { id: "industry", label: "Industry Co-operations, Clients & Visits" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/** Sticky menu that highlights the section you're reading. */
export default function HomeNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.3, 0.6] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Sections"
        className="flex w-full max-w-6xl 2xl:max-w-7xl items-center gap-1 overflow-x-auto rounded-full bg-white/90 p-1.5 shadow-[0_10px_30px_-14px_rgba(60,40,20,0.5)] backdrop-blur"
      >
        <span className="hidden shrink-0 px-4 font-display text-lg 2xl:block">Nethmini Rathnayake</span>
        <span className="hidden flex-1 2xl:block" />
        {items.map((n) => {
          const on = active === n.id;
          return (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={on ? "true" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors ${
                on ? "bg-[#f7c5d8] text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {n.label}
            </a>
          );
        })}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-bg"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Room
        </Link>
      </nav>
    </header>
  );
}
