import clsx from "clsx";
import Tilt3D from "./Tilt3D";

export function Card({ className, children, ...props }) {
  return (
    <div
      className={clsx(
        "relative rounded-xl2 border border-slate-200/70 bg-white/80 shadow-card shadow-inner-glass backdrop-blur-xl transition-shadow duration-300",
        "dark:border-white/[0.06] dark:bg-ink-800/70 dark:shadow-card-dark dark:shadow-inner-glass-dark",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, icon: Icon, tone = "brand" }) {
  const TONE_CHIP = {
    brand: "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-300",
    gold: "bg-gold-50 text-gold-700 dark:bg-gold-400/10 dark:text-gold-300",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    rose: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
  };
  return (
    <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/[0.06]">
      <div className="flex items-start gap-3">
        {Icon && (
          <div className={clsx("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", TONE_CHIP[tone])}>
            <Icon size={16} />
          </div>
        )}
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-slate-800 dark:text-slate-100">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

export function CardBody({ className, children }) {
  return <div className={clsx("px-5 py-4", className)}>{children}</div>;
}

/**
 * A Card wrapped in the pointer-tracked 3D tilt effect — the signature
 * interaction of the "3D Bharat" surface. Use for cards the investor
 * actively scans/compares (summary tiles, deal cards), not dense data tables.
 */
export function TiltCard({ className, children, tiltMax, glow, ...props }) {
  return (
    <Tilt3D max={tiltMax} className="h-full">
      <Card
        className={clsx(
          "h-full transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5",
          glow === "brand" && "hover:shadow-glow-brand",
          glow === "gold" && "hover:shadow-glow-gold",
          glow === "emerald" && "hover:shadow-glow-emerald",
          glow === "rose" && "hover:shadow-[0_0_0_1px_rgba(244,63,94,0.25),0_12px_36px_-8px_rgba(244,63,94,0.4)]",
          !glow && "hover:shadow-elevated dark:hover:shadow-elevated-dark",
          className
        )}
        {...props}
      >
        {children}
      </Card>
    </Tilt3D>
  );
}
