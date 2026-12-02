"use client";

import Link from "next/link";
import { Phone, Mail, ChevronRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop All Deals", href: "/shop" },
  { label: "Refrigerators", href: "/categories/refrigerators" },
  { label: "Washers & Dryers", href: "/categories/washers-dryers" },
  { label: "Microwaves & Ovens", href: "/categories/microwaves-ovens" },
  { label: "Kitchen Appliances", href: "/categories/kitchen-appliances" },
  { label: "Vacuums & Floor Care", href: "/categories/vacuums-floor-care" },
  { label: "Bulk / Pallet Deals", href: "#bulk-buyers" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "#faq" },
];

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileNav({ open, onClose }: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="left" className="w-80 p-0 flex flex-col">
        <SheetHeader className="border-b p-4">
          <SheetTitle className="text-brand-navy font-heading text-xl font-bold">
            A1 Liquidation Bargain
          </SheetTitle>
        </SheetHeader>
        <nav className="flex-1 overflow-y-auto py-2">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center justify-between px-4 py-3 text-sm font-medium text-brand-text hover:bg-brand-bg hover:text-brand-navy transition-colors"
                  onClick={onClose}
                >
                  {link.label}
                  <ChevronRight className="w-4 h-4 text-brand-muted" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t p-4 flex flex-col gap-3">
          <Button
            render={<a href="tel:+13343549888" />}
            className="bg-brand-orange hover:bg-brand-orange-dark text-white w-full h-11"
          >
            <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
            Call +1 (334) 354-9888
          </Button>
          <Button
            render={<a href="mailto:a1liquidationbargain@gmail.com" />}
            variant="outline"
            className="w-full h-11"
          >
            <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
            Email Us
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
