"use client";
import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    // In production you'd send this to an error-tracking service
    console.error("Unhandled error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-rose-50 dark:bg-rose-500/10">
        <AlertTriangle size={30} className="text-rose-500" />
      </div>
      <div>
        <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">Something went wrong</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          An unexpected error occurred. Please try again.
        </p>
        {process.env.NODE_ENV === "development" && (
          <p className="mt-2 rounded-lg bg-slate-100 px-3 py-2 text-left font-mono text-xs text-rose-600 dark:bg-white/5 dark:text-rose-400">
            {error?.message}
          </p>
        )}
      </div>
      <button
        onClick={reset}
        className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
      >
        <RotateCcw size={14} /> Try Again
      </button>
    </div>
  );
}
