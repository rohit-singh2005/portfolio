"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import Section from "./Section";
import ContactForm from "./ContactForm";

export default function Contact() {
  const [time, setTime] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { timeZone: site.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };

  return (
    <Section id="contact" eyebrow="CONTACT" title={<>Let&apos;s build something <span className="font-serif italic">secure.</span></>}>
      <p className="font-display text-[10px] tracking-widest opacity-60">{time} · {site.location.toUpperCase()}</p>
      <button onClick={copy} className="mt-6 block text-left text-3xl font-semibold underline decoration-accent decoration-4 underline-offset-8 sm:text-5xl">
        {site.email}
      </button>
      <p className="mt-3 text-sm opacity-60">{copied ? "Copied!" : "Click to copy"} · <a className="underline" href={`mailto:${site.email}`}>open mail app</a></p>
      <div className="mt-12"><ContactForm /></div>
      <div className="mt-10 flex flex-wrap gap-3">
        {site.socials.map((s) => (
          <a key={s.label} data-cursor="GO" href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-ink/25 px-5 py-2 text-sm transition hover:bg-ink hover:text-paper">{s.label} ↗</a>
        ))}
      </div>
    </Section>
  );
}
