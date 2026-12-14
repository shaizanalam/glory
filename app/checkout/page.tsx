"use client";

import * as React from "react";
import Link from "next/link";
import { animate, stagger } from "animejs";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, ChevronLeft, CreditCard, MapPin, Tag } from "lucide-react";
import { useStore } from "@/components/store-provider";

const PROMOS: Record<string, number> = {
  GLORY10: 0.1,
  WELCOME15: 0.15,
};

export default function CheckoutPage() {
  const { items, subtotal, user, clearCart } = useStore();
  const [address, setAddress] = React.useState({
    line1: "742 Evergreen Terrace",
    city: "Springfield, USA",
  });
  const [editingAddress, setEditingAddress] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState<"card" | "cod">("card");
  const [promoInput, setPromoInput] = React.useState("");
  const [appliedCode, setAppliedCode] = React.useState<string | null>(null);
  const [promoError, setPromoError] = React.useState<string | null>(null);
  const [orderId, setOrderId] = React.useState<string | null>(null);
  const reduced = useReducedMotion();
  const receiptRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!orderId || reduced || !receiptRef.current) return;
    animate(receiptRef.current.querySelectorAll(".receipt-pop"), {
      opacity: [0, 1],
      translateY: [16, 0],
      scale: [0.95, 1],
      duration: 550,
      delay: stagger(80),
      ease: "outExpo",
    });
  }, [orderId, reduced]);

  const itemTotal = subtotal;
  const deliveryFee = items.length > 0 ? 15 : 0;
  const discountRate = appliedCode ? (PROMOS[appliedCode] ?? 0) : 0;
  const discount = itemTotal * discountRate;
  const taxes = items.length > 0 ? (itemTotal - discount) * 0.12 : 0;
  const grandTotal = Math.max(0, itemTotal - discount + deliveryFee + taxes);

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMOS[code]) {
      setAppliedCode(code);
      setPromoError(null);
    } else {
      setPromoError("Try GLORY10 or WELCOME15");
    }
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    const ref = "GLR-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(ref);
    clearCart();
  };

  return (
    <main className="min-h-svh bg-[#0c0c0c] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/store"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] px-2 text-sm text-white/65 transition-colors hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
          >
            <ChevronLeft className="size-4" strokeWidth={1.5} /> Back to Store
          </Link>
          <Link
            href="/"
            className="rounded-md px-1 text-xl font-extrabold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            glory.
          </Link>
        </div>

        <AnimatePresence mode="wait">
          {orderId ? (
            <motion.div
              key="receipt"
              ref={receiptRef}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -14 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="rounded-2xl border border-white/[0.08] bg-[#141414] p-8 text-center"
            >
              <div className="receipt-pop mx-auto grid size-14 place-items-center rounded-full bg-[#eab308]/15 text-[#eab308]">
                <CheckCircle2 className="size-8" strokeWidth={1.5} />
              </div>
              <p className="receipt-pop mt-4 font-mono text-xs tabular-nums text-[#eab308]">
                Order Confirmed · {orderId}
              </p>
              <h1
                className="receipt-pop mt-2 text-2xl font-semibold tracking-[-0.02em] text-white text-balance sm:text-3xl"
                style={{ fontFamily: "var(--font-display), sans-serif" }}
              >
                Order received{user ? `, ${user.name.split(" ")[0]}` : ""}
              </h1>
              <p className="receipt-pop mx-auto mt-2 max-w-[40ch] text-sm leading-relaxed text-white/65">
                Your Glory Boutique order is being prepared in our atelier and will ship to{" "}
                {address.line1}, {address.city}.
              </p>
              <div className="receipt-pop mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/store"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#eab308] px-6 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors hover:bg-[#facc15] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                >
                  Continue Shopping
                </Link>
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-white/15 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.04] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                >
                  Home
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="summary"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -14 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="space-y-4"
            >
            <section className="rounded-2xl border border-white/[0.08] bg-[#141414] p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <h1 className="text-lg font-semibold tracking-tight text-white">Order Summary</h1>
                {!user && (
                  <Link
                    href="/login?next=/checkout"
                    className="text-xs font-medium text-[#eab308] underline-offset-4 hover:underline"
                  >
                    Sign in for faster checkout
                  </Link>
                )}
              </div>

              {items.length > 0 && (
                <ul className="mt-5 divide-y divide-white/10 border-b border-white/10 pb-4">
                  {items.map((item) => (
                    <li key={`${item.id}-${item.size}`} className="flex items-center justify-between py-2.5 text-sm">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-9 overflow-hidden rounded border border-white/10 bg-[#1b1b1b]">
                          {item.image && (
                            <img src={item.image} alt={item.name} className="size-full object-contain object-bottom p-0.5" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-white">{item.name}</p>
                          <p className="text-xs text-white/50">
                            Size {item.size} × {item.qty}
                          </p>
                        </div>
                      </div>
                      <span className="font-medium tabular-nums text-white">
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Delivery Address */}
              <div className="border-b border-white/10 py-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <MapPin className="size-4 text-white/60" />
                    <span>Delivery Address</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingAddress((v) => !v)}
                    className="text-xs text-[#eab308] hover:underline"
                  >
                    {editingAddress ? "Done" : "Edit"}
                  </button>
                </div>
                {editingAddress ? (
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={address.line1}
                      onChange={(e) => setAddress((a) => ({ ...a, line1: e.target.value }))}
                      placeholder="Street address"
                      className="min-h-[44px] rounded-[10px] border border-white/15 bg-[#0e0e0e] px-3.5 py-2 text-sm text-white focus:border-[#eab308] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]/40"
                    />
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => setAddress((a) => ({ ...a, city: e.target.value }))}
                      placeholder="City, Country"
                      className="min-h-[44px] rounded-[10px] border border-white/15 bg-[#0e0e0e] px-3.5 py-2 text-sm text-white focus:border-[#eab308] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]/40"
                    />
                  </div>
                ) : (
                  <div className="mt-2 text-sm leading-relaxed text-white/60">
                    <p>{address.line1}</p>
                    <p>{address.city}</p>
                  </div>
                )}
              </div>

              {/* Billing Method */}
              <div className="border-b border-white/10 py-5">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <CreditCard className="size-4 text-white/60" />
                  <span>Billing Method</span>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`min-h-[44px] rounded-[10px] border px-3.5 py-2.5 text-left text-sm transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                      paymentMethod === "card"
                        ? "border-[#eab308] bg-[#eab308]/10 text-white"
                        : "border-white/10 bg-[#0e0e0e] text-white/65 hover:border-white/25"
                    }`}
                  >
                    <p className="font-medium">Mastercard</p>
                    <p className="text-xs text-white/55">**** **** **** 1234</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`min-h-[44px] rounded-[10px] border px-3.5 py-2.5 text-left text-sm transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                      paymentMethod === "cod"
                        ? "border-[#eab308] bg-[#eab308]/10 text-white"
                        : "border-white/10 bg-[#0e0e0e] text-white/65 hover:border-white/25"
                    }`}
                  >
                    <p className="font-medium">Cash / UPI on Delivery</p>
                    <p className="text-xs text-white/55">Pay when your parcel arrives</p>
                  </button>
                </div>
              </div>

              {/* Apply Discount Code */}
              <div className="border-b border-white/10 py-5">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <Tag className="size-4 text-white/60" strokeWidth={1.5} />
                  <span>Apply Discount Code</span>
                </div>
                <form onSubmit={handleRedeem} className="mt-3 flex gap-2.5">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter discount code (try GLORY10)"
                    className="min-h-[44px] flex-1 rounded-[10px] border border-white/15 bg-[#0e0e0e] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#eab308] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]/40"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-[10px] border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
                  >
                    Redeem
                  </button>
                </form>
                {appliedCode && (
                  <p className="mt-2 text-xs text-emerald-400">
                    Code {appliedCode} applied ({Math.round(discountRate * 100)}% off).
                  </p>
                )}
                {promoError && <p className="mt-2 text-xs text-[#eab308]">{promoError}</p>}
              </div>

              {/* Order Total */}
              <div className="pt-5">
                <h2 className="text-sm font-semibold text-white">Order Total</h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-white/60">Item Total:</dt>
                    <dd className="font-medium tabular-nums">${itemTotal.toFixed(2)}</dd>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <dt>Discount ({appliedCode}):</dt>
                      <dd className="font-medium tabular-nums">-${discount.toFixed(2)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-white/60">Delivery Fee:</dt>
                    <dd className="font-medium tabular-nums">${deliveryFee.toFixed(2)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-white/60">Taxes:</dt>
                    <dd className="font-medium tabular-nums">${taxes.toFixed(2)}</dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Bottom Place Order Bar */}
            <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#141414] px-6 py-4">
              <div>
                <p className="text-xs text-white/50">Total</p>
                <p className="text-xl font-semibold tabular-nums text-white">
                  ${grandTotal.toFixed(2)}
                </p>
              </div>
              <motion.button
                type="button"
                disabled={items.length === 0}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 500, damping: 28 }}
                onClick={handlePlaceOrder}
                className="min-h-[44px] rounded-[10px] bg-[#eab308] px-6 py-3 text-sm font-medium text-[#0c0c0c] transition-colors hover:bg-[#facc15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Place Order
              </motion.button>
            </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
