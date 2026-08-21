import clsx from "clsx";

export function Skeleton({ className }) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-md bg-slate-200/70 dark:bg-white/[0.06]",
        className
      )}
    >
      <div
        className="absolute inset-0 animate-shimmer bg-shimmer dark:bg-shimmer-dark"
        style={{ backgroundSize: "200% 100%" }}
      />
    </div>
  );
}
