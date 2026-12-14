"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { BOUTIQUE_PRODUCTS } from "@/lib/products";
import { useStore } from "@/components/store-provider";

export default function SearchDialog() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  React.useEffect(() => {
    if (!searchOpen) return;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? BOUTIQUE_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.tagline.toLowerCase().includes(trimmed),
      )
    : BOUTIQUE_PRODUCTS.slice(0, 6);

  return (
    <AnimatePresence>
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Glory Boutique"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#141414] text-white"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="size-4 text-[#eab308]" strokeWidth={1.5} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Anarkali, Kurta sets, Sarees, Lehengas..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[11px] text-white/45 sm:inline-block">
                Esc
              </kbd>
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="flex size-8 items-center justify-center rounded-lg text-white/50 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
              >
                <X className="size-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {matches.length === 0 ? (
                <p className="py-10 text-center text-sm text-white/50">
                  No outfits matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="grid gap-1.5">
                  {matches.map((p, i) => (
                    <motion.li
                      key={p.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: i * 0.03 }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          router.push(`/store?item=${p.id}`);
                        }}
                        className="flex min-h-[44px] w-full items-center gap-3.5 rounded-[10px] p-2 text-left transition-colors hover:bg-white/[0.06] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
                      >
                        <div className="h-14 w-11 flex-none overflow-hidden rounded-lg border border-white/10 bg-[#1c1c1c]">
                          {p.image && (
                            <img
                              src={p.image}
                              alt={p.name}
                              className="size-full object-contain object-bottom p-0.5"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-white">{p.name}</p>
                          <p className="text-xs text-white/55">{p.category}</p>
                        </div>
                        <span className="text-sm font-semibold tabular-nums text-[#eab308]">
                          ${p.price}
                        </span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
