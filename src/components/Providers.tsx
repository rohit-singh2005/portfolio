"use client";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import Loader from "./Loader";
import { Cursor, ScrollProgress } from "./fx";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  return (
    <>
      {!ready && <Loader onDone={() => setReady(true)} />}
      <ScrollProgress />
      <Cursor />
      {children}
    </>
  );
}
