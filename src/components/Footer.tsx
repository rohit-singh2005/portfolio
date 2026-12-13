"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import { Magnetic, VelocityMarquee } from "./fx";

const nav = [
  ["About", "/#about"],
  ["Work", "/#work"],
  ["Timeline", "/#timeline"],
  ["The Lab", "/#play"],
  ["All projects", "/projects"],
  ["Contact", "/#contact"],
];

function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const tick = () => setT(new Date().toLocaleTimeString("en-US", { timeZone: site.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);
  return <span suppressHydrationWarning>{t || "--:--:--"} IST</span>;
}

export default function Footer() {
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);
  // The home page already ends with the contact section, so skip the big CTA there.
  const showCta = pathname !== "/";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer className="relative mt-12 border-t border-ink/15">
      {showCta && (
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="noise relative overflow-hidden rounded-[2rem] bg-accent p-8 text-white sm:p-12 md:p-16">
            <div className="grid-bg absolute inset-0 opacity-60" />
            <Reveal className="relative">
              <p className="font-display text-[10px] tracking-[0.25em] opacity-80">WHAT&apos;S NEXT?</p>
              <h2 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
                Let&apos;s build<br />something <span className="font-serif font-normal italic">secure.</span>
              </h2>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.25}>
                  <Link href="/#contact" data-cursor="GO" className="inline-block rounded-full bg-black px-7 py-4 text-sm font-medium text-white">Start a conversation ↗</Link>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <button onClick={copy} className="rounded-full border border-white/60 px-6 py-4 text-sm transition hover:bg-white hover:text-black">
                    {copied ? "Copied ✓" : `${site.email} ⧉`}
                  </button>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <div className="border-y border-ink/15 py-5">
        <VelocityMarquee speed={3} className="font-display text-sm sm:text-lg">
          {["Cyber Security", "SDN", "Machine Learning", "Information Retrieval", "Full-Stack"].map((w) => (
            <span key={w} className="mx-6 flex items-center gap-10 opacity-60">{w}<span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" /></span>
          ))}
        </VelocityMarquee>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <p className="max-w-xs text-3xl font-semibold leading-tight tracking-tight">
          Securing networks and building <span className="font-serif font-normal italic text-accent">smarter</span> search.
        </p>
        <div>
          <h4 className="mb-5 font-display text-[10px] tracking-[0.25em] text-accent">NAVIGATE</h4>
          <ul className="space-y-2.5">
            {nav.map(([l, h]) => (
              <li key={h}><Link href={h} className="font-medium underline-offset-4 hover:underline">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-display text-[10px] tracking-[0.25em] text-accent">ELSEWHERE</h4>
          <ul className="space-y-2.5">
            {site.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="font-medium underline-offset-4 hover:underline">{s.label} ↗</a></li>
            ))}
            <li><a href={`mailto:${site.email}`} className="font-medium underline-offset-4 hover:underline">Email ↗</a></li>
            <li><a href={site.resume} download="rohit-singh-resume.pdf" className="font-medium underline-offset-4 hover:underline">Résumé ↓</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-display text-[10px] tracking-[0.25em] text-accent">BASED IN</h4>
          <p className="font-medium">{site.location}</p>
          <p className="mt-1 font-mono text-sm opacity-60"><LocalTime /></p>
          <p className="mt-5 flex items-center gap-2 text-sm opacity-70">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to opportunities
          </p>
        </div>
      </div>

      <div className="select-none overflow-hidden px-3" aria-hidden>
        <p className="text-outline whitespace-nowrap text-center font-semibold uppercase leading-[0.82] tracking-tighter transition-colors duration-700 hover:text-ink" style={{ fontSize: "24vw" }}>
          {site.first}
        </p>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs opacity-60 sm:flex-row">
        <p>© {new Date().getFullYear()} {site.name}. Designed &amp; built with Next.js &amp; Framer Motion.</p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group inline-flex items-center gap-2 font-medium">
          Back to top
          <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/30 transition group-hover:bg-ink group-hover:text-paper">↑</span>
        </button>
      </div>
    </footer>
  );
}
