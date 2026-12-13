import { toolkit } from "@/lib/site";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Toolkit() {
  return (
    <Section id="toolkit" eyebrow="TOOLKIT" title={<>Tools I <span className="font-serif italic">build</span> with</>}>
      <div className="grid gap-5 sm:grid-cols-2">
        {toolkit.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.06} className="rounded-2xl border border-ink/15 p-6">
            <p className="font-display text-[10px] tracking-widest text-accent">0{i + 1} · {g.group.toUpperCase()}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((it) => <span key={it} className="rounded-full bg-ink/5 px-3 py-1.5 text-sm">{it}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
