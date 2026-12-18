"use client";

import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import {
  changeCartQuantity,
  clearCart,
  removeFromCart,
  setGiftWrap,
  setPromoApplied,
  selectCartCount,
} from "@/store/cartSlice";

const TAX_RATE = 0.08;
const PROMO_RATE = 0.15;
const GIFT_FEE = 6;

const money = (amount) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "USD" });

function Row({ label, value, valueClass = "" }) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-neutral-500">{label}</span>
      <span className={`font-medium ${valueClass}`}>{value}</span>
    </div>
  );
}

export default function CalculationPart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const gift = useSelector((state) => state.cart.giftWrap);
  const promoApplied = useSelector((state) => state.cart.promoApplied);
  const count = useSelector(selectCartCount);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const discount = promoApplied ? Math.round(subtotal * PROMO_RATE * 100) / 100 : 0;
  const giftFee = items.length > 0 && gift ? GIFT_FEE : 0;
  const total = subtotal + tax + giftFee - discount;
  const installment = total / 4;

  return (
    <div className="min-h-screen bg-[#F2EFE8] p-6">
      <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div className="space-y-3">
          {items.length > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  dispatch(clearCart());
                }}
                className="text-xs text-neutral-600 underline underline-offset-2 hover:text-neutral-950"
              >
                Clear cart
              </button>
            </div>
          )}

          {items.length === 0 ? (
            <div className="rounded-2xl bg-white px-6 py-16 text-center">
              <h2 className="font-serif text-3xl">Your bag is empty</h2>
              <p className="mt-2 text-sm text-neutral-500">Add something you love to get started.</p>
              <Link
                href="/allshopPage"
                className="mt-6 inline-flex rounded-full bg-neutral-950 px-5 py-3 text-xs font-medium text-white hover:bg-neutral-800"
              >
                Continue shopping
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const details = [item.colorName && `Color: ${item.colorName}`, `Size: ${item.sizeName}`]
                .filter(Boolean)
                .join(" · ");

              return (
                <article key={item.key} className="flex gap-4 rounded-2xl bg-white p-3">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl" style={{ backgroundColor: item.bg }}>
                    {item.image && (
                      <Image src={item.image} alt="" fill sizes="96px" className="object-cover" />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <h2 className="font-medium">{item.name}</h2>
                        <p className="mt-1 text-[11px] text-neutral-500">{details}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{money(item.price * item.quantity)}</p>
                        {item.compareAtPrice > item.price && (
                          <p className="text-[11px] text-neutral-400 line-through">
                            {money(item.compareAtPrice * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div
                        className="flex items-center gap-3 rounded-full bg-[#F2EFE8] p-1 text-xs"
                        role="group"
                        aria-label={`Quantity for ${item.name}`}
                      >
                        <button
                          type="button"
                          disabled={item.quantity <= 1}
                          onClick={() => dispatch(changeCartQuantity({ key: item.key, delta: -1 }))}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="h-6 w-6 rounded-full bg-[#E6E1D6] hover:bg-[#DAD4C6] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          −
                        </button>
                        <output className="w-3 text-center" aria-live="polite">{item.quantity}</output>
                        <button
                          type="button"
                          onClick={() => dispatch(changeCartQuantity({ key: item.key, delta: 1 }))}
                          aria-label={`Increase ${item.name} quantity`}
                          className="h-6 w-6 rounded-full bg-[#E6E1D6] hover:bg-[#DAD4C6]"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => dispatch(removeFromCart(item.key))}
                        className="text-[11px] text-neutral-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}

          <div className="flex items-center justify-between rounded-2xl border border-dashed border-neutral-300 p-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true">🎁</span>
              <div>
                <p className="text-xs font-medium">Add gift wrapping + handwritten note</p>
                <p className="text-[11px] text-neutral-500">Recycled paper, linen ribbon · {money(GIFT_FEE)}</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={gift}
              aria-label="Add gift wrapping"
              onClick={() => dispatch(setGiftWrap(!gift))}
              className={`h-5 w-9 rounded-full p-0.5 transition-colors ${gift ? "bg-neutral-900" : "bg-neutral-200"}`}
            >
              <span className={`block h-4 w-4 rounded-full bg-white transition-transform ${gift ? "translate-x-4" : ""}`} />
            </button>
          </div>
        </div>

        <aside className="space-y-3 rounded-2xl bg-white p-5">
          <h2 className="text-lg font-medium">Order summary</h2>

          <div className="space-y-2.5">
            <Row label={`Subtotal (${count} items)`} value={money(subtotal)} />
            <Row label="Shipping" value="Free" valueClass="text-green-600" />
            <Row label="Estimated tax" value={money(tax)} />
            {giftFee > 0 && <Row label="Gift wrapping" value={money(giftFee)} />}
            {discount > 0 && (
              <Row label="Discount (LUME15)" value={`-${money(discount)}`} valueClass="text-green-600" />
            )}
          </div>

          <div className="flex gap-2">
            <div className="flex-1 rounded-lg bg-[#F2EFE8] px-3 py-2 text-xs">🏷 LUME15</div>
            <button
              type="button"
              onClick={() => dispatch(setPromoApplied(!promoApplied))}
              className="rounded-lg border border-neutral-900 px-3 py-2 text-xs"
            >
              {promoApplied ? "Applied" : "Apply"}
            </button>
          </div>

          <div className="flex items-end justify-between border-t border-neutral-200 pt-4">
            <div>
              <p className="text-sm font-medium">Total</p>
              <p className="text-[11px] text-neutral-500">Including VAT</p>
            </div>
            <p className="font-serif text-4xl leading-none">{money(total)}</p>
          </div>
          <Link
            href="/orderPage"
            aria-disabled={!items.length}
            onClick={(event) => {
              if (!items.length) event.preventDefault();
            }}
            className={`block w-full rounded-full bg-neutral-950 py-3 text-center text-xs font-medium text-white hover:bg-neutral-800 ${
              items.length ? "" : "pointer-events-none opacity-40"
            }`}
          >
            🔒 Secure checkout
          </Link>

          <div className="grid grid-cols-3 gap-2 text-xs font-medium">
            <button type="button" disabled={!items.length} className="rounded-full bg-neutral-950 py-2 text-white disabled:opacity-40">Apple Pay</button>
            <button type="button" disabled={!items.length} className="rounded-full bg-[#F2EFE8] py-2 disabled:opacity-40">G Pay</button>
            <button type="button" disabled={!items.length} className="rounded-full bg-[#F2EFE8] py-2 disabled:opacity-40">PayPal</button>
          </div>

          <p className="text-[11px] text-neutral-500">
            or 4 interest-free payments of {money(installment)}
          </p>

          <div className="flex justify-between text-[10px] text-neutral-700">
            <span>✓ SSL secure</span>
            <span>✓ 30-day returns</span>
            <span>✓ 2-year warranty</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
