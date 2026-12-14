"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["About", "/#about"],
  ["Work", "/#work"],
  ["Timeline", "/#timeline"],
  ["Play", "/#play"],
  ["Contact", "/#contact"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(scrollY > 40);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4">
      <nav
        className={`flex items-center gap-1 rounded-full border border-white/20 px-2 py-1.5 text-sm text-white backdrop-blur-md transition ${
          scrolled || open ? "bg-black/60" : "bg-black/25"
        }`}
      >
        <Link href="/" aria-label="Home" onClick={() => setOpen(false)} className="px-3 font-serif text-lg italic">●●</Link>
        {links.map(([l, h]) => (
          <Link key={h} href={h} className="hidden rounded-full px-3 py-1 transition hover:bg-white/20 sm:block">{l}</Link>
        ))}
        {/* phones: a menu button instead of the inline links */}
        <button
          type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu"
          className="rounded-full px-3 py-1 font-medium transition hover:bg-white/20 sm:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        <ThemeToggle />
      </nav>

      {open && (
        <ul id="mobile-menu" className="mt-2 w-full max-w-xs overflow-hidden rounded-2xl border border-white/20 bg-black/80 text-white backdrop-blur-md sm:hidden">
          {links.map(([l, h]) => (
            <li key={h}>
              <Link href={h} onClick={() => setOpen(false)} className="block px-5 py-3 text-lg transition hover:bg-white/15">{l}</Link>
            </li>
          ))}
          <li><Link href="/projects" onClick={() => setOpen(false)} className="block border-t border-white/15 px-5 py-3 text-lg transition hover:bg-white/15">All projects</Link></li>
        </ul>
      )}
    </header>
  );
}
