"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Eye, AlertCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { featuredProducts } from "@/data/homepage";
import { formatPrice, savingsPercent } from "@/lib/utils";
import { fadeUp, viewport, ease } from "@/lib/motion";
import type { Condition, Product } from "@/types";

const conditionConfig: Record<Condition, { label: string; className: string }> = {
  "open-box": {
    label: "New – Open Box",
    className: "bg-blue-100 text-blue-800 border-blue-200",
  },
  "like-new": {
    label: "Like New",
    className: "bg-brand-green/10 text-brand-green border-brand-green/20",
  },
  "tested-return": {
    label: "Customer Return – Tested",
    className: "bg-amber-100 text-amber-800 border-amber-200",
  },
  "scratch-dent": {
    label: "Scratch & Dent",
    className: "bg-purple-100 text-purple-800 border-purple-200",
  },
};

const categoryFilters = ["All", "Kitchen", "Laundry", "Cooling", "Cleaning"] as const;
type Filter = (typeof categoryFilters)[number];

const categoryMap: Record<Filter, string[]> = {
  All: [],
  Kitchen: ["microwaves-ovens", "kitchen-appliances"],
  Laundry: ["washers-dryers"],
  Cooling: ["air-conditioners-fans", "refrigerators"],
  Cleaning: ["vacuums-floor-care", "dishwashers"],
};

const cardVariant = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, delay: i * 0.07, ease },
  }),
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export default function FeaturedDeals({ products = featuredProducts, title = "Hot deals this week", isCatalog = false }: { products?: Product[]; title?: string; isCatalog?: boolean }) {
  const Heading = isCatalog ? "h1" : "h2";
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const filtered =
    activeFilter === "All"
      ? products
      : products.filter((p) =>
          categoryMap[activeFilter].includes(p.category)
        );

  return (
    <section
      className="bg-white py-12 sm:py-16"
      aria-labelledby="deals-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-8 flex-wrap gap-4"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Heading
                id="deals-heading"
                className="scroll-mt-36 font-heading text-4xl font-black tracking-tight text-brand-dark sm:text-5xl"
              >
                {title}
              </Heading>
            </div>
            <p className="mt-2 text-brand-muted">
              {isCatalog ? "Browse featured inventory" : "Fresh inventory, updated weekly"}
            </p>
          </div>
          {!isCatalog && (
            <Link href="/shop" className="text-sm font-extrabold text-brand-dark underline-offset-4 hover:underline">
              View all deals →
            </Link>
          )}
        </motion.div>

        {/* Filter chips */}
        <motion.div
          className="flex gap-2 flex-wrap mb-8"
          role="group"
          aria-label="Filter deals by category"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {categoryFilters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={cn(
                "min-h-10 px-4 text-sm font-bold border transition-colors duration-200",
                activeFilter === f
                  ? "bg-brand-dark text-white border-brand-dark shadow-sm"
                  : "border-brand-border text-brand-text hover:border-brand-dark hover:text-brand-dark"
              )}
              aria-pressed={activeFilter === f}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Product grid */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:overflow-visible sm:mx-0 sm:px-0">
          <ul
            className="flex gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 w-max sm:w-auto"
            aria-label="Featured deals"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product, i) => {
                const saving = savingsPercent(product.retailPrice, product.salePrice);
                const cond = conditionConfig[product.condition];
                const lowStock = product.stock <= 3;

                return (
                  <motion.li
                    key={product.id}
                    custom={i}
                    variants={cardVariant}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    layout={true}
                    className="w-64 sm:w-auto shrink-0 sm:shrink"
                  >
                    <article className="group flex h-full flex-col overflow-hidden border border-brand-border bg-white transition-colors hover:border-brand-dark">
                      {/* Image */}
                      <div className="relative aspect-square overflow-hidden bg-brand-surface">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                          sizes="(max-width: 640px) 256px, (max-width: 1024px) 50vw, 25vw"
                          loading="lazy"
                        />
                        {/* Save badge */}
                        <span className="absolute top-3 left-3 bg-brand-orange px-2.5 py-1 text-xs font-black uppercase tracking-wider text-brand-dark">
                          Save {saving}%
                        </span>
                      </div>

                      <div className="flex flex-col flex-1 p-4 gap-3">
                        {/* Brand + Condition */}
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-bold text-brand-muted uppercase tracking-wider">
                            {product.brand}
                          </span>
                          <span
                            className={cn(
                              "text-xs font-medium border rounded-full px-2 py-0.5",
                              cond.className
                            )}
                          >
                            {cond.label}
                          </span>
                        </div>

                        {/* Title */}
                        <p className="flex-1 font-heading text-lg leading-tight font-bold text-brand-text">
                          {product.title}
                        </p>

                        {/* Pricing */}
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="font-heading text-2xl font-black text-brand-dark">
                              {formatPrice(product.salePrice)}
                            </span>
                            <span className="text-sm text-brand-muted line-through">
                              {formatPrice(product.retailPrice)}
                            </span>
                          </div>
                          {lowStock && (
                            <p className="text-xs text-red-600 font-medium flex items-center gap-1 mt-1">
                              <AlertCircle className="w-3 h-3" aria-hidden="true" />
                              Only {product.stock} left!
                            </p>
                          )}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-2 mt-auto">
                          <Link
                            href={`/shop/${product.slug}`}
                            className={cn(buttonVariants({ variant: "outline", className: "flex-1 h-9 text-xs font-bold border-2 border-brand-dark/20 text-brand-dark hover:bg-brand-dark hover:text-white rounded transition-all duration-200" }))}
                          >
                            <Eye className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                            View Details
                          </Link>
                          <a
                            href="tel:+13343549888"
                            className={cn(buttonVariants({ className: "flex-1 h-9 text-xs font-bold bg-brand-orange hover:bg-brand-orange-dark text-brand-dark rounded transition-all duration-200" }))}
                          >
                            <Phone className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                            Call to Order
                          </a>
                        </div>
                      </div>
                    </article>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        </div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-brand-muted py-12"
          >
            No deals in this category right now — check back soon!
          </motion.p>
        )}
      </div>
    </section>
  );
}
