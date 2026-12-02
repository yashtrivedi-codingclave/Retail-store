"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/homepage";
import { fadeUp, staggerContainer, viewport, ease } from "@/lib/motion";

const itemVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

export default function FAQ() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="bg-white py-16 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-10"
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2
            id="faq-heading"
            className="font-heading font-black text-brand-dark text-3xl sm:text-4xl mb-3"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-brand-muted text-base">
            Everything you need to know before you shop.
          </p>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <Accordion>
            {faqItems.map((item, idx) => (
              <motion.div
                key={idx}
                variants={shouldReduceMotion ? undefined : itemVariant}
              >
                <AccordionItem value={`faq-${idx}`}>
                  <AccordionTrigger className="text-brand-dark font-semibold text-left hover:text-brand-orange transition-colors">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-brand-muted leading-relaxed">{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
