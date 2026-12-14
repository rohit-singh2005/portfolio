"use client";
import { hash, type BlockType } from "./pixel";
import MineBlock from "./MineBlock";

const TYPES: BlockType[] = ["grass", "dirt", "stone", "planks", "diamond", "gold"];

// [size, right, top] in px: a loose row across the empty top padding of each section,
// so the blocks never sit on top of the heading.
const SLOTS: [number, number, number][] = [
  [48, 24, 8], [32, 96, 44], [40, 150, 6], [28, 214, 46], [36, 262, 10], [24, 330, 40],
];

/** Minable blocks floating in the empty space above a section's heading (md+ only). */
export default function Decor({ id }: { id: string }) {
  const n = [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
  const t = (k: number) => TYPES[Math.floor(hash(n * 3 + k) * TYPES.length)];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-24 md:block">
      <div className="pointer-events-auto relative mx-auto h-full max-w-6xl px-6">
        {SLOTS.map(([size, right, top], i) => (
          <MineBlock key={i} type={t(i + 1)} size={size} seed={(n + i * 3) % 9 + 1} delay={i * 0.35} className="absolute" style={{ right, top }} />
        ))}
      </div>
    </div>
  );
}
