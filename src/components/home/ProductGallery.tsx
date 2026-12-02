"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "cn";

const views = [
  { label: "Full view", position: "origin-center scale-100" },
  { label: "Upper detail", position: "origin-top scale-175" },
  { label: "Lower detail", position: "origin-bottom scale-175" },
];

export default function ProductGallery({ image, title }: { image: string; title: string }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="min-w-0">
      <figure className="relative aspect-square overflow-hidden bg-brand-surface">
        <Image src={image} alt={`${title}, ${views[selected].label.toLowerCase()} illustration`} fill sizes="(min-width: 768px) 50vw, 100vw" className={cn("object-contain motion-safe:transition-transform motion-safe:duration-300", views[selected].position)} />
        <figcaption className="absolute bottom-3 left-3 bg-white/95 px-2 py-1 text-xs text-brand-muted">Illustrative image · detail views are crops</figcaption>
      </figure>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Product image views">
        {views.map(({ label }, index) => (
          <button key={label} type="button" onClick={() => setSelected(index)} aria-pressed={selected === index} className={cn("min-h-11 border px-3 text-sm font-semibold transition-colors", selected === index ? "border-brand-dark bg-brand-dark text-white" : "border-brand-border hover:bg-brand-surface")}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
