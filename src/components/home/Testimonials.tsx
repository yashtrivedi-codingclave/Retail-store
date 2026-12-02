"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { testimonials } from "@/data/homepage";
import { fadeUp, viewport } from "@/lib/motion";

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
      className="bg-brand-surface py-16 sm:py-20"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12"
          variants={fadeUp}
          initial="hidden"
          data-scroll-reveal
          whileInView="visible"
          viewport={viewport}
        >
          <h2
            id="testimonials-heading"
            className="font-heading font-black text-brand-dark text-3xl sm:text-4xl mb-3"
          >
            What Our Customers Say
          </h2>
          {/* TODO: replace with real Google review aggregate */}
          <p className="text-brand-muted text-base">
            <span className="font-bold text-brand-text">4.9 ★</span> average
            rating across hundreds of reviews
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          data-scroll-reveal
          whileInView="visible"
          viewport={viewport}
        >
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
                  <article className="bg-white rounded p-4 sm:p-6 border border-brand-border hover:border-brand-orange/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full flex flex-col gap-4">
                    <StarRating rating={t.rating} />
                    <blockquote className="text-brand-text text-sm leading-relaxed flex-1 italic">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center shrink-0">
                        <span className="font-heading font-bold text-white text-xs">
                          {t.name[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-heading font-bold text-brand-dark text-sm">
                          {t.name}
                        </p>
                        <p className="text-xs text-brand-muted">{t.city}</p>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-4 flex justify-center gap-3">
              <CarouselPrevious aria-label="Previous testimonial" className="static size-11" />
              <CarouselNext aria-label="Next testimonial" className="static size-11" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
