import { Mail, Phone, Package2, Layers, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const perks = [
  {
    icon: Layers,
    text: "Mixed appliance pallets — refrigerators, washers, small appliances",
  },
  {
    icon: Package2,
    text: "Truckload options available for large-volume buyers",
  },
  { icon: Home, text: "Property-manager packages for Airbnb / rental units" },
];

export default function BulkBuyers() {
  return (
    <section
      id="bulk-buyers"
      className="bg-brand-navy py-16 sm:py-20"
      aria-labelledby="bulk-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-orange bg-brand-orange/20 rounded-full px-3 py-1 mb-4">
            For Resellers &amp; Landlords
          </span>
          <h2
            id="bulk-heading"
            className="font-heading font-bold text-white text-3xl sm:text-4xl mb-4"
          >
            Are You a Reseller or Landlord?
            <br />
            <span className="text-brand-orange">
              Buy Pallets &amp; Bulk Lots at Wholesale Prices.
            </span>
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            We supply flippers, landlords, Airbnb operators, and small retailers
            with discounted appliance lots. Tell us what you need — we&apos;ll
            put together a package.
          </p>
        </div>

        <ul className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
          {perks.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-4 text-sm text-white/90 max-w-xs"
            >
              <Icon className="w-5 h-5 text-brand-orange shrink-0" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            render={<a href="mailto:a1liquidationbargain@gmail.com?subject=Bulk%20Pricing%20Inquiry" aria-label="Request bulk pricing via email" />}
            className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold h-12 px-8 text-base gap-2"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            Request Bulk Pricing
          </Button>
          <Button
            render={<a href="tel:+13343549888" aria-label="Call to discuss bulk orders" />}
            variant="outline"
            className="border-white/30 text-white hover:bg-white hover:text-brand-navy h-12 px-8 text-base gap-2 font-semibold"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call +1 (334) 354-9888
          </Button>
        </div>
      </div>
    </section>
  );
}
