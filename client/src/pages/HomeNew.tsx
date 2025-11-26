import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Award } from "lucide-react";
import { useState, useEffect } from "react";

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
        {/* HERO SECTION - Dark Navy fading to white */}
        <section className="relative bg-gradient-to-b from-[#091e36] via-[#091e36] to-white py-20 md:py-32">
          <div className="container max-w-5xl mx-auto px-4">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-montserrat leading-tight">
                Unlock Meaningful Unsecured Business Funding up to $750,000 — Without Waiting Years
              </h1>
              
              <p className="text-xl text-gray-200 mb-12 max-w-3xl mx-auto font-inter">
                Credit-Ready Aged Shelf Corporations give you instant Time-In-Business and the essential structure lenders require to even review your application.
              </p>

              {/* Video Placeholder */}
              <div className="mb-12 max-w-2xl mx-auto">
                <div className="bg-black/30 rounded-lg aspect-video flex items-center justify-center border-2 border-[#c7a86d]">
                  <div className="text-center">
                    <p className="text-white mb-4">Short 2–3 Minute VSL</p>
                    <p className="text-gray-300 text-sm">[Video Embed Here]</p>
                  </div>
                </div>
              </div>

              {/* Primary CTA */}
              <Button
                className="bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold uppercase text-base px-8 py-6 mb-4 font-montserrat"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Your Strategy Call
              </Button>

              <p className="text-gray-300 text-sm mb-4">
                No cost. No pressure. We simply show you your 3 best-fit Shelf Corporations.
              </p>

              <p className="text-gray-400 text-xs">
                In business since 2010. Thousands of entrepreneurs advised on strategic business funding.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 1 - Why Time-In-Business Is the Real Barrier */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
              Why Most Entrepreneurs Are Denied Before They Even Apply
            </h2>
            
            <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed">
              <p>
                For most attractive unsecured credit facilities, lenders require two to three years in business before they will even review the application.
              </p>

              <p>
                If your corporation is younger than that, the typical response is:
              </p>

              <p className="text-xl font-semibold text-[#091e36] italic border-l-4 border-l-[#c7a86d] pl-6">
                "I'm sorry, we can't proceed. Please come back in a few years."
              </p>

              <p>
                This requirement is the single biggest barrier preventing entrepreneurs from accessing meaningful unsecured business funding.
              </p>

              <p>
                And when lenders ask, "How long have you been in business?" they mean on paper — legally formed.
              </p>

              <p className="text-xl font-semibold text-[#091e36]">
                A Credit-Ready Aged Shelf Corporation removes this barrier immediately.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2 - The Strategic Advantage */}
        <section className="py-16 md:py-24 bg-[#f3f3f3]">
          <div className="container max-w-4xl mx-auto px-4">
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

              <div className="space-y-3 text-xl font-semibold text-[#091e36]">
                <p>Age unlocks funding opportunities.</p>
                <p>Waiting years is optional.</p>
              </div>
            </div>

            <div className="text-center">
              <Button
                variant="outline"
                className="border-2 border-[#091e36] text-[#091e36] hover:bg-[#091e36] hover:text-white font-semibold uppercase text-base px-8 py-6 font-montserrat"
                onClick={() => window.location.href = '/how-it-works'}
              >
                See How the Process Works
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION 3 - Credit-Ready Features */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-[#091e36] mb-4 font-montserrat">
              Age Alone Is Not Enough — Structure Determines Approval
            </h2>
            
            <p className="text-xl text-[#091e36] font-semibold mb-6 font-montserrat">
              Your corporation must be properly prepared before you apply for funding.
            </p>

            <p className="text-gray-700 font-inter text-lg mb-12 leading-relaxed">
              Lenders don't just look at how old your corporation is. They review a series of credibility, compliance, and structural indicators to decide whether your application should move forward.
            </p>

            <p className="text-gray-700 font-inter text-lg mb-12 leading-relaxed">
              Every Credit-Ready Shelf Corporation from WholesaleShelfCorporations.com includes a complete suite of Credit-Ready Features designed to align with lender expectations and strengthen approval potential.
            </p>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {/* Structural Features */}
              <div className="md:col-span-3">
                <h3 className="text-2xl font-bold text-[#091e36] mb-6 font-montserrat">Structural Credit-Ready Features</h3>
              </div>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Professional Business Address</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $150</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">A lender-credible address configuration that aligns with your business model and passes basic underwriting checks.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">IRS Company Registration</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $100</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Ensures your corporation's IRS records are properly established for banking and funding.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">IRS & State Compliance</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $150</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Filings, record alignment, and state-level structure reviewed for lender readiness.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Annual Report & Officer Update</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $150</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Public records and officer information properly configured.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">NAICS Code Alignment</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $100</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Classification intentionally selected for lender-preferred, lower-risk industries.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Bank-Account-Ready Profile</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $150</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Corporate structure prepared for seamless business bank account opening.</p>
                </CardContent>
              </Card>

              {/* Credibility Features */}
              <div className="md:col-span-3 mt-8">
                <h3 className="text-2xl font-bold text-[#091e36] mb-6 font-montserrat">Credibility & Verification Features</h3>
              </div>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Business Phone System</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $250</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Dedicated, professional business line configured to lender verification standards.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">411 Directory Listing</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $100</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Business phone number listed nationally so lenders can validate identity.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Yellow Pages Listing</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $100</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Lender-verification directory listing that reinforces legitimacy.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Super Pages Listing</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $100</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Used by banks and underwriters for basic legitimacy checks.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Yelp Business Listing</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $100</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Modern, publicly verifiable business listing lenders can cross-reference.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Bing Search Listing</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $100</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Ensures visibility and verifiability across major search engines.</p>
                </CardContent>
              </Card>

              {/* Advisory Features */}
              <div className="md:col-span-3 mt-8">
                <h3 className="text-2xl font-bold text-[#091e36] mb-6 font-montserrat">Advisory & Protection Features</h3>
              </div>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Asset Protection Attorney</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $400</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Initial guidance on entity protection, liability structure, and long-term safety.</p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Corporate CPA Consultation</CardTitle>
                  <CardDescription className="text-[#c7a86d] font-semibold">Worth $350</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">Professional consultation covering business structure, taxes, and compliance fundamentals.</p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-[#f3f3f3] p-8 rounded-lg">
              <p className="text-gray-700 font-inter text-lg">
                These credibility and structural features are what lenders expect to see before even reviewing an application.
              </p>
              <p className="text-[#091e36] font-semibold text-lg font-montserrat mt-4">
                This is the difference between a corporation with "age"… and a fully Credit-Ready Shelf Corporation.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4 - End-To-End Strategic Guidance */}
        <section className="py-16 md:py-24 bg-[#f3f3f3]">
          <div className="container max-w-4xl mx-auto px-4">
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

              <p className="text-[#091e36] font-semibold">
                This end-to-end structure exists so you don't waste inquiries, don't apply in the wrong order, and don't damage your approval potential.
              </p>
            </div>

            <div className="text-center">
              <Button
                className="bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold uppercase text-base px-8 py-6 font-montserrat"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Talk to a Funding Strategist
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION 5 - Private Inventory */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-4xl mx-auto px-4">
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

            <div className="bg-[#f3f3f3] p-8 rounded-lg border-l-4 border-l-[#c7a86d]">
              <h3 className="text-xl font-bold text-[#091e36] mb-4 font-montserrat">Why only 3 corporations?</h3>
              <p className="text-gray-700 font-inter">
                To protect the privacy and strategic value of the inventory, we show a limited set of options at any given time.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6 - Funding Program Overview */}
        <section className="py-16 md:py-24 bg-[#f3f3f3]">
          <div className="container max-w-4xl mx-auto px-4">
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

              <p className="font-semibold text-[#091e36]">The Funding Program can be used in three ways:</p>

              <ul className="space-y-2">
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span>Build an 80 Paydex Score first, then pursue funding</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span>Build an 80 Paydex Score and pursue funding at the same time</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span>Skip the 80 Paydex component and focus strictly on unsecured business funding</span>
                </li>
              </ul>

              <div className="bg-white p-6 rounded-lg border-l-4 border-l-[#c7a86d]">
                <p className="font-semibold text-[#091e36] mb-2">Pricing:</p>
                <ul className="space-y-2">
                  <li>• Standard Funding Program Fee: $3,499</li>
                  <li>• Plus: 10% of the total funding obtained through the program</li>
                </ul>
                <p className="text-sm text-gray-600 mt-4">
                  If you purchase a Credit-Ready Shelf Corporation from us, we may reduce or waive the $3,499 up-front fee under specific limited-time promotions.
                </p>
              </div>
            </div>

            <div className="text-center">
              <Button
                variant="outline"
                className="border-2 border-[#091e36] text-[#091e36] hover:bg-[#091e36] hover:text-white font-semibold uppercase text-base px-8 py-6 font-montserrat"
                onClick={() => window.location.href = '/funding-program'}
              >
                Learn More About the Funding Program
              </Button>
            </div>
          </div>
        </section>

        {/* SECTION 7 - Proposal Expiration Logic */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat">
              Why Your Proposal May Include Limited-Time Terms
            </h2>
            
            <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed">
              <p>
                When your advisor sends your written proposal, it may include:
              </p>

              <ul className="space-y-2">
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span>Special pricing</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span>Discounted packages</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span>Favorable add-ons</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span>Priority processing</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span>Possible adjustments to the Funding Program up-front fee (for qualifying promotions)</span>
                </li>
              </ul>

              <p className="mt-8">
                These offers depend on inventory levels, demand, and the specific promotions available at the time.
              </p>

              <p>
                If the proposal expires, these terms may no longer be available — and in many cases, they never return.
              </p>

              <p className="text-[#091e36] font-semibold text-lg">
                This is why taking timely action protects both your pricing and your access to the corporation and program terms you prefer.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 8 - 100% Clean-Record Guarantee */}
        <section className="py-16 md:py-24 bg-[#f3f3f3]">
          <div className="container max-w-4xl mx-auto px-4">
            <div className="flex items-center justify-center mb-8">
              <Award className="h-16 w-16 text-[#c7a86d]" />
            </div>

            <h2 className="text-4xl font-bold text-[#091e36] mb-8 font-montserrat text-center">
              Your Corporation Comes With a 100% Clean-Record Guarantee
            </h2>
            
            <div className="space-y-6 text-gray-700 font-inter text-lg leading-relaxed max-w-3xl mx-auto">
              <p>
                Every corporation we sell is guaranteed to be:
              </p>

              <ul className="space-y-2">
                <li className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                  <span>100% free of debt</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                  <span>100% free of judgments</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                  <span>100% free of liens</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                  <span>100% free of tax issues</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                  <span>100% free of hidden obligations</span>
                </li>
              </ul>

              <p className="text-[#091e36] font-semibold text-lg">
                If anything undisclosed is ever found, we immediately replace the corporation with one of equal or greater value.
              </p>

              <p>
                This ensures your foundation is clean, safe, and ready for funding.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 9 - Primary CTA */}
        <section className="py-16 md:py-32 bg-[#091e36]">
          <div className="container max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-white mb-6 font-montserrat">
              Your Next Step: Book Your Strategy Call
            </h2>

            <p className="text-xl text-gray-300 mb-12 font-inter leading-relaxed">
              During your Strategy Call, we will:
            </p>

            <ul className="space-y-3 text-gray-300 font-inter text-lg mb-12 max-w-2xl mx-auto">
              <li className="flex gap-3 justify-center">
                <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                <span>Review your funding goals</span>
              </li>
              <li className="flex gap-3 justify-center">
                <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                <span>Confirm your best-fit corporation</span>
              </li>
              <li className="flex gap-3 justify-center">
                <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                <span>Explain your personalized funding strategy</span>
              </li>
              <li className="flex gap-3 justify-center">
                <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                <span>Discuss whether the Funding Program is appropriate for your situation</span>
              </li>
              <li className="flex gap-3 justify-center">
                <CheckCircle className="h-6 w-6 text-[#c7a86d] flex-shrink-0" />
                <span>Prepare your proposal with pricing and purchase link</span>
              </li>
            </ul>

            <p className="text-gray-300 font-inter text-lg mb-12">
              After you book, you receive your three best-fit corporations via email.
            </p>

            <Button
              className="bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold uppercase text-base px-10 py-7 mb-6 font-montserrat text-lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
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
