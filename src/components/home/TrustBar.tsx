"use client";

import { motion, useReducedMotion } from "framer-motion";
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="bg-white border-y border-slate-100"
      aria-label="Why trust A1 Liquidation Bargain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
        <motion.ul
          className="flex flex-wrap justify-center gap-x-8 gap-y-4"
          variants={shouldReduceMotion ? undefined : staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {items.map(({ icon: Icon, label }) => (
            <motion.li
              key={label}
              variants={shouldReduceMotion ? undefined : listItem}
              className="flex items-center gap-2 text-sm font-medium text-brand-text group"
            >
              <div className="w-7 h-7 rounded-lg bg-brand-green/10 flex items-center justify-center shrink-0 group-hover:bg-brand-green/20 transition-colors duration-200">
                <Icon className="w-4 h-4 text-brand-green" aria-hidden="true" />
              </div>
              {label}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
