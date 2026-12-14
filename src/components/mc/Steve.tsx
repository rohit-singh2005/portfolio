"use client";
import { useMemo } from "react";
import { motion, type useAnimationControls } from "framer-motion";
import { hash, make, Pixels } from "./pixel";

const SKIN = "#c58c6a", HAT = "#f2c230", HAT_D = "#d9a516", SHIRT = ["#00a8a8", "#009c9c", "#00b4b4"], PANTS = ["#3c3fa0", "#34378f", "#4447ad"];
const pick = (a: string[], r: number) => a[Math.min(a.length - 1, Math.floor(r * a.length))];

/**
 * A blocky builder in a yellow hard hat, drawn from small pixel grids.
 * Sizes are in "texels"; set --u (px per texel) on a parent.
 */
export default function Steve({ walking, arm }: { walking: boolean; arm: ReturnType<typeof useAnimationControls> }) {
  const g = useMemo(() => ({
    head: make(8, 8, (x, y) => {
      if (y === 0) return x === 0 || x === 7 ? "" : HAT;
      if (y === 1) return HAT;
      if (y === 2) return HAT_D; // brim
      if (y === 4) return x === 1 || x === 6 ? "#ffffff" : x === 2 || x === 5 ? "#4b3a9c" : SKIN;
      if (y === 5) return x === 3 || x === 4 ? "#a8704f" : SKIN;
      if (y === 6) return x >= 2 && x <= 5 ? "#7a4a30" : SKIN;
      return SKIN;
    }),
    torso: make(8, 12, (x, y) => pick(SHIRT, hash(x * 7 + y * 13))),
    arm: make(4, 12, (x, y) => (y < 4 ? pick(SHIRT, hash(x * 5 + y * 11)) : SKIN)),
    leg: make(4, 12, (x, y) => (y > 9 ? "#6b6b6b" : pick(PANTS, hash(x * 3 + y * 17)))),
  }), []);

  const u = (n: number) => `calc(${n} * var(--u))`;
  const box = (l: number, t: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: u(l), top: u(t), width: u(w), height: u(h) });
  const swing = walking ? { rotate: [28, -28] } : { rotate: 0 };
  const swingT = walking ? { duration: 0.2, repeat: Infinity, repeatType: "reverse" as const } : { duration: 0.15 };

  return (
    <div style={{ position: "relative", width: u(16), height: u(32) }} aria-hidden>
      <motion.div style={{ ...box(0, 8, 4, 12), transformOrigin: "50% 8%" }} animate={walking ? { rotate: [-28, 28] } : { rotate: 0 }} transition={swingT}>
        <Pixels grid={g.arm} className="h-full w-full" />
      </motion.div>
      <motion.div style={{ ...box(12, 8, 4, 12), transformOrigin: "50% 8%" }} animate={arm}>
        <Pixels grid={g.arm} className="h-full w-full" />
      </motion.div>
      <Pixels grid={g.torso} style={box(4, 8, 8, 12)} />
      <motion.div style={{ ...box(4, 20, 4, 12), transformOrigin: "50% 0%" }} animate={swing} transition={swingT}>
        <Pixels grid={g.leg} className="h-full w-full" />
      </motion.div>
      <motion.div style={{ ...box(8, 20, 4, 12), transformOrigin: "50% 0%" }} animate={walking ? { rotate: [-28, 28] } : { rotate: 0 }} transition={swingT}>
        <Pixels grid={g.leg} className="h-full w-full" />
      </motion.div>
      <Pixels grid={g.head} style={box(4, 0, 8, 8)} />
    </div>
  );
}
