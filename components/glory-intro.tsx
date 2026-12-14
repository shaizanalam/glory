"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

const INTRO_IMAGES = [
  "/rail/saree-maroon.jpg",
  "/rail/lehenga-emerald.jpg",
  "/rail/anarkali-rust.jpg",
  "/rail/kurta-navy.jpg",
  "/rail/saree-blush.jpg",
  "/rail/saree-ivory.jpg",
  "/bestsellers/look-1.png",
  "/bestsellers/look-2.png",
  "/hero-portrait.jpg",
];

// Persists across client-side route transitions (e.g. /store -> /) while still
// playing on every fresh load or browser refresh of the home page.
let hasPlayedInSession = false;

export default function GloryIntro() {
  const [mounted, setMounted] = useState(!hasPlayedInSession);
  const [exiting, setExiting] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [settled, setSettled] = useState(false);
  const touchStartY = useRef<number | null>(null);
  const hasTriggeredExit = useRef(false);

  const triggerExit = useCallback(() => {
    if (hasTriggeredExit.current) return;
    hasTriggeredExit.current = true;
    hasPlayedInSession = true;
    setExiting(true);

    window.setTimeout(() => {
      setMounted(false);
    }, 900);
  }, []);

  // Rapid lookbook image cycling that decelerates and settles
  useEffect(() => {
    if (!mounted) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setActiveIdx(INTRO_IMAGES.length - 1);
      setSettled(true);
      return;
    }

    let step = 0;
    const totalSteps = INTRO_IMAGES.length * 2 - 1;
    let timerId: number;

    const tick = () => {
      step += 1;
      setActiveIdx(step % INTRO_IMAGES.length);

      if (step >= totalSteps) {
        setActiveIdx(INTRO_IMAGES.length - 1);
        setSettled(true);
        return;
      }

      // Start crisp (~95ms) and ease slower toward the final frame
      const progress = step / totalSteps;
      const delay = Math.round(95 + progress * progress * 165);
      timerId = window.setTimeout(tick, delay);
    };

    timerId = window.setTimeout(tick, 140);
    return () => window.clearTimeout(timerId);
  }, [mounted]);

  // Lock page scroll while intro is active and listen for scroll/swipe/key to enter
  useEffect(() => {
    if (!mounted) return;

    const prevOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 8) {
        triggerExit();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY.current;
      if (touchStartY.current - currentY > 24) {
        triggerExit();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === " " ||
        e.key === "Enter" ||
        e.key === "Escape"
      ) {
        e.preventDefault();
        triggerExit();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mounted, triggerExit]);

  if (!mounted) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Glory Boutique Intro"
      className={`fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#efe8e2] text-[#171717] transition-transform duration-[850ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-6 sm:px-10 lg:px-14">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#171717]/50">
          Glory Atelier · 2026
        </span>

        <button
          type="button"
          onClick={triggerExit}
          className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#171717]/80 transition-colors hover:text-[#d91e18]"
        >
          <span>Skip intro</span>
          <ArrowUp
            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={1.8}
          />
        </button>
      </div>

      {/* Centerpiece: GLORY Wordmark + Cycling Lookbook Frame */}
      <div className="relative flex flex-1 items-center justify-center px-4 select-none">
        <div
          className={`relative flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            exiting ? "-translate-y-10 scale-[0.96] opacity-0" : "translate-y-0 scale-100 opacity-100"
          }`}
        >
          {/* Wordmark */}
          <div className="relative flex items-start">
            <h1
              className="text-[clamp(4.4rem,16.5vw,14.5rem)] font-black leading-[0.86] tracking-[-0.045em] text-[#e11d18]"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              GLORY
            </h1>
            <span className="ml-1 mt-1 font-mono text-[clamp(0.7rem,1.2vw,1rem)] font-semibold tracking-tight text-[#e11d18] sm:ml-2 sm:mt-2">
              (01)
            </span>
          </div>

          {/* Center Lookbook Card */}
          <div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden border-[3px] border-[#e6dfd8] bg-[#dad2ca] shadow-[0_18px_45px_rgba(23,23,23,0.14)] transition-all duration-500 ease-out ${
              settled ? "scale-100" : "scale-[1.03]"
            } h-[clamp(5.2rem,14vw,12rem)] w-[clamp(4.4rem,11.5vw,9.8rem)]`}
          >
            {INTRO_IMAGES.map((src, index) => (
              <img
                key={src}
                src={src}
                alt=""
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-100 ${
                  index === activeIdx ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Prompt */}
      <div className="flex items-center justify-center pb-8 sm:pb-10">
        <button
          type="button"
          onClick={triggerExit}
          className={`group inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#171717]/75 transition-all duration-500 hover:text-[#171717] ${
            exiting ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          <span>Scroll to enter</span>
          <ArrowDown
            className="size-3.5 animate-bounce"
            strokeWidth={1.8}
          />
        </button>
      </div>
    </div>
  );
}
