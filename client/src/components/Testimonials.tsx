import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Wholesale Shelf Corporations made it incredibly easy to establish business credibility. Within weeks, we secured our first major contract thanks to our aged corporation's established history.",
    author: "Michael Chen",
    title: "CEO, Tech Solutions Inc",
    rating: 5
  },
  {
    quote: "The funding opportunities opened up immediately. We were able to access $500K in corporate credit within the first 90 days. The team's support throughout the process was exceptional.",
    author: "Sarah Martinez",
    title: "Founder, Martinez Consulting",
    rating: 5
  },
  {
    quote: "As an international business owner, expanding into the USA seemed daunting. Their aged corporation service made it seamless. Everything was set up and ready to go from day one.",
    author: "David Thompson",
    title: "Managing Director, Global Trade Partners",
    rating: 5
  },
  {
    quote: "The value of the included services alone made this worthwhile. Professional phone system, business listings, DUNS number—everything we needed to look established and professional.",
    author: "Jennifer Lee",
    title: "Owner, Lee & Associates",
    rating: 5
  },
  {
    quote: "We needed to bid on government contracts but lacked the required time-in-business. Their aged corporation solution was perfect. We won our first contract within 60 days.",
    author: "Robert Williams",
    title: "President, Williams Construction",
    rating: 5
  },
  {
    quote: "Outstanding service and support. The asset protection structure they provided gives me peace of mind, and the corporate credit access has been a game-changer for our growth.",
    author: "Amanda Foster",
    title: "CFO, Foster Enterprises",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 uppercase tracking-wide">
            TESTIMONIALS
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Hear from <span className="text-gradient-primary">Our Clients</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of satisfied business owners who have accelerated their success with our aged shelf corporations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[oklch(0.70_0.18_90)] text-[oklch(0.70_0.18_90)]" />
                ))}
              </div>
              
              <blockquote className="text-card-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="border-t border-border pt-4">
                <p className="font-bold text-card-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-center">
          <div>
            <div className="text-3xl font-black text-primary">A+</div>
            <div className="text-xs text-muted-foreground mt-1">BBB Rating</div>
          </div>
          <div className="h-12 w-px bg-border"></div>
          <div>
            <div className="text-3xl font-black text-primary">5000+</div>
            <div className="text-xs text-muted-foreground mt-1">Happy Clients</div>
          </div>
          <div className="h-12 w-px bg-border"></div>
          <div>
            <div className="text-3xl font-black text-primary">20+</div>
            <div className="text-xs text-muted-foreground mt-1">Years in Business</div>
          </div>
          <div className="h-12 w-px bg-border"></div>
          <div>
            <div className="text-3xl font-black text-primary">99%</div>
            <div className="text-xs text-muted-foreground mt-1">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
