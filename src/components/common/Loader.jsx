function Loader() {
  return (
    <div className="flex min-h-[240px] items-center justify-center rounded-3xl border border-slate-700/80 bg-slate-950/80 p-10 text-slate-300 shadow-glass backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="h-4 w-4 animate-pulse rounded-full bg-cyan-400" />
        <div className="space-y-2">
          <p className="text-sm font-medium">Loading portfolio data</p>
          <p className="text-xs text-slate-500">Please wait while the dashboard updates.</p>
        </div>
      </div>
    </div>
  );
}

export default Loader;
