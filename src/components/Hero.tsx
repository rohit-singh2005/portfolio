"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/lib/site";
import { Magnetic } from "./fx";

const shapes = [
  { c: "left-[8%] top-[22%] h-16 w-16 rounded-full bg-white/20", d: "0s" },
  { c: "right-[10%] top-[30%] h-20 w-20 rotate-12 rounded-2xl border-4 border-white/30", d: "1.2s" },
  { c: "left-[16%] bottom-[18%] h-12 w-12 rotate-45 bg-white/25", d: "2.4s" },
  { c: "right-[18%] bottom-[22%] h-24 w-24 rounded-full border-4 border-dashed border-white/30", d: "0.6s" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const sky = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="noise relative flex min-h-screen items-center justify-center overflow-hidden text-white">
      <motion.div style={{ scale: sky }} className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_100%,#ffb48a_0%,#e84236_45%,#7a1d3d_100%)]" />
      <div className="grid-bg absolute inset-0" />
      {shapes.map((s, i) => (
        <span key={i} className={`float absolute ${s.c}`} style={{ animationDelay: s.d }} aria-hidden />
      ))}
      <motion.div style={{ y, opacity: fade }} className="relative z-10 px-6 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="font-display text-[10px] tracking-[0.3em] sm:text-xs">
          {site.role.toUpperCase()}
        </motion.p>
        <h1 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
          <Line delay={1.7}>Hi, I&apos;m</Line>{" "}
          <Line delay={1.85}><span className="font-serif font-normal italic">{site.first}</span>.</Line>
          <br />
          <Line delay={2.0}>{site.tagline}</Line>
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="mt-10">
          <Magnetic className="inline-block">
            <a href="#work" data-cursor="VIEW" className="inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-black">See my work ↓</a>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Each character drops in on its own.
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span className="inline-block" initial={{ y: "110%", rotate: 4 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.span>
    </span>
  );
}
