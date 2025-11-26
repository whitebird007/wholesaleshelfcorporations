import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { APP_LOGO, APP_TITLE } from "@/const";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Funding Program", href: "/funding-program" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Credit-Ready Features", href: "/credit-ready-features" },
    { label: "Private Inventory", href: "/private-inventory" },
    { label: "FAQs", href: "/faqs" },
  ];

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-white shadow-md" style={{
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e5e7eb'
    }}>
      <div className="container max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        {/* Logo with Text */}
        <Link href="/" className="flex items-center gap-3 font-bold">
          {APP_LOGO && (
            <img src={APP_LOGO} alt="Logo" className="h-20 w-auto" />
          )}
          <span className="text-lg text-[#091e36] hidden sm:inline">Wholesale Shelf</span>
        </Link>

        {/* Desktop Navigation - Pushed to Right */}
        <div className="hidden md:flex items-center gap-8 ml-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-700 hover:text-[#c7a86d] transition-colors font-medium"
            >
              {link.label}
            </Link>
          ))}
          <button className="bg-[#c7a86d] text-[#091e36] px-6 py-2 rounded-lg font-semibold hover:bg-[#b39a5f] transition-colors">
            Book Strategy Call
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="h-6 w-6 text-[#091e36]" />
          ) : (
            <Menu className="h-6 w-6 text-[#091e36]" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-[#c7a86d] transition-colors font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button className="bg-[#c7a86d] text-[#091e36] px-6 py-2 rounded-lg font-semibold hover:bg-[#b39a5f] transition-colors w-full">
              Book Strategy Call
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
