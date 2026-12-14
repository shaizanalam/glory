import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GloryIntro from "@/components/glory-intro";
import MinimalHero from "@/components/minimal-hero";
import ClothingRailHeroDemo from "@/components/product-rail-demo";
import RunwayLookbookDemo from "@/components/runway-lookbook-demo";
import RevealSection from "@/components/reveal-section";
import AtelierSection from "@/components/atelier-section";

export default function Home() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <GloryIntro />
      <MinimalHero />
      <RevealSection id="rail">
        <ClothingRailHeroDemo />
      </RevealSection>
      <RevealSection id="bestsellers">
        <RunwayLookbookDemo />
      </RevealSection>

      {/* Internal link strip to Custom Stitching page */}
      <RevealSection>
        <section
          aria-label="Custom Stitching"
          className="border-t border-white/[0.08] bg-[#0b0b0b] px-6 py-14 text-white sm:px-10 lg:px-14"
        >
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium text-[#eab308]">Bespoke Tailoring</p>
              <h2
                className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl"
                style={{ fontFamily: "var(--font-display), sans-serif" }}
              >
                Tailored to your exact inches
              </h2>
              <p className="mt-1.5 max-w-[46ch] text-sm text-white/60">
                Bring your own weave or choose from our handloom bolts, cut and finished in 7–10 days.
              </p>
            </div>
            <Link
              href="/bespoke"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-[10px] bg-[#eab308] px-5 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors hover:bg-[#facc15] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0b] sm:self-auto"
            >
              Custom Stitching
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
        </section>
      </RevealSection>

      <AtelierSection />
    </main>
  );
}
