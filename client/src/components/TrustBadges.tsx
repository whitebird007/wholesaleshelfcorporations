export default function TrustBadges() {
  return (
    <section className="py-12 bg-gradient-to-b from-gray-50 to-white border-y border-gray-200">
      <div className="container">
        <div className="flex flex-col items-center gap-10">
          {/* Top Row: Payment Methods */}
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
