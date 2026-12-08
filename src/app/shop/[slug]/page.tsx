import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone } from "lucide-react";
import { departments, price, products, store } from "@/data/store";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = products.find((product) => product.slug === slug);
  if (!item) notFound();
  const department = departments.find(({ slug: key }) => key === item.category);

  return (
    <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <Link href="/" className="mb-5 inline-flex min-h-11 items-center gap-2 font-bold hover:underline"><ArrowLeft size={16} aria-hidden="true" /> All merchandise</Link>
      <div className="grid overflow-hidden rounded-lg border border-brand-border md:grid-cols-[1fr_0.65fr]">
        <div className="p-5 sm:p-8">
          <p className="mb-3 text-sm font-semibold text-brand-muted">{[item.brand, department?.label].filter(Boolean).join(" · ")}</p>
          <h1 className="font-heading text-3xl leading-tight font-black tracking-tight sm:text-4xl">{item.title}</h1>
          <p className="mt-5 text-4xl font-black text-brand-orange-dark">{price(item.priceCents)}</p>
          <dl className="mt-4 grid gap-3 text-sm">
            <div><dt className="font-bold">Listed condition</dt><dd className="text-brand-muted">{item.condition}</dd></div>
            {item.subcategory && <div><dt className="font-bold">Product type</dt><dd className="text-brand-muted">{item.subcategory}</dd></div>}
            <div><dt className="font-bold">Item reference</dt><dd className="text-brand-muted">{item.slug.toUpperCase()}</dd></div>
            {item.upc && <div><dt className="font-bold">UPC</dt><dd className="text-brand-muted">{item.upc}</dd></div>}
          </dl>
          <p className="mt-5 text-sm text-brand-muted">Ask the store to confirm the current price, condition and availability.</p>
        </div>
        <aside className="bg-brand-surface p-5 sm:p-8" aria-label="In-store shopping">
          <h2 className="font-heading text-2xl font-black">Find it in store</h2>
          <p className="my-3 text-sm leading-6">{store.address}<br />{store.city}</p>
          <a href={store.phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-brand-orange-dark px-4 font-bold text-white hover:bg-brand-orange"><Phone size={16} aria-hidden="true" /> Call about this item</a>
          <a href={store.directions} className="mt-2 flex min-h-11 items-center gap-2 font-semibold text-brand-orange-dark hover:underline"><MapPin size={16} aria-hidden="true" /> Get directions</a>
        </aside>
      </div>
    </section>
  );
}
