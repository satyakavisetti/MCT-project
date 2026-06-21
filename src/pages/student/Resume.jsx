import { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService.js';
import Loader from '../../components/common/Loader.jsx';

function Resume() {
  const [resume, setResume] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getStudentProfile().then((data) => {
      setResume(data.resume);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Resume builder</p>
            <h2 className="text-2xl font-semibold text-slate-100">Uploaded resume summary</h2>
          </div>
          <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">Editable profile summary</span>
        </div>
        <div className="mt-8 rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6 text-slate-200">
          <p>{resume}</p>
        </div>
      </div>
    </div>
  );
}

export default Resume;
