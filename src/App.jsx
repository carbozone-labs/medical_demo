import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LabProvider, useLab } from './context/LabContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MobileBottomBar from './components/layout/MobileBottomBar';
import Home from './pages/public/Home';
import Tests from './pages/public/Tests';
import BookTest from './pages/public/BookTest';
import Reports from './pages/public/Reports';
import Contact from './pages/public/Contact';
import PatientLogin from './pages/public/PatientLogin';
import PatientDashboard from './pages/public/PatientDashboard';
import StaffLogin from './pages/portal/StaffLogin';
import ReceptionDashboard from './pages/portal/ReceptionDashboard';
import DoctorDashboard from './pages/portal/DoctorDashboard';
import AdminDashboard from './pages/portal/AdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function PatientProtectedRoute({ children }) {
  const { patientUser } = useLab();
  if (!patientUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function StaffProtectedRoute({ allowedRoles, children }) {
  const { authRole } = useLab();
  if (!authRole || !allowedRoles.includes(authRole)) {
    return <Navigate to="/staff-portal" replace />;
  }
  return children;
}

function AppShell() {
  const { pathname } = useLocation();
  const isPortalRoute =
    pathname.startsWith('/staff-portal') ||
    pathname.startsWith('/internal/login') ||
    pathname.startsWith('/reception') ||
    pathname.startsWith('/doctor') ||
    pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {!isPortalRoute && <Navbar />}
      <main className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/book" element={<BookTest />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/contact" element={<Contact />} />

          {/* Patient Auth & Dashboard */}
          <Route path="/login" element={<PatientLogin />} />
          <Route path="/patient-login" element={<PatientLogin />} />
          <Route
            path="/my-reports"
            element={
              <PatientProtectedRoute>
                <PatientDashboard />
              </PatientProtectedRoute>
            }
          />

          {/* Hidden Staff Portal Routes (Direct URL Only) */}
          <Route path="/staff-portal" element={<StaffLogin />} />
          <Route path="/internal/login" element={<StaffLogin />} />
          <Route
            path="/reception"
            element={
              <StaffProtectedRoute allowedRoles={['reception', 'admin']}>
                <ReceptionDashboard />
              </StaffProtectedRoute>
            }
          />
          <Route
            path="/doctor"
            element={
              <StaffProtectedRoute allowedRoles={['doctor', 'admin']}>
                <DoctorDashboard />
              </StaffProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <StaffProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </StaffProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isPortalRoute && <Footer />}
      {!isPortalRoute && <MobileBottomBar />}
    </div>
  );
}

export default function App() {
  return (
    <LabProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </LabProvider>
  );
}
