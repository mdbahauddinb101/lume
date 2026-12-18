"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGallery } from "@/data/products";
import { setActiveImage } from "@/store/productSlice";
import { ZoomIcon } from "@/components/product-page/Icons";

export default function Gallary({ product }) {
  const dispatch = useDispatch();
  const colorId = useSelector((s) => s.product.colorId);
  const active = useSelector((s) => s.product.activeImage);
  const images = getGallery(colorId, product);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const colorName = product.colors.find((c) => c.id === colorId)?.name;

  if (!images.length) return null;

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };
  const select = (i) => {
    setZoomed(false);
    dispatch(setActiveImage(i));
  };
  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row lg:items-start">
      {/* Thumbnails */}
      <div className="flex gap-3 lg:w-[72px] lg:shrink-0 lg:flex-col" role="tablist" aria-label="Product images">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`Show image ${i + 1}`}
            onClick={() => select(i)}
            className={`aspect-[3/4] w-16 overflow-hidden rounded-xl border-2 bg-[#e8dccb] transition lg:w-full ${
              active === i ? "border-black" : "border-transparent opacity-80 hover:opacity-100"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
      {/* Main image */}
      <div
        className={`relative aspect-[4/5] w-full flex-1 overflow-hidden rounded-[28px] bg-[#e8c9a8] ${
          zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
        }`}
        onMouseMove={zoomed ? onMove : undefined}
        onClick={() => setZoomed((z) => !z)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[active]}
          alt={`${product.name} ${product.accent} in ${colorName}, view ${active + 1}`}
          className="h-full w-full select-none object-cover transition-transform duration-300"
          style={{ transform: zoomed ? "scale(1.8)" : "scale(1)", transformOrigin: origin }}
          draggable={false}
        />
        {product.discountLabel && (
          <span className="absolute left-4 top-4 rounded-full bg-[#ef5350] px-3 py-1 text-xs font-medium text-white">
            {product.discountLabel}
          </span>
        )}
        <button
          type="button"
          aria-label={zoomed ? "Zoom out" : "Zoom in"}
          onClick={(e) => {
            e.stopPropagation();
            setZoomed((z) => !z);
          }}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-neutral-900 shadow-sm transition hover:bg-white"
        >
          <ZoomIcon />
        </button>
        <div
          className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/90 px-3 py-2"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Go to image ${i + 1}`}
              onClick={() => select(i)}
              className={`h-1.5 rounded-full transition-all ${active === i ? "w-5 bg-black" : "w-1.5 bg-neutral-400"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
