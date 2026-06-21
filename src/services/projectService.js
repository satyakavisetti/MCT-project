import projectsData from '../data/projects.json';

const projects = [...projectsData];

export const projectService = {
  getProjects() {
    return Promise.resolve([...projects]);
  },
  addProject(project) {
    const newProject = { id: `proj-${Date.now()}`, ...project };
    projects.unshift(newProject);
    return Promise.resolve(newProject);
  },
  updateProject(project) {
    const index = projects.findIndex((entry) => entry.id === project.id);
    if (index >= 0) {
      projects[index] = { ...project };
    }
    return Promise.resolve(projects[index]);
  },
  deleteProject(id) {
    const index = projects.findIndex((entry) => entry.id === id);
    if (index >= 0) {
      projects.splice(index, 1);
    }
    return Promise.resolve();
  },
};
