"use client";
import { useDispatch, useSelector } from "react-redux";
import { product } from "@/data/products";
import { toggleSection } from "@/store/productSlice";
import { CheckIcon, MinusIcon, PlusIcon } from "./icons";
export default function Accordion() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.product.openSection);
  return (
    <div className="mt-8 border-t border-black/10">
      {product.sections.map((section) => {
        const isOpen = open === section.id;
        return (
          <div key={section.id} className="border-b border-black/10">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`panel-${section.id}`}
                onClick={() => dispatch(toggleSection(section.id))}
                className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-neutral-900"
              >
                {section.title}
                {isOpen ? <MinusIcon /> : <PlusIcon />}
              </button>
            </h3>
            <div
              id={`panel-${section.id}`}
              role="region"
              className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <ul className="space-y-3 overflow-hidden text-[13px] text-neutral-600">
                {section.items.map((item, i) => (
                  <li key={item} className={`flex items-start gap-2.5 ${i === section.items.length - 1 ? "pb-5" : ""}`}>
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-900" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}