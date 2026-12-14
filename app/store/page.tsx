import { Suspense } from "react";
import StoreShelfDemo from "@/components/store-shelf-demo";

export default function StorePage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#f3f1ed]" />}>
      <StoreShelfDemo />
    </Suspense>
  );
}
