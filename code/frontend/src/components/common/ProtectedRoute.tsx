import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/auth.store';
import { PATHS } from '../../routes/routePaths';
import type { UserRole } from '../../types/user.types';

/**
 * ProtectedRoute — Route guard component that checks authentication
 * and optionally enforces a required role.
 *
 * Usage:
 *   <Route element={<ProtectedRoute requiredRole="ADMIN" />}>
 *     <Route path="dashboard" element={<AdminDashboard />} />
 *   </Route>
 */

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const user = useAuthStore((s) => s.user);
  const isInitialized = useAuthStore((s) => s.isInitialized);
  const isLoading = useAuthStore((s) => s.isLoading);
  const location = useLocation();

  // Still checking auth state — show loading
  if (!isInitialized || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F9FAFB]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-[#C8A97E] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-[#6B7280] font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  // Not authenticated — redirect to login (preserve intended location)
  if (!user) {
    return <Navigate to={PATHS.HOME} state={{ from: location }} replace />;
  }

  // Authenticated but wrong role — redirect to appropriate home
  if (requiredRole && user.role !== requiredRole) {
    const redirectTo = user.role === 'ADMIN' ? PATHS.ADMIN : PATHS.HOME;
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
}
