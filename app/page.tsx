import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Counters from "@/components/Counters";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Portfolio from "@/components/Portfolio";
import WhyUs from "@/components/WhyUs";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div className="diagonal-divider" aria-hidden="true" />
        <Counters />
        <div className="diagonal-divider" aria-hidden="true" />
        <Process />
        <div className="diagonal-divider" aria-hidden="true" />
        <Services />
        <div className="diagonal-divider" aria-hidden="true" />
        <Pricing />
        <div className="diagonal-divider" aria-hidden="true" />
        <Portfolio />
        <div className="diagonal-divider" aria-hidden="true" />
        <WhyUs />
        <div className="diagonal-divider" aria-hidden="true" />
        <FAQ />
        <div className="diagonal-divider" aria-hidden="true" />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
