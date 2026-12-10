export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5">
      <div className="h-3 w-24 rounded bg-[var(--surface-raised)]" />
      <div className="mt-3 h-8 w-16 rounded bg-[var(--surface-raised)]" />
      <div className="mt-2 h-3 w-32 rounded bg-[var(--surface-raised)]" />
    </div>
  );
}

export function SkeletonTable({ rows = 4 }) {
  return (
    <div className="animate-pulse space-y-3 p-5">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-16 rounded-[10px] bg-[var(--surface-raised)]" />
      ))}
    </div>
  );
}
