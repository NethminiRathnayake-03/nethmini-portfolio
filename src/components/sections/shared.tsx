import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";

export type Level = 1 | 2;

export const H = ({ level, className, children }: { level: Level; className?: string; children: React.ReactNode }) =>
  level === 1 ? <h1 className={className}>{children}</h1> : <h2 className={className}>{children}</h2>;

export const Rule = () => <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-[var(--solid)]" />;

export type Stat = { n: number; t: string; bg: string; decimals?: number; suffix?: string };

/** The gradient banner at the top of every section, with floating blobs and counters. */
export function SectionHero({
  level,
  title,
  sub,
  gradient,
  solid,
  blobs,
  stats,
  children,
}: {
  level: Level;
  title: React.ReactNode;
  sub?: React.ReactNode;
  gradient: string;
  solid: string;
  blobs: [string, string, string];
  stats?: Stat[];
  children?: React.ReactNode;
}) {
  return (
    <section
      className="panel p-7 text-center sm:p-12"
      style={{ background: gradient, ["--solid" as string]: solid }}
    >
      <span className="blob left-[5%] top-[14%] h-14 w-14" style={{ background: blobs[0] }} />
      <span className="blob right-[7%] top-[18%] h-20 w-20" style={{ background: blobs[1] }} />
      <span className="blob bottom-[12%] right-[22%] h-10 w-10" style={{ background: blobs[2] }} />
      <H level={level} className="relative font-display text-4xl sm:text-6xl">
        {title}
      </H>
      <Rule />
      {sub && <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">{sub}</p>}
      {stats && (
        <ul className="relative mt-7 flex flex-wrap justify-center gap-3">
          {stats.map((x) => (
            <li
              key={x.t}
              className="rounded-full px-5 py-2.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.7),0_12px_18px_-12px_rgba(60,40,20,0.5)]"
              style={{ background: x.bg }}
            >
              <span className="font-display text-2xl">
                <CountUp to={x.n} decimals={x.decimals ?? 0} />
                {x.suffix}
              </span>
              <span className="ml-2 text-sm text-ink/75">{x.t}</span>
            </li>
          ))}
        </ul>
      )}
      {children && <div className="relative text-left">{children}</div>}
    </section>
  );
}

export { Reveal };
