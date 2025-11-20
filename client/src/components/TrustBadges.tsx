export default function TrustBadges() {
  return (
    <section className="py-8 bg-[#1e3a8a]">
      <div className="container">
        <div className="flex flex-col items-center gap-8">
          {/* Payment Methods Row */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            <img src="/badges/visa.png" alt="Visa" className="h-12 md:h-14 w-auto" />
            <img src="/badges/mastercard.png" alt="Mastercard" className="h-12 md:h-14 w-auto" />
            <img src="/badges/discover.png" alt="Discover" className="h-12 md:h-14 w-auto" />
            <img src="/badges/amex.png" alt="American Express" className="h-12 md:h-14 w-auto" />
            <img src="/badges/wire-transfer.png" alt="Wire Transfer" className="h-12 md:h-14 w-auto" />
            <img src="/badges/lowest-price.png" alt="Lowest Price Guarantee" className="h-16 md:h-20 w-auto" />
            <img src="/badges/clean-record.png" alt="100% Clean Record" className="h-16 md:h-20 w-auto" />
            <img src="/badges/ssl-secure.png" alt="SSL Secure" className="h-16 md:h-20 w-auto" />
            <img src="/badges/bitcoin.png" alt="Bitcoin Accepted" className="h-12 md:h-14 w-auto" />
          </div>

          {/* Security Badges Row */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <img src="/badges/secure-ssl.png" alt="Secure SSL - Verified by TrustIndex" className="h-12 md:h-14 w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
