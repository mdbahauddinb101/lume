import { Fragment } from "react";
import { DM_Sans } from "next/font/google";

const sans = DM_Sans({ subsets: ["latin"] });

const benefits = [
  "Free shipping over $75",
  "30-day easy returns",
  "Carbon-neutral delivery",
  "Ethically made",
  "Pay in 4 interest-free",
];

export default function Freeshipping() {
  return (
    <section aria-label="Store benefits" className={`${sans.className} bg-[#D4F25A] px-6 text-[#111] lg:px-16`}>
      <ul className="flex min-h-[68px] flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 text-sm font-medium lg:text-base xl:justify-between">
        {benefits.map((text, i) => (
          <Fragment key={text}>
            {i > 0 && <li aria-hidden="true" className="hidden xl:block">✦</li>}
            <li className="whitespace-nowrap">{text}</li>
          </Fragment>
        ))}
      </ul>
    </section>
  );
}