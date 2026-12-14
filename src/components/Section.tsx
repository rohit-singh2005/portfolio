import Reveal from "./Reveal";
import Decor from "./mc/Decor";

export default function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-6 py-28">
      <Decor id={id} />
      <Reveal>
        <p className="font-display text-[10px] tracking-[0.25em] text-accent">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h2>
      </Reveal>
      <div className="mt-14">{children}</div>
    </section>
  );
}
