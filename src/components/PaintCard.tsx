"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";

/* ---------- tiny seeded RNG so server and client render the same art ---------- */
function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 400, H = 300;
const f = (n: number) => n.toFixed(1);

/** A lumpy, hand-painted blob. */
function blob(cx: number, cy: number, r: number, rand: () => number) {
  const n = 8;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (0.68 + rand() * 0.6);
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.85] as const;
  });
  const mid = (a: readonly number[], b: readonly number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${f(mid(pts[0], pts[1])[0])} ${f(mid(pts[0], pts[1])[1])}`;
  for (let i = 1; i <= n; i++) {
    const p = pts[i % n], m = mid(p, pts[(i + 1) % n]);
    d += ` Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`;
  }
  return d + "Z";
}

/** A sweeping brush stroke. */
function stroke(rand: () => number) {
  const y = 30 + rand() * (H - 60);
  const p = (x: number, yy: number) => `${f(x)} ${f(yy)}`;
  return `M${p(-20, y)} C${p(80 + rand() * 60, y - 90 + rand() * 60)} ${p(220 + rand() * 60, y + 60 - rand() * 60)} ${p(W + 20, y + (rand() - 0.5) * 120)}`;
}

function palette(hue: number) {
  const c = (h: number, s: number, l: number) => `hsl(${(h + 360) % 360} ${s}% ${l}%)`;
  return [c(hue, 85, 55), c(hue + 40, 90, 62), c(hue + 180, 75, 48), c(hue - 50, 80, 58), c(hue + 15, 30, 96)];
}

type Splat = { id: number; x: number; y: number; d: string; color: string; dots: { x: number; y: number; r: number }[] };

export default function PaintCard({ title, hint, href, hue, index }: { title: string; hint: string; href: string; hue: number; index: number }) {
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [splats, setSplats] = useState<Splat[]>([]);
  const nextId = useRef(0);
  const [armed, setArmed] = useState(false);
  // Dragging (and drag-to-open) is for mouse users on larger screens only: on phones it would fight with scrolling.
  const [canDrag, setCanDrag] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)");
    const upd = () => setCanDrag(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);
  const OPEN_AT = 90; // px dragged before the repo opens on release

  // Deterministic artwork per card
  const rand = rng(title);
  const colors = palette(hue);
  const washes = Array.from({ length: 3 }, (_, i) => ({ d: blob(60 + rand() * 280, 40 + rand() * 220, 90 + rand() * 60, rand), c: colors[i % 4] }));
  const mids = Array.from({ length: 4 }, (_, i) => ({ d: blob(50 + rand() * 300, 40 + rand() * 220, 40 + rand() * 40, rand), c: colors[(i + 1) % 4] }));
  const strokes = Array.from({ length: 4 }, (_, i) => ({ d: stroke(rand), c: colors[(i + 2) % 4], w: 14 + rand() * 20 }));
  const seed = Math.floor(rand() * 100);

  // Pointer-driven parallax + glare
  const px = useMotionValue(0), py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18 });
  const sy = useSpring(py, { stiffness: 120, damping: 18 });
  const gx = useMotionValue(50), gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(240px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.4), transparent 65%)`;

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
    px.set((nx - 0.5) * 2); py.set((ny - 0.5) * 2);
    gx.set(nx * 100); gy.set(ny * 100);
  };
  const onLeave = () => { px.set(0); py.set(0); };

  // Click the canvas to splash paint
  const splash = (pageX: number, pageY: number) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = ((pageX - window.scrollX - r.left) / r.width) * W;
    const y = ((pageY - window.scrollY - r.top) / r.height) * H;
    const sr = rng(`${title}${nextId.current}${x | 0}`);
    const dots = Array.from({ length: 10 }, () => {
      const a = sr() * Math.PI * 2, dist = 70 + sr() * 90;
      return { x: x + Math.cos(a) * dist, y: y + Math.sin(a) * dist, r: 4 + sr() * 10 };
    });
    const s: Splat = { id: nextId.current++, x, y, d: blob(x, y, 60 + sr() * 40, sr), color: colors[Math.floor(sr() * 4)], dots };
    setSplats((p) => [...p.slice(-5), s]);
  };

  const depth = (d: number) => ({ x: useSpring(useMotionValueScale(sx, d * 14), { stiffness: 200, damping: 25 }), y: useSpring(useMotionValueScale(sy, d * 10), { stiffness: 200, damping: 25 }) });
  const d1 = depth(0.5), d2 = depth(1), d3 = depth(1.8), d4 = depth(2.6);

  return (
    <motion.div
      drag={canDrag} dragSnapToOrigin dragElastic={0.25} whileDrag={{ scale: 1.04, zIndex: 20, rotate: index % 2 ? 2 : -2 }}
      onDrag={(_, i) => canDrag && setArmed(Math.hypot(i.offset.x, i.offset.y) > OPEN_AT)}
      onDragEnd={(_, i) => {
        if (canDrag && Math.hypot(i.offset.x, i.offset.y) > OPEN_AT) window.open(href, "_blank", "noopener,noreferrer");
        setArmed(false);
      }}
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      className="group relative overflow-hidden rounded-2xl border border-ink/15 shadow-lg"
    >
      <motion.div
        ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}
        onTap={(_, info) => splash(info.point.x, info.point.y)}
        data-cursor="PAINT"
        className="noise relative aspect-[4/3] cursor-crosshair touch-pan-y select-none"
        style={{ background: colors[4] }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            {/* ragged edges like thick acrylic */}
            <filter id={`${uid}p`} x="-15%" y="-15%" width="130%" height="130%">
              <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed={seed} result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            {/* bristle streaks inside strokes */}
            <filter id={`${uid}b`} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02 0.5" numOctaves="2" seed={seed + 3} result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>

          <motion.g style={d1} filter={`url(#${uid}p)`}>
            {washes.map((b, i) => <path key={i} d={b.d} fill={b.c} opacity={0.38} />)}
          </motion.g>
          <motion.g style={d2} filter={`url(#${uid}p)`}>
            {mids.map((b, i) => (
              <motion.path key={i} d={b.d} fill={b.c} opacity={0.9}
                initial={{ scale: 0.4, opacity: 0 }} whileInView={{ scale: 1, opacity: 0.9 }} viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.1 * i }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }} />
            ))}
          </motion.g>
          <motion.g style={d3} filter={`url(#${uid}b)`}>
            {strokes.map((s, i) => (
              <motion.path key={i} d={s.d} fill="none" stroke={s.c} strokeWidth={s.w} strokeLinecap="round" opacity={0.88}
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                whileHover={{ pathLength: [0.6, 1] }}
                transition={{ duration: 1.1, delay: 0.15 * i, ease: "easeOut" }} />
            ))}
          </motion.g>
          {/* glossy highlight strokes for the wet-paint look */}
          <motion.g style={d4} filter={`url(#${uid}b)`}>
            {strokes.slice(0, 2).map((s, i) => (
              <path key={i} d={s.d} fill="none" stroke="white" strokeWidth={3} strokeLinecap="round" opacity={0.35} transform="translate(0,-6)" />
            ))}
          </motion.g>

          {/* paint you splash */}
          <g filter={`url(#${uid}p)`}>
            <AnimatePresence>
              {splats.map((s) => (
                <motion.g key={s.id} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 12 }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                  <path d={s.d} fill={s.color} />
                  {s.dots.map((dd, i) => <circle key={i} cx={dd.x} cy={dd.y} r={dd.r} fill={s.color} />)}
                </motion.g>
              ))}
            </AnimatePresence>
          </g>
        </svg>

        <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100" />
        <span className="pointer-events-none absolute right-3 top-3 hidden rounded-full bg-black/35 px-2.5 py-1 text-xs text-white opacity-0 backdrop-blur transition group-hover:opacity-100 md:block">tap to splash · drag to open</span>
        <AnimatePresence>
          {armed && (
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-max rounded-full bg-black px-4 py-2 text-xs font-medium text-white">
              Release to open repo ↗
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* label plate */}
      <div className="flex items-center justify-between gap-3 bg-paper px-4 py-3">
        <div className="min-w-0">
          <p className="truncate font-semibold">{title}</p>
          <p className="truncate text-xs opacity-60">{hint}</p>
        </div>
        <a href={href} target="_blank" rel="noreferrer" data-cursor="REPO"
          className="shrink-0 rounded-full border border-ink/25 px-3 py-1.5 text-xs transition hover:bg-ink hover:text-paper">Repo ↗</a>
      </div>
    </motion.div>
  );
}

/* scale a motion value without re-creating it each render */
function useMotionValueScale(mv: MotionValue<number>, k: number) {
  return useTransform(mv, (v) => v * k);
}
