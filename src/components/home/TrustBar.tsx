import { CheckCircle, DollarSign, Truck, RefreshCw, ShieldCheck } from "lucide-react";

const items = [
  { icon: CheckCircle, label: "Every Item Inspected" },
  { icon: DollarSign, label: "Up to 70% Below Retail" },
  { icon: Truck, label: "Local Delivery & Pickup" },
  { icon: RefreshCw, label: "Hassle-Free Return Policy" },
  { icon: ShieldCheck, label: "Secure Payments" },
];

export default function TrustBar() {
  return (
    <section
      className="bg-white border-y border-slate-100"
      aria-label="Why trust A1 Liquidation Bargain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          {items.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2 text-sm font-medium text-brand-text"
            >
              <Icon
                className="w-5 h-5 text-brand-green shrink-0"
                aria-hidden="true"
              />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
