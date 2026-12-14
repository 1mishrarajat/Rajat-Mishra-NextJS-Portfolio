import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CoreStackStrip from "@/components/CoreStackStrip";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import WhyWorkWithMe from "@/components/WhyWorkWithMe";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildAlternates, getHomeSchema } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: buildAlternates("/"),
};

export default function Home() {
  return (
    <>
      <JsonLd data={getHomeSchema()} />
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <CoreStackStrip />
        <About />
        <Approach />
        <Services />
        <Projects />
        <Experience />
        <WhyWorkWithMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
