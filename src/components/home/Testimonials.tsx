"use client";

import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { testimonials } from "@/data/homepage";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-brand-orange fill-brand-orange" : "text-slate-200"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="bg-brand-bg py-16 sm:py-20"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2
            id="testimonials-heading"
            className="font-heading font-bold text-brand-navy text-3xl sm:text-4xl mb-3"
          >
            What Our Customers Say
          </h2>
          {/* TODO: replace with real Google review aggregate */}
          <p className="text-brand-muted text-base">
            <span className="font-bold text-brand-text">4.9 ★</span> average
            rating across hundreds of reviews
          </p>
        </div>

        <div className="relative px-10">
          <Carousel
            opts={{ align: "start", loop: true }}
            aria-label="Customer testimonials"
          >
            <CarouselContent>
              {testimonials.map((t) => (
                <CarouselItem
                  key={t.name}
                  className="basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <article className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 h-full flex flex-col gap-4">
                    <StarRating rating={t.rating} />
                    <blockquote className="text-brand-text text-sm leading-relaxed flex-1">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <div>
                      <p className="font-heading font-semibold text-brand-navy text-sm">
                        {t.name}
                      </p>
                      <p className="text-xs text-brand-muted">{t.city}</p>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious aria-label="Previous testimonial" />
            <CarouselNext aria-label="Next testimonial" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
