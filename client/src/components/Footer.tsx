import { APP_TITLE } from "@/const";
import { Phone, Mail } from "lucide-react";

const footerLinks = {
  services: [
    { name: "Aged Corp Inventory", href: "#inventory" },
    { name: "Free Features", href: "#features" },
    { name: "Funding Program", href: "#funding" },
    { name: "Pricing", href: "#pricing" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "FAQs", href: "#faqs" },
    { name: "Contact", href: "#contact" },
    { name: "Testimonials", href: "#testimonials" },
  ],
  solutions: [
    { name: "Corporate Credit", href: "#funding" },
    { name: "Asset Protection", href: "#features" },
    { name: "Government Contracts", href: "#features" },
    { name: "USA Expansion", href: "#features" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">{APP_TITLE}</h3>
            <p className="text-sm text-background/70 mb-6">
              Providing credit-ready aged shelf corporations with funding capabilities up to $750,000 per corporation.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <Phone className="h-4 w-4 mr-2 text-[oklch(0.75_0.20_160)]" />
                <a href="tel:+17205342065" className="hover:text-[oklch(0.75_0.20_160)] transition-colors">
                  +1 (720) 534-2065
                </a>
              </div>
              <div className="flex items-center text-sm">
                <Mail className="h-4 w-4 mr-2 text-[oklch(0.75_0.20_160)]" />
                <a href="mailto:info@wholesaleshelfcorporations.com" className="hover:text-[oklch(0.75_0.20_160)] transition-colors">
                  info@wholesaleshelfcorporations.com
                </a>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-background/70">
              Copyright © {new Date().getFullYear()} {APP_TITLE}. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#privacy" className="text-sm text-background/70 hover:text-background transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-sm text-background/70 hover:text-background transition-colors">
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
