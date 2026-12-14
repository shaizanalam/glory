"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type MeasureUnit = "in" | "cm";

export type MeasurePoint = {
  id: string;
  name: string;
  where: string;
  guide:
    | { type: "h"; y: number; x1: number; x2: number }
    | { type: "v"; x: number; y1: number; y2: number };
  how: string;
  tip: string;
  note: string;
  required?: boolean;
  placeholderIn: string;
};

export const MEASURE_POINTS: MeasurePoint[] = [
  {
    id: "height",
    name: "Height",
    where: "Floor to crown",
    guide: { type: "v", x: 36, y1: 22, y2: 748 },
    how: "Stand barefoot with your back against a wall, heels together. Mark the top of your head and measure down to the floor.",
    tip: "Look straight ahead with your chin level.",
    note: "Ask someone to help for an accurate mark.",
    placeholderIn: "65",
  },
  {
    id: "shoulder",
    name: "Shoulder",
    where: "Across the back",
    guide: { type: "h", y: 118, x1: 98, x2: 222 },
    how: "Measure across your back from the edge of one shoulder bone to the other.",
    tip: "Stand tall and let your shoulders drop naturally.",
    note: "Used for kurtas, blouses, and tailored jackets.",
    placeholderIn: "15.5",
  },
  {
    id: "bust",
    name: "Bust",
    where: "Fullest part of chest",
    guide: { type: "h", y: 170, x1: 122, x2: 198 },
    how: "Wrap the tape around the fullest part of your chest, keeping it level across your back.",
    tip: "Breathe normally and keep the tape snug, not tight.",
    note: "Wear the innerwear you plan to pair with the garment.",
    required: true,
    placeholderIn: "36",
  },
  {
    id: "underbust",
    name: "Underbust",
    where: "Just below the chest",
    guide: { type: "h", y: 202, x1: 131, x2: 189 },
    how: "Measure around your ribcage directly beneath the bust.",
    tip: "Keep the tape parallel to the floor.",
    note: "Helpful for fitted anarkalis and structured cholis.",
    placeholderIn: "30",
  },
  {
    id: "waist",
    name: "Waist",
    where: "Narrowest point",
    guide: { type: "h", y: 236, x1: 138, x2: 182 },
    how: "Find the narrowest part of your torso, usually just above the navel, and wrap the tape around it.",
    tip: "Bend sideways once; the natural crease marks your waist.",
    note: "Keep your posture relaxed without pulling in.",
    required: true,
    placeholderIn: "29",
  },
  {
    id: "hips",
    name: "Hips",
    where: "Fullest part of hips",
    guide: { type: "h", y: 298, x1: 116, x2: 204 },
    how: "Stand with your feet together and measure around the fullest part of your hips and seat.",
    tip: "Check in a mirror that the tape stays level all the way around.",
    note: "Usually about 8 in (20 cm) below the waist.",
    required: true,
    placeholderIn: "39",
  },
  {
    id: "thigh",
    name: "Thigh",
    where: "Upper leg, one side",
    guide: { type: "h", y: 400, x1: 163, x2: 196 },
    how: "Measure around the fullest part of one thigh, just below the hip crease.",
    tip: "Stand with your weight even on both feet.",
    note: "Matters most for straight-cut salwars and trousers.",
    placeholderIn: "22",
  },
  {
    id: "arm",
    name: "Arm length",
    where: "Shoulder to wrist",
    guide: { type: "v", x: 262, y1: 118, y2: 376 },
    how: "With your arm slightly bent, measure from the shoulder point, over the elbow, to the wrist bone.",
    tip: "Rest your hand lightly on your hip as you measure.",
    note: "Used for full and three-quarter sleeves.",
    placeholderIn: "22.5",
  },
  {
    id: "inseam",
    name: "Inseam",
    where: "Crotch to ankle",
    guide: { type: "v", x: 175, y1: 352, y2: 748 },
    how: "Measure along the inside of your leg from the crotch down to the ankle bone.",
    tip: "Measure a pair of trousers that fit you well if measuring alone.",
    note: "Used for churidars, palazzos, and trousers.",
    placeholderIn: "29.5",
  },
];

type Props = {
  unit: MeasureUnit;
  onUnitChange: (unit: MeasureUnit) => void;
  values: Record<string, string>;
  onValueChange: (id: string, value: string) => void;
};

export default function MeasuringGuide({
  unit,
  onUnitChange,
  values,
  onValueChange,
}: Props) {
  const [activeId, setActiveId] = React.useState<string>("bust");
  const reduced = useReducedMotion();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Interactive Line-Art Figure */}
        <div className="rounded-xl border border-white/[0.08] bg-[#101010] p-4 lg:sticky lg:top-6 lg:col-span-5">
          <svg
            viewBox="0 0 320 780"
            role="img"
            aria-label="Interactive figure with measurement points from height to inseam"
            className="mx-auto block h-auto max-h-[340px] w-full sm:max-h-[420px] lg:max-h-[520px]"
          >
            {/* Body silhouette */}
            <g
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <ellipse cx="160" cy="46" rx="17" ry="25" />
              <path d="M160 104 L160 352" strokeWidth="0.7" strokeDasharray="3 4" />
              <g id="glory-fig-half">
                <path d="M168 72 C168 90 170 98 172 104 C190 108 208 110 222 118" />
                <path d="M222 118 C230 160 236 210 240 262 C243 305 246 340 250 372 C254 382 256 392 254 398 C248 394 242 384 240 372 C236 330 230 300 226 268 C220 230 214 190 210 156" />
                <path d="M210 156 C204 168 198 176 194 190 C190 206 184 220 182 234 C182 252 200 276 204 298 C204 340 198 400 193 452 C189 490 187 510 187 526 C185 580 184 650 181 716 C181 728 184 738 192 747 L172 749 C170 730 168 700 168 688 C166 640 166 580 167 530 C167 470 164 400 160 352" />
                <path d="M204 300 L160 342" strokeWidth="0.7" strokeDasharray="3 4" />
              </g>
              <use href="#glory-fig-half" transform="translate(320 0) scale(-1 1)" />
            </g>

            {/* Interactive measurement overlays */}
            <g>
              {MEASURE_POINTS.map((m) => {
                const isActive = activeId === m.id;
                const val = values[m.id]?.trim();
                const g = m.guide;
                const strokeColor = isActive ? "#eab308" : "rgba(255,255,255,0.28)";

                return (
                  <g
                    key={m.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${m.name}: ${m.where}`}
                    onClick={() => setActiveId(m.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(m.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    {g.type === "h" ? (
                      <>
                        <rect
                          x={g.x1}
                          y={g.y - 9}
                          width={g.x2 - g.x1}
                          height={18}
                          fill={isActive ? "rgba(234,179,8,0.12)" : "transparent"}
                        />
                        <line
                          x1={g.x1}
                          x2={g.x2}
                          y1={g.y}
                          y2={g.y}
                          stroke={strokeColor}
                          strokeWidth={isActive ? 1.6 : 0.9}
                          strokeDasharray={isActive ? undefined : "2 4"}
                        />
                        <circle
                          cx={g.x1}
                          cy={g.y}
                          r={3.5}
                          fill={isActive ? "#eab308" : "#101010"}
                          stroke={strokeColor}
                          strokeWidth={1.1}
                        />
                        <circle
                          cx={g.x2}
                          cy={g.y}
                          r={3.5}
                          fill={isActive ? "#eab308" : "#101010"}
                          stroke={strokeColor}
                          strokeWidth={1.1}
                        />
                        {val && (
                          <text
                            x={m.id === "thigh" ? g.x2 + 8 : g.x1 - 8}
                            y={g.y + 4}
                            textAnchor={m.id === "thigh" ? "start" : "end"}
                            fill="#eab308"
                            fontSize="11"
                            fontFamily="var(--font-geist-mono), monospace"
                          >
                            {val} {unit}
                          </text>
                        )}
                        <rect
                          x={g.x1}
                          y={g.y - 12}
                          width={g.x2 - g.x1}
                          height={24}
                          fill="transparent"
                        />
                      </>
                    ) : (
                      <>
                        <rect
                          x={g.x - 9}
                          y={g.y1}
                          width={18}
                          height={g.y2 - g.y1}
                          fill={isActive ? "rgba(234,179,8,0.12)" : "transparent"}
                        />
                        <line
                          x1={g.x}
                          x2={g.x}
                          y1={g.y1}
                          y2={g.y2}
                          stroke={strokeColor}
                          strokeWidth={isActive ? 1.6 : 0.9}
                          strokeDasharray={isActive ? undefined : "2 4"}
                        />
                        <circle
                          cx={g.x}
                          cy={g.y1}
                          r={3.5}
                          fill={isActive ? "#eab308" : "#101010"}
                          stroke={strokeColor}
                          strokeWidth={1.1}
                        />
                        <circle
                          cx={g.x}
                          cy={g.y2}
                          r={3.5}
                          fill={isActive ? "#eab308" : "#101010"}
                          stroke={strokeColor}
                          strokeWidth={1.1}
                        />
                        {val && (
                          <text
                            x={g.x}
                            y={m.id === "inseam" ? g.y2 + 18 : g.y1 - 10}
                            textAnchor="middle"
                            fill="#eab308"
                            fontSize="11"
                            fontFamily="var(--font-geist-mono), monospace"
                          >
                            {val} {unit}
                          </text>
                        )}
                        <rect
                          x={g.x - 14}
                          y={g.y1}
                          width={28}
                          height={g.y2 - g.y1}
                          fill="transparent"
                        />
                      </>
                    )}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Right Accordion + Unit Toggle */}
        <div className="lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-white/50">Top to bottom · tap a point</span>
            <div
              role="group"
              aria-label="Measurement unit"
              className="inline-flex rounded-[10px] border border-white/[0.08] bg-[#0e0e0e] p-1"
            >
              {(["in", "cm"] as const).map((u) => {
                const pressed = unit === u;
                return (
                  <button
                    key={u}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => onUnitChange(u)}
                    className={`relative rounded-[7px] px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                      pressed ? "text-[#0c0c0c]" : "text-white/55 hover:text-white"
                    }`}
                  >
                    {pressed && (
                      <motion.span
                        layoutId="measure-unit-pill"
                        transition={{ type: "spring", stiffness: 460, damping: 32 }}
                        className="absolute inset-0 rounded-[7px] bg-[#eab308]"
                      />
                    )}
                    <span className="relative z-10">{u}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {MEASURE_POINTS.map((m) => {
              const isOpen = activeId === m.id;
              const val = values[m.id] ?? "";
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveId(m.id)}
                    className="flex min-h-[48px] w-full items-baseline justify-between gap-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
                  >
                    <span className="flex items-baseline gap-2">
                      <span
                        className={`text-base font-medium transition-colors ${
                          isOpen ? "text-[#eab308]" : "text-white"
                        }`}
                      >
                        {m.name}
                      </span>
                      {m.required && (
                        <span className="text-[11px] text-[#eab308]/80">*</span>
                      )}
                    </span>

                    <span className="flex items-baseline gap-3 text-right">
                      {val.trim() && (
                        <span className="font-mono text-xs tabular-nums text-[#eab308]">
                          {val} {unit}
                        </span>
                      )}
                      <span className="text-xs text-white/45">{m.where}</span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-2.5 pb-4 pt-1 text-sm">
                          <p className="max-w-[54ch] leading-relaxed text-white/75">{m.how}</p>
                          <p className="border-l-2 border-[#eab308] pl-3 text-xs leading-relaxed text-white/80">
                            {m.tip}
                          </p>
                          <p className="text-xs text-white/45">{m.note}</p>

                          <div className="flex items-center gap-3 pt-1">
                            <label
                              htmlFor={`measure-input-${m.id}`}
                              className="text-xs font-medium text-white/60"
                            >
                              Your measurement
                            </label>
                            <input
                              id={`measure-input-${m.id}`}
                              type="number"
                              inputMode="decimal"
                              step="0.5"
                              min="0"
                              value={val}
                              onChange={(e) => onValueChange(m.id, e.target.value)}
                              placeholder={
                                unit === "in"
                                  ? m.placeholderIn
                                  : String(Math.round(Number(m.placeholderIn) * 2.54))
                              }
                              className="min-h-[44px] w-28 rounded-[8px] border border-white/15 bg-[#0d0d0d] px-3 py-2 font-mono text-base tabular-nums text-white placeholder:text-white/25 focus:border-[#eab308] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]/40 sm:text-sm"
                            />
                            <span className="font-mono text-xs text-white/50">{unit}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Three concise tailoring tips */}
      <div className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-3">
        <div>
          <h4 className="text-xs font-medium text-white">Use a soft tape</h4>
          <p className="mt-1 text-xs leading-relaxed text-white/50">
            A flexible tailor&apos;s tape gives the truest numbers.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-medium text-white">Measure relaxed</h4>
          <p className="mt-1 text-xs leading-relaxed text-white/50">
            Measure over light, close-fitting layers with arms down.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-medium text-white">Between sizes?</h4>
          <p className="mt-1 text-xs leading-relaxed text-white/50">
            Measure twice and note your preference in instructions below.
          </p>
        </div>
      </div>
    </div>
  );
}
