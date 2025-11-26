import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { useState } from "react";

export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden" style={{
      background: 'linear-gradient(135deg, #091e36 0%, #0d2847 50%, #ffffff 100%)'
    }}>
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Hero Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-white">
              Get Instant{" "}
              <span style={{ color: '#c7a86d' }}>Time-In-Business</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl font-semibold text-white/90">
              You Buy The Corp. We Get You Funded.
            </p>

            {/* Description */}
            <p className="text-base md:text-lg text-white/80">
              Credit-ready aged shelf corporations offering real-time access to corporate credit, 
              business credibility, and funding capabilities up to $750,000 per corporation.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
              <Button
                size="lg"
                className="font-bold uppercase text-sm tracking-wide px-8 py-6 rounded-xl group"
                style={{ backgroundColor: '#c7a86d', color: '#091e36' }}
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              >
                SCHEDULE STRATEGY CALL
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 text-white font-bold uppercase text-sm tracking-wide px-8 py-6 rounded-xl hover:bg-white/10"
                style={{ borderColor: '#c7a86d' }}
                onClick={() => document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' })}
              >
                VIEW INVENTORY
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className="text-3xl md:text-4xl font-black" style={{ color: '#c7a86d' }}>$750K</div>
                <div className="text-xs text-white/70 mt-1">Funding Per Corp</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black" style={{ color: '#c7a86d' }}>20+</div>
                <div className="text-xs text-white/70 mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black" style={{ color: '#c7a86d' }}>5000+</div>
                <div className="text-xs text-white/70 mt-1">Satisfied Clients</div>
              </div>
            </div>
          </div>

          {/* Right Column - Reviews + Video */}
          <div className="space-y-6">
            {/* Review Badges - Trustpilot, Google, Facebook */}
            <div className="grid grid-cols-3 gap-3">
              {/* Trustpilot */}
              <div className="flex flex-col items-center space-y-1 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <span className="text-sm font-bold text-white">Trustpilot</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-green-400 text-green-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-white">5.0</span>
              </div>

              {/* Google */}
              <div className="flex flex-col items-center space-y-1 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <span className="text-sm font-bold text-white">Google</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-white">5.0</span>
              </div>

              {/* Facebook */}
              <div className="flex flex-col items-center space-y-1 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <span className="text-sm font-bold text-white">Facebook</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-blue-400 text-blue-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-white">5.0</span>
              </div>
            </div>

            {/* Video with Thumbnail */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border-2" style={{ borderColor: '#c7a86d' }}>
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
