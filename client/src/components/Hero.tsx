import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { useState } from "react";
import ParticlesBackground from "@/components/ui/ParticlesBackground";

export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section className="relative min-h-[600px] flex items-center bg-grid-pattern-large overflow-hidden">
      <ParticlesBackground
        colors={['#5B5FFF', '#00FF87', '#FF6B9D']}
        size={3}
        countDesktop={50}
        countTablet={35}
        countMobile={25}
        zIndex={0}
        height="100%"
      />
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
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
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              >
                SCHEDULE STRATEGY CALL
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

          {/* Right Column - Reviews + Video */}
          <div className="space-y-6">
            {/* Review Badges - Trustpilot, Google, Facebook */}
            <div className="grid grid-cols-3 gap-3">
              {/* Trustpilot */}
              <div className="flex flex-col items-center space-y-1 bg-card/50 backdrop-blur-sm rounded-lg p-3 border border-border">
                <span className="text-sm font-bold text-foreground">Trustpilot</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[oklch(0.75_0.20_160)] text-[oklch(0.75_0.20_160)]" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-foreground">5.0</span>
              </div>

              {/* Google */}
              <div className="flex flex-col items-center space-y-1 bg-card/50 backdrop-blur-sm rounded-lg p-3 border border-border">
                <span className="text-sm font-bold text-foreground">Google</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#FBBC04] text-[#FBBC04]" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-foreground">5.0</span>
              </div>

              {/* Facebook */}
              <div className="flex flex-col items-center space-y-1 bg-card/50 backdrop-blur-sm rounded-lg p-3 border border-border">
                <span className="text-sm font-bold text-foreground">Facebook</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#1877F2] text-[#1877F2]" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-foreground">5.0</span>
              </div>
            </div>

            {/* Video with Thumbnail */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
              {!isVideoPlaying ? (
                // Thumbnail - Click to Play (thumbnail already has play button)
                <div 
                  className="relative w-full h-full cursor-pointer"
                  onClick={() => setIsVideoPlaying(true)}
                >
                  <img 
                    src="/video-thumbnail.png" 
                    alt="Corporate Credit & Financing Video" 
                    className="w-full h-full object-cover"
                  />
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
      </div>
    </section>
  );
}
