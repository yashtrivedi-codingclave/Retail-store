"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Phone, Search, ChevronDown, X, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import MobileNav from "./MobileNav";

const categoryLinks = [
  { label: "Refrigerators", href: "/categories/refrigerators" },
  { label: "Washers & Dryers", href: "/categories/washers-dryers" },
  { label: "Microwaves & Ovens", href: "/categories/microwaves-ovens" },
  { label: "Kitchen Appliances", href: "/categories/kitchen-appliances" },
  { label: "Vacuums & Floor Care", href: "/categories/vacuums-floor-care" },
  { label: "Air Conditioners & Fans", href: "/categories/air-conditioners-fans" },
  { label: "Dishwashers", href: "/categories/dishwashers" },
  { label: "TVs & Electronics", href: "/categories/tvs-electronics" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 bg-white transition-all duration-200",
          scrolled ? "shadow-md py-2" : "py-3 border-b border-slate-100"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded"
            aria-label="A1 Liquidation Bargain — Home"
          >
            <span
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-brand-navy text-white font-heading font-bold text-sm shrink-0"
              aria-hidden="true"
            >
              A1
            </span>
            <span className="font-heading font-bold text-brand-navy leading-tight hidden sm:block">
              <span className="text-base block">A1 Liquidation</span>
              <span className="text-xs font-medium text-brand-orange block -mt-0.5">
                Bargain
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 ml-4 flex-1" aria-label="Main navigation">
            <Link
              href="/"
              className="px-3 py-2 text-sm font-medium text-brand-text hover:text-brand-navy rounded-lg hover:bg-brand-bg transition-colors"
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="px-3 py-2 text-sm font-medium text-brand-text hover:text-brand-navy rounded-lg hover:bg-brand-bg transition-colors"
            >
              Shop
            </Link>

            {/* Categories dropdown */}
            <div className="relative" onMouseLeave={() => setCatOpen(false)}>
              <button
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-brand-text hover:text-brand-navy rounded-lg hover:bg-brand-bg transition-colors"
                onMouseEnter={() => setCatOpen(true)}
                onClick={() => setCatOpen((o) => !o)}
                aria-haspopup="true"
                aria-expanded={catOpen}
              >
                Categories
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform",
                    catOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
              {catOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-50">
                  {categoryLinks.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className="block px-4 py-2 text-sm text-brand-text hover:bg-brand-bg hover:text-brand-navy transition-colors"
                      onClick={() => setCatOpen(false)}
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="#bulk-buyers"
              className="px-3 py-2 text-sm font-medium text-brand-text hover:text-brand-navy rounded-lg hover:bg-brand-bg transition-colors"
            >
              Bulk / Pallet Deals
            </Link>
            <Link
              href="/about"
              className="px-3 py-2 text-sm font-medium text-brand-text hover:text-brand-navy rounded-lg hover:bg-brand-bg transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="px-3 py-2 text-sm font-medium text-brand-text hover:text-brand-navy rounded-lg hover:bg-brand-bg transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Search */}
            <div className="relative hidden sm:block">
              {searchOpen ? (
                <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-1.5 bg-brand-bg">
                  <Search className="w-4 h-4 text-brand-muted shrink-0" aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Search appliances…"
                    autoFocus
                    className="text-sm outline-none bg-transparent w-44 placeholder:text-brand-muted"
                    aria-label="Search appliances"
                    onBlur={() => setSearchOpen(false)}
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-brand-muted hover:text-brand-text"
                    aria-label="Close search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded-lg hover:bg-brand-bg text-brand-muted hover:text-brand-navy transition-colors"
                  aria-label="Open search"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            <a
              href="tel:+13343549888"
              className="hidden md:flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-brand-navy border border-brand-navy/20 rounded-lg hover:bg-brand-navy hover:text-white transition-colors"
              aria-label="Call us"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline">(334) 354-9888</span>
            </a>

            <Button
              render={<Link href="/shop" />}
              className="hidden sm:flex bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold gap-1.5 h-9"
            >
              <Tag className="w-4 h-4" aria-hidden="true" />
              Shop Deals
            </Button>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-brand-bg text-brand-text transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
