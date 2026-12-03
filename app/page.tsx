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

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <Projects />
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
