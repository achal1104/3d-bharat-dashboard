import clsx from "clsx";

const TONES = {
  Low: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/10 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-400/20",
  Medium: "bg-gold-50 text-gold-700 ring-1 ring-inset ring-gold-500/20 dark:bg-gold-400/10 dark:text-gold-300 dark:ring-gold-400/20",
  High: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/10 dark:bg-rose-500/10 dark:text-rose-400 dark:ring-rose-400/20",
  Open: "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-600/10 dark:bg-brand-500/10 dark:text-brand-300 dark:ring-brand-400/20",
  "Closing Soon": "bg-gold-50 text-gold-700 ring-1 ring-inset ring-gold-500/20 dark:bg-gold-400/10 dark:text-gold-300 dark:ring-gold-400/20",
  Closed: "bg-slate-100 text-slate-500 ring-1 ring-inset ring-slate-500/10 dark:bg-slate-800 dark:text-slate-400 dark:ring-white/5",
  default: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-500/10 dark:bg-slate-800 dark:text-slate-300 dark:ring-white/5",
};

export function Badge({ tone, children, className }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        TONES[tone] || TONES.default,
        className
      )}
    >
      {children}
    </span>
  );
}
