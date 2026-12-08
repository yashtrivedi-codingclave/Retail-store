import { Suspense } from "react";
import OutletCatalog from "@/components/home/OutletCatalog";
import { products } from "@/data/store";

export const metadata = { title: "Shop merchandise" };

type ShopPageProps = { searchParams: Promise<{ q?: string | string[] }> };

async function CatalogResults({ searchParams }: ShopPageProps) {
  const { q } = await searchParams;
  const query = (typeof q === "string" ? q : q?.[0] ?? "").trim();
  return <OutletCatalog key={query} title="Shop merchandise" items={products} initialQuery={query} />;
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <Suspense fallback={<p role="status" className="mx-auto max-w-7xl px-5 py-10">Loading merchandise…</p>}>
      <CatalogResults searchParams={searchParams} />
    </Suspense>
  );
}
