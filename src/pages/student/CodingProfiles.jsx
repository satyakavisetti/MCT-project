import { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService.js';
import Loader from '../../components/common/Loader.jsx';

function CodingProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getCodingProfiles().then((data) => {
      setProfiles(data);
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
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Coding profiles</p>
            <h2 className="text-2xl font-semibold text-slate-100">Active technical platforms</h2>
          </div>
          <p className="text-sm text-slate-400">Track platform status and development progress across accounts.</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {profiles.map((profile) => (
            <div key={profile.platform} className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{profile.platform}</p>
              <h3 className="mt-4 text-xl font-semibold text-slate-100">{profile.handle}</h3>
              <p className="mt-3 text-sm text-slate-300">Status: {profile.progress}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CodingProfiles;
