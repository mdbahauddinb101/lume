"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { setPromoApplied } from "@/store/cartSlice";

const TAX_RATE = 0.08;
const PROMO_RATE = 0.15;

const SHIPPING = [
  { id: "express", name: "Express delivery", note: "Arrives Fri, Dec 5 · tracked", price: 0, icon: "⚡" },
  { id: "standard", name: "Standard delivery", note: "5–8 business days · carbon neutral", price: 0, icon: "📦" },
];

const PAY_TABS = [
  { id: "card", label: "Card" },
  { id: "klarna", label: "Klarna · Pay in 4" },
  { id: "paypal", label: "PayPal" },
];

const money = (amount) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "USD" });

const inputClass =
  "w-full rounded-lg bg-[#F2EFE8] px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-neutral-900";

function Field({ label, className = "", ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-[11px] text-neutral-500">{label}</span>
      <input {...props} className={inputClass} />
    </label>
  );
}

function Section({ n, title, children, onEdit, editLabel = "Edit", isEditing = false, id }) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2.5 text-base font-medium">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-950 text-[10px] text-white">
            {n}
          </span>
          {title}
        </h2>
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            aria-expanded={isEditing}
            className="text-[11px] underline"
          >
            {editLabel}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function SummaryRow({ label, value, valueClass = "" }) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-neutral-500">{label}</span>
      <span className={`font-medium ${valueClass}`}>{value}</span>
    </div>
  );
}

export default function OrderMain({ onPay = () => {} }) {
  const dispatch = useDispatch();
  const [shipping, setShipping] = useState("express");
  const [payTab, setPayTab] = useState("card");
  const [billingSame, setBillingSame] = useState(true);
  const [editingContact, setEditingContact] = useState(false);
  const [editingAddress, setEditingAddress] = useState(false);
  const [contact, setContact] = useState({
    email: "sofia.morgan@mail.com",
    phone: "+1 (555) 201-4482",
  });
  const [address, setAddress] = useState({
    country: "US",
    firstName: "Sofia",
    lastName: "Morgan",
    street: "348 Mercer Street",
    apartment: "Apt 4B",
    city: "New York",
    state: "NY",
    zip: "10012",
  });
  const items = useSelector((state) => state.cart.items);
  const giftWrap = useSelector((state) => state.cart.giftWrap);
  const promoApplied = useSelector((state) => state.cart.promoApplied);

  // Totals
  const shippingFee = SHIPPING.find((s) => s.id === shipping).price;
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const discount = promoApplied ? Math.round(subtotal * PROMO_RATE * 100) / 100 : 0;
  const giftFee = giftWrap ? 6 : 0;
  const total = subtotal + shippingFee + tax + giftFee - discount;

  const handleSubmit = (e) => {
    e.preventDefault();
    onPay({ shipping, payTab, billingSame, contact, address, total });
  };

  const updateContact = (field) => (event) => {
    setContact((value) => ({ ...value, [field]: event.target.value }));
  };
  const updateAddress = (field) => (event) => {
    setAddress((value) => ({ ...value, [field]: event.target.value }));
  };

  if (!items.length) {
    return (
      <main className="min-h-screen bg-[#F2EFE8] px-5 py-20 text-center">
        <h1 className="font-serif text-4xl">Your bag is empty</h1>
        <p className="mt-3 text-sm text-neutral-600">Add a product before checking out.</p>
        <Link
          href="/allshopPage"
          className="mt-6 inline-flex rounded-full bg-neutral-950 px-5 py-3 text-xs font-medium text-white"
        >
          Continue shopping
        </Link>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#F2EFE8] px-5 py-8">
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_24rem] lg:items-start">
        {/* ---------- Form ---------- */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <h1 className="font-serif text-4xl leading-tight">
            Almost there — <i>let’s get it to you.</i>
          </h1>

          {/* Express checkout */}
          <div className="grid grid-cols-3 gap-2 text-xs font-medium">
            <button type="button" className="rounded-full bg-neutral-950 py-3 text-white">Apple Pay</button>
            <button type="button" className="rounded-full bg-white py-3">G Pay</button>
            <button type="button" className="rounded-full bg-[#D5F34E] py-3">PayPal</button>
          </div>
          <p className="text-center text-[11px] text-neutral-500">or pay with card</p>

          <Section
            id="information"
            n={1}
            title="Contact"
            onEdit={() => setEditingContact((value) => !value)}
            editLabel={editingContact ? "Done" : "Edit"}
            isEditing={editingContact}
          >
            {editingContact ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <Field
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  value={contact.email}
                  onChange={updateContact("email")}
                />
                <Field
                  label="Phone number"
                  type="tel"
                  autoComplete="tel"
                  value={contact.phone}
                  onChange={updateContact("phone")}
                />
              </div>
            ) : (
              <p className="text-xs text-neutral-600">
                {contact.email} · {contact.phone}
              </p>
            )}
          </Section>

          <Section
            n={2}
            title="Delivery address"
            onEdit={() => setEditingAddress((value) => !value)}
            editLabel={editingAddress ? "Done" : "Edit"}
            isEditing={editingAddress}
          >
            {editingAddress ? (
              <div className="grid grid-cols-2 gap-3">
              <label className="col-span-2 block">
                <span className="mb-1 block text-[11px] text-neutral-500">Country / region</span>
                <select value={address.country} onChange={updateAddress("country")} className={inputClass}>
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="GB">United Kingdom</option>
                </select>
              </label>
              <Field label="First name" value={address.firstName} onChange={updateAddress("firstName")} autoComplete="given-name" />
              <Field label="Last name" value={address.lastName} onChange={updateAddress("lastName")} autoComplete="family-name" />
              <Field label="Address" value={address.street} onChange={updateAddress("street")} autoComplete="street-address" className="col-span-2" />
              <Field label="Apartment, suite (optional)" value={address.apartment} onChange={updateAddress("apartment")} className="col-span-2" />
              <Field label="City" value={address.city} onChange={updateAddress("city")} className="col-span-2 sm:col-span-1" />
              <Field label="State" value={address.state} onChange={updateAddress("state")} />
              <Field label="ZIP code" value={address.zip} onChange={updateAddress("zip")} autoComplete="postal-code" />
              </div>
            ) : (
              <p className="text-xs leading-relaxed text-neutral-600">
                {address.firstName} {address.lastName}<br />
                {address.street}{address.apartment ? `, ${address.apartment}` : ""}<br />
                {address.city}, {address.state} {address.zip}<br />
                {address.country === "US" ? "United States" : address.country === "CA" ? "Canada" : "United Kingdom"}
              </p>
            )}
          </Section>

          <Section id="shipping" n={3} title="Shipping method">
            <div className="space-y-2">
              {SHIPPING.map((s) => {
                const selected = shipping === s.id;
                return (
                  <label
                    key={s.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 ${
                      selected ? "border-neutral-950 bg-[#F2EFE8]" : "border-transparent bg-[#F2EFE8]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      value={s.id}
                      checked={selected}
                      onChange={() => setShipping(s.id)}
                      className="h-4 w-4 accent-neutral-950"
                    />
                    <span aria-hidden="true">{s.icon}</span>
                    <span className="flex-1">
                      <span className="block text-xs font-medium">{s.name}</span>
                      <span className="block text-[11px] text-neutral-500">{s.note}</span>
                    </span>
                    <span className="text-xs font-medium">{s.price === 0 ? "Free" : money(s.price)}</span>
                  </label>
                );
              })}
            </div>
          </Section>

          <Section id="payment" n={4} title="Payment">
            <div role="tablist" className="mb-4 grid grid-cols-3 gap-2 text-[11px] font-medium">
              {PAY_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={payTab === t.id}
                  onClick={() => setPayTab(t.id)}
                  className={`rounded-full py-2 ${
                    payTab === t.id ? "bg-neutral-950 text-white" : "bg-[#F2EFE8]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {payTab === "card" ? (
              <div className="grid grid-cols-2 gap-3">
                <Field label="Card number" defaultValue="4242 4242 4242 4242" inputMode="numeric" autoComplete="cc-number" className="col-span-2" />
                <Field label="Expiry date" defaultValue="08 / 29" autoComplete="cc-exp" />
                <Field label="Security code (CVC)" type="password" defaultValue="123" autoComplete="cc-csc" />
                <Field label="Name on card" defaultValue="Sofia Morgan" autoComplete="cc-name" className="col-span-2" />
              </div>
            ) : (
              <p className="rounded-lg bg-[#F2EFE8] p-3 text-xs text-neutral-600">
                You’ll be taken to {payTab === "paypal" ? "PayPal" : "Klarna"} to finish paying.
              </p>
            )}

            <label className="mt-4 flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={billingSame}
                onChange={(e) => setBillingSame(e.target.checked)}
                className="h-4 w-4 accent-neutral-950"
              />
              Billing address same as delivery
            </label>
          </Section>

          <button
            type="submit"
            className="w-full rounded-full bg-neutral-950 py-3.5 text-sm font-medium text-white hover:bg-neutral-800"
          >
            🔒 Pay {money(total)}
          </button>
        </form>

        {/* ---------- Order summary ---------- */}
        <aside id="review" className="scroll-mt-24 space-y-4 rounded-2xl bg-white p-5 lg:sticky lg:top-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium">Your order</h2>
            <Link href="/cartPage" className="text-[11px] underline">Edit bag</Link>
          </div>

          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.key} className="flex items-center gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl" style={{ backgroundColor: item.bg }}>
                  {item.image && (
                    <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
                  )}
                  <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-950 text-[9px] text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium">{item.name}</p>
                  <p className="text-[11px] text-neutral-500">
                    {[item.colorName && `Color: ${item.colorName}`, `Size: ${item.sizeName}`]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <p className="text-xs font-medium">{money(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>

          {promoApplied && (
            <div className="flex items-center justify-between rounded-lg bg-[#F2EFE8] px-3 py-2 text-[11px]">
              <span>✓ LUME15 applied — 15% off</span>
              <button type="button" onClick={() => dispatch(setPromoApplied(false))} className="underline">
                Remove
              </button>
            </div>
          )}

          <div className="space-y-2.5">
            <SummaryRow label="Subtotal" value={money(subtotal)} />
            <SummaryRow
              label={`${SHIPPING.find((s) => s.id === shipping).name.split(" ")[0]} shipping`}
              value={shippingFee === 0 ? "Free" : money(shippingFee)}
              valueClass={shippingFee === 0 ? "text-green-600" : ""}
            />
            <SummaryRow label="Estimated tax" value={money(tax)} />
            {giftFee > 0 && <SummaryRow label="Gift wrapping" value={money(giftFee)} />}
            {discount > 0 && (
              <SummaryRow label="Discount" value={`-${money(discount)}`} valueClass="text-green-600" />
            )}
          </div>

          <div className="flex items-end justify-between border-t border-neutral-200 pt-4">
            <span className="text-sm font-medium">Total</span>
            <span className="font-serif text-4xl leading-none">{money(total)}</span>
          </div>

          <div className="rounded-xl bg-[#EEF8C4] p-3 text-[11px]">
            <p className="font-medium">Lumé promise</p>
            <p className="text-neutral-600">Free returns within 30 days &amp; a 2-year warranty.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}