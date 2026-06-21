import { useEffect, useState } from 'react';
import { coordinatorService } from '../../services/coordinatorService.js';
import Loader from '../../components/common/Loader.jsx';
import Table from '../../components/common/Table.jsx';

function ManageCoordinators() {
  const [coordinators, setCoordinators] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    coordinatorService.getCoordinators().then((data) => {
      setCoordinators(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <Loader />;
  }

  const columns = [
    { key: 'name', label: 'Coordinator' },
    { key: 'email', label: 'Email' },
    { key: 'department', label: 'Department' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-slate-100">Manage coordinators</h2>
        <p className="mt-3 text-slate-400">Review coordinator assignments and collaboration channels for student success.</p>
      </div>
      <Table columns={columns} data={coordinators} />
    </div>
  );
}

export default ManageCoordinators;
