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

        {/* SECTION 1 - Why Time-In-Business Is the Real Barrier - MODERN REDESIGN */}
        <section className="relative py-8 md:py-12 overflow-hidden bg-gradient-to-b from-white via-blue-50/20 to-white">
          {/* Section Heading with Background */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-8 md:mb-10">
            <div className="bg-gradient-to-r from-[#c7a86d] via-[#d4b896] to-[#e8d4b8] rounded-2xl p-6 md:p-10 shadow-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-3 text-center">
                Why Most Entrepreneurs Are Denied Before They Even Apply
              </h2>
              <p className="text-base md:text-lg text-[#1a3a52] text-center">
                Understanding the barrier that stops 95% of new businesses from accessing meaningful funding
              </p>
            </div>
          </div>

          {/* Main Content - Full Width */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Main Content Grid - Full Width */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-8 md:mb-10">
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
                    <p className="text-xs md:text-sm font-semibold text-gray-700">Instant Credibility</p>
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


          </div>
        </section>

        {/* SECTION 2 - The Strategic Advantage - FULL PAGE WIDTH */}
        <section className="py-12 md:py-20 bg-gradient-to-b from-[#1a2332] via-[#2d3e52] to-[#f5f5f5] relative overflow-hidden w-full">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#c7a86d]/10 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#c7a86d]/5 to-transparent rounded-full blur-3xl"></div>
          
          <div className="w-full px-4 md:px-8 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Left: Content */}
              <div className="flex flex-col justify-start">
                  <h2 className="text-5xl md:text-6xl font-bold text-white mb-10 font-montserrat leading-tight">
                    A Smarter, Faster, More Strategic Path to Funding
                  </h2>
                  <div className="space-y-8">
                    <div className="flex gap-6">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-[#c7a86d]/30">
                          <Zap className="h-8 w-8 text-[#e8d4b8]" />
                        </div>
                      </div>
                      <div>
                        <p className="text-xl text-gray-100 leading-relaxed">
                          Strategic entrepreneurs do not wait years hoping banks will someday take their applications seriously.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-6">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-[#c7a86d]/30">
                          <Lock className="h-8 w-8 text-[#e8d4b8]" />
                        </div>
                      </div>
                      <div>
                        <p className="text-xl text-gray-100 leading-relaxed">
                          They use a Credit-Ready Aged Shelf Corporation - a legally formed corporation established years ago, fully structured for modern lender requirements.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-6">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-[#c7a86d]/30">
                          <TrendingUp className="h-8 w-8 text-[#e8d4b8]" />
                        </div>
                      </div>
                      <div>
                        <p className="text-xl text-gray-100 leading-relaxed">
                          The moment it transfers to you, you gain the Time-In-Business lenders require to even consider offering a meaningful unsecured credit facility.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 p-8 bg-gradient-to-r from-[#c7a86d]/20 to-[#c7a86d]/10 rounded-2xl border-l-4 border-[#e8d4b8]">
                    <p className="text-2xl font-bold text-white">
                      Age unlocks funding opportunities.
                    </p>
                    <p className="text-2xl font-bold text-white mt-3">
                      Waiting years is optional.
                    </p>
                  </div>
              </div>

              {/* Right: Visual Stats/Benefits */}
              <div className="space-y-8 flex flex-col">
                  {/* Stat Card 1 */}
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 shadow-lg border-t-4 border-red-400 hover:shadow-xl transition-shadow mt-0">
                    <div className="flex items-start gap-6 mb-6">
                      <div className="flex flex-col items-center">
                        <div className="text-5xl font-bold text-red-500 mb-2">2-3</div>
                        <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 font-semibold uppercase tracking-wide">Typical Wait</p>
                        <p className="text-xl text-gray-800 font-semibold">Years to qualify</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-base mb-3">Traditional path: waiting for business history</p>
                    <div className="space-y-2 text-sm text-gray-700">
                      <p>• Most lenders require 2-3 years of established business history</p>
                      <p>• Your growth is limited by artificial time barriers, not creditworthiness</p>
                    </div>
                  </div>

                  {/* Stat Card 2 */}
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 shadow-lg border-t-4 border-green-500 hover:shadow-xl transition-shadow">
                    <div className="flex items-start gap-6 mb-6">
                      <div className="text-5xl font-bold text-green-600">INSTANT</div>
                      <div>
                        <p className="text-sm text-gray-600 font-semibold uppercase tracking-wide">With Shelf Corp</p>
                        <p className="text-xl text-gray-800 font-semibold">Time-in-business</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-base mb-3">Credit-Ready solution: ready from day one</p>
                    <div className="space-y-2 text-sm text-gray-700">
                      <p>• Established years ago with clean business history</p>
                      <p>• Apply for funding on day one with full credibility</p>
                    </div>
                  </div>

                  {/* Stat Card 3 */}
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 shadow-lg border-t-4 border-[#c7a86d] hover:shadow-xl transition-shadow">
                    <div className="flex items-start gap-6 mb-6">
                      <div className="text-5xl font-bold text-[#c7a86d]">80%+</div>
                      <div>
                        <p className="text-sm text-gray-600 font-semibold uppercase tracking-wide">Approval Rate</p>
                        <p className="text-xl text-gray-800 font-semibold">With proper structure</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-base mb-3">Lenders approve credit-ready corporations</p>
                    <div className="space-y-2 text-sm text-gray-700">
                      <p>• Proper structure signals credibility and reduces risk</p>
                      <p>• Improves approval odds from 5% to 80%+ dramatically</p>
                    </div>
                  </div>
              </div>
            </div>

            {/* CTA Button - Full Width */}
            <div className="mt-16 text-center">
                <Button className="bg-[#c7a86d] hover:bg-[#b89850] text-[#091e36] font-bold py-5 px-16 rounded-lg text-xl shadow-lg hover:shadow-xl transition-all">
                  Book Your Strategy Call
                  <ArrowRight className="w-6 h-6 ml-3" />
                </Button>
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

        {/* SECTION 5 - Private Inventory - FULL PAGE WIDTH */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-b from-white via-amber-50/20 to-white">
          {/* Section Heading with Background */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-12 md:mb-16">
            <div className="bg-gradient-to-r from-[#c7a86d] via-[#d4b896] to-[#e8d4b8] rounded-2xl p-6 md:p-10 shadow-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-3 text-center">
                Private Inventory — Kept Offline to Protect Strategic Value
              </h2>
              <p className="text-base md:text-lg text-[#1a3a52] text-center">
                Exclusive access to the largest private inventory of Credit-Ready Shelf Corporations in the United States
              </p>
            </div>
          </div>

          {/* Main Content - Full Width */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Key Points Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-5xl mx-auto">
              {/* Card 1 */}
              <div className="bg-gradient-to-br from-amber-50 to-amber-50/50 rounded-2xl p-8 border-l-4 border-amber-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-amber-500/10">
                      <Lock className="w-6 h-6 text-amber-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-amber-900">Never Published Online</h3>
                </div>
                <p className="text-gray-700">We maintain strict privacy by keeping our inventory offline, protecting strategic value and preventing unauthorized exposure.</p>
              </div>

              {/* Card 2 */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-2xl p-8 border-l-4 border-blue-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-500/10">
                      <Zap className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900">Largest Private Inventory</h3>
                </div>
                <p className="text-gray-700">We maintain the most extensive collection of Credit-Ready Shelf Corporations in the United States for maximum selection.</p>
              </div>

              {/* Card 3 */}
              <div className="bg-gradient-to-br from-green-50 to-green-50/50 rounded-2xl p-8 border-l-4 border-green-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-500/10">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-green-900">Three Best-Fit Picks</h3>
                </div>
                <p className="text-gray-700">After your Strategy Call, we assign three personalized corporations from our inventory, tailored to your specific funding goals.</p>
              </div>

              {/* Card 4 */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-50/50 rounded-2xl p-8 border-l-4 border-purple-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-purple-500/10">
                      <TrendingUp className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-purple-900">Limited Availability</h3>
                </div>
                <p className="text-gray-700">Each corporation is considered by multiple qualified buyers. Quick decisions protect your access to preferred corporations.</p>
              </div>
            </div>

            {/* Key Message Box */}
            <div className="max-w-3xl mx-auto bg-gradient-to-r from-[#091e36] to-[#1a3a52] rounded-2xl p-8 md:p-10 text-white shadow-lg mb-12">
              <div className="flex items-start gap-4">
                <Lock className="w-8 h-8 text-[#c7a86d] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-lg md:text-xl font-semibold mb-3">
                    Why Only 3 Corporations?
                  </p>
                  <p className="text-gray-200 leading-relaxed">
                    To protect the privacy and strategic value of our inventory, we show a limited set of options at any given time. This ensures each corporation maintains its exclusivity and value for qualified buyers.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <Button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-bold py-4 md:py-5 px-10 md:px-16 rounded-lg text-lg md:text-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                View Your Best-Fit Corporations
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-amber-100/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-tr from-[#c7a86d]/10 to-transparent rounded-full blur-3xl"></div>
        </section>

        {/* SECTION 6 - Funding Program Overview - FULL PAGE WIDTH */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-b from-white via-blue-50/20 to-white">
          {/* Section Heading with Background */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-12 md:mb-16">
            <div className="bg-gradient-to-r from-[#c7a86d] via-[#d4b896] to-[#e8d4b8] rounded-2xl p-6 md:p-10 shadow-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-3 text-center">
                The Funding Program — 80 Paydex and Multi-Round Unsecured Funding
              </h2>
              <p className="text-base md:text-lg text-[#1a3a52] text-center">
                A structured program to build corporate credit and pursue unsecured business funding in multiple rounds
              </p>
            </div>
          </div>

          {/* Main Content - Full Width */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Program Options Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
              {/* Option 1 */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-2xl p-8 border-l-4 border-blue-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-500/10">
                      <TrendingUp className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900">80 Paydex First</h3>
                </div>
                <p className="text-gray-700">Build an 80 Paydex Score with Dun & Bradstreet, then pursue unsecured business funding.</p>
              </div>

              {/* Option 2 */}
              <div className="bg-gradient-to-br from-green-50 to-green-50/50 rounded-2xl p-8 border-l-4 border-green-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-500/10">
                      <Zap className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-green-900">Parallel Strategy</h3>
                </div>
                <p className="text-gray-700">Build an 80 Paydex Score and pursue funding simultaneously for maximum efficiency.</p>
              </div>

              {/* Option 3 */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-50/50 rounded-2xl p-8 border-l-4 border-purple-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-purple-500/10">
                      <CheckCircle className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-purple-900">Funding Only</h3>
                </div>
                <p className="text-gray-700">Skip the Paydex component and focus strictly on unsecured business funding rounds.</p>
              </div>
            </div>

            {/* Pricing Box */}
            <div className="max-w-3xl mx-auto bg-gradient-to-r from-[#091e36] to-[#1a3a52] rounded-2xl p-8 md:p-10 text-white shadow-lg mb-12">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-sm uppercase tracking-wide text-[#c7a86d] font-semibold mb-2">Standard Program Fee</p>
                  <p className="text-4xl font-bold mb-4">$3,499</p>
                  <p className="text-gray-300 text-sm">Up-front program fee</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-[#c7a86d] font-semibold mb-2">Success Fee</p>
                  <p className="text-4xl font-bold mb-4">10%</p>
                  <p className="text-gray-300 text-sm">Of total funding obtained</p>
                </div>
              </div>
              <div className="border-t border-gray-600 mt-8 pt-8">
                <p className="text-sm text-gray-300 italic">
                  <span className="text-[#c7a86d] font-semibold">Limited-Time Offer:</span> If you purchase a Credit-Ready Shelf Corporation from us, we may reduce or waive the $3,499 up-front fee under specific promotions.
                </p>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="max-w-3xl mx-auto bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 mb-12">
              <p className="text-gray-700 text-sm italic">
                The Funding Program is designed to maximize your funding potential, but no specific funding amount or approval can be guaranteed. All decisions are made by independent lenders.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <Button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-bold py-4 md:py-5 px-10 md:px-16 rounded-lg text-lg md:text-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Learn More About the Funding Program
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-100/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-tr from-[#c7a86d]/10 to-transparent rounded-full blur-3xl"></div>
        </section>

        {/* SECTION 7 - Proposal Expiration Logic - FULL PAGE WIDTH */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-b from-white via-red-50/20 to-white">
          {/* Section Heading with Background */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-12 md:mb-16">
            <div className="bg-gradient-to-r from-[#c7a86d] via-[#d4b896] to-[#e8d4b8] rounded-2xl p-6 md:p-10 shadow-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-3 text-center">
                Why Your Proposal May Include Limited-Time Terms
              </h2>
              <p className="text-base md:text-lg text-[#1a3a52] text-center">
                Understanding the urgency behind special offers and favorable terms
              </p>
            </div>
          </div>

          {/* Main Content - Full Width */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Offer Components Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12 max-w-6xl mx-auto">
              {/* Component 1 */}
              <div className="bg-gradient-to-br from-amber-50 to-amber-50/50 rounded-2xl p-6 border-l-4 border-amber-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-amber-500/10">
                    <DollarSign className="w-6 h-6 text-amber-600" />
                  </div>
                </div>
                <h3 className="font-bold text-amber-900 mb-2">Special Pricing</h3>
                <p className="text-gray-700 text-sm">Exclusive rates available for limited time</p>
              </div>

              {/* Component 2 */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-2xl p-6 border-l-4 border-blue-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-500/10">
                    <Gift className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <h3 className="font-bold text-blue-900 mb-2">Discounted Packages</h3>
                <p className="text-gray-700 text-sm">Bundle deals and package savings</p>
              </div>

              {/* Component 3 */}
              <div className="bg-gradient-to-br from-green-50 to-green-50/50 rounded-2xl p-6 border-l-4 border-green-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-500/10">
                    <Star className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <h3 className="font-bold text-green-900 mb-2">Favorable Add-ons</h3>
                <p className="text-gray-700 text-sm">Premium features included at no extra cost</p>
              </div>

              {/* Component 4 */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-50/50 rounded-2xl p-6 border-l-4 border-purple-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-purple-500/10">
                    <Zap className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
                <h3 className="font-bold text-purple-900 mb-2">Priority Processing</h3>
                <p className="text-gray-700 text-sm">Expedited handling and faster turnaround</p>
              </div>

              {/* Component 5 */}
              <div className="bg-gradient-to-br from-red-50 to-red-50/50 rounded-2xl p-6 border-l-4 border-red-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-500/10">
                    <TrendingUp className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <h3 className="font-bold text-red-900 mb-2">Fee Adjustments</h3>
                <p className="text-gray-700 text-sm">Reduced or waived Funding Program fees</p>
              </div>
            </div>

            {/* Key Message Box */}
            <div className="max-w-3xl mx-auto bg-gradient-to-r from-[#091e36] to-[#1a3a52] rounded-2xl p-8 md:p-10 text-white shadow-lg mb-12">
              <div className="flex items-start gap-4">
                <Clock className="w-8 h-8 text-[#c7a86d] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-lg md:text-xl font-semibold mb-3">
                    Limited-Time Terms
                  </p>
                  <p className="text-gray-200 leading-relaxed mb-4">
                    These offers depend on inventory levels, demand, and the specific promotions available at the time. If your proposal expires, these terms may no longer be available — and in many cases, they never return.
                  </p>
                  <p className="text-[#c7a86d] font-semibold text-lg">
                    Taking timely action protects both your pricing and your access to preferred terms.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <Button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-bold py-4 md:py-5 px-10 md:px-16 rounded-lg text-lg md:text-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Secure Your Proposal Today
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-red-100/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-tr from-[#c7a86d]/10 to-transparent rounded-full blur-3xl"></div>
        </section>

        {/* SECTION 8 - 100% Clean-Record Guarantee - FULL PAGE WIDTH */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-b from-white via-green-50/20 to-white">
          {/* Section Heading with Background */}
          <div className="w-full px-4 md:px-8 lg:px-12 mb-12 md:mb-16">
            <div className="bg-gradient-to-r from-[#c7a86d] via-[#d4b896] to-[#e8d4b8] rounded-2xl p-6 md:p-10 shadow-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#091e36] font-montserrat mb-3 text-center">
                Your Corporation Comes With a 100% Clean-Record Guarantee
              </h2>
              <p className="text-base md:text-lg text-[#1a3a52] text-center">
                Complete peace of mind with our comprehensive protection guarantee
              </p>
            </div>
          </div>

          {/* Main Content - Full Width */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Guarantee Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12 max-w-6xl mx-auto">
              {/* Feature 1 */}
              <div className="bg-gradient-to-br from-green-50 to-green-50/50 rounded-2xl p-6 border-l-4 border-green-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-500/10">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <h3 className="font-bold text-green-900 mb-2">Debt-Free</h3>
                <p className="text-gray-700 text-sm">100% free of all outstanding debt obligations</p>
              </div>

              {/* Feature 2 */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-2xl p-6 border-l-4 border-blue-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-500/10">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <h3 className="font-bold text-blue-900 mb-2">Judgment-Free</h3>
                <p className="text-gray-700 text-sm">No legal judgments or court orders on record</p>
              </div>

              {/* Feature 3 */}
              <div className="bg-gradient-to-br from-amber-50 to-amber-50/50 rounded-2xl p-6 border-l-4 border-amber-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-amber-500/10">
                    <Lock className="w-6 h-6 text-amber-600" />
                  </div>
                </div>
                <h3 className="font-bold text-amber-900 mb-2">Lien-Free</h3>
                <p className="text-gray-700 text-sm">No liens or encumbrances against the corporation</p>
              </div>

              {/* Feature 4 */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-50/50 rounded-2xl p-6 border-l-4 border-purple-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-purple-500/10">
                    <FileCheck className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
                <h3 className="font-bold text-purple-900 mb-2">Tax-Clear</h3>
                <p className="text-gray-700 text-sm">No tax liens, back taxes, or IRS issues</p>
              </div>

              {/* Feature 5 */}
              <div className="bg-gradient-to-br from-red-50 to-red-50/50 rounded-2xl p-6 border-l-4 border-red-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-500/10">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <h3 className="font-bold text-red-900 mb-2">Obligation-Free</h3>
                <p className="text-gray-700 text-sm">No hidden obligations or undisclosed liabilities</p>
              </div>
            </div>

            {/* Guarantee Promise Box */}
            <div className="max-w-3xl mx-auto bg-gradient-to-r from-[#091e36] to-[#1a3a52] rounded-2xl p-8 md:p-10 text-white shadow-lg mb-12">
              <div className="flex items-start gap-4">
                <Shield className="w-8 h-8 text-[#c7a86d] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-lg md:text-xl font-semibold mb-3">
                    Our Replacement Guarantee
                  </p>
                  <p className="text-gray-200 leading-relaxed mb-4">
                    If anything undisclosed is ever found after purchase, we immediately replace your corporation with one of equal or greater value at no additional cost.
                  </p>
                  <p className="text-gray-300 text-sm italic">
                    This ensures your foundation is clean, safe, and ready for funding from day one.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <Button className="bg-[#c7a86d] hover:bg-[#d4b896] text-[#091e36] font-bold py-4 md:py-5 px-10 md:px-16 rounded-lg text-lg md:text-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Get Your Clean-Record Corporation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-green-100/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-tr from-[#c7a86d]/10 to-transparent rounded-full blur-3xl"></div>
        </section>

        {/* SECTION 9 - Primary CTA - FULL PAGE WIDTH */}
        <section className="relative py-12 md:py-20 overflow-hidden bg-gradient-to-b from-[#091e36] via-[#1a3a52] to-[#0d1f2d]">
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#c7a86d]/10 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-500/5 to-transparent rounded-full blur-3xl"></div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8 font-montserrat leading-tight">
                Your Next Step: Book Your Strategy Call
              </h2>
              <p className="text-lg md:text-xl text-gray-300 mb-10 md:mb-12 leading-relaxed">
                Let our funding strategists review your goals and create a personalized roadmap to corporate credit and unsecured funding.
              </p>

              {/* What Happens During Call */}
              <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-3xl mx-auto">
                <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#c7a86d]/30 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-[#c7a86d]/20">
                      <CheckCircle className="w-5 h-5 text-[#c7a86d]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Review Your Goals</h3>
                  </div>
                  <p className="text-gray-300 text-sm">We discuss your funding objectives and timeline in detail</p>
                </div>

                <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#c7a86d]/30 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-[#c7a86d]/20">
                      <CheckCircle className="w-5 h-5 text-[#c7a86d]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Confirm Best-Fit Corp</h3>
                  </div>
                  <p className="text-gray-300 text-sm">We identify the three corporations that match your needs best</p>
                </div>

                <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#c7a86d]/30 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-[#c7a86d]/20">
                      <CheckCircle className="w-5 h-5 text-[#c7a86d]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Explain Your Strategy</h3>
                  </div>
                  <p className="text-gray-300 text-sm">We outline your personalized funding strategy and next steps</p>
                </div>

                <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#c7a86d]/30 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-[#c7a86d]/20">
                      <CheckCircle className="w-5 h-5 text-[#c7a86d]" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Prepare Your Proposal</h3>
                  </div>
                  <p className="text-gray-300 text-sm">We create your proposal with pricing and a secure purchase link</p>
                </div>
              </div>

              {/* What You Receive */}
              <div className="bg-gradient-to-r from-[#c7a86d]/10 to-[#d4b896]/10 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-[#c7a86d]/20 mb-12">
                <p className="text-gray-200 text-lg mb-4">
                  <span className="text-[#c7a86d] font-semibold">After you book:</span> You receive your three best-fit corporations via email within 24 hours, along with detailed information about each option.
                </p>
              </div>

              {/* Primary CTA Button */}
              <div className="mb-8">
                <Button className="bg-gradient-to-r from-[#c7a86d] to-[#d4b896] hover:from-[#d4b896] hover:to-[#e8d4b8] text-[#091e36] font-bold py-5 md:py-6 px-12 md:px-20 rounded-lg text-lg md:text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300">
                  Book Your Strategy Call Now
                  <ArrowRight className="w-6 h-6 ml-3" />
                </Button>
              </div>

              {/* Availability Note */}
              <p className="text-gray-400 text-sm md:text-base">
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
