"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone, Users, Package, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  // TODO: confirm numbers with client
  { label: "Happy Customers", value: "5,000+", icon: Users },
  { label: "Appliances Sold Monthly", value: "1,000+", icon: Package },
  { label: "Same-Week Delivery", value: "Available", icon: Truck },
];

const badges = [
  { text: "Up to 70% OFF", bg: "bg-brand-orange text-white" },
  { text: "Inspected & Tested", bg: "bg-brand-green text-white" },
  { text: "Alabama Local", bg: "bg-brand-navy text-white" },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };

  return (
    <section
      className="bg-brand-bg overflow-hidden"
      aria-label="Hero — Brand-Name Appliances at Liquidation Prices"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-orange bg-brand-orange/10 rounded-full px-3 py-1 mb-5">
                Alabama&apos;s #1 Appliance Liquidator
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.07 }}
              className="font-heading font-extrabold text-brand-navy text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] tracking-tight mb-5"
            >
              Brand-Name Home{" "}
              <span className="text-brand-orange">Appliances.</span>
              <br />
              Liquidation Prices.
            </motion.h1>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-brand-muted text-lg leading-relaxed mb-8 max-w-lg"
            >
              We buy overstock, open-box &amp; customer-return appliances in bulk
              from major US retailers — and pass the savings directly to you.{" "}
              <strong className="text-brand-text font-semibold">
                Save up to 70%
              </strong>{" "}
              on refrigerators, washers, microwaves &amp; more.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.21 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Button
                render={<Link href="/shop" />}
                className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold h-12 px-6 text-base gap-2"
              >
                Shop Today&apos;s Deals
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button
                render={<a href="tel:+13343549888" />}
                variant="outline"
                className="border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white h-12 px-6 text-base gap-2 font-semibold"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call Us Now
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap gap-6 text-sm"
            >
              {stats.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon
                    className="w-4 h-4 text-brand-orange shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-brand-text">
                      {value}
                    </strong>{" "}
                    <span className="text-brand-muted">{label}</span>
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Image + badges */}
          <motion.div
            className="relative"
            initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image
                src="https://picsum.photos/seed/appliance-hero/800/600"
                alt="Brand-name appliances available at heavily discounted liquidation prices"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/30 to-transparent" />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 flex flex-col gap-2">
              {badges.map(({ text, bg }) => (
                <span
                  key={text}
                  className={`${bg} px-3 py-1.5 rounded-full text-xs font-bold shadow-lg whitespace-nowrap`}
                >
                  {text}
                </span>
              ))}
            </div>

            {/* Decorative element */}
            <div
              className="absolute -bottom-6 -left-6 w-24 h-24 rounded-2xl bg-brand-orange/15 -z-10"
              aria-hidden="true"
            />
            <div
              className="absolute -top-6 -right-10 w-32 h-32 rounded-full bg-brand-navy/5 -z-10"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
