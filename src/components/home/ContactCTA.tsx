"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { fadeUp, staggerContainer, cardItem, viewport } from "@/lib/motion";

const contacts = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+1 (334) 354-9888",
    description: "Talk to a real person — no bots.",
    href: "tel:+13343549888",
    cta: "Call Now",
    bg: "bg-brand-orange/5 hover:bg-brand-orange/10",
    iconBg: "bg-brand-orange/10",
    iconColor: "text-brand-orange",
    ring: "hover:ring-brand-orange/20",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "a1liquidationbargain@gmail.com",
    description: "We respond within 24 hours.",
    href: "mailto:a1liquidationbargain@gmail.com",
    cta: "Send Email",
    bg: "bg-brand-green/5 hover:bg-brand-green/10",
    iconBg: "bg-brand-green/10",
    iconColor: "text-brand-green",
    ring: "hover:ring-brand-green/20",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    value: "Alabama, USA", // TODO: add full address when confirmed by client
    description: "Come see any item in person before you buy.",
    href: "#", // TODO: replace with Google Maps link
    cta: "Get Directions",
    bg: "bg-brand-navy/5 hover:bg-brand-navy/10",
    iconBg: "bg-brand-navy/10",
    iconColor: "text-brand-navy",
    ring: "hover:ring-brand-navy/20",
  },
];

export default function ContactCTA() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="bg-brand-bg py-16 sm:py-20"
      aria-labelledby="contact-cta-heading"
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
            id="contact-cta-heading"
            className="font-heading font-bold text-brand-navy text-3xl sm:text-4xl mb-3"
          >
            Ready to Save? Get in Touch.
          </h2>
          <p className="text-brand-muted text-lg">
            Our team is ready to help you find the right appliance at the right
            price.
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-3 gap-5"
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {contacts.map(
            ({ icon: Icon, title, value, description, href, cta, bg, iconBg, iconColor, ring }) => (
              <motion.a
                key={title}
                href={href}
                variants={shouldReduceMotion ? undefined : cardItem}
                className={`group flex flex-col gap-4 p-6 rounded-2xl border border-slate-100 ring-1 ring-transparent ${ring} transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${bg} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange`}
                aria-label={`${title}: ${value}`}
              >
                <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-brand-navy text-lg mb-1">
                    {title}
                  </h3>
                  <p className="text-sm font-medium text-brand-text break-all mb-1">
                    {value}
                  </p>
                  <p className="text-xs text-brand-muted">{description}</p>
                </div>
                <span className="text-sm font-semibold text-brand-navy group-hover:underline underline-offset-4">
                  {cta} →
                </span>
              </motion.a>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
