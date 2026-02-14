export default function LoadingProgramas() {
  return (
    <div className="space-y-4">
      <div className="h-10 w-1/2 animate-pulse rounded bg-slate-100" />
      <div className="h-36 animate-pulse rounded-xl bg-slate-100" />
      <div className="grid gap-4 md:grid-cols-2">
        {[1,2,3,4].map((item) => <div key={item} className="h-44 animate-pulse rounded-xl bg-slate-100" />)}
      </div>
    </div>
  );
}
