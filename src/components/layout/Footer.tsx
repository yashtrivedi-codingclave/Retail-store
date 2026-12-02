import Link from "next/link";
import { Phone, Mail, MapPin, Truck, Shield, RotateCcw, Star } from "lucide-react";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.26 8.26 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z"/>
    </svg>
  );
}

const trustItems = [
  { icon: Truck, text: "Free Local Delivery" },
  { icon: Shield, text: "Inspected & Tested" },
  { icon: RotateCcw, text: "Return Policy" },
  { icon: Star, text: "5,000+ Happy Customers" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white" role="contentinfo">
      {/* Trust bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {trustItems.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2.5">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-orange shrink-0">
                <Icon className="w-4 h-4 text-white" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-white/80">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="flex items-center justify-center w-10 h-10 rounded bg-brand-orange text-brand-dark font-heading font-black text-sm shrink-0">
                A1
              </span>
              <div>
                <p className="font-heading font-black text-base leading-tight tracking-tight">
                  A1 Liquidation Bargain
                </p>
                <p className="text-xs text-brand-orange font-semibold uppercase tracking-widest mt-0.5">
                  by Ascent Groups LLC
                </p>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-5">
              Brand-name home appliances at liquidation prices. Locally owned in
              Alabama — serving households, landlords, and resellers across the
              Southeast.
            </p>
            <div className="flex gap-2.5">
              {[
                { label: "Follow us on Facebook", Icon: FacebookIcon },
                { label: "Follow us on Instagram", Icon: InstagramIcon },
                { label: "Follow us on TikTok", Icon: TikTokIcon },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="p-2 rounded bg-white/10 hover:bg-brand-orange transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Shop */}
          <div>
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest mb-5 text-white/40 border-l-2 border-brand-orange pl-3">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["All Deals", "/shop"],
                ["Refrigerators", "/categories/refrigerators"],
                ["Washers & Dryers", "/categories/washers-dryers"],
                ["Microwaves & Ovens", "/categories/microwaves-ovens"],
                ["Kitchen Appliances", "/categories/kitchen-appliances"],
                ["Vacuums & Floor Care", "/categories/vacuums-floor-care"],
                ["TVs & Electronics", "/categories/tvs-electronics"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/60 hover:text-brand-orange transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest mb-5 text-white/40 border-l-2 border-brand-orange pl-3">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm mb-6">
              {[
                ["About Us", "/about"],
                ["Bulk / Pallet Deals", "#bulk-buyers"],
                ["Contact", "/contact"],
                ["FAQ", "#faq"],
                ["Return Policy", "/return-policy"],
                ["Privacy Policy", "/privacy"],
                ["Terms of Service", "/terms"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/60 hover:text-brand-orange transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="font-heading font-bold text-xs uppercase tracking-widest mb-5 text-white/40 border-l-2 border-brand-orange pl-3">
              Contact
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+13343549888"
                className="flex items-center gap-3 text-white/60 hover:text-brand-orange transition-colors"
              >
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-brand-orange/20 shrink-0">
                  <Phone className="w-3.5 h-3.5 text-brand-orange" aria-hidden="true" />
                </span>
                +1 (334) 354-9888
              </a>
              <a
                href="mailto:a1liquidationbargain@gmail.com"
                className="flex items-center gap-3 text-white/60 hover:text-brand-orange transition-colors"
              >
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-brand-orange/20 shrink-0">
                  <Mail className="w-3.5 h-3.5 text-brand-orange" aria-hidden="true" />
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">a1liquidationbargain@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-white/60">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-brand-orange/20 shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-orange" aria-hidden="true" />
                </span>
                Alabama, USA
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© 2026 Ascent Groups LLC. All rights reserved. | Alabama, USA</p>
          <p className="text-center sm:text-right max-w-lg">
            All brand names and trademarks belong to their respective owners.
            Ascent Groups LLC is an independent reseller and is not affiliated
            with any retailer or manufacturer.
          </p>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-sm text-white/70">
        Website by{" "}
        <a
          href="https://www.codivrasolutions.in/"
          className="font-semibold text-brand-orange underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Codivra Solutions
        </a>
      </p>
    </footer>
  );
}
