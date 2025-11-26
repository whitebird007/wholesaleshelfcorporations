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
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left: Content */}
              <div>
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
              <div className="space-y-8">
                  {/* Stat Card 1 */}
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 shadow-lg border-t-4 border-red-400 hover:shadow-xl transition-shadow">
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
                    <p className="text-gray-600 text-base">Traditional path: waiting for business history</p>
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
                    <p className="text-gray-600 text-base">Credit-Ready solution: ready from day one</p>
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
                    <p className="text-gray-600 text-base">Lenders approve credit-ready corporations</p>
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
        <section className="py-8 md:py-12 bg-white">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#091e36] mb-4 font-montserrat">
                Age Alone Is Not Enough — Structure Determines Approval
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Your corporation must be properly prepared before you apply for funding.
              </p>
              <p className="text-base text-gray-600 max-w-3xl mx-auto">
                Lenders do not just look at how old your corporation is. They review a series of credibility, compliance, and structural indicators to decide whether your application should move forward. Every Credit-Ready Shelf Corporation from WholesaleShelfCorporations.com includes a complete suite of Credit-Ready Features designed to align with lender expectations and strengthen approval potential.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Structural Features */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">Professional Business Address Structure</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $150</p>
                <p className="text-gray-600">A lender-credible address configuration that aligns with your business model and passes basic underwriting checks.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">IRS Company Registration — Tax ID / EIN Setup</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $100</p>
                <p className="text-gray-600">Ensures your corporation's IRS records are properly established for banking and funding.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">IRS & State Compliance Setup</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $150</p>
                <p className="text-gray-600">Filings, record alignment, and state-level structure reviewed so the entity is ready for lender review.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">1st Annual Report / Secretary of State Update</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $150</p>
                <p className="text-gray-600">Ensures your corporation's public records and officer information are properly configured.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">NAICS Code Alignment — Low-Risk Category</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $100</p>
                <p className="text-gray-600">Your NAICS classification is intentionally selected to match lender-preferred, lower-risk industries.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">Bank-Account-Ready Corporate Profile</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $150</p>
                <p className="text-gray-600">Your corporate structure is prepared so you can open a business bank account without unnecessary friction.</p>
              </div>

              {/* Credibility Features */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">Lender-Compliant Business Phone System Setup</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $250</p>
                <p className="text-gray-600">A dedicated, professional business phone line configured to match lender verification standards.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">411 Directory Listing</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $100</p>
                <p className="text-gray-600">Your business phone number listed in the national 411 directory so lenders can validate your corporate identity.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">Yellow Pages Listing</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $100</p>
                <p className="text-gray-600">Lender-verification directory listing that reinforces legitimacy.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">Super Pages Listing</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $100</p>
                <p className="text-gray-600">Still used by many banks and underwriters for basic legitimacy checks — lenders want to see it.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">Yelp.com Business Listing</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $100</p>
                <p className="text-gray-600">A modern, publicly verifiable business listing lenders can cross-reference.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">Bing Search Engine Listing</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $100</p>
                <p className="text-gray-600">Ensures your corporation is visible and verifiable across major search engines.</p>
              </div>

              {/* Advisory Features */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">Consultation With Asset Protection Attorney</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $400</p>
                <p className="text-gray-600">Initial guidance on entity protection, liability structure, and long-term safety.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-4 text-lg">Consultation With Corporate CPA</h4>
                <p className="text-sm text-gray-700 mb-2">Worth $350</p>
                <p className="text-gray-600">Professional consultation covering business structure, taxes, and corporate compliance fundamentals.</p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg text-gray-700 font-semibold">
                These credibility and structural features are what lenders expect to see before even reviewing an application.
              </p>
              <p className="text-lg text-gray-700 font-semibold mt-4">
                This is the difference between a corporation with age... and a fully Credit-Ready Shelf Corporation.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4 - End-To-End Strategic Guidance - FULL PAGE WIDTH */}
        <section className="py-8 md:py-12 bg-[#f3f3f3]">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
                You're Not Navigating Funding Alone
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                <p>
                  Getting the structure right is only the first step. The next challenge is execution — applying in the right order, to the right institutions, using the right strategy.
                </p>
                <p className="font-semibold text-[#091e36]">
                  We guide you through every step:
                </p>
                <ul className="text-left space-y-2 text-gray-700">
                  <li>• Choosing the right corporation</li>
                  <li>• Corporate credit-building steps</li>
                  <li>• Access to optional Credit Partners with excellent personal credit</li>
                  <li>• Strategic sequencing of applications</li>
                  <li>• Navigating multiple rounds of funding</li>
                  <li>• Maximizing the funding potential of your corporation</li>
                </ul>
                <p>
                  This end-to-end structure exists so you do not waste inquiries, do not apply in the wrong order, and do not damage your approval potential.
                </p>
              </div>
              <div className="mt-12">
                <Button className="bg-[#c7a86d] hover:bg-[#b89850] text-[#091e36] font-bold py-3 px-8 rounded-lg text-lg">
                  Talk to a Funding Strategist
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 - Private Inventory - FULL PAGE WIDTH */}
        <section className="py-8 md:py-12 bg-white">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
                Private Inventory — Kept Offline to Protect Strategic Value
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                <p>
                  We maintain the largest private inventory of Credit-Ready Shelf Corporations in the United States.
                </p>
                <p>
                  We never publish our inventory online. This protects the strategic value and prevents exposure.
                </p>
                <p>
                  When you book your Strategy Call, we temporarily assign three best-fit corporations to you, pulled from our private inventory.
                </p>
                <p>
                  These specific corporations may also be considered by other qualified buyers, because we cannot expose hundreds of corporations at once.
                </p>
                <p>
                  This is why delaying a decision can result in losing your preferred corporation to another buyer — it's a natural consequence of how private inventories work, not artificial urgency.
                </p>
              </div>
              <div className="mt-8 bg-gray-100 p-6 rounded-lg">
                <h4 className="font-bold text-[#091e36] mb-3 text-lg">Why only 3 corporations?</h4>
                <p className="text-gray-700">
                  To protect the privacy and strategic value of the inventory, we show a limited set of options at any given time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 - Funding Program Overview - FULL PAGE WIDTH */}
        <section className="py-8 md:py-12 bg-[#f3f3f3]">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-[#091e36] mb-4 font-montserrat">
                The Funding Program — 80 Paydex and Multi-Round Unsecured Funding
              </h2>
              <p className="text-xl text-gray-700 mb-8">
                A structured program that helps you build corporate credit and pursue unsecured business funding in multiple rounds.
              </p>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                <p>
                  In addition to providing Credit-Ready Shelf Corporations, we also offer a separate Funding Program designed to help you:
                </p>
                <ol className="text-left space-y-2 font-semibold text-[#091e36]">
                  <li>1. Build an 80 Paydex Score with Dun & Bradstreet, and</li>
                  <li>2. Pursue unsecured business funding through a structured sequence of multiple funding rounds.</li>
                </ol>
                <p>
                  The Funding Program can be used in three ways:
                </p>
                <ul className="text-left space-y-2 text-gray-700">
                  <li>• Build an 80 Paydex Score first, then pursue funding</li>
                  <li>• Build an 80 Paydex Score and pursue funding at the same time</li>
                  <li>• Skip the 80 Paydex component and focus strictly on unsecured business funding</li>
                </ul>
                <div className="bg-white p-6 rounded-lg border-l-4 border-[#c7a86d]">
                  <p className="font-bold text-[#091e36] mb-2">Pricing:</p>
                  <p className="text-gray-700 mb-2">Standard Funding Program Fee: $3,499</p>
                  <p className="text-gray-700 mb-4">Plus: 10% of the total funding obtained through the program</p>
                  <p className="text-gray-700 italic">
                    If you purchase a Credit-Ready Shelf Corporation from us, we may reduce or waive the $3,499 up-front fee under specific limited-time promotions. Your advisor will tell you what options are available when you speak with them.
                  </p>
                </div>
                <p className="text-sm text-gray-600 italic">
                  The Funding Program is designed to maximize your funding potential, but no specific funding amount or approval can be guaranteed. All decisions are made by independent lenders.
                </p>
              </div>
              <div className="mt-12">
                <Button className="bg-[#c7a86d] hover:bg-[#b89850] text-[#091e36] font-bold py-3 px-8 rounded-lg text-lg">
                  Learn More About the Funding Program
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - Proposal Expiration Logic - FULL PAGE WIDTH */}
        <section className="py-8 md:py-12 bg-white">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
                Why Your Proposal May Include Limited-Time Terms
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                <p>
                  When your advisor sends your written proposal, it may include:
                </p>
                <ul className="text-left space-y-2 text-gray-700">
                  <li>• Special pricing</li>
                  <li>• Discounted packages</li>
                  <li>• Favorable add-ons</li>
                  <li>• Priority processing</li>
                  <li>• Possible adjustments to the Funding Program up-front fee (for qualifying promotions)</li>
                </ul>
                <p>
                  These offers depend on inventory levels, demand, and the specific promotions available at the time.
                </p>
                <p>
                  If the proposal expires, these terms may no longer be available — and in many cases, they never return.
                </p>
                <p className="font-semibold text-[#091e36]">
                  This is why taking timely action protects both your pricing and your access to the corporation and program terms you prefer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8 - 100% Clean-Record Guarantee - FULL PAGE WIDTH */}
        <section className="py-8 md:py-12 bg-[#f3f3f3]">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
                Your Corporation Comes With a 100% Clean-Record Guarantee
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                <p>
                  Every corporation we sell is guaranteed to be:
                </p>
                <ul className="text-left space-y-2 text-gray-700 font-semibold">
                  <li>✓ 100% free of debt</li>
                  <li>✓ 100% free of judgments</li>
                  <li>✓ 100% free of liens</li>
                  <li>✓ 100% free of tax issues</li>
                  <li>✓ 100% free of hidden obligations</li>
                </ul>
                <p className="text-lg font-semibold text-[#091e36]">
                  If anything undisclosed is ever found, we immediately replace the corporation with one of equal or greater value.
                </p>
                <p>
                  This ensures your foundation is clean, safe, and ready for funding.
                </p>
              </div>
              <div className="mt-8">
                <div className="inline-flex items-center gap-3 bg-white p-6 rounded-lg shadow-md">
                  <CheckCircle className="w-12 h-12 text-[#c7a86d]" />
                  <span className="text-lg font-bold text-[#091e36]">100% Clean-Record Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 9 - Primary CTA - FULL PAGE WIDTH */}
        <section className="py-12 md:py-16 bg-[#091e36]">
          <div className="w-full px-4 md:px-8 lg:px-12">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 font-montserrat">
                Your Next Step: Book Your Strategy Call
              </h2>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto mb-8">
                <p>
                  During your Strategy Call, we will:
                </p>
                <ul className="text-left space-y-2">
                  <li>• Review your funding goals</li>
                  <li>• Confirm your best-fit corporation</li>
                  <li>• Explain your personalized funding strategy</li>
                  <li>• Discuss whether the Funding Program is appropriate for your situation</li>
                  <li>• Prepare your proposal with pricing and purchase link</li>
                </ul>
                <p>
                  After you book, you receive your three best-fit corporations via email.
                </p>
              </div>
              <div className="mb-6">
                <Button className="bg-[#c7a86d] hover:bg-[#b89850] text-[#091e36] font-bold py-4 px-10 rounded-lg text-lg">
                  Book Your Strategy Call
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
              <p className="text-gray-400 text-sm">
                Appointments are limited. If the calendar is full, please check again in 24-48 hours.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
