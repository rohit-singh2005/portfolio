"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const hellos = [
  ["Hello", "English"],
  ["नमस्ते", "Hindi"],
  ["Hola", "Spanish"],
  ["Bonjour", "French"],
  ["こんにちは", "Japanese"],
  ["Ciao", "Italian"],
  ["안녕하세요", "Korean"],
  ["Hallo", "German"],
  ["مرحبا", "Arabic"],
  ["Olá", "Portuguese"],
];
const STEP = 300; // ms per greeting

export default function Loader({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (i >= hellos.length - 1) {
      const t = setTimeout(() => setOut(true), STEP + 200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setI((v) => v + 1), STEP);
    return () => clearTimeout(t);
  }, [i]);

  const [word, lang] = hellos[i];

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-accent px-6 text-white"
      initial={{ y: 0 }}
      animate={{ y: out ? "-100%" : 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => out && onDone()}
    >
      <div className="relative flex h-28 w-full items-center justify-center sm:h-40">
        <AnimatePresence mode="popLayout">
          <motion.p
            key={word}
            className="absolute text-center text-6xl font-semibold tracking-tight sm:text-8xl"
            initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -40, filter: "blur(6px)" }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {word}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className="mt-6 font-display text-[10px] tracking-[0.3em] opacity-80">{lang.toUpperCase()}</p>
      <div className="mt-8 flex gap-1.5" aria-hidden>
        {hellos.map((_, k) => (
          <span key={k} className={`h-1.5 w-1.5 rounded-full transition-all ${k <= i ? "bg-white" : "bg-white/30"}`} />
        ))}
      </div>
    </motion.div>
  );
}
