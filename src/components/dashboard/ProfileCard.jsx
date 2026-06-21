function ProfileCard({ user }) {
  return (
    <div className="rounded-3xl border border-slate-700/80 bg-slate-950/80 p-6 shadow-glass backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-500 text-2xl text-slate-950">
          {user.name?.charAt(0) || 'S'}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-100">{user.name}</h3>
          <p className="text-sm text-slate-400">{user.role || 'Student'} • {user.email}</p>
        </div>
      </div>
      <div className="mt-6 space-y-3 text-sm text-slate-300">
        <p>Profile completion: <span className="font-semibold text-slate-100">{user.profileCompletion}%</span></p>
        <p>College: <span className="font-semibold text-slate-100">{user.college}</span></p>
        <p>Core field: <span className="font-semibold text-slate-100">{user.field}</span></p>
      </div>
    </div>
  );
}

export default ProfileCard;
