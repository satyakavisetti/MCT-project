import { useEffect, useMemo, useState } from 'react';
import { FaBook, FaChartBar, FaStar, FaUserGraduate } from 'react-icons/fa';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { studentService } from '../../services/studentService.js';
import DashboardCard from '../../components/dashboard/DashboardCard.jsx';
import AnalyticsCard from '../../components/dashboard/AnalyticsCard.jsx';
import ProfileCard from '../../components/dashboard/ProfileCard.jsx';
import Loader from '../../components/common/Loader.jsx';
import analyticsData from '../../data/analytics.json';

function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getStudentProfile().then((data) => {
      setProfile(data);
      setLoading(false);
    });
  }, []);

  const cardData = useMemo(
    () => [
      { label: 'Academic Score', value: profile?.academics.cgpa || '9.2', tone: 'bg-emerald-500/15 text-emerald-300', icon: <FaBook size={20} /> },
      { label: 'Projects active', value: 5, tone: 'bg-cyan-500/15 text-cyan-300', icon: <FaChartBar size={20} /> },
      { label: 'Career goals', value: profile?.careerGoals.length || 3, tone: 'bg-violet-500/15 text-violet-300', icon: <FaStar size={20} /> },
      { label: 'Placement status', value: profile?.placementTracking.status || 'Interviewing', tone: 'bg-sky-500/15 text-sky-300', icon: <FaUserGraduate size={20} /> },
    ],
    [profile]
  );

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Welcome back</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-100">Student Dashboard</h1>
          </div>
          <div className="rounded-3xl bg-slate-900/80 px-5 py-3 text-sm text-slate-300">Portfolio overview and placement readiness summary</div>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-4">
        {cardData.map((card) => (
          <DashboardCard key={card.label} {...card} />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-100">Weekly progress</h2>
              <p className="mt-1 text-sm text-slate-400">Review project completion and placement activity across the month.</p>
            </div>
          </div>
          <div className="mt-8 h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="lineColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '1rem', border: '1px solid #334155' }} />
                <Area type="monotone" dataKey="projects" stroke="#38bdf8" fill="url(#lineColor)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <ProfileCard user={profile} />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <AnalyticsCard title="Progress accuracy" value="92%" delta="+8% compared to last month" />
        <AnalyticsCard title="Project completion" value="5 active" delta="2 new updates this week" />
        <AnalyticsCard title="Placement pipeline" value="2 offers" delta="Interview scheduling in progress" />
      </div>
    </div>
  );
}

export default Dashboard;
