import { useEffect, useMemo, useState } from 'react';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import { projectService } from '../../services/projectService.js';
import Button from '../../components/common/Button.jsx';
import Loader from '../../components/common/Loader.jsx';
import Modal from '../../components/common/Modal.jsx';

const initialForm = { title: '', description: '', category: '', status: 'In progress' };

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    projectService.getProjects().then((data) => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  const openModal = (project = null) => {
    setEditProject(project);
    setForm(project || initialForm);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditProject(null);
    setForm(initialForm);
  };

  const handleSave = async () => {
    const trimmedForm = { ...form, title: form.title.trim(), description: form.description.trim(), category: form.category.trim() };
    if (!trimmedForm.title || !trimmedForm.description || !trimmedForm.category) {
      return;
    }

    if (editProject) {
      const updated = await projectService.updateProject({ ...editProject, ...trimmedForm });
      setProjects((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    } else {
      const created = await projectService.addProject(trimmedForm);
      setProjects((prev) => [created, ...prev]);
    }
    closeModal();
  };

  const handleDelete = async (id) => {
    await projectService.deleteProject(id);
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  const activeCount = useMemo(() => projects.filter((project) => project.status !== 'Completed').length, [projects]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Project management</p>
            <h2 className="text-2xl font-semibold text-slate-100">Student project portfolio</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">Active projects: {activeCount}</span>
            <Button label="Add project" onClick={() => openModal()} />
          </div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div key={project.id} className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{project.category}</p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-100">{project.title}</h3>
                </div>
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">{project.status}</span>
              </div>
              <p className="mt-4 text-slate-300">{project.description}</p>
              <div className="mt-6 flex items-center gap-3">
                <button onClick={() => openModal(project)} className="rounded-2xl border border-slate-700/80 bg-slate-800 px-3 py-2 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300">
                  <FaEdit className="inline" /> Edit
                </button>
                <button onClick={() => handleDelete(project.id)} className="rounded-2xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-300 transition hover:bg-red-500/20">
                  <FaTrash className="inline" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {showModal && (
        <Modal
          title={editProject ? 'Edit project' : 'Add new project'}
          message="Add or update your project details to maintain a strong portfolio."
          onClose={closeModal}
          actions={
            <>
              <button onClick={handleSave} className="rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Save</button>
              <button onClick={closeModal} className="rounded-2xl border border-slate-700/70 px-5 py-3 text-sm text-slate-300 transition hover:bg-slate-800/80">Cancel</button>
            </>
          }>
          <div className="mt-6 space-y-4">
            <label className="block text-sm text-slate-200">
              Title
              <input
                value={form.title}
                onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                className="mt-2 w-full rounded-3xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-100 outline-none"
              />
            </label>
            <label className="block text-sm text-slate-200">
              Category
              <input
                value={form.category}
                onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
                className="mt-2 w-full rounded-3xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-100 outline-none"
              />
            </label>
            <label className="block text-sm text-slate-200">
              Status
              <select
                value={form.status}
                onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
                className="mt-2 w-full rounded-3xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-100 outline-none">
                <option>In progress</option>
                <option>Completed</option>
                <option>Planned</option>
              </select>
            </label>
            <label className="block text-sm text-slate-200">
              Description
              <textarea
                value={form.description}
                onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                rows={4}
                className="mt-2 w-full rounded-3xl border border-slate-700/80 bg-slate-900 px-4 py-3 text-slate-100 outline-none resize-none"
              />
            </label>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Projects;
