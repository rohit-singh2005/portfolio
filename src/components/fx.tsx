"use client";
// Reusable animation helpers (written for this project).
import {
  motion, useAnimationFrame, useMotionTemplate, useMotionValue, useReducedMotion,
  useScroll, useSpring, useTransform, useVelocity, type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Pixels, pickaxeGrid } from "./mc/pixel";

/* Top scroll progress bar */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[90] h-1 origin-left bg-accent" />;
}

/* Dot + trailing ring cursor; elements with data-cursor="Label" show a bubble */
export function Cursor() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const [big, setBig] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 180, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (reduce || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setOn(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t?.closest) return;
      setLabel(t.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? null);
      setBig(!!t.closest("a, button, input, textarea"));
    };
    const dn = () => setDown(true), up = () => setDown(false);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerover", over, { passive: true });
    addEventListener("pointerdown", dn);
    addEventListener("pointerup", up);
    return () => {
      removeEventListener("pointerdown", dn);
      removeEventListener("pointerup", up);
      document.documentElement.classList.remove("has-cursor");
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
    };
  }, [reduce, x, y]);

  if (!on) return null;
  const mine = label === "MINE";
  const size = label ? 88 : big ? 54 : 16;
  return (
    <>
      {/* pixel pickaxe while hovering a block; it swings on click */}
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[9999]" style={{ x, y, opacity: mine ? 1 : 0 }}>
        <motion.div
          style={{ width: 52, height: 61, marginLeft: -26 - 21, marginTop: 21 - 61, transformOrigin: "50% 100%" }}
          animate={{ rotate: mine && down ? 100 : 40, scale: mine ? 1 : 0.5 }}
          transition={{ type: "spring", stiffness: 700, damping: 18 }}
        >
          <Pixels grid={pickaxeGrid} className="h-full w-full drop-shadow-[2px_2px_0_rgba(0,0,0,.45)]" />
        </motion.div>
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[120]" style={{ x: rx, y: ry, opacity: mine ? 0 : 1 }}>
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ width: size, height: size, backgroundColor: label ? "rgb(232 66 54)" : big ? "rgb(255 255 255)" : "rgb(255 255 255 / 0)" }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="grid place-items-center rounded-full border border-white"
            style={{ mixBlendMode: label ? "normal" : "difference" }}
          >
            <span className={`font-display text-[8px] text-white transition-opacity ${label ? "opacity-100" : "opacity-0"}`}>{label}</span>
          </motion.div>
        </div>
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[121] mix-blend-difference" style={{ x, y, opacity: label ? 0 : 1 }}>
        <div className="-translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-white" />
      </motion.div>
    </>
  );
}

/* Drifts toward the pointer */
export function Magnetic({ children, strength = 0.35, className }: { children: React.ReactNode; strength?: number; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 });
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref} style={{ x: sx, y: sy }} className={className}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/* 3D tilt with a moving glare */
export function Tilt({ children, max = 8, className }: { children: React.ReactNode; max?: number; className?: string }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const gx = useMotionValue(50), gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.25), transparent 60%)`;
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        className="group relative h-full w-full"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          ry.set((px - 0.5) * 2 * max); rx.set(-(py - 0.5) * 2 * max);
          gx.set(px * 100); gy.set(py * 100);
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}
      >
        {children}
        {!reduce && <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity group-hover:opacity-100" />}
      </motion.div>
    </div>
  );
}

/* Marquee that surges with scroll speed and flips direction on scroll up */
const wrap = (min: number, max: number, v: number) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };
export function VelocityMarquee({ children, speed = 4, className }: { children: React.ReactNode; speed?: number; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [-1500, 0, 1500], [-5, 0, 5], { clamp: false });
  const xPct = useTransform(x, (v) => `${v}%`);
  useAnimationFrame((_, d) => {
    if (reduce) return;
    const b = boost.get();
    const dir = -1 * (b < -0.3 ? -1 : 1);
    x.set(wrap(-50, 0, x.get() + dir * speed * (d / 1000) * (1 + Math.abs(b))));
  });
  return (
    <div className={`flex w-full overflow-hidden whitespace-nowrap ${className ?? ""}`}>
      <motion.div style={{ x: xPct }} className="flex w-max shrink-0">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
      </motion.div>
    </div>
  );
}

/* Paragraph whose words light up as you scroll */
function Word({ word, range, progress, em }: { word: string; range: [number, number]; progress: MotionValue<number>; em: boolean }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <span className="mr-[0.28em] inline-block">
      <motion.span style={{ opacity }} className={em ? "font-serif italic text-accent" : ""}>{word}</motion.span>
    </span>
  );
}
export function ScrollText({ text, highlight = [], className }: { text: string; highlight?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  const set = new Set(highlight.map((h) => h.toLowerCase()));
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const s = i / words.length;
        return <Word key={i} word={w} range={[s, Math.min(1, s + 1.6 / words.length)]} progress={scrollYProgress} em={set.has(w.toLowerCase().replace(/[^a-z0-9-]/g, ""))} />;
      })}
    </p>
  );
}

/* Counts up when scrolled into view */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState(value);
  useEffect(() => {
    const m = value.match(/^([\d,.]+)(.*)$/);
    if (!m || !ref.current) return;
    const target = parseFloat(m[1].replace(/,/g, ""));
    const dec = m[1].includes(".") ? m[1].split(".")[1].length : 0;
    const fmt = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    setOut(fmt(0) + m[2]);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        setOut(fmt(target * (1 - Math.pow(1 - p, 3))) + m[2]);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref} className={className}>{out}</span>;
}
