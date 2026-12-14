"use client";
import { useEffect, useMemo, useState } from "react";
import { motion, useAnimationControls, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Steve from "./Steve";
import { blockGrid, Pixels, type BlockType } from "./pixel";

const LEVELS: BlockType[] = ["stone", "planks", "gold", "diamond"];
const bevel = "inset -3px -3px 0 rgba(0,0,0,.28), inset 3px 3px 0 rgba(255,255,255,.2)";

/** Steve walks along a strip of grass and places a little structure block by block. */
export default function BlockBuilder({ plan, caption = "STEVE IS BUILDING…" }: { plan: number[]; caption?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const arm = useAnimationControls();
  const [col, setCol] = useState(0);
  const [walking, setWalking] = useState(false);
  const [placed, setPlaced] = useState<[number, number][]>(reduce ? plan.flatMap((h, i) => Array.from({ length: h }, (_, l) => [i, l] as [number, number])) : []);
  const [done, setDone] = useState(!!reduce);

  const ground = useMemo(() => Array.from({ length: plan.length + 4 }, (_, i) => blockGrid(i % 7 === 3 ? "dirt" : "grass", i + 1)), [plan.length]);

  useEffect(() => {
    if (!inView || reduce) return;
    let dead = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      setPlaced([]);
      setDone(false);
      for (let i = 0; i < plan.length; i++) {
        if (dead) return;
        setCol(i);
        setWalking(true);
        await wait(420);
        setWalking(false);
        for (let l = 0; l < plan[i]; l++) {
          if (dead) return;
          arm.start({ rotate: [0, -95, 15, 0], transition: { duration: 0.34 } });
          await wait(170);
          setPlaced((p) => [...p, [i, l]]);
          await wait(260);
        }
      }
      if (!dead) { setCol(plan.length + 1); setWalking(true); await wait(500); setWalking(false); setDone(true); }
    })();
    return () => { dead = true; };
  }, [inView, reduce, plan, arm]);

  const cells = plan.length + 4;
  return (
    <div ref={ref} className="mx-auto max-w-6xl px-6 py-10" aria-hidden>
      <p className="mb-3 font-display text-[9px] tracking-widest opacity-60">{done ? "BUILD COMPLETE ✓" : caption}</p>
      <div className="relative mx-auto overflow-hidden" style={{ ["--c" as string]: "clamp(24px, 4.6vw, 44px)", ["--u" as string]: "calc(var(--c) * 0.05625)", width: `calc(${cells} * var(--c))`, maxWidth: "100%", height: "calc(var(--c) * 6)" }}>
        {/* ground */}
        <div className="absolute bottom-0 left-0 flex" style={{ height: "var(--c)" }}>
          {ground.map((g, i) => (
            <div key={i} style={{ width: "var(--c)", height: "var(--c)", boxShadow: bevel }}><Pixels grid={g} className="h-full w-full" /></div>
          ))}
        </div>
        {/* placed blocks */}
        {placed.map(([i, l]) => (
          <motion.div key={`${i}-${l}`} className="absolute" initial={{ y: "-60%", scale: 0.4, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 15 }}
            style={{ left: `calc(${i + 2} * var(--c))`, bottom: `calc(${l + 1} * var(--c))`, width: "var(--c)", height: "var(--c)", boxShadow: bevel }}>
            <Pixels grid={blockGrid(LEVELS[l % LEVELS.length], i * 5 + l + 1)} className="h-full w-full" />
          </motion.div>
        ))}
        {/* Steve */}
        <div className="absolute" style={{ left: `calc(${col + 1} * var(--c) + var(--c) * 0.05)`, bottom: "var(--c)", transition: `left ${walking ? 0.42 : 0.3}s linear` }}>
          <Steve walking={walking} arm={arm} />
        </div>
      </div>
    </div>
  );
}
