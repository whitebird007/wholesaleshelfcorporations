import React from 'react';
import { Zap, Lock, TrendingUp } from 'lucide-react';

export default function Section2Strategic() {
  return (
    <div className="w-full bg-gradient-to-b from-[#0a1628] via-[#1a3a52] to-[#f5f5f5] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        {/* Main Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          
          {/* LEFT COLUMN - Dark Navy Background */}
          <div className="bg-gradient-to-br from-[#0a1628] to-[#1a3a52] rounded-3xl p-8 md:p-12 text-white space-y-8">
            
            {/* Main Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              A Smarter, Faster, More Strategic Path to Funding
            </h2>

            {/* Three Icon Boxes */}
            <div className="space-y-6">
              {/* Icon Box 1 - Zap */}
              <div className="border-2 border-[#c7a86d] rounded-2xl p-6 bg-white/5 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <Zap className="w-8 h-8 text-[#c7a86d] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-semibold text-[#c7a86d] mb-1">INSTANT</p>
                    <p className="text-white text-base leading-relaxed">
                      Time-in-business credit established immediately upon transfer
                    </p>
                  </div>
                </div>
              </div>

              {/* Icon Box 2 - Lock */}
              <div className="border-2 border-[#c7a86d] rounded-2xl p-6 bg-white/5 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <Lock className="w-8 h-8 text-[#c7a86d] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-semibold text-[#c7a86d] mb-1">STRUCTURED</p>
                    <p className="text-white text-base leading-relaxed">
                      Proper structure signals credibility and reduces risk
                    </p>
                  </div>
                </div>
              </div>

              {/* Icon Box 3 - TrendingUp */}
              <div className="border-2 border-[#c7a86d] rounded-2xl p-6 bg-white/5 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <TrendingUp className="w-8 h-8 text-[#c7a86d] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm font-semibold text-[#c7a86d] mb-1">APPROVAL-READY</p>
                    <p className="text-white text-base leading-relaxed">
                      Lenders approve credit-ready corporations at significantly higher rates
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Gold Quote Box */}
            <div className="bg-[#c7a86d]/10 border-l-4 border-[#c7a86d] rounded-lg p-6 mt-8">
              <p className="text-[#c7a86d] text-lg italic leading-relaxed">
                "Age unlocks funding opportunities. Waiting years is optional."
              </p>
            </div>

            {/* CTA Button */}
            <button className="w-full bg-[#c7a86d] hover:bg-[#d4b896] text-[#0a1628] font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-lg">
              Book Your Strategy Call
            </button>
          </div>

          {/* RIGHT COLUMN - Three Stat Cards */}
          <div className="space-y-6">
            
            {/* Card 1: 2-3 Years (Red) */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-red-500">
              <div className="text-center">
                <p className="text-sm text-gray-500 font-semibold mb-2">TYPICAL WAIT</p>
                <p className="text-6xl font-bold text-red-500 mb-3">2-3</p>
                <p className="text-lg font-bold text-gray-800 mb-4">Years to qualify</p>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>• Most lenders require 2-3 years of established business history</p>
                  <p>• Your growth is limited by artificial time barriers, not creditworthiness</p>
                </div>
              </div>
            </div>

            {/* Card 2: INSTANT (Green) */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
              <div className="text-center">
                <p className="text-sm text-gray-500 font-semibold mb-2">WITH SHELF CORP</p>
                <p className="text-6xl font-bold text-green-500 mb-3">INSTANT</p>
                <p className="text-lg font-bold text-gray-800 mb-4">Time-in-business</p>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>• Established years ago with clean business history</p>
                  <p>• Apply for funding on day one with full credibility</p>
                </div>
              </div>
            </div>

            {/* Card 3: 80%+ (Gold) */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-[#c7a86d]">
              <div className="text-center">
                <p className="text-sm text-gray-500 font-semibold mb-2">APPROVAL RATE</p>
                <p className="text-6xl font-bold text-[#c7a86d] mb-3">80%+</p>
                <p className="text-lg font-bold text-gray-800 mb-4">With proper structure</p>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>• Proper structure signals credibility and reduces risk</p>
                  <p>• Improves approval odds from 5% to 80%+ dramatically</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Strategic entrepreneurs do not wait years hoping banks will someday take their applications seriously.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            They use a Credit-Ready Aged Shelf Corporation—a legally formed corporation established years ago, fully structured for modern lender requirements.
          </p>
        </div>
      </div>
    </div>
  );
}
