import Image from "next/image";
import { ArrowDown, MapPin, Phone } from "lucide-react";
import { DotPattern } from "@/components/ui/dot-pattern";

export default function Hero() {
  return (
    <section className="bg-brand-dark text-white" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]">
        <div className="relative isolate flex flex-col justify-center overflow-hidden px-5 py-12 sm:px-10 lg:py-20">
          <DotPattern />
          <div data-hero-enter="eyebrow" className="mb-6 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-orange">
            <MapPin size={15} aria-hidden="true" />
            Alabama appliance outlet
          </div>
          <h1 id="hero-heading" data-hero-enter="heading" className="font-heading text-[clamp(2.5rem,11vw,4.15rem)] lg:text-[clamp(3.5rem,5.65vw,5.4rem)] font-black leading-[0.97] tracking-[-0.055em]">
            Big brands.{" "}<br />
            <span className="text-brand-orange">Small prices.</span>
          </h1>
          <p data-hero-enter="description" className="mt-6 max-w-sm text-base leading-7 text-stone-300">
            Open-box, overstock, and tested appliances. Explore a sample appliance catalog and see how shoppers compare deals.
          </p>
          <div data-hero-enter="actions" className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#featured-deal" className="group inline-flex min-h-12 items-center gap-3 bg-brand-orange px-5 font-extrabold text-brand-dark transition-colors hover:bg-brand-orange-light focus-visible:outline-2 focus-visible:outline-offset-4">
              Explore deals <ArrowDown className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" size={17} aria-hidden="true" />
            </a>
            <a href="tel:+13343549888" className="inline-flex min-h-12 items-center gap-2 text-sm font-bold underline-offset-4 hover:underline">
              <Phone size={16} aria-hidden="true" /> Call the outlet
            </a>
          </div>
        </div>
        <figure className="relative isolate min-h-68 overflow-hidden bg-stone-700 sm:min-h-96">
          <Image
            src="/appliance-warehouse.webp"
            alt=""
            fill
            preload
            sizes="(min-width: 1280px) 680px, (min-width: 1024px) 54vw, 100vw"
            className="hero-photo object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-tr from-black/30 to-transparent" />
          <figcaption className="hero-price-tag absolute right-5 bottom-5 -rotate-4 bg-brand-orange px-5 py-3 text-brand-dark shadow-lg sm:right-8 sm:bottom-8">
            <span className="block text-xs font-black uppercase tracking-[0.16em]">Example savings</span>
            <strong className="block font-heading text-6xl leading-none font-black tracking-tighter sm:text-7xl">50%</strong>
            <span className="block text-right text-xs font-black uppercase tracking-[0.16em]">Off retail</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
