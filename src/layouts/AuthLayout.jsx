import { Outlet, Link } from 'react-router-dom';

function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(99,102,241,0.16),_transparent_32%),#020617] px-4 py-10">
      <div className="w-full max-w-5xl overflow-hidden rounded-[2.5rem] border border-slate-700/80 bg-slate-950/85 shadow-glass backdrop-blur-xl sm:flex sm:items-center">
        <div className="hidden w-1/2 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.20),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.17),transparent_30%)] p-12 text-slate-100 sm:block">
          <div className="rounded-3xl border border-slate-700/70 bg-slate-900/80 p-8 shadow-glass">
            <h2 className="text-3xl font-semibold">Welcome to your student portfolio</h2>
            <p className="mt-4 text-sm text-slate-300">Track academic progress, prepare placement-ready resumes, and collaborate with coordinators in a polished dashboard experience.</p>
            <div className="mt-8 space-y-3 text-sm text-slate-300">
              <p>• Track achievements and certifications</p>
              <p>• Manage academic records and projects</p>
              <p>• View analytics and placement status</p>
            </div>
          </div>
        </div>
        <div className="w-full px-6 py-10 sm:w-1/2 sm:px-10">
          <div className="mx-auto max-w-md">
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-semibold text-slate-100">Student Portfolio System</h1>
              <p className="mt-3 text-sm text-slate-400">Secure login and signup to begin managing your academic journey.</p>
            </div>
            <Outlet />
            <div className="mt-6 text-center text-sm text-slate-500">
              <p>
                New user? <Link to="/signup" className="text-cyan-400 transition hover:text-cyan-300">Create an account</Link>
              </p>
              <p className="mt-2">
                Already registered? <Link to="/login" className="text-cyan-400 transition hover:text-cyan-300">Sign in</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
