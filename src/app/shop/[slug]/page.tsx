import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Phone } from "lucide-react";
import { featuredProducts } from "@/data/homepage";
import { formatPrice, savingsPercent } from "@/lib/utils";

export function generateStaticParams() {
  return featuredProducts.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = featuredProducts.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-10">
      <Link href="/shop" className="mb-6 inline-flex min-h-11 items-center gap-2 font-bold hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> All deals
      </Link>
      <div className="grid gap-8 md:grid-cols-2 md:items-center lg:gap-16">
        <figure className="relative aspect-square bg-brand-surface">
          <Image src={product.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          <figcaption className="absolute bottom-3 left-3 bg-white/95 px-2 py-1 text-xs text-brand-muted">Illustrative product image</figcaption>
        </figure>
        <div>
          <p className="mb-3 text-sm font-extrabold tracking-widest text-brand-muted uppercase">{product.brand}</p>
          <h1 className="font-heading text-4xl leading-tight font-black tracking-tight sm:text-5xl">{product.title}</h1>
          <div className="my-5 flex flex-wrap items-center gap-3">
            <strong className="font-heading text-3xl">{formatPrice(product.salePrice)}</strong>
            <del className="text-brand-muted">{formatPrice(product.retailPrice)}</del>
            <span className="bg-brand-orange px-2 py-1 text-xs font-extrabold uppercase">Save {savingsPercent(product.retailPrice, product.salePrice)}%</span>
          </div>
          <p className="mb-6 text-brand-muted">Call the outlet to confirm availability and arrange pickup or local delivery.</p>
          <a href="tel:+13343549888" className="inline-flex min-h-12 items-center gap-2 bg-brand-dark px-5 font-bold text-white hover:bg-brand-dark-light">
            <Phone size={16} aria-hidden="true" /> Call to order
          </a>
        </div>
      </div>
    </section>
  );
}
