import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import StrategyCallBooking from "@/components/StrategyCallBooking";
import InventorySection from "@/components/InventorySection";
import InventoryPreview from "@/components/InventoryPreview";
import Benefits from "@/components/Benefits";
import Services from "@/components/Services";
import FreeFeatures from "@/components/FreeFeatures";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import Pricing from "@/components/Pricing";
import ExitIntentModal from "@/components/ExitIntentModal";
import Section2Strategic from "@/components/Section2Strategic";
import Section2 from "@/components/Section2";

export default function Home() {
  const [showInventory, setShowInventory] = useState(false);

  // Check localStorage on mount for existing access
  useEffect(() => {
    const checkInventoryAccess = () => {
      const accessData = localStorage.getItem('inventory_access');
      if (accessData) {
        try {
          const { granted, expiry } = JSON.parse(accessData);
          const now = new Date().getTime();
          
          if (granted && expiry > now) {
            // Access is still valid
            setShowInventory(true);
          } else {
            // Access expired, remove from storage
            localStorage.removeItem('inventory_access');
          }
        } catch (error) {
          // Invalid data, remove it
          localStorage.removeItem('inventory_access');
        }
      }
    };
    
    checkInventoryAccess();
  }, []);

  const handleFormSuccess = () => {
    setShowInventory(true);
    // Scroll to inventory section after a brief delay
    setTimeout(() => {
      document.getElementById('inventory-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ExitIntentModal />
      <Header />
      <main>
        <Hero />
        <TrustBadges />
        <Section2 />
        <Section2Strategic />
        <StrategyCallBooking />
        {showInventory && (
          <div id="inventory-section">
            <InventorySection />
          </div>
        )}
        <InventoryPreview />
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
