import Link from "next/link";
import {
  AirVent, ArrowUpRight, CookingPot, Microwave,
  Refrigerator, SprayCan, Tv, WashingMachine,
} from "lucide-react";
import { categories } from "@/data/homepage";

const categoryIcons = {
  refrigerators: Refrigerator,
  "washers-dryers": WashingMachine,
  "microwaves-ovens": Microwave,
  "kitchen-appliances": CookingPot,
  "vacuums-floor-care": SprayCan,
  "air-conditioners-fans": AirVent,
  dishwashers: WashingMachine,
  "tvs-electronics": Tv,
};

export default function Categories() {
  return (
    <section className="bg-brand-surface py-12 sm:py-16" aria-labelledby="categories-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <h2 id="categories-heading" className="mb-6 font-heading text-4xl font-black tracking-tight text-brand-dark sm:text-5xl">
          Shop by category
        </h2>
        <ul className="grid grid-cols-2 gap-px border border-brand-border bg-brand-border sm:grid-cols-4 lg:grid-cols-8">
          {categories.map(({ name, slug }) => {
            const Icon = categoryIcons[slug as keyof typeof categoryIcons];
            return (
              <li key={slug} className="min-w-0">
                <Link
                  href={`/categories/${slug}`}
                  className="group relative flex h-full min-h-25 flex-col justify-between gap-3 bg-white p-3 text-brand-dark transition-colors hover:bg-brand-orange focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                    <ArrowUpRight size={15} className="text-brand-muted group-hover:text-brand-dark" aria-hidden="true" />
                  </div>
                  <span className="text-sm leading-snug font-extrabold">{name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
