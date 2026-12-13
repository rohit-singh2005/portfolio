"use client";
import { motion } from "framer-motion";
import { lab } from "@/lib/site";
import Section from "./Section";

export default function Playground() {
  return (
    <Section id="play" eyebrow="THE LAB" title={<>More <span className="font-serif italic">experiments</span></>}>
      <p className="-mt-8 mb-8 text-sm opacity-60">Drag them around, or click to open the repo.</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {lab.map((p, i) => (
          <motion.a key={p.title} href={p.href} target="_blank" rel="noreferrer" data-cursor="REPO"
            drag dragSnapToOrigin dragElastic={0.3} whileDrag={{ scale: 1.06, zIndex: 10 }}
            whileHover={{ rotate: i % 2 ? 1.5 : -1.5 }}
            className="flex aspect-[4/3] flex-col justify-end rounded-2xl p-5"
            style={{ background: `hsl(${p.hue} 85% 62% / .9)`, color: "#111" }}>
            <p className="text-lg font-semibold">{p.title}</p>
            <p className="text-xs opacity-70">{p.hint}</p>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
