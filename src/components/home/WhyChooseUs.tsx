"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  DollarSign,
  Award,
  MapPin,
  CheckCircle,
  Headphones,
  RefreshCw,
} from "lucide-react";
import { slideLeft, slideRight, staggerContainer, listItem, fadeUp, viewport } from "@/lib/motion";

const benefits = [
  {
    icon: DollarSign,
    title: "Huge Savings",
    description: "30–70% below regular retail on brand-name appliances every day.",
  },
  {
    icon: Award,
    title: "Trusted Brands",
    description:
      "We carry Samsung, LG, Whirlpool, GE, Frigidaire, Ninja, Keurig, and more.",
  },
  {
    icon: MapPin,
    title: "Locally Owned in Alabama",
    description:
      "Born and based in Alabama — we serve our neighbors, not shareholders.",
  },
  {
    icon: CheckCircle,
    title: "Every Item Tested",
    description:
      "Zero guesswork. Every appliance is inspected and graded before it hits our floor.",
  },
  {
    icon: Headphones,
    title: "Friendly Support",
    description:
      "Call or visit us and talk to a real person — no chatbots, no runaround.",
  },
  {
    icon: RefreshCw,
    title: "New Stock Arriving Weekly",
    description:
      "Fresh inventory every week from major retailers. Something new is always coming in.",
  },
];

const brands = [
  "Samsung",
  "LG",
  "Whirlpool",
  "GE",
  "Frigidaire",
  "Ninja",
  "Keurig",
  "Dyson",
];

export default function WhyChooseUs() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="bg-brand-surface py-16 sm:py-20"
      aria-labelledby="why-choose-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div
            className="relative order-2 lg:order-1"
            variants={shouldReduceMotion ? undefined : slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="rounded overflow-hidden shadow-xl aspect-[4/3] border border-brand-border">
              <Image
                src="https://picsum.photos/seed/appliance-store/700/525"
                alt="A1 Liquidation Bargain showroom with brand-name appliances at discount prices"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
            {/* Stat card overlay */}
            <motion.div
              className="absolute -bottom-5 -right-5 bg-white rounded shadow-xl p-5 w-44 border border-brand-border"
              initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="font-heading font-extrabold text-brand-orange text-3xl">
                70%
              </p>
              <p className="text-xs text-brand-muted font-medium mt-1 leading-tight">
                Maximum savings vs. original retail
              </p>
            </motion.div>
            <div
              className="absolute -top-5 -left-5 w-20 h-20 rounded-2xl bg-brand-orange/15 -z-10"
              aria-hidden="true"
            />
          </motion.div>

          {/* Copy side */}
          <motion.div
            className="order-1 lg:order-2"
            variants={shouldReduceMotion ? undefined : slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-7 bg-brand-orange rounded-full shrink-0" aria-hidden="true" />
              <h2
                id="why-choose-heading"
                className="font-heading font-black text-brand-dark text-3xl sm:text-4xl"
              >
                Why Shop at A1 Liquidation Bargain?
              </h2>
            </div>
            <p className="text-brand-muted text-base leading-relaxed mb-8">
              We built this business on a simple promise: bring name-brand
              appliances to Alabama families at prices they can actually afford.
              Here&apos;s what makes us different.
            </p>

            <motion.ul
              className="grid sm:grid-cols-2 gap-5 mb-8"
              variants={shouldReduceMotion ? undefined : staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {benefits.map(({ icon: Icon, title, description }) => (
                <motion.li
                  key={title}
                  variants={shouldReduceMotion ? undefined : listItem}
                  className="flex gap-3 group"
                >
                  <div className="w-9 h-9 rounded bg-brand-orange/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand-orange group-hover:[&>svg]:text-white transition-all duration-200">
                    <Icon className="w-4 h-4 text-brand-orange transition-colors" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-brand-dark text-sm mb-0.5">
                      {title}
                    </h3>
                    <p className="text-xs text-brand-muted leading-relaxed">
                      {description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              variants={shouldReduceMotion ? undefined : fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <p className="text-xs text-brand-muted uppercase tracking-widest font-semibold mb-3">
                Brands We Carry
              </p>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <span
                    key={brand}
                    className="px-3 py-1.5 rounded bg-white border border-brand-border text-xs font-semibold text-brand-text hover:border-brand-orange hover:text-brand-orange transition-colors duration-200 cursor-default"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
