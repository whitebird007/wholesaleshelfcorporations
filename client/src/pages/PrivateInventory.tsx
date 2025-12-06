import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivateInventory() {
  const sections = [
    {
      title: "Why We Keep the Inventory Private",
      content: "We never publish our inventory online. This protects strategic value, prevents competitors from mapping our corporations, and avoids unnecessary exposure in search engines. Each entity is a real corporate asset. Keeping the list private preserves its strategic value for serious buyers only.",
    },
    {
      title: "Why You Only See 3 Corporations at a Time",
      content: "When you book a Strategy Call, we temporarily assign three best-fit corporations to you from our private inventory. Showing a limited number of options at any given time protects the privacy and strategic value of the inventory, prevents over-exposure of specific entities, and keeps the decision process focused and manageable. Other qualified buyers may also be reviewing the same entities during that time.",
    },
    {
      title: "Why Acting Within the Proposal Window Matters",
      content: "Your proposal may include time-sensitive pricing, special packages, funding program incentives, and priority processing. If your proposal expires, your preferred corporation may be purchased by someone else, and the specific terms and promotions may no longer be available. This is why we encourage you to act within the proposal window if the corporation and structure make sense for you.",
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
              Our Private Inventory of Credit-Ready Shelf Corporations
            </h1>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-4xl mx-auto px-4">
            {sections.map((section, idx) => (
              <div key={idx} className="mb-16">
                <h2 className="text-3xl font-bold text-[#091e36] mb-6 font-montserrat">
                  {section.title}
                </h2>

                <p className="text-gray-700 font-inter text-lg leading-relaxed mb-8">
                  {section.content}
                </p>

                {idx < sections.length - 1 && (
                  <div className="border-t-2 border-[#f3f3f3] my-12"></div>
                )}
              </div>
            ))}

            {/* Key Takeaway Box */}
            <div className="bg-[#f3f3f3] p-8 rounded-lg border-l-4 border-l-[#c7a86d] my-12">
              <h3 className="text-2xl font-bold text-[#091e36] mb-4 font-montserrat">
                The Bottom Line
              </h3>
              <p className="text-gray-700 font-inter text-lg leading-relaxed">
                We maintain the largest private inventory of Credit-Ready Shelf Corporations in the United States. The corporations we offer are real, vetted assets — and because we keep them private, their strategic value is protected. When you book a Strategy Call, we show you three best-fit options tailored to your specific goals. These options are temporarily reserved for you, but other qualified buyers may also be considering them. This is why timing matters — not as artificial urgency, but as a natural consequence of how private inventories work.
              </p>
            </div>

            {/* CTA */}
            <div className="text-center mt-12">
              <Button
                className="bg-[#c7a86d] text-[#091e36] hover:bg-[#b89a5f] font-semibold uppercase text-base px-8 py-6 font-montserrat"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Your Strategy Call to See Your 3 Best-Fit Corporations
              </Button>
            </div>
          </div>
        </section>

        {/* Why Private Section */}
        <section className="py-16 md:py-24 bg-[#f3f3f3]">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#091e36] mb-8 font-montserrat">
              What Makes Our Inventory Different
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Largest in the US</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">
                    We maintain the most comprehensive private inventory of Credit-Ready Shelf Corporations available.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Fully Vetted</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">
                    Every corporation is 100% clean, with no debt, liens, judgments, or hidden obligations.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-[#c7a86d]">
                <CardHeader>
                  <CardTitle className="text-[#091e36] font-montserrat">Strategically Matched</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 font-inter">
                    We select three best-fit options based on your specific goals, industry, and funding needs.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
