import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FreeAnalysisForm from "@/components/FreeAnalysisForm";
import Benefits from "@/components/Benefits";
import Services from "@/components/Services";
import FreeFeatures from "@/components/FreeFeatures";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import Pricing from "@/components/Pricing";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <FreeAnalysisForm />
        <Benefits />
        <Services />
        <FreeFeatures />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
