"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, AlertCircle, SlidersHorizontal } from "lucide-react";
import { cn } from "cn";
import { categories, featuredProducts } from "@/data/homepage";
import { formatPrice, savingsPercent } from "@/lib/utils";
import { fadeUp, viewport, ease } from "@/lib/motion";
import { conditions } from "@/data/conditions";
import type { Product } from "@/types";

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
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [price, setPrice] = useState("");
  const [sort, setSort] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtered = products.filter((product) => (
    (isCatalog ? !category || product.category === category : activeFilter === "All" || categoryMap[activeFilter].includes(product.category)) &&
    (!condition || product.condition === condition) &&
    (!price || product.salePrice <= Number(price))
  ));

  if (sort === "savings") {
    filtered.sort((a, b) => savingsPercent(b.retailPrice, b.salePrice) - savingsPercent(a.retailPrice, a.salePrice));
  } else if (sort === "price") {
    filtered.sort((a, b) => a.salePrice - b.salePrice);
  }

  function clearFilters() {
    setCategory("");
    setCondition("");
    setPrice("");
    setSort("");
  }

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
          data-scroll-reveal
          whileInView="visible"
          viewport={viewport}
        >
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Heading
                id="deals-heading"
                className="font-heading text-4xl font-black tracking-tight text-brand-dark sm:text-5xl"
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

        {isCatalog ? (
          <div className="mb-6">
            <div className="flex items-center justify-between gap-3">
              <p role="status" className="text-sm font-semibold text-brand-muted">
                {filtered.length} {filtered.length === 1 ? "result" : "results"}
              </p>
              <button type="button" aria-expanded={filtersOpen} aria-controls="catalog-filters" onClick={() => setFiltersOpen(!filtersOpen)} className="inline-flex min-h-11 items-center gap-2 border border-brand-border px-4 text-sm font-bold md:hidden">
                <SlidersHorizontal size={16} aria-hidden="true" /> Filters
              </button>
            </div>
            <div id="catalog-filters" className={cn("mt-3 grid gap-3 border border-brand-border bg-brand-surface p-4 sm:grid-cols-2 md:grid md:grid-cols-4", !filtersOpen && "hidden")}>
              <label className="grid min-w-0 gap-1 text-sm font-bold">
                Category
                <select value={category} onChange={(event) => setCategory(event.target.value)} className="min-h-11 min-w-0 border bg-white px-2 font-normal">
                  <option value="">All categories</option>
                  {categories.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
                </select>
              </label>
              <label className="grid min-w-0 gap-1 text-sm font-bold">
                Condition
                <select value={condition} onChange={(event) => setCondition(event.target.value)} className="min-h-11 min-w-0 border bg-white px-2 font-normal">
                  <option value="">Any condition</option>
                  {Object.entries(conditions).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
                </select>
              </label>
              <label className="grid min-w-0 gap-1 text-sm font-bold">
                Price
                <select value={price} onChange={(event) => setPrice(event.target.value)} className="min-h-11 min-w-0 border bg-white px-2 font-normal">
                  <option value="">Any price</option>
                  {[100, 250, 500, 1000].map((limit) => <option key={limit} value={limit}>{formatPrice(limit)} or less</option>)}
                </select>
              </label>
              <label className="grid min-w-0 gap-1 text-sm font-bold">
                Sort by
                <select value={sort} onChange={(event) => setSort(event.target.value)} className="min-h-11 min-w-0 border bg-white px-2 font-normal">
                  <option value="">Featured</option>
                  <option value="savings">Biggest savings</option>
                  <option value="price">Lowest price</option>
                </select>
              </label>
              {(category || condition || price || sort) && (
                <button type="button" onClick={clearFilters} className="min-h-11 justify-self-start text-sm font-bold underline underline-offset-4">Clear filters</button>
              )}
            </div>
          </div>
        ) : (

          <motion.div
            className="flex gap-2 flex-wrap mb-8"
            role="group"
            aria-label="Filter deals by category"
            variants={fadeUp}
            initial="hidden"
            data-scroll-reveal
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
        )}

        {/* Product grid */}
        <ul
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          aria-label="Featured deals"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => {
              const saving = savingsPercent(product.retailPrice, product.salePrice);
              const cond = conditions[product.condition];
              const lowStock = product.stock <= 3;

              return (
                <motion.li
                  key={product.id}
                  data-scroll-reveal
                  custom={i}
                  variants={cardVariant}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  layout={true}
                  className="min-w-0"
                >
                  <article className="group flex h-full flex-col overflow-hidden border border-brand-border bg-white transition-[border-color,box-shadow,translate] duration-300 hover:border-brand-dark hover:shadow-lg focus-within:border-brand-dark motion-safe:hover:-translate-y-1">
                    {/* Image */}
                    <div className="relative aspect-square overflow-hidden bg-brand-surface">
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex flex-1 flex-col gap-3 p-4">
                      <div>
                        <p className="mb-1 text-xs font-bold tracking-wider text-brand-muted uppercase">{product.brand}</p>
                        <h3 className="font-heading text-lg leading-tight font-bold">{product.title}</h3>
                      </div>
                      <div className="mt-auto">
                        <p className="font-heading text-3xl leading-none font-black">{formatPrice(product.salePrice)}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                          <del className="text-brand-muted">{formatPrice(product.retailPrice)} retail</del>
                          <span className="bg-brand-orange px-2 py-1 font-bold">Save {saving}%</span>
                        </div>
                        <p className="mt-2 text-sm font-semibold">{cond.label}</p>
                        {lowStock && (
                          <p className="text-xs text-red-600 font-medium flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3 h-3" aria-hidden="true" />
                            Only {product.stock} left!
                          </p>
                        )}
                      </div>

                      <Link href={`/shop/${product.slug}`} className="inline-flex min-h-11 items-center justify-center gap-2 bg-brand-dark px-3 text-sm font-bold text-white transition-colors hover:bg-brand-dark-light">
                        View Details <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-brand-muted py-12"
          >
            No deals match your selection.
          </motion.p>
        )}
      </div>
    </section>
  );
}
