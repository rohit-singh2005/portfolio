"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Status = "idle" | "sending" | "sent" | "error";

const field = "w-full rounded-xl border border-ink/20 bg-transparent px-4 py-3 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          role="status" className="rounded-2xl border border-accent/40 bg-accent/10 p-8">
          <p className="text-2xl font-semibold">Message sent ✓</p>
          <p className="mt-2 opacity-70">Thanks, I&apos;ll get back to you soon.</p>
          <button onClick={() => setStatus("idle")} className="mt-5 text-sm underline">Send another</button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="grid max-w-xl gap-4" noValidate>
          <label className="grid gap-1.5 text-sm">Name
            <input name="name" required minLength={2} maxLength={100} autoComplete="name" className={field} />
          </label>
          <label className="grid gap-1.5 text-sm">Email
            <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
          </label>
          <label className="grid gap-1.5 text-sm">Message
            <textarea name="message" required minLength={10} maxLength={3000} rows={5} className={field} />
          </label>
          {/* Honeypot: hidden from people, tempting to bots */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px] h-0 w-0 opacity-0" />
          <div className="flex items-center gap-4">
            <button disabled={status === "sending"} data-cursor="SEND"
              className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white transition hover:scale-105 disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            {status === "error" && <p role="alert" className="text-sm text-accent">{error}</p>}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
