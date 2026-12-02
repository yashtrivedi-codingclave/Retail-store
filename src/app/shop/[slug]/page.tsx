import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone, Truck } from "lucide-react";
import ProductGallery from "@/components/home/ProductGallery";
import { conditions } from "@/data/conditions";
import { featuredProducts } from "@/data/homepage";
import { formatPrice, savingsPercent } from "@/lib/utils";

export function generateStaticParams() {
  return featuredProducts.map(({ slug }) => ({ slug }));
}

const callHref = "tel:+13343549888";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = featuredProducts.find((item) => item.slug === slug);
  if (!product) notFound();

  const condition = conditions[product.condition];

  return (
    <section className="mx-auto max-w-7xl px-5 pt-6 pb-24 sm:px-10 sm:py-10">
      <Link href="/shop" className="mb-5 inline-flex min-h-11 items-center gap-2 font-bold hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> All deals
      </Link>
      <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-14">
        <ProductGallery image={product.image} title={`${product.brand} ${product.title}`} />
        <div className="min-w-0">
          <p className="mb-2 text-sm font-bold tracking-widest text-brand-muted uppercase">{product.brand}</p>
          <h1 className="font-heading text-3xl leading-tight font-black tracking-tight sm:text-5xl">{product.title}</h1>
          <div className="my-5">
            <strong className="font-heading text-5xl leading-none font-black tracking-tight">{formatPrice(product.salePrice)}</strong>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
              <del className="text-brand-muted">{formatPrice(product.retailPrice)} retail</del>
              <span className="bg-brand-orange px-2 py-1 font-bold">Save {savingsPercent(product.retailPrice, product.salePrice)}%</span>
            </div>
          </div>
          <div className="mb-5 border border-brand-border bg-brand-surface p-4">
            <h2 className="font-heading text-lg font-bold">{condition.label}</h2>
            <p className="mt-1 text-sm text-brand-muted">{condition.note}</p>
            <p className="mt-3 text-sm font-semibold">{product.stock > 0 ? `${product.stock} listed in stock · call to confirm` : "Call for availability"}</p>
          </div>
          <dl className="mb-6 grid gap-3 text-sm">
            <div>
              <dt className="flex items-center gap-2 font-bold"><MapPin size={16} aria-hidden="true" /> Local pickup</dt>
              <dd className="mt-1 text-brand-muted">Call the Alabama outlet to arrange a pickup time.</dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 font-bold"><Truck size={16} aria-hidden="true" /> Local delivery</dt>
              <dd className="mt-1 text-brand-muted">Call to confirm service in your area and available delivery dates.</dd>
            </div>
          </dl>
          <a href={callHref} className="hidden min-h-12 items-center gap-2 bg-brand-orange px-5 font-bold text-brand-dark transition-colors hover:bg-brand-orange-dark sm:inline-flex">
            <Phone size={16} aria-hidden="true" /> Call to Order
          </a>
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-border bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
        <a href={callHref} className="flex min-h-12 items-center justify-center gap-2 bg-brand-orange px-4 font-bold text-brand-dark">
          <Phone size={16} aria-hidden="true" /> Call to Order · {formatPrice(product.salePrice)}
        </a>
      </div>
    </section>
  );
}
