import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE } from "@/const";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

const navItems = [
  { name: "Inventory", href: "#inventory" },
  { name: "Features", href: "#features" },
  { name: "Funding", href: "#funding" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQs", href: "#faqs" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Logo Section - Separate from Navigation */}
      <div className="border-b border-border">
        <div className="container py-6">
          <Link href="/" className="flex justify-center md:justify-start">
            <img src={APP_LOGO} alt={APP_TITLE} className="h-32 md:h-36 w-auto" />
          </Link>
        </div>
      </div>

      {/* Navigation Section */}
      <div className="border-b border-border">
        <div className="container">
          <div className="flex h-16 items-center justify-between">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1 flex-1 justify-center">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <Button
                variant="outline"
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-semibold uppercase text-xs tracking-wide"
                onClick={() => window.location.href = 'tel:+17205342065'}
              >
                CALL NOW
              </Button>
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase text-xs tracking-wide"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                GET FREE ANALYSIS
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 mx-auto"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4 px-4">
                <Button
                  variant="outline"
                  className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-semibold uppercase text-xs tracking-wide"
                  onClick={() => window.location.href = 'tel:+17205342065'}
                >
                  CALL NOW
                </Button>
                <Button
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase text-xs tracking-wide"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  GET FREE ANALYSIS
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
