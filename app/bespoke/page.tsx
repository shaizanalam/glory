"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/store-provider";
import StitchingWizardSection from "@/components/stitching-wizard-section";

export default function BespokePage() {
  const { cartCount, setCartOpen } = useStore();

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-10 sm:py-6 lg:px-14">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-2 text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Back to Glory
        </Link>

        <Link
          href="/"
          className="rounded-md px-1 font-[var(--font-display)] text-lg font-extrabold tracking-[-0.03em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
        >
          glory.
        </Link>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Bag (${cartCount})`}
          className="relative inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/15 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#eab308] hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
          <span>Bag</span>
          {cartCount > 0 && (
            <span className="grid size-5 place-items-center rounded-full bg-[#eab308] text-[10px] font-bold tabular-nums text-[#0c0c0c]">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      <StitchingWizardSection />
    </main>
  );
}
