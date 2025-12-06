import { Clock, TrendingUp, ArrowRight, Rocket, Shield, BarChart3, Handshake } from 'lucide-react';

export default function Section2Strategic() {
  return (
    <section className="w-full py-24 md:py-32 bg-gradient-to-b from-[#0d2847] via-[#1a3f5c] to-[#0d2847] relative overflow-hidden">
      {/* Patriotic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Stars - Top Right */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 opacity-60">
          <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="xMaxYMin slice">
            <circle cx="50" cy="30" r="4" fill="white" />
            <circle cx="120" cy="20" r="3" fill="white" />
            <circle cx="180" cy="40" r="3.5" fill="white" />
            <circle cx="250" cy="25" r="3" fill="white" />
            <circle cx="320" cy="35" r="4" fill="white" />
            <circle cx="370" cy="50" r="3" fill="white" />
            <circle cx="80" cy="80" r="3" fill="white" />
            <circle cx="200" cy="100" r="3.5" fill="white" />
            <circle cx="340" cy="90" r="3" fill="white" />
            <circle cx="100" cy="140" r="3" fill="white" />
            <circle cx="280" cy="160" r="3.5" fill="white" />
          </svg>
        </div>
        
        {/* Red and White Stripes - Bottom Right */}
        <div className="absolute bottom-0 right-0 w-1/2 h-2/5 opacity-60">
          <div className="h-full flex flex-col">
            <div className="flex-1 bg-red-600"></div>
            <div className="flex-1 bg-white"></div>
            <div className="flex-1 bg-red-600"></div>
            <div className="flex-1 bg-white"></div>
            <div className="flex-1 bg-red-600"></div>
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* LEFT COLUMN */}
          <div className="space-y-8">
            {/* Heading in Blue Box */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-400 rounded-3xl px-8 py-10 md:px-10 md:py-12 shadow-2xl border-2 border-blue-300">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                A Smarter, Faster, More Strategic Path to Funding
              </h2>
            </div>

            {/* Icon Grid - 4 boxes */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-blue-900/50 border-2 border-yellow-500/70 rounded-2xl p-5 flex items-center justify-center hover:bg-blue-800/60 transition-all">
                <Rocket className="w-8 h-8 text-yellow-400" strokeWidth={1.5} />
              </div>
              <div className="bg-blue-900/50 border-2 border-yellow-500/70 rounded-2xl p-5 flex items-center justify-center hover:bg-blue-800/60 transition-all">
                <Shield className="w-8 h-8 text-yellow-400" strokeWidth={1.5} />
              </div>
              <div className="bg-blue-900/50 border-2 border-yellow-500/70 rounded-2xl p-5 flex items-center justify-center hover:bg-blue-800/60 transition-all">
                <BarChart3 className="w-8 h-8 text-yellow-400" strokeWidth={1.5} />
              </div>
              <div className="bg-blue-900/50 border-2 border-yellow-500/70 rounded-2xl p-5 flex items-center justify-center hover:bg-blue-800/60 transition-all">
                <Handshake className="w-8 h-8 text-yellow-400" strokeWidth={1.5} />
              </div>
            </div>

            {/* Key Messages with Icons */}
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <Clock className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <span className="text-yellow-400 font-bold text-base md:text-lg">Don't Wait Years:</span>
                  <p className="text-white/90 text-sm md:text-base mt-1">Banks prefer aged businesses, but you don't have to wait.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Shield className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <span className="text-yellow-400 font-bold text-base md:text-lg">Credit-Ready Solution:</span>
                  <p className="text-white/90 text-sm md:text-base mt-1">Use an Aged Shelf Corporation – established, structured, and fully compliant.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Rocket className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <span className="text-yellow-400 font-bold text-base md:text-lg">Instant Credibility:</span>
                  <p className="text-white/90 text-sm md:text-base mt-1">Gain the required "Time-In-Business" immediately for faster unsecured credit access.</p>
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="bg-blue-900/40 border-l-4 border-yellow-400 rounded-xl p-8">
              <p className="text-yellow-300 text-lg md:text-xl italic font-bold leading-relaxed">
                "Age unlocks funding opportunities. Waiting years is optional."
              </p>
            </div>

            {/* CTA Button */}
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-blue-900 font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 w-full md:w-auto shadow-xl text-lg">
              Book Your Strategy Call
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          {/* RIGHT COLUMN - STAT CARDS */}
          <div className="space-y-6 md:space-y-8">
            {/* Card 1: 2-3 Years with Shield Shape */}
            <div className="relative">
              {/* Shield-shaped card with clip-path */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-t-3xl rounded-b-lg p-8 md:p-10 shadow-2xl border-4 border-blue-400 relative"
                   style={{clipPath: 'polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)'}}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="text-6xl md:text-7xl font-black text-white">2-3</div>
                    <div className="text-xs uppercase tracking-widest font-bold text-blue-100 mt-2">Years</div>
                    <div className="text-sm font-bold text-blue-100 mt-1">to qualify</div>
                  </div>
                  <Clock className="w-12 h-12 text-blue-100 opacity-70 flex-shrink-0" />
                </div>
              </div>
              
              {/* Info box below shield */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border-2 border-blue-200 -mt-8 relative z-10 ml-4 mr-4">
                <div className="text-xs uppercase tracking-widest font-bold text-gray-600 mb-2">TYPICAL WAIT</div>
                <p className="text-sm text-gray-700 font-semibold mb-3">Traditional path: waiting for business history</p>
                <ul className="space-y-2 text-xs md:text-sm text-gray-600">
                  <li>• Most lenders require 2-3 years of established business history</li>
                  <li>• Your growth is limited by artificial time barriers, not creditworthiness</li>
                </ul>
              </div>
            </div>

            {/* Card 2: INSTANT */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-10 shadow-2xl border-4 border-blue-400">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="text-5xl md:text-6xl font-black text-white italic">INSTANT</div>
                  <div className="text-xs uppercase tracking-widest font-bold text-blue-100 mt-2">With Shelf Corp</div>
                  <div className="text-sm font-bold text-blue-100 mt-1">Time-in-business</div>
                </div>
                <Rocket className="w-12 h-12 text-yellow-300 opacity-70 flex-shrink-0" />
              </div>
              <div className="mt-6 text-sm text-white/90 space-y-2">
                <p className="font-bold">Credit-Ready solution: ready from day one</p>
                <ul className="space-y-1 text-white/80 text-xs md:text-sm">
                  <li>• Established years ago with clean business history</li>
                  <li>• Apply for funding on day one with full credibility</li>
                </ul>
              </div>
            </div>

            {/* Card 3: Increased Approval Odds with Gold Border */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-10 shadow-2xl border-4 border-yellow-500">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="text-sm uppercase tracking-widest font-bold text-yellow-300 mb-2">Increased Approval Odds</div>
                  <div className="text-sm font-bold text-yellow-300">Based on proper structure</div>
                </div>
                <TrendingUp className="w-12 h-12 text-yellow-300 opacity-70 flex-shrink-0" />
              </div>
              <div className="mt-4 text-sm text-white/90 space-y-2">
                <ul className="space-y-1 text-white/80 text-xs md:text-sm">
                  <li>• Significantly higher chance of funding success</li>
                  <li>• Lenders favor established, structured corporations</li>
                  <li>• Reduced risk profile leads to better terms</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
