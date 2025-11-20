import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Play } from "lucide-react";
import { useState } from "react";

export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section className="relative min-h-[600px] flex items-center bg-grid-pattern-large overflow-hidden">
      <div className="container py-12 md:py-16">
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

          {/* Right Column - Video with Thumbnail */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
            {!isVideoPlaying ? (
              // Thumbnail with Play Button
              <div 
                className="relative w-full h-full cursor-pointer group"
                onClick={() => setIsVideoPlaying(true)}
              >
                <img 
                  src="/video-thumbnail.png" 
                  alt="Corporate Credit & Financing Video" 
                  className="w-full h-full object-cover"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                  <div className="w-20 h-20 rounded-full bg-primary/90 group-hover:bg-primary flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-2xl">
                    <Play className="w-10 h-10 text-white ml-1" fill="white" />
                  </div>
                </div>
              </div>
            ) : (
              // Wistia Video
              <div className="relative w-full h-full">
                <iframe
                  src="https://fast.wistia.net/embed/iframe/5vitcrql8p?videoFoam=true&autoplay=1"
                  title="Corporate Credit & Financing"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full"
                  data-testid="video-hero-wistia"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
