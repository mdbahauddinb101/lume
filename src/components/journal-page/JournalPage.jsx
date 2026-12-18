"use client";

// app/journal/page.jsx
// Next.js (App Router) + Tailwind CSS. No other dependencies.
// Replace ENTRIES with CMS/MDX data and swap the colour blocks for <Image />.
// Wire the newsletter handler to your own endpoint.

import { useMemo, useState } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "800"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

const ENTRIES = [
  {
    id: "wool-year-round",
    title: "Why we stopped treating wool as a winter fabric",
    excerpt:
      "A lightweight merino weave, a mill in Biella, and a summer spent testing overshirts in 30 degree heat. Here is what we learned.",
    category: "Materials",
    date: "2026-12-15",
    readMins: 7,
    author: "Maya Roberts",
    color: "#3E5C4B",
  },
  {
    id: "selvedge-visit",
    title: "Inside the loom room: a day at our denim mill",
    excerpt:
      "Shuttle looms weave narrower cloth, slower, and with an edge that never frays. We spent a day watching one run.",
    category: "Makers",
    date: "2026-12-09",
    readMins: 9,
    author: "Tom Alvarez",
    color: "#1F2F4A",
  },
  {
    id: "repair-guide",
    title: "How to fix a lost button, a loose hem and a small hole",
    excerpt: "Three repairs that take ten minutes each and add years to a garment. No sewing machine needed.",
    category: "Care",
    date: "2026-12-02",
    readMins: 5,
    author: "Priya Nair",
    color: "#C9B79C",
  },
  {
    id: "capsule-six",
    title: "Six pieces, twenty outfits: building a small winter wardrobe",
    excerpt: "A worked example using a coat, two knits, a shirt, trousers and boots, with every combination photographed.",
    category: "Style",
    date: "2026-11-25",
    readMins: 6,
    author: "Maya Roberts",
    color: "#8C3B2E",
  },
  {
    id: "dye-house",
    title: "The dye house that matches a colour to a single thread",
    excerpt: "Our rust red took fourteen attempts. A look at how colour gets approved before a single metre is cut.",
    category: "Makers",
    date: "2026-11-18",
    readMins: 8,
    author: "Tom Alvarez",
    color: "#E4572E",
  },
  {
    id: "wash-less",
    title: "Wash less, air more: what a wool coat actually needs",
    excerpt: "Brushing, steaming and airing do more than a dry clean. A short routine for coats, knits and tailoring.",
    category: "Care",
    date: "2026-11-10",
    readMins: 4,
    author: "Priya Nair",
    color: "#B9C4BC",
  },
  {
    id: "boot-resole",
    title: "Resoling a pair of derbies after four winters",
    excerpt: "We sent a worn pair back to the cobbler and documented every stage, from stripping the sole to the final polish.",
    category: "Materials",
    date: "2026-11-03",
    readMins: 6,
    author: "Tom Alvarez",
    color: "#5A3A2A",
  },
];

const CATEGORIES = ["All", "Materials", "Makers", "Care", "Style"];

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

function Meta({ entry, className = "" }) {
  return (
    <p className={`text-sm text-[#1A2A22]/70 ${className}`}>
      {entry.category}, by {entry.author}.{" "}
      <time dateTime={entry.date}>{dateFmt.format(new Date(entry.date))}</time>. {entry.readMins} min read.
    </p>
  );
}

function FeaturedEntry({ entry }) {
  const dark = isDark(entry.color);
  return (
    <article className="group grid gap-6 md:grid-cols-12 md:gap-10">
      <a
        href={`/journal/${entry.id}`}
        aria-hidden="true"
        tabIndex={-1}
        className="relative block aspect-[4/3] md:col-span-7"
        style={{ backgroundColor: entry.color }}
      >
        {/* Replace with <Image src=... fill className="object-cover" alt="" /> */}
        <span className={`absolute bottom-4 left-4 text-sm font-medium ${dark ? "text-white/75" : "text-black/60"}`}>
          Latest story
        </span>
      </a>
      <div className="flex flex-col justify-center md:col-span-5">
        <h2 className={`${display.className} text-3xl font-semibold leading-tight md:text-4xl`}>
          <a
            href={`/journal/${entry.id}`}
            className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-[#2F4BFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4BFF]"
          >
            {entry.title}
          </a>
        </h2>
        <p className="mt-4 max-w-prose text-base leading-relaxed">{entry.excerpt}</p>
        <Meta entry={entry} className="mt-5" />
      </div>
    </article>
  );
}

function EntryRow({ entry }) {
  const dark = isDark(entry.color);
  return (
    <li>
      <article className="group grid grid-cols-[5.5rem_1fr] gap-4 border-t border-[#1A2A22]/15 py-6 md:grid-cols-[9rem_1fr_12rem] md:gap-8 md:py-8">
        <a
          href={`/journal/${entry.id}`}
          aria-hidden="true"
          tabIndex={-1}
          className="relative block aspect-square md:aspect-[4/3]"
          style={{ backgroundColor: entry.color }}
        >
          <span className={`sr-only ${dark ? "text-white" : "text-black"}`}>{entry.category}</span>
        </a>

        <div>
          <h3 className={`${display.className} text-xl font-semibold leading-snug md:text-2xl`}>
            <a
              href={`/journal/${entry.id}`}
              className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-[#2F4BFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4BFF]"
            >
              {entry.title}
            </a>
          </h3>
          <p className="mt-2 hidden max-w-prose text-sm leading-relaxed md:block">{entry.excerpt}</p>
        </div>

        <div className="col-span-2 text-sm text-[#1A2A22]/70 md:col-span-1 md:text-right">
          <p className="font-medium text-[#1A2A22]">{entry.category}</p>
          <p>
            <time dateTime={entry.date}>{dateFmt.format(new Date(entry.date))}</time>
          </p>
          <p>{entry.readMins} min read</p>
        </div>
      </article>
    </li>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | error | done

  const onSubmit = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) return setStatus("error");
    // TODO: POST to your newsletter endpoint here.
    setStatus("done");
  };

  return (
    <section aria-labelledby="newsletter-title" className="bg-[#1A2A22] px-5 py-14 text-[#F3F4F1] md:px-10 md:py-20">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:items-end">
        <div>
          <h2 id="newsletter-title" className={`${display.className} text-3xl font-semibold leading-tight md:text-4xl`}>
            New stories, twice a month
          </h2>
          <p className="mt-3 max-w-sm text-base leading-relaxed text-[#F3F4F1]/80">
            One email when we publish. No promotions, and you can leave with one click.
          </p>
        </div>

        {status === "done" ? (
          <p role="status" className="text-lg font-medium">
            You are subscribed. Check {email.trim()} for a confirmation link.
          </p>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <label htmlFor="email" className="block text-sm font-medium">
              Email address
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                aria-invalid={status === "error"}
                aria-describedby={status === "error" ? "email-error" : undefined}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full border border-[#F3F4F1]/40 bg-transparent px-3 py-2.5 text-base placeholder:text-[#F3F4F1]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C93FF]"
              />
              <button
                type="submit"
                className="shrink-0 bg-[#F3F4F1] px-5 py-2.5 text-base font-medium text-[#1A2A22] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C93FF]"
              >
                Subscribe
              </button>
            </div>
            {status === "error" && (
              <p id="email-error" role="alert" className="mt-2 text-sm text-[#FFB4A2]">
                Enter an email address in the format name@example.com.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

export default function JournalPage() {
  const [category, setCategory] = useState("All");

  const sorted = useMemo(() => [...ENTRIES].sort((a, b) => (a.date < b.date ? 1 : -1)), []);

  const filtered = useMemo(
    () => (category === "All" ? sorted : sorted.filter((e) => e.category === category)),
    [sorted, category]
  );

  const [lead, ...rest] = filtered;

  return (
    <main className={`${body.className} min-h-screen bg-[#F3F4F1] text-[#1A2A22]`}>
      <header className="px-5 pb-8 pt-12 md:px-10 md:pb-12 md:pt-20">
        <h1 className={`${display.className} text-[22vw] font-extrabold leading-[0.82] tracking-tight md:text-[13vw]`}>
          Journal
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed">
          Notes on materials, the people who make our clothes, and how to keep them wearing well.
        </p>
      </header>

      <div className="sticky top-0 z-10 border-y border-[#1A2A22]/15 bg-[#F3F4F1]/95 backdrop-blur">
        <div
          role="group"
          aria-label="Filter stories by topic"
          className="flex gap-1 overflow-x-auto px-5 py-3 md:px-10"
        >
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`shrink-0 px-3.5 py-1.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4BFF] ${
                category === c ? "bg-[#1A2A22] text-white" : "hover:bg-[#1A2A22]/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pb-20 pt-10 md:px-10 md:pt-14">
        {!lead ? (
          <div className="py-24 text-center">
            <p className="text-lg font-medium">No stories in {category.toLowerCase()} yet.</p>
            <button
              type="button"
              onClick={() => setCategory("All")}
              className="mt-4 bg-[#1A2A22] px-4 py-2 text-sm font-medium text-white"
            >
              Show all stories
            </button>
          </div>
        ) : (
          <>
            <FeaturedEntry entry={lead} />

            {rest.length > 0 && (
              <section aria-label="More stories" className="mt-16 md:mt-24">
                <h2 className={`${display.className} mb-6 text-2xl font-semibold`}>
                  Earlier stories
                  <span className="ml-3 text-base font-normal text-[#1A2A22]/60">{rest.length}</span>
                </h2>
                <ul className="border-b border-[#1A2A22]/15">
                  {rest.map((e) => (
                    <EntryRow key={e.id} entry={e} />
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </div>

      <Newsletter />
    </main>
  );
}