"use client";
import { lab } from "@/lib/site";
import Section from "./Section";
import PaintCard from "./PaintCard";

export default function Playground() {
  return (
    <Section id="play" eyebrow="THE LAB" title={<>More <span className="font-serif italic">experiments</span></>}>
      <p className="-mt-8 mb-8 text-sm opacity-60">
        <span className="md:hidden">Tap a canvas to splash paint, or open the repo.</span>
        <span className="hidden md:inline">Move your cursor over a canvas, tap it to splash paint, or drag a card out to open its repo.</span>
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {lab.map((p, i) => <PaintCard key={p.title} index={i} {...p} />)}
      </div>
    </Section>
  );
}
