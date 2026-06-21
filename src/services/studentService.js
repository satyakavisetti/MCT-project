import studentsData from '../data/students.json';
import projectsData from '../data/projects.json';

const projects = [...projectsData];
const students = [...studentsData];

export const studentService = {
  getProjects() {
    return Promise.resolve([...projects]);
  },
  addProject(project) {
    const newProject = { id: `proj-${Date.now()}`, ...project };
    projects.unshift(newProject);
    return Promise.resolve(newProject);
  },
  updateProject(updatedProject) {
    const index = projects.findIndex((item) => item.id === updatedProject.id);
    if (index >= 0) {
      projects[index] = { ...updatedProject };
    }
    return Promise.resolve(projects[index]);
  },
  deleteProject(id) {
    const index = projects.findIndex((item) => item.id === id);
    if (index >= 0) {
      projects.splice(index, 1);
    }
    return Promise.resolve();
  },
  getStudentProfile() {
    return Promise.resolve(students[0]);
  },
  getAcademicDetails() {
    return Promise.resolve(students[0].academics);
  },
  getCareerGoals() {
    return Promise.resolve(students[0].careerGoals);
  },
  getCodingProfiles() {
    return Promise.resolve(students[0].codingProfiles);
  },
  getCertifications() {
    return Promise.resolve(students[0].certifications);
  },
  getAchievements() {
    return Promise.resolve(students[0].achievements);
  },
  getPlacementTracking() {
    return Promise.resolve(students[0].placementTracking);
  },
};
