import { strings } from "@/data/wall";

/** The strings the cards hang from, fairy lights, and little hint pills. Drawn over the 3D room. */
const stringPath = (s: (typeof strings)[number]) => {
  const x1 = s.x1 * 16;
  const x2 = s.x2 * 16;
  const y = s.y0 * 10;
  const sag = s.sag * 10;
  return `M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`;
};

type Props = { touched: boolean; playing: boolean; onRecord: () => void };

export default function RoomOverlay({ touched, playing, onRecord }: Props) {
  return (
    <>
      <svg className="room-strings" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {strings.map((s) => (
          <g key={s.id}>
            <path d={stringPath(s)} fill="none" stroke="#d9b878" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx={s.x1 * 16} cy={s.y0 * 10} r="4" fill="#e3c48a" />
            <circle cx={s.x2 * 16} cy={s.y0 * 10} r="4" fill="#e3c48a" />
          </g>
        ))}
      </svg>
      <div className="room-hints">
        {!playing && (
          <button type="button" className="note" style={{ left: "25%", top: "65%" }} onClick={onRecord}>
            Drop the needle ♪<small>tap for music</small>
          </button>
        )}
        {!touched && (
          <span className="note note-b" style={{ left: "14%", top: "85%" }} aria-hidden="true">
            Slide to dim
            <small>up is brighter</small>
          </span>
        )}
      </div>
    </>
  );
}
