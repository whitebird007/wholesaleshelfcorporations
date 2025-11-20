import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import FreeAnalysisForm from "@/components/FreeAnalysisForm";
import InventorySection from "@/components/InventorySection";
import Benefits from "@/components/Benefits";
import Services from "@/components/Services";
import FreeFeatures from "@/components/FreeFeatures";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import Pricing from "@/components/Pricing";

export default function Home() {
  const [showInventory, setShowInventory] = useState(false);

  const handleFormSuccess = () => {
    setShowInventory(true);
    // Scroll to inventory section after a brief delay
    setTimeout(() => {
      document.getElementById('inventory-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <TrustBadges />
        <FreeAnalysisForm onSubmitSuccess={handleFormSuccess} />
        {showInventory && (
          <div id="inventory-section">
            <InventorySection />
          </div>
        )}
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
