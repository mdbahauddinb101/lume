"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { dismissToast, selectCartCount, selectCartTotal } from "@/store/cartSlice";
import { CheckIcon } from "@/components/product-page/Icons";
export default function CartToast() {
  const dispatch = useDispatch();
  const toast = useSelector((s) => s.cart.lastAdded);
  const visible = useSelector((s) => s.cart.toastVisible);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  useEffect(() => {
    if (!visible || !toast) return;
    const t = setTimeout(() => dispatch(dismissToast()), 3500);
    return () => clearTimeout(t);
  }, [visible, toast, dispatch]);
  if (!visible || !toast) return null;
  return (
    <div role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-50 w-[92%] max-w-sm -translate-x-1/2 rounded-2xl bg-black p-4 text-white shadow-2xl">
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#d7f24a] text-black">
          <CheckIcon />
        </span>
        <div className="text-sm">
          <p className="font-medium">Added to your bag</p>
          <p className="text-xs text-white/60">
            {toast.quantity} × {toast.name} · {count} item{count === 1 ? "" : "s"} · ${total.toFixed(2)} total
          </p>
        </div>
      </div>
    </div>
  );
}