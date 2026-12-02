import FeaturedDeals from "@/components/home/FeaturedDeals";
import Categories from "@/components/home/Categories";
import { featuredProducts } from "@/data/homepage";

export const dynamic = "force-dynamic";

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = (typeof q === "string" ? q : q?.[0] ?? "").trim();
  const terms = query.toLowerCase().split(/\s+/);
  const products = featuredProducts.filter(({ brand, title, category }) => {
    const searchable = `${brand} ${title} ${category.replaceAll("-", " ")}`.toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <>
      <FeaturedDeals title={query ? `Results for “${query}”` : "Shop all deals"} products={products} isCatalog />
      <Categories />
    </>
  );
}
