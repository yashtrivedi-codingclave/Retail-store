"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer, cardItem, viewport } from "@/lib/motion";

const grades = [
  {
    label: "New / Open Box",
    badge: { text: "New – Open Box", className: "bg-blue-100 text-blue-800" },
    description:
      "Unused appliance with packaging that was opened or damaged. The product itself has never been used and is in perfect working condition.",
    savings: "Save 20–40%",
    savingsClass: "text-blue-700",
    accent: "hover:border-blue-200",
  },
  {
    label: "Like New",
    badge: { text: "Like New", className: "bg-brand-green/10 text-brand-green" },
    description:
      "Minimal to no visible signs of use. Fully functional and cosmetically near-perfect. Harder to distinguish from new.",
    savings: "Save 30–50%",
    savingsClass: "text-brand-green",
    accent: "hover:border-green-200",
  },
  {
    label: "Customer Return – Tested",
    badge: {
      text: "Customer Return – Tested",
      className: "bg-amber-100 text-amber-800",
    },
    description:
      "Returned by a previous buyer, fully tested and confirmed working by our team. May have minor signs of use.",
    savings: "Save 40–60%",
    savingsClass: "text-amber-700",
    accent: "hover:border-amber-200",
  },
  {
    label: "Scratch & Dent",
    badge: { text: "Scratch & Dent", className: "bg-purple-100 text-purple-800" },
    description:
      "Works perfectly — just has cosmetic marks like scratches, dents, or scuffs. The best value category for buyers who care more about function than looks.",
    savings: "Save 50–70%",
    savingsClass: "text-purple-700",
    accent: "hover:border-purple-200",
  },
];

export default function ConditionGuide() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="bg-white py-16 sm:py-20"
      aria-labelledby="condition-guide-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-10"
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2
            id="condition-guide-heading"
            className="font-heading font-black text-brand-dark text-3xl sm:text-4xl mb-3"
          >
            Understanding Appliance Conditions
          </h2>
          <p className="text-brand-muted text-base max-w-xl mx-auto">
            Every item is clearly labeled so you always know exactly what
            you&apos;re buying — no surprises.
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {grades.map(({ label, badge, description, savings, savingsClass, accent }) => (
            <motion.div
              key={label}
              variants={shouldReduceMotion ? undefined : cardItem}
              className={`bg-brand-surface rounded p-5 border border-brand-border ${accent} flex flex-col gap-3 hover:shadow-md transition-all duration-300 hover:-translate-y-1`}
            >
              <span
                className={`self-start text-xs font-semibold px-3 py-1 rounded-full ${badge.className}`}
              >
                {badge.text}
              </span>
              <p className="text-sm text-brand-muted leading-relaxed flex-1">
                {description}
              </p>
              <p className={`text-sm font-bold ${savingsClass}`}>{savings}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
