"use client";
import { useEffect, useState } from "react";
import { blockGrid, Pixels, type BlockType } from "./pixel";

/** Tiny pixel HUD: counts the blocks you have mined. */
export default function Hud() {
  const [n, setN] = useState(0);
  const [last, setLast] = useState<BlockType | null>(null);

  useEffect(() => {
    const on = (e: Event) => { setN((v) => v + 1); setLast((e as CustomEvent<BlockType>).detail); };
    window.addEventListener("mc-mined", on);
    return () => window.removeEventListener("mc-mined", on);
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[80] flex items-center gap-2 border-2 border-white/40 bg-black/70 px-3 py-2 font-display text-[9px] text-white backdrop-blur">
      {last ? <Pixels grid={blockGrid(last, 1)} className="h-4 w-4" /> : <span aria-hidden>⛏</span>}
      {n === 0 ? "MINE THE BLOCKS" : `MINED ×${n}`}
    </div>
  );
}
