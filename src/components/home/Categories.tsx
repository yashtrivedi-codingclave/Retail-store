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
      className="bg-brand-surface py-16 sm:py-20"
      aria-labelledby="categories-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="mb-10"
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-7 bg-brand-orange rounded-full shrink-0" aria-hidden="true" />
            <h2
              id="categories-heading"
              className="font-heading font-black text-brand-dark text-3xl sm:text-4xl"
            >
              Shop by Category
            </h2>
          </div>
          <p className="text-brand-muted text-base pl-4">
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
                className="group block rounded overflow-hidden bg-white border border-brand-border hover:border-brand-orange/40 shadow-sm hover:shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                aria-label={`Browse ${cat.name} — ${cat.itemCount} items available`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-brand-dark/10 to-transparent group-hover:from-brand-dark/80 transition-all duration-300" />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-heading font-bold text-sm text-brand-dark leading-tight">
                      {cat.name}
                    </p>
                    <p className="text-xs text-brand-muted mt-0.5">
                      {cat.itemCount} items
                    </p>
                  </div>
                  <div className="w-7 h-7 rounded flex items-center justify-center bg-brand-surface group-hover:bg-brand-orange transition-all duration-200 shrink-0">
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
