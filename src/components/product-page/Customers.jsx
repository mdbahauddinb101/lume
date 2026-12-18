"use client";

import Image from "next/image";
import { DM_Sans, Instrument_Serif } from "next/font/google";

const sans = DM_Sans({ subsets: ["latin"] });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const SUMMARY = {
  average: 4.8,
  total: 164,
  breakdown: [
    { stars: 5, percent: 82 },
    { stars: 4, percent: 12 },
    { stars: 3, percent: 4 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 1 },
  ],
};

// Put your photos in /public/reviews/
const REVIEWS = [
  {
    id: 1,
    rating: 5,
    date: "2 weeks ago",
    title: "Worth every penny",
    body: "The leather is gorgeous and it only gets better. Fits my laptop, a water bottle and all my everyday clutter. I get compliments constantly.",
    photos: ["/customer-1.png", "/customer-2.png"],
    author: "Sofia M.",
    variant: "Caramel, Standard",
  },
  {
    id: 2,
    rating: 5,
    date: "2 weeks ago",
    title: "My new everyday bag",
    body: "Beautifully made and surprisingly light. Delivery was fast and the packaging felt really premium. Already eyeing a second colour!",
    photos: [],
    author: "Hannah K.",
    variant: "Black, Mini",
  },
];

function Stars({ rating, className = "" }) {
  return (
    <div
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className={`tracking-[0.15em] text-neutral-900 ${className}`}
    >
      {"★".repeat(rating)}
      <span className="text-neutral-300">{"★".repeat(5 - rating)}</span>
    </div>
  );
}

function SummaryCard({ average, total, breakdown }) {
  return (
    <div className="rounded-3xl bg-white p-8">
      <p className={`${serif.className} text-[104px] leading-none`}>
        {average.toFixed(1)}
      </p>
      <Stars rating={Math.round(average)} className="mt-4 text-xl" />
      <p className="mt-4 text-sm text-neutral-500">
        Based on {total} verified reviews
      </p>

      <ul className="mt-6 space-y-3">
        {breakdown.map(({ stars, percent }) => (
          <li key={stars} className="flex items-center gap-3 text-sm">
            <span className="w-7 shrink-0 font-medium">{stars} ★</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#ebe6dc]">
              <div
                className="h-full rounded-full bg-neutral-900"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="w-9 shrink-0 text-right text-neutral-500">
              {percent}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReviewCard({ rating, date, title, body, photos = [], author, variant }) {
  return (
    <article className="rounded-3xl bg-white p-8">
      <div className="flex items-center justify-between gap-4">
        <Stars rating={rating} className="text-sm" />
        <span className="text-sm text-neutral-500">{date}</span>
      </div>

      <h3 className="mt-5 text-2xl font-semibold">“{title}”</h3>
      <p className="mt-4 leading-relaxed text-neutral-600">{body}</p>

      {photos.length > 0 && (
        <div className="mt-5 flex gap-2">
          {photos.map((src, i) => (
            <div
              key={src}
              className="relative size-[72px] overflow-hidden rounded-2xl bg-[#e9e2d6]"
            >
              <Image
                src={src}
                alt={`Photo ${i + 1} from ${author}`}
                fill
                sizes="72px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e8d5c4] text-sm font-medium"
        >
          {author.charAt(0)}
        </div>
        <div className="text-sm">
          <p className="font-semibold">{author}</p>
          <p className="text-neutral-500">Verified buyer · {variant}</p>
        </div>
      </div>
    </article>
  );
}

export default function Customers({
  summary = SUMMARY,
  reviews = REVIEWS,
  onWriteReview,
}) {
  return (
    <section
      className={`${sans.className} bg-[#f3f1ea] px-5 py-12 text-neutral-900 md:px-16`}
    >
      <div className="mx-auto max-w-[1312px]">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h2
            className={`${serif.className} text-5xl tracking-tight md:text-7xl`}
          >
            What customers <em>say</em>
          </h2>
          <button
            type="button"
            onClick={onWriteReview}
            className="rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            Write a review
          </button>
        </header>

        <div className="mt-8 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-[380fr_450fr_450fr]">
          <div className="md:col-span-2 lg:col-span-1">
            <SummaryCard {...summary} />
          </div>
          {reviews.map((review) => (
            <ReviewCard key={review.id} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}