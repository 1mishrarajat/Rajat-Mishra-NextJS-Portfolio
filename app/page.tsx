import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Services from "@/components/Services";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import WhyWorkWithMe from "@/components/WhyWorkWithMe";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rajat Mishra",
    url: "https://rajat-mishra-portfolio.vercel.app/",
    jobTitle: "Full Stack Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    knowsAbout: [
      "React.js",
      "Next.js",
      "JavaScript",
      "PHP",
      "Laravel",
      "CodeIgniter",
      "MySQL",
      "WordPress",
      "Magento",
    ],
    sameAs: [
      "https://www.linkedin.com/in/rajat-mishra-6a0822255/",
      "https://github.com/1mishrarajat",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <About />
        <Approach />
        <Services />
        <TechStack />
        <Projects />
        <Experience />
        <WhyWorkWithMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
