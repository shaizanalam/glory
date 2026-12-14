"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { BOUTIQUE_PRODUCTS } from "@/lib/products";
import { ProductShelf } from "@/components/ui/skincare-product-shelf";

export default function StoreShelfDemo() {
  const searchParams = useSearchParams();
  const initialOpenId = searchParams.get("item");
  const initialCategory = searchParams.get("category");
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 280, damping: 28 }}
    >
      <ProductShelf
        products={BOUTIQUE_PRODUCTS}
        brand="glory."
        backHref="/"
        initialOpenId={initialOpenId}
        initialCategory={initialCategory}
        sectionTitles={[
          "Variety Rail · Signature Picks",
          "Festive Suit Sets & Anarkalis",
          "Couture Lehengas & Velvet Edits",
        ]}
      />
    </motion.div>
  );
}
