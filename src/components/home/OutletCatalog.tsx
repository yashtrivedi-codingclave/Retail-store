"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { departments, price, store, type OutletProduct } from "@/data/store";

const pageSize = 24;

export default function OutletCatalog({ items, title, initialQuery = "" }: { items: OutletProduct[]; title: string; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [priceLimit, setPriceLimit] = useState("");
  const [department, setDepartment] = useState("");
  const [condition, setCondition] = useState("");
  const [order, setOrder] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = items.filter((item) =>
    (!department || item.category === department) &&
    (!condition || item.condition === condition) &&
    (!priceLimit || item.priceCents <= Number(priceLimit)) &&
    terms.every((term) => `${item.title} ${item.brand} ${item.subcategory} ${item.slug} ${item.upc}`.toLowerCase().includes(term))
  );
  if (order === "low") matches.sort((a, b) => a.priceCents - b.priceCents);
  if (order === "high") matches.sort((a, b) => b.priceCents - a.priceCents);

  const hasFilters = Boolean(query || department || condition || priceLimit || order);

  function clearFilters() {
    setQuery("");
    setDepartment("");
    setCondition("");
    setPriceLimit("");
    setOrder("");
    setLimit(pageSize);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-9">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-brand-border pb-4">
        <div>
          <h1 className="font-heading text-3xl font-black tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-2 text-sm text-brand-muted">Contact the store to confirm current price and availability.</p>
        </div>
        <a href={store.directions} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-orange-dark hover:underline">
          <MapPin size={16} aria-hidden="true" /> Shop in Montgomery
        </a>
      </div>
      <div className="my-4 rounded-md border border-brand-border bg-brand-surface p-3 sm:p-4">
        <div className="flex flex-wrap items-end gap-3">
          <label className="grid min-w-0 flex-1 gap-1 text-sm font-semibold">
            Search merchandise
            <span className="relative">
              <Search size={17} aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3 text-brand-muted" />
              <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(pageSize); }} placeholder="Product, brand or item reference" className="min-h-11 w-full rounded-sm border border-brand-border bg-white pr-3 pl-9" />
            </span>
          </label>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 border border-brand-border bg-white px-3 font-semibold md:hidden" aria-expanded={filtersOpen} aria-controls="outlet-filters" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={16} aria-hidden="true" /> Filters</button>
        </div>
        <div id="outlet-filters" className={`mt-3 gap-3 sm:grid-cols-2 md:grid md:grid-cols-4 ${filtersOpen ? "grid" : "hidden"}`}>
          <label className="grid min-w-0 gap-1 text-sm font-semibold">Department
            <select className="min-h-11 w-full border border-brand-border bg-white px-2" value={department} onChange={(e) => { setDepartment(e.target.value); setLimit(pageSize); }}>
              <option value="">All departments</option>
              {departments.filter(({ slug }) => items.some((item) => item.category === slug)).map(({ slug, label }) => <option key={slug} value={slug}>{label}</option>)}
            </select>
          </label>
          <label className="grid min-w-0 gap-1 text-sm font-semibold">Condition
            <select className="min-h-11 w-full border border-brand-border bg-white px-2" value={condition} onChange={(e) => { setCondition(e.target.value); setLimit(pageSize); }}>
              <option value="">Any condition</option><option>Like new</option><option>Used · good</option>
            </select>
          </label>
          <label className="grid min-w-0 gap-1 text-sm font-semibold">Maximum price
            <select className="min-h-11 w-full border border-brand-border bg-white px-2" value={priceLimit} onChange={(e) => { setPriceLimit(e.target.value); setLimit(pageSize); }}>
              <option value="">Any price</option>
              {[500, 1000, 2500, 5000].map((cents) => <option key={cents} value={cents}>{price(cents)}</option>)}
            </select>
          </label>
          <label className="grid min-w-0 gap-1 text-sm font-semibold">Sort by
            <select className="min-h-11 w-full border border-brand-border bg-white px-2" value={order} onChange={(e) => { setOrder(e.target.value); setLimit(pageSize); }}>
              <option value="">Catalog order</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>
      <div className="mb-2 flex min-h-10 flex-wrap items-center justify-between gap-x-4">
        <p role="status" className="text-sm font-medium text-brand-muted">{matches.length} {matches.length === 1 ? "product" : "products"}</p>
        {hasFilters && <button type="button" onClick={clearFilters} className="min-h-11 text-sm font-semibold text-brand-orange-dark underline underline-offset-4">Clear filters</button>}
      </div>
      {matches.length === 0 && <p className="py-4">No merchandise matches your search. Try a different keyword or filter.</p>}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {matches.slice(0, limit).map((item) => (
          <li key={item.slug} className="flex flex-col rounded-md border border-brand-border bg-white p-5 transition-colors hover:border-brand-dark">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              {item.brand && <span className="text-brand-muted">{item.brand}</span>}
              <span className="rounded-sm bg-brand-surface px-2 py-1">{item.condition}</span>
            </div>
            <h2 className="my-2 flex-1 font-heading text-lg leading-snug font-bold">{item.title}</h2>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 border-t border-brand-border pt-2">
              <p className="font-heading text-2xl font-black text-brand-orange-dark">{price(item.priceCents)}</p>
              <Link href={`/shop/${item.slug}`} aria-label={`View details for ${item.title}`} className="inline-flex min-h-11 items-center gap-1 text-sm font-bold hover:text-brand-orange-dark hover:underline">View details <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </li>
        ))}
      </ul>
      {limit < matches.length && <button type="button" onClick={() => setLimit(limit + pageSize)} className="mt-6 min-h-12 bg-brand-dark px-5 font-bold text-white hover:bg-brand-dark-light">Show more products</button>}
    </section>
  );
}
