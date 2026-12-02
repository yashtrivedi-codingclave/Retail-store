import Link from "next/link";
import { notFound } from "next/navigation";
import FeaturedDeals from "@/components/home/FeaturedDeals";
import Categories from "@/components/home/Categories";
import { categories, featuredProducts } from "@/data/homepage";

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const products = featuredProducts.filter((product) => product.category === slug);
  return (
    <>
      <FeaturedDeals title={category.name} products={products} isCatalog />
      {products.length === 0 && (
        <div className="mx-auto max-w-7xl px-5 pb-8 text-center">
          <Link href="/shop" className="font-bold underline underline-offset-4">Browse all deals</Link>
        </div>
      )}
      <Categories />
    </>
  );
}
