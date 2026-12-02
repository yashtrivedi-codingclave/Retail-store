import type { Category, Product, Testimonial, FAQItem } from "@/types";

export const categories: Category[] = [
  {
    name: "Refrigerators",
    slug: "refrigerators",
    image: "https://picsum.photos/seed/fridge-cat/400/300",
    itemCount: 42,
  },
  {
    name: "Washers & Dryers",
    slug: "washers-dryers",
    image: "https://picsum.photos/seed/washer-cat/400/300",
    itemCount: 35,
  },
  {
    name: "Microwaves & Ovens",
    slug: "microwaves-ovens",
    image: "https://picsum.photos/seed/microwave-cat/400/300",
    itemCount: 28,
  },
  {
    name: "Kitchen Appliances",
    slug: "kitchen-appliances",
    image: "https://picsum.photos/seed/kitchen-cat/400/300",
    itemCount: 61,
  },
  {
    name: "Vacuums & Floor Care",
    slug: "vacuums-floor-care",
    image: "https://picsum.photos/seed/vacuum-cat/400/300",
    itemCount: 24,
  },
  {
    name: "Air Conditioners & Fans",
    slug: "air-conditioners-fans",
    image: "https://picsum.photos/seed/ac-cat/400/300",
    itemCount: 19,
  },
  {
    name: "Dishwashers",
    slug: "dishwashers",
    image: "https://picsum.photos/seed/dishwasher-cat/400/300",
    itemCount: 16,
  },
  {
    name: "TVs & Electronics",
    slug: "tvs-electronics",
    image: "https://picsum.photos/seed/tv-cat/400/300",
    itemCount: 33,
  },
];

export const featuredProducts: Product[] = [
  {
    id: "p1",
    title: "French Door Refrigerator — 25 cu. ft.",
    brand: "Samsung",
    category: "refrigerators",
    image: "https://picsum.photos/seed/samsung-fridge/400/400",
    retailPrice: 1899,
    salePrice: 949,
    condition: "open-box",
    stock: 3,
    slug: "samsung-25cuft-french-door-fridge",
  },
  {
    id: "p2",
    title: "Front Load Washer & Dryer Pair",
    brand: "LG",
    category: "washers-dryers",
    image: "https://picsum.photos/seed/lg-washer/400/400",
    retailPrice: 2199,
    salePrice: 1099,
    condition: "like-new",
    stock: 2,
    slug: "lg-front-load-washer-dryer-pair",
  },
  {
    id: "p3",
    title: "Side-by-Side Refrigerator — 26 cu. ft.",
    brand: "Whirlpool",
    category: "refrigerators",
    image: "https://picsum.photos/seed/whirlpool-fridge/400/400",
    retailPrice: 1499,
    salePrice: 699,
    condition: "scratch-dent",
    stock: 1,
    slug: "whirlpool-26cuft-side-by-side",
  },
  {
    id: "p4",
    title: "Over-the-Range Microwave — 1.9 cu. ft.",
    brand: "GE",
    category: "microwaves-ovens",
    image: "https://picsum.photos/seed/ge-microwave/400/400",
    retailPrice: 449,
    salePrice: 199,
    condition: "tested-return",
    stock: 7,
    slug: "ge-1-9-over-range-microwave",
  },
  {
    id: "p5",
    title: "Air Fryer XL — 5.8 Qt",
    brand: "Ninja",
    category: "kitchen-appliances",
    image: "https://picsum.photos/seed/ninja-airfryer/400/400",
    retailPrice: 149,
    salePrice: 69,
    condition: "open-box",
    stock: 12,
    slug: "ninja-air-fryer-xl-5-8qt",
  },
  {
    id: "p6",
    title: "12-Cup Coffee Maker with Thermal Carafe",
    brand: "Keurig",
    category: "kitchen-appliances",
    image: "https://picsum.photos/seed/keurig-coffee/400/400",
    retailPrice: 189,
    salePrice: 89,
    condition: "like-new",
    stock: 5,
    slug: "keurig-12cup-thermal-carafe",
  },
  {
    id: "p7",
    title: "Cordless Stick Vacuum — 40V",
    brand: "Frigidaire",
    category: "vacuums-floor-care",
    image: "https://picsum.photos/seed/vacuum-stick/400/400",
    retailPrice: 299,
    salePrice: 129,
    condition: "tested-return",
    stock: 4,
    slug: "frigidaire-40v-cordless-stick-vacuum",
  },
  {
    id: "p8",
    title: "Window Air Conditioner — 8,000 BTU",
    brand: "LG",
    category: "air-conditioners-fans",
    image: "https://picsum.photos/seed/lg-ac/400/400",
    retailPrice: 329,
    salePrice: 169,
    condition: "scratch-dent",
    stock: 6,
    slug: "lg-8000-btu-window-ac",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Marcus T.",
    city: "Montgomery, AL",
    rating: 5,
    quote:
      "Got a Samsung refrigerator for less than half what it cost new. Runs perfectly and looks great. These guys are legit.",
  },
  {
    name: "Destiny W.",
    city: "Birmingham, AL",
    rating: 5,
    quote:
      "Needed a washer fast and they had three options in my budget. Delivered same week. Absolutely recommend.",
  },
  {
    name: "James H.",
    city: "Auburn, AL",
    rating: 5,
    quote:
      "Bought two appliances for my rental unit. Both tested and working perfectly. Saved me over $1,200 vs buying new.",
  },
  {
    name: "Tamika R.",
    city: "Dothan, AL",
    rating: 4,
    quote:
      "Small scratch on the side of the fridge but they were totally upfront about it. Works great and saved $600.",
  },
  {
    name: "Bobby C.",
    city: "Huntsville, AL",
    rating: 5,
    quote:
      "I'm a property manager. Bought a whole pallet for three units. Everything was inspected and they answered every question. Great experience.",
  },
  {
    name: "Latasha M.",
    city: "Mobile, AL",
    rating: 5,
    quote:
      "Very friendly staff, honest about the condition of everything. The microwave I bought looks brand new. I'll be back.",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "Where do your appliances come from?",
    answer:
      "We purchase appliances in bulk directly from major national US retailers — including overstock lots, customer returns, open-box units, and shelf-pulls. These are brand-name appliances that retailers no longer sell through their own channels, sold to us at wholesale. We then inspect, test, and resell them individually at deeply discounted prices.",
  },
  {
    question: "Are the appliances new or used?",
    answer:
      'It depends on the condition grade. "New – Open Box" items are unused and unopened except for the packaging. "Like New" items have been used very minimally. "Customer Return – Tested" items have been returned and confirmed fully functional. "Scratch & Dent" items work perfectly but have cosmetic marks. Each listing clearly states the condition before purchase.',
  },
  {
    question: "Do the appliances come with a warranty?",
    answer:
      "Warranty terms vary by unit. Most customer-return and open-box items may carry a remainder of the original manufacturer warranty. We also offer a 30-day functional guarantee on all units we sell — if it stops working within 30 days of purchase due to a pre-existing issue, we'll make it right. // TODO: confirm warranty terms with client.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We accept returns within 7 days of purchase if the item was misrepresented or arrives with an undisclosed defect. Items must be in the same condition as sold. All sales on correctly described items are final. // TODO: confirm return policy details with client.",
  },
  {
    question: "Do you offer delivery? Which areas do you cover?",
    answer:
      "Yes! We offer local delivery across Alabama. Delivery fees and availability depend on your zip code. For large appliances, we provide in-room delivery. Contact us at +1 (334) 354-9888 to confirm delivery availability in your area. // TODO: confirm delivery radius and fees.",
  },
  {
    question: "Can I see the item before buying?",
    answer:
      "Absolutely. We encourage you to come see any appliance in person before purchasing. Our inventory is available for viewing at our Alabama location. Call ahead at +1 (334) 354-9888 so we can prepare the items you're interested in. // TODO: confirm store address.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, all major credit and debit cards, Zelle, and CashApp. // TODO: confirm payment methods with client.",
  },
  {
    question: "Do you sell in bulk or by the pallet?",
    answer:
      "Yes! We offer bulk and pallet purchasing for resellers, landlords, Airbnb operators, and property managers. Mixed appliance pallets and truckload options are available. Contact us directly at a1liquidationbargain@gmail.com with subject 'Bulk Pricing Inquiry' or call +1 (334) 354-9888 to discuss your volume needs.",
  },
];
