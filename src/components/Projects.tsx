"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { projects, type Project } from "@/lib/site";
import Section from "./Section";
import FolderTile, { tileClass } from "./Folder";

const kinds = ["All", "Security", "ML / IR", "Web"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof kinds)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const list = projects.filter((p) => filter === "All" || p.kind === filter);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);

  return (
    <Section id="work" eyebrow="SELECTED WORK" title={<>Things I&apos;ve <span className="font-serif italic">built</span></>}>
      <div className="mb-8 flex flex-wrap gap-2">
        {kinds.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${filter === f ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink/60"}`}>
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {list.map((p, i) => (
            <motion.div layout key={p.title} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.05 }}>
              <button onClick={() => setOpen(p)} data-cursor="OPEN" aria-haspopup="dialog" aria-label={`Open ${p.title}`} className={tileClass}>
                <FolderTile p={p} index={projects.indexOf(p)} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Link href="/projects" data-cursor="ALL" className="mt-10 inline-block rounded-full border border-ink/30 px-5 py-2 text-sm transition hover:bg-ink hover:text-paper">All projects →</Link>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-black/60 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={open.title}
              initial={{ y: 40, scale: 0.92 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40, scale: 0.92 }}
              className="my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-paper text-ink">
              {open.images.length > 0 ? (
                <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto bg-black/80 p-2">
                  {open.images.map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={src} alt={`${open.title} screenshot`} className="h-56 w-auto snap-center rounded-xl object-contain" />
                  ))}
                </div>
              ) : <div className="h-28" style={{ background: open.color }} />}
              <div className="p-6">
                <h3 className="text-2xl font-semibold">{open.title}</h3>
                <p className="mt-1 text-sm opacity-60">{open.kind} · {open.period}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm opacity-85">
                  {open.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {open.tags.map((t) => <span key={t} className="rounded-full border border-ink/20 px-3 py-1 text-xs">{t}</span>)}
                </div>
                <div className="mt-6 flex gap-3">
                  <Link href={`/projects/${open.slug}`} className="rounded-full bg-ink px-5 py-2 text-sm text-paper">Full page →</Link>
                  <a href={open.href} target="_blank" rel="noreferrer" className="rounded-full border border-ink/30 px-5 py-2 text-sm">GitHub ↗</a>
                  <button onClick={() => setOpen(null)} className="rounded-full border border-ink/30 px-5 py-2 text-sm">Close</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
