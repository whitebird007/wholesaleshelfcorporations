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
    <nav className="sticky top-0 left-0 right-0 z-50 bg-white shadow-md w-full" style={{
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e5e7eb',
      position: 'sticky',
      top: '0',
      left: '0',
      right: '0',
      width: '100%'
    }}>
      <div className="w-full px-4 md:px-8 lg:px-12 py-2 flex items-center justify-between">
        {/* Logo Only - Larger Size */}
        <Link href="/" className="flex items-center flex-shrink-0">
          {APP_LOGO && (
            <img src={APP_LOGO} alt="Logo" className="h-24 w-auto" style={{ minWidth: '280px', objectFit: 'contain' }} />
          )}
        </Link>

        {/* Desktop Navigation - Pushed to Far Right */}
        <div className="hidden md:flex items-center gap-10 ml-auto mr-0">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-700 hover:text-[#c7a86d] transition-colors font-medium text-sm whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
          <button className="bg-[#c7a86d] text-[#091e36] px-5 py-2 rounded-lg font-semibold hover:bg-[#b39a5f] transition-colors text-sm whitespace-nowrap">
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
        <div className="md:hidden bg-white border-t border-gray-200 w-full">
          <div className="w-full px-4 md:px-8 lg:px-12 py-3 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-[#c7a86d] transition-colors font-medium text-sm py-1"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button className="bg-[#c7a86d] text-[#091e36] px-5 py-2 rounded-lg font-semibold hover:bg-[#b39a5f] transition-colors w-full text-sm">
              Book Strategy Call
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
