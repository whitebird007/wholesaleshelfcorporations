import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is an aged shelf corporation?",
    answer: "An aged shelf corporation is a company that was legally formed years ago but has had no business activity. It was created and 'put on the shelf' to age. These corporations provide instant business history and credibility, which can be valuable for accessing credit, bidding on contracts, and establishing trust with clients and suppliers."
  },
  {
    question: "How much funding can I access with an aged corporation?",
    answer: "Our credit-ready aged shelf corporations can provide access to corporate credit and financing up to $750,000 per corporation. The actual amount depends on various factors including your business plan, credit profile, and the specific lender requirements. We provide guidance throughout the funding process."
  },
  {
    question: "What's included with each aged corporation?",
    answer: "Every aged shelf corporation includes over $1,300 worth of services: IRS Company Registration (EIN), Dun & Bradstreet (DUNS) number, 1st Annual Report filing, 411 Directory Listing, Corporate Phone System Setup, Yellow Pages Listing, Super Pages Listing, Google Search Engine Listing, Yelp.com Business Listing, and Bing Search Engine Listing."
  },
  {
    question: "How long does it take to complete the transfer?",
    answer: "The transfer process typically takes 3-5 business days once all documentation is completed. You'll receive immediate access to your corporation's information and can begin using it for business purposes right away. We handle all the paperwork and ensure a smooth transition."
  },
  {
    question: "Can I use an aged corporation for government contracts?",
    answer: "Yes! Many government contracts require a minimum time-in-business, which aged shelf corporations satisfy. Our corporations come with established history that meets these requirements, allowing you to bid on contracts that would otherwise be unavailable to new businesses."
  },
  {
    question: "Is it legal to purchase an aged shelf corporation?",
    answer: "Absolutely. Purchasing an aged shelf corporation is completely legal and a common business practice. These are legitimate corporate entities that were properly formed and maintained. However, it's important to use them ethically and in compliance with all applicable laws and regulations."
  },
  {
    question: "What states are your corporations formed in?",
    answer: "We offer aged shelf corporations in multiple states including Delaware, Nevada, Wyoming, and others. Each state has different advantages regarding taxation, privacy, and business regulations. We'll help you select the best state for your specific business needs."
  },
  {
    question: "Do you provide ongoing support after purchase?",
    answer: "Yes! We provide comprehensive support including assistance with credit building, funding applications, and general business questions. Our team is available to help you maximize the benefits of your aged corporation and ensure your success."
  }
];

export default function FAQ() {
  return (
    <section className="py-20 md:py-32 bg-background" id="faqs">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 uppercase tracking-wide">
            FAQs
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Frequently Asked <span className="text-gradient-primary">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about aged shelf corporations and our services.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-2 border-border rounded-xl px-6 bg-card hover:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-left font-bold text-card-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center text-primary hover:text-primary/80 font-semibold transition-colors"
          >
            Contact us for more information →
          </a>
        </div>
      </div>
    </section>
  );
}
