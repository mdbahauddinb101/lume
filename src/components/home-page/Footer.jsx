"use client";

import { useState } from "react";
import Link from "next/link";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram, FaTiktok, FaPinterestP, FaYoutube } from "react-icons/fa6";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const serifFont = "font-[family-name:var(--font-serif)]";

const columns = {
  Shop: [["New arrivals", "/newinPage"], ["Apparel", "/allshopPage?category=Apparel"], ["Bags", "/allshopPage?category=Bags"], ["Footwear", "/allshopPage?category=Footwear"], ["Accessories", "/allshopPage?category=Accessories"], ["Watches", "/allshopPage?category=Watches"], ["Audio", "/allshopPage?category=Audio"], ["Home & Living", "/allshopPage?category=Home%20%26%20Living"], ["Sale", "/salePage"]],
  Help: [["Order tracking", "/track"], ["Shipping & delivery", "/shipping"], ["Returns & exchanges", "/returns"], ["Size guide", "/size-guide"], ["FAQ", "/faq"]],
  Company: [["About lumé", "/about"], ["Sustainability", "/sustainability"], ["Journal", "/journal"], ["Careers", "/careers"], ["Contact", "/contact"]],
};

const socials = [
  ["Instagram", FaInstagram, "https://instagram.com"],
  ["TikTok", FaTiktok, "https://tiktok.com"],
  ["Pinterest", FaPinterestP, "https://pinterest.com"],
  ["YouTube", FaYoutube, "https://youtube.com"],
];

const payments = ["VISA", "Mastercard", "Amex", "Apple Pay", "G Pay", "PayPal"];
const heading = "mb-5 text-[11px] font-medium uppercase tracking-widest text-neutral-500";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // Send `email` to your newsletter service here
    setDone(true);
    setEmail("");
  }

  return (
    <footer className={`${sans.variable} ${serif.variable} overflow-hidden rounded-t-[40px] bg-[#111] font-[family-name:var(--font-sans)] text-white`}>
      <div className="px-6 pt-16 lg:px-16 lg:pt-20">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className={`${serifFont} text-5xl leading-[1.05] lg:text-[68px]`}>
              Join the lumé club,<br /><em>get 15% off.</em>
            </h2>
            <p className="mt-5 text-[17px] text-neutral-400">
              Early access to drops, members-only sales and styling notes. No spam, ever.
            </p>
          </div>

          <div className="w-full lg:max-w-[520px]">
            <form onSubmit={handleSubmit} className="flex items-center rounded-full border border-white/15 bg-white/5 p-1.5 focus-within:border-[#D4F25A]">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value); setDone(false); }}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent px-5 text-[15px] outline-none placeholder:text-neutral-500"
              />
              <button type="submit" className="flex shrink-0 items-center gap-4 rounded-full bg-[#D4F25A] py-1.5 pl-6 pr-1.5 text-[15px] font-medium text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                Subscribe
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#111] text-white"><ArrowUpRight size={18} /></span>
              </button>
            </form>
            <p role="status" className="mt-3 text-[13px] text-neutral-500">
              {done ? "Thanks for subscribing!" : <>By subscribing you agree to our <Link href="/privacy">Privacy Policy</Link>.</>}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 border-b border-white/10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className={`${serifFont} text-[38px] leading-none`}>lumé.</Link>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Considered essentials for modern living.<br />Designed in Copenhagen, made responsibly.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map(([name, Icon, href]) => (
                <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:bg-white hover:text-[#111]">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(columns).map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h3 className={heading}>{title}</h3>
              <ul className="space-y-3.5 text-[15px]">
                {links.map(([label, href]) => (
                  <li key={label}><Link href={href} className="hover:text-[#D4F25A]">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className={heading}>Get in touch</h3>
            <a href="mailto:hello@lume.store" className="text-lg font-medium">hello@lume.store</a>
            <a href="tel:+15550142026" className="mt-3 block text-[15px] text-neutral-400">+1 (555) 014-2026</a>
            <p className="mt-3 text-[13px] text-neutral-500">Mon–Sun · 8am–10pm</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 py-12 text-[13px] text-neutral-500 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>© 2026 lumé Studio. All rights reserved.</span>
            <Link href="/privacy">Privacy</Link><span>·</span>
            <Link href="/terms">Terms</Link><span>·</span>
            <Link href="/cookies">Cookies</Link>
          </div>
          <ul className="flex flex-wrap gap-2">
            {payments.map((p) => (
              <li key={p} className="rounded-md bg-white/10 px-3 py-1.5 text-xs font-medium text-white">{p}</li>
            ))}
          </ul>
        </div>
      </div>

      <svg viewBox="0 0 643 130" className="block w-full" aria-hidden="true">
        <text x="321" y="148" textAnchor="middle" textLength="336" lengthAdjust="spacingAndGlyphs" fontSize="205" className={`${serifFont} fill-[#D4F25A]`}>
          lumé.
        </text>
      </svg>
    </footer>
  );
}
