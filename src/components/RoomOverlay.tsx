import { strings } from "@/data/wall";

/** The strings the cards hang from, fairy lights, and little hint pills. Drawn over the 3D room. */
const stringPath = (s: (typeof strings)[number]) => {
  const x1 = s.x1 * 16;
  const x2 = s.x2 * 16;
  const y = s.y0 * 10;
  const sag = s.sag * 10;
  return `M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`;
};

const fairy = Array.from({ length: 73 }, (_, i) => ({
  x: -1550 + i * 66,
  y: 24 + Math.sin(i * 0.55) * 7 + (i % 2) * 4,
}));

export default function RoomOverlay({ touched, playing }: { touched: boolean; playing: boolean }) {
  return (
    <>
      <svg className="room-strings" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          d={`M-1550 14 ${Array.from({ length: 16 }, (_, i) => `Q ${-1350 + i * 200 + 100} ${i % 2 ? 14 : 36} ${-1350 + i * 200 + 200} 14`).join(" ")}`}
          fill="none"
          stroke="#2a2118"
          strokeOpacity="0.75"
          strokeWidth="2"
        />
        {fairy.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r="5" fill="#ffe6a8" className="bulb" style={{ animationDelay: `${(i % 6) * 0.45}s` }} />
        ))}
        {strings.map((s) => (
          <g key={s.id}>
            <path d={stringPath(s)} fill="none" stroke="#f3ead2" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx={s.x1 * 16} cy={s.y0 * 10} r="5" fill="#2a2d33" />
            <circle cx={s.x2 * 16} cy={s.y0 * 10} r="5" fill="#2a2d33" />
          </g>
        ))}
      </svg>
      <div className="room-hints" aria-hidden="true">
        <span className="hint" style={{ left: "49.7%", top: "64%" }}>
          See my journey →
        </span>
        {!playing && (
          <span className="hint" style={{ left: "30.6%", top: "67%" }}>
            Drop the needle ♪
          </span>
        )}
        {!touched && (
          <span className="hint" style={{ left: "13%", top: "82%" }}>
            Slide the dimmer up or down
          </span>
        )}
      </div>
    </>
  );
}
