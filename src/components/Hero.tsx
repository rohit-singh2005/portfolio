"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/lib/site";
import { Magnetic } from "./fx";
import MineBlock from "./mc/MineBlock";
import PixelSky from "./mc/PixelSky";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const sky = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);


  return (
    <section id="top" ref={ref} className="relative flex min-h-screen items-center justify-center overflow-hidden text-[#1b1410] dark:text-white">
      <motion.div style={{ scale: sky }} className="absolute inset-0 bg-[#d63a3a]"><PixelSky /></motion.div>
      <MineBlock type="grass" size={64} seed={1} delay={0} className="absolute z-[5] left-[6%] top-[24%] hidden sm:block" />
      <MineBlock type="diamond" size={48} seed={2} delay={0.8} className="absolute z-[5] right-[10%] top-[20%]" />
      <MineBlock type="planks" size={44} seed={3} delay={1.6} className="absolute z-[5] bottom-[16%] left-[14%]" />
      <MineBlock type="gold" size={52} seed={4} delay={0.4} className="absolute z-[5] bottom-[26%] left-[34%] hidden sm:block" />
      <MineBlock type="stone" size={36} seed={5} delay={1.1} className="absolute z-[5] left-[3%] top-[52%]" />
      <MineBlock type="dirt" size={40} seed={6} delay={0.2} className="absolute z-[5] right-[4%] top-[46%] hidden sm:block" />
      <MineBlock type="diamond" size={30} seed={7} delay={1.9} className="absolute z-[5] left-[22%] top-[13%]" />
      <MineBlock type="grass" size={34} seed={8} delay={0.6} className="absolute z-[5] right-[22%] top-[11%]" />
      <MineBlock type="stone" size={56} seed={9} delay={1.3} className="absolute z-[5] right-[8%] bottom-[14%]" />
      <MineBlock type="gold" size={32} seed={10} delay={2.1} className="absolute z-[5] right-[30%] bottom-[11%] hidden sm:block" />
      <MineBlock type="planks" size={28} seed={11} delay={0.9} className="absolute z-[5] left-[48%] bottom-[7%] hidden sm:block" />
      <MineBlock type="dirt" size={36} seed={12} delay={1.7} className="absolute z-[5] left-[8%] bottom-[8%]" />
      <MineBlock type="stone" size={26} seed={13} delay={0.3} className="absolute z-[5] right-[17%] top-[34%] hidden sm:block" />
      <MineBlock type="diamond" size={38} seed={14} delay={1.0} className="absolute z-[5] left-[12%] top-[38%] hidden sm:block" />
      <motion.div style={{ y, opacity: fade }} className="pointer-events-none relative z-10 px-6 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="hero-text font-body text-xs font-bold uppercase tracking-[0.3em] sm:text-sm">
          {site.role.toUpperCase()}
        </motion.p>
        <h1 className="hero-text mt-6 font-body text-5xl font-extrabold leading-[1] sm:text-7xl md:text-8xl">
          <Line delay={1.7}>Hi, I&apos;m</Line>{" "}
          <Line delay={1.85}><span className="font-body font-extrabold italic">{site.first}</span>.</Line>
          <br />
          <Line delay={2.0}>{site.tagline}</Line>
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="pointer-events-auto mt-10">
          <Magnetic className="inline-block">
            <a href="#work" data-cursor="VIEW" className="inline-block rounded-full bg-ink px-6 py-3 font-body text-sm font-bold text-paper">See my work ↓</a>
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
