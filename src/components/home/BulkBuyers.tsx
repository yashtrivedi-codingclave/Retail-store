"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Package2, Layers, Home } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { fadeUp, staggerContainer, cardItem, viewport } from "@/lib/motion";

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
      className="bg-brand-dark py-16 sm:py-20 relative overflow-hidden"
      aria-labelledby="bulk-heading"
    >
      {/* Background decorative orbs */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-brand-orange/5 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 right-0 w-96 h-96 rounded-full bg-white/3 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          className="max-w-2xl mx-auto text-center mb-10"
          variants={fadeUp}
          initial="hidden"
          data-scroll-reveal
          whileInView="visible"
          viewport={viewport}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-orange bg-brand-orange/20 rounded-full px-3 py-1 mb-4 border border-brand-orange/30">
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
        </motion.div>

        <motion.ul
          className="mx-auto mb-8 grid max-w-5xl gap-3 md:grid-cols-3 md:gap-4"
          variants={staggerContainer}
          initial="hidden"
          data-scroll-reveal
          whileInView="visible"
          viewport={viewport}
        >
          {perks.map(({ icon: Icon, text }) => (
            <motion.li
              key={text}
              variants={cardItem}
              className="flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 rounded-xl px-5 py-4 text-sm text-white/90 transition-all duration-200 cursor-default"
            >
              <Icon className="w-5 h-5 text-brand-orange shrink-0" aria-hidden="true" />
              {text}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          className="mx-auto grid max-w-sm gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center"
          variants={fadeUp}
          initial="hidden"
          data-scroll-reveal
          whileInView="visible"
          viewport={viewport}
        >
          <a
            href="mailto:a1liquidationbargain@gmail.com?subject=Bulk%20Pricing%20Inquiry" aria-label="Request bulk pricing via email"
            className={cn(buttonVariants({ className: "bg-brand-orange hover:bg-brand-orange-dark text-brand-dark font-bold min-h-12 px-4 sm:px-8 text-base gap-2 rounded shadow-none transition-all duration-200" }))}
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            Request Bulk Pricing
          </a>
          <a
            href="tel:+13343549888" aria-label="Call to discuss bulk orders"
            className={cn(buttonVariants({ variant: "ghost", className: "border-2 border-white/30 bg-transparent text-white hover:bg-white hover:text-brand-dark min-h-12 px-4 sm:px-8 text-base gap-2 font-bold rounded transition-all duration-200" }))}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call +1 (334) 354-9888
          </a>
        </motion.div>
      </div>
    </section>
  );
}
