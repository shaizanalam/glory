"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

export const RAIL_DEMO_ITEMS: RailGarment[] = [
  {
    id: "anarkali-rust",
    name: "Floral Silk Anarkali · Rust",
    kind: "coat",
    color: "#B83B1F",
    tag: "$165",
    description: "Rich rust-red paisley and floral silk Anarkali gown with beaded neckline and embroidered sleeves.",
    details: ["Anarkali Suits", "Silk blend", "3/4 sleeves"],
    image: "/rail/anarkali-rust.png",
  },
  {
    id: "kurta-navy",
    name: "Gold Block-Print Kurta Set · Navy",
    kind: "shirt",
    color: "#2E354F",
    tag: "$98",
    description: "Deep navy cotton shalwar kurta with antique gold leaf block print paired with white palazzo trousers.",
    details: ["Kurta & Palazzo", "Block printed", "Breathable cotton"],
    image: "/rail/kurta-navy.png",
  },
  {
    id: "saree-blush",
    name: "Tissue Sequin Saree · Blush Pink",
    kind: "coat",
    color: "#D98E9B",
    tag: "$185",
    description: "Shimmering blush pink tissue organza saree finished with delicate gold sequins and scalloped zari border.",
    details: ["Embroidered Saree", "Tissue organza", "Unstitched blouse"],
    image: "/rail/saree-blush.png",
  },
  {
    id: "saree-ivory",
    name: "Pearl Corset Saree · Ivory",
    kind: "coat",
    color: "#E8E2D5",
    tag: "$240",
    description: "Ivory beaded lace corset blouse paired with a pearl-and-sequin embroidered pre-draped saree.",
    details: ["Designer Saree", "Corset blouse", "Pearl embroidery"],
    image: "/rail/saree-ivory.png",
  },
  {
    id: "lehenga-emerald",
    name: "Botanical Festive Lehenga · Emerald",
    kind: "jacket",
    color: "#0F5A38",
    tag: "$220",
    description: "Emerald green and antique gold botanical-printed festive lehenga paired with an embroidered choli.",
    details: ["Printed Lehenga", "Gold zari trim", "Festive edit"],
    image: "/rail/lehenga-emerald.png",
  },
  {
    id: "saree-maroon",
    name: "Woven Banarasi Saree · Maroon",
    kind: "coat",
    color: "#6B1B29",
    tag: "$195",
    description: "Heirloom-inspired deep maroon Banarasi silk saree woven with intricate antique gold floral brocade.",
    details: ["Woven Saree", "Banarasi silk", "Zari border"],
    image: "/rail/saree-maroon.png",
  },
];

const RAIL_CATEGORIES = [
  "Anarkali",
  "Suit Sets",
  "Sarees",
  "Sarees",
  "Lehengas",
  "Sarees",
];

export default function ClothingRailHeroDemo({ autoplay = true }: { autoplay?: boolean }) {
  const router = useRouter();

  return (
    <div
      data-rail-demo
      className="flex w-full items-center justify-center border-t border-white/10 bg-background py-16 text-foreground"
    >
      <ClothingRailHero
        items={RAIL_DEMO_ITEMS}
        hanger="none"
        eyebrow="Variety Selection · Shalwar, Kurtas & Sarees"
        heading="shalwar, sarees & more."
        caption="Brush along the rail or tap any hanger to filter that variety in the store."
        autoplay={autoplay}
        onOpenChange={(index) => {
          if (index !== null && RAIL_CATEGORIES[index]) {
            router.push(`/store?category=${encodeURIComponent(RAIL_CATEGORIES[index])}`);
          }
        }}
        action={
          <Link
            href="/store"
            className="rounded-full bg-[#eab308] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0c0c0c] shadow-sm outline-none transition-[transform,background-color] hover:-translate-y-px hover:bg-[#facc15] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
          >
            Explore variety in store
          </Link>
        }
      />
    </div>
  );
}
