"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { animate, stagger } from "animejs";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LogOut, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/store-provider";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const { user, login, logout, cartCount, wishlist, setCartOpen } = useStore();

  const [mode, setMode] = React.useState<"signin" | "signup">("signin");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPass, setShowPass] = React.useState(false);
  const [error, setError] = React.useState("");
  const reduced = useReducedMotion();
  const formRef = React.useRef<HTMLFormElement | null>(null);

  React.useEffect(() => {
    if (reduced || !formRef.current) return;
    animate(formRef.current.querySelectorAll(".login-field"), {
      opacity: [0, 1],
      translateY: [12, 0],
      duration: 480,
      delay: stagger(60),
      ease: "outExpo",
    });
  }, [mode, reduced]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setError("Enter a valid email address");
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }
    const cleanName =
      mode === "signup" && name.trim()
        ? name.trim()
        : cleanEmail
            .split("@")[0]
            .replace(/[._-]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
    setError("");
    login({ name: cleanName, email: cleanEmail });
    router.push(redirect);
  };

  if (user) {
    return (
      <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#141414] p-6 sm:p-8">
        <p className="text-xs font-medium text-[#eab308]">Atelier Member</p>
        <h1 className="mt-2 font-[var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-white text-balance">
          {user.name}
        </h1>
        <p className="mt-1 text-sm text-white/60">{user.email}</p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/[0.08] bg-[#1a1a1a] p-4">
            <p className="text-xs text-white/50">Bag items</p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-white">{cartCount}</p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-[#1a1a1a] p-4">
            <p className="text-xs text-white/50">Saved looks</p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-white">{wishlist.length}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/store"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#eab308] px-5 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors hover:bg-[#facc15] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
          >
            Continue to Store
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-white/15 bg-transparent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.04] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            Open Bag (<span className="tabular-nums">{cartCount}</span>)
          </button>

          <button
            type="button"
            onClick={logout}
            className="mt-1 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] px-4 py-2 text-sm text-white/60 transition-colors hover:bg-white/[0.04] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.5} />
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#141414] p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-medium text-[#eab308]">Glory Atelier</p>
        <div
          role="tablist"
          aria-label="Account mode"
          className="inline-flex rounded-[10px] border border-white/[0.08] bg-[#0e0e0e] p-1"
        >
          {(["signin", "signup"] as const).map((tab) => {
            const active = mode === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setMode(tab);
                  setError("");
                }}
                className={`relative rounded-[7px] px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] ${
                  active ? "text-white" : "text-white/55 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="login-mode-pill"
                    transition={{ type: "spring", stiffness: 480, damping: 34 }}
                    className="absolute inset-0 rounded-[7px] bg-[#1e1e1e]"
                  />
                )}
                <span className="relative z-10">{tab === "signin" ? "Sign in" : "Create account"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
        >
          <h1 className="mt-5 font-[var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-white text-balance">
            {mode === "signin" ? "Sign in to your account" : "Create an atelier account"}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-white/60">
            {mode === "signin"
              ? "Access saved pieces, bag sync, and faster checkout."
              : "Save your measurements, wishlist, and order history."}
          </p>
        </motion.div>
      </AnimatePresence>

      <form ref={formRef} onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        {mode === "signup" && (
          <div className="login-field">
            <label htmlFor="login-name" className="block text-xs font-medium text-white/75">
              Full name
            </label>
            <input
              id="login-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aanya Sharma"
              className="mt-1.5 min-h-[44px] w-full rounded-[10px] border border-white/10 bg-[#0d0d0d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#eab308] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]/40"
            />
          </div>
        )}

        <div className="login-field">
          <label htmlFor="login-email" className="block text-xs font-medium text-white/75">
            Email address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 min-h-[44px] w-full rounded-[10px] border border-white/10 bg-[#0d0d0d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#eab308] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]/40"
          />
        </div>

        <div className="login-field">
          <label htmlFor="login-password" className="block text-xs font-medium text-white/75">
            Password
          </label>
          <div className="relative mt-1.5">
            <input
              id="login-password"
              type={showPass ? "text" : "password"}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="min-h-[44px] w-full rounded-[10px] border border-white/10 bg-[#0d0d0d] px-3.5 py-2.5 pr-11 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#eab308] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]/40"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? "Hide password" : "Show password"}
              className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
            >
              {showPass ? (
                <EyeOff className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Eye className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="rounded-[10px] border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
            {error}
          </p>
        )}

        <motion.button
          type="submit"
          whileTap={reduced ? undefined : { scale: 0.98 }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
          className="login-field inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#eab308] px-5 py-2.5 text-sm font-medium text-[#0c0c0c] transition-colors hover:bg-[#facc15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
        >
          {mode === "signin" ? "Sign in" : "Create account"}
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </motion.button>
      </form>
    </motion.div>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <div className="mx-auto flex min-h-screen max-w-[1360px] flex-col px-6 py-8 md:px-10">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-2 text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Back to Glory
          </Link>
          <Link
            href="/"
            className="font-[var(--font-display)] text-lg font-extrabold tracking-[-0.03em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] rounded-md px-1"
          >
            glory.
          </Link>
        </header>

        <div className="my-auto grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-14">
          <aside className="hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:rounded-2xl lg:border lg:border-white/[0.08] lg:bg-[#111111] lg:p-8">
            <div>
              <p className="text-xs font-medium text-[#eab308]">Jaipur & New Delhi</p>
              <h2 className="mt-3 font-[var(--font-display)] text-2xl font-medium tracking-[-0.02em] leading-[1.2] text-white text-balance">
                Handloom silks and festive tailoring, kept in small runs
              </h2>
              <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-white/60">
                Sign in to sync your bag across sessions, keep favourite silhouettes, and move through checkout without re-entering delivery details.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-white/[0.06] bg-[#161616] pt-6 px-6">
              <img
                src="/bestsellers/look-1.png"
                alt="Crimson Bridal Lehenga"
                className="mx-auto h-[320px] w-auto object-contain object-bottom"
              />
            </div>
          </aside>

          <section className="flex justify-center lg:col-span-7 lg:justify-end">
            <React.Suspense fallback={<div className="text-sm text-white/50">Loading account</div>}>
              <LoginForm />
            </React.Suspense>
          </section>
        </div>
      </div>
    </main>
  );
}
