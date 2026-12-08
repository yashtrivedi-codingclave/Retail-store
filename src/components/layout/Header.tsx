import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { store } from "@/data/store";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-border bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 px-4 py-2 sm:px-8">
        <Link href="/" aria-label={store.name} className="flex min-h-12 items-center gap-3">
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center bg-brand-dark font-heading text-2xl font-black text-white">A1</span>
          <span className="font-heading text-base leading-tight font-black">Liquidation <span className="block text-xs font-semibold tracking-widest uppercase">&amp; Bargain Outlet</span></span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 text-sm font-semibold sm:gap-x-6">
          <Link href="/shop" className="inline-flex min-h-11 items-center hover:underline">Shop</Link>
          <Link href="/#pallet-sales" className="inline-flex min-h-11 items-center hover:underline">Pallet sales</Link>
          <a href={store.directions} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-brand-orange-dark hover:underline"><MapPin size={16} aria-hidden="true" /> Visit <ArrowUpRight size={13} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}
