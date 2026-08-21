"use client";
import { useCallback, useRef } from "react";
import clsx from "clsx";

/**
 * Wraps children in a pointer-tracked 3D tilt + glare effect.
 * Pure CSS-variable driven (no layout thrash): mousemove writes --rx/--ry/--gx/--gy
 * on the root node, which the .tilt-3d-inner / .tilt-glare rules in globals.css consume.
 */
export default function Tilt3D({ children, className, max = 8, glare = true, lift = true }) {
  const rootRef = useRef(null);
  const frame = useRef(null);

  const handleMove = useCallback(
    (e) => {
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const rotateY = (px - 0.5) * max * 2;
        const rotateX = -(py - 0.5) * max * 2;
        el.style.setProperty("--rx", `${rotateX}deg`);
        el.style.setProperty("--ry", `${rotateY}deg`);
        el.style.setProperty("--tz", lift ? "8px" : "0px");
        el.style.setProperty("--gx", `${px * 100}%`);
        el.style.setProperty("--gy", `${py * 100}%`);
      });
    },
    [max, lift]
  );

  const handleLeave = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
    el.style.setProperty("--tz", `0px`);
  }, []);

  return (
    <div
      ref={rootRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={clsx("tilt-3d group", className)}
    >
      <div className="tilt-3d-inner relative h-full">
        {children}
        {glare && (
          <div className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        )}
      </div>
    </div>
  );
}
