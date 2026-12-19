"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import Link from "next/link";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { ArrowUpRight, Heart, LayoutGrid, List, Plus, SlidersHorizontal, Star, X } from "lucide-react";
import { toggleWishlistItem } from "@/store/wishlistSlice";
import { createWishlistItem } from "@/lib/wishlist";
import { addToCart } from "@/store/cartSlice";
import { createCartPayload } from "@/lib/cart";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const serifFont = "font-[family-name:var(--font-serif)]";

// Sample data: replace with your store's products
const make = (name, price, category, options, rating, reviews, image, bg, sizes, color, material, badge, inStock = true, slug) =>
  ({ name, price, category, options, rating, reviews, image: `/${image}.png`, bg, sizes, color, material, badge, inStock, slug });

const products = [
  make("Isla Linen Shirt", 98, "Apparel", "4 colors", 4.8, 301, "linen-shirt", "#E9E2D5", ["XS", "S", "M", "L"], "Clay", "Linen", "New in", true, "isla-linen-shirt"),
  make("Fjord Chunky Knit", 145, "Apparel", "3 colors", 4.9, 188, "knit", "#96A58A", ["S", "M", "L", "XL"], "Clay", "Wool", "Best seller", true, "fjord-chunky-knit"),
  make("Mara Leather Tote", 189, "Bags", "2 colors", 4.8, 164, "tote-product", "#D9B48F", [], "Tan", "Leather", "-20%", true, "product-1"),
  make("Cloud Runner Sneaker", 129, "Footwear", "3 colors", 4.9, 212, "sneaker", "#96A58A", ["S", "M", "L"], "Ivory", "Leather", undefined, true, "cloud-runner-sneaker"),
  make("Riva Cat-Eye Shades", 85, "Accessories", "3 tints", 4.7, 77, "glasses", "#BBD1E0", [], "Tan", "Acetate", "-15%", true, "riva-cat-eye-shades"),
  make("Sólo Classic 36mm", 159, "Watches", "4 straps", 4.9, 96, "watch", "#F0CBC8", [], "Tan", "Leather", undefined, true, "solo-classic-36mm"),
  make("Halo ANC Headphones", 249, "Audio", "3 colors", 4.7, 389, "headphones", "#BBD1E0", [], "Ivory", "Aluminium", "New in", true, "halo-anc-headphones"),
  make("Terra Speckled Vase", 64, "Home & Living", "2 sizes", 4.8, 58, "vase", "#C29A72", [], "Ivory", "Ceramic", null, false, "terra-speckled-vase"),
  make("Pampas Stoneware Vase", 78, "Home & Living", "1 size", 4.9, 42, "vase", "#D8C3A5", [], "Sand", "Ceramic", "New in", true, "pampas-stoneware-vase"),
  make("Sculpted Table Lamp", 112, "Home & Living", "1 size", 4.7, 36, "category-3", "#C9A982", [], "Natural", "Ceramic", null, true, "sculpted-table-lamp"),
];

const categories = ["Apparel", "Bags", "Footwear", "Accessories", "Audio", "Watches", "Home & Living"];
const colors = { Ivory: "#F4F2EC", Black: "#1D1D1B", Clay: "#C8B59A", Tan: "#8B5A38", Sage: "#96AB8C", Sky: "#B5C4D4" };
const materials = ["Linen", "Wool", "Leather", "Acetate", "Aluminium", "Ceramic"];
const empty = { cats: [], sizes: [], colors: [], materials: [], min: 0, max: 300, rating: 0, inStock: false };
const PAGE = 8;

const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
const pill = (on) => `rounded-full border px-5 py-2.5 text-sm font-medium ${on ? "border-[#111] bg-[#111] text-white" : "border-neutral-200 bg-white"}`;

function Group({ title, open = true, children }) {
  return (
    <details open={open} className="border-t border-neutral-200 py-5">
      <summary className="cursor-pointer text-sm font-medium">{title}</summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}

export default function AllShop({ initialCategory }) {
  const [f, setF] = useState(() => ({ ...empty, cats: categories.includes(initialCategory) ? [initialCategory] : [] }));
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState("grid");
  const [limit, setLimit] = useState(PAGE);
  const [panel, setPanel] = useState(false);
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const update = (patch) => { setF((old) => ({ ...old, ...patch })); setLimit(PAGE); };
  const flip = (key, v) => update({ [key]: toggle(f[key], v) });

  const results = products.filter((p) =>
    (!f.cats.length || f.cats.includes(p.category)) &&
    (!f.sizes.length || f.sizes.some((s) => p.sizes.includes(s))) &&
    (!f.colors.length || f.colors.includes(p.color)) &&
    (!f.materials.length || f.materials.includes(p.material)) &&
    p.price >= f.min && p.price <= f.max && p.rating >= f.rating && (!f.inStock || p.inStock)
  );
  if (sort === "low") results.sort((a, b) => a.price - b.price);
  if (sort === "high") results.sort((a, b) => b.price - a.price);
  if (sort === "rating") results.sort((a, b) => b.rating - a.rating);
  const shown = results.slice(0, limit);

  const chips = [
    ...["cats", "sizes", "colors", "materials"].flatMap((key) =>
      f[key].map((v) => [key === "sizes" ? `Size ${v}` : v, () => flip(key, v)])),
    ...(f.min !== empty.min || f.max !== empty.max ? [[`$${f.min} – $${f.max}`, () => update({ min: empty.min, max: empty.max })]] : []),
    ...(f.rating ? [[`${f.rating}+ stars`, () => update({ rating: 0 })]] : []),
    ...(f.inStock ? [["In stock", () => update({ inStock: false })]] : []),
  ];

  return (
    <main className={`${sans.variable} ${serif.variable} bg-[#F4F1EA] px-4 pb-24 pt-8 font-[family-name:var(--font-sans)] text-[#111] lg:px-16`}>
      <nav aria-label="Breadcrumb" className="flex gap-3 text-sm text-neutral-500">
        <Link href="/">Home</Link>/<Link href="/allshopPage">Shop</Link>/
      </nav>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className={`${serifFont} text-5xl lg:text-[68px]`}>All <em>Shop</em></h1>
          <p className="mt-3 text-neutral-500">{results.length} products · Natural fabrics, made to last</p>
        </div>
        <div className="flex items-center gap-3">
          <label className="rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm text-neutral-500">
            Sort by:{" "}
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent font-medium text-[#111]">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
          <div className="flex rounded-full bg-white p-1">
            {[["grid", LayoutGrid], ["list", List]].map(([v, Icon]) => (
              <button key={v} type="button" aria-label={`${v} view`} aria-pressed={view === v} onClick={() => setView(v)} className={`grid h-9 w-9 place-items-center rounded-full ${view === v ? "bg-[#111] text-white" : ""}`}><Icon size={17} /></button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" onClick={() => update({ cats: [] })} className={pill(!f.cats.length)}>All</button>
        {categories.map((c) => (
          <button key={c} type="button" onClick={() => update({ cats: [c] })} className={pill(f.cats.includes(c))}>{c}</button>
        ))}
      </div>

      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[260px_1fr]">
        <button type="button" onClick={() => setPanel(!panel)} aria-expanded={panel} className={`${pill(false)} justify-self-start lg:hidden`}>Filters</button>

        <aside className={`${panel ? "block" : "hidden"} lg:block`}>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-medium"><SlidersHorizontal size={18} /> Filters</h2>
            <button type="button" onClick={() => update(empty)} className="text-sm text-neutral-500 underline">Clear all</button>
          </div>

          <Group title="Category">
            {categories.map((c) => (
              <label key={c} className="mb-3 flex items-center gap-3 text-sm">
                <input type="checkbox" checked={f.cats.includes(c)} onChange={() => flip("cats", c)} className="h-4 w-4 accent-[#111]" />
                {c} <span className="text-neutral-400">({products.filter((p) => p.category === c).length})</span>
              </label>
            ))}
          </Group>

          <Group title="Price">
            {["min", "max"].map((key) => (
              <label key={key} className="mb-3 block text-sm capitalize">
                {key}: ${f[key]}
                <input type="range" min="0" max="300" step="10" value={f[key]} className="w-full accent-[#111]"
                  onChange={(e) => update({ [key]: key === "min" ? Math.min(+e.target.value, f.max) : Math.max(+e.target.value, f.min) })} />
              </label>
            ))}
          </Group>

          <Group title="Size">
            <div className="flex gap-2">
              {["XS", "S", "M", "L", "XL"].map((s) => (
                <button key={s} type="button" aria-pressed={f.sizes.includes(s)} onClick={() => flip("sizes", s)} className={`h-10 w-10 rounded-xl border text-sm ${f.sizes.includes(s) ? "bg-[#111] text-white" : "bg-white"}`}>{s}</button>
              ))}
            </div>
          </Group>

          <Group title="Color">
            <div className="flex gap-3">
              {Object.entries(colors).map(([name, hex]) => (
                <button key={name} type="button" aria-label={name} aria-pressed={f.colors.includes(name)} onClick={() => flip("colors", name)} style={{ backgroundColor: hex }} className={`h-7 w-7 rounded-full border border-neutral-300 ${f.colors.includes(name) ? "ring-2 ring-[#111] ring-offset-2" : ""}`} />
              ))}
            </div>
          </Group>

          <Group title="Rating" open={false}>
            <div className="flex gap-2">
              {[4.5, 4.8].map((r) => <button key={r} type="button" onClick={() => update({ rating: f.rating === r ? 0 : r })} className={pill(f.rating === r)}>{r}+</button>)}
            </div>
          </Group>

          <Group title="Material" open={false}>
            <div className="flex flex-wrap gap-2">
              {materials.map((m) => <button key={m} type="button" onClick={() => flip("materials", m)} className={pill(f.materials.includes(m))}>{m}</button>)}
            </div>
          </Group>

          <label className="flex items-center justify-between border-t border-neutral-200 py-5 text-sm font-medium">
            In stock only
            <input type="checkbox" role="switch" checked={f.inStock} onChange={() => update({ inStock: !f.inStock })} className="h-5 w-5 accent-[#111]" />
          </label>
        </aside>

        <div>
          {chips.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-neutral-500">Active:</span>
              {chips.map(([label, remove]) => (
                <button key={label} type="button" onClick={remove} aria-label={`Remove ${label}`} className={`${pill(false)} flex items-center gap-2`}>{label} <X size={14} /></button>
              ))}
            </div>
          )}

          <ul className={view === "grid" ? "grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-5"}>
            {shown.map((p) => (
              <li key={p.name} className={view === "list" ? "flex items-center gap-5" : ""}>
                <div className={`group relative aspect-[4/5] shrink-0 overflow-hidden rounded-3xl ${view === "list" ? "w-40" : ""}`} style={{ backgroundColor: p.bg }}>
                  <Link href={`/${p.slug}`} aria-label={`View ${p.name}`} className="absolute inset-0 z-0">
                    <Image src={p.image} alt={p.name} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </Link>
                  {p.badge && <span className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-xs font-medium ${p.badge.startsWith("-") ? "bg-[#E5484D] text-white" : "bg-[#D4F25A]"}`}>{p.badge}</span>}
                  <button type="button" aria-label={wishlistItems.some((item) => item.id === p.slug) ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`} aria-pressed={wishlistItems.some((item) => item.id === p.slug)} onClick={() => dispatch(toggleWishlistItem(createWishlistItem(p)))} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white">
                    <Heart size={17} className={wishlistItems.some((item) => item.id === p.slug) ? "fill-[#E5484D] text-[#E5484D]" : ""} />
                  </button>
                  {view === "grid" && p.inStock && (
                    <button type="button" aria-label={`Quick add ${p.name}`} onClick={() => dispatch(addToCart(createCartPayload(p)))} className="absolute bottom-3 left-3 z-10 flex items-center gap-2 rounded-full bg-[#111] px-4 py-2 text-sm text-white focus-visible:opacity-100 lg:opacity-0 lg:group-hover:opacity-100"><Plus size={15} /> Quick add</button>
                  )}
                </div>
                <div className={view === "grid" ? "mt-4" : "flex-1"}>
                  <div className="flex justify-between gap-3 font-medium"><h3><Link href={`/${p.slug}`} className="hover:underline">{p.name}</Link></h3><span>${p.price}</span></div>
                  <div className="mt-1.5 flex justify-between gap-3 text-sm text-neutral-500">
                    <span>{p.category} · {p.options}</span>
                    <span className="flex items-center gap-1"><Star size={12} className="fill-[#111] text-[#111]" />{p.rating} ({p.reviews})</span>
                  </div>
                </div>
              </li>
            ))}

            <li className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl bg-[#B9A58A] p-5">
              <Image src="/apparel.png" alt="" fill sizes="(min-width: 1280px) 25vw, 100vw" className="object-cover" />
              <div className="relative rounded-2xl bg-white/80 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-widest text-neutral-500">Style guide</p>
                <h3 className={`${serifFont} mt-2 text-3xl leading-tight`}>The Linen Edit:<br /><em>5 ways to wear it</em></h3>
              </div>
              <Link href="/journal/linen-edit" className="relative flex items-center gap-3 self-start rounded-full bg-[#D4F25A] py-1.5 pl-5 pr-1.5 text-sm font-medium">
                Read the story <span className="grid h-9 w-9 place-items-center rounded-full bg-[#111] text-white"><ArrowUpRight size={16} /></span>
              </Link>
            </li>
          </ul>

          <div className="mt-12 flex flex-col items-center gap-4 text-sm text-neutral-500">
            <p role="status">{results.length ? `Showing ${shown.length} of ${results.length} products` : "No products match these filters."}</p>
            <progress value={shown.length} max={results.length || 1} className="h-1 w-52 accent-[#111]" />
            <button type="button" disabled={shown.length >= results.length} onClick={() => setLimit(limit + PAGE)} className={`${pill(false)} text-[#111] disabled:opacity-40`}>Load more products</button>
          </div>
        </div>
      </div>
    </main>
  );
}
