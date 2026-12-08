import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import StoreLogo from "@/components/layout/StoreLogo";
import { store } from "@/data/store";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-t-4 border-t-brand-orange-dark border-b border-b-brand-border bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-x-6 px-4 sm:flex-row sm:px-8 sm:py-2">
        <Link href="/" className="inline-flex py-2">
          <StoreLogo />
        </Link>
        <nav aria-label="Main navigation" className="flex w-full items-center justify-center gap-x-4 border-t border-brand-border py-1 text-sm font-semibold sm:w-auto sm:gap-x-6 sm:border-t-0">
          <Link href="/shop" className="inline-flex min-h-11 items-center hover:text-brand-orange-dark">Shop</Link>
          <Link href="/#pallet-sales" className="inline-flex min-h-11 items-center hover:text-brand-orange-dark">Pallet sales</Link>
          <a href={store.directions} className="inline-flex min-h-11 items-center gap-1.5 rounded-sm bg-brand-dark px-3 font-bold text-white hover:bg-brand-dark-light"><MapPin size={15} aria-hidden="true" /> Visit store <ArrowUpRight size={13} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}
