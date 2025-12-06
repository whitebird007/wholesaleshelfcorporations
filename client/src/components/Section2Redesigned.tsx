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
                  <img src="/icon-rocket.png" alt="Speed" className="w-10 h-10 md:w-12 md:h-12" />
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
                  <img src="/icon-document.png" alt="Compliance" className="w-10 h-10 md:w-12 md:h-12" />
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
                  <img src="/icon-handshake.png" alt="Partnership" className="w-10 h-10 md:w-12 md:h-12" />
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
            {/* Card 1 - Traditional Wait (Red/White Card) */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl border-l-4 border-red-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-5">
                <svg className="w-40 h-40" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="50" cy="50" r="40" className="text-red-500" />
                  <path d="M50 30V50M50 50L65 65" className="text-red-500" strokeLinecap="round" />
                </svg>
              </div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">TYPICAL WAIT</p>
                    <h3 className="text-5xl md:text-6xl font-extrabold text-red-600 mt-2">2-3</h3>
                    <p className="text-gray-800 text-lg font-bold">Years to qualify</p>
                  </div>
                  <img src="/icon-hourglass.png" alt="Time" className="w-12 h-12 md:w-14 md:h-14 opacity-60" />
                </div>
                <div className="space-y-2 text-sm text-gray-700 mt-4 border-t pt-4">
                  <p className="font-bold text-gray-800">Traditional path: waiting for business history</p>
                  <ul className="space-y-1 text-xs text-gray-600">
                    <li>• Most lenders require 2-3 years of established business history</li>
                    <li>• Your growth is limited by artificial time barriers, not creditworthiness</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 2 - Instant (Green/Blue Card) */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 md:p-8 shadow-2xl border-l-4 border-green-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-5">
                <svg className="w-40 h-40" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M30 70L50 30L70 70" className="text-green-500" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">WITH SHELF CORP</p>
                    <h3 className="text-5xl md:text-6xl font-extrabold text-green-600 mt-2 italic">INSTANT</h3>
                    <p className="text-gray-800 text-lg font-bold">Time-in-business</p>
                  </div>
                  <img src="/icon-rocket.png" alt="Speed" className="w-12 h-12 md:w-14 md:h-14 opacity-60" />
                </div>
                <div className="space-y-2 text-sm text-gray-700 mt-4 border-t pt-4">
                  <p className="font-bold text-gray-800">Credit-Ready solution: ready from day one</p>
                  <ul className="space-y-1 text-xs text-gray-600">
                    <li>• Established years ago with clean business history</li>
                    <li>• Apply for funding on day one with full credibility</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 3 - Approval Odds (Gold Border Card) */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 md:p-8 shadow-2xl border-2 border-[#c9a961] relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-10">
                <svg className="w-40 h-40" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M30 60L45 75L70 35" className="text-[#c9a961]" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-[#c9a961] text-xs font-bold uppercase tracking-widest">APPROVAL RATE</p>
                    <h3 className="text-4xl md:text-5xl font-extrabold text-white mt-2">80%+</h3>
                    <p className="text-white text-lg font-bold">With proper structure</p>
                  </div>
                  <img src="/icon-checkmark-circle.png" alt="Approval" className="w-12 h-12 md:w-14 md:h-14 opacity-70" />
                </div>
                <div className="space-y-2 text-sm text-gray-300 mt-4 border-t border-slate-700 pt-4">
                  <p className="font-bold text-white">Lenders approve credit-ready corporations</p>
                  <ul className="space-y-1 text-xs text-gray-400">
                    <li>• Proper structure signals credibility and reduces risk</li>
                    <li>• Improves approval odds from 5% to 80%+ dramatically</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
