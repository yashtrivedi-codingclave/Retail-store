"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShoppingCart, ClipboardCheck, Percent } from "lucide-react";
import { fadeUp, staggerContainer, viewport, ease } from "@/lib/motion";

const steps = [
  {
    step: 1,
    icon: ShoppingCart,
    title: "We Buy in Bulk",
    description:
      "We purchase overstock, open-box, and customer-return appliance lots in bulk directly from major national US retailers — getting wholesale pricing you can't find in stores.",
  },
  {
    step: 2,
    icon: ClipboardCheck,
    title: "We Inspect & Test",
    description:
      "Every single appliance is physically checked, cleaned, and graded for condition by our team. If it doesn't work right, it doesn't go on the floor — period.",
  },
  {
    step: 3,
    icon: Percent,
    title: "You Save Big",
    description:
      "Buy individually at a fraction of the original retail price. Shop in person or call us — with local pickup or same-week delivery available across Alabama.",
  },
];

const stepVariant = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.15, ease },
  }),
};

export default function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="bg-brand-surface py-16 sm:py-20"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12"
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2
            id="how-it-works-heading"
            className="font-heading font-black text-brand-dark text-3xl sm:text-4xl mb-3"
          >
            How It Works
          </h2>
          <p className="text-brand-muted text-base max-w-xl mx-auto">
            Three simple steps from our warehouse to your home — with real
            savings at every stage.
          </p>
        </motion.div>

        <motion.ol
          className="grid md:grid-cols-3 gap-8 relative"
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {/* Connecting line (desktop only) */}
          <div
            className="hidden md:block absolute top-10 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 bg-gradient-to-r from-brand-orange via-brand-orange/50 to-brand-orange"
            aria-hidden="true"
          />

          {steps.map(({ step, icon: Icon, title, description }, i) => (
            <motion.li
              key={step}
              custom={i}
              variants={shouldReduceMotion ? undefined : stepVariant}
              className="flex flex-col items-center text-center relative z-10"
            >
              <motion.div
                className="relative mb-6"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-20 h-20 rounded bg-white border border-brand-border shadow-sm hover:shadow-md hover:border-brand-orange/40 transition-all duration-300 flex items-center justify-center group cursor-default">
                  <Icon
                    className="w-9 h-9 text-brand-orange group-hover:scale-110 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </div>
                <span
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-dark text-white text-xs font-bold flex items-center justify-center ring-2 ring-brand-surface"
                  aria-hidden="true"
                >
                  {step}
                </span>
              </motion.div>
              <h3 className="font-heading font-bold text-brand-dark text-xl mb-3">
                {title}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed max-w-xs">
                {description}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
