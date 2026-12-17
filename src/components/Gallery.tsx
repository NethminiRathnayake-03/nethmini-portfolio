"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Img = { src: string; alt: string };
const PER_PAGE = 6;

export default function Gallery({ images, fit = "center" }: { images: Img[]; fit?: "top" | "center" }) {
  const pages = Math.max(1, Math.ceil(images.length / PER_PAGE));
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState<number | null>(null);

  const go = (p: number) => {
    const next = Math.min(pages - 1, Math.max(0, p));
    setDir(next >= page ? 1 : -1);
    setPage(next);
  };
  const visible = images.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <div>
      <div className="relative">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.ul
            key={page}
            custom={dir}
            initial={{ opacity: 0, x: dir * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -36 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4"
          >
            {visible.map((img, i) => {
              const index = page * PER_PAGE + i;
              return (
                <li key={img.src}>
                  <button
                    type="button"
                    onClick={() => setOpen(index)}
                    aria-label={`Open photo ${index + 1} of ${images.length}`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl bg-black/5 shadow-[0_16px_26px_-16px_rgba(60,40,20,0.65)]"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className={`object-cover ${fit === "top" ? "object-top" : "object-center"} transition-transform duration-300 group-hover:scale-105`}
                    />
                  </button>
                </li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>

      {pages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            className="pager-btn"
            onClick={() => go(page - 1)}
            disabled={page === 0}
            aria-label="Previous photos"
          >
            <ChevronLeft size={22} />
          </button>
          <div className="flex items-center gap-2" role="group" aria-label="Photo pages">
            {Array.from({ length: pages }, (_, p) => (
              <button
                key={p}
                type="button"
                onClick={() => go(p)}
                aria-label={`Photos ${p * PER_PAGE + 1} to ${Math.min(images.length, (p + 1) * PER_PAGE)}`}
                aria-current={p === page}
                className={`h-2.5 rounded-full transition-all ${
                  p === page ? "w-7 bg-ink" : "w-2.5 bg-ink/25 hover:bg-ink/45"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            className="pager-btn"
            onClick={() => go(page + 1)}
            disabled={page === pages - 1}
            aria-label="Next photos"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
      <p className="mt-2 text-center text-sm text-ink/55" aria-live="polite">
        {page * PER_PAGE + 1}–{Math.min(images.length, (page + 1) * PER_PAGE)} of {images.length}
      </p>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 px-4 py-10"
            onClick={() => setOpen(null)}
          >
            <div className="relative h-[70svh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <Image
                src={images[open].src}
                alt={images[open].alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            <div
              className="mt-5 flex items-center gap-4 text-sm text-white/80"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <ChevronLeft size={20} />
              </button>
              <span>
                {open + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
