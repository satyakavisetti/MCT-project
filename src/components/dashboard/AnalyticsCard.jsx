function AnalyticsCard({ title, value, delta }) {
  return (
    <div className="rounded-3xl border border-slate-700/80 bg-slate-950/80 p-6 shadow-glass backdrop-blur-xl">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{title}</p>
      <p className="mt-4 text-3xl font-semibold text-slate-100">{value}</p>
      <p className="mt-3 text-sm text-slate-400">{delta}</p>
    </div>
  );
}

export default AnalyticsCard;
