"use client";

import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { ArrowLeft, ArrowRight, Heart, Plus, Star } from "lucide-react";
import { toggleWishlistItem } from "@/store/wishlistSlice";
import { createWishlistItem } from "@/lib/wishlist";
import { addToCart } from "@/store/cartSlice";
import { createCartPayload } from "@/lib/cart";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const serifFont = "font-[family-name:var(--font-serif)]";

const filters = ["All", "Footwear", "Bags", "Audio", "Watches"];

const products = [
  { id: "cloud-runner-sneaker", slug: "cloud-runner-sneaker", name: "Cloud Runner Sneaker", price: 129, category: "Footwear", options: "3 colors", rating: 4.9, reviews: 212, badge: "Best seller", image: "/shoe.png", bg: "#96A58A" },
  { id: "mara-leather-tote", slug: "product-1", name: "Mara Leather Tote", price: 189, category: "Bags", options: "2 colors", rating: 4.8, reviews: 164, badge: "-20%", image: "/bag.png", bg: "#D9B48F" },
  { id: "halo-anc-headphones", slug: "halo-anc-headphones", name: "Halo ANC Headphones", price: 249, category: "Audio", options: "3 colors", rating: 4.7, reviews: 389, badge: "New in", image: "/headphone.png", bg: "#BBD1E0" },
  { id: "solo-classic-36mm", slug: "solo-classic-36mm", name: "Sólo Classic 36mm", price: 159, category: "Watches", options: "4 straps", rating: 4.9, reviews: 96, image: "/watch.png", bg: "#F0CBC8" },
];

const swatches = ["#F4F2EC", "#1D212B", "#C8BBA2"];
const round = "grid h-12 w-12 place-items-center rounded-full";

export default function BestSellers({ onQuickAdd }) {
  const [filter, setFilter] = useState("All");
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const track = useRef(null);

  const shown = products.filter((p) => filter === "All" || p.category === filter);
  const scroll = (dir) => track.current.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className={`${sans.variable} ${serif.variable} bg-[#F4F1EA] px-4 py-16 font-[family-name:var(--font-sans)] text-[#111] lg:px-16 lg:py-24`}>
      <div className="mb-10 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-neutral-500">Curated for you</p>
          <h2 className={`${serifFont} text-5xl leading-none lg:text-[68px]`}>Best sellers <em>this week</em></h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-full border px-5 py-2.5 text-[15px] font-medium ${filter === f ? "border-[#111] bg-[#111] text-white" : "border-neutral-200 bg-white"}`}>
              {f}
            </button>
          ))}
          <button type="button" aria-label="Previous products" onClick={() => scroll(-1)} className={`${round} ml-6 border border-neutral-200 bg-white`}><ArrowLeft size={18} /></button>
          <button type="button" aria-label="Next products" onClick={() => scroll(1)} className={`${round} bg-[#111] text-[#D4F25A]`}><ArrowRight size={18} /></button>
        </div>
      </div>

      <ul ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none]">
        {shown.map((p) => {
          const isSaved = wishlistItems.some((item) => item.id === p.slug);
          return (
            <li key={p.id} className="w-[80%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]">
            <div className="group relative aspect-[311/379] overflow-hidden rounded-3xl" style={{ backgroundColor: p.bg }}>
              <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 80vw" className="object-cover" />
              {p.badge && (
                <span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-medium ${p.badge.startsWith("-") ? "bg-[#E5484D] text-white" : "bg-[#D4F25A]"}`}>{p.badge}</span>
              )}
              <button
                type="button"
                aria-label={isSaved ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
                aria-pressed={isSaved}
                onClick={() => dispatch(toggleWishlistItem(createWishlistItem(p)))}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white"
              >
                <Heart size={18} className={isSaved ? "fill-[#E5484D] text-[#E5484D]" : ""} />
              </button>
              <button type="button" onClick={() => onQuickAdd ? onQuickAdd(p) : dispatch(addToCart(createCartPayload(p)))} className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-[#111] px-5 py-2.5 text-sm font-medium text-white transition-opacity focus-visible:opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                <Plus size={16} /> Quick add
              </button>
            </div>

            <div className="mt-5 flex justify-between gap-3 text-lg font-medium">
              <h3 className="truncate">{p.name}</h3>
              <span>${p.price}</span>
            </div>
            <div className="mt-2 flex justify-between gap-3 text-sm text-neutral-500">
              <span>{p.category} · {p.options}</span>
              <span className="flex items-center gap-1"><Star size={13} className="fill-[#111] text-[#111]" />{p.rating} ({p.reviews})</span>
            </div>
            <div className="mt-3 flex gap-2" aria-hidden="true">
              {swatches.map((c) => <span key={c} className="h-4 w-4 rounded-full border border-neutral-300" style={{ backgroundColor: c }} />)}
            </div>
          </li>
          );
        })}
      </ul>
    </section>
  );
}