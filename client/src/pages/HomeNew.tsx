import { Button } from "@/components/ui/button";
import Hero from "@/components/Hero";
import DenialBarrierChart from "@/components/DenialBarrierChart";
import { ChevronDown, ArrowRight, TrendingUp, Lock, Zap, CheckCircle, XCircle, DollarSign, Gift, Star, Clock, Shield, FileCheck, AlertCircle } from "lucide-react";
import Footer from "@/components/Footer";

export default function HomeNew() {

  return (
    <div className="flex flex-col">
      <main className="flex-1">
        {/* HERO SECTION - includes trust badges */}
        <Hero />

        {/* SECTION 1 - Why Most Entrepreneurs Are Denied - ELEGANT DESIGN - FULL WIDTH */}
        <section className="relative py-16 md:py-24 overflow-hidden w-full" style={{
          background: `
            radial-gradient(circle at 0% 0%, rgba(250, 204, 21, 0.1), transparent 55%),
            radial-gradient(circle at 100% 0%, rgba(52, 211, 153, 0.12), transparent 55%),
            #f6f5ff
          `
        }}>
          <div className="w-full px-4 md:px-8 lg:px-12">
            {/* Header */}
            <div className="text-center mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-300 bg-white/70 mb-4">
                <div className="w-1.5 h-1.5 rounded-full" style={{
                  background: 'linear-gradient(to right, #f97316, #facc15)'
                }}></div>
                <span className="text-xs uppercase tracking-widest text-gray-600 font-medium">Understanding the Barrier</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 leading-tight" style={{
                letterSpacing: '-0.03em'
              }}>
                Why Most Entrepreneurs Are Denied Before They Even Apply
              </h2>
              <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
                Understanding the barrier that stops 95% of new businesses from accessing meaningful funding
              </p>
            </div>

            {/* Main Grid - Full Width with Equal Height Columns */}
            <div className="grid lg:grid-cols-2 gap-12 items-stretch min-h-[600px]">
              {/* Left: Chart Card */}
              <div>
                <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10 border border-gray-200 h-full flex flex-col" style={{
                  background: `
                    radial-gradient(circle at 0% 0%, rgba(251, 191, 36, 0.12), transparent 55%),
                    #ffffff
                  `,
                  boxShadow: '0 18px 45px rgba(15, 23, 42, 0.08)'
                }}>
                  <div className="flex justify-between items-start gap-3 mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Approval vs. Denial Rates</h3>
                      <p className="text-xs text-gray-600 mt-1">By business age and credit readiness</p>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="flex flex-wrap gap-4 mb-6 text-sm">
                    <div className="flex items-center gap-2 text-gray-700">
                      <div className="w-3 h-3 rounded-full" style={{ background: '#e0a44b' }}></div>
                      <span className="text-xs">Approval</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <div className="w-3 h-3 rounded-full" style={{ background: '#f97373' }}></div>
                      <span className="text-xs">Denial</span>
                    </div>
                  </div>

                  {/* Chart */}
                  <div className="mt-6 flex-1">
                    <DenialBarrierChart />
                  </div>

                  {/* Stats removed - duplicate 95% Denial rate shown in right column cards instead */}
                </div>
              </div>

              {/* Right: Content Cards + CTA Button */}
              <div className="flex flex-col space-y-6">
                {/* Warning: The Hidden Barrier */}
                <div className="relative group rounded-3xl p-8 md:p-10 border-l-8 border-l-red-500 overflow-hidden transition-all duration-500 hover:scale-105" style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.7)), linear-gradient(135deg, rgba(239, 68, 68, 0.05), rgba(239, 68, 68, 0))',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 25px 50px rgba(15, 23, 42, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6), inset 0 -1px 0 rgba(15, 23, 42, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.4)'
                }}>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-60"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05))' }}></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">The Time-In-Business Barrier</h3>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                      New businesses face a <span className="font-bold text-red-600">95% denial rate</span>. Lenders require <span className="font-bold text-gray-900">2-3 years of history</span> before considering unsecured credit.
                    </p>
                  </div>
                </div>

                {/* Check: The Proven Shortcut */}
                <div className="relative group rounded-3xl p-8 md:p-10 border-l-8 border-l-green-500 overflow-hidden transition-all duration-500 hover:scale-105" style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.7)), linear-gradient(135deg, rgba(34, 197, 94, 0.05), rgba(34, 197, 94, 0))',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 25px 50px rgba(15, 23, 42, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6), inset 0 -1px 0 rgba(15, 23, 42, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.4)'
                }}>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-60"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.05))' }}></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">The Shelf Corporation Solution</h3>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                      An aged shelf corporation instantly gives you the time-in-business lenders require, jumping your approval rate to <span className="font-bold text-green-600">80%+ immediately</span>.
                    </p>
                  </div>
                </div>

                {/* CTA Button */}
                <button className="mt-auto pt-4 w-full bg-gradient-to-r from-[#c7a86d] to-[#d4b896] hover:from-[#d4b896] hover:to-[#e8d4b8] text-[#091e36] font-semibold py-4 px-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2 group">
                  Book Your Strategy Call
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - A Smarter, Faster, More Strategic Path to Funding */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-[#091e36] via-[#1a3a52] to-white relative overflow-hidden w-full">
          <div className="w-full px-4 md:px-8 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left: Content with Icons */}
              <div className="flex flex-col">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-12 leading-tight font-montserrat">
                  A Smarter, Faster, More Strategic Path to Funding
                </h2>
                
                <div className="flex gap-6 mb-8">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-14 w-14 rounded-lg bg-[#c7a86d]/20 border border-[#c7a86d]/40">
                      <Zap className="h-7 w-7 text-[#c7a86d]" />
                    </div>
                  </div>
                  <div>
                    <p className="text-lg text-gray-100 leading-relaxed">
                      Strategic entrepreneurs do not wait years hoping banks will someday take their applications seriously.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 mb-8">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-14 w-14 rounded-lg bg-[#c7a86d]/20 border border-[#c7a86d]/40">
                      <Lock className="h-7 w-7 text-[#c7a86d]" />
                    </div>
                  </div>
                  <div>
                    <p className="text-lg text-gray-100 leading-relaxed">
                      They use a Credit-Ready Aged Shelf Corporation - a legally formed corporation established years ago, fully structured for modern lender requirements.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 mb-12">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-14 w-14 rounded-lg bg-[#c7a86d]/20 border border-[#c7a86d]/40">
                      <TrendingUp className="h-7 w-7 text-[#c7a86d]" />
                    </div>
                  </div>
                  <div>
                    <p className="text-lg text-gray-100 leading-relaxed">
                      The moment it transfers to you, you gain the Time-In-Business lenders require to even consider offering a meaningful unsecured credit facility.
                    </p>
                  </div>
                </div>

                <div className="p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-[#c7a86d]/30">
                  <p className="text-2xl md:text-3xl font-bold text-[#c7a86d] leading-tight">
                    "Age unlocks funding opportunities. Waiting years is optional."
                  </p>
                </div>
              </div>

              {/* Right: Stat Cards */}
              <div className="space-y-6 flex flex-col">
                {/* Card 1: 2-3 Years */}
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border-l-6 border-l-red-500 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="text-5xl md:text-6xl font-bold text-red-500 mb-1">2-3</div>
                      <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">Typical Wait</p>
                      <p className="text-xl font-bold text-gray-900">Years to qualify</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm font-semibold mb-4">Traditional path: waiting for business history</p>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p>• Most lenders require 2-3 years of established business history</p>
                    <p>• Your growth is limited by artificial time barriers, not creditworthiness</p>
                  </div>
                </div>

                {/* Card 2: INSTANT */}
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border-l-6 border-l-green-500 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="text-4xl md:text-5xl font-bold text-green-600 mb-1">INSTANT</div>
                      <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">With Shelf Corp</p>
                      <p className="text-xl font-bold text-gray-900">Time-in-business</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm font-semibold mb-4">Credit-Ready solution: ready from day one</p>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p>• Established years ago with clean business history</p>
                    <p>• Apply for funding on day one with full credibility</p>
                  </div>
                </div>

                {/* Card 3: 80%+ */}
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border-l-6 border-l-[#c7a86d] hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="text-5xl md:text-6xl font-bold text-[#c7a86d] mb-1">80%+</div>
                      <svg className="w-8 h-8 text-[#c7a86d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">Approval Rate</p>
                      <p className="text-xl font-bold text-gray-900">With proper structure</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm font-semibold mb-4">Lenders approve credit-ready corporations</p>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p>• Proper structure signals credibility and reduces risk</p>
                    <p>• Improves approval odds from 5% to 80%+ dramatically</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-12 flex justify-center">
              <button className="bg-gradient-to-r from-[#c7a86d] to-[#d4b896] hover:from-[#d4b896] hover:to-[#e8d4b8] text-[#091e36] font-bold py-4 px-12 rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center gap-3 group">
                Book Your Strategy Call
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>
        {/* SECTION 3 - Credit-Ready Features - FULL PAGE WIDTH */}
        <section className="py-12 md:py-20 bg-gradient-to-b from-white via-blue-50/30 to-white">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-montserrat rounded-2xl p-8 md:p-10" style={{ background: 'linear-gradient(135deg, #091e36 0%, #0d2847 50%, #1a3a52 100%)' }}>
                Age Alone Is Not Enough — Structure Determines Approval
              </h2>
              <p className="text-xl text-gray-700 mb-6 font-semibold">
                Your corporation must be properly prepared before you apply for funding.
              </p>
              <p className="text-base text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Lenders do not just look at how old your corporation is. They review a series of credibility, compliance, and structural indicators to decide whether your application should move forward. Every Credit-Ready Shelf Corporation from WholesaleShelfCorporations.com includes a complete suite of Credit-Ready Features designed to align with lender expectations and strengthen approval potential.
              </p>
            </div>

            {/* Section Categories */}
            <div className="mb-16">
              {/* Structural Features Category */}
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[#091e36] font-montserrat">Structural Foundation</h3>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Structural Features */}
                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Professional Business Address</h4>
                        <p className="text-sm text-blue-600 font-semibold">Worth $150</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">A lender-credible address configuration that aligns with your business model and passes basic underwriting checks.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">IRS Registration & Tax ID</h4>
                        <p className="text-sm text-blue-600 font-semibold">Worth $100</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Ensures your corporation's IRS records are properly established for banking and funding.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m7-4a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">IRS & State Compliance</h4>
                        <p className="text-sm text-blue-600 font-semibold">Worth $150</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Filings, record alignment, and state-level structure reviewed for lender readiness.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Annual Report Filing</h4>
                        <p className="text-sm text-blue-600 font-semibold">Worth $150</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Public records and officer information properly configured for lender review.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">NAICS Code Alignment</h4>
                        <p className="text-sm text-blue-600 font-semibold">Worth $100</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Classification matched to lender-preferred, lower-risk industries.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Bank-Account-Ready Profile</h4>
                        <p className="text-sm text-blue-600 font-semibold">Worth $150</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Corporate structure prepared for seamless business banking setup.</p>
                  </div>
                </div>
              </div>

              {/* Credibility Features Category */}
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-100">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[#091e36] font-montserrat">Credibility & Verification</h3>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-green-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 00.948-.684l1.498-4.493a1 1 0 011.502-.684l1.498 4.493a1 1 0 00.948.684H19a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Business Phone System</h4>
                        <p className="text-sm text-green-600 font-semibold">Worth $250</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Professional phone line configured to match lender verification standards.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-green-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">411 Directory Listing</h4>
                        <p className="text-sm text-green-600 font-semibold">Worth $100</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">National directory listing for lender corporate identity validation.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-green-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Yellow Pages Listing</h4>
                        <p className="text-sm text-green-600 font-semibold">Worth $100</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Lender-verification directory reinforcing business legitimacy.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-green-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Super Pages Listing</h4>
                        <p className="text-sm text-green-600 font-semibold">Worth $100</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Used by banks and underwriters for legitimacy verification checks.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-green-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Yelp Business Listing</h4>
                        <p className="text-sm text-green-600 font-semibold">Worth $100</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Modern, publicly verifiable business listing for lender cross-reference.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-green-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Bing Search Listing</h4>
                        <p className="text-sm text-green-600 font-semibold">Worth $100</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Visibility across major search engines for corporate verification.</p>
                  </div>
                </div>
              </div>

              {/* Advisory Features Category */}
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-purple-100">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[#091e36] font-montserrat">Professional Advisory</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-purple-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Asset Protection Attorney</h4>
                        <p className="text-sm text-purple-600 font-semibold">Worth $400</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Expert guidance on entity protection, liability structure, and long-term corporate safety.</p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-md border-l-4 border-purple-500 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100 flex-shrink-0">
                        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#091e36] mb-2 text-lg">Corporate CPA Consultation</h4>
                        <p className="text-sm text-purple-600 font-semibold">Worth $350</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">Professional guidance on business structure, taxes, and corporate compliance fundamentals.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 md:p-12 bg-gradient-to-r from-[#091e36] to-[#1a3a52] rounded-3xl text-center">
              <p className="text-xl text-white font-semibold mb-4">
                These credibility and structural features are what lenders expect to see before even reviewing an application.
              </p>
              <p className="text-2xl font-bold text-[#e8d4b8]">
                This is the difference between a corporation with age... and a fully Credit-Ready Shelf Corporation.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4 - End-To-End Strategic Guidance - FULL PAGE WIDTH */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-b from-white via-blue-50/20 to-white">
          {/* Section Heading with Background */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-12 md:mb-16">
            <div className="bg-gradient-to-r from-[#c7a86d] via-[#d4b896] to-[#e8d4b8] rounded-2xl p-6 md:p-10 shadow-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-3 text-center">
                You're Not Navigating Funding Alone
              </h2>
              <p className="text-base md:text-lg text-[#1a3a52] text-center">
                End-to-end strategic guidance at every step of your funding journey
              </p>
            </div>
          </div>

          {/* Main Content - Full Width */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Intro Text */}
            <div className="max-w-4xl mx-auto text-center mb-12">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                Getting the structure right is only the first step. The next challenge is execution — applying in the right order, to the right institutions, using the right strategy.
              </p>
              <p className="text-lg md:text-xl font-semibold text-[#091e36]">
                We guide you through every step:
              </p>
            </div>

            {/* Strategic Guidance Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {/* Card 1 */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-2xl p-8 border-l-4 border-blue-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-500/10">
                      <CheckCircle className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900">Right Corporation</h3>
                </div>
                <p className="text-gray-700">Choosing the best-fit corporation from our private inventory tailored to your specific funding goals.</p>
              </div>

              {/* Card 2 */}
              <div className="bg-gradient-to-br from-green-50 to-green-50/50 rounded-2xl p-8 border-l-4 border-green-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-500/10">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-green-900">Credit Building</h3>
                </div>
                <p className="text-gray-700">Strategic corporate credit-building steps that position your business for maximum approval potential.</p>
              </div>

              {/* Card 3 */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-50/50 rounded-2xl p-8 border-l-4 border-purple-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-purple-500/10">
                      <Lock className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-purple-900">Credit Partners</h3>
                </div>
                <p className="text-gray-700">Access to optional Credit Partners with excellent personal credit to strengthen your applications.</p>
              </div>

              {/* Card 4 */}
              <div className="bg-gradient-to-br from-amber-50 to-amber-50/50 rounded-2xl p-8 border-l-4 border-amber-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-amber-500/10">
                      <Zap className="w-6 h-6 text-amber-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-amber-900">Strategic Sequencing</h3>
                </div>
                <p className="text-gray-700">Precise sequencing of applications to the right institutions in the right order for maximum success.</p>
              </div>

              {/* Card 5 */}
              <div className="bg-gradient-to-br from-red-50 to-red-50/50 rounded-2xl p-8 border-l-4 border-red-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-500/10">
                      <TrendingUp className="w-6 h-6 text-red-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-red-900">Multi-Round Funding</h3>
                </div>
                <p className="text-gray-700">Navigation through multiple rounds of funding to maximize your corporation's total funding potential.</p>
              </div>

              {/* Card 6 */}
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-50/50 rounded-2xl p-8 border-l-4 border-indigo-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-500/10">
                      <CheckCircle className="w-6 h-6 text-indigo-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-indigo-900">Maximize Potential</h3>
                </div>
                <p className="text-gray-700">Comprehensive strategy to maximize the total funding potential of your credit-ready corporation.</p>
              </div>
            </div>

            {/* Key Message Box */}
            <div className="max-w-3xl mx-auto bg-gradient-to-r from-[#091e36] to-[#1a3a52] rounded-2xl p-8 md:p-10 text-white shadow-lg mb-12">
              <p className="text-lg md:text-xl leading-relaxed">
                This end-to-end structure exists so you do not waste inquiries, do not apply in the wrong order, and do not damage your approval potential.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <Button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-bold py-4 md:py-5 px-10 md:px-16 rounded-lg text-lg md:text-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Talk to a Funding Strategist
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-100/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-tr from-[#c7a86d]/10 to-transparent rounded-full blur-3xl"></div>
        </section>

        {/* SECTION 5 - Private Inventory - MODERN MINIMALIST */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-white">
          {/* Section Heading */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-12 md:mb-16">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-4 text-center">
                Private Inventory — Kept Offline to Protect Strategic Value
              </h2>
              <p className="text-base md:text-lg text-gray-600 text-center">
                Why we limit public access to our most valuable corporations
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Inventory Benefits Grid - Minimalist */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 max-w-5xl mx-auto">
              {/* Card 1 */}
              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <Lock className="w-5 h-5 text-gray-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#091e36]">Exclusive Access</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">Only qualified buyers can view our complete inventory through a Strategy Call consultation.</p>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <Zap className="w-5 h-5 text-gray-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#091e36]">Largest Inventory</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">We maintain the most extensive collection of Credit-Ready Shelf Corporations in the United States.</p>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <CheckCircle className="w-5 h-5 text-gray-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#091e36]">Three Best-Fit Picks</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">We assign three personalized corporations tailored to your specific funding goals.</p>
              </div>

              {/* Card 4 */}
              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <TrendingUp className="w-5 h-5 text-gray-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#091e36]">Limited Availability</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">Each corporation is considered by multiple buyers. Quick decisions protect your access.</p>
              </div>
            </div>

            {/* Key Message Box - Minimalist */}
            <div className="max-w-3xl mx-auto bg-gray-50 rounded-xl p-8 md:p-10 border border-gray-200 mb-12">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-200 flex-shrink-0 mt-0.5">
                  <Lock className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <p className="text-lg md:text-xl font-semibold text-[#091e36] mb-2">
                    Why Only 3 Corporations?
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    To protect the privacy and strategic value of our inventory, we show a limited set of options at any given time. This ensures each corporation maintains its exclusivity and value for qualified buyers.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-semibold py-3 md:py-4 px-8 md:px-12 rounded-lg text-base md:text-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                View Your Best-Fit Corporations
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 6 - Funding Program Overview - MODERN MINIMALIST */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-white">
          {/* Section Heading */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-12 md:mb-16">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-4 text-center">
                The Funding Program
              </h2>
              <p className="text-base md:text-lg text-gray-600 text-center">
                80 Paydex and Multi-Round Unsecured Funding
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Program Options Grid - Minimalist */}
            <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
              {/* Option 1 */}
              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <TrendingUp className="w-5 h-5 text-gray-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#091e36]">80 Paydex First</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">Build an 80 Paydex Score with Dun & Bradstreet, then pursue unsecured business funding.</p>
              </div>

              {/* Option 2 */}
              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <Zap className="w-5 h-5 text-gray-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#091e36]">Parallel Strategy</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">Build an 80 Paydex Score and pursue funding simultaneously for maximum efficiency.</p>
              </div>

              {/* Option 3 */}
              <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <CheckCircle className="w-5 h-5 text-gray-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#091e36]">Funding Only</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">Skip the Paydex component and focus strictly on unsecured business funding rounds.</p>
              </div>
            </div>

            {/* Pricing Box - Minimalist */}
            <div className="max-w-3xl mx-auto bg-gray-50 rounded-xl p-8 md:p-10 border border-gray-200 mb-12">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-2">Standard Program Fee</p>
                  <p className="text-4xl font-bold text-[#091e36] mb-2">$3,499</p>
                  <p className="text-gray-600 text-sm">Up-front program fee</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-2">Success Fee</p>
                  <p className="text-4xl font-bold text-[#091e36] mb-2">10%</p>
                  <p className="text-gray-600 text-sm">Of total funding obtained</p>
                </div>
              </div>
              <div className="border-t border-gray-300 mt-8 pt-8">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-[#091e36]">Limited-Time Offer:</span> If you purchase a Credit-Ready Shelf Corporation from us, we may reduce or waive the $3,499 up-front fee under specific promotions.
                </p>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="max-w-3xl mx-auto bg-gray-50 border-l-4 border-gray-300 rounded-lg p-6 mb-12">
              <p className="text-gray-600 text-sm">
                The Funding Program is designed to maximize your funding potential, but no specific funding amount or approval can be guaranteed. All decisions are made by independent lenders.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-semibold py-3 md:py-4 px-8 md:px-12 rounded-lg text-base md:text-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                Learn More About the Funding Program
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 7 - Proposal Expiration Logic - MODERN MINIMALIST */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-white">
          {/* Section Heading */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-12 md:mb-16">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-4 text-center">
                Why Your Proposal May Include Limited-Time Terms
              </h2>
              <p className="text-base md:text-lg text-gray-600 text-center">
                Understanding the urgency behind special offers and favorable terms
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Offer Components Grid - Minimalist */}
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12 max-w-6xl mx-auto">
              {/* Component 1 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <DollarSign className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Special Pricing</h3>
                <p className="text-gray-600 text-sm">Exclusive rates available for limited time</p>
              </div>

              {/* Component 2 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <Gift className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Discounted Packages</h3>
                <p className="text-gray-600 text-sm">Bundle deals and package savings</p>
              </div>

              {/* Component 3 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <Star className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Favorable Add-ons</h3>
                <p className="text-gray-600 text-sm">Premium features included at no extra cost</p>
              </div>

              {/* Component 4 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <Zap className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Priority Processing</h3>
                <p className="text-gray-600 text-sm">Expedited handling and faster turnaround</p>
              </div>

              {/* Component 5 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <TrendingUp className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Fee Adjustments</h3>
                <p className="text-gray-600 text-sm">Reduced or waived Funding Program fees</p>
              </div>
            </div>

            {/* Key Message Box - Minimalist */}
            <div className="max-w-3xl mx-auto bg-gray-50 rounded-xl p-8 md:p-10 border border-gray-200 mb-12">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-200 flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <p className="text-lg md:text-xl font-semibold text-[#091e36] mb-2">
                    Limited-Time Terms
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    These offers depend on inventory levels, demand, and the specific promotions available at the time. If your proposal expires, these terms may no longer be available and in many cases, they never return.
                  </p>
                  <p className="text-[#091e36] font-semibold">
                    Taking timely action protects both your pricing and your access to preferred terms.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-semibold py-3 md:py-4 px-8 md:px-12 rounded-lg text-base md:text-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                Secure Your Proposal Today
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 8 - 100% Clean-Record Guarantee - MODERN MINIMALIST */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-white">
          {/* Section Heading */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-12 md:mb-16">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-4 text-center">
                Your Corporation Comes With a 100% Clean-Record Guarantee
              </h2>
              <p className="text-base md:text-lg text-gray-600 text-center">
                Complete peace of mind with our comprehensive protection guarantee
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Guarantee Features Grid - Minimalist */}
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12 max-w-6xl mx-auto">
              {/* Feature 1 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <CheckCircle className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Debt-Free</h3>
                <p className="text-gray-600 text-sm">100% free of all outstanding debt obligations</p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <Shield className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Judgment-Free</h3>
                <p className="text-gray-600 text-sm">No legal judgments or court orders on record</p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <Lock className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Lien-Free</h3>
                <p className="text-gray-600 text-sm">No liens or encumbrances against the corporation</p>
              </div>

              {/* Feature 4 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <FileCheck className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Tax-Clear</h3>
                <p className="text-gray-600 text-sm">No tax liens, back taxes, or IRS issues</p>
              </div>

              {/* Feature 5 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100">
                    <AlertCircle className="w-5 h-5 text-gray-700" />
                  </div>
                </div>
                <h3 className="font-semibold text-[#091e36] mb-2">Obligation-Free</h3>
                <p className="text-gray-600 text-sm">No hidden obligations or undisclosed liabilities</p>
              </div>
            </div>

            {/* Guarantee Promise Box - Minimalist */}
            <div className="max-w-3xl mx-auto bg-gray-50 rounded-xl p-8 md:p-10 border border-gray-200 mb-12">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-200 flex-shrink-0 mt-0.5">
                  <Shield className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <p className="text-lg md:text-xl font-semibold text-[#091e36] mb-2">
                    Our Replacement Guarantee
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    If anything undisclosed is ever found after purchase, we immediately replace your corporation with one of equal or greater value at no additional cost.
                  </p>
                  <p className="text-gray-600 text-sm">
                    This ensures your foundation is clean, safe, and ready for funding from day one.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-semibold py-3 md:py-4 px-8 md:px-12 rounded-lg text-base md:text-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                Get Your Clean-Record Corporation
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 9 - Primary CTA - MODERN DARK AESTHETIC */}
        <section className="relative py-12 md:py-20 overflow-hidden bg-[#0f1419]">
          {/* Decorative Background Elements - Subtle */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#c7a86d]/5 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-gray-600/5 to-transparent rounded-full blur-3xl"></div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8 font-montserrat leading-tight">
                Your Next Step: Book Your Strategy Call
              </h2>
              <p className="text-lg md:text-xl text-gray-400 mb-10 md:mb-12 leading-relaxed">
                Let our funding strategists review your goals and create a personalized roadmap to corporate credit and unsecured funding.
              </p>

              {/* What Happens During Call - Minimalist */}
              <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-3xl mx-auto">
                <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-700">
                      <CheckCircle className="w-5 h-5 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Review Your Goals</h3>
                  </div>
                  <p className="text-gray-400 text-sm">We discuss your funding objectives and timeline in detail</p>
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-700">
                      <CheckCircle className="w-5 h-5 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Confirm Best-Fit Corp</h3>
                  </div>
                  <p className="text-gray-400 text-sm">We identify the three corporations that match your needs best</p>
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-700">
                      <CheckCircle className="w-5 h-5 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Explain Your Strategy</h3>
                  </div>
                  <p className="text-gray-400 text-sm">We outline your personalized funding strategy and next steps</p>
                </div>

                <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-700">
                      <CheckCircle className="w-5 h-5 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Prepare Your Proposal</h3>
                  </div>
                  <p className="text-gray-400 text-sm">We create your proposal with pricing and a secure purchase link</p>
                </div>
              </div>

              {/* What You Receive - Minimalist */}
              <div className="bg-white/5 rounded-xl p-8 md:p-10 border border-white/10 mb-12">
                <p className="text-gray-300 text-lg">
                  <span className="text-[#c7a86d] font-semibold">After you book:</span> You receive your three best-fit corporations via email within 24 hours, along with detailed information about each option.
                </p>
              </div>

              {/* Primary CTA Button */}
              <div className="mb-8">
                <button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-bold py-4 md:py-5 px-10 md:px-16 rounded-lg text-lg md:text-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 mx-auto">
                  Book Your Strategy Call Now
                  <ArrowRight className="w-6 h-6" />
                </button>
              </div>

              {/* Availability Note */}
              <p className="text-gray-400 text-sm md:text-base text-center">
                <span className="text-[#c7a86d] font-semibold">Limited Availability:</span> Appointments are limited and fill quickly. If the calendar is full, please check again in 24-48 hours.
              </p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
