import Link from "next/link";
import { LayoutDashboard } from "lucide-react";

export const metadata = { title: "404 — Page Not Found | 3D Bharat" };

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow-brand">
        <LayoutDashboard size={28} />
      </div>
      <div>
        <p className="text-6xl font-bold tracking-tight text-slate-900 dark:text-white">404</p>
        <p className="mt-2 text-lg font-semibold text-slate-700 dark:text-slate-200">Page not found</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Link
        href="/"
        className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-glow-brand transition hover:bg-brand-700"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
