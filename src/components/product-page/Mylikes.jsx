"use client";

import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { toggleWishlistItem } from "@/store/wishlistSlice";
import { createWishlistItem } from "@/lib/wishlist";
import { addToCart } from "@/store/cartSlice";
import { createCartPayload } from "@/lib/cart";

const sans = DM_Sans({ subsets: ["latin"] });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const SWATCHES = [
  { name: "White", hex: "#ffffff" },
  { name: "Black", hex: "#1c1c1c" },
  { name: "Tan", hex: "#cbb59d" },
];

// Put your photos in /public/products/
const PRODUCTS = [
  { id: 1, slug: "riva-cat-eye-shades", name: "Riva Cat-Eye Shades", price: 85, meta: "Accessories · 3 tints", rating: 4.7, reviews: 77, image: "/glasses.png", bg: "#b4cbdc", badge: "-15%", colors: SWATCHES },
  { id: 2, slug: "solo-classic-36mm", name: "Sólo Classic 36mm", price: 159, meta: "Watches · 4 straps", rating: 4.9, reviews: 96, image: "/watch.png", bg: "#efcccb", colors: SWATCHES },
  { id: 3, slug: "fjord-chunky-knit", name: "Fjord Chunky Knit", price: 145, meta: "Apparel · 3 colors", rating: 4.9, reviews: 188, image: "/knit.png", bg: "#949f83", badge: "Best seller", colors: SWATCHES },
  { id: 4, slug: "cloud-runner-sneaker", name: "Cloud Runner Sneaker", price: 129, meta: "Footwear · 3 colors", rating: 4.9, reviews: 212, image: "/sneaker.png", bg: "#99a38c", colors: SWATCHES },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

function ProductCard({ product, onQuickAdd }) {
  const { name, price, meta, rating, reviews, image, bg, badge, colors } = product;
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isSaved = wishlistItems.some((item) => item.id === product.slug);

  return (
    <article className="group">
      <div
        className="relative aspect-[156/190] overflow-hidden rounded-3xl"
        style={{ backgroundColor: bg }}
      >
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover"
        />

        {badge && (
          <span className="absolute left-4 top-4 rounded-full bg-[#d4f26a] px-3 py-1 text-xs font-medium">
            {badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => dispatch(toggleWishlistItem(createWishlistItem(product)))}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
          className={`absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white ${focusRing}`}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`size-5 stroke-neutral-900 ${isSaved ? "fill-neutral-900" : "fill-none"}`}
            strokeWidth="1.8"
          >
            <path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z" />
          </svg>
        </button>

        {/* Always visible on small screens, shown on hover/focus on desktop */}
        <button
          type="button"
          onClick={() => onQuickAdd ? onQuickAdd(product) : dispatch(addToCart(createCartPayload(product)))}
          aria-label={`Quick add ${name}`}
          className={`absolute bottom-4 left-4 rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-opacity lg:opacity-0 lg:focus-visible:opacity-100 lg:group-hover:opacity-100 ${focusRing}`}
        >
          + Quick add
        </button>
      </div>

      <div className="mt-4 px-1">
        <div className="flex flex-wrap items-start justify-between gap-x-3 font-semibold">
          <h3>{name}</h3>
          <p>${price}</p>
        </div>

        <div className="mt-1 flex flex-wrap justify-between gap-x-3 text-sm text-neutral-500">
          <p>{meta}</p>
          <p>
            <span className="text-neutral-900">★</span> {rating} ({reviews})
          </p>
        </div>

        <ul className="mt-3 flex gap-2" aria-label="Available colors">
          {colors.map((color) => (
            <li
              key={color.name}
              title={color.name}
              aria-label={color.name}
              className="size-4 rounded-full border border-neutral-300"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Mylikes({ products = PRODUCTS, onQuickAdd }) {
  return (
    <section
      className={`${sans.className} bg-[#f3f1ea] px-5 py-12 text-neutral-900 md:px-16`}
    >
      <div className="mx-auto max-w-[1312px]">
        <h2 className={`${serif.className} text-5xl tracking-tight md:text-7xl`}>
          You may <em>also like</em>
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </div>
    </section>
  );
}