"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Code,
  Cpu,
  Database,
  Globe,
  Mail,
  Moon,
  Rocket,
  Sun,
  Trophy,
  User,
  Wrench,
} from "lucide-react";
import RoomSvg from "@/components/RoomSvg";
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
          className={card.kind === "about" ? "object-cover object-top" : "object-cover object-top"}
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
  const [night, setNight] = useState(true);
  const [open, setOpen] = useState<WallCard | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <div className="room-wrap" data-mode={night ? "night" : "day"}>
      <div className="room">
        <div className="room-stage">
          <RoomSvg part="full" className="room-scene" />
          <div className="room-banner-box">
            <RoomSvg part="desk" className="room-banner" />
          </div>

          <header className="room-top">
            <div>
              <p className="room-name">Nethmini Rathnayake</p>
              <p className="room-sub">Software engineer intern · Full-stack &amp; AI</p>
            </div>
            <button
              type="button"
              className="lamp-toggle"
              aria-pressed={night}
              onClick={() => setNight((v) => !v)}
            >
              {night ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
              {night ? "Daylight" : "Lamp on"}
            </button>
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
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>{open && <CardModal card={open} onClose={close} />}</AnimatePresence>
    </div>
  );
}
