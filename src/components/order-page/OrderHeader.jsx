"use client";

import Link from "next/link";
import { useState } from "react";
import { useSelector } from "react-redux";

const STEPS = [
  { label: "Bag", href: "/cartPage" },
  { label: "Information", href: "#information" },
  { label: "Shipping", href: "#shipping" },
  { label: "Payment", href: "#payment" },
  { label: "Review", href: "#review" },
];

export default function OrderHeader({ currentStep: initialStep = 2 } = {}) {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((count, item) => count + item.quantity, 0)
  );

  return (
    <header className="flex flex-col gap-4 bg-[#F2EFE8] px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
      <Link href="/" className="font-serif text-3xl leading-none">
        lumé.
      </Link>

      <nav aria-label="Checkout progress" className="overflow-x-auto">
        <ol className="flex min-w-max items-center gap-2 text-xs md:gap-3">
        {STEPS.map(({ label, href }, i) => {
          const step = i + 1;
          const done = step < currentStep;
          const current = step === currentStep;

          return (
            <li key={label} className="flex items-center gap-2 md:gap-3">
              <Link
                href={href}
                onClick={() => setCurrentStep(step)}
                aria-current={current ? "step" : undefined}
                aria-label={label === "Bag" ? `${label}, ${cartCount} items` : label}
                className="flex items-center gap-2 md:gap-3"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-medium ${
                    done
                      ? "bg-neutral-950 text-[#D5F34E]"
                      : current
                        ? "bg-[#D5F34E] text-neutral-950"
                        : "bg-neutral-200 text-neutral-500"
                  }`}
                >
                  {done ? "✓" : step}
                </span>
                <span
                  className={`${current ? "" : "hidden md:inline"} ${
                    current ? "font-medium" : done ? "" : "text-neutral-400"
                  }`}
                >
                  {label === "Bag" ? `${label} (${cartCount})` : label}
                </span>
              </Link>
              {step < STEPS.length && (
                <span
                  className={`hidden h-px w-8 md:block ${
                    done ? "bg-neutral-950" : "bg-neutral-300"
                  }`}
                />
              )}
            </li>
          );
        })}
        </ol>
      </nav>

      <p className="flex items-center gap-1.5 text-xs">
        <span aria-hidden="true">🔒</span>
        <span className="hidden sm:inline">Secure checkout</span>
      </p>
    </header>
  );
}