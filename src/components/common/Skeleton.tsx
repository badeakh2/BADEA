export default function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-navy-100/70 ${className}`} aria-hidden="true" />;
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-4 shadow-card">
      <Skeleton className="mb-4 h-44 w-full" />
      <Skeleton className="mb-2 h-4 w-1/3" />
      <Skeleton className="mb-3 h-5 w-4/5" />
      <Skeleton className="h-3 w-full" />
    </div>
  );
}
