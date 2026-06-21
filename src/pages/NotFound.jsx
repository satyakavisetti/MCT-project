import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-slate-100">
      <div className="max-w-xl rounded-[2rem] border border-slate-700/80 bg-slate-900/90 p-10 text-center shadow-glass backdrop-blur-xl">
        <h1 className="text-5xl font-semibold text-cyan-300">404</h1>
        <p className="mt-4 text-lg text-slate-300">The page you are looking for cannot be found.</p>
        <Link to="/" className="mt-6 inline-block rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Go home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
