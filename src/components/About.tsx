import { site } from "@/lib/site";
import Section from "./Section";
import Reveal from "./Reveal";
import { Counter, Magnetic, ScrollText, VelocityMarquee } from "./fx";

export default function About() {
  return (
    <>
      <div className="border-y border-ink/15 py-5">
        <VelocityMarquee className="font-display text-xl sm:text-3xl">
          {site.marquee.map((m) => (
            <span key={m} className="mx-6 flex items-center gap-6">{m}<span className="text-accent">✦</span></span>
          ))}
        </VelocityMarquee>
      </div>
      <Section id="about" eyebrow="ABOUT" title={<>Secure by design, <span className="font-serif italic">curious</span> by nature.</>}>
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          <div>
            <ScrollText text={site.intro} highlight={["secure", "search", "attacks", "hybrid"]} className="text-2xl leading-relaxed sm:text-3xl" />
            <Reveal>
              <Magnetic className="mt-8 inline-block">
                <a href={site.resume} className="inline-block rounded-full border border-ink/30 px-5 py-2 text-sm transition hover:bg-ink hover:text-paper">Résumé (PDF) ↗</a>
              </Magnetic>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-1">
            {site.stats.map(([n, l]) => (
              <div key={l} className="rounded-2xl border border-ink/15 p-5">
                <Counter value={n} className="text-4xl font-semibold" />
                <p className="mt-1 text-sm opacity-60">{l}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>
    </>
  );
}
