import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Award, Clock, Shield, TrendingUp, Lock, FileText, Zap, BarChart3 } from "lucide-react";
import DenialBarrierChart from "@/components/DenialBarrierChart";

export default function HomeNew() {
  const [showInventory, setShowInventory] = useState(false);

  useEffect(() => {
    const checkInventoryAccess = () => {
      const accessData = localStorage.getItem('inventory_access');
      if (accessData) {
        try {
          const { granted, expiry } = JSON.parse(accessData);
          const now = new Date().getTime();
          
          if (granted && expiry > now) {
            setShowInventory(true);
          } else {
            localStorage.removeItem('inventory_access');
          }
        } catch (error) {
          localStorage.removeItem('inventory_access');
        }
      }
    };
    
    checkInventoryAccess();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* HERO SECTION - includes trust badges */}
        <Hero />

        {/* SECTION 1 - Why Time-In-Business Is the Real Barrier */}
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" style={{
          background: 'linear-gradient(135deg, #f5f7fa 0%, #e8eef5 50%, #f0f4f9 100%)'
        }}>
          {/* Heading with Navy Background */}
          <div className="w-full py-12 mb-8" style={{ backgroundColor: '#091e36' }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-montserrat text-center">
              Why Most Entrepreneurs Are Denied Before They Even Apply
            </h2>
          </div>
          
          <div className="container max-w-7xl mx-auto px-4 flex-1 flex items-center">
            <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
              {/* Left: Chart/Visual */}
              <div className="flex justify-center">
                <DenialBarrierChart />
              </div>
              
              {/* Right: Text Content */}
              <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed">
                <p className="mt-0 bg-blue-50 p-4 rounded-lg">
                  For most attractive unsecured credit facilities, lenders require two to three years in business before they will even review the application.
                </p>

                <p className="bg-gray-100 p-4 rounded-lg">
                  If your corporation is younger than that, the typical response is:
                </p>

                <p className="text-xl font-semibold text-[#091e36] italic border-l-4 border-l-[#c7a86d] bg-red-50 p-4 rounded-lg">
                  "I'm sorry, we can't proceed. Please come back in a few years."
                </p>

                <p className="bg-yellow-50 p-4 rounded-lg">
                  This requirement is the single biggest barrier preventing entrepreneurs from accessing meaningful unsecured business funding.
                </p>

                <p className="bg-gray-100 p-4 rounded-lg">
                  And when lenders ask, "How long have you been in business?" they mean on paper — legally formed.
                </p>

                <p className="text-xl font-semibold text-[#091e36] bg-green-50 p-4 rounded-lg">
                  A Credit-Ready Aged Shelf Corporation removes this barrier immediately.
                </p>
              </div>
              
            </div>
          </div>
        </section>

        {/* SECTION 2 - The Strategic Advantage */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#f3f3f3] to-[#ffffff]">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex items-start gap-6">
              <TrendingUp className="h-12 w-12 text-[#c7a86d] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
                  A Smarter, Faster, More Strategic Path to Funding
                </h2>
                
                <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed mb-12">
                  <p>
                    Strategic entrepreneurs don't wait years hoping banks will someday take their applications seriously.
                  </p>

                  <p>
                    They use a Credit-Ready Aged Shelf Corporation — a legally formed corporation established years ago, fully structured for modern lender requirements.
                  </p>

                  <p>
                    The moment it transfers to you, you gain the Time-In-Business lenders require to even consider offering a meaningful unsecured credit facility.
                  </p>

                  <div className="space-y-3 text-xl font-semibold text-[#091e36] bg-white p-6 rounded-lg border-l-4 border-l-[#c7a86d]">
                    <p>Age unlocks funding opportunities.</p>
                    <p>Waiting years is optional.</p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="border-2 border-[#091e36] text-[#091e36] hover:bg-[#091e36] hover:text-white font-semibold uppercase text-base px-8 py-6 font-montserrat"
                  onClick={() => window.location.href = '/how-it-works'}
                >
                  See How the Process Works
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 - Credit-Ready Features */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="flex items-start gap-6 mb-12">
              <Shield className="h-12 w-12 text-[#c7a86d] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-4xl font-bold text-[#091e36] mb-4 font-montserrat">
                  Age Alone Is Not Enough — Structure Determines Approval
                </h2>
                
                <p className="text-xl text-[#091e36] font-semibold mb-6 font-montserrat">
                  Your corporation must be properly prepared before you apply for funding.
                </p>

                <p className="text-gray-700 font-inter text-lg mb-12 leading-relaxed">
                  Lenders don't just look at how old your corporation is. They review a series of credibility, compliance, and structural indicators to decide whether your application should move forward. Every Credit-Ready Shelf Corporation from WholesaleShelfCorporations.com includes a complete suite of Credit-Ready Features designed to align with lender expectations and strengthen approval potential.
                </p>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {/* Structural Features */}
              <div className="md:col-span-3">
                <h3 className="text-2xl font-bold text-[#091e36] mb-6 font-montserrat flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#c7a86d] text-white flex items-center justify-center text-sm font-bold">1</span>
                  Structural Credit-Ready Features
                </h3>
              </div>

              {[
                { name: "Professional Business Address", value: "$150", desc: "Lender-credible address configuration aligned with your business model." },
                { name: "IRS Company Registration", value: "$100", desc: "Tax ID / EIN setup properly established for banking and funding." },
                { name: "IRS & State Compliance", value: "$150", desc: "Filings and record alignment reviewed for lender readiness." },
                { name: "Annual Report & Officer Update", value: "$150", desc: "Public records and officer information properly configured." },
                { name: "NAICS Code Alignment", value: "$100", desc: "Classification selected for lender-preferred, lower-risk industries." },
                { name: "Bank-Account-Ready Profile", value: "$150", desc: "Corporate structure prepared for seamless bank account opening." },
              ].map((feature, idx) => (
                <Card key={idx} className="border-t-4 border-t-[#c7a86d] h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#091e36] font-montserrat text-lg flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d]" />
                      {feature.name}
                    </CardTitle>
                    <div className="text-[#c7a86d] font-semibold text-sm mt-2">
                      Worth {feature.value}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 font-inter text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}

              {/* Credibility Features */}
              <div className="md:col-span-3 mt-8">
                <h3 className="text-2xl font-bold text-[#091e36] mb-6 font-montserrat flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#c7a86d] text-white flex items-center justify-center text-sm font-bold">2</span>
                  Credibility & Verification Features
                </h3>
              </div>

              {[
                { name: "Business Phone System", value: "$250", desc: "Dedicated professional line configured to lender verification standards." },
                { name: "411 Directory Listing", value: "$100", desc: "Business phone listed nationally for lender identity validation." },
                { name: "Yellow Pages Listing", value: "$100", desc: "Lender-verification directory listing reinforcing legitimacy." },
                { name: "Super Pages Listing", value: "$100", desc: "Used by banks and underwriters for basic legitimacy checks." },
                { name: "Yelp Business Listing", value: "$100", desc: "Modern, publicly verifiable business listing for cross-reference." },
                { name: "Bing Search Listing", value: "$100", desc: "Ensures visibility and verifiability across major search engines." },
              ].map((feature, idx) => (
                <Card key={idx} className="border-t-4 border-t-[#c7a86d] h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#091e36] font-montserrat text-lg flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d]" />
                      {feature.name}
                    </CardTitle>
                    <div className="text-[#c7a86d] font-semibold text-sm mt-2">
                      Worth {feature.value}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 font-inter text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}

              {/* Advisory Features */}
              <div className="md:col-span-3 mt-8">
                <h3 className="text-2xl font-bold text-[#091e36] mb-6 font-montserrat flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#c7a86d] text-white flex items-center justify-center text-sm font-bold">3</span>
                  Advisory & Protection Features
                </h3>
              </div>

              {[
                { name: "Asset Protection Attorney", value: "$400", desc: "Guidance on entity protection, liability structure, and long-term safety." },
                { name: "Corporate CPA Consultation", value: "$350", desc: "Professional consultation on business structure, taxes, and compliance." },
              ].map((feature, idx) => (
                <Card key={idx} className="border-t-4 border-t-[#c7a86d] h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-[#091e36] font-montserrat text-lg flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d]" />
                      {feature.name}
                    </CardTitle>
                    <div className="text-[#c7a86d] font-semibold text-sm mt-2">
                      Worth {feature.value}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 font-inter text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-gradient-to-r from-[#f3f3f3] to-white p-8 rounded-lg border-l-4 border-l-[#c7a86d]">
              <p className="text-gray-700 font-inter text-lg mb-4">
                These credibility and structural features are what lenders expect to see before even reviewing an application.
              </p>
              <p className="text-[#091e36] font-semibold text-lg font-montserrat">
                This is the difference between a corporation with "age"… and a fully Credit-Ready Shelf Corporation.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4 - End-To-End Strategic Guidance */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#f3f3f3] to-[#ffffff]">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex items-start gap-6">
              <Zap className="h-12 w-12 text-[#c7a86d] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
                  You're Not Navigating Funding Alone
                </h2>
                
                <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed mb-12">
                  <p>
                    Getting the structure right is only the first step. The next challenge is execution — applying in the right order, to the right institutions, using the right strategy.
                  </p>

                  <p className="font-semibold text-[#091e36]">We guide you through every step:</p>

                  <ul className="space-y-3">
                    <li className="flex gap-3">
                      <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                      <span>Choosing the right corporation</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                      <span>Corporate credit-building steps</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                      <span>Access to optional Credit Partners with excellent personal credit</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                      <span>Strategic sequencing of applications</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                      <span>Navigating multiple rounds of funding</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                      <span>Maximizing the funding potential of your corporation</span>
                    </li>
                  </ul>

                  <p className="text-[#091e36] font-semibold bg-white p-6 rounded-lg border-l-4 border-l-[#c7a86d]">
                    This end-to-end structure exists so you don't waste inquiries, don't apply in the wrong order, and don't damage your approval potential.
                  </p>
                </div>

                <Button
                  className="bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold uppercase text-base px-8 py-6 font-montserrat"
                  onClick={() => window.location.href = '/book-call'}
                >
                  Talk to a Funding Strategist
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 - Private Inventory */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex items-start gap-6">
              <Lock className="h-12 w-12 text-[#c7a86d] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
                  Private Inventory — Kept Offline to Protect Strategic Value
                </h2>
                
                <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed mb-12">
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

                <div className="bg-gradient-to-r from-[#f3f3f3] to-white p-8 rounded-lg border-l-4 border-l-[#c7a86d]">
                  <h3 className="text-xl font-bold text-[#091e36] mb-4 font-montserrat">Why only 3 corporations?</h3>
                  <p className="text-gray-700 font-inter">
                    To protect the privacy and strategic value of the inventory, we show a limited set of options at any given time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 - Funding Program */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#f3f3f3] to-[#ffffff]">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex items-start gap-6">
              <TrendingUp className="h-12 w-12 text-[#c7a86d] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-4xl font-bold text-[#091e36] mb-4 font-montserrat">
                  The Funding Program — 80 Paydex and Multi-Round Unsecured Funding
                </h2>

                <p className="text-xl text-[#091e36] font-semibold mb-8 font-montserrat">
                  A structured program that helps you build corporate credit and pursue unsecured business funding in multiple rounds.
                </p>

                <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed mb-12">
                  <p>
                    In addition to providing Credit-Ready Shelf Corporations, we also offer a separate Funding Program designed to help you:
                  </p>

                  <ol className="space-y-3 list-decimal list-inside">
                    <li>Build an 80 Paydex Score with Dun & Bradstreet, and</li>
                    <li>Pursue unsecured business funding through a structured sequence of multiple funding rounds.</li>
                  </ol>

                  <div className="grid md:grid-cols-3 gap-4 my-8">
                    <Card className="border-t-4 border-t-[#c7a86d]">
                      <CardHeader>
                        <CardTitle className="text-[#091e36] font-montserrat text-base">Option 1</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 font-inter text-sm">Build an 80 Paydex Score first, then pursue funding</p>
                      </CardContent>
                    </Card>

                    <Card className="border-t-4 border-t-[#c7a86d]">
                      <CardHeader>
                        <CardTitle className="text-[#091e36] font-montserrat text-base">Option 2</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 font-inter text-sm">Build an 80 Paydex Score and pursue funding at the same time</p>
                      </CardContent>
                    </Card>

                    <Card className="border-t-4 border-t-[#c7a86d]">
                      <CardHeader>
                        <CardTitle className="text-[#091e36] font-montserrat text-base">Option 3</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 font-inter text-sm">Skip the 80 Paydex component and focus on unsecured funding</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-white p-6 rounded-lg border-l-4 border-l-[#c7a86d]">
                    <p className="font-semibold text-[#091e36] mb-3">Pricing:</p>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Standard Funding Program Fee: <span className="font-semibold">$3,499</span></li>
                      <li>• Plus: <span className="font-semibold">10% of the total funding obtained</span> through the program</li>
                    </ul>
                    <p className="text-sm text-gray-600 mt-4">
                      If you purchase a Credit-Ready Shelf Corporation from us, we may reduce or waive the $3,499 up-front fee under specific limited-time promotions.
                    </p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="border-2 border-[#091e36] text-[#091e36] hover:bg-[#091e36] hover:text-white font-semibold uppercase text-base px-8 py-6 font-montserrat"
                  onClick={() => window.location.href = '/funding-program'}
                >
                  Learn More About the Funding Program
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - Proposal Expiration */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex items-start gap-6">
              <Clock className="h-12 w-12 text-[#c7a86d] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
                  Why Your Proposal May Include Limited-Time Terms
                </h2>
                
                <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed">
                  <p>
                    When your advisor sends your written proposal, it may include:
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      "Special pricing",
                      "Discounted packages",
                      "Favorable add-ons",
                      "Priority processing",
                      "Possible adjustments to the Funding Program up-front fee"
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-3 bg-gradient-to-r from-[#f3f3f3] to-white p-4 rounded-lg">
                        <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-8">
                    These offers depend on inventory levels, demand, and the specific promotions available at the time.
                  </p>

                  <p>
                    If the proposal expires, these terms may no longer be available — and in many cases, they never return.
                  </p>

                  <p className="text-[#091e36] font-semibold text-lg bg-white p-6 rounded-lg border-l-4 border-l-[#c7a86d]">
                    This is why taking timely action protects both your pricing and your access to the corporation and program terms you prefer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8 - 100% Clean-Record Guarantee */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-[#f3f3f3] to-[#ffffff]">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex items-start gap-6">
              <Award className="h-12 w-12 text-[#c7a86d] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
                  Your Corporation Comes With a 100% Clean-Record Guarantee
                </h2>
                
                <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed">
                  <p>
                    Every corporation we sell is guaranteed to be:
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      "100% free of debt",
                      "100% free of judgments",
                      "100% free of liens",
                      "100% free of tax issues",
                      "100% free of hidden obligations"
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-3 bg-white p-4 rounded-lg border-l-4 border-l-[#c7a86d]">
                        <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[#091e36] font-semibold text-lg bg-white p-6 rounded-lg border-l-4 border-l-[#c7a86d]">
                    If anything undisclosed is ever found, we immediately replace the corporation with one of equal or greater value.
                  </p>

                  <p>
                    This ensures your foundation is clean, safe, and ready for funding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 9 - Primary CTA */}
        <section className="py-16 md:py-32 bg-gradient-to-b from-[#091e36] to-[#0a2540]">
          <div className="container max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-white mb-6 font-montserrat">
              Your Next Step: Book Your Strategy Call
            </h2>

            <p className="text-xl text-gray-300 mb-12 font-inter leading-relaxed">
              During your Strategy Call, we will review your funding goals, confirm your best-fit corporation, explain your personalized funding strategy, discuss whether the Funding Program is appropriate for your situation, and prepare your proposal with pricing and purchase link.
            </p>

            <Button
              className="bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold uppercase text-base px-10 py-7 mb-6 font-montserrat text-lg"
              onClick={() => window.location.href = '/book-call'}
            >
              Book Your Strategy Call
            </Button>

            <p className="text-gray-400 text-sm">
              Appointments are limited. If the calendar is full, please check again in 24–48 hours.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
