"use client";

import { useState, useEffect } from "react";
import { Phone, ArrowUp } from "lucide-react";
import { cn } from "cn";

export default function FloatingElements() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Floating Call button — mobile only */}
      <a
        href="tel:+13343549888"
        className={cn("fixed bottom-6 right-5 z-50 items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-sm font-semibold text-brand-dark shadow-lg transition-colors hover:bg-brand-orange-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/50 sm:hidden", showTop ? "flex" : "hidden")}
        aria-label="Call A1 Liquidation Bargain"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        Call Now
      </a>

      {/* Back to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0 })}
        className={cn(
          "fixed bottom-6 right-5 z-50 hidden sm:flex",
          "w-11 h-11 rounded-full bg-brand-navy text-white shadow-lg",
          "items-center justify-center hover:bg-brand-navy-light transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-navy/40",
          showTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
        tabIndex={showTop ? 0 : -1}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" aria-hidden="true" />
      </button>
    </>
  );
}
