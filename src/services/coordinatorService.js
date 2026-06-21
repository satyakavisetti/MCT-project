import studentsData from '../data/students.json';

const coordinators = [
  { id: 'coord-001', name: 'Dr. Neha Verma', email: 'neha.verma@university.edu', department: 'Placement' },
  { id: 'coord-002', name: 'Rajesh Kapoor', email: 'rajesh.kapoor@university.edu', department: 'Academic Support' },
  { id: 'coord-003', name: 'Shweta Reddy', email: 'shweta.reddy@university.edu', department: 'Career Guidance' },
];

const students = [...studentsData];

export const coordinatorService = {
  getCoordinators() {
    return Promise.resolve([...coordinators]);
  },
  searchStudents(query) {
    const normalized = query.trim().toLowerCase();
    return Promise.resolve(
      students.filter((student) =>
        student.name.toLowerCase().includes(normalized) ||
        student.email.toLowerCase().includes(normalized) ||
        student.college.toLowerCase().includes(normalized)
      )
    );
  },
  filterByStatus(status) {
    return Promise.resolve(
      students.filter((student) => (status === 'all' ? true : student.placementTracking.status === status))
    );
  },
  getStudents() {
    return Promise.resolve([...students]);
  },
};
