import type { Accent } from "@/data/content";

/** solid = strong color, tint = soft card fill, deep = readable text on tint */
export const accents: Record<Accent, { solid: string; tint: string; deep: string }> = {
  sage: { solid: "#6f8f6a", tint: "#d9e7d1", deep: "#34502f" },
  clay: { solid: "#c4793a", tint: "#f5d9be", deep: "#6d3d12" },
  blue: { solid: "#5c7c96", tint: "#d4e3ef", deep: "#27425a" },
  mustard: { solid: "#c9a63a", tint: "#f5e8b4", deep: "#5e4a08" },
  plum: { solid: "#8a6a8f", tint: "#e8d8ec", deep: "#4a2f4f" },
  pink: { solid: "#d9648f", tint: "#f7c5d8", deep: "#7a1f48" },
};

import type { CSSProperties } from "react";

export const toneStyle = (a: Accent): CSSProperties =>
  ({
    "--tint": accents[a].tint,
    "--solid": accents[a].solid,
    "--deep": accents[a].deep,
  }) as CSSProperties;
