import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Package, Truck } from "lucide-react";
import DemoOrder from "@/components/home/DemoOrder";
import ProductGallery from "@/components/home/ProductGallery";
import { conditions } from "@/data/conditions";
import { featuredProducts } from "@/data/homepage";
import { formatPrice, savingsPercent } from "@/lib/utils";

export function generateStaticParams() {
  return featuredProducts.map(({ slug }) => ({ slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = featuredProducts.find((item) => item.slug === slug);
  if (!product) notFound();

  const condition = conditions[product.condition];

  return (
    <section className="mx-auto max-w-7xl px-5 pt-6 pb-28 sm:px-10 sm:py-10">
      <Link href="/shop" className="mb-5 inline-flex min-h-11 items-center gap-2 font-bold hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> All deals
      </Link>
      <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-14">
        <ProductGallery image={product.image} title={`${product.brand} ${product.title}`} />
        <div className="min-w-0">
          <p className="mb-2 text-sm font-bold tracking-widest text-brand-muted uppercase">{product.brand}</p>
          <h1 className="font-heading text-3xl leading-tight font-black tracking-tight sm:text-5xl">{product.title}</h1>
          <div className="my-5">
            <p className="mb-2 text-xs font-bold tracking-wider text-brand-muted uppercase">Sample pricing</p>
            <strong className="font-heading text-5xl leading-none font-black tracking-tight">{formatPrice(product.salePrice)}</strong>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
              <del className="text-brand-muted">{formatPrice(product.retailPrice)} retail</del>
              <span className="bg-brand-orange px-2 py-1 font-bold">Save {savingsPercent(product.retailPrice, product.salePrice)}%</span>
            </div>
          </div>
          <div className="mb-5 border border-brand-border bg-brand-surface p-4">
            <h2 className="mb-3 font-heading text-lg font-bold">Pickup, delivery &amp; availability</h2>
            <dl className="divide-y divide-brand-border text-sm">
              <div className="grid gap-1 pb-2 sm:grid-cols-[8rem_1fr]">
                <dt className="flex items-center gap-2 font-bold"><MapPin size={16} aria-hidden="true" /> Pickup</dt>
                <dd className="text-brand-muted">Address and pickup hours to be confirmed.</dd>
              </div>
              <div className="grid gap-1 py-2 sm:grid-cols-[8rem_1fr]">
                <dt className="flex items-center gap-2 font-bold"><Truck size={16} aria-hidden="true" /> Delivery</dt>
                <dd className="text-brand-muted">Service area, fees, and timing to be confirmed.</dd>
              </div>
              <div className="grid gap-1 pt-2 sm:grid-cols-[8rem_1fr]">
                <dt className="flex items-center gap-2 font-bold"><Package size={16} aria-hidden="true" /> Availability</dt>
                <dd className="text-brand-muted">Sample listing. Stock to be confirmed by the store.</dd>
              </div>
            </dl>
          </div>
          <DemoOrder price={formatPrice(product.salePrice)} />
          <div className="mt-5 border-t border-brand-border pt-4">
            <h2 className="font-heading text-lg font-bold">{condition.label}</h2>
            <p className="mt-1 text-sm text-brand-muted">{condition.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
