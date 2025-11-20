export default function TrustBadges() {
  return (
    <section className="py-8 bg-[#1e3a8a]">
      <div className="container">
        <div className="flex flex-col items-center gap-6">
          {/* Payment Methods Row */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {/* Visa */}
            <div className="bg-white rounded-lg px-4 py-2 shadow-md">
              <svg className="h-8 w-auto" viewBox="0 0 48 16" fill="none">
                <rect width="48" height="16" rx="2" fill="white"/>
                <path d="M19.5 3L17.8 13H15.3L17 3H19.5ZM28.3 8.7L29.5 5.3L30.2 8.7H28.3ZM31.2 13H33.5L31.5 3H29.3C28.9 3 28.6 3.2 28.4 3.5L25 13H27.5L28 11.5H31L31.2 13ZM24.5 8.8C24.5 6.8 21.5 6.7 21.5 5.8C21.5 5.5 21.8 5.2 22.4 5.1C22.7 5.1 23.5 5 24.4 5.4L24.9 3.2C24.3 3 23.5 2.8 22.5 2.8C20.2 2.8 18.6 4 18.6 5.8C18.6 7.1 19.8 7.8 20.7 8.2C21.6 8.6 21.9 8.9 21.9 9.2C21.9 9.7 21.3 10 20.7 10C19.7 10 19.2 9.8 18.4 9.5L17.9 11.7C18.7 12 19.9 12.2 21.1 12.2C23.6 12.2 25.2 11 25.2 9.1L24.5 8.8ZM14.5 3L10.5 13H8L6 4.7C5.9 4.3 5.8 4.1 5.5 3.9C4.9 3.6 4 3.3 3.2 3.1L3.3 3H7.3C7.8 3 8.2 3.3 8.3 3.9L9.3 9.5L11.9 3H14.5Z" fill="#1434CB"/>
              </svg>
            </div>

            {/* Mastercard */}
            <div className="bg-white rounded-lg px-4 py-2 shadow-md">
              <svg className="h-8 w-auto" viewBox="0 0 48 32" fill="none">
                <circle cx="18" cy="16" r="10" fill="#EB001B"/>
                <circle cx="30" cy="16" r="10" fill="#F79E1B"/>
                <path d="M24 8.5C22 10.5 20.8 13.1 20.8 16C20.8 18.9 22 21.5 24 23.5C26 21.5 27.2 18.9 27.2 16C27.2 13.1 26 10.5 24 8.5Z" fill="#FF5F00"/>
              </svg>
            </div>

            {/* Discover */}
            <div className="bg-white rounded-lg px-4 py-2 shadow-md">
              <svg className="h-8 w-auto" viewBox="0 0 48 16" fill="none">
                <rect width="48" height="16" rx="2" fill="white"/>
                <path d="M40 8C40 10.8 37.8 13 35 13C32.2 13 30 10.8 30 8C30 5.2 32.2 3 35 3C37.8 3 40 5.2 40 8Z" fill="#FF6000"/>
                <text x="4" y="11" fontFamily="Arial" fontSize="8" fontWeight="bold" fill="#000">DISCOVER</text>
              </svg>
            </div>

            {/* American Express */}
            <div className="bg-[#006FCF] rounded-lg px-4 py-2 shadow-md">
              <svg className="h-8 w-auto" viewBox="0 0 48 16" fill="none">
                <text x="4" y="11" fontFamily="Arial" fontSize="7" fontWeight="bold" fill="white">AMEX</text>
              </svg>
            </div>

            {/* Wire Transfer */}
            <div className="bg-white rounded-lg px-4 py-2 shadow-md">
              <svg className="h-8 w-auto" viewBox="0 0 48 16" fill="none">
                <text x="2" y="11" fontFamily="Arial" fontSize="6" fontWeight="bold" fill="#1e3a8a">WIRE</text>
              </svg>
            </div>

            {/* Lowest Price Guarantee Badge */}
            <div className="relative">
              <svg className="h-16 w-16" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="48" fill="#DC2626" stroke="#fff" strokeWidth="2"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="3 3"/>
                <text x="50" y="35" textAnchor="middle" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="white">LOWEST</text>
                <text x="50" y="48" textAnchor="middle" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="white">PRICE</text>
                <text x="50" y="61" textAnchor="middle" fontFamily="Arial" fontSize="9" fontWeight="bold" fill="white">GUARANTEE</text>
              </svg>
            </div>

            {/* 100% Clean Record Badge */}
            <div className="relative">
              <svg className="h-16 w-16" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="48" fill="#F59E0B" stroke="#fff" strokeWidth="2"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="3 3"/>
                <text x="50" y="35" textAnchor="middle" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="white">100%</text>
                <text x="50" y="50" textAnchor="middle" fontFamily="Arial" fontSize="9" fontWeight="bold" fill="white">CLEAN</text>
                <text x="50" y="63" textAnchor="middle" fontFamily="Arial" fontSize="9" fontWeight="bold" fill="white">RECORD</text>
              </svg>
            </div>

            {/* SSL Secure Transaction Badge */}
            <div className="relative">
              <svg className="h-16 w-16" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="48" fill="#10B981" stroke="#fff" strokeWidth="2"/>
                <path d="M50 25 L60 35 L50 45 L40 35 Z" fill="white"/>
                <rect x="35" y="40" width="30" height="35" rx="3" fill="white"/>
                <circle cx="50" cy="57" r="4" fill="#10B981"/>
                <rect x="48" y="57" width="4" height="10" fill="#10B981"/>
                <text x="50" y="90" textAnchor="middle" fontFamily="Arial" fontSize="8" fontWeight="bold" fill="white">SSL</text>
              </svg>
            </div>

            {/* Bitcoin */}
            <div className="bg-white rounded-lg px-4 py-2 shadow-md">
              <svg className="h-8 w-auto" viewBox="0 0 48 16" fill="none">
                <circle cx="8" cy="8" r="7" fill="#F7931A"/>
                <text x="8" y="11" textAnchor="middle" fontFamily="Arial" fontSize="10" fontWeight="bold" fill="white">₿</text>
                <text x="20" y="11" fontFamily="Arial" fontSize="7" fontWeight="bold" fill="#F7931A">bitcoin</text>
              </svg>
            </div>
          </div>

          {/* Security Badges Row */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {/* Secure SSL Badge */}
            <div className="bg-white rounded-lg px-4 py-2 shadow-md flex items-center gap-2">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L4 6V11C4 16 7.5 20.5 12 22C16.5 20.5 20 16 20 11V6L12 2Z" fill="#10B981"/>
                <path d="M10 13L8 11L7 12L10 15L17 8L16 7L10 13Z" fill="white"/>
              </svg>
              <div>
                <div className="text-xs font-bold text-gray-800">Secure SSL</div>
                <div className="text-[10px] text-gray-600">Verified by TrustIndex</div>
              </div>
            </div>

            {/* Certified Secure Badge */}
            <div className="bg-white rounded-lg px-4 py-2 shadow-md flex items-center gap-2">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L4 6V11C4 16 7.5 20.5 12 22C16.5 20.5 20 16 20 11V6L12 2Z" fill="#10B981"/>
                <path d="M10 13L8 11L7 12L10 15L17 8L16 7L10 13Z" fill="white"/>
              </svg>
              <div>
                <div className="text-xs font-bold text-gray-800">Certified Secure</div>
                <div className="text-[10px] text-gray-600">Verified by TrustIndex</div>
              </div>
            </div>

            {/* Secure Checkout Badge */}
            <div className="bg-white rounded-lg px-4 py-2 shadow-md flex items-center gap-2">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L4 6V11C4 16 7.5 20.5 12 22C16.5 20.5 20 16 20 11V6L12 2Z" fill="#10B981"/>
                <path d="M10 13L8 11L7 12L10 15L17 8L16 7L10 13Z" fill="white"/>
              </svg>
              <div>
                <div className="text-xs font-bold text-gray-800">Secure Checkout</div>
                <div className="text-[10px] text-gray-600">Verified by TrustIndex</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
