import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { conditions } from "@/data/conditions";
import { featuredProducts } from "@/data/homepage";
import { formatPrice, savingsPercent } from "@/lib/utils";

export default function FeaturedSpotlight() {
  const product = featuredProducts.find(({ slug }) => slug === "samsung-25cuft-french-door-fridge");
  if (!product) return null;

  return (
    <section id="featured-deal" aria-labelledby="featured-heading" className="scroll-mt-36 bg-brand-surface px-5 py-8 sm:px-10 sm:py-12">
      <div className="mx-auto grid max-w-6xl overflow-hidden border border-brand-border bg-white md:grid-cols-[0.85fr_1fr]">
        <div className="relative aspect-[5/3] bg-[#eee8e0] md:aspect-auto">
          <Image src={product.image} alt="Illustration of a stainless steel French-door refrigerator" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-contain" />
        </div>
        <div className="p-5 sm:p-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-muted">Featured deal · {product.brand}</p>
          <h2 id="featured-heading" className="font-heading text-3xl leading-tight font-black tracking-tight sm:text-4xl">{product.title}</h2>
          <p className="mt-3 font-heading text-5xl leading-none font-black tracking-tight">{formatPrice(product.salePrice)}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
            <del className="text-brand-muted">{formatPrice(product.retailPrice)} retail</del>
            <span className="bg-brand-orange px-2 py-1 font-bold">Save {savingsPercent(product.retailPrice, product.salePrice)}%</span>
            <span className="border border-brand-border px-2 py-1">{conditions[product.condition].label}</span>
          </div>
          <p className="mt-2 text-xs text-brand-muted">Indicative pricing · confirm with the store.</p>
          <Link href={`/shop/${product.slug}`} className="mt-5 inline-flex min-h-12 items-center gap-2 bg-brand-dark px-5 font-bold text-white transition-colors hover:bg-brand-dark-light">
            View Details <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
