import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/site";

export const metadata: Metadata = { title: "Projects — Rohit Singh" };

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-32">
        <Reveal>
          <p className="font-display text-[10px] tracking-[0.25em] text-accent">ALL PROJECTS</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">Things I&apos;ve <span className="font-serif italic font-normal">built</span></h1>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <Reveal key={p.slug} delay={i * 0.05}><ProjectCard p={p} index={i} /></Reveal>)}
        </div>
      </main>
      <Footer />
    </>
  );
}
