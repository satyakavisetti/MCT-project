import { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService.js';
import Loader from '../../components/common/Loader.jsx';

function AcademicDetails() {
  const [academics, setAcademics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getAcademicDetails().then((data) => {
      setAcademics(data);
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
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Academic details</p>
            <h2 className="text-2xl font-semibold text-slate-100">Strong academic profile</h2>
          </div>
          <p className="text-sm text-slate-400">Review your latest scores and branch specialization.</p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">10th grade</p>
            <p className="mt-3 text-4xl font-semibold text-slate-100">{academics.tenth}</p>
          </div>
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">12th grade</p>
            <p className="mt-3 text-4xl font-semibold text-slate-100">{academics.twelfth}</p>
          </div>
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Current CGPA</p>
            <p className="mt-3 text-4xl font-semibold text-slate-100">{academics.cgpa}</p>
          </div>
        </div>
        <div className="mt-8 rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
          <h3 className="text-lg font-semibold text-slate-100">Specialization</h3>
          <p className="mt-3 text-slate-300">Branch: {academics.branch}</p>
          <p className="mt-2 text-slate-300">Focus area: {academics.specialization}</p>
        </div>
      </div>
    </div>
  );
}

export default AcademicDetails;
