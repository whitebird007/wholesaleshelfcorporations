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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Content */}
          <div className="space-y-6 flex flex-col justify-center">
            {/* Hero Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-white">
              Unlock Meaningful Unsecured Business Funding up to{" "}
              <span style={{ color: '#c7a86d' }}>$750,000</span>
              {" "}— Without Waiting Years
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl font-semibold text-white/90 bg-black/20 backdrop-blur-sm rounded-lg px-4 py-3">
              Credit-Ready Aged Shelf Corporations give you instant Time-In-Business and the essential structure lenders require to even review your application.
            </p>

            {/* Microcopy Under Button */}
            <p className="text-sm md:text-base text-white/80 bg-black/20 backdrop-blur-sm rounded-lg px-4 py-2">
              No cost. No pressure. We simply show you your 3 best-fit Shelf Corporations.
            </p>

            {/* Trust Line */}
            <p className="text-xs md:text-sm text-white/70 pt-4">
              In business since 2010. Thousands of entrepreneurs advised on strategic business funding.
            </p>
          </div>

          {/* Right Column - Reviews + Video */}
          <div className="flex flex-col justify-start">
            {/* Review Badges - Trustpilot, Google, Facebook */}
            <div className="grid grid-cols-3 gap-3 mb-4">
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

            {/* CTA Button Below Video */}
            <div className="pt-12 flex justify-center">
              <Button
                size="lg"
                className="font-bold text-sm tracking-wide px-8 py-6 rounded-xl group shadow-2xl hover:shadow-3xl transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-1 active:scale-95 active:translate-y-0"
                style={{
                  backgroundColor: '#c7a86d',
                  color: '#091e36',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 0, 0, 0.1)'
                }}
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Your Strategy Call
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-all duration-300" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
