import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function FundingProgram() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#091e36] to-white py-16 md:py-24">
          <div className="container max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              The Funding Program — 80 Paydex and Multi-Round Unsecured Funding
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Our Funding Program is a separate, structured service designed to help you build an 80 Paydex Score with Dun & Bradstreet and pursue unsecured business funding across multiple rounds, using a strategic, sequenced approach.
            </p>
            <p className="text-gray-200">
              You can use the program with or without purchasing a Credit-Ready Shelf Corporation, although most clients achieve the strongest results when both are combined.
            </p>
          </div>
        </section>

        {/* Section 1: Two Core Components */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-[#091e36]">Two Core Components</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Part 1 */}
              <Card className="border-l-4 border-l-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36]">Part 1 — Building an 80 Paydex Score</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">
                    We help you structure your entity and vendor relationships so that your business can build an 80 Paydex Score with Dun & Bradstreet.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Guidance on vendor and tradeline selection</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Reporting strategies</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Payment behavior guidance</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Structuring activity for strong business credit</span>
                    </li>
                  </ul>
                  <p className="text-sm text-gray-600 pt-4">
                    You can choose to complete this step first before pursuing financing, run it in parallel with funding applications, or skip it entirely if it doesn't match your goals.
                  </p>
                </CardContent>
              </Card>

              {/* Part 2 */}
              <Card className="border-l-4 border-l-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36]">Part 2 — Unsecured Business Funding</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">
                    We work with you to pursue unsecured business funding in multiple rounds, using a structured sequence.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Determining appropriate lenders and facilities</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Sequencing applications intelligently</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Avoiding common approval-reducing mistakes</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Exploring multiple funding rounds</span>
                    </li>
                  </ul>
                  <p className="text-sm text-gray-600 pt-4">
                    Our role is to provide structure, strategy, and guidance — so you are not guessing where to apply, in what order, or for what product.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Section 2: How to Use */}
        <section className="py-16 md:py-24 bg-[#f3f3f3]">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-[#091e36]">How You Can Use the Program</h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-[#091e36]">Option 1</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Build an 80 Paydex Score first, then pursue unsecured funding
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-[#091e36]">Option 2</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Build an 80 Paydex Score and pursue funding at the same time
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-[#091e36]">Option 3</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Skip the 80 Paydex component and focus only on unsecured funding
                  </p>
                </CardContent>
              </Card>
            </div>

            <p className="text-center text-gray-700">
              Your advisor will help you choose the configuration that best fits your situation, timeline, and risk tolerance.
            </p>
          </div>
        </section>

        {/* Section 3: Pricing */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-[#091e36]">Pricing and How It Works</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Standard Pricing */}
              <div className="bg-[#f3f3f3] p-8 rounded-lg">
                <h3 className="text-xl font-bold text-[#091e36] mb-6">Standard Pricing</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-l-[#c7a86d] pl-4">
                    <p className="text-lg font-semibold text-[#091e36]">$3,499</p>
                    <p className="text-gray-700">Up-front fee</p>
                  </div>
                  <div className="border-l-4 border-l-[#c7a86d] pl-4">
                    <p className="text-lg font-semibold text-[#091e36]">10%</p>
                    <p className="text-gray-700">Of total funding obtained through the program</p>
                  </div>
                  <p className="text-sm text-gray-600 pt-4">
                    This aligns our incentives: we are rewarded when funding outcomes are achieved.
                  </p>
                </div>
              </div>

              {/* With Shelf Corporation */}
              <div className="bg-[#f3f3f3] p-8 rounded-lg">
                <h3 className="text-xl font-bold text-[#091e36] mb-6">When You Also Purchase a Shelf Corporation</h3>
                <div className="space-y-4">
                  <p className="text-gray-700">
                    If you purchase a Credit-Ready Shelf Corporation from us, we may:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0" />
                      <span className="text-gray-700">Reduce the $3,499 up-front fee, or</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0" />
                      <span className="text-gray-700">Waive it entirely (promotional cases)</span>
                    </li>
                  </ul>
                  <p className="text-sm text-gray-600 pt-4">
                    The exact terms depend on current promotions, inventory levels, and your specific corporation selection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Expectations */}
        <section className="py-16 md:py-24 bg-[#f3f3f3]">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-[#091e36]">Important Expectations and Disclaimers</h2>
            
            <div className="bg-white p-8 rounded-lg mb-8">
              <h3 className="text-xl font-bold text-[#091e36] mb-6">What We Cannot Guarantee</h3>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span className="text-gray-700">No specific approval or funding amount can be guaranteed</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span className="text-gray-700">All lending decisions are made by independent banks and financial institutions</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#c7a86d] font-bold">•</span>
                  <span className="text-gray-700">Results depend on your personal credit, financial situation, business characteristics, and execution</span>
                </li>
              </ul>

              <h3 className="text-xl font-bold text-[#091e36] mb-6">What We Promise</h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0" />
                  <span className="text-gray-700">A structured process</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0" />
                  <span className="text-gray-700">Transparent expectations</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0" />
                  <span className="text-gray-700">Experienced guidance, not guesswork</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-[#091e36]">
          <div className="container max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to Explore the Funding Program?</h2>
            <p className="text-lg text-gray-200 mb-8">
              The best next step is to book a Strategy Call. Your advisor will review your goals and whether the Funding Program makes sense for you.
            </p>
            <Button
              className="bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold uppercase text-base px-8 py-6"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Your Strategy Call
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
