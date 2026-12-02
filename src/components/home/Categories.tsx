import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/homepage";

export default function Categories() {
  return (
    <section
      className="bg-brand-bg py-16 sm:py-20"
      aria-labelledby="categories-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2
            id="categories-heading"
            className="font-heading font-bold text-brand-navy text-3xl sm:text-4xl mb-3"
          >
            Shop by Category
          </h2>
          <p className="text-brand-muted text-lg">
            Browse our full inventory of discounted home appliances
          </p>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <li key={cat.slug}>
              <Link
                href={`/categories/${cat.slug}`}
                className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                aria-label={`Browse ${cat.name} — ${cat.itemCount} items available`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/50 to-transparent" />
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
                  <ArrowRight
                    className="w-4 h-4 text-brand-muted group-hover:text-brand-orange transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
