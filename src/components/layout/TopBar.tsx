"use client";

import { useState } from "react";
import { X, Truck, Phone, Shield } from "lucide-react";

const items = [
  { icon: Truck, text: "Free Local Delivery Across Alabama" },
  { icon: Phone, text: "Call: +1 (334) 354-9888", href: "tel:+13343549888" },
  { icon: Shield, text: "Inspected & Tested Appliances" },
];

export default function TopBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="bg-brand-dark text-white py-2.5 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-6">
        {items.map(({ icon: Icon, text, href }, i) => (
          <span key={i} className={i === 0 ? "flex items-center gap-2 text-xs font-bold" : "hidden items-center gap-2 text-xs font-medium sm:flex"}>
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-orange shrink-0">
              <Icon className="w-3 h-3 text-brand-dark" aria-hidden="true" />
            </span>
            {href ? (
              <a href={href} className="hover:text-brand-orange transition-colors">
                {text}
              </a>
            ) : (
              <span className="text-white/80">{text}</span>
            )}
          </span>
        ))}
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        aria-label="Dismiss announcement bar"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
