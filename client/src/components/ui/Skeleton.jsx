export function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`animate-pulse bg-gray-200 rounded-xl ${className}`} />;
}

export function RoadCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6 h-full flex flex-col">
      <div className="flex items-center flex-wrap gap-x-2 gap-y-1 mb-3">
        <Skeleton className="h-6 w-48 rounded-lg" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <Skeleton className="h-3 w-40 mb-4" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-3/4 rounded-md" />
      </div>
      <div className="mt-4 space-y-2 pt-3 border-t border-gray-100">
        <Skeleton className="h-4 w-2/3 rounded-md" />
        <Skeleton className="h-4 w-1/2 rounded-md" />
      </div>
    </div>
  );
}

export function GuideCardSkeleton({ compact = false }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-soft overflow-hidden h-full flex flex-col">
      <Skeleton className={`w-full rounded-none ${compact ? 'h-40' : 'h-48'}`} />
      <div className="p-5 flex-1 flex flex-col">
        <Skeleton className="h-6 w-32 mb-2" />
        <Skeleton className="h-4 w-24 mb-2" />
        <div className="flex gap-2 mb-3">
          <Skeleton className="h-5 w-14 rounded-md" />
          <Skeleton className="h-5 w-16 rounded-md" />
        </div>
        <Skeleton className="h-4 w-full rounded-md mb-1" />
        <Skeleton className="h-4 w-1/2 rounded-md mb-1" />
        <Skeleton className="h-6 w-28 mt-2" />
        <Skeleton className={`mt-4 h-11 ${compact ? 'w-full' : 'w-32'}`} />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen space-y-8">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-4 w-96" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <RoadCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
