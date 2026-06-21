import { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService.js';
import Loader from '../../components/common/Loader.jsx';

function CareerGoals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getCareerGoals().then((data) => {
      setGoals(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Career goals</p>
            <h2 className="text-2xl font-semibold text-slate-100">Define your growth path</h2>
          </div>
          <p className="text-sm text-slate-400">Set priorities and track your progress toward placement readiness.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {goals.map((goal, index) => (
            <div key={index} className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6 text-slate-300">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Goal {index + 1}</p>
              <p className="mt-4 text-lg font-semibold text-slate-100">{goal}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CareerGoals;
