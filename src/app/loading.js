import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-[108px] w-full rounded-xl2" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-[108px] w-full rounded-xl2" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Skeleton className="h-[308px] w-full rounded-xl2" />
        <Skeleton className="h-[308px] w-full rounded-xl2" />
      </div>
      <Skeleton className="h-[308px] w-full rounded-xl2" />
    </div>
  );
}
