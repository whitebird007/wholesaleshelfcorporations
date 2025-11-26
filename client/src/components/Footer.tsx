import { APP_TITLE } from "@/const";
import { Phone, Mail } from "lucide-react";

const footerLinks = {
  support: [
    { name: "Support", href: "#support" },
    { name: "Refer a Friend", href: "#refer" },
    { name: "Payment", href: "#payment" },
    { name: "Sign Docs", href: "#docs" },
    { name: "Credit Monitoring", href: "#monitoring" },
    { name: "Resources", href: "#resources" },
  ],
  legal: [
    { name: "Terms of Use", href: "#terms" },
    { name: "FTC Disclosures", href: "#ftc" },
    { name: "Privacy Policy", href: "#privacy" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#091e36] text-white">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info - Column 1 */}
          <div>
            <h3 className="text-lg font-bold mb-4">WholesaleShelfCorporations.com</h3>
            <p className="text-sm text-gray-300 mb-2">
              Largest Private Inventory of Credit-Ready Shelf Corporations
            </p>
            <p className="text-sm text-gray-300">
              Established 2010 — 14+ Years of Experience
            </p>
          </div>

          {/* Support Links - Column 2 */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-white">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-[#c7a86d] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links - Column 3 */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-white">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-[#c7a86d] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact - Column 4 */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4 text-white">Contact</h4>
            <div className="space-y-4 text-sm text-gray-300">
              <div>
                <p className="font-semibold text-white mb-2">Address</p>
                <p>5500 Greenwood Plaza Blvd</p>
                <p>Suite 130</p>
                <p>Greenwood Village, CO 80111</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Contact</p>
                <p>
                  <a href="mailto:support@wholesaleshelfcorporations.com" className="hover:text-[#c7a86d] transition-colors">
                    support@wholesaleshelfcorporations.com
                  </a>
                </p>
                <p>
                  <a href="tel:+17205342065" className="hover:text-[#c7a86d] transition-colors">
                    (720) 534-2065
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700">
          <div className="text-center">
            <p className="text-sm text-gray-300">
              © WholesaleShelfCorporations.com. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
