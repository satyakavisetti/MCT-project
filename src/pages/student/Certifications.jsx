import { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService.js';
import Loader from '../../components/common/Loader.jsx';

function Certifications() {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getCertifications().then((data) => {
      setCertifications(data);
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
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Certifications</p>
            <h2 className="text-2xl font-semibold text-slate-100">Professional achievements</h2>
          </div>
          <p className="text-sm text-slate-400">Verified online and professional certifications.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {certifications.map((cert) => (
            <div key={cert.title} className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6 text-slate-300">
              <h3 className="text-lg font-semibold text-slate-100">{cert.title}</h3>
              <p className="mt-3 text-sm text-slate-400">Provider: {cert.provider}</p>
              <p className="mt-2 text-sm text-slate-400">Year completed: {cert.year}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Certifications;
