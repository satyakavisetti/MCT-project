import { useEffect, useState } from 'react';
import { coordinatorService } from '../../services/coordinatorService.js';
import Loader from '../../components/common/Loader.jsx';
import Table from '../../components/common/Table.jsx';

function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    coordinatorService.getStudents().then((data) => {
      setStudents(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <Loader />;
  }

  const columns = [
    { key: 'name', label: 'Student' },
    { key: 'email', label: 'Email' },
    { key: 'college', label: 'College' },
    { key: 'status', label: 'Placement status', render: (row) => row.placementTracking.status },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-slate-100">Manage students</h2>
        <p className="mt-3 text-slate-400">View the student roster and keep placement assignments up to date.</p>
      </div>
      <Table columns={columns} data={students} />
    </div>
  );
}

export default ManageStudents;
