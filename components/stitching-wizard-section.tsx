"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Home,
  Scissors,
  Shirt,
  Store,
} from "lucide-react";
import { useStore } from "@/components/store-provider";
import MeasuringGuide, { type MeasureUnit } from "@/components/measuring-guide";

type ServiceType = "bring-fabric" | "buy-fabric";
type FabricCategory = "All" | "Cotton" | "Silk" | "Linen";
type DeliveryOption = "pickup" | "store";

type FabricOption = {
  id: string;
  name: string;
  category: Exclude<FabricCategory, "All">;
  swatch: string;
  detail: string;
  price: number;
};

const FABRICS: FabricOption[] = [
  {
    id: "chanderi-obsidian",
    name: "Obsidian Chanderi",
    category: "Cotton",
    swatch: "linear-gradient(135deg, #2b2b2b 0%, #171717 100%)",
    detail: "Breathable handloom cotton-silk",
    price: 45,
  },
  {
    id: "ivory-mulmul",
    name: "Ivory Mulmul",
    category: "Cotton",
    swatch: "linear-gradient(135deg, #f1ede4 0%, #dcd4c6 100%)",
    detail: "Featherweight combed cotton",
    price: 38,
  },
  {
    id: "banarasi-gold",
    name: "Katan Banarasi Silk",
    category: "Silk",
    swatch: "linear-gradient(135deg, #8b6914 0%, #5c4309 100%)",
    detail: "Pure mulberry zari weave",
    price: 95,
  },
  {
    id: "crimson-raw-silk",
    name: "Crimson Raw Silk",
    category: "Silk",
    swatch: "linear-gradient(135deg, #7f1d1d 0%, #450a0a 100%)",
    detail: "Structured festive drape",
    price: 85,
  },
  {
    id: "sand-linen",
    name: "Handspun Sand Linen",
    category: "Linen",
    swatch: "linear-gradient(135deg, #c2b29b 0%, #99876e 100%)",
    detail: "Crisp unbleached flax",
    price: 55,
  },
  {
    id: "sage-linen",
    name: "Moss Linen",
    category: "Linen",
    swatch: "linear-gradient(135deg, #4b5842 0%, #2f3829 100%)",
    detail: "Soft-washed tailoring linen",
    price: 58,
  },
];

const STEPS = [
  { id: 1, label: "Service" },
  { id: 2, label: "Measurements" },
  { id: 3, label: "Fabric" },
  { id: 4, label: "Review" },
] as const;

const FABRIC_FILTERS: FabricCategory[] = ["All", "Cotton", "Silk", "Linen"];

export default function StitchingWizardSection() {
  const { addItem, setCartOpen } = useStore();
  const reduced = useReducedMotion();

  const [step, setStep] = React.useState<number>(1);
  const [service, setService] = React.useState<ServiceType>("bring-fabric");
  const [measureUnit, setMeasureUnit] = React.useState<MeasureUnit>("in");
  const [measurements, setMeasurements] = React.useState<Record<string, string>>({
    bust: "36",
    waist: "29",
    hips: "39",
  });
  const [instructions, setInstructions] = React.useState("");
  const [measurementError, setMeasurementError] = React.useState("");
  const [fabricFilter, setFabricFilter] = React.useState<FabricCategory>("All");
  const [selectedFabricId, setSelectedFabricId] = React.useState<string>(FABRICS[0].id);
  const [delivery, setDelivery] = React.useState<DeliveryOption>("pickup");
  const [addedFeedback, setAddedFeedback] = React.useState(false);

  const selectedFabric = FABRICS.find((f) => f.id === selectedFabricId) ?? FABRICS[0];
  const filteredFabrics =
    fabricFilter === "All" ? FABRICS : FABRICS.filter((f) => f.category === fabricFilter);

  const stitchingFee = service === "bring-fabric" ? 49 : 79;
  const fabricFee = service === "buy-fabric" ? selectedFabric.price : 0;
  const total = stitchingFee + fabricFee;

  const handleUnitChange = (nextUnit: MeasureUnit) => {
    if (nextUnit === measureUnit) return;
    const factor = nextUnit === "in" ? 1 / 2.54 : 2.54;
    setMeasurements((prev) => {
      const converted: Record<string, string> = {};
      for (const [k, raw] of Object.entries(prev)) {
        const num = Number(raw);
        if (raw.trim() && !Number.isNaN(num)) {
          converted[k] = String(Math.round(num * factor * 10) / 10);
        }
      }
      return converted;
    });
    setMeasureUnit(nextUnit);
  };

  const handleMeasureValueChange = (id: string, value: string) => {
    setMeasurementError("");
    setMeasurements((prev) => ({ ...prev, [id]: value }));
  };

  const handleNext = () => {
    if (step === 2) {
      const { bust, waist, hips } = measurements;
      if (!bust?.trim() || !waist?.trim() || !hips?.trim()) {
        setMeasurementError("Please enter Bust, Waist, and Hips measurements");
        return;
      }
      if ([bust, waist, hips].some((v) => Number(v) <= 0 || Number.isNaN(Number(v)))) {
        setMeasurementError("Measurements must be greater than zero");
        return;
      }
      setMeasurementError("");
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handlePrev = () => {
    setMeasurementError("");
    setStep((s) => Math.max(1, s - 1));
  };

  const handleAddBespokeToBag = () => {
    const label =
      service === "bring-fabric"
        ? "Bespoke Stitching (Client Fabric)"
        : `Bespoke Tailoring · ${selectedFabric.name}`;

    addItem({
      id: `bespoke-${service}-${service === "buy-fabric" ? selectedFabric.id : "custom"}-${measurements.bust}-${measurements.waist}-${measureUnit}`,
      name: label,
      short: "Bespoke",
      price: total,
      size: `${measurements.bust}/${measurements.waist}/${measurements.hips} ${measureUnit}`,
      qty: 1,
      image: "/bestsellers/look-1.png",
    });

    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
      setCartOpen(true);
    }, 350);
  };

  return (
    <section
      id="bespoke"
      aria-label="Bespoke Stitching Wizard"
      className="border-t border-white/[0.08] bg-[#0b0b0b] px-4 py-10 text-white sm:px-10 sm:py-16 lg:px-14"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Editorial Intro */}
        <div className="lg:col-span-4">
          <p className="text-xs font-medium text-[#eab308]">Bespoke Tailoring</p>
          <h2
            className="mt-2.5 text-3xl font-semibold tracking-[-0.02em] leading-[1.12] text-white text-balance sm:text-4xl"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Custom stitching, cut to measure
          </h2>
          <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-white/60">
            Send your own weave or choose from our Jaipur and Banaras studio bolts. Every garment is drafted to your exact inches.
          </p>

          <dl className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08] text-sm">
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-white/55">Turnaround</dt>
              <dd className="font-medium tabular-nums text-white">7–10 days</dd>
            </div>
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-white/55">Complimentary alteration</dt>
              <dd className="font-medium text-white">Included</dd>
            </div>
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-white/55">Pickup & delivery</dt>
              <dd className="font-medium text-white">Doorstep or Atelier</dd>
            </div>
          </dl>
        </div>

        {/* Right Interactive Wizard */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-white/[0.08] bg-[#141414] p-4 sm:p-8">
            {/* Progress Stepper */}
            <div className="relative mb-8">
              <div
                aria-hidden="true"
                className="absolute left-4 right-4 top-4 h-[2px] bg-white/[0.08]"
              />
              <motion.div
                aria-hidden="true"
                className="absolute left-4 top-4 h-[2px] origin-left bg-[#eab308]"
                style={{ width: "calc(100% - 2rem)" }}
                initial={false}
                animate={{ scaleX: (step - 1) / (STEPS.length - 1) }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 320, damping: 32 }
                }
              />

              <ol className="relative z-10 grid grid-cols-4 gap-2">
                {STEPS.map((s) => {
                  const isActive = step === s.id;
                  const isDone = step > s.id;
                  return (
                    <li key={s.id} className="flex flex-col items-center text-center">
                      <button
                        type="button"
                        onClick={() => {
                          if (s.id < step) setStep(s.id);
                        }}
                        disabled={s.id > step}
                        aria-current={isActive ? "step" : undefined}
                        className={`flex size-8 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                          isActive || isDone
                            ? "border-[#eab308] bg-[#eab308] text-[#0c0c0c]"
                            : "border-white/15 bg-[#1b1b1b] text-white/45"
                        } ${s.id < step ? "cursor-pointer" : "cursor-default"}`}
                      >
                        {isDone ? <Check className="size-3.5" strokeWidth={2.2} /> : s.id}
                      </button>
                      <span
                        className={`mt-2 text-xs font-medium ${
                          isActive ? "text-white" : isDone ? "text-white/75" : "text-white/40"
                        }`}
                      >
                        {s.label}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-medium tracking-[-0.01em] text-white">
                    Choose your stitching service
                  </h3>
                  <p className="mt-1 text-sm text-white/55">
                    Select whether you are supplying your own fabric or choosing from our archive.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <motion.button
                      type="button"
                      whileTap={reduced ? undefined : { scale: 0.99 }}
                      onClick={() => setService("bring-fabric")}
                      className={`flex flex-col items-start rounded-xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                        service === "bring-fabric"
                          ? "border-[#eab308] bg-[#eab308]/[0.07]"
                          : "border-white/[0.08] bg-[#101010] hover:border-white/20"
                      }`}
                    >
                      <div className="flex size-11 items-center justify-center rounded-[10px] border border-white/10 bg-[#1a1a1a] text-[#eab308]">
                        <Shirt className="size-5" strokeWidth={1.5} />
                      </div>
                      <h4 className="mt-4 text-base font-medium text-white">
                        Bring Your Fabric
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-white/55">
                        You supply the textile; our master tailors draft, cut, and finish it.
                      </p>
                      <span className="mt-4 font-mono text-sm font-medium tabular-nums text-[#eab308]">
                        $49 stitching
                      </span>
                    </motion.button>

                    <motion.button
                      type="button"
                      whileTap={reduced ? undefined : { scale: 0.99 }}
                      onClick={() => setService("buy-fabric")}
                      className={`flex flex-col items-start rounded-xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                        service === "buy-fabric"
                          ? "border-[#eab308] bg-[#eab308]/[0.07]"
                          : "border-white/[0.08] bg-[#101010] hover:border-white/20"
                      }`}
                    >
                      <div className="flex size-11 items-center justify-center rounded-[10px] border border-white/10 bg-[#1a1a1a] text-[#eab308]">
                        <Scissors className="size-5" strokeWidth={1.5} />
                      </div>
                      <h4 className="mt-4 text-base font-medium text-white">
                        We Provide Fabric
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-white/55">
                        Select a handloom silk, cotton, or linen weave from our studio bolts.
                      </p>
                      <span className="mt-4 font-mono text-sm font-medium tabular-nums text-[#eab308]">
                        From $117 complete
                      </span>
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-medium tracking-[-0.01em] text-white">
                    Body measurements
                  </h3>
                  <p className="mt-1 mb-6 text-sm text-white/55">
                    Tap a point on the figure or select a row below. Bust, Waist, and Hips (*) are required.
                  </p>

                  <MeasuringGuide
                    unit={measureUnit}
                    onUnitChange={handleUnitChange}
                    values={measurements}
                    onValueChange={handleMeasureValueChange}
                  />

                  <div className="mt-6">
                    <label
                      htmlFor="measure-notes"
                      className="block text-xs font-medium text-white/75"
                    >
                      Special instructions
                    </label>
                    <textarea
                      id="measure-notes"
                      rows={2}
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="Slim fit, concealed side pocket, boat neckline..."
                      className="mt-1.5 w-full rounded-[10px] border border-white/10 bg-[#0d0d0d] px-3.5 py-2.5 text-base text-white placeholder:text-white/30 focus:border-[#eab308] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]/40 sm:text-sm"
                    />
                  </div>

                  {measurementError && (
                    <p
                      role="alert"
                      className="mt-4 rounded-[10px] border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                    >
                      {measurementError}
                    </p>
                  )}
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-medium tracking-[-0.01em] text-white">
                        {service === "buy-fabric" ? "Select your fabric" : "Optional studio lining"}
                      </h3>
                      <p className="mt-1 text-sm text-white/55">
                        {service === "buy-fabric"
                          ? "Choose from our handloom bolts."
                          : "You selected Bring Your Fabric — preview our weaves or continue to review."}
                      </p>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Fabric filter"
                      className="inline-flex self-start rounded-[10px] border border-white/[0.08] bg-[#0e0e0e] p-1"
                    >
                      {FABRIC_FILTERS.map((cat) => {
                        const active = fabricFilter === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setFabricFilter(cat)}
                            className={`relative rounded-[7px] px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                              active ? "text-[#0c0c0c]" : "text-white/60 hover:text-white"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="fabric-filter-pill"
                                transition={{ type: "spring", stiffness: 460, damping: 32 }}
                                className="absolute inset-0 rounded-[7px] bg-[#eab308]"
                              />
                            )}
                            <span className="relative z-10">{cat}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {filteredFabrics.map((fabric) => {
                      const active = selectedFabricId === fabric.id;
                      return (
                        <motion.button
                          key={fabric.id}
                          type="button"
                          whileTap={reduced ? undefined : { scale: 0.98 }}
                          onClick={() => setSelectedFabricId(fabric.id)}
                          className={`flex items-center gap-3.5 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                            active
                              ? "border-[#eab308] bg-[#eab308]/[0.07]"
                              : "border-white/[0.08] bg-[#101010] hover:border-white/20"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="size-11 flex-none rounded-full border border-white/15"
                            style={{ background: fabric.swatch }}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-white">
                              {fabric.name}
                            </p>
                            <p className="truncate text-xs text-white/50">{fabric.detail}</p>
                            <p className="mt-1 font-mono text-xs tabular-nums text-[#eab308]">
                              {service === "buy-fabric" ? `+$${fabric.price}` : "Included"}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-lg font-medium tracking-[-0.01em] text-white">
                    Review bespoke order
                  </h3>

                  <dl className="mt-5 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#101010] px-5 text-sm">
                    <div className="flex items-center justify-between py-3.5">
                      <dt className="text-white/55">Service</dt>
                      <dd className="font-medium text-white">
                        {service === "bring-fabric" ? "Bring Your Fabric" : "Studio Fabric + Tailoring"}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-3.5">
                      <dt className="text-white/55">Fabric</dt>
                      <dd className="font-medium text-white">
                        {service === "buy-fabric" ? `${selectedFabric.name} ($${selectedFabric.price})` : "Client supplied"}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-3.5">
                      <dt className="text-white/55">Measurements</dt>
                      <dd className="font-mono text-xs tabular-nums text-white">
                        B {measurements.bust} · W {measurements.waist} · H {measurements.hips} {measureUnit}
                        {measurements.shoulder ? ` · Sh ${measurements.shoulder}` : ""}
                        {measurements.arm ? ` · Arm ${measurements.arm}` : ""}
                      </dd>
                    </div>
                    {instructions.trim() && (
                      <div className="flex items-start justify-between gap-4 py-3.5">
                        <dt className="text-white/55">Notes</dt>
                        <dd className="max-w-[34ch] text-right text-white/85">{instructions}</dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between py-4">
                      <dt className="font-medium text-white">Total</dt>
                      <dd className="text-lg font-semibold tabular-nums text-[#eab308]">
                        ${total.toFixed(2)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setDelivery("pickup")}
                      className={`flex min-h-[44px] items-center gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                        delivery === "pickup"
                          ? "border-[#eab308] bg-[#eab308]/[0.07]"
                          : "border-white/[0.08] bg-[#101010] hover:border-white/20"
                      }`}
                    >
                      <Home className="size-4 flex-none text-[#eab308]" strokeWidth={1.5} />
                      <div>
                        <p className="text-sm font-medium text-white">Home Pickup</p>
                        <p className="text-xs text-white/50">Tailor collects fabric at your door</p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDelivery("store")}
                      className={`flex min-h-[44px] items-center gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                        delivery === "store"
                          ? "border-[#eab308] bg-[#eab308]/[0.07]"
                          : "border-white/[0.08] bg-[#101010] hover:border-white/20"
                      }`}
                    >
                      <Store className="size-4 flex-none text-[#eab308]" strokeWidth={1.5} />
                      <div>
                        <p className="text-sm font-medium text-white">Visit Atelier</p>
                        <p className="text-xs text-white/50">Drop off at Jaipur or New Delhi studio</p>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Wizard Navigation */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
              {step > 1 ? (
                <motion.button
                  type="button"
                  whileTap={reduced ? undefined : { scale: 0.98 }}
                  onClick={handlePrev}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
                >
                  <ArrowLeft className="size-4" strokeWidth={1.5} />
                  Back
                </motion.button>
              ) : (
                <span className="text-xs text-white/40">Step 1 of 4</span>
              )}

              {step < 4 ? (
                <motion.button
                  type="button"
                  whileTap={reduced ? undefined : { scale: 0.98 }}
                  onClick={handleNext}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#eab308] px-5 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors hover:bg-[#facc15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                >
                  {step === 1
                    ? "Next: Measurements"
                    : step === 2
                      ? "Next: Fabric"
                      : "Review Order"}
                  <ArrowRight className="size-4" strokeWidth={1.5} />
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileTap={reduced ? undefined : { scale: 0.98 }}
                  onClick={handleAddBespokeToBag}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#eab308] px-6 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors hover:bg-[#facc15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="size-4" strokeWidth={2} />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      Add Bespoke Order to Bag
                      <ArrowRight className="size-4" strokeWidth={1.5} />
                    </>
                  )}
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
