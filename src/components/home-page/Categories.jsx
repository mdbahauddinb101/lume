import Image from "next/image";
import Link from "next/link";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { ArrowUpRight } from "lucide-react";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const serifFont = "font-[family-name:var(--font-serif)]";

function Arrow({ light }) {
  return (
    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${light ? "bg-[#D4F25A] text-[#111]" : "bg-[#111] text-[#D4F25A]"}`}>
      <ArrowUpRight size={18} />
    </span>
  );
}

function PhotoCard({ href, src, title, count, className = "" }) {
  return (
    <Link href={href} className={`group relative block overflow-hidden rounded-3xl bg-[#D9CBB6] ${className}`}>
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
      <div className="absolute bottom-5 left-5 flex items-center gap-8 rounded-full bg-white/80 py-2 pl-5 pr-2 backdrop-blur-md">
        <div>
          <p className="font-medium leading-tight">{title}</p>
          <p className="text-sm text-neutral-500">{count}</p>
        </div>
        <Arrow />
      </div>
    </Link>
  );
}

function PromoCard({ href, label, title, note, dark }) {
  return (
    <Link href={href} className={`flex min-h-[263px] flex-col justify-between rounded-3xl p-7 ${dark ? "bg-[#111] text-white" : "bg-[#D4F25A]"}`}>
      <div>
        <p className="text-xs font-medium uppercase tracking-widest">{label}</p>
        <h3 className={`${serifFont} mt-4 text-[44px] leading-[1.05]`}>{title[0]}<br />{title[1]}</h3>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[15px]">{note}</span>
        <Arrow light={dark} />
      </div>
    </Link>
  );
}

export default function Categories() {
  return (
    <section className={`${sans.variable} ${serif.variable} bg-[#F4F1EA] px-4 py-16 font-[family-name:var(--font-sans)] text-[#111] lg:px-16 lg:pt-24`}>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-neutral-500">Browse</p>
          <Link href="/allshopPage" className="mb-3 block text-xs font-medium uppercase tracking-widest text-neutral-500 lg:hidden">View all categories</Link>
          <h2 className={`${serifFont} text-5xl leading-none lg:text-[68px]`}>Shop by <em>category</em></h2>
        </div>
        <Link href="/allshopPage" className="flex items-center gap-4 rounded-full border border-neutral-300 py-1.5 pl-6 pr-1.5 text-[15px] font-medium">
          View all categories <Arrow />
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.05fr_1fr]">
        <PhotoCard href="/allshopPage?category=Apparel" src="/category-1.png" title="Apparel" count="340+ products" className="h-[480px] lg:h-[600px]" />

        <div className="grid gap-4 lg:h-[600px] lg:grid-rows-[1fr_263px]">
          <PhotoCard href="/allshopPage?category=Accessories" src="/category-2.png" title="Accessories" count="180+ products" className="min-h-[320px]" />
          <div className="grid grid-cols-2 gap-4">
            <PromoCard href="/newinPage" label="Just landed" title={["New", "arrivals"]} note="120 new styles" />
            <PromoCard href="/gift-cards" label="The perfect gift" title={["Gift", "cards"]} note="From $25" dark />
          </div>
        </div>

        <PhotoCard href="/allshopPage?category=Home%20%26%20Living" src="/category-3.png" title="Home & Living" count="95+ products" className="h-[480px] lg:h-[600px]" />
      </div>
    </section>
  );
}
