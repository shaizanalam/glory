"use client"

import { useRouter } from "next/navigation"
import RunwayLookbook from "@/components/ui/runway-lookbook"

const looks = [
  {
    src: "/bestsellers/look-1.png",
    alt: "Bestseller #1 — Crimson & slate paisley couture lehenga with sheer organza dupatta",
    products: [
      { name: "Paisley Couture Lehenga · #1", price: "$245", crop: { top: 0.28, bottom: 0.96 } },
      { name: "Embroidered Organza Dupatta", price: "$95", crop: { top: 0.18, bottom: 0.65 } },
    ],
  },
  {
    src: "/bestsellers/look-2.png",
    alt: "Bestseller #2 — Blush pink botanical embroidered lehenga set",
    products: [
      { name: "Blush Botanical Choli · Hot", price: "$135", crop: { top: 0.24, bottom: 0.56 } },
      { name: "Floral Resham Lehenga Skirt", price: "$210", crop: { top: 0.44, bottom: 0.96 } },
    ],
  },
  {
    src: "/bestsellers/look-3.png",
    alt: "Bestseller #3 — Copper-rust zari belted couture drape",
    products: [
      { name: "Copper Zari Couture Drape · Top", price: "$265", crop: { top: 0.22, bottom: 0.72 } },
      { name: "Velvet Zardozi Hem Skirt", price: "$195", crop: { top: 0.46, bottom: 0.96 } },
    ],
  },
  {
    src: "/store/coral-zari-anarkali.png",
    alt: "Bestseller #4 — Coral-peach chevron zari bridal Anarkali",
    products: [
      { name: "Coral Zari Anarkali · Hot", price: "$245", crop: { top: 0.14, bottom: 0.62 } },
      { name: "Scalloped Zari Hem", price: "$128", crop: { top: 0.5, bottom: 0.98 } },
    ],
  },
]

export default function RunwayLookbookDemo({ loop = true }: { loop?: boolean }) {
  const router = useRouter()
  const lookToStoreId = [
    "lehenga-emerald",
    "saree-blush",
    "saree-maroon",
    "coral-zari-anarkali",
  ]

  return (
    <div className="border-t border-white/10 bg-background">
      <RunwayLookbook
        looks={looks}
        brand="glory."
        tabs={[]}
        nav={[]}
        title="Hot & Bestsellers"
        blurb="Our most-wanted pieces, worn on repeat. Small-batch drops curated from this season's top sellers."
        ctaLabel="Shop bestseller"
        ariaLabel="Bestsellers and hot picks"
        loop={loop}
        onShopLook={(index) => router.push(`/store?item=${lookToStoreId[index] ?? ""}`)}
      />
    </div>
  )
}
