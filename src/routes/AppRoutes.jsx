import { Navigate, Route, Routes } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout.jsx';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import Login from '../pages/auth/Login.jsx';
import Signup from '../pages/auth/Signup.jsx';
import Dashboard from '../pages/student/Dashboard.jsx';
import PersonalDetails from '../pages/student/PersonalDetails.jsx';
import AcademicDetails from '../pages/student/AcademicDetails.jsx';
import CareerGoals from '../pages/student/CareerGoals.jsx';
import CodingProfiles from '../pages/student/CodingProfiles.jsx';
import Projects from '../pages/student/Projects.jsx';
import Resume from '../pages/student/Resume.jsx';
import Certifications from '../pages/student/Certifications.jsx';
import Achievements from '../pages/student/Achievements.jsx';
import PlacementTracking from '../pages/student/PlacementTracking.jsx';
import Profile from '../pages/student/Profile.jsx';
import CoordinatorDashboard from '../pages/coordinator/CoordinatorDashboard.jsx';
import AdminDashboard from '../pages/admin/AdminDashboard.jsx';
import ManageStudents from '../pages/admin/ManageStudents.jsx';
import ManageCoordinators from '../pages/admin/ManageCoordinators.jsx';
import NotFound from '../pages/NotFound.jsx';
import ProtectedRoute from '../components/auth/ProtectedRoute.jsx';
import { useAuthContext } from '../contexts/AuthContext.jsx';

function AppRoutes() {
  const { loading, user } = useAuthContext();

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-300">Loading application...</div>;
  }

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/student/dashboard" element={<Dashboard />} />
          <Route path="/student/personal" element={<PersonalDetails />} />
          <Route path="/student/academic" element={<AcademicDetails />} />
          <Route path="/student/career" element={<CareerGoals />} />
          <Route path="/student/coding" element={<CodingProfiles />} />
          <Route path="/student/projects" element={<Projects />} />
          <Route path="/student/resume" element={<Resume />} />
          <Route path="/student/certifications" element={<Certifications />} />
          <Route path="/student/achievements" element={<Achievements />} />
          <Route path="/student/placement" element={<PlacementTracking />} />
          <Route path="/student/profile" element={<Profile />} />
          <Route path="/coordinator/dashboard" element={<CoordinatorDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/students" element={<ManageStudents />} />
          <Route path="/admin/coordinators" element={<ManageCoordinators />} />
        </Route>
      </Route>
      <Route path="/" element={<Navigate to={user ? '/student/dashboard' : '/login'} replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
