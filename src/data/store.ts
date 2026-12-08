import inventory from "./inventory.json";

export const store = {
  name: "A1 Liquidation & Bargain Outlet",
  address: "2807 Lower Wetumpka Rd",
  city: "Montgomery, AL 36110",
  directions: "https://www.google.com/maps/dir/?api=1&destination=2807%20Lower%20Wetumpka%20Rd%2C%20Montgomery%2C%20AL%2036110",
  phone: "(334) 354-9888",
  phoneHref: "tel:+13343549888",
  email: "a1liquidationbargain@gmail.com",
};

export const departments = [
  { slug: "home-storage", label: "Home & storage" },
  { slug: "furniture", label: "Furniture & organizers" },
  { slug: "laundry-cleaning", label: "Laundry & cleaning" },
  { slug: "kitchen", label: "Kitchen essentials" },
  { slug: "personal-care", label: "Health & personal care" },
  { slug: "apparel", label: "Apparel" },
  { slug: "office", label: "Office supplies" },
];

export const products = inventory;
export type OutletProduct = (typeof products)[number];

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const price = (cents: number) => currency.format(cents / 100);
