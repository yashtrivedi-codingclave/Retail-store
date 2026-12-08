import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, PackageOpen, Truck } from "lucide-react";
import { departments, price, products, store } from "@/data/store";

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="bg-brand-dark text-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="px-5 py-12 sm:px-10 lg:py-20">
            <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-brand-yellow"><MapPin size={16} aria-hidden="true" /> Montgomery, Alabama</p>
            <h1 className="max-w-xl font-heading text-[clamp(2.75rem,8vw,5.25rem)] leading-[0.96] font-black tracking-tight" data-hero-enter="heading">
              Shop more.<br />Spend less.<br /><span className="text-brand-yellow">Save plenty.</span>
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-white/80" data-hero-enter="description">
              Shop home storage, kitchen essentials and everyday finds at your local bargain outlet. We buy merchandise in bulk from authorized dealers and sell it in Montgomery.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3" data-hero-enter="actions">
              <Link href="/shop" className="inline-flex min-h-12 items-center gap-2 bg-brand-orange-dark px-5 font-bold text-white hover:bg-brand-orange"><span>Browse merchandise</span><ArrowRight size={17} aria-hidden="true" /></Link>
              <a href={store.directions} className="inline-flex min-h-12 items-center gap-2 border border-white/50 px-5 font-bold hover:bg-white/10">Get directions <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="relative min-h-64 overflow-hidden bg-[#d9dce2] sm:min-h-80">
            <Image src="/home-organization.webp" alt="Illustration of home storage baskets, bins and a hamper" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="hero-photo object-cover" />
          </div>
        </div>
      </section>
      <section aria-labelledby="merchandise" className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 id="merchandise" className="font-heading text-3xl font-black tracking-tight sm:text-4xl">From the catalog</h2>
          <Link href="/shop" className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-orange-dark hover:underline">Browse all {products.length} listings <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item) => (
            <li key={item.slug} className="flex flex-col border border-brand-border bg-white p-4">
              <p className="text-xs font-semibold text-brand-muted">{item.brand || "Home essentials"} · {item.condition}</p>
              <Link href={`/shop/${item.slug}`} className="my-2 flex-1 font-heading text-lg leading-snug font-bold hover:underline">{item.title}</Link>
              <p className="text-2xl font-black text-brand-orange-dark">{price(item.priceCents)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-brand-muted">Contact the store to confirm current price and availability before visiting.</p>
      </section>
      <section aria-labelledby="departments" className="bg-brand-surface">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <h2 id="departments" className="mb-5 font-heading text-3xl font-black">Shop by department</h2>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map(({ slug, label }) => <li key={slug}><Link href={`/categories/${slug}`} className="flex min-h-12 items-center justify-between gap-3 border border-brand-border bg-white px-4 py-2 font-semibold hover:border-brand-orange-dark">{label}<ArrowUpRight size={16} className="shrink-0" aria-hidden="true" /></Link></li>)}
          </ul>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-4 px-5 py-12 sm:px-8 md:grid-cols-2">
        <section id="pallet-sales" className="scroll-mt-32 border border-brand-border bg-white p-6 sm:p-8">
          <Truck size={30} className="mb-4 text-brand-orange-dark" aria-hidden="true" />
          <h2 className="font-heading text-3xl font-black">Ask about pallet sales</h2>
          <p className="my-3 text-brand-muted">Buying in bulk? Contact us about available pallets, lot contents, pricing, and pickup.</p>
          <a href={`mailto:${store.email}?subject=Pallet%20sales%20inquiry`} className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-orange-dark hover:underline"><PackageOpen size={18} aria-hidden="true" /> Email about pallets</a>
        </section>
        <section className="bg-brand-dark p-6 text-white sm:p-8">
          <MapPin size={30} className="mb-4 text-brand-yellow" aria-hidden="true" />
          <h2 className="font-heading text-3xl font-black">Visit A1 in Montgomery</h2>
          <p className="my-3 text-white/85">{store.address}<br />{store.city}</p>
          <a href={store.directions} className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-yellow hover:underline">Get directions <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href={store.phoneHref} className="ml-4 inline-flex min-h-11 items-center text-sm text-white underline">Call for hours</a>
        </section>
      </div>
    </>
  );
}
