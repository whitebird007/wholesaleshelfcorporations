import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Corporate Credit & Financing",
    description: "Build strong business credit profiles and access financing up to $750,000 per corporation with our credit-ready aged entities.",
    features: [
      "Pre-established credit history",
      "DUNS number included",
      "Credit monitoring setup",
      "Funding assistance"
    ],
    borderColor: "border-[oklch(0.68_0.25_270)]"
  },
  {
    title: "Asset Protection",
    description: "Protect your personal assets with properly structured corporate entities that separate business and personal liability.",
    features: [
      "Legal entity separation",
      "Privacy protection",
      "Risk mitigation",
      "Professional structure"
    ],
    borderColor: "border-[oklch(0.75_0.20_160)]"
  },
  {
    title: "Government Contracts",
    description: "Qualify to bid on government contracts with established business history that meets time-in-business requirements.",
    features: [
      "Established history",
      "SAM registration ready",
      "Contract qualification",
      "Bidding support"
    ],
    borderColor: "border-[oklch(0.65_0.20_45)]"
  }
];

export default function Services() {
  return (
    <section className="py-20 md:py-32 bg-muted/30" id="funding">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-4 uppercase tracking-wide">
            SERVICES
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-gradient-primary">Comprehensive</span> Business Solutions
          </h2>
          <p className="text-lg text-muted-foreground">
            We provide complete corporate solutions designed to help your business grow, secure funding, and protect your assets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl bg-card border-t-4 ${service.borderColor} shadow-sm hover:shadow-xl transition-all duration-300`}
            >
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-secondary mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-card-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button
                variant="outline"
                className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold uppercase text-xs tracking-wide group"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                LEARN MORE
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
