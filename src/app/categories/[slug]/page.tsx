import { notFound } from "next/navigation";
import OutletCatalog from "@/components/home/OutletCatalog";
import { departments, products } from "@/data/store";

export function generateStaticParams() {
  return departments.map(({ slug }) => ({ slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const department = departments.find((entry) => entry.slug === slug);
  if (!department) notFound();

  return <OutletCatalog key={slug} title={department.label} items={products.filter((item) => item.category === slug)} />;
}
