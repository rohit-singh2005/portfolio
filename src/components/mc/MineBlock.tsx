"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { blockGrid, make, Pixels, swatches, type BlockType } from "./pixel";

const CRACKS = [
  [[3, 0], [3, 1], [4, 2]],
  [[4, 3], [5, 4], [3, 3], [2, 4]],
  [[5, 5], [6, 6], [2, 5], [1, 6], [4, 6]],
];
const crackGrid = (stage: number) => {
  const on = new Set(CRACKS.slice(0, stage).flat().map(([x, y]) => `${x},${y}`));
  return make(8, 8, (x, y) => (on.has(`${x},${y}`) ? "rgba(0,0,0,.6)" : ""));
};

type Bit = { id: number; x: number; y: number; r: number; c: string; s: number };

/** A floating block you can mine: 3 clicks to break it, it respawns a few seconds later. */
export default function MineBlock({
  type, size = 56, seed = 1, delay = 0, className, style,
}: { type: BlockType; size?: number; seed?: number; delay?: number; className?: string; style?: React.CSSProperties }) {
  const reduce = useReducedMotion();
  const grid = useMemo(() => blockGrid(type, seed), [type, seed]);
  const [hits, setHits] = useState(0);
  const [broken, setBroken] = useState(false);
  const [bits, setBits] = useState<Bit[]>([]);
  const wobble = useAnimationControls();

  const hit = () => {
    if (broken) return;
    if (hits + 1 >= 3) {
      const cols = swatches(grid);
      setBits(Array.from({ length: 10 }, (_, i) => ({
        id: i, x: (Math.random() - 0.5) * size * 2.4, y: size * (0.6 + Math.random() * 1.4), r: (Math.random() - 0.5) * 540,
        c: cols[i % cols.length], s: size / 6 + Math.random() * (size / 8),
      })));
      setBroken(true);
      setHits(0);
      window.dispatchEvent(new CustomEvent("mc-mined", { detail: type }));
      setTimeout(() => { setBroken(false); setBits([]); }, 3200);
    } else {
      setHits(hits + 1);
      wobble.start({ x: [0, -4, 4, -2, 0], transition: { duration: 0.25 } });
    }
  };

  return (
    <motion.div
      className={className}
      style={{ width: size, height: size, ...style }}
      animate={reduce ? undefined : { y: [0, -9, 0], rotate: [-3, 3, -3] }}
      transition={{ duration: 4.5 + (seed % 5) * 0.4, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <AnimatePresence>
        {!broken && (
          <motion.button
            type="button" onClick={hit} animate={wobble} data-cursor="MINE" aria-label={`Mine ${type} block`}
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
            exit={{ scale: 0, transition: { duration: 0.05 } }}
            transition={{ type: "spring", stiffness: 380, damping: 14 }}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.92 }}
            className="relative block h-full w-full select-none"
            style={{ boxShadow: "inset -4px -4px 0 rgba(0,0,0,.28), inset 4px 4px 0 rgba(255,255,255,.22), 0 6px 0 rgba(0,0,0,.18)" }}
          >
            <Pixels grid={grid} className="absolute inset-0 h-full w-full" />
            {hits > 0 && <Pixels grid={crackGrid(hits)} className="absolute inset-0 h-full w-full" />}
          </motion.button>
        )}
      </AnimatePresence>
      {bits.map((b) => (
        <motion.span
          key={b.id} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2"
          style={{ width: b.s, height: b.s, background: b.c }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: b.x, y: [0, -size * 0.8, b.y], opacity: [1, 1, 0], rotate: b.r }}
          transition={{ duration: 0.95, ease: "easeOut" }}
        />
      ))}
    </motion.div>
  );
}
