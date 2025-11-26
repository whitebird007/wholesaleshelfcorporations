import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import Hero from "@/components/Hero";
import DenialBarrierChart from "@/components/DenialBarrierChart";
import { ChevronDown, ArrowRight, TrendingUp, Lock, Zap } from "lucide-react";

export default function HomeNew() {
  const [, navigate] = useLocation();

  return (
    <div className="flex flexlex-col">
      <main className="flex-1">
        {/* HERO SECTION - includes trust badges */}
        <Hero />

        {/* SECTION 1 - Why Time-In-Business Is the Real Barrier - MODERN REDESIGN */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-white via-blue-50/20 to-white">
          {/* Section Heading with Background */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-16 md:mb-20">
            <div className="bg-gradient-to-r from-[#091e36] to-[#1a3a52] rounded-2xl p-8 md:p-12 shadow-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-montserrat mb-3 text-center">
                Why Most Entrepreneurs Are Denied Before They Even Apply
              </h2>
              <p className="text-base md:text-lg text-blue-100 text-center">
                Understanding the barrier that stops 95% of new businesses from accessing meaningful funding
              </p>
            </div>
          </div>

          {/* Main Content - Full Width */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Main Content Grid - Full Width */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-16 md:mb-24">
              {/* Left: Chart with modern styling */}
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-blue-100/50">
                  <DenialBarrierChart />
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#c7a86d]/10 to-blue-100/10 rounded-full blur-2xl"></div>
              </div>

              {/* Right: Content Cards with modern design */}
              <div className="space-y-6">
                {/* Problem Card */}
                <div className="bg-gradient-to-br from-red-50 to-red-50/50 rounded-2xl p-8 md:p-10 border-l-4 border-red-500 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-500/10">
                        <span className="text-2xl">⚠️</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-red-900">The Problem</h3>
                    </div>
                  </div>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-3">
                    New businesses face a <span className="font-bold text-red-600 text-xl">95% denial rate</span> when applying for unsecured credit. Lenders require 2-3 years of business history before even reviewing applications.
                  </p>
                  <p className="text-base text-gray-600 italic border-l-2 border-red-300 pl-4">
                    "I'm sorry, we can't proceed. Please come back in a few years."
                  </p>
                </div>

                {/* Solution Card */}
                <div className="bg-gradient-to-br from-green-50 to-green-50/50 rounded-2xl p-8 md:p-10 border-l-4 border-green-500 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-500/10">
                        <span className="text-2xl">✅</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-green-900">The Solution</h3>
                    </div>
                  </div>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    A Credit-Ready Aged Shelf Corporation instantly removes this barrier. You get the time-in-business lenders require immediately, positioning your business as credit-ready from day one. This strategic move jumps your approval rate to <span className="font-bold text-green-600 text-xl">80%+</span>.
                  </p>
                </div>

                {/* Benefit Icons Section */}
                <div className="grid grid-cols-3 gap-4 mb-8 pt-4">
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-blue-100 rounded-full p-4 mb-2">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <p className="text-xs md:text-sm font-semibold text-gray-700">Instant Approval</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-green-100 rounded-full p-4 mb-2">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-xs md:text-sm font-semibold text-gray-700">Time-In-Business</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-amber-100 rounded-full p-4 mb-2">
                      <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-xs md:text-sm font-semibold text-gray-700">Funding Ready</p>
                  </div>
                </div>

                {/* CTA Button - Single Button */}
                <div className="pt-8">
                  <Button 
                    className="w-full bg-gradient-to-r from-[#c7a86d] to-[#d4b896] hover:from-[#b89850] hover:to-[#c7a86d] text-white font-bold py-6 md:py-7 rounded-xl flex items-center justify-center gap-3 text-lg md:text-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    Book Your Strategy Call
                    <ArrowRight className="w-6 h-6" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Key Insights Section */}
            <div className="grid md:grid-cols-3 gap-6 mt-16 md:mt-24">
              <div className="bg-white rounded-xl p-6 border border-blue-100/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-red-600" />
                  </div>
                  <h4 className="font-bold text-gray-900">95% Denial Rate</h4>
                </div>
                <p className="text-sm text-gray-600">New businesses face rejection before lenders even review their applications</p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-blue-100/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Lock className="w-6 h-6 text-amber-600" />
                  </div>
                  <h4 className="font-bold text-gray-900">2-3 Year Barrier</h4>
                </div>
                <p className="text-sm text-gray-600">Time-in-business is the single largest obstacle preventing access to funding</p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-blue-100/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-bold text-gray-900">80%+ Approval</h4>
                </div>
                <p className="text-sm text-gray-600">Shelf corporations instantly provide the time-in-business lenders require</p>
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
