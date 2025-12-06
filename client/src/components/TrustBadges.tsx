export default function TrustBadges() {
  return (
    <section className="py-12 bg-gradient-to-b from-gray-50 to-white border-y border-gray-200">
      <div className="container">
        <div className="flex flex-col items-center gap-10">
          {/* Security & Guarantee Badges */}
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
