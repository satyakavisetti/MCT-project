import { useEffect, useMemo, useState } from 'react';
import { FaDownload, FaFilter, FaSearch } from 'react-icons/fa';
import { coordinatorService } from '../../services/coordinatorService.js';
import SearchBar from '../../components/common/SearchBar.jsx';
import Table from '../../components/common/Table.jsx';
import Loader from '../../components/common/Loader.jsx';

function CoordinatorDashboard() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    coordinatorService.getStudents().then((data) => {
      setStudents(data);
      setFiltered(data);
      setLoading(false);
    });
  }, []);

  const handleSearch = async (event) => {
    const query = event.target.value;
    setSearch(query);
    const results = await coordinatorService.searchStudents(query);
    setFiltered(results.filter((student) => statusFilter === 'all' || student.placementTracking.status === statusFilter));
  };

  const handleFilter = async (event) => {
    const value = event.target.value;
    setStatusFilter(value);
    const results = await coordinatorService.filterByStatus(value);
    setFiltered(results.filter((student) => student.name.toLowerCase().includes(search.toLowerCase()) || student.email.toLowerCase().includes(search.toLowerCase()) || student.college.toLowerCase().includes(search.toLowerCase())));
  };

  const handleExport = () => {
    const csvHeader = ['Name,Email,College,Status,Offers'].join(',');
    const csvRows = filtered.map((student) => `${student.name},${student.email},${student.college},${student.placementTracking.status},${student.placementTracking.offers}`);
    const blob = new Blob([csvHeader + '\n' + csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'students.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const columns = useMemo(
    () => [
      { key: 'name', label: 'Student name' },
      { key: 'email', label: 'Email' },
      { key: 'college', label: 'College' },
      { key: 'status', label: 'Placement status', render: (row) => row.placementTracking.status },
      { key: 'offers', label: 'Offers', render: (row) => row.placementTracking.offers },
    ],
    []
  );

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Coordinator dashboard</p>
            <h2 className="text-2xl font-semibold text-slate-100">Student search and placement oversight</h2>
          </div>
          <button onClick={handleExport} className="inline-flex items-center gap-2 rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            <FaDownload /> Export CSV
          </button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-[1fr_220px]">
            <SearchBar value={search} onChange={handleSearch} placeholder="Search students, emails, colleges" />
            <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-4 shadow-glass backdrop-blur-xl">
              <label className="text-sm text-slate-400">Filter by placement status</label>
              <select value={statusFilter} onChange={handleFilter} className="mt-3 w-full rounded-3xl border border-slate-700/80 bg-slate-950 px-4 py-3 text-slate-100 outline-none">
                <option value="all">All</option>
                <option value="interviewing">Interviewing</option>
                <option value="placed">Placed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
          <Table columns={columns} data={filtered} />
        </div>
        <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-6 shadow-glass backdrop-blur-xl">
          <div className="flex items-center gap-3 text-slate-100">
            <div className="rounded-3xl bg-cyan-500/20 p-3 text-cyan-300"><FaFilter /></div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Coaching guide</p>
              <h3 className="text-xl font-semibold">Focus on skill readiness</h3>
            </div>
          </div>
          <div className="mt-6 space-y-4 text-slate-300">
            <p>Use filtered placement status to prioritize interview coaching and resume review for students close to offers.</p>
            <p>Export current student lists for placement committee review and stakeholder updates.</p>
            <p>Track candidate progress through status changes for faster support.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoordinatorDashboard;
