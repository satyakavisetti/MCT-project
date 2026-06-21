import { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService.js';
import Loader from '../../components/common/Loader.jsx';

function Profile() {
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
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-slate-100">Profile Overview</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <h3 className="text-lg font-semibold text-slate-100">Personal information</h3>
            <div className="mt-5 space-y-4 text-slate-300">
              <p><span className="font-semibold text-slate-100">Name:</span> {profile.name}</p>
              <p><span className="font-semibold text-slate-100">Email:</span> {profile.email}</p>
              <p><span className="font-semibold text-slate-100">College:</span> {profile.college}</p>
              <p><span className="font-semibold text-slate-100">Field:</span> {profile.field}</p>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
            <h3 className="text-lg font-semibold text-slate-100">Profile completion</h3>
            <p className="mt-5 text-4xl font-semibold text-cyan-300">{profile.profileCompletion}%</p>
            <p className="mt-3 text-sm text-slate-400">Keep your academic, resume, and project sections updated for stronger placement eligibility.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
