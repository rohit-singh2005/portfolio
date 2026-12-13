import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Magnetic } from "@/components/fx";
import { getProject, projects } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.title} — Rohit Singh`, description: p.blurb } : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];

  return (
    <>
      <Navbar />
      <main>
        <section className="noise relative overflow-hidden px-6 pb-20 pt-36 text-white" style={{ background: p.color }}>
          <div className="grid-bg absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-6xl">
            <Link href="/projects" className="text-sm opacity-80 hover:opacity-100">← All projects</Link>
            <p className="mt-8 font-display text-[10px] tracking-[0.25em] opacity-90">{p.kind.toUpperCase()} · {p.period.toUpperCase()}</p>
            <h1 className="mt-4 text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">{p.title}</h1>
            <p className="mt-6 max-w-2xl text-xl opacity-90">{p.blurb}</p>
            <Magnetic className="mt-8 inline-block">
              <a href={p.href} target="_blank" rel="noreferrer" data-cursor="REPO" className="inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-black">View on GitHub ↗</a>
            </Magnetic>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-14 md:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <h2 className="font-display text-[10px] tracking-[0.25em] text-accent">HIGHLIGHTS</h2>
              <ul className="mt-6 space-y-5 text-xl leading-relaxed">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-4"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />{pt}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-[10px] tracking-[0.25em] text-accent">BUILT WITH</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => <span key={t} className="rounded-full border border-ink/20 px-4 py-1.5 text-sm">{t}</span>)}
              </div>
            </Reveal>
          </div>

          {p.images.length > 0 && (
            <div className="mt-20">
              <Reveal><h2 className="font-display text-[10px] tracking-[0.25em] text-accent">SCREENSHOTS</h2></Reveal>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {p.images.map((src, k) => (
                  <Reveal key={src} delay={(k % 2) * 0.08}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`${p.title} screenshot ${k + 1}`} loading="lazy" className="w-full rounded-2xl border border-ink/15 bg-black/5" />
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <nav className="mt-24 grid gap-4 border-t border-ink/15 pt-10 sm:grid-cols-2" aria-label="More projects">
            <Link href={`/projects/${prev.slug}`} data-cursor="PREV" className="rounded-2xl border border-ink/15 p-6 transition hover:border-accent">
              <span className="text-xs opacity-60">← Previous</span>
              <span className="mt-1 block text-xl font-semibold">{prev.title}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} data-cursor="NEXT" className="rounded-2xl border border-ink/15 p-6 text-right transition hover:border-accent">
              <span className="text-xs opacity-60">Next →</span>
              <span className="mt-1 block text-xl font-semibold">{next.title}</span>
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
