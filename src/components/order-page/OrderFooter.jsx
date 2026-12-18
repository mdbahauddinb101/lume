import Link from "next/link";

const LINKS = [
  { label: "Refund policy", href: "/refund-policy" },
  { label: "Shipping", href: "/shipping" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Contact", href: "/contact" },
];

export default function OrderFooter() {
  return (
    <footer className="flex flex-col items-center justify-between gap-3 bg-[#F2EFE8] px-8 py-6 text-xs text-neutral-600 sm:flex-row">
      <p>© {new Date().getFullYear()} lumé Studio</p>

      <nav aria-label="Legal">
        <ul className="flex flex-wrap items-center justify-center gap-x-2">
          {LINKS.map((link, i) => (
            <li key={link.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">·</span>}
              <Link href={link.href} className="hover:text-neutral-950 hover:underline">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}