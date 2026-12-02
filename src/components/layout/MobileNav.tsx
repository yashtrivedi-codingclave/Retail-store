"use client";

import Link from "next/link";
import { Phone, Mail, ChevronRight, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop All Deals", href: "/shop" },
  { label: "Refrigerators", href: "/categories/refrigerators" },
  { label: "Washers & Dryers", href: "/categories/washers-dryers" },
  { label: "Microwaves & Ovens", href: "/categories/microwaves-ovens" },
  { label: "Kitchen Appliances", href: "/categories/kitchen-appliances" },
  { label: "Vacuums & Floor Care", href: "/categories/vacuums-floor-care" },
  { label: "Bulk / Pallet Deals", href: "/#bulk-buyers" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/#faq" },
];

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileNav({ open, onClose }: MobileNavProps) {
  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-60 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className="fixed inset-y-0 left-0 z-60 flex w-[calc(100%-1rem)] max-w-80 flex-col overflow-y-auto bg-brand-dark"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <p className="font-heading font-black text-white text-base tracking-tight">
              A1 Liquidation Bargain
            </p>
            <p className="text-xs text-brand-orange font-semibold uppercase tracking-widest mt-0.5">
              by Ascent Groups LLC
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-white/10 transition-colors text-white/60 hover:text-white"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="min-h-20 flex-1 overflow-y-auto overscroll-contain py-2" aria-label="Mobile navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center justify-between px-5 py-3.5 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-b-0"
                  onClick={onClose}
                >
                  {link.label}
                  <ChevronRight className="w-4 h-4 text-white/30" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer CTAs */}
        <div className="flex shrink-0 flex-col gap-3 border-t border-white/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <a
            href="tel:+13343549888"
            className={cn(buttonVariants({ className: "bg-brand-orange hover:bg-brand-orange-dark text-brand-dark w-full h-11 font-bold rounded" }))}
          >
            <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
            Call +1 (334) 354-9888
          </a>
          <a
            href="mailto:a1liquidationbargain@gmail.com"
            className={cn(buttonVariants({ variant: "ghost", className: "border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white w-full h-11 rounded" }))}
          >
            <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
            Email Us
          </a>
        </div>
      </div>
    </>
  );
}
