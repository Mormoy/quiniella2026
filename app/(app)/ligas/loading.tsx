import { Skeleton } from "@/components/ui/skeleton";

export default function LigasLoading() {
  return (
    <div className="container-app space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-12 w-48" />
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-12 w-36 rounded-lg" />
        <Skeleton className="h-12 w-44 rounded-lg" />
      </div>
      <Skeleton className="h-20 rounded-2xl" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-52 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
