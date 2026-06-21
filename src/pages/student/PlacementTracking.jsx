import { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService.js';
import Loader from '../../components/common/Loader.jsx';

function PlacementTracking() {
  const [placement, setPlacement] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getPlacementTracking().then((data) => {
      setPlacement(data);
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
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Placement tracking</p>
            <h2 className="text-2xl font-semibold text-slate-100">Placement journey</h2>
          </div>
          <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">Updated {placement.lastUpdate}</span>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Status</p>
            <p className="mt-4 text-4xl font-semibold text-cyan-300">{placement.status}</p>
          </div>
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Offers</p>
            <p className="mt-4 text-4xl font-semibold text-slate-100">{placement.offers}</p>
          </div>
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Last update</p>
            <p className="mt-4 text-3xl font-semibold text-slate-100">{placement.lastUpdate}</p>
          </div>
        </div>
        <div className="mt-8 rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6 text-slate-300">
          <p className="text-lg font-semibold text-slate-100">Next action</p>
          <p className="mt-3">Prepare for upcoming interviews, review past technical feedback, and update your resume with recent project details.</p>
        </div>
      </div>
    </div>
  );
}

export default PlacementTracking;
