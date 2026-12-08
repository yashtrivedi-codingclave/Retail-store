import Link from "next/link";
import StoreLogo from "@/components/layout/StoreLogo";
import { store } from "@/data/store";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        <div><Link href="/" className="inline-block rounded-sm bg-white p-2"><StoreLogo /></Link><p className="mt-2 text-sm text-white/75">Shop more. Spend less. Save plenty.</p></div>
        <address className="text-sm leading-7 text-white/85 not-italic">
          <a href={store.directions} className="underline-offset-4 hover:underline">{store.address}<br />{store.city}</a><br />
          <a href={store.phoneHref} className="underline-offset-4 hover:underline">{store.phone}</a><br />
          <a href={`mailto:${store.email}`} className="[overflow-wrap:anywhere] underline-offset-4 hover:underline">{store.email}</a>
        </address>
        <nav aria-label="Footer navigation" className="flex flex-wrap content-start gap-4 text-sm font-bold">
          <Link href="/shop" className="hover:underline">Shop merchandise</Link>
          <Link href="/#pallet-sales" className="hover:underline">Pallet inquiries</Link>
        </nav>
      </div>
      <p className="border-t border-white/20 px-4 py-4 text-center text-sm text-white/80">
        Website by <a href="https://www.codivrasolutions.in/" className="font-semibold text-white underline underline-offset-4">Codivra Solutions</a>
      </p>
    </footer>
  );
}
