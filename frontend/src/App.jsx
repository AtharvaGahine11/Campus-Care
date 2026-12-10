import { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AuthLayout } from './components/auth/AuthLayout';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { ComplaintDetailsPage } from './pages/ComplaintDetailsPage';
import { ManageComplaintsPage } from './pages/ManageComplaintsPage';
import { MyComplaintsPage } from './pages/MyComplaintsPage';
import { RegisterPage } from './pages/RegisterPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { StudentLoginPage } from './pages/StudentLoginPage';
import { SubmitComplaintPage } from './pages/SubmitComplaintPage';

const Intro = lazy(() =>
  import('./components/intro/Intro').then((m) => ({ default: m.Intro }))
);
const LandingPage = lazy(() =>
  import('./pages/LandingPage').then((m) => ({ default: m.LandingPage }))
);

function App() {
  const [showIntro, setShowIntro] = useState(
    () => !sessionStorage.getItem('campuscare_intro_seen')
  );

  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          {showIntro && (
            <Suspense fallback={null}>
              <Intro onComplete={() => setShowIntro(false)} />
            </Suspense>
          )}
          <BrowserRouter>
            <Routes>
              <Route
                path="/"
                element={
                  <Suspense fallback={<div className="min-h-screen bg-[var(--ink)]" />}>
                    <LandingPage />
                  </Suspense>
                }
              />
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<StudentLoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/admin/login" element={<AdminLoginPage />} />
              </Route>

              {/* Protected Student Portal Routes */}
              <Route
                path="/student/dashboard"
                element={
                  <ProtectedRoute allowedRole="student">
                    <StudentDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/submit"
                element={
                  <ProtectedRoute allowedRole="student">
                    <SubmitComplaintPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/complaints"
                element={
                  <ProtectedRoute allowedRole="student">
                    <MyComplaintsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/complaints/:id"
                element={
                  <ProtectedRoute allowedRole="student">
                    <ComplaintDetailsPage role="student" />
                  </ProtectedRoute>
                }
              />

              {/* Protected Admin Portal Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRole="admin">
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/complaints"
                element={
                  <ProtectedRoute allowedRole="admin">
                    <ManageComplaintsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/complaints/:id"
                element={
                  <ProtectedRoute allowedRole="admin">
                    <ComplaintDetailsPage role="admin" />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
