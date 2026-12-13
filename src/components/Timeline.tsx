import { timeline } from "@/lib/site";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Timeline() {
  return (
    <Section id="timeline" eyebrow="TRACK RECORD" title={<>Where I&apos;ve <span className="font-serif italic">been</span></>}>
      <ol className="relative border-l border-ink/20 pl-8">
        {timeline.map((t) => (
          <Reveal key={t.title + t.when} className="relative pb-12 last:pb-0">
            <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-paper bg-accent" />
            <p className="font-display text-[10px] tracking-widest opacity-60">{t.when} · {t.tag.toUpperCase()}</p>
            <h3 className="mt-2 text-2xl font-semibold">{t.title}</h3>
            <p className="mt-1 max-w-xl opacity-70">{t.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
