import Image from "next/image";

// Replace the images with your own files in /public/images
const defaults = {
  eyebrow: "Designed for real life",
  title: "Made to be carried",
  accent: "everywhere",
  modelImage: { src: "/anywhere-1.png", alt: "Woman carrying the tote on a Paris street" },
  detailImage: { src: "/anywhere-2.png", alt: "Close-up of the leather and brass stud" },
  stats: [
    { id: "weight", value: "1.2kg", label: "Featherlight full-grain leather", tone: "lime" },
    { id: "laptop", value: '16"', label: "Fits your laptop & more", tone: "dark" },
    { id: "warranty", value: "∞", label: "Lifetime repair warranty", tone: "light" },
  ],
};

const tones = {
  lime: "bg-[#d7f24a] text-neutral-900",
  dark: "bg-[#111111] text-white",
  light: "bg-white text-neutral-900",
};

export default function Anywhere({
  eyebrow = defaults.eyebrow,
  title = defaults.title,
  accent = defaults.accent,
  modelImage = defaults.modelImage,
  detailImage = defaults.detailImage,
  stats = defaults.stats,
}) {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-16">
      <p className="mb-3 text-[10px] uppercase tracking-wider text-neutral-500">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-none tracking-tight text-neutral-900 sm:text-5xl">
        {title} <em className="italic">{accent}</em>
      </h2>

      <div className="mt-8 grid gap-4 md:grid-cols-5">
        {/* Left: model photo */}
        <div className="relative min-h-[420px] overflow-hidden rounded-3xl md:col-span-2 md:min-h-[460px]">
          <Image
            src={modelImage.src}
            alt={modelImage.alt}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Right: detail photo + stat cards */}
        <div className="grid gap-4 md:col-span-3 md:grid-rows-[1fr_auto]">
          <div className="relative min-h-[220px] overflow-hidden rounded-3xl">
            <Image
              src={detailImage.src}
              alt={detailImage.alt}
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
          </div>

          <ul className="grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <li
                key={s.id}
                className={`flex min-h-[170px] flex-col justify-between rounded-3xl p-4 sm:min-h-[190px] sm:p-5 ${
                  tones[s.tone] ?? tones.light
                }`}
              >
                <span className="font-serif text-4xl leading-none sm:text-5xl">{s.value}</span>
                <span className="max-w-[12ch] text-[11px] font-medium leading-snug sm:max-w-[16ch] sm:text-xs">
                  {s.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}