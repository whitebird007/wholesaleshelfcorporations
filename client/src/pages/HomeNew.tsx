import { Button } from "@/components/ui/button";
import Hero from "@/components/Hero";
import DenialBarrierChart from "@/components/DenialBarrierChart";
import { ChevronDown, ArrowRight, TrendingUp, Lock, Zap, CheckCircle, XCircle } from "lucide-react";
import Footer from "@/components/Footer";

export default function HomeNew() {

  return (
    <div className="flex flex-col">
      <main className="flex-1">
        {/* HERO SECTION - includes trust badges */}
        <Hero />

        {/* SECTION 1 - Why Time-In-Business Is the Real Barrier - MODERN REDESIGN */}
        <section className="relative py-16 md:py-24 overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8f9fb 0%, #f0f4f8 100%)' }}>
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#c7a86d]/5 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-100/10 to-transparent rounded-full blur-3xl"></div>

          <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
            {/* Section Header */}
            <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#091e36] font-montserrat mb-6 leading-tight">
                Why Most Entrepreneurs Are Denied
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                The barrier isn't your business potential—it's the artificial time requirement that stops 95% of new entrepreneurs before they even apply.
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: Modern Statistics Display */}
              <div className="space-y-8">
                {/* Stat 1 - Denial Rate */}
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100/50">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-red-100 to-red-50">
                        <span className="text-3xl font-bold text-red-600">95%</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-[#091e36] mb-2">Denial Rate</h3>
                      <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                        New businesses face a 95% rejection rate when applying for unsecured credit—not because of poor business ideas, but because of missing time-in-business.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stat 2 - Time Requirement */}
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100/50">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-50">
                        <span className="text-3xl font-bold text-orange-600">2-3</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-[#091e36] mb-2">Years Required</h3>
                      <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                        Most lenders won't even review applications from businesses with less than 2-3 years of documented history, regardless of profitability.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stat 3 - The Catch */}
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100/50">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-50">
                        <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4v2m0 4v2M6.343 3.665c-.256-.256-.256-.671 0-.927l.707-.707c.256-.256.671-.256.927 0l14.142 14.142c.256.256.256.671 0 .927l-.707.707c-.256.256-.671.256-.927 0L6.343 3.665z" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-[#091e36] mb-2">The Catch-22</h3>
                      <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                        You can't grow without funding, but you can't get funding without years of history. This artificial barrier keeps promising entrepreneurs stuck.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Solution Highlight */}
              <div className="relative">
                {/* Main Solution Card */}
                <div className="bg-gradient-to-br from-[#091e36] to-[#0d2847] rounded-3xl p-10 md:p-12 shadow-2xl relative overflow-hidden">
                  {/* Accent decoration */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#c7a86d]/20 to-transparent rounded-full blur-2xl"></div>
                  
                  <div className="relative z-10">
                    <div className="inline-block bg-gradient-to-r from-[#c7a86d] to-[#d4b896] rounded-full px-4 py-2 mb-6">
                      <span className="text-sm font-bold text-white">✨ The Solution</span>
                    </div>
                    
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                      Age Unlocks Funding
                    </h3>
                    
                    <p className="text-lg text-white/90 mb-8 leading-relaxed">
                      A Credit-Ready Aged Shelf Corporation was established years ago with clean business history. When you acquire it, you instantly gain the time-in-business lenders require.
                    </p>

                    {/* Key Benefits */}
                    <div className="space-y-4 mb-10">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                          <svg className="w-5 h-5 text-[#c7a86d]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-white/90">Apply for funding on day one with full credibility</p>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                          <svg className="w-5 h-5 text-[#c7a86d]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-white/90">Improve approval odds from 5% to 80%+</p>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                          <svg className="w-5 h-5 text-[#c7a86d]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-white/90">Skip the 2-3 year waiting period entirely</p>
                      </div>
                    </div>

                    {/* CTA */}
                    <Button 
                      className="w-full bg-gradient-to-r from-[#c7a86d] to-[#d4b896] hover:from-[#b89850] hover:to-[#c7a86d] text-[#091e36] font-bold py-4 rounded-xl flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Discover Your Shelf Corp
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </div>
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
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 shadow-lg border-t-4 border-red-400 hover:shadow-xl transition-shadow mt-0 text-center">
                    <div className="flex flex-col items-center mb-6">
                      <div className="flex flex-col items-center">
                        <div className="text-5xl font-bold text-red-500 mb-2">2-3</div>
                        <svg className="w-8 h-8 text-red-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 shadow-lg border-t-4 border-green-500 hover:shadow-xl transition-shadow text-center">
                    <div className="flex flex-col items-center mb-6">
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
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 shadow-lg border-t-4 border-[#c7a86d] hover:shadow-xl transition-shadow text-center">
                    <div className="flex flex-col items-center mb-6">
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
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 mb-6">
                  <CheckCircle className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-[#091e36] mb-3">Structural Foundation</h3>
                <p className="text-gray-600 leading-relaxed">
                  Proper business structure signals credibility to lenders and reduces perceived risk significantly.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-green-100 mb-6">
                  <CheckCircle className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-[#091e36] mb-3">Clean Business History</h3>
                <p className="text-gray-600 leading-relaxed">
                  Years of documented, clean business history without any red flags or compliance issues.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-amber-100 mb-6">
                  <CheckCircle className="w-7 h-7 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-[#091e36] mb-3">Lender-Ready Documentation</h3>
                <p className="text-gray-600 leading-relaxed">
                  Complete documentation and compliance records that meet modern lender requirements.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-purple-100 mb-6">
                  <CheckCircle className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-[#091e36] mb-3">Instant Credibility</h3>
                <p className="text-gray-600 leading-relaxed">
                  Immediate business credibility that would take years to build from scratch.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-100 mb-6">
                  <CheckCircle className="w-7 h-7 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-[#091e36] mb-3">Funding Readiness</h3>
                <p className="text-gray-600 leading-relaxed">
                  Positioned to apply for unsecured credit facilities immediately upon acquisition.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-teal-100 mb-6">
                  <CheckCircle className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-[#091e36] mb-3">Approval Advantage</h3>
                <p className="text-gray-600 leading-relaxed">
                  Dramatically improved approval odds compared to brand new businesses.
                </p>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 text-center">
              <Button className="bg-[#c7a86d] hover:bg-[#b89850] text-[#091e36] font-bold py-5 px-16 rounded-lg text-xl shadow-lg hover:shadow-xl transition-all">
                Get Your Credit-Ready Corporation
                <ArrowRight className="w-6 h-6 ml-3" />
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION 4 - Why Your Proposal May Include Limited Time Terms */}
        <section className="py-12 md:py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-[#091e36] mb-8 text-center">
                Why Your Proposal May Include Limited Time Terms
              </h2>
              
              <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  When you receive a proposal for a Credit-Ready Aged Shelf Corporation, you may notice it includes limited-time terms. This is intentional and strategic.
                </p>

                <div className="space-y-6">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#c7a86d]/20 text-[#c7a86d] font-bold">1</div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#091e36] mb-2">Scarcity Creates Action</h3>
                      <p className="text-gray-600">Limited availability encourages qualified entrepreneurs to make decisions quickly rather than indefinitely delaying.</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#c7a86d]/20 text-[#c7a86d] font-bold">2</div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#091e36] mb-2">Quality Matching</h3>
                      <p className="text-gray-600">Time constraints help ensure that only serious, committed entrepreneurs acquire these premium corporations.</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#c7a86d]/20 text-[#c7a86d] font-bold">3</div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#091e36] mb-2">Inventory Management</h3>
                      <p className="text-gray-600">Limited terms help us manage our portfolio of aged corporations and match them with the right entrepreneurs at the right time.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
                  <p className="text-blue-900 font-semibold">
                    💡 Pro Tip: If you're interested in a specific corporation, move quickly. These premium aged corporations with clean histories are in high demand among strategic entrepreneurs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 - The Funding Program - 20 Puzzles and Multi-Tiered Unsecured Funding */}
        <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-[#091e36] mb-8 text-center">
                The Funding Program — 20 Puzzles and Multi-Tiered Unsecured Funding
              </h2>
              
              <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200">
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  Once you have your Credit-Ready Aged Shelf Corporation, you're positioned to access our comprehensive funding program designed specifically for entrepreneurs like you.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-xl p-6 border border-blue-200">
                    <h3 className="text-xl font-bold text-blue-900 mb-3">20 Puzzles Framework</h3>
                    <p className="text-blue-800">
                      Our strategic framework helps you navigate the 20 key elements lenders evaluate, ensuring your corporation checks every box for approval.
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-green-50/50 rounded-xl p-6 border border-green-200">
                    <h3 className="text-xl font-bold text-green-900 mb-3">Multi-Tiered Funding</h3>
                    <p className="text-green-800">
                      Access multiple funding tiers starting from day one, with the ability to scale as your business grows and your credit profile strengthens.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-[#c7a86d]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-700"><span className="font-semibold">Tier 1:</span> Initial unsecured credit facility up to $50,000</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-[#c7a86d]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-700"><span className="font-semibold">Tier 2:</span> Expanded facilities up to $250,000 after 6 months</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0 mt-1">
                      <svg className="w-5 h-5 text-[#c7a86d]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-700"><span className="font-semibold">Tier 3:</span> Premium access up to $750,000+ after 12 months</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 - Private Inventory — Kept Offline to Protect Strategic Value */}
        <section className="py-12 md:py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-[#091e36] mb-8 text-center">
                Private Inventory — Kept Offline to Protect Strategic Value
              </h2>
              
              <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200">
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  Our most premium aged corporations are not listed publicly. Here's why this matters to you:
                </p>

                <div className="space-y-6">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <Lock className="w-6 h-6 text-[#c7a86d] flex-shrink-0 mt-1" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#091e36] mb-2">Exclusivity</h3>
                      <p className="text-gray-600">By keeping our best corporations private, we ensure they reach only serious, qualified entrepreneurs—not competitors or tire-kickers.</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <Lock className="w-6 h-6 text-[#c7a86d] flex-shrink-0 mt-1" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#091e36] mb-2">Strategic Value Protection</h3>
                      <p className="text-gray-600">Public listings can dilute the strategic advantage. Our private inventory maintains the premium positioning these corporations deserve.</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <Lock className="w-6 h-6 text-[#c7a86d] flex-shrink-0 mt-1" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#091e36] mb-2">Personalized Matching</h3>
                      <p className="text-gray-600">We match you with the corporation that best fits your specific business goals and funding needs—not just what's available online.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-amber-50 rounded-xl border border-amber-200">
                  <p className="text-amber-900 font-semibold">
                    🔒 This is why we recommend booking a strategy call. Our team can discuss your specific needs and introduce you to corporations that aren't publicly available.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - You're Not Navigating Funding Alone */}
        <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-[#091e36] mb-8 text-center">
                You're Not Navigating Funding Alone
              </h2>
              
              <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200">
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  Beyond providing you with a Credit-Ready Aged Shelf Corporation, we guide you through every step of the funding journey.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#c7a86d]/20 text-[#c7a86d]">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#091e36]">Strategy Consultation</h3>
                        <p className="text-gray-600 text-sm">Personalized guidance on which corporation best matches your goals</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#c7a86d]/20 text-[#c7a86d]">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#091e36]">Acquisition Support</h3>
                        <p className="text-gray-600 text-sm">Smooth transfer process with complete documentation</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#c7a86d]/20 text-[#c7a86d]">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#091e36]">Funding Roadmap</h3>
                        <p className="text-gray-600 text-sm">Clear pathway to accessing credit facilities and scaling funding</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#c7a86d]/20 text-[#c7a86d]">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#091e36]">Ongoing Support</h3>
                        <p className="text-gray-600 text-sm">Continuous guidance as you navigate lender relationships</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#c7a86d]/20 text-[#c7a86d]">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#091e36]">Lender Connections</h3>
                        <p className="text-gray-600 text-sm">Direct introductions to lenders who work with aged corporations</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#c7a86d]/20 text-[#c7a86d]">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#091e36]">Success Tracking</h3>
                        <p className="text-gray-600 text-sm">Monitoring your progress and celebrating your funding wins</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8 - Your Next Step: Book Your Strategy Call */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#091e36]">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-montserrat">
                Your Next Step: Book Your Strategy Call
              </h2>
              
              <p className="text-xl text-white/90 mb-12 leading-relaxed">
                Ready to stop waiting and start accessing meaningful funding? Let's discuss which Credit-Ready Aged Shelf Corporation is the perfect fit for your business.
              </p>

              <div className="space-y-4 mb-12">
                <div className="flex items-center justify-center gap-3 text-white/80">
                  <CheckCircle className="w-5 h-5 text-[#c7a86d]" />
                  <span>No cost. No pressure. Just honest guidance.</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-white/80">
                  <CheckCircle className="w-5 h-5 text-[#c7a86d]" />
                  <span>We'll show you your 3 best-fit options.</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-white/80">
                  <CheckCircle className="w-5 h-5 text-[#c7a86d]" />
                  <span>Move forward only if it makes sense for you.</span>
                </div>
              </div>

              <Button 
                className="w-full md:w-auto bg-gradient-to-r from-[#c7a86d] to-[#d4b896] hover:from-[#b89850] hover:to-[#c7a86d] text-[#091e36] font-bold py-6 px-12 rounded-xl flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Book Your Strategy Call
                <ArrowRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
