"use client";

import * as React from "react";
import Link from "next/link";
import { animate, stagger } from "animejs";
import { motion, useReducedMotion } from "motion/react";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const SOCIALS = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "Twitter", href: "#", icon: Twitter },
  { label: "LinkedIn", href: "#", icon: Linkedin },
];

const PILLARS = [
  {
    num: "01",
    title: "Handloom Heritage",
    body: "Woven Chanderi, Katan Banarasi silk, and hand-blocked cottons sourced directly from artisan clusters.",
  },
  {
    num: "02",
    title: "Small-Batch Craft",
    body: "Every zardozi neckline, gotapatti border, and mirror-work hem is finished in limited studio runs.",
  },
  {
    num: "03",
    title: "Tailored Ease",
    body: "Cut with breathable linings and balanced drape so festive silhouettes move as lightly as everyday wear.",
  },
];

export default function AtelierSection() {
  const reduced = useReducedMotion();
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const animatedRef = React.useRef(false);

  React.useEffect(() => {
    const el = listRef.current;
    if (!el || reduced || animatedRef.current) return;

    const rows = el.querySelectorAll(".atelier-row");
    const nums = el.querySelectorAll(".atelier-num");

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || animatedRef.current) return;
        animatedRef.current = true;
        io.disconnect();

        animate(rows, {
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 650,
          delay: stagger(100),
          ease: "outExpo",
        });

        animate(nums, {
          scale: [0.85, 1],
          opacity: [0, 1],
          duration: 500,
          delay: stagger(100, { start: 80 }),
          ease: "outBack",
        });
      },
      { threshold: 0.2 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <>
      <section
        id="about"
        aria-label="About Glory Boutique"
        className="border-t border-white/[0.08] bg-[#0c0c0c] px-6 py-20 text-white sm:px-10 lg:px-14"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium text-[#eab308]">The Atelier</p>
            <h2
              className="mt-2.5 text-3xl font-semibold tracking-[-0.02em] leading-[1.12] text-white text-balance sm:text-4xl"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              Crafted with restraint
            </h2>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-white/60">
              Every silhouette is cut in small studio runs from handloom weaves, finished for movement and quiet longevity.
            </p>
            <motion.div
              whileHover={reduced ? undefined : { scale: 1.02 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              className="mt-7 inline-block"
            >
              <Link
                href="/store"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#eab308] hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c0c]"
              >
                Visit the Store
              </Link>
            </motion.div>
          </motion.div>

          <div
            ref={listRef}
            className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7"
          >
            {PILLARS.map((item) => (
              <div
                key={item.num}
                className="atelier-row grid grid-cols-1 gap-2 py-6 sm:grid-cols-[48px_190px_1fr] sm:items-baseline sm:gap-6"
              >
                <span className="atelier-num inline-block font-mono text-xs tabular-nums text-[#eab308]">
                  {item.num}
                </span>
                <h3 className="text-base font-medium tracking-[-0.01em] text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/60">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <motion.footer
        initial={reduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 280, damping: 30 }}
        className="border-t border-white/[0.08] bg-[#0c0c0c] px-6 py-12 text-white sm:px-10 lg:px-14"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <Link
              href="/"
              className="rounded-md text-2xl font-extrabold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
              style={{ fontFamily: "var(--font-display), sans-serif" }}
            >
              glory.
            </Link>
            <p className="mt-2 max-w-[34ch] text-xs leading-relaxed text-white/60">
              Minimalist ethnic silhouettes crafted in small batches. Designed for everyday poise.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/65">
            <a href="#" className="rounded py-1 transition-colors hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]">Home</a>
            <a href="#rail" className="rounded py-1 transition-colors hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]">Variety</a>
            <Link href="/store" className="rounded py-1 transition-colors hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]">Store</Link>
            <a href="#bestsellers" className="rounded py-1 transition-colors hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]">Bestsellers</a>
            <Link href="/bespoke" className="rounded py-1 transition-colors hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]">Custom Stitching</Link>
            <Link href="/login" className="rounded py-1 transition-colors hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]">Login</Link>
          </nav>

          <div className="flex items-center gap-4 text-white/60">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                whileHover={reduced ? undefined : { y: -2 }}
                whileTap={reduced ? undefined : { scale: 0.92 }}
                className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:text-[#eab308] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
              >
                <Icon className="size-4" strokeWidth={1.5} />
              </motion.a>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl items-center justify-between border-t border-white/[0.08] pt-6 text-xs text-white/45">
          <span>© 2026 Glory Boutique</span>
          <span>Studio Edition</span>
        </div>
      </motion.footer>
    </>
  );
}
