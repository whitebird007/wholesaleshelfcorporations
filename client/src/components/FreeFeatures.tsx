import { Check } from "lucide-react";

const freeFeatures = [
  { name: "IRS Company Registration (Tax ID #/EIN #)", value: "$100" },
  { name: "Dun & Bradstreet (DUNS) #", value: "$229" },
  { name: "1st Annual Report – Secretary of State Officer/Address Update", value: "$150" },
  { name: "411 Directory Listing", value: "$100" },
  { name: "Corporate Phone System Setup", value: "$250" },
  { name: "Yellow Pages Listing", value: "$100" },
  { name: "Super Pages Listing", value: "$100" },
  { name: "Google Search Engine Listing", value: "$100" },
  { name: "Yelp.com Business Listing", value: "$100" },
  { name: "Bing Search Engine Listing", value: "$100" },
];

export default function FreeFeatures() {
  return (
    <section className="py-12 md:py-20 bg-background" id="inventory">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-4 uppercase tracking-wide">
            FREE FEATURES
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Everything You Need <span className="text-gradient-primary">Included</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Every aged shelf corporation comes with over $1,300 worth of essential business services at no additional cost.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {freeFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-start p-5 rounded-xl bg-card border border-border hover:border-secondary/50 transition-colors group"
              >
                <div className="flex-shrink-0 mr-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                    <Check className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-card-foreground mb-1">
                    {feature.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Worth {feature.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/20 text-center">
            <div className="text-5xl font-black text-gradient-primary mb-3">$1,329</div>
            <p className="text-lg font-semibold text-foreground mb-2">Total Value of Free Services</p>
            <p className="text-sm text-muted-foreground">
              All included with every aged shelf corporation purchase
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
