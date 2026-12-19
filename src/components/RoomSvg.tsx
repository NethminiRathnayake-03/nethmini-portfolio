"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type WheelEvent } from "react";
import { strings } from "@/data/wall";

type Part = "full" | "desk";

type Props = {
  part: Part;
  className?: string;
  lit?: number;
  onLit?: (v: number) => void;
  playing?: boolean;
  onRecord?: () => void;
  touched?: boolean;
};

const fill = (v: string) => ({ fill: `var(${v})` });
const stop = (v: string) => ({ stopColor: `var(${v})` });
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** a string that sags between two pins */
const stringPath = (s: (typeof strings)[number]) => {
  const x1 = s.x1 * 16;
  const x2 = s.x2 * 16;
  const y = s.y0 * 10;
  const sag = s.sag * 10;
  return `M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`;
};

const KNOB_TOP = 800;
const KNOB_BOTTOM = 930;

export default function RoomSvg({
  part,
  className,
  lit = 0.6,
  onLit,
  playing = false,
  onRecord,
  touched = true,
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 20000);
    return () => window.clearInterval(t);
  }, []);
  const clock = now ? now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }) : "";
  const day = now ? now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" }) : "";
  const id = (n: string) => `${part}-${n}`;
  const full = part === "full";
  const viewBox = full ? "0 0 1600 1000" : "270 360 1060 470";

  const fromPointer = (e: PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || !onLit) return;
    const y = ((e.clientY - r.top) * 1000) / r.height;
    onLit(clamp((KNOB_BOTTOM - y) / (KNOB_BOTTOM - KNOB_TOP)));
  };
  const onWheel = (e: WheelEvent) => onLit?.(clamp(lit - Math.sign(e.deltaY) * 0.05));
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      onLit?.(clamp(lit + 0.06));
    }
    if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      onLit?.(clamp(lit - 0.06));
    }
  };
  const knobY = KNOB_BOTTOM - lit * (KNOB_BOTTOM - KNOB_TOP);

  const fairy = Array.from({ length: 73 }, (_, i) => {
    const x = -1550 + i * 66;
    return { x, y: 24 + Math.sin(i * 0.55) * 7 + (i % 2) * 4 };
  });
  const seams = Array.from({ length: 14 }, (_, i) => -1400 + i * 340);

  return (
    <svg
      ref={ref}
      className={className}
      viewBox={viewBox}
      preserveAspectRatio={full ? "xMidYMid slice" : "xMidYMax slice"}
      aria-hidden={full ? undefined : true}
      role={full ? "group" : undefined}
      aria-label={full ? "Study room illustration with a record player and a dimmable lamp" : undefined}
      focusable="false"
    >
      <defs>
        <linearGradient id={id("wall")} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="772">
          <stop offset="0" style={stop("--wall-top")} />
          <stop offset="1" style={stop("--wall-bot")} />
        </linearGradient>
        <linearGradient id={id("floor")} gradientUnits="userSpaceOnUse" x1="0" y1="772" x2="0" y2="1000">
          <stop offset="0" style={stop("--floor")} />
          <stop offset="1" style={stop("--floor-2")} />
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffc778" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#ffb561" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffb561" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("cone")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd28a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffd28a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("vignette")} cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.5" />
        </radialGradient>
        <linearGradient id={id("screen")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b2a3b" />
          <stop offset="1" stopColor="#0f1722" />
        </linearGradient>
        <linearGradient id={id("led")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a55ff" />
          <stop offset="0.5" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#ff5fa2" />
        </linearGradient>
        <filter id={id("blur")} x="-20%" y="-100%" width="140%" height="300%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <linearGradient id={id("vinyl")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#25262b" />
          <stop offset="1" stopColor="#0c0c0f" />
        </linearGradient>
      </defs>

      {/* wall + floor, drawn well past the frame so the room fills any screen */}
      <rect x="-3000" y="-3000" width="7600" height="3772" fill={`url(#${id("wall")})`} />
      <rect x="-3000" y="750" width="7600" height="24" style={fill("--base")} />
      <rect x="-3000" y="772" width="7600" height="3000" fill={`url(#${id("floor")})`} />
      <g stroke="#000" strokeOpacity="0.14" strokeWidth="2">
        <path d="M-3000 842H4600M-3000 912H4600M-3000 972H4600M-3000 1040H4600" />
        {seams.map((x, i) => (
          <path key={x} d={`M${x + (i % 3) * 90} ${[772, 842, 912, 972][i % 4]}v${[70, 70, 60, 70][i % 4]}`} />
        ))}
      </g>

      {/* light: daylight patch, lamp glows, vignette (all follow --lit) */}
      <polygon points="980,-200 1500,-200 1200,772 600,772" fill="#fff6dc" className="sun-light" />
      <circle cx="1130" cy="640" r="720" fill={`url(#${id("glow")})`} className="lamp-glow" />
      {full && <circle cx="92" cy="690" r="760" fill={`url(#${id("glow")})`} className="lamp-glow" />}
      <rect x="-3000" y="-3000" width="7600" height="3772" fill={`url(#${id("vignette")})`} className="vignette" />

      {/* rug */}
      <ellipse cx="800" cy="930" rx="440" ry="62" style={fill("--rug")} />
      <ellipse cx="800" cy="930" rx="400" ry="50" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="3" />

      {/* floor plant, swaying in a little breeze */}
      <g>
        <g transform="translate(1482 862)">
          <g className="leaf-sway">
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
        </g>
        <path d="M1440 860h84l-10 100h-64z" fill="#b5793e" />
        <rect x="1436" y="854" width="92" height="14" rx="4" fill="#c58b50" />
      </g>

      {/* books on the floor */}
      <g>
        <rect x="1290" y="936" width="130" height="22" rx="3" fill="#5c7c96" />
        <rect x="1300" y="914" width="112" height="22" rx="3" fill="#c9a63a" />
        <rect x="1294" y="893" width="122" height="21" rx="3" fill="#8a6a8f" />
      </g>

      {/* slat wall panel with a colour-shifting LED backlight */}
      <g>
        <g className="led-glow">
          <rect x="560" y="372" width="500" height="60" rx="30" filter={`url(#${id("blur")})`} fill={`url(#${id("led")})`} />
        </g>
        <rect x="556" y="388" width="508" height="362" rx="12" style={fill("--slat")} />
        <g stroke="#000" strokeOpacity="0.22" strokeWidth="2">
          {Array.from({ length: 20 }, (_, i) => (
            <path key={i} d={`M${580 + i * 24} 392V748`} />
          ))}
        </g>
        <g stroke="#fff" strokeOpacity="0.07" strokeWidth="2">
          {Array.from({ length: 20 }, (_, i) => (
            <path key={i} d={`M${582 + i * 24} 392V748`} />
          ))}
        </g>
        <rect x="556" y="386" width="508" height="5" rx="2.5" fill={`url(#${id("led")})`} className="led-strip" />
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
        <rect x="1196" y="720" width="30" height="25" rx="4" fill="#c4793a" />
        <ellipse cx="1211" cy="712" rx="9" ry="16" fill="#6f8f6a" transform="rotate(-24 1211 720)" />
        <ellipse cx="1211" cy="710" rx="9" ry="18" fill="#5b7f56" />
        <ellipse cx="1211" cy="712" rx="9" ry="16" fill="#6f8f6a" transform="rotate(24 1211 720)" />
        <rect x="1032" y="712" width="32" height="33" rx="6" fill="#efe7d3" />
        <path d="M1064 720q16 2 0 16" fill="none" stroke="#efe7d3" strokeWidth="5" />
      </g>

      {/* monitor */}
      <g>
        <rect x="800" y="650" width="20" height="94" style={fill("--stand")} />
        <rect x="738" y="736" width="144" height="10" rx="5" style={fill("--stand")} />
        <rect x="610" y="402" width="400" height="252" rx="12" fill="#13161b" />
        <rect x="620" y="412" width="380" height="232" rx="5" fill={`url(#${id("screen")})`} />
        <text
          x="810"
          y="502"
          textAnchor="middle"
          fill="#f6efdf"
          style={{ fontFamily: "var(--font-display)", fontSize: 38, fontWeight: 500 }}
        >
          Hey, I&rsquo;m Nethmini
        </text>
        <text x="810" y="538" textAnchor="middle" fill="#b9c6d4" style={{ fontFamily: "var(--font-body)", fontSize: 15 }}>
          Software engineer intern · Full-stack &amp; AI
        </text>
        {clock && (
          <>
            <text x="984" y="440" textAnchor="end" fill="#e9f0f8" style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>
              {clock}
            </text>
            <text x="984" y="458" textAnchor="end" fill="#8fa3b8" style={{ fontFamily: "var(--font-body)", fontSize: 12 }}>
              {day} · Colombo
            </text>
          </>
        )}
        <text x="810" y="590" textAnchor="middle" fill="#f2c27a" style={{ fontFamily: "var(--font-body)", fontSize: 14 }}>
          Pick any card on the wall to open it
        </text>
        <rect x="940" y="574" width="3" height="18" fill="#f2c27a" className="caret" />
      </g>

      {/* keyboard + mouse */}
      <rect x="690" y="730" width="240" height="14" rx="4" fill="#2a2e36" />
      <rect x="696" y="732" width="228" height="3" rx="1.5" fill="#fff" fillOpacity="0.14" />
      <ellipse cx="968" cy="738" rx="16" ry="7" fill="#2a2e36" />
      <rect x="684" y="743" width="252" height="4" rx="2" fill={`url(#${id("led")})`} className="led-strip" />

      {/* headphones on a stand */}
      <g>
        <ellipse cx="652" cy="743" rx="18" ry="4" fill="#1d1e22" />
        <rect x="650" y="696" width="4" height="48" fill="#1d1e22" />
        <path d="M624 716 Q652 664 680 716" fill="none" stroke="#2a2e36" strokeWidth="8" strokeLinecap="round" />
        <rect x="617" y="708" width="15" height="26" rx="7" fill="#2a2e36" />
        <rect x="672" y="708" width="15" height="26" rx="7" fill="#2a2e36" />
        <rect x="619" y="713" width="5" height="16" rx="2.5" fill="#ff5fa2" fillOpacity="0.8" />
        <rect x="680" y="713" width="5" height="16" rx="2.5" fill="#22d3ee" fillOpacity="0.8" />
      </g>

      {/* steam from the mug */}
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="3">
        <path className="steam s1" d="M1042 708q-6-10 0-18t0-16" />
        <path className="steam s2" d="M1050 708q-6-10 0-18t0-16" />
        <path className="steam s3" d="M1058 708q-6-10 0-18t0-16" />
      </g>

      {/* desk lamp */}
      <g>
        <polygon points="1120,628 1186,628 1300,745 1010,745" fill={`url(#${id("cone")})`} className="lamp-glow" />
        <ellipse cx="1130" cy="742" rx="36" ry="6" fill="#26272c" />
        <path d="M1130 740 L1100 640 L1150 586" fill="none" stroke="#26272c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1118 566 L1186 586 L1166 628 L1102 606 Z" fill="#e0a640" />
        <ellipse cx="1140" cy="620" rx="26" ry="7" fill="#fff0c4" className="lamp-bulb" transform="rotate(18 1140 620)" />
      </g>

      <g className="lamp-glow" fill="#ffe7b0">
        {Array.from({ length: 14 }, (_, i) => (
          <circle
            key={i}
            className="mote"
            cx={1040 + ((i * 37) % 220)}
            cy={690 - ((i * 23) % 60)}
            r={1.6 + (i % 3) * 0.7}
            style={{ animationDelay: `${(i * 0.9) % 7}s`, animationDuration: `${6 + (i % 4)}s` }}
          />
        ))}
      </g>

      {/* record player */}
      <g
        className={`turntable ${playing ? "is-playing" : ""}`}
        role={full ? "button" : undefined}
        tabIndex={full ? 0 : undefined}
        aria-pressed={full ? playing : undefined}
        aria-label={full ? (playing ? "Record player: lift the needle to stop the music" : "Record player: drop the needle to play calm music") : undefined}
        onClick={onRecord}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onRecord?.();
          }
        }}
      >
        <rect x="366" y="690" width="250" height="60" fill="transparent" />
        <rect x="372" y="722" width="238" height="24" rx="5" fill="#6b4a33" />
        <rect x="372" y="722" width="238" height="4" rx="2" fill="#fff" fillOpacity="0.2" />
        <g transform="translate(482 716) scale(1 0.17)">
          <circle r="102" fill="#2b2d33" />
          <circle r="96" fill={`url(#${id("vinyl")})`} />
          <g className="spin">
            <circle r="84" fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="2" />
            <circle r="68" fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="2" />
            <circle r="52" fill="none" stroke="#fff" strokeOpacity="0.07" strokeWidth="2" />
            <path d="M0 0 L96 -14 A97 97 0 0 1 96 14 Z" fill="#fff" fillOpacity="0.1" />
            <path d="M0 0 L-96 14 A97 97 0 0 1 -96 -14 Z" fill="#fff" fillOpacity="0.07" />
            <circle r="30" fill="#c0392b" />
            <circle cx="14" cy="0" r="5" fill="#f6efdf" fillOpacity="0.7" />
          </g>
          <circle r="4" fill="#d8d8d8" />
        </g>
        <g className="tonearm">
          <circle cx="0" cy="0" r="11" fill="#3a3d44" />
          <path d="M0 0 L-98 6" stroke="#d5d8dd" strokeWidth="4" strokeLinecap="round" />
          <rect x="-112" y="1" width="20" height="11" rx="3" fill="#2a2d33" transform="rotate(8 -102 6)" />
          <circle cx="16" cy="-3" r="7" fill="#8b8f97" />
        </g>
        {playing && (
          <g className="notes" fill="#f2c27a">
            <text x="450" y="684" className="note n1">♪</text>
            <text x="500" y="678" className="note n2">♫</text>
            <text x="540" y="686" className="note n3">♪</text>
          </g>
        )}
        {full && !playing && (
          <g className="record-hint">
            <rect x="388" y="650" width="190" height="28" rx="14" fill="#14181e" fillOpacity="0.78" />
            <text x="483" y="669" textAnchor="middle" fill="#f6efdf" style={{ fontFamily: "var(--font-body)", fontSize: 13.5 }}>
              Drop the needle ♪
            </text>
          </g>
        )}
      </g>

      {/* floor lamp with a dimmer, standing to the left */}
      {full && (
        <g onWheel={onWheel}>
          <path d="M92 770 L92 930" stroke="#1d1e22" strokeWidth="6" />
          <path d="M92 930 L52 982 M92 930 L132 982 M92 930 L92 988" stroke="#1d1e22" strokeWidth="5" strokeLinecap="round" />
          <rect x="38" y="578" width="108" height="196" rx="16" className="lantern" />
          <g stroke="#7a5a30" strokeOpacity="0.28" strokeWidth="2">
            <path d="M74 580V772M110 580V772" />
            <path d="M40 640H144M40 700H144" />
          </g>
          <rect x="38" y="578" width="108" height="10" rx="5" fill="#2a2420" />
          <rect x="38" y="766" width="108" height="10" rx="5" fill="#2a2420" />

          {/* dimmer */}
          <rect x="62" y="790" width="60" height="150" rx="14" fill="#1d1e22" />
          <rect
            x="89"
            y={KNOB_TOP}
            width="6"
            height={KNOB_BOTTOM - KNOB_TOP}
            rx="3"
            fill="#000"
            fillOpacity="0.6"
          />
          <rect
            x="89"
            y={knobY}
            width="6"
            height={KNOB_BOTTOM - knobY}
            rx="3"
            fill="#ffc778"
            fillOpacity="0.9"
          />
          <circle cx="92" cy={knobY} r="11" fill="#f6efdf" stroke="#ffc778" strokeWidth="3" className="knob" />
          <circle cx="92" cy="794" r="3" fill="#ffd9a0" />
          <circle cx="92" cy="934" r="3" fill="#6b6f78" />
          <rect
            x="48"
            y="774"
            width="88"
            height="176"
            fill="transparent"
            className="dimmer-hit"
            style={{ touchAction: "none", cursor: "ns-resize" }}
            role="slider"
            tabIndex={0}
            aria-label="Lamp dimmer: slide up for more light, down for a dark room"
            aria-orientation="vertical"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(lit * 100)}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              fromPointer(e);
            }}
            onPointerMove={(e) => {
              if (e.buttons) fromPointer(e);
            }}
            onKeyDown={onKey}
          />
          {!touched && (
            <g className="record-hint">
              <rect x="150" y="838" width="206" height="28" rx="14" fill="#14181e" fillOpacity="0.8" />
              <text x="253" y="857" textAnchor="middle" fill="#f6efdf" style={{ fontFamily: "var(--font-body)", fontSize: 13.5 }}>
                Slide the dimmer up or down
              </text>
            </g>
          )}
        </g>
      )}

      {/* a sleeping cat on the rug */}
      <g className="cat" transform="translate(1100 922)">
        <g className="cat-breath">
          <ellipse cx="0" cy="0" rx="48" ry="21" fill="#d9a066" />
          <path d="M-20 -14q4 9 0 18M2 -20q4 12 0 24M24 -14q4 9 0 18" stroke="#b97a3f" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="-50" cy="-4" r="15" fill="#d9a066" />
          <path d="M-60 -15l-2-12 11 6zM-44 -17l4-12 7 9z" fill="#c98e55" />
          <path d="M-58 -2q3 3 7 0M-47 -2q3 3 7 0" stroke="#5a3a1c" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="-51" cy="3" r="2" fill="#e88f8f" />
        </g>
        <path className="cat-tail" d="M44 6q34 6 26 -22" fill="none" stroke="#d9a066" strokeWidth="9" strokeLinecap="round" />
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

      {/* strings and fairy lights (full scene only) */}
      {full && (
        <g>
          <path
            d={`M-1550 14 ${Array.from({ length: 16 }, (_, i) => `Q ${-1350 + i * 200 + 100} ${i % 2 ? 14 : 36} ${-1350 + i * 200 + 200} 14`).join(" ")}`}
            fill="none"
            stroke="#3a2f27"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          {fairy.map((b, i) => (
            <circle
              key={i}
              cx={b.x}
              cy={b.y}
              r="5"
              fill="#ffe6a8"
              className="bulb"
              style={{ animationDelay: `${(i % 6) * 0.45}s` }}
            />
          ))}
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
