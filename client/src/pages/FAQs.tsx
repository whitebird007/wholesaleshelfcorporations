import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FAQs() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is a Credit-Ready Shelf Corporation?",
      answer: "A Credit-Ready Shelf Corporation is a legally-formed corporation established years ago, maintained or reactivated into good standing, and professionally structured with the key credibility features lenders expect to see before reviewing a business funding application. It provides instant Time-In-Business, a lender-credible corporate profile, and a fully structured foundation for unsecured business funding. This allows you to bypass the 2–3 year waiting period most lenders require before even reviewing an application. A Credit-Ready Shelf Corporation is not an operating business and carries no prior activity, no debts, no liabilities, no financial history, and comes with a 100% Clean-Record Guarantee.",
    },
    {
      question: "Is this legal and compliant?",
      answer: "Yes. Shelf corporations are fully legal and have been used for decades in mergers, acquisitions, corporate restructuring, and strategic funding preparation. We follow all regulatory and compliance standards: entities are legally formed with the state, delivered fully active and in good standing, transferred properly with full documentation, structured to meet lender verification requirements, with no misrepresentation of prior business activity or pre-existing financial activity. You will sign a transparent Initial Order Package that clearly explains the process, structure, and your obligations.",
    },
    {
      question: "Do you guarantee funding?",
      answer: "No. No legitimate company can legally guarantee funding results — and no lender approves every applicant. Funding outcomes depend on factors outside our control, including your personal credit (or your Credit Partner's), your credit history and current profile, lender availability in your state, economic conditions, and your ability to follow the strategy correctly. This is why we provide a Funding Capacity estimate for each corporation — a projection of what may be possible over multiple rounds of unsecured business funding when used properly, not a promise or guarantee. Your advisor will explain exactly how these estimates work.",
    },
    {
      question: "Do I need perfect personal credit?",
      answer: "No — but you need good and clean personal credit, especially within the first 6–12 months. Early-stage unsecured business funding always requires personal credit and personal guarantee. If your personal credit is not ready, you can buy your Shelf Corporation now (to lock in age and price), improve your personal credit, and then pursue funding when you're ready. Alternatively, we offer optional access to Credit Partners with excellent personal credit who can co-apply with you.",
    },
    {
      question: "What happens after I purchase the corporation?",
      answer: "After your purchase is complete, we transfer the corporation into your name, provide all necessary corporate documents, ensure your Credit-Ready Features are correctly aligned, guide you through corporate credit-building steps, and implement the funding strategy discussed. If you enrolled in the Funding Program, we begin the structured Paydex building and funding sequence. Our goal is to help you unlock the funding potential of your new Credit-Ready Shelf Corporation as intelligently and efficiently as possible.",
    },
    {
      question: "How long does the process take?",
      answer: "The timeline depends on your specific situation and goals. Typically: booking a Strategy Call takes 1–2 minutes, your Strategy Call happens within 3–7 days, receiving your three best-fit corporations happens immediately after your call, reviewing the proposal and making a decision takes 1–7 days, and the transfer and setup process takes 5–10 business days. If you enroll in the Funding Program, the Paydex building and funding sequence begins immediately after setup.",
    },
    {
      question: "What if I'm not ready to make a decision right away?",
      answer: "That's completely understandable. However, your proposal includes an expiration date because the terms (pricing, available discounts, and the specific corporations shown to you) are time-sensitive. If you delay beyond the proposal expiration, your preferred corporation may be purchased by another buyer, and the pricing and promotions may no longer be available. We recommend reviewing your proposal within the timeframe provided.",
    },
    {
      question: "Can I use a Credit-Ready Shelf Corporation without the Funding Program?",
      answer: "Yes, absolutely. The Credit-Ready Shelf Corporation and the Funding Program are separate services. You can purchase a corporation on its own and build your funding strategy independently. However, most clients achieve the strongest results when both are combined, because the Funding Program provides structured guidance on sequencing, lender selection, and strategic application timing.",
    },
    {
      question: "What if I already have a corporation?",
      answer: "If you already have a corporation, it may or may not be Credit-Ready. Many entrepreneurs discover that their existing corporation lacks the credibility features lenders require, or it doesn't have sufficient Time-In-Business. A Credit-Ready Shelf Corporation from us is specifically designed to meet lender expectations from day one. We recommend booking a Strategy Call to discuss your current situation and determine the best path forward.",
    },
    {
      question: "How do I know which corporation is right for me?",
      answer: "That's exactly what your Strategy Call is for. During the call, your advisor will review your funding goals, business experience, personal credit profile, industry preferences, and timeline. Based on that conversation, they'll recommend the best-fit corporation from the three options we show you. The recommendation is based on your specific situation, not a generic approach.",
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
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-gray-200 font-inter">
              Below are the most common questions entrepreneurs ask before purchasing a Credit-Ready Shelf Corporation or enrolling in the Funding Program.
            </p>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-4xl mx-auto px-4">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card
                  key={index}
                  className="border-l-4 border-l-[#c7a86d] cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <CardTitle className="text-[#091e36] font-montserrat text-lg leading-relaxed">
                        {faq.question}
                      </CardTitle>
                      <ChevronDown
                        className={`h-6 w-6 text-[#c7a86d] flex-shrink-0 transition-transform ${
                          expandedIndex === index ? "transform rotate-180" : ""
                        }`}
                      />
                    </div>
                  </CardHeader>

                  {expandedIndex === index && (
                    <CardContent className="pt-0">
                      <p className="text-gray-700 font-inter text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 pt-12 border-t-2 border-[#f3f3f3] text-center">
              <h2 className="text-3xl font-bold text-[#091e36] mb-6 font-montserrat">
                Still Have Questions?
              </h2>
              <p className="text-gray-700 font-inter text-lg mb-8 max-w-2xl mx-auto">
                The best way to get clarity is to book a Strategy Call with one of our advisors. There's no cost, no pressure — just a conversation about your goals and the best path forward.
              </p>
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
