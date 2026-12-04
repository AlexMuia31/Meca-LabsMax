import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Services from "@/components/Services";
import { Models, Process, Quote, Team } from "@/components/Sections";
import MockupTool from "@/components/MockupTool";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";
import { Projects } from "@/components/Projects";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MecaLabs",
  url: "https://meca-labs.com",
  logo: "https://meca-labs.com/icon.png",
  description:
    "US-based product studio that designs, builds and runs mobile and web apps.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Work />

        <Services />

        <Process />
        <Team />
        <Quote />
        <Models />
        <MockupTool />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Assistant />
    </>
  );
}
