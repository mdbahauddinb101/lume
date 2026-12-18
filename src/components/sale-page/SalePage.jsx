"use client";

// app/sale/page.jsx
// Next.js (App Router) + Tailwind CSS. No other dependencies.
// Replace PRODUCTS with API/CMS data and swap the colour blocks for <Image />.
// Set SALE_ENDS to your real end time (ISO string, UTC).

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { toggleWishlistItem } from "@/store/wishlistSlice";
import { createWishlistItem } from "@/lib/wishlist";
import { addToCart, selectCartCount } from "@/store/cartSlice";
import { createCartPayload } from "@/lib/cart";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

const SALE_ENDS = "2026-12-31T23:59:59Z";

const PRODUCTS = [
  { id: 1, name: "Quilted Liner Jacket", category: "Outerwear", was: 150, now: 90, color: "#27384F", sizes: ["S", "M", "L"], stock: { S: 0, M: 2, L: 5 } },
  { id: 2, name: "Brushed Cotton Chore Coat", category: "Outerwear", was: 128, now: 77, color: "#8C3B2E", sizes: ["S", "M", "L", "XL"], stock: { S: 4, M: 6, L: 1, XL: 0 } },
  { id: 3, name: "Rain Shell Parka", category: "Outerwear", was: 175, now: 140, color: "#2D6A6A", sizes: ["S", "M", "L", "XL"], stock: { S: 3, M: 3, L: 8, XL: 2 } },
  { id: 4, name: "Waffle Knit Crew", category: "Tops", was: 64, now: 32, color: "#B9C4BC", sizes: ["S", "M", "L"], stock: { S: 5, M: 1, L: 0 } },
  { id: 5, name: "Oxford Button-Down", category: "Tops", was: 72, now: 50, color: "#C7D3E3", sizes: ["S", "M", "L", "XL"], stock: { S: 7, M: 9, L: 4, XL: 3 } },
  { id: 6, name: "Heavyweight Pocket Tee", category: "Tops", was: 36, now: 18, color: "#EDEAE3", sizes: ["XS", "S", "M", "L", "XL"], stock: { XS: 2, S: 0, M: 0, L: 3, XL: 6 } },
  { id: 7, name: "Cord Work Short", category: "Bottoms", was: 56, now: 28, color: "#6B7F5E", sizes: ["28", "30", "32", "34"], stock: { 28: 1, 30: 4, 32: 0, 34: 2 } },
  { id: 8, name: "Straight Selvedge Denim", category: "Bottoms", was: 110, now: 77, color: "#1F2F4A", sizes: ["28", "30", "32", "34", "36"], stock: { 28: 3, 30: 5, 32: 8, 34: 2, 36: 1 } },
  { id: 9, name: "Suede Trail Sneaker", category: "Footwear", was: 140, now: 84, color: "#7A6A55", sizes: ["40", "41", "42", "43"], stock: { 40: 2, 41: 3, 42: 0, 43: 4 } },
  { id: 10, name: "Leather Derby Shoe", category: "Footwear", was: 185, now: 148, color: "#5A3A2A", sizes: ["40", "41", "42", "43", "44"], stock: { 40: 1, 41: 2, 42: 5, 43: 3, 44: 0 } },
  { id: 11, name: "Wide Wool Scarf", category: "Accessories", was: 52, now: 26, color: "#D9A441", sizes: ["One size"], stock: { "One size": 12 } },
  { id: 12, name: "Merino Rib Beanie", category: "Accessories", was: 32, now: 19, color: "#E4572E", sizes: ["One size"], stock: { "One size": 3 } },
];

const CATEGORIES = ["All", "Outerwear", "Tops", "Bottoms", "Footwear", "Accessories"];
const DISCOUNTS = [
  { label: "Any discount", min: 0 },
  { label: "30% off or more", min: 30 },
  { label: "40% off or more", min: 40 },
  { label: "50% off", min: 50 },
];
const SORTS = {
  discount: { label: "Biggest discount", fn: (a, b) => b.pct - a.pct },
  low: { label: "Price: low to high", fn: (a, b) => a.now - b.now },
  high: { label: "Price: high to low", fn: (a, b) => b.now - a.now },
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const withPct = (p) => ({ ...p, pct: Math.round(((p.was - p.now) / p.was) * 100) });

function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

function useCountdown(endIso) {
  const [left, setLeft] = useState(null); // null until mounted, avoids hydration mismatch
  useEffect(() => {
    const end = new Date(endIso).getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, [endIso]);
  if (left === null) return null;
  return {
    done: left === 0,
    days: Math.floor(left / 86400000),
    hours: Math.floor((left % 86400000) / 3600000),
    minutes: Math.floor((left % 3600000) / 60000),
  };
}

function Heart({ filled }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinejoin="round" d="M12 20.5s-7.5-4.6-9.2-9.2C1.6 8 3.6 4.8 7 4.8c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.4 3.2 4.2 6.5-1.7 4.6-9.2 9.2-9.2 9.2Z" />
    </svg>
  );
}

function ProductTile({ product, saved, onToggle, onAdd }) {
  const [size, setSize] = useState(null);
  const dark = isDark(product.color);
  const allGone = product.sizes.every((s) => product.stock[s] === 0);
  const left = size ? product.stock[size] : null;

  return (
    <li className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden" style={{ backgroundColor: product.color }}>
        {/* Replace with <Image src=... fill className="object-cover" alt={product.name} /> */}
        <span className={`absolute bottom-3 left-3 text-xs font-medium ${dark ? "text-white/70" : "text-black/60"}`}>
          {product.category}
        </span>

        <span className="absolute left-0 top-3 bg-[#C8321F] px-2.5 py-1 text-sm font-semibold text-white">
          {product.pct}% off
        </span>

        {allGone && (
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-[#F3F4F1] py-2 text-center text-sm font-medium text-[#1A2A22]">
            Sold out
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggle(product)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full bg-[#F3F4F1] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF] ${saved ? "text-[#C8321F]" : "text-[#1A2A22]"}`}
        >
          <Heart filled={saved} />
        </button>

        {!allGone && (
          <div className="absolute inset-x-0 bottom-0 bg-[#F3F4F1] p-3 transition-transform md:translate-y-full md:group-focus-within:translate-y-0 md:group-hover:translate-y-0 motion-reduce:transition-none">
            <fieldset>
              <legend className="sr-only">Size for {product.name}</legend>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((s) => {
                  const out = product.stock[s] === 0;
                  return (
                    <label key={s} className={out ? "cursor-not-allowed" : "cursor-pointer"}>
                      <input
                        type="radio"
                        name={`size-${product.id}`}
                        value={s}
                        disabled={out}
                        checked={size === s}
                        onChange={() => setSize(s)}
                        className="peer sr-only"
                      />
                      <span
                        className={`block min-w-9 border px-2 py-1 text-center text-xs peer-checked:border-[#1A2A22] peer-checked:bg-[#1A2A22] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[#2F4BFF] ${
                          out
                            ? "border-[#1A2A22]/15 text-[#1A2A22]/35 line-through"
                            : "border-[#1A2A22]/25 text-[#1A2A22]"
                        }`}
                      >
                        {s}
                      </span>
                    </label>
                  );
                })}
              </div>
              <p className="mt-2 h-4 text-xs text-[#C8321F]" aria-live="polite">
                {left !== null && left <= 3 ? `Only ${left} left in ${size}` : ""}
              </p>
              <button
                type="button"
                disabled={!size}
                onClick={() => onAdd(product, size)}
                className="mt-1 w-full bg-[#1A2A22] py-2 text-sm font-medium text-white hover:bg-black disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
              >
                {size ? `Add size ${size} to bag` : "Choose a size"}
              </button>
            </fieldset>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-medium">{product.name}</h3>
        <p className="shrink-0 text-sm tabular-nums">
          <span className="font-semibold text-[#C8321F]">{money.format(product.now)}</span>{" "}
          <s className="text-[#1A2A22]/55">
            <span className="sr-only">Original price </span>
            {money.format(product.was)}
          </s>
        </p>
      </div>
    </li>
  );
}

export default function SalePage() {
  const [category, setCategory] = useState("All");
  const [minOff, setMinOff] = useState(0);
  const [sort, setSort] = useState("discount");
  const [notice, setNotice] = useState("");
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = useSelector(selectCartCount);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const countdown = useCountdown(SALE_ENDS);

  const products = useMemo(() => PRODUCTS.map(withPct), []);
  const maxPct = useMemo(() => Math.max(...products.map((p) => p.pct)), [products]);

  const visible = useMemo(
    () =>
      products
        .filter((p) => (category === "All" || p.category === category) && p.pct >= minOff)
        .sort(SORTS[sort].fn),
    [products, category, minOff, sort]
  );

  const bagTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const bagSaving = cartItems.reduce(
    (sum, item) => sum + Math.max(0, item.compareAtPrice - item.price) * item.quantity,
    0
  );

  const toggleSaved = (product) => dispatch(toggleWishlistItem(createWishlistItem(product)));

  const addToBag = (p, size) => {
    dispatch(addToCart(createCartPayload(p, { size })));
    setNotice(`${p.name}, size ${size}, added to bag. You save ${money.format(p.was - p.now)}.`);
  };

  const reset = () => {
    setCategory("All");
    setMinOff(0);
  };

  return (
    <main className={`${body.className} min-h-screen bg-[#F3F4F1] text-[#1A2A22]`}>
      <div className="flex items-center justify-between border-b border-[#1A2A22]/15 px-5 py-3 text-sm md:px-10">
        <p>Sale prices are already taken off. No code needed.</p>
        <p className="tabular-nums" aria-live="polite">
          Saved {wishlistItems.length}, Bag {cartCount}
          {cartCount > 0 && ` (${money.format(bagTotal)}, you save ${money.format(bagSaving)})`}
        </p>
      </div>

      <header className="px-5 pb-8 pt-12 md:px-10 md:pb-12 md:pt-20">
        <h1 className={`${display.className} text-[22vw] font-extrabold leading-[0.82] tracking-tight text-[#C8321F] md:text-[13vw]`}>
          Sale
        </h1>
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-base leading-relaxed">
            Up to {maxPct}% off winter coats, knits and boots. Once a size sells out, it is gone for good.
          </p>

          <div className="min-h-[3.5rem]" aria-live="off">
            {countdown &&
              (countdown.done ? (
                <p className="text-lg font-medium">The sale has ended.</p>
              ) : (
                <p className="text-sm">
                  <span className="text-[#1A2A22]/70">Sale ends in</span>
                  <span className={`${display.className} mt-1 block text-3xl font-semibold tabular-nums`}>
                    {countdown.days}d {countdown.hours}h {countdown.minutes}m
                  </span>
                </p>
              ))}
          </div>
        </div>
      </header>

      <div className="sticky top-0 z-10 border-y border-[#1A2A22]/15 bg-[#F3F4F1]/95 backdrop-blur">
        <div className="flex flex-col gap-3 px-5 py-3 md:px-10">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 lg:pb-0">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={`shrink-0 px-3.5 py-1.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF] ${
                    category === c ? "bg-[#1A2A22] text-white" : "hover:bg-[#1A2A22]/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm">
                <span className="text-[#1A2A22]/70">Discount</span>
                <select
                  value={minOff}
                  onChange={(e) => setMinOff(Number(e.target.value))}
                  className="border border-[#1A2A22]/30 bg-transparent px-2 py-1.5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2F4BFF]"
                >
                  {DISCOUNTS.map((d) => (
                    <option key={d.min} value={d.min}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <span className="text-[#1A2A22]/70">Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="border border-[#1A2A22]/30 bg-transparent px-2 py-1.5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2F4BFF]"
                >
                  {Object.entries(SORTS).map(([key, { label }]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-24 pt-8 md:px-10 md:pt-10">
        <p className="mb-6 text-sm text-[#1A2A22]/70" role="status">
          Showing {visible.length} of {products.length} items
        </p>

        {visible.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-lg font-medium">No items match those filters.</p>
            <button type="button" onClick={reset} className="mt-4 bg-[#1A2A22] px-4 py-2 text-sm font-medium text-white">
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {visible.map((p) => (
              <ProductTile key={p.id} product={p} saved={wishlistItems.some((item) => item.id === createWishlistItem(p).id)} onToggle={toggleSaved} onAdd={addToBag} />
            ))}
          </ul>
        )}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {notice}
      </p>
    </main>
  );
}