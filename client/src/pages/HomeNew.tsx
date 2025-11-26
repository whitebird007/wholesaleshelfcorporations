import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import Hero from "@/components/Hero";
import DenialBarrierChart from "@/components/DenialBarrierChart";
import { ChevronDown } from "lucide-react";

export default function HomeNew() {
  const [, navigate] = useLocation();

  return (
    <div className="flex flexlex-col">
      <main className="flex-1">
        {/* HERO SECTION - includes trust badges */}
        <Hero />

        {/* SECTION 1 - Why Time-In-Business Is the Real Barrier - FULL WIDTH */}
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
          {/* Heading with Rounded Navy Background - Separated from Hero */}
          <div className="pt-20 pb-12 px-4 w-full">
            <div className="max-w-6xl mx-auto" style={{
              backgroundColor: '#091e36',
              borderRadius: '20px',
              padding: '40px 30px',
              boxShadow: '0 10px 40px rgba(9, 30, 54, 0.15)'
            }}>
              <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white font-montserrat text-center whitespace-nowrap">
                Why Most Entrepreneurs Are Denied Before They Even Apply
              </h2>
            </div>
          </div>
          
          <div className="w-full flex-1 flex items-center">
            <div className="grid lg:grid-cols-2 gap-0 items-stretch w-full h-full">
              {/* Left: Chart/Visual with gradient background */}
              <div className="flex justify-center items-center px-8 py-12" style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f0f4fa 50%, #e8f1f9 100%)'
              }}>
                <DenialBarrierChart />
              </div>
              
              {/* Right: Text Content - Dark background */}
              <div className="p-8 shadow-lg h-full flex items-center" style={{
                backgroundColor: '#1a2a3a',
                background: 'linear-gradient(135deg, #1a2a3a 0%, #2a3a4a 100%)'
              }}>
                <div className="grid grid-cols-1 gap-4 w-full">
                  {/* Card 1 - Requirement */}
                  <div className="bg-gradient-to-r from-blue-50/10 to-blue-100/10 p-5 rounded-xl border-l-4 border-l-blue-400 shadow-sm hover:shadow-md transition-all hover:scale-105 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📋</span>
                      <div>
                        <p className="font-semibold text-blue-300 mb-1">The Standard Requirement</p>
                        <p className="text-gray-300 text-sm">Most lenders require 2-3 years in business before reviewing unsecured credit applications.</p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2 - Rejection */}
                  <div className="bg-gradient-to-r from-red-50/10 to-red-100/10 p-5 rounded-xl border-l-4 border-l-red-400 shadow-sm hover:shadow-md transition-all hover:scale-105 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">❌</span>
                      <div>
                        <p className="font-semibold text-red-300 mb-1">The Typical Response</p>
                        <p className="text-gray-300 text-sm italic">"I'm sorry, we can't proceed. Please come back in a few years."</p>
                      </div>
                    </div>
                  </div>

                  {/* Card 3 - The Barrier */}
                  <div className="bg-gradient-to-r from-amber-50/10 to-amber-100/10 p-5 rounded-xl border-l-4 border-l-amber-400 shadow-sm hover:shadow-md transition-all hover:scale-105 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🚧</span>
                      <div>
                        <p className="font-semibold text-amber-300 mb-1">The Biggest Barrier</p>
                        <p className="text-gray-300 text-sm">Time-in-business is the single largest obstacle preventing entrepreneurs from accessing meaningful unsecured funding.</p>
                      </div>
                    </div>
                  </div>

                  {/* Card 4 - Definition */}
                  <div className="bg-gradient-to-r from-slate-50/10 to-slate-100/10 p-5 rounded-xl border-l-4 border-l-slate-400 shadow-sm hover:shadow-md transition-all hover:scale-105 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📅</span>
                      <div>
                        <p className="font-semibold text-slate-300 mb-1">What "Time-in-Business" Means</p>
                        <p className="text-gray-300 text-sm">Lenders measure this by the legal formation date on paper — not actual operational history.</p>
                      </div>
                    </div>
                  </div>

                  {/* Card 5 - Solution */}
                  <div className="bg-gradient-to-r from-green-50/10 to-green-100/10 p-5 rounded-xl border-l-4 border-l-green-400 shadow-md hover:shadow-lg transition-all hover:scale-105 backdrop-blur-sm">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">✅</span>
                      <div>
                        <p className="font-semibold text-green-300 mb-1">The Solution</p>
                        <p className="text-gray-300 text-sm">A Credit-Ready Aged Shelf Corporation instantly removes this barrier and positions your business as credit-ready from day one.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </section>

        {/* SECTION 2 - The Strategic Advantage */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#f3f3f3] to-[#ffffff]">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex items-start gap-6">
              <ChevronDown className="h-12 w-12 text-[#c7a86d] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-3xl font-bold text-[#091e36] mb-4 font-montserrat">
                  A Smarter, Faster, More Strategic Path to Funding
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  Rather than spend 2-3 years building business history, you can get a Credit-Ready Aged Shelf Corporation that instantly gives you the time-in-business lenders require.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  This strategic move removes the single biggest barrier to funding and positions your business as credit-ready from day one.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 - Age Alone Is Not Enough */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-[#091e36] mb-12 font-montserrat text-center">
              Age Alone Is Not Enough — Structure Determines Approval
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-8 rounded-lg"></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
