"use client";

import Link from "next/link";
import { useSelector } from "react-redux";

export default function CartHeader() {
  const items = useSelector((state) => state.cart.items);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 75;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <header className="flex flex-col gap-6 bg-[#F2EFE8] px-8 py-6 md:flex-row md:items-end md:justify-between">
      <div>
        <Link href="/allshopPage" className="text-xs hover:underline">
          ← Continue shopping
        </Link>
        <h1 className="mt-3 font-serif text-6xl leading-none">
          Your Bag
        </h1>
      </div>

      <div className="rounded-2xl bg-white p-4 md:w-72">
        <p className="flex items-center gap-2 text-xs font-medium">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D5F34E]">
            {remaining === 0 ? "✓" : "$"}
          </span>
          {remaining === 0
            ? "You've unlocked free express shipping!"
            : `${remaining.toLocaleString("en-US", { style: "currency", currency: "USD" })} away from free express shipping.`}
        </p>
        <div
          className="mt-3 h-1.5 rounded-full bg-neutral-100"
          role="progressbar"
          aria-label="Free shipping progress"
          aria-valuemin={0}
          aria-valuemax={freeShippingThreshold}
          aria-valuenow={Math.min(subtotal, freeShippingThreshold)}
        >
          <div className="h-full rounded-full bg-[#D5F34E]" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </header>
  );
}