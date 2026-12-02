"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Eye, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { featuredProducts } from "@/data/homepage";
import { formatPrice, savingsPercent } from "@/lib/utils";
import type { Condition } from "@/types";

const conditionConfig: Record<
  Condition,
  { label: string; className: string }
> = {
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

export default function FeaturedDeals() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filtered =
    activeFilter === "All"
      ? featuredProducts
      : featuredProducts.filter((p) =>
          categoryMap[activeFilter].includes(p.category)
        );

  return (
    <section
      className="bg-white py-16 sm:py-20"
      aria-labelledby="deals-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <h2
              id="deals-heading"
              className="font-heading font-bold text-brand-navy text-3xl sm:text-4xl mb-2"
            >
              🔥 Hot Deals This Week
            </h2>
            <p className="text-brand-muted">
              Fresh inventory — prices updated weekly
            </p>
          </div>
          <Link
            href="/shop"
            className="text-brand-orange font-semibold text-sm hover:underline underline-offset-4 whitespace-nowrap"
          >
            View All Deals →
          </Link>
        </div>

        {/* Filter chips */}
        <div
          className="flex gap-2 flex-wrap mb-8"
          role="group"
          aria-label="Filter deals by category"
        >
          {categoryFilters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium border transition-colors",
                activeFilter === f
                  ? "bg-brand-navy text-white border-brand-navy"
                  : "border-slate-200 text-brand-text hover:border-brand-navy hover:text-brand-navy"
              )}
              aria-pressed={activeFilter === f}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Product grid — horizontal scroll on mobile */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:overflow-visible sm:mx-0 sm:px-0">
          <ul
            className="flex gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 w-max sm:w-auto"
            aria-label="Featured deals"
          >
            {filtered.map((product) => {
              const saving = savingsPercent(product.retailPrice, product.salePrice);
              const cond = conditionConfig[product.condition];
              const lowStock = product.stock <= 3;

              return (
                <li
                  key={product.id}
                  className="w-64 sm:w-auto shrink-0 sm:shrink"
                >
                  <article className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full overflow-hidden">
                    {/* Image */}
                    <div className="relative aspect-square overflow-hidden bg-slate-50">
                      <Image
                        src={product.image}
                        alt={`${product.brand} ${product.title}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 256px, (max-width: 1024px) 50vw, 25vw"
                        loading="lazy"
                      />
                      {/* Save badge */}
                      <span className="absolute top-3 left-3 bg-brand-green text-white text-xs font-bold px-2 py-1 rounded-full">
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
                      <p className="font-heading font-semibold text-brand-text text-sm leading-snug flex-1">
                        {product.title}
                      </p>

                      {/* Pricing */}
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-heading font-extrabold text-brand-orange text-xl">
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
                        <Button
                          render={<Link href={`/shop/${product.slug}`} />}
                          variant="outline"
                          className="flex-1 h-9 text-xs font-semibold border-brand-navy/20 text-brand-navy hover:bg-brand-navy hover:text-white"
                        >
                          <Eye className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                          View Details
                        </Button>
                        <Button
                          render={<a href="tel:+13343549888" />}
                          className="flex-1 h-9 text-xs font-semibold bg-brand-orange hover:bg-brand-orange-dark text-white"
                        >
                          <Phone className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                          Call to Order
                        </Button>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-brand-muted py-12">
            No deals in this category right now — check back soon!
          </p>
        )}
      </div>
    </section>
  );
}
