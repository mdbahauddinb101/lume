"use client";

import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { Heart, X } from "lucide-react";
import { removeWishlistItem } from "@/store/wishlistSlice";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

export default function Wishlist() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.wishlist.items);

  return (
    <main className={`${body.className} min-h-screen bg-[#F3F4F1] text-[#1A2A22]`}>
      <div className="flex items-center justify-between border-b border-[#1A2A22]/15 px-5 py-3 text-sm md:px-10">
        <Link href="/allshopPage" className="underline underline-offset-4">
          Continue shopping
        </Link>
        <p aria-live="polite">{items.length} saved</p>
      </div>

      <header className="px-5 pb-8 pt-12 md:px-10 md:pb-12 md:pt-20">
        <h1 className={`${display.className} text-6xl font-extrabold leading-[0.9] tracking-tight md:text-8xl`}>
          Wishlist
        </h1>
      </header>

      <div className="px-5 pb-24 md:px-10">
        {items.length === 0 ? (
          <div className="mx-auto max-w-sm py-12 text-center">
            <Heart className="mx-auto h-8 w-8" aria-hidden="true" />
            <h2 className={`${display.className} mt-4 text-2xl font-semibold`}>Your wishlist is empty</h2>
            <p className="mt-3 text-base leading-relaxed">
              Tap the heart on a product to save it here.
            </p>
            <Link
              href="/allshopPage"
              className="mt-6 inline-block bg-[#1A2A22] px-5 py-2.5 text-base font-medium text-white hover:bg-black"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {items.map((item) => (
              <li key={item.id}>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl" style={{ backgroundColor: item.bg }}>
                  {item.slug ? (
                    <Link href={`/${item.slug}`} aria-label={`View ${item.name}`} className="absolute inset-0">
                      {item.image && <Image src={item.image} alt={item.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform group-hover:scale-105" />}
                    </Link>
                  ) : item.image ? (
                    <Image src={item.image} alt={item.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  ) : null}
                  <button
                    type="button"
                    onClick={() => dispatch(removeWishlistItem(item.id))}
                    aria-label={`Remove ${item.name} from wishlist`}
                    className="absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full bg-white text-[#1A2A22]"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  {item.slug ? (
                    <Link href={`/${item.slug}`} className="text-sm font-medium hover:underline">{item.name}</Link>
                  ) : (
                    <span className="text-sm font-medium">{item.name}</span>
                  )}
                  <p className="shrink-0 text-sm">${item.price}</p>
                </div>
                <p className="mt-1 text-sm text-[#1A2A22]/65">{item.category}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
