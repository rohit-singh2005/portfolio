import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Toolkit from "@/components/Toolkit";
import Playground from "@/components/Playground";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BlockBuilder from "@/components/mc/BlockBuilder";
import Hud from "@/components/mc/Hud";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <BlockBuilder plan={[1, 2, 3, 4, 3, 2, 1]} />
        <Timeline />
        <Toolkit />
        <Playground />
        <BlockBuilder plan={[1, 1, 2, 3, 2, 1, 1]} caption="STEVE IS BUILDING ANOTHER ONE…" />
        <Contact />
      </main>
      <Footer />
      <Hud />
    </>
  );
}
