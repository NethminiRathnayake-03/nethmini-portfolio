"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Code,
  Building2,
  Cpu,
  Database,
  Globe,
  Mail,
  Moon,
  Rocket,
  Route,
  Sun,
  Trophy,
  User,
  Wrench,
} from "lucide-react";
import RoomSvg from "@/components/RoomSvg";
import { CalmPlayer } from "@/lib/calmPlayer";
import { CARD_W, strings, wallCards, type IconName, type WallCard } from "@/data/wall";
import { accents } from "@/lib/accents";

const icons: Record<IconName, typeof User> = {
  user: User,
  code: Code,
  globe: Globe,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
  trophy: Trophy,
  mail: Mail,
  rocket: Rocket,
  building: Building2,
};

/** Where on its string a card hangs: the string sags, so the card drops with it. */
function cardTop(card: WallCard) {
  const s = strings.find((x) => x.id === card.string)!;
  const t = (card.cx - s.x1) / (s.x2 - s.x1);
  return s.y0 + 4 * s.sag * t * (1 - t);
}

const tone = (c: WallCard) =>
  ({
    "--tint": accents[c.accent].tint,
    "--solid": accents[c.accent].solid,
    "--deep": accents[c.accent].deep,
  }) as CSSProperties;

function Face({ card, big = false }: { card: WallCard; big?: boolean }) {
  const Icon = icons[card.icon];
  return (
    <div className={big ? "face face-big" : "face"}>
      {card.image ? (
        <Image
          src={card.image}
          alt=""
          fill
          sizes={big ? "(max-width: 640px) 90vw, 480px" : "180px"}
          className={card.focus === "center" ? "object-cover object-center" : "object-cover object-top"}
        />
      ) : (
        <Icon className="face-icon" strokeWidth={1.5} aria-hidden="true" />
      )}
    </div>
  );
}

function CardModal({ card, onClose }: { card: WallCard; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    viewRef.current?.focus();
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const items = ref.current.querySelectorAll<HTMLElement>("a[href], button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        ref={ref}
        layoutId={`card-${card.id}`}
        role="dialog"
        aria-modal="true"
        aria-label={card.title}
        className="modal-card"
        style={{ ...tone(card), borderRadius: 22 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        <Face card={card} big />
        <motion.div
          className="modal-body"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.3 }}
        >
          <p className="modal-tag">{card.tag}</p>
          <h2 className="modal-title">{card.title}</h2>
          <p className="modal-text">{card.blurb}</p>
          {card.chips && (
            <ul className="chips" aria-label="Highlights">
              {card.chips.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              <ArrowLeft size={16} aria-hidden="true" /> Back to the room
            </button>
            <Link ref={viewRef} href={card.href} className="btn btn-solid">
              {card.cta} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Room() {
  const [lit, setLit] = useState(0.8);
  const [touched, setTouched] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState<WallCard | null>(null);
  const player = useRef<CalmPlayer | null>(null);
  const router = useRouter();
  useEffect(() => {
    router.prefetch("/home");
  }, [router]);
  const openJourney = useCallback(() => router.push("/home"), [router]);
  const close = useCallback(() => setOpen(null), []);

  const changeLit = useCallback((v: number) => {
    setTouched(true);
    setLit(v);
  }, []);

  const toggleRecord = useCallback(async () => {
    if (!player.current) player.current = new CalmPlayer();
    if (player.current.playing) {
      player.current.stop();
      player.current = null;
      setPlaying(false);
    } else {
      await player.current.start();
      setPlaying(player.current.playing);
    }
  }, []);

  useEffect(() => () => player.current?.stop(), []);

  return (
    <div className="room-wrap" style={{ "--lit": lit } as CSSProperties}>
      <div className="room">
        <div className="room-stage">
          <RoomSvg
            part="full"
            className="room-scene"
            lit={lit}
            onLit={changeLit}
            playing={playing}
            onRecord={toggleRecord}
            onJourney={openJourney}
            touched={touched}
          />
          <div className="room-banner-box">
            <RoomSvg part="desk" className="room-banner" lit={lit} />
          </div>

          <header className="room-top">
            <div className="room-id">
              <p className="room-name">Nethmini Rathnayake</p>
              <p className="room-sub">Software engineer intern · Full-stack &amp; AI</p>
            </div>
            <div className="room-tools">
              <label className="light-ctl">
                <Moon size={15} aria-hidden="true" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(lit * 100)}
                  onChange={(e) => changeLit(Number(e.target.value) / 100)}
                  aria-label="Room light, from dark to bright"
                />
                <Sun size={15} aria-hidden="true" />
              </label>
              <Link href="/home" className="rec-btn">
                <Route size={15} aria-hidden="true" />
                See my journey
              </Link>
              <button
                type="button"
                className="rec-btn"
                aria-pressed={playing}
                onClick={toggleRecord}
              >
                <span className={playing ? "rec-dot spin-slow" : "rec-dot"} aria-hidden="true" />
                {playing ? "Stop music" : "Play music"}
              </button>
            </div>
          </header>

          <p className="room-hint">Tap any card to open it</p>

          <div className="room-cards">
            {wallCards.map((card, i) => (
              <div
                key={card.id}
                className="wc"
                style={
                  {
                    ...tone(card),
                    "--cx": card.cx,
                    "--cy": cardTop(card),
                    "--w": CARD_W,
                    "--r": `${card.r}deg`,
                    "--i": i,
                  } as CSSProperties
                }
              >
                <div className="wc-gust">
                  <div className="wc-sway">
                    <motion.button
                      type="button"
                      layoutId={`card-${card.id}`}
                      className="wc-paper"
                      style={{ borderRadius: 6 }}
                      onClick={() => setOpen(card)}
                      aria-label={`${card.title} — ${card.tag}. Open card`}
                      transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    >
                      <span className="wc-clip" aria-hidden="true" />
                      <Face card={card} />
                      <span className="wc-cap">
                        <span className="wc-tag">{card.tag}</span>
                        <span className="wc-title">{card.title}</span>
                      </span>
                    </motion.button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>{open && <CardModal card={open} onClose={close} />}</AnimatePresence>
    </div>
  );
}
