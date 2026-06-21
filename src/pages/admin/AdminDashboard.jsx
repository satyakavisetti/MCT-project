import { useMemo } from 'react';
import { FaChartLine, FaGraduationCap, FaUsers } from 'react-icons/fa';
import analyticsData from '../../data/analytics.json';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

function AdminDashboard() {
  const summary = useMemo(
    () => [
      { title: 'Active students', value: '1200', description: 'Tracked by programs this semester', icon: <FaUsers size={20} /> },
      { title: 'Placement readiness', value: '78%', description: 'Students ready for interviews', icon: <FaGraduationCap size={20} /> },
      { title: 'Coordinator outreach', value: '24', description: 'Active placement coordinators', icon: <FaChartLine size={20} /> },
    ],
    []
  );

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-slate-100">Admin Analytics</h2>
        <p className="mt-3 text-slate-400">Overview of student performance, coordinator activity and placement readiness.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {summary.map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
              <div className="flex items-center gap-3 text-slate-100">{item.icon}<span className="text-sm uppercase tracking-[0.24em] text-slate-500">{item.title}</span></div>
              <p className="mt-4 text-4xl font-semibold text-cyan-300">{item.value}</p>
              <p className="mt-3 text-sm text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <h3 className="text-xl font-semibold text-slate-100">Monthly engagement</h3>
        <div className="mt-6 h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analyticsData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '1rem', border: '1px solid #334155' }} />
              <Area type="monotone" dataKey="activities" stroke="#38bdf8" fill="url(#analyticsGradient)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
