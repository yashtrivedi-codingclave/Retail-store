import Image from "next/image";
import {
  DollarSign,
  Award,
  MapPin,
  CheckCircle,
  Headphones,
  RefreshCw,
} from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Huge Savings",
    description: "30–70% below regular retail on brand-name appliances every day.",
  },
  {
    icon: Award,
    title: "Trusted Brands",
    description:
      "We carry Samsung, LG, Whirlpool, GE, Frigidaire, Ninja, Keurig, and more.",
  },
  {
    icon: MapPin,
    title: "Locally Owned in Alabama",
    description:
      "Born and based in Alabama — we serve our neighbors, not shareholders.",
  },
  {
    icon: CheckCircle,
    title: "Every Item Tested",
    description:
      "Zero guesswork. Every appliance is inspected and graded before it hits our floor.",
  },
  {
    icon: Headphones,
    title: "Friendly Support",
    description:
      "Call or visit us and talk to a real person — no chatbots, no runaround.",
  },
  {
    icon: RefreshCw,
    title: "New Stock Arriving Weekly",
    description:
      "Fresh inventory every week from major retailers. Something new is always coming in.",
  },
];

const brands = [
  "Samsung",
  "LG",
  "Whirlpool",
  "GE",
  "Frigidaire",
  "Ninja",
  "Keurig",
  "Dyson",
];

export default function WhyChooseUs() {
  return (
    <section
      className="bg-brand-bg py-16 sm:py-20"
      aria-labelledby="why-choose-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
              <Image
                src="https://picsum.photos/seed/appliance-store/700/525"
                alt="A1 Liquidation Bargain showroom with brand-name appliances at discount prices"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
            {/* Stat card overlay */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-lg p-5 w-44">
              <p className="font-heading font-extrabold text-brand-orange text-3xl">
                70%
              </p>
              <p className="text-xs text-brand-muted font-medium mt-1 leading-tight">
                Maximum savings vs. original retail
              </p>
            </div>
            <div
              className="absolute -top-5 -left-5 w-20 h-20 rounded-2xl bg-brand-orange/15 -z-10"
              aria-hidden="true"
            />
          </div>

          {/* Copy side */}
          <div className="order-1 lg:order-2">
            <h2
              id="why-choose-heading"
              className="font-heading font-bold text-brand-navy text-3xl sm:text-4xl mb-4"
            >
              Why Shop at A1 Liquidation Bargain?
            </h2>
            <p className="text-brand-muted text-base leading-relaxed mb-8">
              We built this business on a simple promise: bring name-brand
              appliances to Alabama families at prices they can actually afford.
              Here&apos;s what makes us different.
            </p>

            <ul className="grid sm:grid-cols-2 gap-5 mb-8">
              {benefits.map(({ icon: Icon, title, description }) => (
                <li key={title} className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-orange/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-brand-orange" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-brand-text text-sm mb-0.5">
                      {title}
                    </h3>
                    <p className="text-xs text-brand-muted leading-relaxed">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div>
              <p className="text-xs text-brand-muted uppercase tracking-widest font-semibold mb-3">
                Brands We Carry
              </p>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <span
                    key={brand}
                    className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-brand-text"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
