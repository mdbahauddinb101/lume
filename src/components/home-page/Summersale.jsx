"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { ArrowUpRight } from "lucide-react";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const serifFont = "font-[family-name:var(--font-serif)]";

function useCountdown(endsAt) {
  const [remaining, setRemaining] = useState(null); // null until mounted, avoids hydration errors

  useEffect(() => {
    const tick = () => setRemaining(Math.max(0, new Date(endsAt).getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  return remaining;
}

export default function SummerSale({ endsAt = "2026-12-31T23:59:59Z" }) {
  const remaining = useCountdown(endsAt);
  const s = Math.floor((remaining ?? 0) / 1000);
  const units = [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor(s / 3600) % 24],
    ["Mins", Math.floor(s / 60) % 60],
    ["Secs", s % 60],
  ];

  return (
    <section className={`${sans.variable} ${serif.variable} bg-[#F4F1EA] px-4 pb-16 font-[family-name:var(--font-sans)] lg:px-16 lg:pb-24`}>
      <div className="grid overflow-hidden rounded-[32px] bg-[#111] text-white lg:min-h-[600px] lg:grid-cols-[640fr_670fr]">
        <div className="flex flex-col items-start justify-center p-7 sm:p-16">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D4F25A]">
            <span className="h-2 w-2 rounded-full bg-[#D4F25A]" /> Limited time offer
          </p>
          <h2 className={`${serifFont} mt-6 text-5xl leading-[1.05] xl:text-[72px]`}>
            Summer Sale —<br /><em>up to 40% off</em>
          </h2>
          <p className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-neutral-400">
            Our biggest markdowns of the season on accessories, bags and linen essentials. While stocks last.
          </p>

          {remaining === 0 ? (
            <p className="mt-8 text-lg">This sale has ended.</p>
          ) : (
            <>
              <div role="timer" className="mt-8 flex gap-2 sm:gap-3">
                {units.map(([label, value]) => (
                  <div key={label} className="grid h-[84px] w-[72px] place-content-center rounded-2xl border border-white/10 bg-white/5 text-center sm:w-[84px]">
                    <span className={`${serifFont} text-4xl leading-none tabular-nums`}>
                      {remaining === null ? "--" : String(value).padStart(2, "0")}
                    </span>
                    <span className="mt-1.5 text-xs text-neutral-400">{label}</span>
                  </div>
                ))}
              </div>
              <Link href="/salePage" className="mt-8 flex items-center gap-4 rounded-full bg-[#D4F25A] py-2 pl-6 pr-2 font-medium text-[#111]">
                Shop the sale
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#111] text-white"><ArrowUpRight size={18} /></span>
              </Link>
            </>
          )}
        </div>

        <div className="relative min-h-[360px]">
          <Image src="/glasses.png" alt="Tortoiseshell sunglasses and gold rings on stone" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}