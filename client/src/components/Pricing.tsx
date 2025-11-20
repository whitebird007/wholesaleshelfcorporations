import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const pricingTiers = [
  {
    name: "1-2 Year Old",
    age: "1-2 Years",
    price: "Starting at $1,495",
    description: "Perfect for businesses looking to establish credibility quickly",
    features: [
      "1-2 years of corporate history",
      "All free features included ($1,329 value)",
      "DUNS number & EIN",
      "Business listings setup",
      "Credit building guidance",
      "30-day support"
    ],
    borderColor: "border-[oklch(0.60_0.15_200)]",
    popular: false
  },
  {
    name: "3-5 Year Old",
    age: "3-5 Years",
    price: "Starting at $2,995",
    description: "Most popular choice for accessing corporate credit",
    features: [
      "3-5 years of corporate history",
      "All free features included ($1,329 value)",
      "Enhanced credit profile",
      "Priority funding assistance",
      "Government contract ready",
      "90-day support"
    ],
    borderColor: "border-[oklch(0.68_0.25_270)]",
    popular: true
  },
  {
    name: "6+ Year Old",
    age: "6+ Years",
    price: "Starting at $4,995",
    description: "Maximum credibility and funding potential",
    features: [
      "6+ years of corporate history",
      "All free features included ($1,329 value)",
      "Premium credit profile",
      "Maximum funding potential ($750K)",
      "Expedited processing",
      "1-year premium support"
    ],
    borderColor: "border-[oklch(0.75_0.20_160)]",
    popular: false
  }
];

export default function Pricing() {
  return (
    <section className="py-20 md:py-32 bg-muted/30" id="pricing">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-4 uppercase tracking-wide">
            PRICING
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Choose Your <span className="text-gradient-primary">Corporation Age</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Select the aged shelf corporation that best fits your business needs and budget. All packages include over $1,300 in free services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl bg-card border-t-4 ${tier.borderColor} shadow-lg hover:shadow-2xl transition-all duration-300 ${
                tier.popular ? 'ring-2 ring-primary scale-105' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-block px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wide">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="inline-block px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm font-semibold mb-3">
                  {tier.age}
                </div>
                <h3 className="text-2xl font-black text-card-foreground mb-2">{tier.name}</h3>
                <div className="text-3xl font-black text-gradient-primary mb-2">{tier.price}</div>
                <p className="text-sm text-muted-foreground">{tier.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-card-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full font-bold uppercase text-sm tracking-wide py-6 group ${
                  tier.popular
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                }`}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                GET STARTED
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-2">Need a custom solution?</p>
          <a
            href="#contact"
            className="inline-flex items-center text-primary hover:text-primary/80 font-semibold transition-colors"
          >
            Contact us for custom pricing →
          </a>
        </div>
      </div>
    </section>
  );
}
