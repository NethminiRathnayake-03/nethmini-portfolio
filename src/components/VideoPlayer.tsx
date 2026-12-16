"use client";

import { useState } from "react";
import type { ProjectVideo } from "@/data/content";

export default function VideoPlayer({ videos }: { videos: ProjectVideo[] }) {
  const [i, setI] = useState(0);
  const v = videos[i];

  return (
    <div className="soft soft-white p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl">See it running</h2>
        {videos.length > 1 && (
          <div
            role="tablist"
            aria-label="Video"
            className="flex gap-1 rounded-full bg-black/5 p-1"
          >
            {videos.map((x, idx) => (
              <button
                key={x.src}
                type="button"
                role="tab"
                aria-selected={idx === i}
                onClick={() => setI(idx)}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                  idx === i ? "bg-ink text-bg" : "text-muted hover:text-ink"
                }`}
              >
                {x.label} video
              </button>
            ))}
          </div>
        )}
      </div>

      <video
        key={v.src}
        className="mt-4 w-full rounded-2xl bg-black"
        style={{ aspectRatio: v.ratio ?? "16 / 9" }}
        controls
        playsInline
        preload="metadata"
        poster={v.poster}
        aria-label={`${v.label} video`}
      >
        <source src={v.src} type="video/mp4" />
        Your browser can&apos;t play this video.
      </video>
      <p className="mt-3 text-sm text-muted">{v.caption}</p>
    </div>
  );
}
