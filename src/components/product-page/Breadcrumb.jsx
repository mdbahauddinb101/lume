"use client"
import Link from "next/link";
export default function Breadcrumb({ items = [] }) {
   if (!items.length) return null;
  return (
    <nav aria-label="Breadcrumb" className="border-b border-black/5 bg-[#f4f0e8]">
      <ol className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-3 gap-y-1 px-4 py-4 text-xs text-neutral-600 sm:px-8">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-3">
              {last || !item.href ? (
                <span aria-current={last ? "page" : undefined} className={last ? "text-neutral-900" : ""}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-neutral-900 hover:underline">
                  {item.label}
                </Link>
              )}
              {!last && <span aria-hidden="true" className="text-neutral-400">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}