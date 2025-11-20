import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center bg-grid-pattern-large overflow-hidden">
      <div className="container py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Trustpilot Rating Badge */}
            <div className="flex items-center space-x-3">
              <span className="text-xl font-bold text-foreground">Trustpilot</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[oklch(0.75_0.20_160)] text-[oklch(0.75_0.20_160)]" />
                ))}
              </div>
              <span className="text-lg font-semibold text-foreground">5.0</span>
              <span className="text-sm text-muted-foreground">Excellent</span>
            </div>

            {/* Hero Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
              <span className="text-gradient-primary">Get Instant</span>{" "}
              <span className="text-foreground">Time-In-Business</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl font-semibold text-foreground">
              You Buy The Corp. We Get You Funded.
            </p>

            {/* Description */}
            <p className="text-base md:text-lg text-muted-foreground">
              Credit-ready aged shelf corporations offering real-time access to corporate credit, 
              business credibility, and funding capabilities up to $750,000 per corporation.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase text-sm tracking-wide px-8 py-6 rounded-xl group"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                GET FREE ANALYSIS
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-bold uppercase text-sm tracking-wide px-8 py-6 rounded-xl"
                onClick={() => document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' })}
              >
                VIEW INVENTORY
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="text-3xl md:text-4xl font-black text-gradient-primary">$750K</div>
                <div className="text-xs text-muted-foreground mt-1">Funding Per Corp</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black text-gradient-primary">20+</div>
                <div className="text-xs text-muted-foreground mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black text-gradient-primary">5000+</div>
                <div className="text-xs text-muted-foreground mt-1">Satisfied Clients</div>
              </div>
            </div>
          </div>

          {/* Right Column - Video */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/20">
            {/* Placeholder for video - replace src with your actual video URL */}
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Wholesale Shelf Corporations Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            {/* Alternative: If you want a placeholder until you have a video */}
            {/* <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-6xl">🎥</div>
                <p className="text-lg font-semibold text-muted-foreground">Video Coming Soon</p>
                <p className="text-sm text-muted-foreground">Learn how aged corporations can help your business</p>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
