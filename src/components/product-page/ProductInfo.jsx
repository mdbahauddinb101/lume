"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrementQuantity,
  incrementQuantity,
  selectColor,
  selectSize,
} from "@/store/productSlice";
import { addToCart, buyNow } from "@/store/cartSlice";
import { toggleWishlistItem } from "@/store/wishlistSlice";
import { createCartPayload } from "@/lib/cart";
import { createWishlistItem } from "@/lib/wishlist";
import {
  BagIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
  ReturnIcon,
  RulerIcon,
  ShareIcon,
  StarIcon,
  TruckIcon,
} from "@/components/product-page/Icons";

const money = (n) => `$${n.toFixed(2)}`;

export default function ProductInfo({ product }) {
  // 1. Hooks always first
  const dispatch = useDispatch();
  const { colorId, sizeId, quantity } = useSelector((s) => s.product);
  const wishlistItems = useSelector((s) => s.wishlist.items);
  const [copied, setCopied] = useState(false);

  // 2. Guard after hooks
  if (!product) return null;
  const wishlisted = wishlistItems.some((item) => item.id === product.slug);

  // 3. Safe fallbacks: store values are null until initProduct runs
  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
  const size =
    product.sizes.find((s) => s.id === sizeId) ??
    product.sizes.find((s) => s.available) ??
    product.sizes[0];

  const total = product.price * quantity;
  const savings = product.compareAtPrice - product.price;
  const lowStock = color.stock <= 6;
  const itemName = `${product.name} ${product.accent}`;

  const payload = createCartPayload(product, { color, size, quantity });
  const addItemToBag = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dispatch(addToCart(payload));
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: itemName, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* user cancelled */
    }
  };

  const circleBtn =
    "grid h-10 w-10 place-items-center rounded-full border border-neutral-300 bg-transparent text-neutral-900 transition hover:border-neutral-900";

  return (
    <div>
      {/* Rating */}
      <a href="#reviews" className="mb-3 flex w-fit items-center gap-2 text-xs text-neutral-800">
        <span className="flex gap-0.5 text-neutral-900" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} />
          ))}
        </span>
        <span className="underline underline-offset-2">
          {product.rating} · {product.reviewCount} reviews
        </span>
      </a>

      {/* Title + actions */}
      <div className="flex items-start justify-between gap-4">
        <h1 className="font-serif text-5xl leading-none tracking-tight text-neutral-900 sm:text-[56px]">
          {product.name} <em className="italic">{product.accent}</em>
        </h1>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={share}
            aria-label={copied ? "Link copied" : "Share"}
            title={copied ? "Link copied" : "Share"}
            className={circleBtn}
          >
            <ShareIcon />
          </button>
          <button
            type="button"
            onClick={() => dispatch(toggleWishlistItem(createWishlistItem(product)))}
            aria-pressed={wishlisted}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`${circleBtn} ${wishlisted ? "!border-[#ef5350] text-[#ef5350]" : ""}`}
          >
            <HeartIcon filled={wishlisted} />
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-2xl font-semibold text-neutral-900">{money(product.price)}</span>
        {product.compareAtPrice > product.price && (
          <>
            <span className="text-sm text-neutral-500 line-through">{money(product.compareAtPrice)}</span>
            <span className="rounded-full bg-[#d7f24a] px-2.5 py-0.5 text-xs font-medium text-neutral-900">
              You save {money(savings).replace(".00", "")}
            </span>
          </>
        )}
      </div>

      <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600">{product.description}</p>

      <hr className="my-6 border-black/10" />

      {/* Color */}
      <fieldset>
        <legend className="mb-3 text-sm text-neutral-600">
          Color: <span className="font-medium text-neutral-900">{color.name}</span>
        </legend>
        <div role="radiogroup" aria-label="Color" className="flex gap-3">
          {product.colors.map((c) => {
            const selected = c.id === color.id;
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={c.name}
                title={c.name}
                onClick={() => dispatch(selectColor(c.id))}
                className={`grid h-11 w-11 place-items-center rounded-full border-2 transition ${
                  selected ? "border-black" : "border-transparent hover:border-neutral-400"
                }`}
              >
                <span
                  className="h-8 w-8 rounded-full border border-black/10"
                  style={{ backgroundColor: c.hex }}
                />
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Size */}
      <fieldset className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <legend className="text-sm text-neutral-600">
            Size: <span className="font-medium text-neutral-900">{size.name}</span>
          </legend>
          <button
            type="button"
            className="flex items-center gap-1.5 text-xs font-medium text-neutral-900 underline underline-offset-2"
          >
            <RulerIcon /> Size guide
          </button>
        </div>
        <div role="radiogroup" aria-label="Size" className="grid grid-cols-3 gap-3">
          {product.sizes.map((s) => {
            const selected = s.id === size.id;
            return (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={selected}
                disabled={!s.available}
                onClick={() => dispatch(selectSize(s.id))}
                className={`rounded-2xl border px-3 py-3 text-center transition ${
                  selected
                    ? "border-black bg-black text-white"
                    : s.available
                      ? "border-transparent bg-white text-neutral-900 hover:border-neutral-400"
                      : "cursor-not-allowed border-transparent bg-white/40 text-neutral-400"
                }`}
              >
                <span className="block text-xs font-medium">{s.name}</span>
                <span className={`block text-[11px] ${selected ? "text-white/70" : "text-neutral-500"}`}>
                  {s.dims}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Quantity + add */}
      <div className="mt-6 flex items-center gap-3">
        <div
          className="flex h-12 shrink-0 items-center rounded-full border border-neutral-300 bg-white px-1.5"
          role="group"
          aria-label="Quantity"
        >
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => dispatch(decrementQuantity())}
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-neutral-100 disabled:opacity-40"
          >
            <MinusIcon />
          </button>
          <span className="w-8 text-center text-sm font-medium" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={quantity >= color.stock}
            onClick={() => dispatch(incrementQuantity())}
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-neutral-100 disabled:opacity-40"
          >
            <PlusIcon />
          </button>
        </div>

        <button
          type="button"
          onClick={addItemToBag}
          aria-label={`Add ${quantity} ${itemName} to bag`}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-black text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          <BagIcon /> Add to bag — {money(total)}
        </button>
      </div>

      <button
        type="button"
        onClick={() => dispatch(buyNow(payload))}
        className="mt-3 flex h-12 w-full items-center justify-center rounded-full bg-[#d7f24a] text-sm font-medium text-neutral-900 transition hover:brightness-95"
      >
        Buy now with Apple Pay
      </button>

      {/* Stock */}
      <p className="mt-5 flex items-start gap-2 text-xs text-neutral-600">
        <span
          className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${lowStock ? "bg-amber-500" : "bg-emerald-500"}`}
        />
        <span>
          In stock —{" "}
          {lowStock ? `only ${color.stock} left in ${color.name}` : `${color.name} ready to ship`}. Order in
          the next 4h 12m for delivery Friday.
        </span>
      </p>

      {/* Delivery cards */}
      {product.delivery?.length > 0 && (
        <div className="mt-5 overflow-hidden rounded-2xl bg-white">
          {product.delivery.map((d, i) => (
            <div
              key={d.id}
              className={`flex items-center gap-3 px-4 py-4 ${i > 0 ? "border-t border-black/10" : ""}`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#f1eee6] text-neutral-900">
                {d.icon === "truck" ? <TruckIcon /> : <ReturnIcon />}
              </span>
              <div>
                <p className="text-[13px] font-medium text-neutral-900">{d.title}</p>
                <p className="text-xs text-neutral-500">{d.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* <Accordian /> */}
    </div>
  );
}