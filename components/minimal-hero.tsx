"use client";

import * as React from "react";
import Link from "next/link";
import { animate, createTimeline, stagger } from "animejs";
import { AnimatePresence, motion } from "motion/react";
import { Facebook, Instagram, Linkedin, Menu, Search, ShoppingBag, Twitter, User, X } from "lucide-react";
import { useStore } from "@/components/store-provider";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "PRODUCT", href: "#rail" },
  { label: "STORE", href: "/store" },
  { label: "CUSTOM STITCHING", href: "/bespoke" },
  { label: "BESTSELLERS", href: "#bestsellers" },
  { label: "ABOUT US", href: "#about" },
];

const SOCIALS = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "Twitter", href: "#", icon: Twitter },
  { label: "LinkedIn", href: "#", icon: Linkedin },
];

export default function MinimalHero() {
  const { cartCount, user, setCartOpen, setSearchOpen } = useStore();
  const rootRef = React.useRef<HTMLElement | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tl = createTimeline({ defaults: { ease: "outExpo" } });
    tl.add(root.querySelectorAll(".hero-nav-item"), {
      opacity: [0, 1],
      translateY: [-10, 0],
      duration: 550,
      delay: stagger(45),
    })
      .add(
        root.querySelectorAll(".hero-halo"),
        {
          opacity: [0, 1],
          scale: [0.86, 1],
          duration: 850,
        },
        120,
      )
      .add(
        root.querySelectorAll(".hero-portrait"),
        {
          opacity: [0, 1],
          translateY: [36, 0],
          duration: 900,
        },
        180,
      )
      .add(
        root.querySelectorAll(".hero-title-word"),
        {
          opacity: [0, 1],
          translateY: [28, 0],
          duration: 700,
          delay: stagger(80),
        },
        240,
      )
      .add(
        root.querySelectorAll(".hero-copy"),
        {
          opacity: [0, 1],
          translateY: [16, 0],
          duration: 650,
        },
        360,
      )
      .add(
        root.querySelectorAll(".hero-footer-item"),
        {
          opacity: [0, 1],
          translateY: [10, 0],
          duration: 500,
          delay: stagger(40),
        },
        450,
      );

    const haloEl = root.querySelector(".hero-halo");
    const haloBreath = haloEl
      ? animate(haloEl, {
          scale: [1, 1.035],
          duration: 4200,
          alternate: true,
          loop: true,
          ease: "inOutSine",
          delay: 1100,
        })
      : null;

    return () => {
      tl.pause();
      haloBreath?.pause();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Hero"
      className="relative isolate flex min-h-svh w-full flex-col justify-between overflow-hidden bg-[#0b0b0b] text-white"
    >
      {/* Top Navigation */}
      <header className="relative z-20 flex items-center justify-between px-6 py-7 sm:px-10 lg:px-14">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-white transition-opacity hover:opacity-80 sm:text-2xl"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          glory.
        </Link>

        <div className="flex items-center gap-6 lg:gap-10">
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-10">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hero-nav-item text-[11px] font-medium tracking-[0.14em] text-white/75 transition-colors hover:text-white lg:text-xs"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 text-white/80 sm:gap-3.5">
            <motion.button
              type="button"
              aria-label="Search outfits"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              onClick={() => setSearchOpen(true)}
              className="hero-nav-item flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
            >
              <Search className="size-4" strokeWidth={1.7} />
            </motion.button>
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              className="hero-nav-item"
            >
              <Link
                href="/login"
                aria-label={user ? `Account: ${user.name}` : "Sign in"}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
              >
                <User className="size-4" strokeWidth={1.7} />
                <span className="hidden sm:inline">{user ? user.name.split(" ")[0] : "Login"}</span>
              </Link>
            </motion.div>
            <motion.button
              type="button"
              aria-label={`Bag (${cartCount})`}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              onClick={() => setCartOpen(true)}
              className="hero-nav-item relative flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
            >
              <ShoppingBag className="size-4" strokeWidth={1.7} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-[#eab308] text-[9px] font-bold text-[#0c0c0c] tabular-nums">
                  {cartCount}
                </span>
              )}
            </motion.button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="hero-nav-item flex size-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] md:hidden"
            >
              {mobileMenuOpen ? <X className="size-5" strokeWidth={1.6} /> : <Menu className="size-5" strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[76px] z-40 mx-4 rounded-2xl border border-white/10 bg-[#141414]/95 p-4 backdrop-blur-md md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-white/[0.08]">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[46px] items-center justify-between px-2 text-xs font-medium tracking-[0.14em] text-white/85 transition-colors hover:text-[#eab308]"
                >
                  <span>{item.label}</span>
                  <span className="text-white/30">→</span>
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Editorial Portrait Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-end justify-center overflow-hidden bg-[#0b0b0b]"
      >
        {/* Glowing golden-yellow circle behind her head & shoulders */}
        <div className="hero-halo absolute left-1/2 top-[39%] size-[min(64vw,410px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eab308] shadow-[0_0_90px_rgba(234,179,8,0.26)] sm:size-[min(42vw,440px)]" />

        {/* High-res waist-up transparent cutout */}
        <img
          src="/hero-portrait.png"
          alt=""
          className="hero-portrait relative z-10 h-[76svh] w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] sm:h-[94svh]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/65 to-transparent md:hidden"
        />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 grid flex-1 grid-cols-1 items-end gap-6 px-6 pb-6 sm:px-10 md:grid-cols-12 md:items-center md:gap-8 md:pb-8 lg:px-14">
        {/* Left Copy Block */}
        <div className="hero-copy order-2 max-w-[260px] md:order-1 md:col-span-4 lg:max-w-[280px]">
          <p className="text-[13px] leading-relaxed text-white/80 sm:text-sm">
            Timeless silhouettes cut with restraint and crafted for everyday poise.
          </p>
          <motion.a
            href="#rail"
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 450, damping: 25 }}
            className="mt-4 inline-flex min-h-[36px] items-center border-b border-white/80 pb-0.5 text-[13px] font-medium text-white transition-colors hover:border-[#eab308] hover:text-[#eab308] md:mt-5"
          >
            Read More
          </motion.a>
        </div>

        {/* Center Spacer for Portrait */}
        <div className="hidden md:order-2 md:col-span-4 md:block" />

        {/* Right Massive Stacked Headline */}
        <div className="order-1 flex flex-col items-end justify-end text-right md:order-3 md:col-span-4 md:items-center md:justify-center md:text-center">
          <h1
            className="select-none text-[clamp(3rem,13vw,7.4rem)] font-black lowercase leading-[0.9] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            <span className="hero-title-word block">less</span>
            <span className="hero-title-word block">is</span>
            <span className="hero-title-word block">more.</span>
          </h1>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <footer className="relative z-20 flex items-center justify-between px-6 pb-7 pt-2 sm:px-10 lg:px-14">
        <div className="flex items-center gap-4 text-white/60">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <motion.a
              key={label}
              href={href}
              aria-label={label}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.92 }}
              className="hero-footer-item transition-colors hover:text-white"
            >
              <Icon className="size-4" strokeWidth={1.6} />
            </motion.a>
          ))}
        </div>

        <p className="hero-footer-item text-[11px] font-medium tracking-wide text-white/65 sm:text-xs">
          Glory Boutique · Studio
        </p>
      </footer>
    </section>
  );
}
