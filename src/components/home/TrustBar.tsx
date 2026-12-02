"use client";

import { motion } from "framer-motion";
import { CheckCircle, DollarSign, Truck, RefreshCw, ShieldCheck } from "lucide-react";
import { staggerFast, listItem, viewport } from "@/lib/motion";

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
      className="border-b border-brand-border bg-brand-orange-light"
      aria-label="Why trust A1 Liquidation Bargain"
    >
      <div className="max-w-7xl mx-auto px-5 py-4 sm:px-10">
        <motion.ul
          className="flex flex-wrap justify-center gap-x-8 gap-y-4"
          variants={staggerFast}
          initial="hidden"
          data-scroll-reveal
          whileInView="visible"
          viewport={viewport}
        >
          {items.map(({ icon: Icon, label }) => (
            <motion.li
              key={label}
              variants={listItem}
              className="flex items-center gap-2.5 text-sm font-semibold text-brand-dark"
            >
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-brand-orange shrink-0">
                <Icon className="w-3.5 h-3.5 text-brand-dark" aria-hidden="true" />
              </span>
              {label}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
