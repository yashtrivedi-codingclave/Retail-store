"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Phone, Search, X, Tag } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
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
          scrolled ? "shadow-md" : "border-b border-brand-border"
        )}
      >
        {/* Main header row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded"
            aria-label="A1 Liquidation Bargain — Home"
          >
            <span
              className="flex items-center justify-center w-10 h-10 -rotate-3 bg-brand-orange text-brand-dark font-heading font-black text-sm shrink-0"
              aria-hidden="true"
            >
              A1
            </span>
            <span className="font-heading font-bold text-brand-dark leading-tight">
              <span className="text-[15px] block tracking-tight">A1 Liquidation</span>
              <span className="text-[11px] font-extrabold text-brand-muted block -mt-0.5 tracking-wide uppercase">
                Bargain
              </span>
            </span>
          </Link>

          {/* Search bar — prominent center */}
          <form action="/shop" role="search" className="mx-auto hidden max-w-xl flex-1 md:block">
            <div
              className={cn(
                "flex items-center gap-2 border-2 rounded px-3 py-2 bg-brand-surface transition-all duration-200",
                searchOpen
                  ? "border-brand-orange"
                  : "border-brand-border hover:border-brand-dark/30"
              )}
            >
              <Search className="w-4 h-4 text-brand-muted shrink-0" aria-hidden="true" />
              <input
                type="search" name="q"
                placeholder="Search appliances…"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-brand-muted"
                aria-label="Search appliances"
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
              />
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-2 ml-auto md:ml-0">
            <button
              className="md:hidden p-2 rounded text-brand-muted hover:text-brand-dark transition-colors"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Toggle search"
            >
              <Search className="w-5 h-5" />
            </button>

            <a
              href="tel:+13343549888"
              className="hidden md:flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-brand-dark border-2 border-brand-dark/20 rounded hover:border-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-200"
              aria-label="Call us"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline">(334) 354-9888</span>
            </a>

            <Link
              href="/shop"
              className={cn(buttonVariants({ className: "hidden sm:flex bg-brand-orange hover:bg-brand-orange-dark text-brand-dark font-bold gap-1.5 h-9 rounded px-4 shadow-none" }))}
            >
              <Tag className="w-4 h-4" aria-hidden="true" />
              Shop Deals
            </Link>

            <button
              className="lg:hidden p-2 rounded text-brand-dark transition-colors hover:bg-brand-surface"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        {searchOpen && (
          <form action="/shop" role="search" className="px-4 pb-3 md:hidden">
            <div className="flex items-center gap-2 border-2 border-brand-orange rounded px-3 py-2 bg-brand-surface">
              <Search className="w-4 h-4 text-brand-muted shrink-0" aria-hidden="true" />
              <input
                type="search" name="q"
                placeholder="Search appliances…"
                autoFocus
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-brand-muted"
                aria-label="Search appliances"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="text-brand-muted" aria-label="Close search">
                <X className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Category nav strip */}
        <nav
          className="hidden border-t border-brand-border bg-brand-surface lg:block"
          aria-label="Category navigation"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center flex-wrap justify-center gap-0">
            {categoryLinks.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="px-2.5 py-2.5 text-xs font-semibold text-brand-muted hover:bg-brand-orange hover:text-brand-dark transition-colors whitespace-nowrap border-r border-brand-border last:border-r-0"
              >
                {cat.label}
              </Link>
            ))}
            <Link
              href="/#bulk-buyers"
              className="px-2.5 py-2.5 text-xs font-bold text-brand-dark hover:bg-brand-orange transition-colors whitespace-nowrap"
            >
              Bulk / Pallet Deals →
            </Link>
          </div>
        </nav>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
