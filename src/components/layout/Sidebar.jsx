import { NavLink } from 'react-router-dom';
import { FaChartLine, FaUserGraduate, FaLaptopCode, FaBook, FaBriefcase, FaFileAlt, FaMedal, FaCheckCircle, FaUserTie } from 'react-icons/fa';

const items = [
  { label: 'Dashboard', to: '/student/dashboard', icon: FaChartLine },
  { label: 'Profile', to: '/student/profile', icon: FaUserGraduate },
  { label: 'Academics', to: '/student/academic', icon: FaBook },
  { label: 'Career Goals', to: '/student/career', icon: FaBriefcase },
  { label: 'Coding', to: '/student/coding', icon: FaLaptopCode },
  { label: 'Projects', to: '/student/projects', icon: FaFileAlt },
  { label: 'Certifications', to: '/student/certifications', icon: FaMedal },
  { label: 'Placement', to: '/student/placement', icon: FaCheckCircle },
  { label: 'Coordinators', to: '/coordinator/dashboard', icon: FaUserTie },
];

function Sidebar() {
  return (
    <aside className="hidden w-80 shrink-0 lg:block">
      <div className="sticky top-24 space-y-4 rounded-3xl border border-slate-800/70 bg-slate-950/90 p-5 shadow-glass backdrop-blur-xl">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Student Hub</p>
          <h2 className="text-xl font-semibold text-slate-100">Quick Navigation</h2>
        </div>
        <nav className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm transition ${
                    isActive ? 'bg-cyan-500 text-slate-950 shadow-glass' : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                  }`
                }>
                <Icon />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
