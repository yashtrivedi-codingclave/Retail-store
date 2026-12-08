import OutletCatalog from "@/components/home/OutletCatalog";
import { products } from "@/data/store";

export default function CatalogPage() {
  return <OutletCatalog title="Shop merchandise" items={products} />;
}
