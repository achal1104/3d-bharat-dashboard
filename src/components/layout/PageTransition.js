"use client";
import { usePathname } from "next/navigation";

/**
 * Route-level fade so switching tabs doesn't hard-cut between pages.
 * Keyed by pathname so React remounts (and replays the animation) on
 * every navigation without needing any extra state or a transition
 * library — same lightweight approach as the in-page tab fades.
 */
export default function PageTransition({ children }) {
  const pathname = usePathname();
  return (
    <div key={pathname} style={{ animation: "pageFadeIn 180ms ease both" }}>
      {children}
    </div>
  );
}
