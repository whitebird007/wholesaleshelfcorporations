import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import Hero from "@/components/Hero";
import DenialBarrierChart from "@/components/DenialBarrierChart";
import { ChevronDown } from "lucide-react";

export default function HomeNew() {
  const [, navigate] = useLocation();

  return (
    <div className="flex flexlex-col">
      <main className="flex-1">
        {/* HERO SECTION - includes trust badges */}
        <Hero />

        {/* SECTION 1 - Why Time-In-Business Is the Real Barrier */}
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f0f4fa 50%, #e8f1f9 100%)'
        }}>
          {/* Heading with Rounded Navy Background - Separated from Hero */}
          <div className="pt-20 pb-12 px-4 w-full">
            <div className="max-w-6xl mx-auto" style={{
              backgroundColor: '#091e36',
              borderRadius: '20px',
              padding: '40px 30px',
              boxShadow: '0 10px 40px rgba(9, 30, 54, 0.15)'
            }}>
              <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white font-montserrat text-center whitespace-nowrap">
                Why Most Entrepreneurs Are Denied Before They Even Apply
              </h2>
            </div>
          </div>
          
          <div className="container max-w-7xl mx-auto px-4 flex-1 flex items-center pb-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
              {/* Left: Chart/Visual */}
              <div className="flex justify-center">
                <DenialBarrierChart />
              </div>
              
              {/* Right: Text Content */}
              <div className="space-y-5 text-gray-700 font-inter text-lg leading-relaxed">
                <p className="mt-0 bg-blue-50 p-5 rounded-xl border-l-4 border-l-blue-400 shadow-sm hover:shadow-md transition-shadow">
                  For most attractive unsecured credit facilities, lenders require two to three years in business before they will even review the application.
                </p>

                <p className="bg-slate-50 p-5 rounded-xl border-l-4 border-l-slate-400 shadow-sm hover:shadow-md transition-shadow">
                  If your corporation is younger than that, the typical response is:
                </p>

                <p className="text-xl font-semibold text-white italic border-l-4 border-l-[#c7a86d] bg-red-500 p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  "I'm sorry, we can't proceed. Please come back in a few years."
                </p>

                <p className="bg-amber-50 p-5 rounded-xl border-l-4 border-l-amber-400 shadow-sm hover:shadow-md transition-shadow">
                  This requirement is the single biggest barrier preventing entrepreneurs from accessing meaningful unsecured business funding.
                </p>

                <p className="bg-slate-50 p-5 rounded-xl border-l-4 border-l-slate-400 shadow-sm hover:shadow-md transition-shadow">
                  And when lenders ask, "How long have you been in business?" they mean on paper — legally formed.
                </p>

                <p className="text-xl font-semibold text-white bg-green-600 p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow">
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
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold text-[#091e36] mb-4">Individual Sole Proprietor</h3>
                <p className="text-gray-700">Limited credit capacity and personal liability exposure</p>
              </div>
              <div className="bg-blue-50 p-8 rounded-lg border-2 border-blue-200">
                <h3 className="text-xl font-bold text-[#091e36] mb-4">Aged Shelf Corporation</h3>
                <p className="text-gray-700">Established business structure with legal separation and higher credit limits</p>
              </div>
              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold text-[#091e36] mb-4">Young New Business</h3>
                <p className="text-gray-700">No history, no credit profile, automatic denial from most lenders</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 - Individual Sole Proprietor Features */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#091e36] mb-8 font-montserrat">Individual Sole Proprietor Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Personal credit only</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Limited borrowing capacity</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Personal liability exposure</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Difficult to scale</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">No business credit history</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Higher personal risk</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 - Combining & Verification Features */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#091e36] mb-8 font-montserrat">Combining & Verification Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-gray-700">Business credit profile</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-gray-700">EIN verification</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-gray-700">Duns number</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-gray-700">Business address</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-gray-700">Business phone listing</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-gray-700">Trade line coding</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 - Advisors & Protection Features */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#091e36] mb-8 font-montserrat">Advisors & Protection Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Expert advisors</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Compliance auditing</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Liability protection</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Asset separation</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Legal documentation</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-700">Ongoing support</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - You're Not Navigating Funding Alone */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat text-center">
              You're Not Navigating Funding Alone
            </h2>
            <div className="bg-blue-50 p-8 rounded-lg mb-6">
              <p className="text-gray-700 text-lg mb-4">
                Our team of funding strategists will guide you through the entire process:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[#c7a86d] mr-3">✓</span>
                  <span>Analyzing your specific funding needs and goals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#c7a86d] mr-3">✓</span>
                  <span>Identifying the right Shelf Corporation for your situation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#c7a86d] mr-3">✓</span>
                  <span>Preparing your business for lender review</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#c7a86d] mr-3">✓</span>
                  <span>Connecting you with appropriate funding sources</span>
                </li>
              </ul>
            </div>
            <Button className="w-full md:w-auto bg-[#c7a86d] text-[#091e36] hover:bg-[#b39a5f] text-lg py-6">
              Schedule Your Free Strategy Call
            </Button>
          </div>
        </section>

        {/* SECTION 8 - Private Inventory */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat text-center">
              Private Inventory — Kept Offline to Protect Strategic Value
            </h2>
            <div className="bg-white p-8 rounded-lg mb-6">
              <p className="text-gray-700 text-lg mb-4">
                Our most credit-ready corporations are kept in private inventory, not listed publicly. This protects their strategic value and ensures they remain available for qualified entrepreneurs.
              </p>
              <p className="text-gray-700 text-lg">
                When you schedule a strategy call, we'll discuss which corporations from our private inventory are the best fit for your funding goals.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 9 - The Funding Program */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-[#091e36] mb-12 font-montserrat text-center">
              The Funding Program — 90 Days and Multi-Round Unsecured Funding
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-[#091e36] mb-4">Tier 1</h3>
                <p className="text-gray-700">Initial funding round with qualified Shelf Corporation</p>
              </div>
              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-[#091e36] mb-4">Tier 2</h3>
                <p className="text-gray-700">Second funding round after 30 days of business activity</p>
              </div>
              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-[#091e36] mb-4">Tier 3</h3>
                <p className="text-gray-700">Third funding round after 60 days of established history</p>
              </div>
            </div>
            <p className="text-gray-700 text-lg mt-8 text-center">
              Total potential funding capacity: $500,000+ in unsecured business credit within 90 days
            </p>
          </div>
        </section>

        {/* SECTION 10 - Why Your Proposal May Include Limited-Time Terms */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat text-center">
              Why Your Proposal May Include Limited-Time Terms
            </h2>
            <div className="bg-white p-8 rounded-lg">
              <p className="text-gray-700 text-lg mb-4">
                Limited-time terms protect both you and lenders by establishing a clear timeline for business activity and credit establishment.
              </p>
              <p className="text-gray-700 text-lg">
                This ensures your Shelf Corporation demonstrates consistent business performance before unlimited credit access is granted.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 11 - Final CTA */}
        <section className="py-16 md:py-24 bg-[#091e36] text-white">
          <div className="container max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-montserrat">
              Your Next Step: Book Your Strategy Call
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              In 20 minutes, we'll show you exactly which Shelf Corporations are available for your situation and how to access $500,000+ in unsecured funding.
            </p>
            <Button className="bg-[#c7a86d] text-[#091e36] hover:bg-[#b39a5f] text-lg py-6 px-8">
              Schedule Your Strategy Call Now
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
