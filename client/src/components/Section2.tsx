import { Zap, Lock, TrendingUp, Clock, CheckCircle, Shield } from 'lucide-react';

export default function Section2() {
  return (
    <section className="w-full bg-gradient-to-r from-[#1a3a52] to-[#0f2438] py-16 md:py-24 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-8">
            {/* Main Heading */}
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                A Smarter,<br />Faster,<br />More Strategic<br />Path to Funding
              </h2>
            </div>

            {/* Three Icon Boxes */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#1a4a6a]/60 border-2 border-[#c7a86d] rounded-2xl p-4 flex items-center justify-center">
                <Zap className="w-8 h-8 text-[#c7a86d]" />
              </div>
              <div className="bg-[#1a4a6a]/60 border-2 border-[#c7a86d] rounded-2xl p-4 flex items-center justify-center">
                <Shield className="w-8 h-8 text-[#c7a86d]" />
              </div>
              <div className="bg-[#1a4a6a]/60 border-2 border-[#c7a86d] rounded-2xl p-4 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-[#c7a86d]" />
              </div>
            </div>

            {/* Key Messages */}
            <div className="space-y-4 text-[#babdbe]">
              <p className="flex items-start gap-3">
                <Clock className="w-6 h-6 text-[#c7a86d] flex-shrink-0 mt-1" />
                <span><strong className="text-[#c7a86d]">Don't Wait Years:</strong> Banks prefer aged businesses, but you don't have to wait.</span>
              </p>
              <p className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#c7a86d] flex-shrink-0 mt-1" />
                <span><strong className="text-[#c7a86d]">Credit-Ready Solution:</strong> Use an Aged Shelf Corporation - established, structured, and fully compliant.</span>
              </p>
              <p className="flex items-start gap-3">
                <Shield className="w-6 h-6 text-[#c7a86d] flex-shrink-0 mt-1" />
                <span><strong className="text-[#c7a86d]">Instant Credibility:</strong> Gain the required 'Time-In-Business' immediately for faster unsecured credit access.</span>
              </p>
            </div>

            {/* Quote Box */}
            <div className="bg-[#1a4a6a]/40 border-l-4 border-[#c7a86d] rounded-lg p-6 my-4">
              <p className="text-xl md:text-2xl text-[#c7a86d] italic font-semibold">
                "Age unlocks funding opportunities. Waiting years is optional."
              </p>
              <p className="text-[#babdbe] mt-3 text-sm">Why Wait Years? Be Ready Now.</p>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-bold py-4 px-8 rounded-lg flex items-center gap-2 transition-all duration-300 hover:shadow-lg">
                Book Your Strategy Call
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN - THREE STAT CARDS */}
          <div className="flex flex-col gap-6">
            {/* Card 1: 2-3 Years (Red) */}
            <div className="bg-gradient-to-br from-red-50 to-red-100 border-4 border-red-500 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-5xl md:text-6xl font-black text-red-600 mb-2">2-3</div>
                  <div className="text-lg md:text-xl font-bold text-gray-800 mb-4">YEARS<br />to qualify</div>
                  <div className="text-sm md:text-base text-gray-700 space-y-2">
                    <p><strong>TYPICAL WAIT</strong></p>
                    <p>Years to qualify</p>
                    <p className="mt-3">• Most lenders require 2-3 years of established business history</p>
                    <p>• Your growth is limited by artificial time barriers, not creditworthiness</p>
                  </div>
                </div>
                <Clock className="w-12 h-12 text-red-500 flex-shrink-0" />
              </div>
            </div>

            {/* Card 2: INSTANT (Green) */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 border-4 border-green-500 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-5xl md:text-6xl font-black text-green-600 mb-2">INSTANT</div>
                  <div className="text-lg md:text-xl font-bold text-gray-800 mb-4">Time-in-Business<br />WITH SHELF CORP</div>
                  <div className="text-sm md:text-base text-gray-700 space-y-2">
                    <p><strong>Credit-Ready solution: ready from day one</strong></p>
                    <p>Established years ago with clean business history</p>
                    <p className="mt-3">• Apply for funding on day one with full credibility</p>
                    <p>• No artificial waiting period</p>
                  </div>
                </div>
                <Zap className="w-12 h-12 text-green-500 flex-shrink-0" />
              </div>
            </div>

            {/* Card 3: 80%+ (Gold) */}
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 border-4 border-[#c7a86d] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-5xl md:text-6xl font-black text-[#c7a86d] mb-2">80%+</div>
                  <div className="text-lg md:text-xl font-bold text-gray-800 mb-4">APPROVAL RATE<br />With proper structure</div>
                  <div className="text-sm md:text-base text-gray-700 space-y-2">
                    <p><strong>Lenders approve credit-ready corporations</strong></p>
                    <p>Proper structure signals credibility and reduces risk</p>
                    <p className="mt-3">• Improves approval odds from 5% to 80%+ dramatically</p>
                    <p>• Structure matters more than age alone</p>
                  </div>
                </div>
                <TrendingUp className="w-12 h-12 text-[#c7a86d] flex-shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
