"use client";

import { useRef } from "react";
import { Phone, X } from "lucide-react";

export default function DemoOrder({ price }: { price: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-border bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:static sm:border-0 sm:p-0">
        <p id="demo-order-next" className="mb-2 text-center text-xs text-brand-muted sm:text-left">See what happens next. No call will be placed.</p>
        <button type="button" aria-describedby="demo-order-next" onClick={() => dialog.current?.showModal()} className="flex min-h-12 w-full items-center justify-center gap-2 bg-brand-orange px-5 font-bold text-brand-dark transition-colors hover:bg-brand-orange-dark sm:w-auto">
          <Phone size={16} aria-hidden="true" /> Preview call to order · {price}
        </button>
      </div>
      <dialog ref={dialog} aria-labelledby="demo-order-heading" className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md border border-brand-border bg-white p-6 text-brand-dark shadow-xl backdrop:bg-black/60">
        <form method="dialog">
          <button type="submit" aria-label="Close order preview" className="absolute top-2 right-2 grid size-11 place-items-center hover:bg-brand-surface"><X size={18} aria-hidden="true" /></button>
          <h2 id="demo-order-heading" className="pr-8 font-heading text-2xl font-black">Call to order preview</h2>
          <p className="my-4 text-sm leading-relaxed text-brand-muted">In the live store, this button would open the phone dialer so the shopper could confirm the price, availability, and pickup or delivery. This demo won’t place a call.</p>
          <button type="submit" className="min-h-11 bg-brand-dark px-4 font-bold text-white">Done</button>
        </form>
      </dialog>
    </>
  );
}
