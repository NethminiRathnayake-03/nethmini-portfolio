import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import type { Accent } from "@/data/content";
import { accents } from "@/lib/accents";

const nav = [
  { href: "/home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/competitions", label: "Competitions" },
  { href: "/industry", label: "Industry Co-operations, Clients & Visits" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function SiteShell({
  current,
  accent = "sage",
  accent2 = "clay",
  children,
}: {
  current: string;
  accent?: Accent;
  accent2?: Accent;
  children: React.ReactNode;
}) {
  return (
    <div
      className="page-bg"
      style={
        {
          "--page-tint": accents[accent].tint,
          "--page-tint-2": accents[accent2].tint,
        } as CSSProperties
      }
    >
      <header className="sticky top-0 z-40 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
        <nav
          aria-label="Main"
          className="flex w-full max-w-6xl 2xl:max-w-7xl items-center gap-1 overflow-x-auto rounded-full bg-white/90 p-1.5 shadow-[0_10px_30px_-14px_rgba(60,40,20,0.5)] backdrop-blur"
        >
          <span className="hidden shrink-0 px-4 font-display text-lg 2xl:block">Nethmini Rathnayake</span>
          <span className="hidden flex-1 2xl:block" />
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-bg lg:order-last"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Room
          </Link>
          {nav.map((n) => {
            const active = current === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
                style={active ? { background: accents[accent].tint } : undefined}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">{children}</main>

      <footer className="mx-auto max-w-6xl px-6 pb-10 text-sm text-muted">
        <Link href="/" className="underline decoration-muted/40 underline-offset-4 hover:text-ink">
          Back to the study room
        </Link>
      </footer>
    </div>
  );
}
