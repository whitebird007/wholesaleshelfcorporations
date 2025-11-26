import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Understand the Strategy",
      subtitle: "Watch the Short Video and Book Your Strategy Call",
      description: "Start by watching our Short 2–3 Minute Video. It explains why Time-In-Business, structure, and execution all matter if you want meaningful unsecured business funding. If the approach makes sense to you, book your Strategy Call. There is no cost and no pressure — the purpose is clarity and structure.",
      cta: "Watch the Short Video",
    },
    {
      number: 2,
      title: "Tell Us What You're Trying to Achieve",
      subtitle: "Answer Qualifying Questions When You Book",
      description: "When you book your Strategy Call, you'll answer a few simple qualifying questions to help us identify three corporations from our private inventory that align with your objectives.",
      questions: [
        "Your funding goals",
        "Your approximate personal credit profile",
        "Your timeline",
        "Your business experience",
        "Preferred industries or restrictions",
        "Whether you are interested in the Funding Program in addition to the corporation",
      ],
    },
    {
      number: 3,
      title: "You Receive 3 Best-Fit Options",
      subtitle: "Receive 3 Best-Fit Corporations From Our Private Inventory",
      description: "After booking, we send you an email with your three best-fit Credit-Ready Shelf Corporations. Each option includes corporation name, state of incorporation, age, time-in-business advantage, and approximate funding potential. These corporations are temporarily taken out of wider circulation for a short evaluation window.",
    },
    {
      number: 4,
      title: "Clarify, Refine, and Choose",
      subtitle: "Strategy Call With Your Advisor",
      description: "During your Strategy Call, your advisor will review your goals in detail, explain the differences between the three corporations, recommend the best-fit option, outline a suggested funding sequence, discuss whether the Funding Program is a good fit, and answer your questions about the process.",
    },
    {
      number: 5,
      title: "Clear Proposal, Clear Next Steps",
      subtitle: "Written Proposal With Pricing and Purchase Link",
      description: "After your Strategy Call, your advisor sends a written proposal including the recommended corporation, pricing, any available discounts or special packages, Funding Program pricing options (if applicable), a secure purchase link, and an expiration date for the terms offered.",
    },
    {
      number: 6,
      title: "Transfer, Setup, and Strategic Funding Guidance",
      subtitle: "Transfer, Setup & Guidance",
      description: "Once your purchase is complete, we transfer the corporation into your name, provide necessary corporate documents, ensure your Credit-Ready Features are correctly aligned, guide you through corporate credit-building steps, and implement the funding strategy discussed.",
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
              How Our Credit-Ready Shelf Corporation Process Works
            </h1>
            <p className="text-lg text-gray-200 font-inter">
              This page explains, step-by-step, how we help you go from "stuck and not even getting applications reviewed" to having a properly structured Credit-Ready Shelf Corporation and a clear funding strategy. We keep the process simple, transparent, and highly structured.
            </p>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container max-w-5xl mx-auto px-4">
            {steps.map((step, index) => (
              <div key={step.number} className="mb-16 md:mb-24">
                {/* Step Header */}
                <div className="flex items-start gap-6 mb-8">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#c7a86d] text-[#091e36] font-bold text-2xl font-montserrat">
                      {step.number}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-[#091e36] mb-2 font-montserrat">
                      {step.title}
                    </h2>
                    <p className="text-lg text-gray-600 font-montserrat">
                      {step.subtitle}
                    </p>
                  </div>
                </div>

                {/* Step Content */}
                <div className="ml-22 md:ml-32">
                  <p className="text-gray-700 font-inter text-lg leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {step.questions && (
                    <div className="bg-[#f3f3f3] p-8 rounded-lg mb-6">
                      <p className="font-semibold text-[#091e36] mb-4 font-montserrat">
                        You'll answer questions about:
                      </p>
                      <ul className="space-y-2">
                        {step.questions.map((question, idx) => (
                          <li key={idx} className="flex gap-3 text-gray-700 font-inter">
                            <CheckCircle className="h-5 w-5 text-[#c7a86d] flex-shrink-0 mt-0.5" />
                            <span>{question}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {step.cta && (
                    <Button
                      variant="outline"
                      className="border-2 border-[#091e36] text-[#091e36] hover:bg-[#091e36] hover:text-white font-semibold uppercase text-sm px-6 py-3 font-montserrat"
                    >
                      {step.cta}
                    </Button>
                  )}
                </div>

                {/* Divider */}
                {index < steps.length - 1 && (
                  <div className="my-12 border-t-2 border-[#f3f3f3]"></div>
                )}
              </div>
            ))}

            {/* Final CTA */}
            <div className="mt-16 pt-12 border-t-2 border-[#f3f3f3] text-center">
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
