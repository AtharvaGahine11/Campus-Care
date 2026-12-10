import { Navigate } from 'react-router-dom';
import { SkeletonCard } from '../ui/Skeleton';
import { useAuth } from '../../context/AuthContext';

export function ProtectedRoute({ allowedRole, children }) {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <div className="min-h-screen bg-[var(--cc-bg)] p-8">
        <div className="mx-auto max-w-5xl space-y-4">
          <p className="text-xs font-medium text-[var(--cc-text-secondary)]">
            Connecting to CampusCare...
          </p>
          <div className="grid gap-4 sm:grid-cols-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={allowedRole === 'admin' ? '/admin/login' : '/login'} replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    return (
      <Navigate
        to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'}
        replace
      />
    );
  }

  return children;
}
