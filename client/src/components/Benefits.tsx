import { Building2, DollarSign, Shield, TrendingUp, Users, Globe } from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Instant Credibility",
    description: "Establish immediate business credibility with an aged corporation that has years of history, making your business appear more established and trustworthy to clients and suppliers.",
  },
  {
    icon: DollarSign,
    title: "Access to Funding",
    description: "Unlock corporate credit and financing opportunities up to $750,000 per corporation. Our credit-ready corporations are designed to help you secure the funding your business needs.",
  },
  {
    icon: Building2,
    title: "Complete Setup",
    description: "Every corporation comes fully equipped with IRS registration, DUNS number, business listings, and professional phone system—everything you need to start operating immediately.",
  },
  {
    icon: Shield,
    title: "Asset Protection",
    description: "Protect your personal assets with a properly structured corporate entity. Separate your business and personal finances for enhanced legal protection and peace of mind.",
  },
  {
    icon: Users,
    title: "Government Contracts",
    description: "Qualify to bid on lucrative government contracts with an established business history. Many contracts require a minimum time-in-business that our aged corporations provide.",
  },
  {
    icon: Globe,
    title: "USA Expansion",
    description: "Expand your business into the United States market with a ready-made American corporation, complete with all necessary registrations and business credentials.",
  },
];

export default function Benefits() {
  return (
    <section className="py-12 md:py-20 bg-background" id="features">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 uppercase tracking-wide">
            BENEFITS
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Why Choose <span className="text-gradient-primary">Aged Shelf Corporations</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our credit-ready aged corporations provide instant business credibility, access to funding, and complete setup services to help you succeed from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl border-2 border-border hover:border-primary/50 bg-card transition-all duration-300 hover:shadow-lg"
              >
                <div className="mb-6">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-7 w-7" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-card-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Statistics */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 p-12 rounded-3xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border">
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-black text-primary mb-2">80%</div>
            <div className="text-sm uppercase tracking-wide text-muted-foreground font-semibold">
              Faster Credit Approval
            </div>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-black text-primary mb-2">$750K</div>
            <div className="text-sm uppercase tracking-wide text-muted-foreground font-semibold">
              Maximum Funding Per Corp
            </div>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-black text-primary mb-2">$3K+</div>
            <div className="text-sm uppercase tracking-wide text-muted-foreground font-semibold">
              In Free Services Included
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
