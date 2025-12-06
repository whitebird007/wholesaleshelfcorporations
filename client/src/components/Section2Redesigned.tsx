import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Section2Redesigned() {
  return (
    <div className="w-full bg-gradient-to-br from-[#1a3a52] via-[#2a4a62] to-[#1a3a52] relative overflow-hidden py-16 lg:py-24">
      {/* American Flag Stripes Background - Right Side */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect x="0" y="0" width="100" height="20" fill="#ffffff" opacity="0.4" />
          <rect x="0" y="20" width="100" height="20" fill="#cc0000" opacity="0.4" />
          <rect x="0" y="40" width="100" height="20" fill="#ffffff" opacity="0.4" />
          <rect x="0" y="60" width="100" height="20" fill="#cc0000" opacity="0.4" />
          <rect x="0" y="80" width="100" height="20" fill="#ffffff" opacity="0.4" />
        </svg>
      </div>

      {/* Star Pattern Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none text-white text-6xl">
        <div className="absolute top-10 left-10">★</div>
        <div className="absolute top-20 right-20">★</div>
        <div className="absolute bottom-32 left-1/4">★</div>
        <div className="absolute bottom-20 right-1/3">★</div>
        <div className="absolute top-1/2 right-10">★</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Main Heading */}
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                A Smarter, Faster, More Strategic Path to Funding
              </h2>
            </div>

            {/* Icon Features */}
            <div className="space-y-6">
              {/* Feature 1 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <img src="/Image29@2x.png" alt="Speed" className="w-10 h-10 md:w-12 md:h-12" />
                </div>
                <div>
                  <p className="text-white font-semibold text-base md:text-lg">
                    <span className="text-[#c9a961]">Don't Wait Years:</span> Banks prefer aged businesses, but you don't have to wait.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <img src="/Image29@2x.png" alt="Compliance" className="w-10 h-10 md:w-12 md:h-12" />
                </div>
                <div>
                  <p className="text-white font-semibold text-base md:text-lg">
                    <span className="text-[#c9a961]">Credit-Ready Solution:</span> Use an Aged Shelf Corporation – established, structured, and fully compliant.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <img src="/Image36@2x.png" alt="Partnership" className="w-10 h-10 md:w-12 md:h-12" />
                </div>
                <div>
                  <p className="text-white font-semibold text-base md:text-lg">
                    <span className="text-[#c9a961]">Instant Credibility:</span> Gain the required "Time-In-Business" immediately for faster unsecured credit access.
                  </p>
                </div>
              </div>
            </div>

            {/* Quote Section */}
            <div className="bg-gradient-to-r from-[#c9a961] to-[#d4b570] p-6 md:p-8 rounded-xl border-l-4 border-[#c9a961]">
              <p className="text-[#1a3a52] font-bold text-lg md:text-xl italic leading-relaxed">
                "Age unlocks funding opportunities. Waiting years is optional."
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <Button
                className="bg-[#c9a961] hover:bg-[#d4b570] text-[#1a3a52] font-bold py-3 px-8 rounded-lg flex items-center gap-2 text-base md:text-lg transition-all hover:shadow-lg"
              >
                Book Your Strategy Call
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Right Column - Stat Cards */}
          <div className="space-y-6 lg:space-y-8">
            {/* Card 1 - Traditional Wait */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl h-56 md:h-64 border-4 border-[#c9a961]">
              {/* Background Image */}
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url(/Background10@2x.png)', backgroundPosition: 'center'}}></div>
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-8">
                <div>
                  <p className="text-white text-xs font-bold uppercase tracking-widest">TYPICAL WAIT</p>
                  <h3 className="text-5xl md:text-6xl font-extrabold text-white mt-2">2-3</h3>
                  <p className="text-white text-lg font-bold mt-1">Years to qualify</p>
                </div>
                <div className="space-y-1 text-xs text-white">
                  <p className="font-semibold">Traditional path: waiting for business history</p>
                  <p>Most lenders require 2-3 years of established business history</p>
                </div>
              </div>
            </div>

            {/* Card 2 - Instant with Shelf Corp */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl h-56 md:h-64 border-4 border-[#c9a961]">
              {/* Background Image */}
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url(/Background10@2x.png)', backgroundPosition: 'center'}}></div>
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-8">
                <div>
                  <p className="text-white text-xs font-bold uppercase tracking-widest">WITH SHELF CORP</p>
                  <h3 className="text-5xl md:text-6xl font-extrabold text-white mt-2 italic">INSTANT</h3>
                  <p className="text-white text-lg font-bold mt-1">Time-in-business</p>
                </div>
                <div className="space-y-1 text-xs text-white">
                  <p className="font-semibold">Credit-Ready solution: ready from day one</p>
                  <p>Established years ago with clean business history</p>
                </div>
              </div>
            </div>

            {/* Card 3 - Approval Rate */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl h-56 md:h-64 border-4 border-[#c9a961]">
              {/* Background Image with Gold Border Effect */}
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url(/Background13@2x.png)', backgroundPosition: 'center'}}></div>
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-8">
                <div>
                  <p className="text-white text-xs font-bold uppercase tracking-widest">APPROVAL RATE</p>
                  <h3 className="text-5xl md:text-6xl font-extrabold text-white mt-2">80%+</h3>
                  <p className="text-white text-lg font-bold mt-1">With proper structure</p>
                </div>
                <div className="space-y-1 text-xs text-white">
                  <p className="font-semibold">Lenders approve credit-ready corporations</p>
                  <p>Improves approval odds dramatically with proper structure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
