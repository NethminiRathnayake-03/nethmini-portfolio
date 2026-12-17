"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Eye, FileX, X } from "lucide-react";

/** Opens a certificate or letter in a viewer. With no file, shows "Not uploaded yet". */
export default function DocViewer({
  title,
  file,
  compact = false,
  action = "View certificate",
}: {
  title: string;
  file?: string;
  compact?: boolean;
  action?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const size = compact ? "!min-h-10 !px-4 !text-sm" : "!min-h-10 !px-5 !text-sm";

  if (!file) {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full border border-dashed border-ink/25 px-4 py-2 text-sm text-ink/60`}
      >
        <FileX size={15} aria-hidden="true" /> Not uploaded yet
      </span>
    );
  }

  return (
    <>
      <button type="button" className={`btn btn-solid ${size}`} onClick={() => setOpen(true)}>
        <Eye size={16} aria-hidden="true" /> {action}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-0 z-[100] flex flex-col items-center bg-black/85 px-4 py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <div
              className="flex w-full max-w-3xl items-center justify-between gap-3 pb-3 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-display text-xl">{title}</p>
              <div className="flex items-center gap-2">
                <a
                  href={file}
                  download
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm hover:bg-white/20"
                >
                  <Download size={15} aria-hidden="true" /> Download
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div
              className="min-h-0 w-full max-w-3xl flex-1 overflow-auto rounded-2xl bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={file} alt={title} className="mx-auto block h-auto w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
