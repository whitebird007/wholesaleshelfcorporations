import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE } from "@/const";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

const navItems = [
  { name: "INVENTORY", href: "#inventory", borderColor: "border-t-[3px] border-[oklch(0.65_0.20_45)]" },
  { name: "FEATURES", href: "#features", borderColor: "border-t-[3px] border-[oklch(0.60_0.25_300)]" },
  { name: "FUNDING", href: "#funding", borderColor: "border-t-[3px] border-[oklch(0.60_0.15_200)]" },
  { name: "PRICING", href: "#pricing", borderColor: "border-t-[3px] border-[oklch(0.65_0.22_340)]" },
  { name: "FAQS", href: "#faqs", borderColor: "border-t-[3px] border-[oklch(0.70_0.18_90)]" },
  { name: "CONTACT", href: "#contact", borderColor: "border-t-[3px] border-[oklch(0.55_0.22_25)]" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <img src={APP_LOGO} alt={APP_TITLE} className="h-10 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors ${item.borderColor} rounded-sm`}
              >
                {item.name}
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
            className="md:hidden p-2"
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
          <div className="md:hidden py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors ${item.borderColor} rounded-sm`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="flex flex-col space-y-2 pt-4">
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
    </header>
  );
}
