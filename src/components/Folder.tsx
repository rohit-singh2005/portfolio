import type { Project } from "@/lib/site";

/**
 * A desktop-style folder tile. Hover or focus the parent `.group` and the sheets fan out.
 * Colour comes from the project; layers are tinted with overlays so one colour is enough.
 */
export function FolderGraphic({ p }: { p: Project }) {
  const sheet = "absolute inset-x-[9%] bottom-[22%] h-[62%] rounded-lg bg-white shadow-md transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]";
  return (
    <div className="relative aspect-[5/4] w-full">
      {/* back panel + tab */}
      <div className="absolute left-0 top-[4%] h-[18%] w-[42%] rounded-t-xl" style={{ background: p.color }}>
        <div className="absolute inset-0 rounded-t-xl bg-black/25" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[14%] rounded-xl rounded-tl-none" style={{ background: p.color }}>
        <div className="absolute inset-0 rounded-xl rounded-tl-none bg-black/25" />
      </div>

      {/* sheets */}
      <div className={`${sheet} -rotate-2 group-hover:-translate-y-[34%] group-hover:-rotate-[9deg] group-focus-visible:-translate-y-[34%]`} />
      <div className={`${sheet} rotate-1 bg-neutral-100 group-hover:-translate-y-[42%] group-focus-visible:-translate-y-[42%]`} />
      <div className={`${sheet} overflow-hidden rounded-lg bg-neutral-50 group-hover:-translate-y-[30%] group-hover:rotate-[8deg] group-focus-visible:-translate-y-[30%]`}>
        {p.images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.images[0]} alt="" className="h-full w-full object-cover object-top" />
        ) : (
          <div className="space-y-1.5 p-3">
            {[70, 90, 55, 80].map((w, i) => <div key={i} className="h-1.5 rounded bg-black/10" style={{ width: `${w}%` }} />)}
          </div>
        )}
      </div>

      {/* front flap */}
      <div
        className="absolute inset-x-0 bottom-0 h-[64%] origin-bottom rounded-xl shadow-[0_-4px_14px_rgba(0,0,0,.18)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:[transform:perspective(500px)_rotateX(-14deg)] group-focus-visible:[transform:perspective(500px)_rotateX(-14deg)]"
        style={{ background: p.color }}
      >
        <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/30 to-transparent" />
        <span className="absolute bottom-3 left-4 font-display text-[8px] tracking-widest text-white/80">{p.kind.toUpperCase()}</span>
      </div>
    </div>
  );
}

/** The folder card: dotted "desk" area with the folder, then index, title, blurb and tags. */
export default function FolderTile({ p, index }: { p: Project; index: number }) {
  return (
    <>
      <div
        className="grid place-items-center rounded-2xl py-9 sm:py-10"
        style={{ backgroundImage: "radial-gradient(rgb(var(--ink) / 0.16) 1px, transparent 1px)", backgroundSize: "16px 16px" }}
      >
        <div className="w-[62%] max-w-[11rem]"><FolderGraphic p={p} /></div>
      </div>
      <div className="mt-5 flex flex-1 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-[9px] tracking-[0.2em] opacity-60">
            {String(index + 1).padStart(2, "0")} / {p.kind.toUpperCase()} · {p.period.toUpperCase()}
          </p>
          <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight">{p.title}</h3>
          <p className="mt-2 text-sm leading-snug opacity-70">{p.blurb}</p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-accent group-hover:text-white">↗</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded-full border border-ink/20 px-2.5 py-1 text-[10px] uppercase tracking-wider opacity-70">{t}</span>
        ))}
      </div>
    </>
  );
}

export const tileClass =
  "group flex h-full w-full flex-col rounded-3xl border border-ink/10 bg-ink/[0.03] p-4 text-left outline-none transition duration-300 hover:-translate-y-1 hover:border-ink/25 hover:bg-ink/[0.06] focus-visible:border-accent sm:p-5";
