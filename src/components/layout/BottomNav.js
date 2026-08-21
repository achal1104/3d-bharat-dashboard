"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { LayoutDashboard, Search, Building2, Heart } from "lucide-react";

const LINKS = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/deals", label: "Explorer", icon: Search },
  { href: "/corporate", label: "Corporate", icon: Building2 },
  { href: "/my-investments", label: "Saved", icon: Heart },
];

/**
 * Mobile-only fixed bottom tab bar — the primary navigation surface below
 * the `md` breakpoint. Deliberately NOT a shrunk copy of the desktop pill
 * nav: thumb-reachable, safe-area aware (iOS home indicator), and each
 * target is a full 56px+ tall tap zone rather than a cramped dropdown row.
 * The top Navbar still shows the brand + theme toggle on mobile; this bar
 * owns primary route switching.
 */
export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-white/[0.06] dark:bg-ink-950/90 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <ul className="mx-auto flex max-w-7xl items-stretch justify-around">
        {LINKS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium transition-colors duration-150"
              >
                <span
                  className={clsx(
                    "flex h-8 w-11 items-center justify-center rounded-full transition-all duration-200",
                    active
                      ? "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow-brand"
                      : "text-slate-500 dark:text-slate-400"
                  )}
                >
                  <Icon size={18} />
                </span>
                <span className={active ? "text-brand-600 dark:text-brand-300" : "text-slate-500 dark:text-slate-400"}>
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
