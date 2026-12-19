import Image from "next/image";
import Link from "next/link";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { ArrowUpRight, Star } from "lucide-react";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const serifFont = "font-[family-name:var(--font-serif)]";

const customers = ["/Ellipse.png", "/Ellipse (1).png", "/Ellipse (2).png"];

export default function Banner() {
  return (
    <section className={`${sans.variable} ${serif.variable} grid gap-4 bg-[#F4F1EA] px-4 pb-4 font-[family-name:var(--font-sans)] text-[#111] lg:grid-cols-[660fr_765fr]`}>
      <div className="flex flex-col justify-between gap-16 rounded-[32px] bg-white p-7 sm:p-12 lg:min-h-[740px]">
        <div>
          <p className="inline-flex items-center gap-3 rounded-full bg-[#F4F1EA] py-1.5 pl-1.5 pr-4 text-[13px]">
            <span className="rounded-full bg-[#D4F25A] px-3 py-1 text-[11px] font-medium">NEW</span>
            Spring / Summer ’26 Collection
          </p>

          <h1 className={`${serifFont} mt-8 text-6xl leading-[0.98] tracking-tight sm:text-8xl lg:text-[clamp(64px,7.2vw,104px)]`}>
            Quiet luxury,<br /><em>everyday</em> wear.
          </h1>

          <p className="mt-7 max-w-[540px] text-lg leading-relaxed text-neutral-500">
            Thoughtfully made essentials in natural fabrics — designed to last, priced to live in. Free returns for 30 days.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/allshopPage" className="flex items-center gap-4 rounded-full bg-[#111] py-2 pl-7 pr-2 font-medium text-white">
              Shop the collection
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#D4F25A] text-[#111]"><ArrowUpRight size={18} /></span>
            </Link>
            <Link href="/lookbook" className="rounded-full border border-neutral-200 px-7 py-3.5 font-medium hover:bg-[#F4F1EA]">
              Explore lookbook
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            {customers.map((src) => (
              <Image key={src} src={src} alt="" width={48} height={48} className="h-12 w-12 rounded-full border-2 border-white bg-[#F4F1EA] object-cover" />
            ))}
          </div>
          <div className="text-sm">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={14} className="fill-current" />)}
              <span className="ml-1 font-medium">4.9/5</span>
            </div>
            <p className="text-neutral-500">Loved by 20,000+ customers</p>
          </div>
        </div>
      </div>

      <div className="relative min-h-[560px] overflow-hidden rounded-[32px] bg-[#C9A982] lg:min-h-[740px]">
        <Image src="/hero.png" alt="Model wearing a beige linen suit" fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top" />

        <div className="absolute right-6 top-6 rounded-3xl bg-[#D4F25A] px-6 py-4 text-center">
          <p className={`${serifFont} text-5xl leading-none`}>-30%</p>
          <p className="mt-1 text-[13px]">on linen essentials</p>
        </div>

        <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 rounded-3xl bg-white/75 p-3 backdrop-blur-md sm:right-auto sm:min-w-[344px]">
          <Image src="/bag.png" alt="Mara Leather Tote" width={72} height={72} className="h-[72px] w-[72px] rounded-2xl object-cover" />
          <div className="flex-1">
            <Link href="/product-1" className="block text-[11px] tracking-widest text-neutral-500 hover:text-[#111]">FEATURED</Link>
            <p className="font-medium">Mara Leather Tote</p>
            <p className="text-sm">$189.00</p>
          </div>
          <Link href="/product-1" aria-label="View Mara Leather Tote" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#111] text-[#D4F25A]">
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}