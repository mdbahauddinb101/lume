import { DM_Sans } from "next/font/google";
import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";

const sans = DM_Sans({ subsets: ["latin"] });

const features = [
  { icon: Truck, title: "Free & fast shipping", text: "Complimentary delivery on orders over $75, 2–4 business days." },
  { icon: RotateCcw, title: "30-day easy returns", text: "Changed your mind? Send it back free — no questions asked." },
  { icon: ShieldCheck, title: "Secure checkout", text: "Apple Pay, Google Pay, cards & pay-in-4 — fully encrypted." },
  { icon: Headphones, title: "Real human support", text: "Chat with our stylists 7 days a week, 8am–10pm." },
];

export default function Features() {
  return (
    <section aria-label="Why shop with us" className={`${sans.className} bg-[#F4F1EA] px-4 pb-16 text-[#111] lg:px-16 lg:pb-24`}>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-3xl bg-white p-7">
            <span className="grid h-[52px] w-[52px] place-items-center rounded-2xl bg-[#D4F25A]">
              <Icon size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-lg font-medium">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}