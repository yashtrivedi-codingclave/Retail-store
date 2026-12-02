"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/homepage";
import { fadeUp, staggerContainer, cardItem, viewport } from "@/lib/motion";

export default function Categories() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="bg-brand-bg py-16 sm:py-20"
      aria-labelledby="categories-heading"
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
            id="categories-heading"
            className="font-heading font-bold text-brand-navy text-3xl sm:text-4xl mb-3"
          >
            Shop by Category
          </h2>
          <p className="text-brand-muted text-lg">
            Browse our full inventory of discounted home appliances
          </p>
        </motion.div>

        <motion.ul
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {categories.map((cat) => (
            <motion.li
              key={cat.slug}
              variants={shouldReduceMotion ? undefined : cardItem}
            >
              <Link
                href={`/categories/${cat.slug}`}
                className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                aria-label={`Browse ${cat.name} — ${cat.itemCount} items available`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-108"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-brand-navy/10 to-transparent group-hover:from-brand-navy/70 transition-all duration-300" />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-heading font-semibold text-sm text-brand-text leading-tight">
                      {cat.name}
                    </p>
                    <p className="text-xs text-brand-muted mt-0.5">
                      {cat.itemCount} items
                    </p>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-brand-bg flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-all duration-200 shrink-0">
                    <ArrowRight
                      className="w-3.5 h-3.5 text-brand-muted group-hover:text-white transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
