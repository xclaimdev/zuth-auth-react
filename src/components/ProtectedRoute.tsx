import { useEffect } from 'react';
import { useAuth } from '../context';
import { ProtectedRouteProps } from '../types';

// Optional React Router integration
let useNavigate: any;
let useLocation: any;

try {
  const router = require('react-router-dom');
  useNavigate = router.useNavigate;
  useLocation = router.useLocation;
} catch {
  // React Router not available
  useNavigate = () => (path: string) => {
    if (typeof window !== 'undefined') {
      window.location.href = path;
    }
  };
  useLocation = () => ({ pathname: typeof window !== 'undefined' ? window.location.pathname : '' });
}

/**
 * ProtectedRoute - Component to protect routes that require authentication
 * 
 * @example
 * ```tsx
 * import { ProtectedRoute } from '@zuth/auth-react';
 * import { BrowserRouter, Routes, Route } from 'react-router-dom';
 * 
 * function App() {
 *   return (
 *     <BrowserRouter>
 *       <Routes>
 *         <Route path="/login" element={<Login />} />
 *         <Route
 *           path="/dashboard"
 *           element={
 *             <ProtectedRoute>
 *               <Dashboard />
 *             </ProtectedRoute>
 *           }
 *         />
 *       </Routes>
 *     </BrowserRouter>
 *   );
 * }
 * ```
 */
export function ProtectedRoute({
  children,
  redirectTo = '/login',
  requiredRole,
  fallback,
}: ProtectedRouteProps) {
  const { isAuthenticated, user, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Save the attempted location for redirecting after login
      navigate(redirectTo, {
        state: { from: location },
        replace: true,
      });
    }
  }, [isAuthenticated, isLoading, navigate, redirectTo, location]);

  // Show loading state
  if (isLoading) {
    return fallback || <div>Loading...</div>;
  }

  // Not authenticated
  if (!isAuthenticated) {
    return fallback || null;
  }

  // Check role requirement
  if (requiredRole && user?.role !== requiredRole) {
    return fallback || <div>Access denied. Required role: {requiredRole}</div>;
  }

  // Authenticated and authorized
  return <>{children}</>;
}

