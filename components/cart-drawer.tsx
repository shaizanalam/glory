"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/components/store-provider";

export default function CartDrawer() {
  const { items, subtotal, cartCount, cartOpen, setCartOpen, updateQty, removeItem } = useStore();

  React.useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <div role="dialog" aria-modal="true" aria-label="Shopping Bag" className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.38 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/[0.08] bg-[#121212] text-white"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="size-4 text-[#eab308]" strokeWidth={1.5} />
                <h2 className="text-sm font-semibold tracking-[-0.01em] tabular-nums">
                  Your Bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close bag"
                onClick={() => setCartOpen(false)}
                className="flex size-9 items-center justify-center rounded-[10px] text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
              >
                <X className="size-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="grid size-14 place-items-center rounded-full border border-white/[0.08] bg-white/[0.04] text-white/40">
                    <ShoppingBag className="size-6" strokeWidth={1.5} />
                  </div>
                  <p className="mt-4 text-sm font-medium text-white">Your bag is empty</p>
                  <p className="mt-1 max-w-[26ch] text-xs leading-relaxed text-white/55">
                    Explore our Anarkalis, Kurta sets, Sarees, and Lehengas to add pieces here.
                  </p>
                  <Link
                    href="/store"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#eab308] px-5 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors hover:bg-[#facc15] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
                  >
                    Browse Store
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-white/[0.08]">
                  <AnimatePresence initial={false}>
                    {items.map((item, i) => (
                      <motion.li
                        key={`${item.id}-${item.size}`}
                        layout
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 16 }}
                        transition={{ type: "spring", stiffness: 360, damping: 30, delay: i * 0.03 }}
                        className="flex gap-4 py-4"
                      >
                      <div className="relative h-24 w-[72px] flex-none overflow-hidden rounded-lg border border-white/[0.08] bg-[#1a1a1a]">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="size-full object-contain object-bottom p-1"
                          />
                        ) : null}
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium leading-snug text-white">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-xs text-white/55">Size: {item.size}</p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeItem(item.id, item.size)}
                            className="rounded-md p-1.5 text-white/40 transition-colors hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
                          >
                            <Trash2 className="size-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-[10px] border border-white/15 bg-white/5">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQty(item.id, item.size, -1)}
                              className="grid size-8 place-items-center text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] rounded-l-[10px]"
                            >
                              <Minus className="size-3" strokeWidth={1.5} />
                            </button>
                            <span className="w-7 text-center text-xs tabular-nums">{item.qty}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateQty(item.id, item.size, 1)}
                              className="grid size-8 place-items-center text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] rounded-r-[10px]"
                            >
                              <Plus className="size-3" strokeWidth={1.5} />
                            </button>
                          </div>
                          <span className="text-sm font-semibold tabular-nums text-white">
                            ${(item.price * item.qty).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-white/[0.08] bg-[#0e0e0e] px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/65">Subtotal</span>
                  <span className="text-base font-semibold tabular-nums text-white">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-white/45">
                  Complimentary shipping & taxes calculated at checkout.
                </p>
                <div className="mt-4 flex gap-3">
                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-[10px] bg-[#eab308] py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors hover:bg-[#facc15] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e0e0e]"
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
