import { Suspense } from "react";
import FeaturedDeals from "@/components/home/FeaturedDeals";
import Categories from "@/components/home/Categories";
import { featuredProducts } from "@/data/homepage";

type ShopPageProps = { searchParams: Promise<{ q?: string | string[] }> };

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <>
      <Suspense fallback={<p role="status" className="mx-auto max-w-7xl px-5 py-12 text-brand-muted sm:px-10">Loading deals…</p>}>
        <ShopResults searchParams={searchParams} />
      </Suspense>
      <Categories />
    </>
  );
}

async function ShopResults({ searchParams }: ShopPageProps) {
  const { q } = await searchParams;
  const query = (typeof q === "string" ? q : q?.[0] ?? "").trim();
  const terms = query.toLowerCase().split(/\s+/);
  const products = featuredProducts.filter(({ brand, title, category }) => {
    const searchable = `${brand} ${title} ${category.replaceAll("-", " ")}`.toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <FeaturedDeals title={query ? `Results for “${query}”` : "Shop all deals"} products={products} isCatalog />
  );
}
