"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import clsx from "clsx";
import { LayoutDashboard, Search, Building2, Heart, BugPlay } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { toggleSimulateErrors } from "@/store/slices/uiSlice";

const LINKS = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/deals", label: "Deal Explorer", icon: Search },
  { href: "/corporate", label: "Corporate", icon: Building2 },
  { href: "/my-investments", label: "My Investments", icon: Heart },
];

/**
 * Top bar: brand + desktop pill nav + secondary controls (simulate-errors
 * demo toggle, theme toggle). Primary route switching on mobile lives in
 * <BottomNav /> (fixed tab bar) instead of a hamburger dropdown that just
 * re-lists these same four links — a dropdown adds a tap-to-open step for
 * navigation someone will use constantly, a bottom tab bar doesn't.
 */
export default function Navbar() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const simulateErrors = useSelector((s) => s.ui.simulateErrors);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-white/[0.06] dark:bg-ink-950/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-ink-900 text-sm font-bold text-white shadow-glow-brand transition-transform duration-300 [transform-style:preserve-3d] group-hover:[transform:rotateY(20deg)_rotateX(-10deg)]">
            <span className="relative z-10">3D</span>
            <span className="absolute inset-0 rounded-xl bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-70" />
            <span className="absolute -inset-1 -z-10 rounded-xl bg-gold-400/40 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
          </div>
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            3D Bharat{" "}
            <span className="hidden font-normal text-slate-400 dark:text-slate-500 sm:inline">
              / Investor Dashboard
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-white/50 p-1 dark:border-white/[0.06] dark:bg-white/[0.03] md:flex">
          {LINKS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow-brand"
                    : "text-slate-600 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/5"
                )}
              >
                <Icon size={14} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(toggleSimulateErrors())}
            title="Demo: simulate ~35% API error rate to test the error-state UI"
            aria-label={simulateErrors ? "Simulated errors on. Tap to turn off." : "Simulate API errors"}
            aria-pressed={simulateErrors}
            className={clsx(
              "flex h-9 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-all duration-200 sm:px-3",
              simulateErrors
                ? "border-rose-300 bg-rose-50 text-rose-600 shadow-[0_0_0_1px_rgba(244,63,94,0.15)] dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-400"
                : "border-slate-200/70 text-slate-500 hover:bg-slate-900/5 dark:border-white/10 dark:hover:bg-white/5"
            )}
          >
            <BugPlay size={13} />
            <span className="hidden sm:inline">{simulateErrors ? "Errors: ON" : "Simulate Errors"}</span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
