"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { toggleWishlistItem } from "@/store/wishlistSlice";
import { createWishlistItem } from "@/lib/wishlist";
import { addToCart } from "@/store/cartSlice";
import { createCartPayload } from "@/lib/cart";

// Add an `image` URL to any product to replace its colored tile.
const PRODUCTS = [
  { id: 1, slug: "isla-linen-shirt", name: "Isla Linen Shirt", price: 98, meta: "Apparel · 4 colors", rating: 4.8, reviews: 301, isNew: true, image: "/linen-shirt.png", tile: "bg-[#E8D9C5]", swatches: ["#F4F1EA", "#1A1A1A", "#D8C3A5"] },
  { id: 2, slug: "riva-cat-eye-shades", name: "Riva Cat-Eye Shades", price: 85, meta: "Accessories · 3 tints", rating: 4.7, reviews: 77, image: "/glasses.png", tile: "bg-[#B9D0E6]", swatches: ["#F4F1EA", "#1A1A1A", "#D8C3A5"] },
  { id: 3, slug: "solo-classic-36mm", name: "Sólo Classic 36mm", price: 159, meta: "Watches · 4 straps", rating: 4.9, reviews: 96, image: "/watch.png", tile: "bg-[#F0C4C8]", swatches: ["#F4F1EA", "#1A1A1A", "#D8C3A5"] },
  { id: 4, slug: "terra-speckled-vase", name: "Terra Speckled Vase", price: 64, meta: "Home · 2 sizes", rating: 4.8, reviews: 58, image: "/vase.png", tile: "bg-[#C79F7B]", swatches: ["#F4F1EA", "#1A1A1A", "#D8C3A5"] },
];

function Heart({ filled }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-neutral-900" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinejoin="round" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
    </svg>
  );
}

export default function ViewAll({ onQuickAdd }) {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  return (
    <section className="bg-[#F2EFE8] px-8 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-5xl leading-none">
            Complete <i>the look</i>
          </h2>
          <Link
            href="/allshopPage"
            className="flex items-center gap-3 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs shadow-sm hover:shadow"
          >
            View all
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-950 text-[#D5F34E]">
              ↗
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {PRODUCTS.map((p) => (
            <article key={p.id}>
              {/* Image tile */}
              <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${p.tile}`}>
                {p.image && <Image src={p.image} alt={p.name} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />}

                {p.isNew && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#D5F34E] px-2 py-0.5 text-[10px] font-medium">
                    New in
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => dispatch(toggleWishlistItem(createWishlistItem(p)))}
                  aria-pressed={wishlistItems.some((item) => item.id === p.slug)}
                  aria-label={wishlistItems.some((item) => item.id === p.slug) ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
                  className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-900 opacity-100 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                >
                  <Heart filled={wishlistItems.some((item) => item.id === p.slug)} />
                </button>

                <button
                  type="button"
                  onClick={() => onQuickAdd ? onQuickAdd(p) : dispatch(addToCart(createCartPayload(p)))}
                  aria-label={`Quick add ${p.name}`}
                  className="absolute bottom-3 left-3 rounded-full bg-neutral-950 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-neutral-800"
                >
                  + Quick add
                </button>
              </div>

              {/* Details */}
              <div className="mt-3 flex justify-between text-sm font-medium">
                <h3>{p.name}</h3>
                <span>${p.price}</span>
              </div>
              <div className="mt-1 flex justify-between text-[11px] text-neutral-500">
                <span>{p.meta}</span>
                <span>★ {p.rating} ({p.reviews})</span>
              </div>
              <div className="mt-2 flex gap-1.5">
                {p.swatches.map((c) => (
                  <span key={c} style={{ backgroundColor: c }} className="h-2.5 w-2.5 rounded-full border border-black/10" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}