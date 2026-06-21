function DashboardCard({ icon, label, value, tone }) {
  return (
    <div className="rounded-3xl border border-slate-700/80 bg-slate-950/85 p-6 shadow-glass backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div className="rounded-2xl bg-slate-900/80 p-4 text-cyan-300">{icon}</div>
        <div className={`rounded-full px-3 py-1 text-xs font-semibold ${tone}`}>{label}</div>
      </div>
      <p className="mt-6 text-4xl font-semibold text-slate-100">{value}</p>
    </div>
  );
}

export default DashboardCard;
