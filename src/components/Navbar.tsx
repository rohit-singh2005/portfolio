"use client";
import { useEffect, useState } from "react";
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
  useEffect(() => {
    const f = () => setScrolled(scrollY > 40);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={`flex items-center gap-1 rounded-full border border-white/20 px-2 py-1.5 text-sm text-white backdrop-blur-md transition ${
          scrolled ? "bg-black/60" : "bg-black/25"
        }`}
      >
        <a href="/" className="px-3 font-serif text-lg italic">●●</a>
        {links.map(([l, h]) => (
          <a key={h} href={h} className="hidden rounded-full px-3 py-1 transition hover:bg-white/20 sm:block">{l}</a>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
