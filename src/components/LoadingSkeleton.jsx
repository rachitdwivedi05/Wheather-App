export function LoadingSkeleton({ slowNetwork = false }) {
  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-12" role="status" aria-live="polite">
      <span className="sr-only">Loading weather dashboard</span>
      <div className="h-[420px] rounded-[2rem] bg-white/45 shadow-xl backdrop-blur-2xl skeleton-pulse dark:bg-white/10 lg:col-span-5" />
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-7">
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={index} className="h-36 rounded-[1.75rem] bg-white/45 shadow-xl backdrop-blur-2xl skeleton-pulse dark:bg-white/10" />
        ))}
      </div>
      {slowNetwork && (
        <p className="rounded-3xl border border-cyan-300/30 bg-cyan-50/70 px-5 py-4 text-sm font-bold text-cyan-800 shadow-lg backdrop-blur-2xl dark:bg-cyan-950/40 dark:text-cyan-100 lg:col-span-12">
          This is taking a little longer than usual. Keeping the connection warm...
        </p>
      )}
    </div>
  );
}
