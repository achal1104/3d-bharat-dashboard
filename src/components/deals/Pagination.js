"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

export default function Pagination({ page, totalPages, onChange, total }) {
  if (totalPages <= 1) {
    return total > 0 ? (
      <p className="pt-2 text-xs text-slate-500 dark:text-slate-400">{total} deal{total !== 1 ? "s" : ""} found</p>
    ) : null;
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
      <p className="text-xs text-slate-500 dark:text-slate-400">{total} deals total</p>
      <div className="flex items-center gap-1">
        <button
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
          aria-label="Previous page"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 text-slate-500 transition hover:bg-slate-900/5 disabled:opacity-40 dark:border-white/10 dark:hover:bg-white/5"
        >
          <ChevronLeft size={14} />
        </button>
        {pages.map((p, idx) => (
          <span key={p} className="flex items-center">
            {idx > 0 && pages[idx - 1] !== p - 1 && <span className="px-1 text-slate-400">…</span>}
            <button
              onClick={() => onChange(p)}
              aria-label={`Page ${p}`}
              aria-current={p === page ? "page" : undefined}
              className={clsx(
                "flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-all duration-200",
                p === page
                  ? "bg-gradient-to-br from-brand-600 to-brand-500 text-white shadow-glow-brand"
                  : "border border-slate-200/80 text-slate-600 hover:bg-slate-900/5 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
              )}
            >
              {p}
            </button>
          </span>
        ))}
        <button
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
          aria-label="Next page"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 text-slate-500 transition hover:bg-slate-900/5 disabled:opacity-40 dark:border-white/10 dark:hover:bg-white/5"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
