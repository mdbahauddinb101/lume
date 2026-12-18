"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { Search, User, Heart, ShoppingBag, ChevronDown, Menu, X } from "lucide-react";
import { products } from "@/data/products";
import { selectCartCount } from "@/store/cartSlice";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif" });

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500";
const icon = `relative grid h-11 w-11 shrink-0 place-items-center rounded-full border ${focus}`;
const light = `${icon} border-[#E5E1D8] bg-white`;

const links = [
  { label: "Shop", href: "/allshopPage" },
  { label: "New in", href: "/newinPage" },
  { label: "Collections", href: "/collections", menu: true },
  { label: "Journal", href: "/journalPage" },
  { label: "Sale", href: "/salePage", sale: true },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? products.filter((product) =>
        `${product.name} ${product.accent} ${product.description} ${product.breadcrumb[1]?.label ?? ""}`
          .toLowerCase()
          .includes(normalizedQuery)
      ).slice(0, 5)
    : [];

  const openProduct = (slug) => {
    setSearchOpen(false);
    setSearchQuery("");
    setOpen(false);
    router.push(`/${slug}`);
  };

  return (
    <header className={`${sans.variable} ${serif.variable} bg-[#F4F1EA] font-[family-name:var(--font-sans)] text-[#111]`}>
      <div className="grid min-h-9 grid-cols-1 items-center justify-items-center bg-[#111] px-6 py-2 text-[13px] text-white md:grid-cols-[1fr_auto_1fr] md:py-0 xl:px-16">
        <span className="hidden justify-self-start md:block">EN · USD $</span>
        <div className="flex items-center gap-3 text-center">
          <span className="text-[#D4F25A]" aria-hidden="true">✦</span>
          <span>Free shipping on orders over $75 &nbsp;—&nbsp; The Linen Edit is here</span>
          <span className="text-[#D4F25A]" aria-hidden="true">✦</span>
        </div>
        <div className="hidden gap-2.5 justify-self-end md:flex">
          <Link href="/orderPage" className={focus}>Track order</Link>
          <span aria-hidden="true">·</span>
          <Link href="/help" className={focus}>Help</Link>
        </div>
      </div>

      <div className="relative flex h-[72px] items-center justify-between gap-3 px-4 md:h-[92px] md:gap-6 md:px-6 xl:px-16">
        <Link href="/" className={`font-[family-name:var(--font-serif)] text-[40px] leading-none ${focus}`}>lumé.</Link>

        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-4 top-full z-10 flex-col gap-1.5 rounded-[20px] bg-white p-[5px] shadow-xl xl:static xl:flex xl:flex-row xl:rounded-full xl:shadow-none`} aria-label="Main">
          {links.map(({ label, href, menu, sale }) =>
            menu ? (
              <div
                key={label}
                className="relative"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setCollectionsOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  aria-label="Collections"
                  aria-haspopup="menu"
                  aria-expanded={collectionsOpen}
                  aria-controls="collections-menu"
                  onClick={() => setCollectionsOpen((value) => !value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setCollectionsOpen(false);
                  }}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-[9px] text-[15px] font-medium transition-colors ${focus} ${
                    pathname === "/shopPage" || pathname === "/menPage"
                      ? "bg-[#111] text-white"
                      : "hover:bg-[#F4F1EA]"
                  }`}
                >
                  Collections
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${collectionsOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {collectionsOpen && (
                  <div
                    id="collections-menu"
                    role="menu"
                    aria-label="Choose a collection"
                    className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-[#E5E1D8] bg-white p-2 text-[#111] shadow-xl"
                  >
                    <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                      Shop collections
                    </p>
                    {[
                      { name: "Women’s collection", note: "Everyday pieces, thoughtfully made", path: "/shopPage" },
                      { name: "Men’s collection", note: "Modern essentials for every day", path: "/menPage" },
                    ].map((collection) => {
                      const selected = pathname === collection.path;
                      return (
                        <Link
                          key={collection.path}
                          href={collection.path}
                          role="menuitem"
                          aria-current={selected ? "page" : undefined}
                          onClick={() => {
                            setCollectionsOpen(false);
                            setOpen(false);
                          }}
                          className={`block rounded-xl px-3 py-2.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                            selected ? "bg-[#F4F1EA]" : "hover:bg-[#F4F1EA]"
                          }`}
                        >
                          <span className="block text-sm font-medium">{collection.name}</span>
                          <span className="mt-0.5 block text-xs text-neutral-500">{collection.note}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={label}
                href={href}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-[9px] text-[15px] font-medium ${focus} ${
                  pathname.startsWith(href)
                    ? "bg-[#111] text-white"
                    : `hover:bg-[#F4F1EA] ${sale ? "text-[#E5484D]" : ""}`
                }`}
                onClick={() => setOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
              >
                {label}
              </Link>
            )
          )}
        </nav>

        <div className="relative flex items-center gap-2.5">
          <button
            type="button"
            className={`${light} md:hidden`}
            aria-label="Open product search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((visible) => !visible)}
          >
            <Search size={19} />
          </button>
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              if (searchResults[0]) openProduct(searchResults[0].slug);
            }}
            className={`${searchOpen ? "flex" : "hidden"} absolute right-0 top-full z-30 mt-2 h-11 w-[min(320px,calc(100vw-2rem))] items-center gap-2.5 rounded-2xl border border-[#E5E1D8] bg-white px-[18px] shadow-lg focus-within:border-[#111] md:static md:mt-0 md:flex md:w-[216px] md:rounded-full md:shadow-none`}
          >
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search products…"
              className="w-full bg-transparent text-sm outline-none"
              aria-label="Search products"
              aria-controls="header-search-results"
              aria-autocomplete="list"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => {
                if (normalizedQuery) setSearchOpen(true);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") setSearchOpen(false);
              }}
            />
          </form>
          {searchOpen && normalizedQuery && (
            <ul
              id="header-search-results"
              aria-label="Product search results"
              className="absolute right-0 top-full z-40 mt-16 max-h-80 w-[min(320px,calc(100vw-2rem))] overflow-auto rounded-2xl border border-[#E5E1D8] bg-white p-2 shadow-xl md:mt-14"
            >
              {searchResults.length ? searchResults.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    aria-label={`${product.name} ${product.accent}, $${product.price}`}
                    onClick={() => openProduct(product.slug)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-left hover:bg-[#F4F1EA] focus-visible:bg-[#F4F1EA] focus-visible:outline-none"
                  >
                    <span>
                      <span className="block text-sm font-medium">{product.name} {product.accent}</span>
                      <span className="block text-xs text-neutral-500">{product.breadcrumb[1]?.label}</span>
                    </span>
                    <span className="shrink-0 text-sm">${product.price}</span>
                  </button>
                </li>
              )) : (
                <li className="px-3 py-3 text-sm text-neutral-500" role="status">
                  No products found.
                </li>
              )}
            </ul>
          )}
          <Link href="/loginPage" className={`${light} hidden md:grid`} aria-label="Sign in" title="Sign in">
            <User size={19} aria-hidden="true" />
          </Link>
          <Link href="/wishlistPage" className={`${light}  md:grid`} aria-label={`Wishlist, ${wishlistCount} items`} title="Wishlist">
            <Heart size={19} />
            {wishlistCount > 0 && (
              <span className="absolute -right-[3px] -top-1 h-[18px] min-w-[18px] rounded-full bg-[#D4F25A] px-1 text-[11px] font-medium leading-[18px] text-[#111]">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link href="/cartPage" className={`${icon} border-[#111] bg-[#111] text-white`} aria-label={`Cart, ${cartCount} items`}>
            <ShoppingBag size={19} />
            <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#D4F25A] px-1 text-[10px] font-semibold leading-none text-[#111]">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          </Link>
          <button type="button" className={`${light} xl:hidden`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}