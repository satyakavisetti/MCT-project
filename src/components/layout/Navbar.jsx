import { Link, useLocation } from 'react-router-dom';
import { FaBell, FaUserCircle } from 'react-icons/fa';
import { useAuthContext } from '../../contexts/AuthContext.jsx';

const navItems = [
  { label: 'Dashboard', to: '/student/dashboard' },
  { label: 'Profile', to: '/student/profile' },
  { label: 'Projects', to: '/student/projects' },
  { label: 'Academic', to: '/student/academic' },
];

function Navbar() {
  const { logout, user } = useAuthContext();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-700/70 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-4 lg:px-6">
        <div className="flex items-center gap-3 text-slate-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800/70 shadow-glass">
            <span className="text-lg font-semibold text-cyan-300">SPS</span>
          </div>
          <div>
            <p className="text-sm text-slate-400">Student Portfolio System</p>
            <p className="text-base font-semibold text-slate-100">{user?.name || 'Student'}</p>
          </div>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-full px-4 py-2 text-sm transition ${location.pathname === item.to ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'}`}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button className="rounded-2xl border border-slate-700/60 bg-slate-900/80 px-3 py-2 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300">
            <FaBell />
          </button>
          <button className="flex items-center gap-2 rounded-2xl border border-slate-700/60 bg-slate-900/80 px-3 py-2 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300">
            <FaUserCircle />
            <span className="hidden text-sm md:inline">Account</span>
          </button>
          <button onClick={logout} className="rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
