"use client";

import { useState } from "react";
import { X, Truck, Phone } from "lucide-react";
import { cn } from "cn";

export default function TopBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-brand-navy text-white py-2 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 text-sm text-center flex-wrap">
        <span className="flex items-center gap-1.5">
          <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
          Local Delivery Available Across Alabama
        </span>
        <span className="hidden sm:inline text-white/40" aria-hidden="true">
          |
        </span>
        <span className="flex items-center gap-1.5">
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <a
            href="tel:+13343549888"
            className="hover:underline font-medium"
            aria-label="Call us at +1 334 354 9888"
          >
            Call: +1 (334) 354-9888
          </a>
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className={cn(
          "absolute right-3 top-1/2 -translate-y-1/2",
          "sm:hidden p-1 rounded hover:bg-white/10 transition-colors",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/50"
        )}
        aria-label="Dismiss announcement"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
