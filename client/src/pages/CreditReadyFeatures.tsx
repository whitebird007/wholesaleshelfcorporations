import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CreditReadyFeatures() {
  const features = [
    {
      category: "Structural",
      items: [
        { name: "Professional Business Address Structure", value: "$150", description: "A lender-credible address configuration that aligns with your business model and passes basic underwriting checks." },
        { name: "IRS Company Registration — Tax ID / EIN Setup", value: "$100", description: "Ensures your corporation's IRS records are properly established for banking and funding." },
        { name: "IRS & State Compliance Setup", value: "$150", description: "Filings, record alignment, and state-level structure reviewed so the entity is ready for lender review." },
        { name: "1st Annual Report / Secretary of State Officer & Address Update", value: "$150", description: "Ensures your corporation's public records and officer information are properly configured." },
        { name: "NAICS Code Alignment — Low-Risk Category", value: "$100", description: "Your NAICS classification is intentionally selected to match lender-preferred, lower-risk industries." },
        { name: "Bank-Account-Ready Corporate Profile", value: "$150", description: "Your corporate structure is prepared so you can open a business bank account without unnecessary friction." },
      ],
    },
    {
      category: "Credibility & Verification",
      items: [
        { name: "Lender-Compliant Business Phone System Setup", value: "$250", description: "A dedicated, professional business phone line configured to match lender verification standards." },
        { name: "411 Directory Listing", value: "$100", description: "Your business phone number listed in the national 411 directory so lenders can validate your corporate identity." },
        { name: "Yellow Pages Listing", value: "$100", description: "Lender-verification directory listing that reinforces legitimacy." },
        { name: "Super Pages Listing", value: "$100", description: "Still used by many banks and underwriters for basic legitimacy checks — lenders want to see it." },
        { name: "Yelp.com Business Listing", value: "$100", description: "A modern, publicly verifiable business listing lenders can cross-reference." },
        { name: "Bing Search Engine Listing", value: "$100", description: "Ensures your corporation is visible and verifiable across major search engines." },
      ],
    },
    {
      category: "Advisory & Protection",
      items: [
        { name: "Consultation With Asset Protection Attorney", value: "$400", description: "Initial guidance on entity protection, liability structure, and long-term safety." },
        { name: "Consultation With Corporate CPA", value: "$350", description: "Professional consultation covering business structure, taxes, and corporate compliance fundamentals." },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#091e36] to-white py-16 md:py-24">
          <div className="container max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-montserrat">
              Credit-Ready Features Included With Your Shelf Corporation
            </h1>
            <p className="text-lg text-gray-200 font-inter">
              This page explains the core Free Credit-Ready Features included with our Credit-Ready Shelf Corporations. These elements are designed to align your entity with lender expectations and help your applications be taken seriously.
            </p>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-6xl mx-auto px-4">
            {features.map((section, sectionIdx) => (
              <div key={section.category} className="mb-16">
                <h2 className="text-3xl font-bold text-[#091e36] mb-8 font-montserrat">
                  {section.category} Credit-Ready Features
                </h2>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                  {section.items.map((feature, idx) => (
                    <Card key={idx} className="border-t-4 border-t-[#c7a86d] h-full">
                      <CardHeader>
                        <CardTitle className="text-[#091e36] font-montserrat text-lg">
                          {feature.name}
                        </CardTitle>
                        <div className="text-[#c7a86d] font-semibold text-sm mt-2">
                          Worth {feature.value}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 font-inter text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {sectionIdx < features.length - 1 && (
                  <div className="border-t-2 border-[#f3f3f3] my-12"></div>
                )}
              </div>
            ))}

            {/* Footer Section */}
            <div className="bg-[#f3f3f3] p-8 rounded-lg mt-16">
              <p className="text-gray-700 font-inter text-lg leading-relaxed mb-4">
                These credibility features are what lenders expect to see before even reviewing an application.
              </p>
              <p className="text-[#091e36] font-semibold text-lg font-montserrat">
                This is the difference between a corporation with "age"… and a Credit-Ready one.
              </p>
            </div>

            {/* CTA */}
            <div className="text-center mt-12">
              <Button
                className="bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold uppercase text-base px-8 py-6 font-montserrat"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Your Strategy Call
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
