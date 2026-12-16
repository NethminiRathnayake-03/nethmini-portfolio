import { strings } from "@/data/wall";

type Part = "full" | "desk";

const fill = (v: string) => ({ fill: `var(${v})` });
const stop = (v: string) => ({ stopColor: `var(${v})` });

/** Sag of a hanging string at fraction t (0–1) along it, in viewBox units. */
const stringPath = (s: (typeof strings)[number]) => {
  const x1 = s.x1 * 16;
  const x2 = s.x2 * 16;
  const y = s.y0 * 10;
  const sag = s.sag * 10;
  // quadratic bezier whose midpoint sags by `sag`
  return `M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`;
};

export default function RoomSvg({ part, className }: { part: Part; className?: string }) {
  const id = (n: string) => `${part}-${n}`;
  const full = part === "full";
  const viewBox = full ? "0 0 1600 1000" : "270 330 1060 500";

  return (
    <svg
      className={className}
      viewBox={viewBox}
      preserveAspectRatio={full ? "xMidYMid slice" : "xMidYMax slice"}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={stop("--wall-top")} />
          <stop offset="1" style={stop("--wall-bot")} />
        </linearGradient>
        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={stop("--floor")} />
          <stop offset="1" style={stop("--floor-2")} />
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffc778" stopOpacity="0.62" />
          <stop offset="0.5" stopColor="#ffb561" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffb561" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("cone")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd28a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffd28a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("vignette")} cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.38" />
        </radialGradient>
        <linearGradient id={id("screen")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b2a3b" />
          <stop offset="1" stopColor="#0f1722" />
        </linearGradient>
      </defs>

      {/* wall + floor */}
      <rect x="0" y="0" width="1600" height="772" fill={`url(#${id("wall")})`} />
      <rect x="0" y="750" width="1600" height="24" style={fill("--base")} />
      <rect x="0" y="772" width="1600" height="228" fill={`url(#${id("floor")})`} />
      <g stroke="#000" strokeOpacity="0.14" strokeWidth="2">
        <path d="M0 842H1600M0 912H1600M0 972H1600" />
        <path d="M260 772V842M720 842V912M1180 772V842M460 912V972M980 912V972M1400 842V912" />
      </g>

      {/* daylight patch (day only) and lamp glow (night only) */}
      <polygon
        points="980,0 1420,0 1180,772 640,772"
        fill="#fff6dc"
        className="sun-light"
      />
      <circle cx="1130" cy="640" r="720" fill={`url(#${id("glow")})`} className="lamp-glow" />
      <rect x="0" y="0" width="1600" height="772" fill={`url(#${id("vignette")})`} className="vignette" />

      {/* rug */}
      <ellipse cx="800" cy="930" rx="440" ry="62" style={fill("--rug")} />
      <ellipse cx="800" cy="930" rx="400" ry="50" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="3" />

      {/* floor plant */}
      <g>
        <g transform="translate(1482 862)">
          {[-48, -28, -8, 14, 34, 52].map((a, i) => (
            <ellipse
              key={a}
              cx="0"
              cy={-58 - (i % 2) * 8}
              rx="15"
              ry={50 + (i % 3) * 8}
              transform={`rotate(${a})`}
              fill={i % 2 ? "#5b7f56" : "#6f8f6a"}
            />
          ))}
        </g>
        <path d="M1440 860h84l-10 100h-64z" fill="#b5793e" />
        <rect x="1436" y="854" width="92" height="14" rx="4" fill="#c58b50" />
      </g>

      {/* books stacked on the floor */}
      <g>
        <rect x="90" y="936" width="170" height="24" rx="3" fill="#5c7c96" />
        <rect x="104" y="912" width="144" height="24" rx="3" fill="#c9a63a" />
        <rect x="96" y="890" width="156" height="22" rx="3" fill="#8a6a8f" />
        <rect x="90" y="936" width="170" height="4" fill="#fff" fillOpacity="0.25" />
      </g>

      {/* desk */}
      <g>
        <rect x="362" y="790" width="18" height="190" fill="#1b1d22" />
        <rect x="1220" y="790" width="18" height="190" fill="#1b1d22" />
        <rect x="372" y="860" width="856" height="8" fill="#1b1d22" />
        <rect x="350" y="771" width="900" height="20" rx="3" style={fill("--desk-edge")} />
        <rect x="330" y="745" width="940" height="28" rx="7" style={fill("--desk")} />
        <rect x="334" y="747" width="932" height="4" rx="2" fill="#fff" fillOpacity="0.28" />
      </g>

      {/* desk things */}
      <g>
        {/* books */}
        <rect x="410" y="714" width="110" height="16" rx="2" fill="#6f8f6a" />
        <rect x="416" y="698" width="98" height="16" rx="2" fill="#c9a63a" />
        <rect x="410" y="730" width="116" height="15" rx="2" fill="#5c7c96" />
        {/* succulent */}
        <rect x="560" y="718" width="30" height="27" rx="4" fill="#c4793a" />
        <ellipse cx="575" cy="710" rx="9" ry="16" fill="#6f8f6a" transform="rotate(-24 575 718)" />
        <ellipse cx="575" cy="708" rx="9" ry="18" fill="#5b7f56" />
        <ellipse cx="575" cy="710" rx="9" ry="16" fill="#6f8f6a" transform="rotate(24 575 718)" />
        {/* mug */}
        <rect x="1000" y="712" width="32" height="33" rx="6" fill="#efe7d3" />
        <path d="M1032 720q16 2 0 16" fill="none" stroke="#efe7d3" strokeWidth="5" />
      </g>

      {/* monitor */}
      <g>
        <rect x="800" y="618" width="20" height="124" style={fill("--stand")} />
        <rect x="738" y="736" width="144" height="10" rx="5" style={fill("--stand")} />
        <rect x="610" y="372" width="400" height="252" rx="12" fill="#13161b" />
        <rect x="620" y="382" width="380" height="232" rx="5" fill={`url(#${id("screen")})`} />
        <rect x="620" y="382" width="380" height="232" rx="5" fill="#ffc778" className="screen-warm" />
        <text
          x="810"
          y="472"
          textAnchor="middle"
          fill="#f6efdf"
          style={{ fontFamily: "var(--font-display)", fontSize: 38, fontWeight: 500 }}
        >
          Hey, I&rsquo;m Nethmini
        </text>
        <text
          x="810"
          y="508"
          textAnchor="middle"
          fill="#b9c6d4"
          style={{ fontFamily: "var(--font-body)", fontSize: 15 }}
        >
          Software engineer intern · Full-stack &amp; AI
        </text>
        <text
          x="810"
          y="560"
          textAnchor="middle"
          fill="#f2c27a"
          style={{ fontFamily: "var(--font-body)", fontSize: 14 }}
        >
          Pick any card on the wall to open it
        </text>
        <rect x="940" y="534" width="3" height="18" fill="#f2c27a" className="caret" />
      </g>

      {/* keyboard + mouse */}
      <rect x="690" y="730" width="240" height="14" rx="4" fill="#2a2e36" />
      <rect x="696" y="732" width="228" height="3" rx="1.5" fill="#fff" fillOpacity="0.14" />
      <ellipse cx="968" cy="738" rx="16" ry="7" fill="#2a2e36" />

      {/* desk lamp */}
      <g>
        <polygon points="1120,628 1186,628 1300,745 1010,745" fill={`url(#${id("cone")})`} className="lamp-glow" />
        <ellipse cx="1130" cy="742" rx="36" ry="6" fill="#26272c" />
        <path d="M1130 740 L1100 640 L1150 586" fill="none" stroke="#26272c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1118 566 L1186 586 L1166 628 L1102 606 Z" fill="#e0a640" />
        <ellipse cx="1140" cy="620" rx="26" ry="7" fill="#fff0c4" className="lamp-bulb" transform="rotate(18 1140 620)" />
      </g>

      {/* chair, seen from behind */}
      <g>
        <rect x="793" y="934" width="14" height="30" style={fill("--stand")} />
        <path d="M698 980 L800 958 L902 980" fill="none" stroke="#1b1d22" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="698" cy="984" r="8" fill="#1b1d22" />
        <circle cx="800" cy="978" r="8" fill="#1b1d22" />
        <circle cx="902" cy="984" r="8" fill="#1b1d22" />
        <rect x="724" y="906" width="152" height="30" rx="14" style={fill("--chair-seat")} />
        <rect x="734" y="802" width="132" height="108" rx="36" style={fill("--chair")} />
        <rect x="748" y="816" width="104" height="80" rx="26" fill="#fff" fillOpacity="0.08" />
      </g>

      {/* strings, fairy lights (full scene only) */}
      {full && (
        <g>
          <path
            d="M0 22 Q 400 70 800 26 T 1600 22"
            fill="none"
            stroke="#3a2f27"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          {Array.from({ length: 24 }).map((_, i) => {
            const x = 30 + i * 66;
            const y = 34 + Math.sin(i * 0.55) * 14 + (i % 2) * 5;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="5"
                fill="#ffe6a8"
                className="bulb"
                style={{ animationDelay: `${(i % 6) * 0.45}s` }}
              />
            );
          })}
          {strings.map((s) => (
            <g key={s.id}>
              <path d={stringPath(s)} fill="none" stroke="#d8c8a2" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx={s.x1 * 16} cy={s.y0 * 10} r="5" fill="#b78f55" />
              <circle cx={s.x2 * 16} cy={s.y0 * 10} r="5" fill="#b78f55" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
