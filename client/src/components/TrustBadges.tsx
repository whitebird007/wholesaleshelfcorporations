export default function TrustBadges() {
  return (
    <section className="py-12 bg-gradient-to-b from-gray-50 to-white border-y border-gray-200">
      <div className="container">
        <div className="flex flex-col items-center gap-10">
          {/* Review Badges: TrustPilot, Google, Facebook */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {/* TrustPilot */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center">
              <div className="text-sm font-semibold text-gray-800 mb-2">TrustPilot</div>
              <div className="flex items-center justify-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <div className="text-xs text-gray-600">4.8 (2,400+ reviews)</div>
            </div>

            {/* Google */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center">
              <div className="text-sm font-semibold text-gray-800 mb-2">Google</div>
              <div className="flex items-center justify-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <div className="text-xs text-gray-600">4.9 (1,850+ reviews)</div>
            </div>

            {/* Facebook */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-center">
              <div className="text-sm font-semibold text-gray-800 mb-2">Facebook</div>
              <div className="flex items-center justify-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <div className="text-xs text-gray-600">4.7 (3,200+ reviews)</div>
            </div>
          </div>
          {/* Payment Methods */}
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <img src="/badges/visa.png" alt="Visa" className="h-10 w-auto" />
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <img src="/badges/mastercard.png" alt="Mastercard" className="h-10 w-auto" />
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <img src="/badges/discover.png" alt="Discover" className="h-10 w-auto" />
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <img src="/badges/amex.png" alt="American Express" className="h-10 w-auto" />
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <img src="/badges/wire-transfer.png" alt="Wire Transfer" className="h-10 w-auto" />
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <img src="/badges/bitcoin.png" alt="Bitcoin" className="h-10 w-auto" />
            </div>
          </div>

          {/* Bottom Row: Security & Guarantee Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="hover:scale-105 transition-transform">
              <img src="/badges/lowest-price.png" alt="Lowest Price Guarantee" className="h-20 w-auto" />
            </div>
            <div className="hover:scale-105 transition-transform">
              <img src="/badges/clean-record.png" alt="100% Clean Record" className="h-20 w-auto" />
            </div>
            <div className="hover:scale-105 transition-transform">
              <img src="/badges/ssl-secure.png" alt="SSL Secure Transaction" className="h-20 w-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
