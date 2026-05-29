export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 h-24 animate-pulse rounded-lg bg-slate-200" />
      <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
        <div className="h-80 animate-pulse rounded-lg bg-slate-200" />
        <div className="grid gap-4 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-72 animate-pulse rounded-lg bg-slate-200" />
          ))}
        </div>
      </div>
    </main>
  );
}
