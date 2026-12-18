"use client";

// app/new-in/page.jsx
// Next.js (App Router) + Tailwind CSS. No other dependencies.
// Swap the PRODUCTS array for your API/CMS data and replace the colour block
// in <ProductTile /> with <Image /> from "next/image".

import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { toggleWishlistItem } from "@/store/wishlistSlice";
import { createWishlistItem } from "@/lib/wishlist";
import { addToCart, selectCartCount } from "@/store/cartSlice";
import { createCartPayload } from "@/lib/cart";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

const PRODUCTS = [
  { id: 1, name: "Boxy Wool Overshirt", category: "Tops", price: 98, color: "#3E5C4B", daysAgo: 1, sizes: ["S", "M", "L", "XL"] },
  { id: 2, name: "Pleated Linen Trouser", category: "Bottoms", price: 84, color: "#C9B79C", daysAgo: 1, sizes: ["28", "30", "32", "34"] },
  { id: 3, name: "Merino Rib Beanie", category: "Accessories", price: 32, color: "#E4572E", daysAgo: 2, sizes: ["One size"] },
  { id: 4, name: "Quilted Liner Jacket", category: "Outerwear", price: 150, color: "#27384F", daysAgo: 3, sizes: ["S", "M", "L"] },
  { id: 5, name: "Heavyweight Pocket Tee", category: "Tops", price: 36, color: "#EDEAE3", daysAgo: 4, sizes: ["XS", "S", "M", "L", "XL"] },
  { id: 6, name: "Leather Derby Shoe", category: "Footwear", price: 185, color: "#5A3A2A", daysAgo: 5, sizes: ["40", "41", "42", "43", "44"] },
  { id: 7, name: "Canvas Field Tote", category: "Accessories", price: 58, color: "#A8A07A", daysAgo: 6, sizes: ["One size"] },
  { id: 8, name: "Brushed Cotton Chore Coat", category: "Outerwear", price: 128, color: "#8C3B2E", daysAgo: 8, sizes: ["S", "M", "L", "XL"] },
  { id: 9, name: "Straight Selvedge Denim", category: "Bottoms", price: 110, color: "#1F2F4A", daysAgo: 9, sizes: ["28", "30", "32", "34", "36"] },
  { id: 10, name: "Waffle Knit Crew", category: "Tops", price: 64, color: "#B9C4BC", daysAgo: 10, sizes: ["S", "M", "L"] },
  { id: 11, name: "Suede Trail Sneaker", category: "Footwear", price: 140, color: "#7A6A55", daysAgo: 12, sizes: ["40", "41", "42", "43"] },
  { id: 12, name: "Nylon Crossbody Pouch", category: "Accessories", price: 45, color: "#161A18", daysAgo: 13, sizes: ["One size"] },
  { id: 13, name: "Wide Wool Scarf", category: "Accessories", price: 52, color: "#D9A441", daysAgo: 16, sizes: ["One size"] },
  { id: 14, name: "Cord Work Short", category: "Bottoms", price: 56, color: "#6B7F5E", daysAgo: 19, sizes: ["28", "30", "32", "34"] },
  { id: 15, name: "Rain Shell Parka", category: "Outerwear", price: 175, color: "#2D6A6A", daysAgo: 22, sizes: ["S", "M", "L", "XL"] },
  { id: 16, name: "Oxford Button-Down", category: "Tops", price: 72, color: "#C7D3E3", daysAgo: 26, sizes: ["S", "M", "L", "XL"] },
];

const CATEGORIES = ["All", "Tops", "Bottoms", "Outerwear", "Footwear", "Accessories"];

const SORTS = {
  newest: { label: "Newest first", fn: (a, b) => a.daysAgo - b.daysAgo },
  low: { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  high: { label: "Price: high to low", fn: (a, b) => b.price - a.price },
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function dropLabel(daysAgo) {
  if (daysAgo < 7) return "This week";
  if (daysAgo < 14) return "Last week";
  return "Earlier this month";
}

// Choose readable text colour for a given background hex.
function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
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
  const isFresh = product.daysAgo <= 2;

  return (
    <li className="group flex flex-col">
      <div
        className="relative aspect-[3/4] overflow-hidden"
        style={{ backgroundColor: product.color }}
      >
        {/* Replace with <Image src=... fill className="object-cover" alt={product.name} /> */}
        <span
          className={`absolute bottom-3 left-3 text-xs font-medium ${dark ? "text-white/70" : "text-black/60"}`}
        >
          {product.category}
        </span>

        {isFresh && (
          <span className="absolute left-0 top-3 bg-[#2F4BFF] px-2.5 py-1 text-xs font-semibold text-white">
            Just landed
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggle(product)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full bg-[#F3F4F1] text-[#1A2A22] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF] ${saved ? "text-[#E4572E]" : ""}`}
        >
          <Heart filled={saved} />
        </button>

        {/* Size picker: always visible on touch, revealed on hover/focus on desktop */}
        <div className="absolute inset-x-0 bottom-0 translate-y-0 bg-[#F3F4F1] p-3 transition-transform md:translate-y-full md:group-focus-within:translate-y-0 md:group-hover:translate-y-0 motion-reduce:transition-none">
          <fieldset>
            <legend className="sr-only">Size for {product.name}</legend>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((s) => (
                <label key={s} className="cursor-pointer">
                  <input
                    type="radio"
                    name={`size-${product.id}`}
                    value={s}
                    checked={size === s}
                    onChange={() => setSize(s)}
                    className="peer sr-only"
                  />
                  <span className="block min-w-9 border border-[#1A2A22]/25 px-2 py-1 text-center text-xs text-[#1A2A22] peer-checked:border-[#1A2A22] peer-checked:bg-[#1A2A22] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[#2F4BFF]">
                    {s}
                  </span>
                </label>
              ))}
            </div>
            <button
              type="button"
              disabled={!size}
              onClick={() => onAdd(product, size)}
              className="mt-2 w-full bg-[#1A2A22] py-2 text-sm font-medium text-white transition-opacity hover:bg-black disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF]"
            >
              {size ? `Add size ${size} to bag` : "Choose a size"}
            </button>
          </fieldset>
        </div>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-medium text-[#1A2A22]">{product.name}</h3>
        <p className="text-sm tabular-nums text-[#1A2A22]">{money.format(product.price)}</p>
      </div>
    </li>
  );
}

export default function NewIn() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [notice, setNotice] = useState("");
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const cartCount = useSelector(selectCartCount);

  const visible = useMemo(() => {
    const list = PRODUCTS.filter((p) => category === "All" || p.category === category);
    return [...list].sort(SORTS[sort].fn);
  }, [category, sort]);

  // Group by drop week only when sorting by newest; otherwise show one flat list.
  const groups = useMemo(() => {
    if (sort !== "newest") return [{ label: null, items: visible }];
    const map = new Map();
    visible.forEach((p) => {
      const key = dropLabel(p.daysAgo);
      map.set(key, [...(map.get(key) ?? []), p]);
    });
    return [...map].map(([label, items]) => ({ label, items }));
  }, [visible, sort]);

  const toggleSaved = (product) => dispatch(toggleWishlistItem(createWishlistItem(product)));

  const addToBag = (product, size) => {
    dispatch(addToCart(createCartPayload(product, { size })));
    setNotice(`${product.name}, size ${size}, added to bag.`);
  };

  return (
    <main className={`${body.className} min-h-screen bg-[#F3F4F1] text-[#1A2A22]`}>
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-[#1A2A22]/15 px-5 py-3 text-sm md:px-10">
        <p>Free delivery on orders over $75</p>
        <p className="tabular-nums" aria-live="polite">
          Saved {wishlistItems.length} · Bag {cartCount}
        </p>
      </div>

      {/* Heading */}
      <header className="px-5 pb-8 pt-12 md:px-10 md:pb-12 md:pt-20">
        <h1 className={`${display.className} text-[22vw] font-extrabold leading-[0.82] tracking-tight md:text-[13vw]`}>
          New in
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed">
          {PRODUCTS.length} pieces added in the last 30 days. Fresh drops land every Tuesday and Friday.
        </p>
      </header>

      {/* Controls */}
      <div className="sticky top-0 z-10 border-y border-[#1A2A22]/15 bg-[#F3F4F1]/95 backdrop-blur">
        <div className="flex flex-col gap-3 px-5 py-3 md:flex-row md:items-center md:justify-between md:px-10">
          <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 md:pb-0">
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

      {/* Product groups */}
      <div className="px-5 pb-24 md:px-10">
        {visible.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-lg font-medium">Nothing in {category.toLowerCase()} yet.</p>
            <button
              type="button"
              onClick={() => setCategory("All")}
              className="mt-4 bg-[#1A2A22] px-4 py-2 text-sm font-medium text-white"
            >
              Show all new arrivals
            </button>
          </div>
        ) : (
          groups.map(({ label, items }) => (
            <section key={label ?? "all"} className="pt-10 md:pt-14" aria-label={label ?? "Products"}>
              {label && (
                <h2 className={`${display.className} mb-6 text-2xl font-semibold`}>
                  {label}
                  <span className="ml-3 text-base font-normal text-[#1A2A22]/60">{items.length} items</span>
                </h2>
              )}
              <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
                {items.map((p) => (
                  <ProductTile
                    key={p.id}
                    product={p}
                    saved={wishlistItems.some((item) => item.id === createWishlistItem(p).id)}
                    onToggle={toggleSaved}
                    onAdd={addToBag}
                  />
                ))}
              </ul>
            </section>
          ))
        )}
      </div>

      {/* Screen-reader confirmation for add-to-bag */}
      <p className="sr-only" role="status" aria-live="polite">
        {notice}
      </p>
    </main>
  );
}