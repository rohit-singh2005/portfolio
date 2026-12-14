import type { CSSProperties, ReactNode } from "react";

/* ---------- deterministic noise so server and client draw identical pixels ---------- */
export function hash(n: number) {
  let t = (n + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export type Grid = string[][]; // CSS colours; "" = transparent

export function make(w: number, h: number, fn: (x: number, y: number) => string): Grid {
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => fn(x, y)));
}

/** Renders a grid of colours as crisp SVG pixels (runs of the same colour are merged). */
export function Pixels({ grid, className, style }: { grid: Grid; className?: string; style?: CSSProperties }) {
  const h = grid.length, w = grid[0].length;
  const rects: ReactNode[] = [];
  grid.forEach((row, y) => {
    let x = 0;
    while (x < w) {
      const c = row[x];
      if (!c) { x++; continue; }
      let e = x + 1;
      while (e < w && row[e] === c) e++;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={e - x} height={1} fill={c} />);
      x = e;
    }
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      {rects}
    </svg>
  );
}

/* ---------- block textures (8x8) ---------- */
export type BlockType = "grass" | "dirt" | "stone" | "planks" | "diamond" | "gold";

const P = {
  grass: ["#5a9e32", "#4d8a2a", "#66ae3b", "#3f7a24"],
  dirt: ["#866043", "#79553a", "#94694a", "#6b4a31"],
  stone: ["#8a8a8a", "#7d7d7d", "#979797", "#707070"],
  planks: ["#b8945f", "#a98550", "#c4a068", "#9c7a48"],
  diamond: ["#4de1d8", "#2bb3ab", "#a6fff9"],
  gold: ["#f5d33b", "#d9ae1f", "#fff08a"],
};
const pick = (a: string[], r: number) => a[Math.min(a.length - 1, Math.floor(r * a.length))];

export function blockGrid(type: BlockType, seed = 1): Grid {
  const spots = Array.from({ length: 6 }, (_, k) => [Math.floor(hash(seed * 7 + k * 7) * 7), Math.floor(hash(seed * 11 + k * 13 + 3) * 8)]);
  return make(8, 8, (x, y) => {
    const r = hash(seed * 131 + x * 17 + y * 57 + type.length * 5);
    switch (type) {
      case "grass": return y < 2 || (y === 2 && r > 0.5) ? pick(P.grass, r) : pick(P.dirt, r);
      case "dirt": return pick(P.dirt, r);
      case "stone": return pick(P.stone, r);
      case "planks": return y % 4 === 3 ? "#7a5c33" : pick(P.planks, r);
      case "diamond":
      case "gold": {
        const ore = spots.some(([sx, sy]) => (sx === x || sx + 1 === x) && sy === y);
        return ore ? pick(P[type], hash(x * 3 + y * 5 + seed)) : pick(P.stone, r);
      }
    }
  });
}

/** Four sample colours from a block, used for break particles. */
export function swatches(grid: Grid) {
  return [grid[1][1], grid[3][5], grid[5][2], grid[6][6]];
}

/* ---------- pickaxe (12x14, upright; rotate it for the cursor) ---------- */
const PICK = [
  "...dDDDDd...",
  "..dDDDDDDd..",
  ".dDd.Hh.dDd.",
  ".Dd..Hh..dD.",
  "DD...Hh...DD",
  "D....Hh....D",
  ".....Hh.....",
  ".....Hh.....",
  ".....Hh.....",
  ".....Hh.....",
  ".....Hh.....",
  ".....Hh.....",
  ".....Hh.....",
  ".....hh.....",
];
const PICK_COLORS: Record<string, string> = { D: "#4de1d8", d: "#1f8f89", H: "#a0692f", h: "#6b4220" };
export const pickaxeGrid: Grid = PICK.map((r) => [...r].map((c) => PICK_COLORS[c] ?? ""));
