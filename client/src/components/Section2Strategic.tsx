import { ArrowRight, Zap, Lock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Section2Strategic() {
  return (
    <section className="w-full px-4 md:px-8 lg:px-12 py-16 md:py-24 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Dark Navy with Icon Boxes and Quote */}
          <div className="space-y-8">
            {/* Main heading and description */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                A Smarter, Faster, More Strategic Path to Funding
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Strategic entrepreneurs do not wait years hoping banks will someday take their applications seriously.
              </p>
            </div>

            {/* Three Icon Boxes */}
            <div className="space-y-4">
              {/* Box 1 */}
              <div className="border-2 border-[#c7a86d] rounded-2xl p-6 bg-gray-800/50 backdrop-blur">
                <div className="flex gap-4">
                  <Zap className="w-12 h-12 text-[#c7a86d] flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Traditional path: waiting for business history</h3>
                    <p className="text-gray-300 text-sm">Most lenders require 2-3 years of established business history</p>
                  </div>
                </div>
              </div>

              {/* Box 2 */}
              <div className="border-2 border-[#c7a86d] rounded-2xl p-6 bg-gray-800/50 backdrop-blur">
                <div className="flex gap-4">
                  <Lock className="w-12 h-12 text-[#c7a86d] flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">The biggest barrier</h3>
                    <p className="text-gray-300 text-sm">Your growth is limited by artificial time barriers, not creditworthiness</p>
                  </div>
                </div>
              </div>

              {/* Box 3 */}
              <div className="border-2 border-[#c7a86d] rounded-2xl p-6 bg-gray-800/50 backdrop-blur">
                <div className="flex gap-4">
                  <TrendingUp className="w-12 h-12 text-[#c7a86d] flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">They use a Credit-Ready Aged Shelf Corporation</h3>
                    <p className="text-gray-300 text-sm">A legally formed corporation established years ago, fully structured for modern lender requirements</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Gold Quote Box */}
            <div className="border-l-4 border-[#c7a86d] bg-gray-800/50 backdrop-blur rounded-lg p-6 mt-8">
              <p className="text-[#c7a86d] text-lg font-semibold italic">
                "Age unlocks funding opportunities. Waiting years is optional."
              </p>
            </div>
          </div>

          {/* Right Column - Stat Cards */}
          <div className="space-y-6">
            {/* Card 1: 2-3 Years */}
            <div className="border-l-4 border-red-500 bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-baseline gap-4 mb-4">
                <div className="text-6xl font-bold text-red-500">2-3</div>
                <div className="text-sm text-gray-600 font-semibold">TYPICAL WAIT</div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Years to qualify</h3>
              <div className="space-y-3">
                <p className="text-gray-700 flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Most lenders require 2-3 years of established business history</span>
                </p>
                <p className="text-gray-700 flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>Your growth is limited by artificial time barriers, not creditworthiness</span>
                </p>
              </div>
            </div>

            {/* Card 2: INSTANT */}
            <div className="border-l-4 border-green-500 bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-baseline gap-4 mb-4">
                <div className="text-5xl font-bold text-green-500">INSTANT</div>
                <div className="text-sm text-gray-600 font-semibold">WITH SHELF CORP</div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Time-in-business</h3>
              <div className="space-y-3">
                <p className="text-gray-700 flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Established years ago with clean business history</span>
                </p>
                <p className="text-gray-700 flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Apply for funding on day one with full credibility</span>
                </p>
              </div>
            </div>

            {/* Card 3: 80%+ Approval */}
            <div className="border-l-4 border-[#c7a86d] bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-baseline gap-4 mb-4">
                <div className="text-6xl font-bold text-[#c7a86d]">80%+</div>
                <div className="text-sm text-gray-600 font-semibold">APPROVAL RATE</div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">With proper structure</h3>
              <div className="space-y-3">
                <p className="text-gray-700 flex items-start gap-2">
                  <span className="text-[#c7a86d] mt-1">•</span>
                  <span>Proper structure signals credibility and reduces risk</span>
                </p>
                <p className="text-gray-700 flex items-start gap-2">
                  <span className="text-[#c7a86d] mt-1">•</span>
                  <span>Improves approval odds from 5% to 80%+ dramatically</span>
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              className="w-full bg-[#c7a86d] hover:bg-[#d4b896] text-gray-900 font-bold py-6 text-lg rounded-2xl mt-8 group"
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Your Strategy Call
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
