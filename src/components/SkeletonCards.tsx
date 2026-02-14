export function SkeletonCards() {
  return <div className="grid gap-4 md:grid-cols-2">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-44 animate-pulse rounded-xl bg-slate-100" />)}</div>;
}
