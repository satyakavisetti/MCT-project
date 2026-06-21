import { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService.js';
import Loader from '../../components/common/Loader.jsx';

function PersonalDetails() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getStudentProfile().then((data) => {
      setProfile(data);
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
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Personal details</p>
            <h2 className="text-2xl font-semibold text-slate-100">Student information</h2>
          </div>
          <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">Last updated today</span>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <h3 className="text-lg font-semibold text-slate-100">Contact details</h3>
            <div className="mt-4 space-y-4 text-slate-300">
              <p><span className="font-semibold text-slate-100">Email:</span> {profile.email}</p>
              <p><span className="font-semibold text-slate-100">College:</span> {profile.college}</p>
              <p><span className="font-semibold text-slate-100">Field:</span> {profile.field}</p>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <h3 className="text-lg font-semibold text-slate-100">Summary</h3>
            <p className="mt-4 text-slate-300">Aditi is a dedicated computer science student building academic mastery and real-world systems with a focus on placement readiness.</p>
            <div className="mt-5 space-y-3 rounded-3xl border border-slate-700/70 bg-slate-950/70 p-4 text-sm text-slate-300">
              <p><span className="font-semibold text-slate-100">Status:</span> Active learner</p>
              <p><span className="font-semibold text-slate-100">Goal:</span> Internship and full-time placement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PersonalDetails;
